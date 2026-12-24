const fs = require('fs');
const d = '/Users/mdesoto/github/asenasecurity.com/brief/';
const lines = fs.readFileSync(d + 'index.html', 'utf8').split('\n');
if (lines[181].trim() !== '<!-- MARKET TAPE -->') throw new Error('start ' + lines[181]);
if (lines[463].trim() !== '</footer>') throw new Error('end ' + lines[463]);
let mid = '';
for (let i = 1; i <= 5; i++) mid += fs.readFileSync(d + '.e21_' + i + '.html', 'utf8');
let out = lines.slice(0, 181).join('\n') + '\n' + mid.replace(/\n+$/, '') + '\n' + lines.slice(464).join('\n');
out = out.replace("const EDITION = '2026-11-14';", "const EDITION = '2026-12-24';");
if (!out.includes("const EDITION = '2026-12-24';")) throw new Error('edition');
fs.writeFileSync(d + 'index.html', out);
fs.writeFileSync(d + '.e21_check.js', out.slice(out.lastIndexOf('<script>') + 8, out.lastIndexOf('</script>')));

const n = re => (out.match(re) || []).length;
console.log('stories', n(/class="(?:lead |card )?story"/g), 'cyber', n(/story" data-cat="cyber"/g), 'mkt', n(/story" data-cat="mkt"/g));
console.log('articles', n(/<article /g), n(/<\/article>/g), 'srcs', n(/class="srcs"/g), 'ritems', n(/class="ritem"/g));
console.log('div', n(/<div[ >]/g), n(/<\/div>/g), 'details', n(/<details/g), n(/<\/details>/g));
const counts = [...out.matchAll(/(\d+) sources? · (\d+) articles?/g)].map(m => +m[2]);
console.log('article sum incl. hits', counts.reduce((a, b) => a + b, 0) + n(/<li class="story"/g));
console.log('noindex', /<meta[^>]*noindex/i.test(out), 'sample/template text',
  out.match(/class="sample"|\bsample\b(?!\{)|Halvorsen|Ridgeline|Quillfeather|Corvane|Ironvale|Kestrel|Tarnwell|Brindle|Mossgate|placeholder/gi));
