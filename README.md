# Ore to battery

A browser game: make a lithium-ion battery from raw ores. After each step, animated atom close-ups
explain one why at a time, with a memory picture and recall questions.

## Changing the words

Every word of the game is in **`src/texts.json`**, one line each, by its id (`spod-0` is the first page about
spodumene). Change it there and run `python make.py`. The game, the debug panel, the voice page and the TV all
read that one file. Words typed in the debug panel or on the voice page come in with `python make.py merge`.

## One command

| | |
|---|---|
| `python make.py` | checks everything and builds it (about 13 seconds) |
| `python make.py merge edits.json [lines.txt]` | brings in texts typed in the debug panel or on the voice page |
| `python make.py voice` | makes the computer voice for changed lines. Can wait |
| `python make.py send` | copies the debug game to a second computer (`ssh mac`), and saves what was typed there |
| `python make.py test` | plays the whole game in hidden browsers, and more |

## Where things are

- `src/`: the game.
  - Words: `texts.json`. Slides left out: `removed.json`. Looks: `style.css`. The empty page: `page.html`.
  - What is in it: `workshops.js` (the workshops and their steps), `scenes.js` (the atom scenes, with what moves in each), `cards.js` (materials and fun facts), `places.js` (globe, supply chain, photos, spoiled batches), `land.js` (the map).
  - What it does: `game.js` (dragging, drawing the workshops), `viewer.js` (drawing the atoms), `geo.js` and `map.js` (globe), `nav.js` (back, forward and saving), `intro.js`, `heat.js`, `roll.js`, `plan.js` (battery outline), `charge.js` (charging, and starting the game).
  - `build.py` joins them into one HTML file, `check.js` tests every scene, `debug.js` and `debug_server.py` are the debug mode.
- `sources/`: the source of every fact (see its README). `photos/`: the pictures in the game.
- `voice-page/`: the page for recording the voice on a phone. `mine.py` prepares the recordings for the game; they are not on GitHub, and without them the computer voice reads. With `#tv` at the end of its address it shows the game and follows the phone.
- `test/tools/`: the browser tests.
- `tv/`: the older version with the phone as controller. `src/mktv.py` makes it from `src/index2.html`; `audio/` is its voice.

**Debug mode:** open `Debug mode.cmd`, or `python debug_server.py` in `src` and then http://localhost:8770. Edit any text
next to the passages that back it up. What you type is kept in `src/edits.json`.
