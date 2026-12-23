import sys, re
d = '/Users/mdesoto/github/asenasecurity.com/brief/'
lines = open(d + 'index.html', encoding='utf-8').read().split('\n')
assert lines[181].strip() == '<!-- MARKET TAPE -->', lines[181]
assert lines[463].strip() == '</footer>', lines[463]
mid = ''.join(open(d + '.e20_%d.html' % i, encoding='utf-8').read() for i in range(1, 6))
out = '\n'.join(lines[:181]) + '\n' + mid.rstrip('\n') + '\n' + '\n'.join(lines[464:])
out = out.replace("const EDITION = '2026-11-14';", "const EDITION = '2026-12-23';")
assert "const EDITION = '2026-12-23';" in out
open(d + 'index.html', 'w', encoding='utf-8').write(out)
s = out[out.rfind('<script>') + 8: out.rfind('</script>')]
open(d + '.e20_check.js', 'w', encoding='utf-8').write(s)
print('ok')
