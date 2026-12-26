# Rhythm TV

A TV inside FFXIV. Type `/tv`, choose a spot and a TV drops down there. On its screen you can:

- play a rhythm game with your own songs, alone or together
- watch videos from links
- draw on a board
- play hangman
- play four in a row, against a friend or the TV

Friends in your group see your TV and can join you at it.

## Install

1. In the game, type `/xlsettings` and open the **Experimental** tab.
2. Under **Custom Plugin Repositories**, paste this link, press **+** and save:
   ```
   https://raw.githubusercontent.com/xusteria-debug/RhythmTV/main/repo.json
   ```
3. Type `/xlplugins`, search for **Rhythm TV** and install it.
4. Type `/tv`.

## With friends

1. Open the TV, press **Make a group** in the Friends box and send the code to your friends.
2. They type the code in their Friends box and press **Join group**, or type `/tv join CODE`.
3. When one of you drops a TV, the others see it land. Walk up to it and press **Join**.

Everyone at a TV shares the drawing board, the games and the video, and can play songs together.

### Playing a song together

1. Pick a song and a difficulty and press **Play together**. Everyone at the TV is asked.
2. The others choose their own difficulty and press **Ready**. The song starts at the same moment for everyone.
3. You each play your own notes and see everyone's score and combo live. At the end comes a table of results.

- Everyone needs their own copy of the song. Copies from different places work together as long as the notes come at the same times. Without a copy you can watch the scores.
- If somebody switches windows, only they are paused, and they drop back in where the others are. If somebody leaves or crashes, the rest play on.
- You can join in the middle of a song, and nobody fails a song together.
- **Just me** plays a song alone, as before.
- All of you need version 0.4 or newer. With different copies of a song, all of you need 0.5.

If the one whose TV it is crashes, loses their connection or goes elsewhere, the TV stays for as long as somebody uses it, and one of you looks after it from then on.

Only people with the plugin and your code can see your TV. Your character name, where your TV stands, what you are doing on it, your scores, your drawings and the links you open go to your group, encrypted so nobody else can read them. It all passes through a small relay on Cloudflare (the `relay` folder here), which stores nothing. Cloudflare can see the internet address you connect from, just like any website; your friends can't.

## Commands

- `/tv` lets you place the TV, opens the one next to you, or closes it
- `/tv here` drops it right in front of you
- `/tv pack` puts your TV away
- `/tv window` opens it in a window instead
- `/tv join CODE` joins a group

## The TV

- **Placing it:** a see-through blue TV follows your mouse. Scroll to turn it, click to drop it and right-click to cancel. It turns red when the spot is too far away.
- **Using it:** press **Turn on** on the screen and click what you want to do. Your camera is yours: stand where you like, use first person or hide the game's menus. The house in the corner goes back to the home screen.
- **In a window instead:** press the window button in the corner of the screen. The TV button in the window brings it back.

The TV can't stand in duties or PvP; there it opens as a window.

## Videos

Copy a link and press **Paste and open**. YouTube, Twitch, Vimeo and most other pages with a video work, and so do links straight to a video file. The TV stays on the link you gave it: buttons on the page work, but links to other videos and pages do not. **Fill the TV** makes the video on it as big as the screen.

- Pages that need you to sign in and paid services such as Netflix don't work.
- A group has one TV. While somebody has it out, `/tv` tells you whose it is, and next to it `/tv` joins it.
- Your group shares one screen. Everyone sees the same thing, on whichever TV or window they use, and when one of you switches to something else, everybody goes along. To do something by yourself, press **Leave** in the Friends box first.
- When somebody in your group puts a video on, it plays by itself for everyone near a TV of the group, also without joining it. It gets quieter as you walk away and stops when you are far off.
- Most videos start by themselves. If a page wants a click first, for example on a privacy question, everyone does that on their own TV: press **Join**, then click on the page. Your video then jumps to where the others are.
- **Sync everyone** makes the video jump to the spot where you are, for everybody. Small differences are also made up for by themselves.
- Each PC opens the page itself, so the site sees your visit just as in a browser. That also goes for links from friends, so only give your group code to people you trust.
- Videos need Microsoft's WebView2, which is part of Windows 11 and most Windows 10 PCs.

## Songs

Six songs by the Flight Path Hero Band are included. Rhythm TV also plays songs you already have:

- **Clone Hero songs:** folders with `notes.chart` or `notes.mid`, and `.sng` files. Press **Choose song folder** and pick the folder you keep them in. If Clone Hero is installed, its song folder is found by itself.
- **Flight Path Hero songs:** found by themselves in the World of Warcraft folder.

Music can be `.ogg`, `.opus`, `.mp3` or `.wav`, in one file or one per instrument. The five-fret guitar part is played; songs with only drums or six-fret guitar can't be played.

### The shared song list

The song page has a list of the songs your group plays. **Shared list** shows all of them, and **Missing** the ones you don't have yet. The list holds titles, artists, lengths and note timing marks, never the music or the notes themselves.

- Add your own copies to your song folder and press **Look again**. Songs are recognised by title and rhythm, so files and folders can have any name.
- **Copy all missing** copies the names of the songs you still need.
- **Export my songs** saves a list of your songs as a file. A friend opens it with **Import a pack**, and it takes the place of their list. **Original list** brings the first one back.

## Playing

- The keys are D F J K L. Click a key in the menu to change it.
- There is no strumming: press the key when the note reaches the line, and keep it down for long notes.
- While a song plays, your keys only go to the song. **Esc** pauses. It also pauses by itself in combat, when you change area and when you switch window.
- If notes feel early or late, press **Calibrate timing**.

## Good to know

Third-party plugins are against FFXIV's terms of service, so use this at your own risk. This is a fan project, not connected to Square Enix, Clone Hero or Blizzard.

The libraries that read sound files and show videos are listed in `LICENSES.txt` inside the plugin.
