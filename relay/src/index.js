// The meeting point for Rhythm TV, on Cloudflare's free plan. Players with the same group code end up in the same
// room, and whatever one of them says is passed on to the others. Messages are encrypted by the plugin with a
// key made from the group code, so nothing in here can read them, and nothing is stored.
import { DurableObject } from "cloudflare:workers";

const MOST_PLAYERS = 16;
const MOST_LETTERS = 6000;        // longest message
const PER_SECOND = 8, SAVED_UP = 40;     // messages per player

export default {
  async fetch(request, env) {
    const room = /^\/v1\/([0-9a-f]{32})$/.exec(new URL(request.url).pathname);
    if (!room) return new Response("Rhythm TV relay\n", { status: 200 });
    if ((request.headers.get("Upgrade") || "").toLowerCase() !== "websocket") return new Response("This address is for the plugin.\n", { status: 426 });
    return env.ROOMS.get(env.ROOMS.idFromName(room[1])).fetch(request);
  },
};

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.speed = new Map();
    // answered without waking the room up, so quiet groups cost nothing
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
  }

  async fetch() {
    const [client, server] = Object.values(new WebSocketPair());
    const others = this.ctx.getWebSockets();
    if (others.length >= MOST_PLAYERS) {
      server.accept();
      server.close(4001, "full");
      return new Response(null, { status: 101, webSocket: client });
    }
    const id = crypto.randomUUID().slice(0, 8);
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ id });
    server.send(JSON.stringify({ t: "welcome", id }));
    this.tell(id, { t: "join", id });
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws, message) {
    if (typeof message !== "string" || message.length > MOST_LETTERS) return ws.close(1009, "too long");
    if (message === "ping") return ws.send("pong");
    const { id } = ws.deserializeAttachment() || {};
    if (!id) return;
    const now = Date.now(), s = this.speed.get(id) || { left: SAVED_UP, at: now };
    s.left = Math.min(SAVED_UP, s.left + ((now - s.at) / 1000) * PER_SECOND);
    s.at = now;
    this.speed.set(id, s);
    if (s.left < 1) return;        // far too chatty: drop it
    s.left -= 1;
    this.tell(id, { t: "msg", id, d: message });
  }

  async webSocketClose(ws) { this.gone(ws); }
  async webSocketError(ws) { this.gone(ws); }

  gone(ws) {
    const { id } = ws.deserializeAttachment() || {};
    try { ws.close(); } catch { /* already closed */ }
    if (!id) return;
    ws.serializeAttachment(null);        // say it only once
    this.speed.delete(id);
    this.tell(id, { t: "left", id });
  }

  tell(from, what) {
    const text = JSON.stringify(what);
    for (const ws of this.ctx.getWebSockets()) {
      try { if (ws.deserializeAttachment()?.id !== from) ws.send(text); } catch { /* it is closing */ }
    }
  }
}
