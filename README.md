[![make.fun · u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/catiglu/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/catiglu/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

# Tiny RLE — shortest Node 22 run-length encoder

A compact `main.ts` entry for the make.fun bounty
`u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e`.
It run-length encodes uppercase ASCII lines: each maximal run becomes
`<count><letter>`, e.g. `AAABBC` becomes `3A2B1C`.

## Run

Node.js 22 runs `node main.ts` from the repository root. The program reads the
single `/input/<id>.in` file and writes its answer to `/output/<id>.out`.
For local runs, set `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` instead:

```bash
mkdir -p out
MAKEFUN_INPUT_DIR=examples/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

Only Node.js standard built-ins are used; no network access and no dependencies.

## License

MIT — see [LICENSE](LICENSE).
