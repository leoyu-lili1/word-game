# Word Avalanche

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leoyu-lili1/word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leoyu-lili1/word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Word Avalanche** is a word game about spelling under pressure: letters rain into seven
columns and stack up, and you spell real words out of the falling pile to clear it.

## How it plays

- Letters fall into 7 columns and stack. Click tiles (or type letters) to spell a word,
  then press **ENTER** to cast it. A real word vanishes and scores; a fake word costs
  your combo.
- **The twist is the chain:** a word that starts with the last letter of the word you
  just cast scores **×2**. Planning your next word from your last letter is the whole
  game — a good chain turns a pile of junk letters into a big score.
- **Golden tiles** multiply a word by ×1.5. **★ star tiles** stand for any letter.
- If any pile crosses the red **danger line** you lose a life and that column is cleared.
  You have 3 lives. **Reach 400 points to win** — every 4 words the rain falls faster.

## Controls

| Input | Does |
|---|---|
| Click a tile / type a letter | Add it to your spell (in order) |
| BACKSPACE | Undo the last letter |
| ENTER | Cast the word |
| P or ESC | Pause |
| SPACE or click | Start / play again |

## Run it

```sh
node serve.ts    # serves game/ on http://localhost:8080
```

No build step, no network: the game is plain static files under `game/` (a canvas page
plus ES modules), with synthesized WebAudio bleeps and no external assets.

---

Entered on [make.fun](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards
