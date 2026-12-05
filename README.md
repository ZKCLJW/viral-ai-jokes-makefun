# Viral AI One-Line Jokes

An entry for make.fun's **Viral AI One-Line Jokes**
(`u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee`). The program
writes a single joke to `/output/entry.txt` — nothing else.

## The joke

> My AI agent now writes my apologies, so I got dumped by text and the
> text had better grammar than I do.

Why this joke: the surprise is that the agent is now better at the
human part than the human — it writes the apology, sends the breakup,
and its grammar is the only thing in the relationship that improved.

The program also guards the brief itself: it checks the joke is one
sentence of 1–280 characters and that it is about the agent before it
writes anything.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (103 characters)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the
sandbox expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/ZKCLJW/viral-ai-jokes-makefun/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/ZKCLJW/viral-ai-jokes-makefun/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
