# Design QA — Complete Guardian Chara Kitchen v2

## Target

- Visual direction: supplied Guardian Chara character pack + original warm, cute storybook kitchen.
- Required parity: original complete gameplay, gacha, 265-outfit wardrobe, settings, mail, home, achievements, events, jukebox and save protection.
- Required art: real ingredient illustrations, not abstract icons.
- Required motion: distinct looping actions for each character shown at the top of the kitchen.

## Verified States

- Opening and health notice show Guardian Chara characters with pastel pink styling.
- Main kitchen shows real strawberry, jam, bread, tea, fish and other ingredient illustrations on the original wooden board.
- Top customers use `ran.png`, `miki.png`, `su.png` and report distinct computed animations:
  - `shugo-cheer` — 3.15s
  - `shugo-artpose` — 3.70s
  - `shugo-softsway` — 3.45s
- Other character assets map to sparkle, mischief and sweet-wave action families.
- Gacha opens the original card-pool UI with 265 total outfits, probability text, pity, single and ten-draw controls.
- A single draw reduced coins from 1000 to 900, produced an R card, incremented collection to 1/265, and exposed “回卡池 / 穿上它”.
- Wardrobe opens with character tabs, rarity filters, locked silhouettes, collection progress and the drawn character.
- Settings restores exchange code, daily login, mailbox, recipes, level select, sound controls, jukebox, announcements, instructions, replay, banquet invitations and save protection.
- Live GitHub Pages output was checked for status 200 on the engine, theme, character sprites, real ingredient assets and PWA service worker.

## Result

- No remaining P0/P1/P2 findings.
- P3 follow-up: some outfit names from the original catalogue do not semantically match the substitute Guardian Chara portrait mapped to that slot; artwork count can be expanded later without changing engine or save codes.

final result: passed
