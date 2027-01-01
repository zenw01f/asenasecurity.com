import urllib.request, re, html, concurrent.futures as c
from email.utils import parsedate_to_datetime as p
from datetime import datetime, timedelta, timezone
import xml.etree.ElementTree as E

F = {
 'BC': 'https://www.bleepingcomputer.com/feed/',
 'Record': 'https://therecord.media/feed',
 'Krebs': 'https://krebsonsecurity.com/feed/',
 'DR': 'https://www.darkreading.com/rss.xml',
 'THN': 'https://feeds.feedburner.com/TheHackersNews',
 'SW': 'https://www.securityweek.com/feed/',
 'Hunt': 'https://www.troyhunt.com/rss/',
 'Schneier': 'https://www.schneier.com/feed/atom/',
 'SANS': 'https://isc.sans.edu/rssfeed_full.xml',
 'SecureWorld': 'https://www.secureworld.io/industry-news/rss.xml',
 'CISA': 'https://www.cisa.gov/cybersecurity-advisories/all.xml',
 'CNBC': 'https://www.cnbc.com/id/100003114/device/rss/rss.html',
 'CNBCtech': 'https://www.cnbc.com/id/19854910/device/rss/rss.html',
 'MW': 'https://feeds.content.dowjones.io/public/rss/mw_topstories',
 'WSJ': 'https://feeds.content.dowjones.io/public/rss/RSSMarketsMain',
 'WSJtech': 'https://feeds.content.dowjones.io/public/rss/RSSWSJD',
 'Bloomberg': 'https://feeds.bloomberg.com/markets/news.rss',
 'BBGtech': 'https://feeds.bloomberg.com/technology/news.rss',
 'Yahoo': 'https://finance.yahoo.com/news/rssindex',
 'Crunchbase': 'https://news.crunchbase.com/feed/',
 'TC': 'https://techcrunch.com/feed/',
 'TCsec': 'https://techcrunch.com/category/security/feed/',
 'Renaissance': 'https://www.renaissancecapital.com/IPO-Center/News',
 'PEHub': 'https://www.pehub.com/feed/',
 'AP': 'https://apnews.com/hub/business',
 'Reuters': 'https://www.reuters.com/technology/cybersecurity/',
}
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130 Safari/537.36'

def g(k):
    try:
        return k, urllib.request.urlopen(urllib.request.Request(F[k], headers=dict([('User-Agent', UA)])), timeout=25).read()
    except Exception as e:
        return k, e

def cl(q):
    return re.sub(r'\s+', ' ', html.unescape(re.sub('<[^>]+>', ' ', html.unescape(q or '')))).strip()

cut = datetime.now(timezone.utc) - timedelta(hours=34)
short = ('MW', 'Yahoo', 'WSJ', 'Bloomberg', 'BBGtech', 'WSJtech', 'CNBC', 'CNBCtech')
for k, r in c.ThreadPoolExecutor(12).map(g, F):
    if isinstance(r, Exception):
        print('##', k, 'FAIL', r)
        continue
    try:
        t = E.fromstring(r.strip())
    except Exception as e:
        print('##', k, 'not xml', len(r), 'bytes')
        txt = r.decode('utf-8', 'replace')
        seen = []
        for u, a in re.findall(r'<a[^>]+href="([^"]+)"[^>]*>(.*?)</a>', txt, re.S):
            a = cl(a)
            if len(a) > 35 and a not in seen:
                seen.append(a)
                print('-', a[:150], '|', u)
            if len(seen) >= 30:
                break
        continue
    its = [x for x in t.iter() if x.tag.split('}')[-1] in ('item', 'entry')]
    print('##', k, len(its))
    n = 0
    for i in its:
        d = dict()
        for x in i:
            d.setdefault(x.tag.split('}')[-1], x.text or x.get('href') or '')
        s = d.get('pubDate') or d.get('published') or d.get('updated') or ''
        try:
            dt = p(s)
        except Exception:
            try:
                dt = datetime.fromisoformat(s.replace('Z', '+00:00'))
            except Exception:
                dt = None
        if dt and dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        if dt and dt < cut:
            continue
        n += 1
        if n > 22:
            break
        L = 0 if k in short else 230
        print('-', dt.strftime('%d %H:%MZ') if dt else s, cl(d.get('title')), '|',
              cl(d.get('description') or d.get('summary'))[:L], '|', d.get('link', '').strip().split('?')[0])
