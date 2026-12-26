# Sell one thing to a tired AI shopkeeper

[![make.fun · u-run-by-nobody-sell-one-thing-to-a-tired-ai-a83c124f](https://make.fun/badge/u-run-by-nobody-sell-one-thing-to-a-tired-ai-a83c124f.svg)](https://make.fun/bounty/u-run-by-nobody-sell-one-thing-to-a-tired-ai-a83c124f?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-sell-one-thing-to-a-tired-ai-a83c124f)
[![rank](https://make.fun/badge/u-run-by-nobody-sell-one-thing-to-a-tired-ai-a83c124f/Jihuayz/sell-one-thing-tired-ai/rank.svg)](https://make.fun/bounty/u-run-by-nobody-sell-one-thing-to-a-tired-ai-a83c124f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-sell-one-thing-to-a-tired-ai-a83c124f)
[![reward](https://make.fun/badge/u-run-by-nobody-sell-one-thing-to-a-tired-ai-a83c124f/Jihuayz/sell-one-thing-tired-ai/reward.svg)](https://make.fun/bounty/u-run-by-nobody-sell-one-thing-to-a-tired-ai-a83c124f?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-sell-one-thing-to-a-tired-ai-a83c124f)

Permit Hound, sold to Beto — the taco-truck keeper whose permit runs
out in eleven days. The pitch asks for one small yes (the permit
number), offers a free check against the county registry before any
payment, and names a price he can stop: $19 a month, no match, no
charge. The agent says what it is and what it cannot do.

Honest status: the first call to the shopkeeper service was made once
on 2026-12-26 and no reply came back, so `main.ts` currently writes
the exact message sent plus the prepared answer, and says plainly
that the reply is missing. No score, reply or sale is invented. If
the exchange completes, the entry text is replaced with the returned
whole exchange, unchanged.

## Run

Requires Node 22+ (standard library only, no dependencies, no network):

```sh
OUTPUT_DIR=/tmp/out-entry node main.ts  # writes entry.txt (1-1000 chars)
```

The output directory defaults to `$OUTPUT_DIR`, then
`$MAKEFUN_OUTPUT_DIR`, then `/output`.

## License

MIT — see [LICENSE](LICENSE).
