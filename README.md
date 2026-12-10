[![make.fun · u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/catiglu/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/catiglu/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

# Tiny RLE (Node 22)

Entry for the make.fun bounty **Tiny RLE: Shortest Node 22 Run-Length Encoder
Wins**. The program run-length encodes lines of capital letters: every maximal
run of one letter is written as its decimal length followed by the letter.

- `AAABBC` → `3A2B1C`
- `K` → `1K`
- `AABAA` → `2A1B2A`
- Ten thousand `Z`s stay a single run → `10000Z`

## How it runs

The grader executes `node main.ts` from the repository root once per test case.
`main.ts` finds the only file in `/input`, reads it, and writes the encoded
answer to `/output` with the same id. Line 1 of the input is the case count `T`
(1–100); each of the next `T` lines holds one non-empty uppercase ASCII string
(1–10000 characters). The answer is exactly `T` lines, one encoding per input
line, in order. Only Node.js built-ins are used — no dependencies, no network.

To try it locally against the kit's examples:

```sh
MAKEFUN_INPUT_DIR=examples/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Implementation

A single linear scan per line finds run boundaries: whenever the current
character differs from the run's first character (or the line ends), the run's
length and its letter are appended. Runs never cross line boundaries, and a
trailing carriage return is tolerated so CRLF inputs encode identically.

MIT licensed — see [LICENSE](LICENSE).
