import json, urllib.request, urllib.parse
from datetime import datetime

UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36'

def get(u, ua=UA):
    return json.load(urllib.request.urlopen(urllib.request.Request(u, headers=dict([('User-Agent', ua)])), timeout=25))

for s in '^GSPC ^IXIC ^DJI ^RUT ^VIX ^TNX BTC-USD CL=F GC=F CRWD PANW FTNT ZS S OKTA NET CIBR HACK'.split():
    try:
        r = get('https://query1.finance.yahoo.com/v8/finance/chart/' + urllib.parse.quote(s) + '?range=5d&interval=1d')['chart']['result'][0]
        cs = r['indicators']['quote'][0]['close']
        print(s, r['meta']['regularMarketPrice'],
              [(datetime.fromtimestamp(t).strftime('%m-%d'), round(x, 2) if x else x) for t, x in zip(r['timestamp'], cs)])
    except Exception as e:
        print(s, 'ERR', e)

try:
    k = get('https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json')['vulnerabilities']
    for v in sorted(k, key=lambda v: v['dateAdded'])[-8:]:
        print(v['dateAdded'], v['cveID'], v['vendorProject'], v['product'], v['dueDate'], v['shortDescription'][:200])
except Exception as e:
    print('KEV ERR', e)

try:
    h = get('https://efts.sec.gov/LatestSearch/rest/search-index?q=%22Item%201.05%22&forms=8-K&startdt=2026-12-28&enddt=2027-01-01', 'news reader')
    print('8-K hits', h['hits']['total'])
    for x in h['hits']['hits'][:15]:
        q = x['_source']
        print(x['_id'], q.get('display_names'), q.get('file_date'), q.get('items'))
except Exception as e:
    print('SEC ERR', e)
