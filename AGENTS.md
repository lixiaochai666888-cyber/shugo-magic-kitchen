# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## Distribution Preference

- The user prefers a free offline local installation over paid public hosting.
- The primary phone deliverable is a sideloadable Android APK built with Capacitor; keep all game assets and fonts bundled inside the APK.
- Do not deploy to a paid hosting target without explicit confirmation.
- Keep the complete original kitchen systems (home, achievements, events, mail, sound settings, jukebox, save protection, etc.); never replace them with a simplified prototype.
- Preserve the warm, cute storybook kitchen UI and real ingredient illustrations. The theme remains Guardian Chara with a sweeter pastel treatment.
- Characters shown at the top of the kitchen must remain animated with distinct actions per character rather than sharing one identical bob animation.
- Character gacha and skin gacha are separate pools that both spend the original kitchen coins: character 100 single / 900 ten-pull; skin 200 single / 1800 ten-pull.
- There are 29 collectible characters and 20 equipable skins per character (580 skins total). Pepe is SSR; skin selection must update the equipped kitchen character sprite.
- Serving response previews use original anime-style character voice clips, not the original animal mascot voices.
- The locked home shortcut must stay hidden instead of covering the order bubbles; once unlocked it stays docked outside the gameplay on wide screens and in the hint strip on tall screens.
- The bottom kitchen menu exposes character gacha and outfit gacha as two direct, separately labelled buttons; wardrobe and character collection remain available inside those panels.
- Character motion uses small desktop-pet hops, steps and tilts only; no full-circle spins or exaggerated dance flips.
- The starter kitchen mascots also blink, wave one arm and raise a hand with small heart particles; limb layers must work with every equipped skin sprite.
- The 580 skins are sliced from the user's replacement pack `29个角色_每人20套原创换装展示图_完整素材包.zip`: 29 transparent 5x4 sheets mapped row-major to the 20 supplied themes; do not mix the older placeholder overlays back in.
- Re-rendering the character/skin picker while selecting a card, character or filter must preserve the vertical scroll position and horizontal character-strip offset; only opening the modal or switching pool/view resets to the top.
- `niniGift42` must stay a complete 2:3 illustrated gift-card asset (`assets/backgrounds/daily-gift.webp`), never a transparent character portrait; the daily modal clips the whole card and lays transparent hit targets over its baked close/claim buttons.
- Opening animation backdrop `opening-portrait.webp` must contain only the static castle, bunting, confetti and empty pastel floor—never baked-in characters. Show Miki/Dia fully as the upper animated pair and Ran/Su fully as the lower pair; keep the original pot/pan/toast/counter props hidden so characters never look like objects.
- Keep the original diamond currency because it powers home construction/upgrades. The header has a `主页` button; the homepage presents `继续通关`, `进入家园`, `选择关卡`, and `游戏设置`, and the home screen has its own `主页` return button.
- Character and skin draws open a reveal popup with face-down cards. Players can tap individual cards to flip them or press `一键反转`; after all cards are revealed the button becomes `收下啦`.
- Gameplay expansion: normal levels track sweetheart energy (one per served dish, max 4) for four active slot skills: Ran swaps two ingredients, Miki creates a chosen base ingredient, Su clears a ghost or freezes the timer for 5s, Dia creates a wildcard that upgrades any non-max ingredient. Skills are disabled in special mini shifts.
- Every normal level has an ordered two-dish set bonus, a 7-second serving combo streak, and a 4-merge pity for direct coin drops; every third level opens a persistent three-choice blessing from triple-supply, +5s time, blocker shield, combo double, or coin rain.
