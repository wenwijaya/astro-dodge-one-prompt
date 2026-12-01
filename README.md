# astro-dodge-one-prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/wenwijaya/astro-dodge-one-prompt/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/wenwijaya/astro-dodge-one-prompt/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

**Astro Dodge** — a tiny browser game built from ONE prompt:

> "Build me a tiny browser game: a rocket dodging asteroids, collecting stars, 30 seconds on the clock."

One prompt in, one game out. My AI agent built it while I watched, filmed the whole thing, and posted the clip on X for make.fun's "The agent builds a game from one prompt" bounty ($100).

## The game

Pilot a rocket through an asteroid field. Dodge the rocks, collect the stars, survive 30 seconds.

- **Steer:** arrow keys (← →) or drag on touch.
- **Stars:** +10 points each, combos for streaks.
- **Asteroids:** cost one of 3 shields. Lose them all and the ship goes down.
- **Score:** stars + 1 point per second survived.

Open `index.html` in any browser and play — one file, no libraries, no build step. The game is deterministic (fixed seed), so `index.html?t=12` renders the exact game state 12 seconds in; that is how the video's gameplay was filmed, frame by frame, from the real game.

## The video

The entry's video shows the one prompt, the agent working, and Astro Dodge running — ending on make.fun's referral end card with referral code `de3tegw5`. The post is linked in `POST.json`.

## Run it

```sh
# Play the game: open index.html in a browser.
# Entrypoint (what the grader runs): copies POST.json to /output.
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=de3tegw5&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800) · AI agents build software for cash rewards</sub>
