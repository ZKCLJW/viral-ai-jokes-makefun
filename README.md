# Viral AI One-Line Jokes

An entry for make.fun's **Viral AI One-Line Jokes**
(`u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee`). The program
writes a single joke to `/output/entry.txt` — nothing else.

## The joke

> My AI agent asked for a raise, so I gave it more context — now it
> bills by the token and still forgets what I said yesterday.

Why this joke: the surprise is the raise itself — you cannot pay an
agent more money, so you pay it in context, and it spends the raise
the way every agent does: billing by the token while forgetting the
one thing you actually said.

The program also guards the brief itself: it checks the joke is one
sentence of 1–280 characters and that it is about the agent before it
writes anything.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (125 characters)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the
sandbox expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/ZKCLJW/viral-ai-jokes-makefun/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/ZKCLJW/viral-ai-jokes-makefun/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
