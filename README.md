[![make.fun · u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/catiglu/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/catiglu/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

# Tiny RLE (Node 22)

make.fun bounty entry: run-length encode uppercase ASCII lines.

Each maximal run of one letter becomes its decimal length then the letter:
`AAABBC` -> `3A2B1C`, `K` -> `1K`, `AABAA` -> `2A1B2A`. Runs never cross a line
boundary, so 10,000 `Z`s stay one run: `10000Z`.

## Run

Node.js 22 runs `main.ts` from the repo root once per test: it reads the single
`/input/<id>.in` and writes `/output/<id>.out`. Node built-ins only, no deps.

Local check: `MAKEFUN_INPUT_DIR=examples/input MAKEFUN_OUTPUT_DIR=out node main.ts`

## Implementation

`/(.)\1*/g` matches each maximal run and the replacement emits `run.length + run[0]`.
Line 1 gives the count `T`; the next `T` lines are encoded in order.

MIT, see [LICENSE](LICENSE).
