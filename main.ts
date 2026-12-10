// Tiny RLE entry (make.fun): run-length encode each uppercase ASCII line.
// Node 22 runs this file directly, once per test: read the only /input/<id>.in
// and write /output/<id>.out, one "<count><letter>" encoding per input line.
const { readdirSync, readFileSync, mkdirSync, writeFileSync } = require('node:fs');

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const name = readdirSync(inputDir)[0];
const lines = readFileSync(inputDir + '/' + name, 'utf8').split('\n');
const encoded = [];
for (let i = 1; i <= +lines[0]; i++) {
  const line = lines[i].replace(/\r$/, ''); // tolerate CRLF input
  let result = '', run = 1;
  for (let j = 1; j <= line.length; j++) {
    if (j === line.length || line[j] !== line[j - 1]) {
      result += run + line[j - 1];
      run = 1;
    } else {
      run++;
    }
  }
  encoded.push(result);
}

const outName = name.endsWith('.in') ? name.slice(0, -2) + 'out' : name + '.out';
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + '/' + outName, encoded.join('\n') + '\n');
