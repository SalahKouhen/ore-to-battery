# Ore to battery

A browser game: make a lithium-ion battery from raw ores. After each step, animated, narrated
atom close-ups explain one why at a time, with a reusable rule, a memory picture and recall questions.

- `src/index.html` workshop, `src/scenes.js` + `src/scenes2.js` atom scenes, ingredient cards and fun facts, `src/viewer.js` atom viewer, `src/scenes3.js` + `src/geo.js` + `src/land.js` the globe that opens the game, the supply chain trips after stages 2 to 7, 9 and 12 (`TRIP` in `scenes3.js`), and the photos (in `photos/`).
- **Debug mode:** `python debug_server.py` in `src`, then http://localhost:8770. Edit any text next to the passages that back it up. Edits are saved in `src/edits.json`; `check.js` and `build.py` apply them. Older versions of the edits are in `old/edits/`.
- `sources/`: the source of every fact (see its README).
- Build, from `src`: `node check.js` (checks scenes, writes clips.json), `python build.py` (makes index2.html, the standalone game), `python mktv.py index2.html ../tv/game.html` (TV version).
- `python mk2.py` makes the play-through test pages in `test/`.
- `audio/` narration (468 of the 496 clips, Kokoro voice bf_emma; the 29 globe and supply chain texts and the texts corrected on 26 Dec still need recording). `tts.py` re-records only changed text; it runs on the Mac in `~/ore-to-battery-tv/voice`.
- TV set-up, on the Mac in `~/ore-to-battery-tv`: `python3 server.py 8765`, then `bash show.sh` opens it on the TV; the phone opens `http://<Mac IP>:8765`. `./hdmi` sends sound to the TV, `./hdmi bltn` back to the Mac, `bright.py 0` blanks the Mac's screen.
