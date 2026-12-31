# Sources for every fact in the game

- `refs.txt`: one line per source passage: id | source | a fragment of the sentence. `resolve.py` pulls out the whole sentence, word for word, from the saved copy in `cache/` (made by `fetch.py`).
- `map.txt`: which passages back up which text. `~pic` = a memory picture, `~idea` = advice, `?x` = no source found yet.
- After changing either: `python resolve.py`, `python verify.py` (every text has an entry, every quote is verbatim), `python links.py` (makes the links that open at the sentence), then rebuild from `src`.
- Downloaded papers (`../papers`, not in the repository) have keys like `paper:zhu`. After changing one of their quotes: `python papers.py text`, `python resolve.py`, `python papers.py mark`, then `verify.py` and `links.py`. `papers_marked/` holds the pages with the quote in yellow; the debug server shows them. They are copyrighted, so they stay on this computer and never go into the game. `lib/` is the PDF library.
- In `refs.txt`, `fragment >> start << end` keeps only part of a long sentence.
- `g.py` and `all.py` search the saved sources. `names.txt`: names shown for the sources.
- `photos/raw/`: the mine photos at 1280 px, with alternatives. The ones in the game are in `../photos/`; credits and links are in `../src/places.js`.
