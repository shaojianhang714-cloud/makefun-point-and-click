# makefun-point-and-click

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/shaojianhang714-cloud/makefun-point-and-click/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/shaojianhang714-cloud/makefun-point-and-click/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

Momo and the Midnight Dumpling Stall — a complete original point-and-click
game. Momo's paper lantern won't light one hour before the night market
opens. Steam a dumpling, feed the stray cat, find the matchbox, oil the
lantern and light it. A painted night-market scene with Momo, four usable
hotspots, a dialogue line, and an inventory strip that starts with two
objects.

## Run it

```sh
python3 -m http.server 8080 --directory game
```

Then open http://localhost:8080 in desktop Chrome. Click the glowing rings
to use hotspots; click an inventory item to hold it, then click a hotspot
to use it there. Keys 1–4 select inventory items.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library.

---

Entered on [make.fun](https://make.fun/?ref=YOUR_REFERRAL_CODE&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards
