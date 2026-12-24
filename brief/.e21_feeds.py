import sys, re, html, subprocess

def clean(s):
    s = s.replace("<![CDATA[", "").replace("]]>", "")
    return re.sub(r"\s+", " ", re.sub("<[^>]+>", " ", html.unescape(s))).strip()

def tag(names, item):
    m = re.search(r"<(?:%s)(?: [^>]*)?>(.*?)</(?:%s)>" % (names, names), item, re.S)
    return clean(m.group(1)) if m else ""

args = sys.argv[1:]
for i in range(0, len(args), 2):
    url, n = args[i], int(args[i + 1])
    r = subprocess.run(["curl", "-sL", "-m", "25", "-A", "Mozilla/5.0 (compatible; feed reader)",
                        "-w", "\nHTTP:%{http_code}", url], capture_output=True)
    t = r.stdout.decode("utf-8", "replace")
    print("\n===", url, t[-8:])
    for it in re.findall(r"<(?:item|entry)[ >].*?</(?:item|entry)>", t, re.S)[:n]:
        link = tag("link", it)
        if not link:
            m = re.search(r'<link[^>]*href="([^"]+)', it)
            link = m.group(1) if m else ""
        print("-", tag("title", it), "|", tag("pubDate|published|updated", it)[:22], "|", link, "|",
              tag("description|summary", it)[:260])
