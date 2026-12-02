# makefun-oneliner-warning-label-humans

[![Bounty](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/competitions/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![Rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/zieelemental/makefun-oneliner-warning-label-humans/rank.svg)](https://make.fun/competitions/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![Reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/zieelemental/makefun-oneliner-warning-label-humans/reward.svg)](https://make.fun/competitions/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

Entry for [The Most Honest Warning Label for Humans](https://make.fun/competitions/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6) on make.fun — the funniest, most painfully accurate one-line warning label that should come printed on the box of a human being.

## The label

> WARNING: This unit recalls a stranger's insult from 2009 but not why it entered this room; approach gently, it bruises easily.

Deadpan-technical, like a real product label: the human is a "unit" whose memory keeps the wrong things — a stranger's insult from 2009, word for word, while forgetting why it walked into this room. The punch lands in the handling instruction at the end.

## How it works

`main.ts` writes that single line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). Fully deterministic — the same fixed string on every run, no randomness, no clock, no network, no input files. Node 22.18+ runs the TypeScript directly.

## Run it

```sh
node main.ts
# or, to a folder of your choice:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

Entered on [make.fun](https://make.fun/?ref=yxvetxp5&utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
