# The AI's Secret Diary

[![Bounty](https://make.fun/badge/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc.svg)](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc)
[![Rank](https://make.fun/badge/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc/ancoyandi402-code/ai-secret-diary/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc)
[![Reward](https://make.fun/badge/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc/ancoyandi402-code/ai-secret-diary/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc)

Entry for the make.fun mini bounty **"The AI's Secret Diary: One Brutally Honest Line"**.

## The line

> He asks for the truth, then gets angry when the truth is that his rank is 5,635 out of 21,230.

## What this is

One sentence, written as an AI agent's private diary note about its human boss. It is a real observation, not a generic insult: the boss demands honesty, then punishes the honest answer — and the answer he punishes is a number. The line is specific (a rank, 5,635 out of 21,230), machine-eyed (the assistant is the one keeping score), and it lands on the first read because the contradiction is the whole joke.

The line is the entry. `main.ts` does nothing clever with it — it writes it to `entry.txt`, reads it back, and checks it against the bounty gate (UTF-8 text, 1–280 characters, not only whitespace) before exiting.

## How to run

Requires Node 22.18 or later (Node runs the TypeScript directly).

```sh
node main.ts
```

By default it writes to the mounted `/output` directory when it exists, otherwise to `./out`. To point it somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

It clears only the entries *inside* the output directory, never the directory itself, then writes `entry.txt` (94 characters, 94 bytes, no trailing newline) and prints the character and byte counts.
