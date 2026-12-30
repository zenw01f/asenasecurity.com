const fs = require('fs');
const d = '/Users/mdesoto/github/asenasecurity.com/brief/';
const T = '/Users/mdesoto/Cloud Sync/claude_exec/AsenaBrief/config/template/asena-brief-template.html';
const lines = fs.readFileSync(T, 'utf8').split('\n');
if (lines[181].trim() !== '<!-- MARKET TAPE -->') throw new Error('start ' + lines[181]);
if (lines[463].trim() !== '</footer>') throw new Error('end ' + lines[463]);
if (!fs.readFileSync(d + 'archive/2026-12-29.html', 'utf8').includes('Edition #024')) throw new Error('archive');

let mid = '';
for (let i = 1; i <= 4; i++) mid += fs.readFileSync(d + '.e25_' + i + '.html', 'utf8');
let out = lines.slice(0, 181).join('\n') + '\n' + mid.replace(/\n+$/, '') + '\n' + lines.slice(464).join('\n');
out = out.replace("const EDITION = '2026-11-14';", "const EDITION = '2026-12-30';");
if (!out.includes("const EDITION = '2026-12-30';")) throw new Error('edition');
fs.writeFileSync(d + 'index.html', out);
fs.writeFileSync(d + '.e25_check.js', out.slice(out.lastIndexOf('<script>') + 8, out.lastIndexOf('</script>')));

const n = re => (out.match(re) || []).length;
console.log('stories', n(/class="(?:lead |card )?story"/g), 'cyber', n(/story" data-cat="cyber"/g), 'mkt', n(/story" data-cat="mkt"/g));
console.log('articles', n(/<article /g), n(/<\/article>/g), 'srcs', n(/class="srcs"/g), 'ritems', n(/class="ritem"/g));
console.log('div', n(/<div[ >]/g), n(/<\/div>/g), 'details', n(/<details/g), n(/<\/details>/g), 'section', n(/<section/g), n(/<\/section>/g), 'footer', n(/<footer/g), n(/<\/footer>/g));
const counts = [...out.matchAll(/(\d+) sources? · (\d+) articles?/g)].map(m => +m[2]);
console.log('article sum incl. hits', counts.reduce((a, b) => a + b, 0) + n(/<li class="story"/g));
for (const a of out.match(/<article [\s\S]*?<\/article>/g)) {
  const c = a.match(/(\d+) sources? · (\d+) articles?/);
  const li = (a.match(/<li>/g) || []).length, src = (a.split('<details')[0].match(/<a /g) || []).length;
  console.log(' card', c[1], c[2], 'links', src, 'li', li);
}
console.log('filters', [...out.matchAll(/data-[fr]="(\w+)"[^>]*>[^<]*<span class="n">(\d+)/g)].map(m => m[1] + ':' + m[2]).join(' '));
console.log('noindex', /<meta[^>]*noindex/.test(out), 'title', out.match(/<title>.*?<\/title>/)[0], 'st.seed css', out.includes('.st.seed'));
console.log('leftover', out.match(/class="sample"|\bsample\b(?!\{)|Halvorsen|Ridgeline|Quillfeather|Corvane|Ironvale|Kestrel|Tarnwell|Brindle|Mossgate|Calder|placeholder|December 29, 2026|#024|kill-the-newsletter/gi));
