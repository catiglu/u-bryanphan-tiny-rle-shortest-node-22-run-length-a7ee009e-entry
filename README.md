[![make.fun · u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/catiglu/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/catiglu/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

# Tiny RLE (Node 22)

Entry for the make.fun bounty
`u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e`.

The program run-length encodes uppercase ASCII lines. Every maximal run of one
letter is written as its decimal length followed by the letter, so `AAABBC`
becomes `3A2B1C`, `K` becomes `1K`, and `AABAA` becomes `2A1B2A`. Runs never
cross line boundaries, and a run of 10,000 `Z`s stays one run: `10000Z`.

## How it runs

Node.js 22 executes `main.ts` from the repository root, once per test. The
program reads the single `/input/<id>.in` file and writes `/output/<id>.out`.
Standard input is unused.

For a local check, point the two environment overrides at real folders:

```bash
mkdir -p out
MAKEFUN_INPUT_DIR=examples/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

Only Node built-ins are used: no dependencies, no network, no build step.

## Implementation

One regular expression does the work: `/(.)\1*/g` matches each maximal run, and
the replacement emits `run.length + run[0]`. The file is split on `\n`, the
first line gives the count `T`, and the next `T` lines are encoded in order.
The output keeps one line per input line, with a trailing newline.

## License

MIT, see [LICENSE](LICENSE).
