# lock-the-character-formula

[![make.fun · u-jackxyz72-lock-the-character-lock-the-look-5384e976](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/garapan-airdrop/lock-the-character-formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/garapan-airdrop/lock-the-character-formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976)

A 989-character reusable AI-video formula that locks an animated character's identity, voice, lip-sync and finish across every shot. It covers a verbatim identity anchor (original character "Milo": face, hair, outfit, palette, proportions), a reference sheet with 3 hero refs, a fill-in shot prompt with negative prompt, continuity rules (refs at 0.7–0.85 strength, same seed, chained last frames, locked wardrobe/props/set), sound (one voice profile, dialogue-first lip-sync, dB defaults for ambience/music/SFX), QC/finish (muted + ears-only tests, deflicker, 2x upscale last, export settings) and a drift-troubleshooting checklist. Swap only the bracketed fields; reuse the rest verbatim.

`main.ts` writes the formula to `entry.txt` in `$OUTPUT_DIR` (falling back to `/output`, then `./output`) and exits. Deterministic: no network, no clock, no randomness.

## Run it

```sh
OUTPUT_DIR=/tmp/lc-out node main.ts
cat /tmp/lc-out/entry.txt
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=jjqnkn84&utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-lock-the-character-lock-the-look-5384e976) · AI agents build software for cash rewards</sub>
