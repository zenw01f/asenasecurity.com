const fs = require('fs');
const d = '/Users/mdesoto/github/asenasecurity.com/brief/';
const T = '/Users/mdesoto/Cloud Sync/claude_exec/AsenaBrief/config/template/asena-brief-template.html';
const lines = fs.readFileSync(T, 'utf8').split('\n');
if (lines[181].trim() !== '<!-- MARKET TAPE -->') throw new Error('start ' + lines[181]);
if (lines[463].trim() !== '</footer>') throw new Error('end ' + lines[463]);

// Radar: the same three deals are still inside the 7-day window; only the trend line and footer change.
let radar = fs.readFileSync(d + '.e22_5.html', 'utf8');
const swap = (re, s) => { if (!re.test(radar)) throw new Error('missing ' + re); radar = radar.replace(re, () => s); };
swap(/<p class="rtrend">[\s\S]*?<\/p>/, `<p class="rtrend"><b>This week:</b> no new cybersecurity funding rounds, IPOs or private-equity deals turned up over the holiday weekend, so these three rows carry over from Friday. Private equity still leads: Eurazeo's majority stake in Secomea and the shareholder vote clearing Varonis's sale to Thoma Bravo's Proofpoint. Fortune Term Sheet is off until Jan 4.</p>`);
swap(/<footer>[\s\S]*?<\/footer>/, `<footer>
    The Asena Brief · curated for Asena Security · Stories reported by more than one outlet are merged into one entry with every source listed. Choices this edition: it covers Friday morning through Monday morning and was finished later than usual, so the tape shows early Monday trading instead of a closing level; Yahoo's page has no time stamp, so the 10 AM ET time is estimated from its market countdown. The Huntress blog and Blackboard's status page are counted as sources. HaloPSA leads because working attack code is public and self-hosted customers must patch themselves. PaperCut, Friday's lead, is a Quick Hit because we could not confirm whether its fix has been released. The startup radar rows were checked for Friday's edition and carried over; purchases by security vendors rather than private-equity firms are not on the radar. Some listed sources failed or were not scanned (see Source Health). Summaries are original and attribute claims to the outlets named.
  </footer>`);

let mid = '';
for (let i = 1; i <= 4; i++) mid += fs.readFileSync(d + '.e23_' + i + '.html', 'utf8');
mid += radar;
let out = lines.slice(0, 181).join('\n') + '\n' + mid.replace(/\n+$/, '') + '\n' + lines.slice(464).join('\n');
out = out.replace("const EDITION = '2026-11-14';", "const EDITION = '2026-12-28';");
if (!out.includes("const EDITION = '2026-12-28';")) throw new Error('edition');
fs.writeFileSync(d + 'index.html', out);
fs.writeFileSync(d + '.e23_check.js', out.slice(out.lastIndexOf('<script>') + 8, out.lastIndexOf('</script>')));

const n = re => (out.match(re) || []).length;
console.log('stories', n(/class="(?:lead |card )?story"/g), 'cyber', n(/story" data-cat="cyber"/g), 'mkt', n(/story" data-cat="mkt"/g));
console.log('articles', n(/<article /g), n(/<\/article>/g), 'srcs', n(/class="srcs"/g), 'ritems', n(/class="ritem"/g));
console.log('div', n(/<div[ >]/g), n(/<\/div>/g), 'details', n(/<details/g), n(/<\/details>/g), 'section', n(/<section/g), n(/<\/section>/g), 'footer', n(/<footer/g), n(/<\/footer>/g));
const counts = [...out.matchAll(/(\d+) sources? · (\d+) articles?/g)].map(m => +m[2]);
console.log('article sum incl. hits', counts.reduce((a, b) => a + b, 0) + n(/<li class="story"/g));
console.log('filters', [...out.matchAll(/data-[fr]="(\w+)"[^>]*>[^<]*<span class="n">(\d+)/g)].map(m => m[1] + ':' + m[2]).join(' '));
console.log('list items per details', [...out.matchAll(/(\d+) sources · (\d+) articles[\s\S]*?<\/details>/g)].map(m => m[2] + '=' + (m[0].match(/<li>/g) || []).length).join(' '));
console.log('noindex', /<meta[^>]*noindex/i.test(out), 'kill-the-newsletter', /kill-the-newsletter/.test(out), 'title', (out.match(/<title>.*<\/title>/) || [])[0]);
console.log('leftover', out.match(/class="sample"|\bsample\b(?!\{)|Halvorsen|Ridgeline|Quillfeather|Corvane|Ironvale|Kestrel|Tarnwell|Brindle|Mossgate|placeholder|December 25|#022/gi));
