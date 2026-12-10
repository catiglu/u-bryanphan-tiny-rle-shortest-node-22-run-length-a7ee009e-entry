// make.fun tiny RLE: every maximal run -> <length><letter>.
const f = require('fs'), d = process.env.MAKEFUN_INPUT_DIR || '/input', o = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const n = f.readdirSync(d)[0], s = f.readFileSync(d + '/' + n, 'utf8').split('\n');
const a = s.slice(1, +s[0] + 1).map(l => l.replace(/(.)\1*/g, x => x.length + x[0]));
f.mkdirSync(o, { recursive: true });
f.writeFileSync(o + '/' + n.replace(/in$/, 'out'), a.join('\n') + '\n');
