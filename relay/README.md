# Rhythm TV relay

The meeting point that lets friends see each other's TVs. It runs on Cloudflare's free plan.

It passes messages between players who use the same group code. The plugin encrypts every message with a key made from that code, so the relay can't read names, places or songs, and it stores nothing. Like any website, Cloudflare does see the internet address each player connects from. Players don't see each other's.
