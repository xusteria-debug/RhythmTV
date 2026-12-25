# Rhythm TV

A rhythm game on a TV inside FFXIV. Type `/tv`, pick a song and hit the notes as they reach the line.

## Install

1. In the game, type `/xlsettings` and open the **Experimental** tab.
2. Under **Custom Plugin Repositories**, paste this link, press **+** and save:
   ```
   https://raw.githubusercontent.com/xusteria-debug/RhythmTV/main/repo.json
   ```
3. Type `/xlplugins`, search for **Rhythm TV** and install it.
4. Type `/tv`.

## Songs

No songs are included. Rhythm TV plays songs you already have:

- **Clone Hero songs:** folders with `notes.chart` or `notes.mid`, and `.sng` files. Press **Choose song folder** and pick the folder you keep them in. If Clone Hero is installed, its song folder is found by itself.
- **Flight Path Hero songs:** found by themselves in the World of Warcraft folder.

Music can be `.ogg`, `.opus`, `.mp3` or `.wav`, in one file or one per instrument. The five-fret guitar part is played; songs with only drums or six-fret guitar can't be played.

## Playing

- The keys are D F J K L. Click a key in the menu to change it.
- There is no strumming: press the key when the note reaches the line, and keep it down for long notes.
- While a song plays, your keys only go to the song. **Esc** pauses. It also pauses by itself in combat, when you change area and when you switch window.
- If notes feel early or late, press **Calibrate timing**.

## Good to know

Third-party plugins are against FFXIV's terms of service, so use this at your own risk. This is a fan project, not connected to Square Enix, Clone Hero or Blizzard.

The libraries that read sound files are listed in `LICENSES.txt` inside the plugin.
