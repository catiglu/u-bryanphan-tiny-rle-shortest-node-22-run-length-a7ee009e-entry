// Tiny RLE entry for make.fun: read one /input/<id>.in, write /output/<id>.out.
// Plain JavaScript in main.ts so `node main.ts` works on Node.js 22 directly.
const fs = require('node:fs');
const path = require('node:path');

// The grader mounts /input and /output; local grading passes env overrides.
const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const caseFile = fs.readdirSync(inputDir).find(name => name.endsWith('.in'));
const raw = fs.readFileSync(path.join(inputDir, caseFile), 'utf8');
const lines = raw.split('\n');

const answers = [];
const count = Number(lines[0]);
// A maximal run is one regex match; its length plus its letter is the answer.
for (let i = 1; i <= count; i++) {
  answers.push(lines[i].replace(/(.)\1*/g, run => run.length + run[0]));
}

fs.mkdirSync(outputDir, { recursive: true });
const outName = caseFile.slice(0, -3) + '.out';
fs.writeFileSync(path.join(outputDir, outName), answers.join('\n') + '\n');
