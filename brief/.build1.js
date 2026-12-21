const fs=require('fs');
const p='/Users/mdesoto/github/asenasecurity.com/brief/index.html';
const L=fs.readFileSync(p,'utf8').split('\n');
const rep=(a,b,t)=>L.splice(a-1,b-a+1,...t.split('\n'));
const row=(sf,st,lab,dt,name,desc,amt,small,inv,links)=>`      <div class="ritem" data-sf="${sf}">
        <div><span class="st ${st}">${lab}</span><span class="dt">${dt}</span></div>
        <div><h5>${name}</h5><p>${desc}</p></div>
        <div class="amt">${amt}<small>${small}</small></div>
        <div class="inv">${inv}</div>
        <div class="rs">${links.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('')}</div>
      </div>`;
const TS=["Fortune Term Sheet","https://fortune.com/newsletters/termsheet/"];
const rows=[
 row('seed','seed','Seed','Dec 21','Sablefell','London-based developer of AI-powered security technology for enterprises and government. Pre-seed round.','$7M','pre-seed','Lead: <b>Balderton Capital</b> · Revent, Seedcamp, Entrepreneurs First, angels',[TS]),
 row('b','b','Series B','Dec 17','Irregular','San Francisco AI security research lab that tests frontier AI models for vulnerabilities and builds defenses.','$200M','Series B','Lead: <b>Greenoaks</b> · Thrive Capital, Sequoia Capital, Redpoint Ventures, Swish Ventures',[TS]),
 row('c','c','Series D','Dec 17','Doppel','AI-powered protection against phishing, impersonation and fraud for businesses.','$150M','Series D','Lead: <b>9Yards Capital</b> · Sony Innovation Fund, 1789 Capital, Demeter Group',[TS]),
 row('pe','pe','PE-backed buy','Dec 17','ITsMine','Israeli software that tracks sensitive files and lets companies revoke access remotely. Bought by CTERA, which is backed by PSG Equity.','undisclosed','','Buyer: <b>CTERA</b> (PSG Equity portfolio)',[TS]),
 row('b','b','Series B','Dec 15','Aurascape','Santa Clara AI security platform covering agent identity, data security and threat detection.','$55M','Series B','Lead: <b>Seligman Ventures</b>, <b>Mayfield</b> · Menlo Ventures, Celesta, CrossPoint Capital',[["Let's Data Science","https://letsdatascience.com/news/aurascape-raises-55-million-series-b-launches-zero-bypass-ai-663d87bb"],["Beinsure","https://beinsure.com/news/aurascape-raises-55mn-series-b/"]]),
].join('\n');
rep(462,464,`  <footer>
    The Asena Brief · Edition #018 · Monday, December 21, 2026 · curated for Asena Security. <b>Notes from this run:</b> this run had web search only, with no direct page fetching, so stories come from search results and several are a few days old because fresher items were not surfaced. Most listed sources (Krebs, The Hacker News, Troy Hunt, Schneier, SANS ISC, SecureWorld, CISA, Reuters, AP, CNBC, Yahoo Finance, MarketWatch, SEC EDGAR, Crunchbase, TechCrunch, PE Hub) were not scanned directly, and where a Hacker News item had no direct link the card points to its homepage. Market tape shows Friday Dec 18 closes (no VIX, yields or other levels), taken from La Nacion, Finviz and The Star roundups. The vCenter item has an unclear update date, and the easyDNS and GitHub items are from late November and Dec 11. Startup-radar rows come from the Fortune Term Sheet extract (no public article links, so they point to its homepage) plus Lets Data Science and Beinsure for Aurascape. Cognition's Zellic purchase is a quick hit because the buyer is not a PE firm. <a href="/privacy.html">Privacy</a> · <a href="/terms.html">Terms</a>
  </footer>`);
rep(396,459,rows);
rep(380,393,`      <div class="rstat"><div class="v">5</div><div class="l">Events tracked</div></div>
      <div class="rstat"><div class="v">$412M</div><div class="l">Raised in rounds</div></div>
      <div class="rstat"><div class="v">undisclosed</div><div class="l">IPO and PE deals</div></div>
      <div class="rstat"><div class="v">4 of 5</div><div class="l">Aimed at AI security</div></div>
    </div>
    <p class="rtrend"><b>This week:</b> money is going to AI-focused security, from frontier-model testing (Irregular) to brand-fraud defense (Doppel) and agent identity (Aurascape). The only buyout-style deal was a PE-backed add-on for file-access software. No IPOs were found.</p>
    <div class="controls" role="toolbar" aria-label="Filter startup events" style="border-bottom:0;padding-top:0">
      <button class="fbtn rf" data-r="all" aria-pressed="true">All<span class="n">5</span></button>
      <button class="fbtn rf" data-r="seed" aria-pressed="false">Seed<span class="n">1</span></button>
      <button class="fbtn rf" data-r="a" aria-pressed="false">Series A<span class="n">0</span></button>
      <button class="fbtn rf" data-r="b" aria-pressed="false">Series B<span class="n">2</span></button>
      <button class="fbtn rf" data-r="c" aria-pressed="false">Series C+<span class="n">1</span></button>
      <button class="fbtn rf" data-r="ipo" aria-pressed="false">IPO<span class="n">0</span></button>
      <button class="fbtn rf" data-r="pe" aria-pressed="false">PE buyout<span class="n">1</span></button>`);
rep(365,372,`        <h5><span>Source Health</span><span>7</span></h5>
        <table>
          <tr><td><span class="dot warn"></span>Cyber news (BleepingComputer, The Record, Dark Reading, Sophos)</td><td class="num">via search</td></tr>
          <tr><td><span class="dot warn"></span>Krebs, Hacker News, Troy Hunt, Schneier, SANS, SecureWorld, CISA</td><td class="num">not scanned</td></tr>
          <tr><td><span class="dot warn"></span>Market roundups</td><td class="num">via search</td></tr>
          <tr><td><span class="dot warn"></span>Reuters, AP, CNBC, MarketWatch, Yahoo, SEC EDGAR</td><td class="num">not scanned</td></tr>
          <tr><td><span class="dot warn"></span>WSJ / Bloomberg</td><td class="num">headline only</td></tr>
          <tr><td><span class="dot ok"></span>Fortune Term Sheet</td><td class="num">OK · 3 editions</td></tr>
          <tr><td><span class="dot warn"></span>Crunchbase, TechCrunch, PE Hub, SecurityWeek funding</td><td class="num">not scanned</td></tr>
        </table>
        <div class="note">Paywalled stories are summarized from headlines and abstracts. Click through to read in full.</div>`);
fs.writeFileSync(p,L.join('\n').replace("const EDITION = '2026-11-14'","const EDITION = '2026-12-21'"));
