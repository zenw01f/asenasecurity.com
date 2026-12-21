const fs=require('fs');
const p='/Users/mdesoto/github/asenasecurity.com/brief/index.html';
const L=fs.readFileSync(p,'utf8').split('\n');
const rep=(a,b,t)=>L.splice(a-1,b-a+1,...t.split('\n'));
const a=(n,u)=>`<a href="${u}" target="_blank" rel="noopener">${n}</a>`;
const BC='https://bleepingcomputer.com/news/security/nemesiis-exploitation-from-reconnaissance-to-ransomware';
const REC='https://therecord.media/cisa-researchers-warn-of-ransomware-gangs-exploiting-nemesIIS';
const DR='https://darkreading.com/vulnerabilities-threats/self-spreading-nemesiis-worm-vulnerable-servers';
const SOP='https://www.sophos.com/en-us/blog/nemesiis-leads-to-multiple-strains-of-ransomware';
const THN='https://thehackernews.com';
const MKT=[['La Nacion','https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-friday-12182026-nid18122026/'],['Finviz','https://finviz.com/news/435352/dow-adds-600-points-as-stocks-secure-weekly-wins'],['The Star','https://www.thestar.com.my/news/world/2026/12/19/us-stocks-close-higher-extending-rebound-for-3rd-session']];

const main=`      <!-- LEAD STORY -->
      <article class="lead story" data-cat="cyber">
        <div class="tags"><span class="sev xb">Lead story</span><span class="sev crit">Critical</span><span class="tag">Ransomware · Exploited flaw</span></div>
        <h2>NemesIIS, the Microsoft IIS flaw exploited within a day of its patch, is now fueling several ransomware strains</h2>
        <p class="dek">CISA flags the bug as used by ransomware gangs, and Sophos says restarting IIS does not remove an intruder who has already stolen the server's keys.</p>
        <div class="body">
          <p>NemesIIS (CVE-2026-142748) is an unauthenticated remote-code-execution flaw in classic ASP.NET on the .NET Framework when hosted on IIS. Microsoft patched it on December 8, and according to the reporting, mass exploitation began within about 24 hours. CISA added it to its Known Exploited Vulnerabilities catalog on December 9 and has since tagged it as used in ransomware campaigns.</p>
          <p>Sophos traced attacks leading to Weaxor ransomware and a strain that appends a ".sorry" extension, and described one software company where at least six servers were hit. Outlets report the pace varies a lot: one chain reached encryption in 57 seconds, another took about 22 hours. Dark Reading covers a self-spreading worm variant and attackers hunting for ASP.NET machine keys, which let them keep access after a patch.</p>
          <p>Sophos advises that servers confirmed as exploited should have their ASP.NET machine keys regenerated, since a restart alone is not enough. A separate IIS flaw got an emergency Microsoft update on December 10, so teams should check both. Details such as victim counts differ between outlets.</p>
        </div>
        <p class="why" style="margin-top:12px"><b>Why it matters:</b> Confirm every internet-facing IIS and Exchange server is patched, then look for signs of earlier compromise and rotate machine keys rather than assuming the patch closed the door. Time between patch and exploitation is now measured in hours.</p>
        <div class="srcs"><span class="lbl">Reported by</span>
          ${a('BleepingComputer',BC)}
          ${a('The Record',REC)}
          ${a('Dark Reading',DR)}
          ${a('Sophos',SOP)}
          <details class="arts"><summary><span class="count">4 sources · 4 articles</span></summary>
            <ol>
              <li>${a('NemesIIS exploitation: from reconnaissance to ransomware',BC)}<span class="o">BleepingComputer</span></li>
              <li>${a('CISA and researchers warn of ransomware gangs exploiting NemesIIS',REC)}<span class="o">The Record</span></li>
              <li>${a('Self-spreading NemesIIS worm targeting vulnerable servers',DR)}<span class="o">Dark Reading</span></li>
              <li>${a('NemesIIS leads to multiple strains of ransomware',SOP)}<span class="o">Sophos</span></li>
            </ol></details>
        </div>
      </article>

      <!-- CYBER -->
      <div class="sechead story-sec" data-sec="cyber"><h3>Cybersecurity</h3><span>Threats, vulnerabilities, breaches</span></div>
      <div class="cards">
        <article class="card story" data-cat="cyber">
          <div class="tags"><span class="sev high">High</span><span class="tag">Breach · Developer platform</span></div>
          <h4>GitHub reportedly confirms exposure of about 4,300 internal repositories, including enterprise customer data</h4>
          <p class="sum">The Hacker News reports that GitHub disclosed an incident on December 11 in which roughly 4,300 internal repositories were exposed and some enterprise customer data was among the material. Details on how access was gained were not in the snippet reviewed, so treat the specifics as unconfirmed until read in the original article.</p>
          <p class="sum extra">Code repositories often contain tokens, API keys and configuration that outlive the incident itself. Together with other recent breaches of developer-facing vendors, it keeps source-hosting platforms on the list of supply-chain risks.</p>
          <p class="why"><b>Why it matters:</b> Rotate any secret that could have been shared with a hosting provider, and ask critical vendors how they scan their own repositories for credentials.</p>
          <div class="srcs"><span class="lbl">Reported by</span>
            ${a('The Hacker News',THN)}
            <span class="count">1 source · 1 article</span></div>
        </article>
        <article class="card story" data-cat="cyber">
          <div class="tags"><span class="sev high">High</span><span class="tag">Ransomware · VMware</span></div>
          <h4>CISA flags a critical VMware vCenter remote-code-execution flaw as used by ransomware gangs</h4>
          <p class="sum">BleepingComputer reports that CISA updated its Known Exploited Vulnerabilities entry for a critical vCenter remote-code-execution bug (CVE-2026-59310) to show that ransomware groups are using it. The flaw was patched in July, so the exposure is mainly organizations that have not updated their management servers.</p>
          <p class="sum extra">The exact date of the CISA update was not clear from the search result, so this may predate the coverage window. vCenter controls entire virtual environments, which makes it a high-value target once an attacker has a foothold.</p>
          <p class="why"><b>Why it matters:</b> Check that vCenter is patched and not reachable from the internet, and restrict management interfaces to a separate administrative network.</p>
          <div class="srcs"><span class="lbl">Reported by</span>
            ${a('BleepingComputer','https://www.bleepingcomputer.com/news/security/cisa-critical-vmware-vcenter-rce-flaw-now-exploited-by-ransomware-gangs/amp/')}
            <span class="count">1 source · 1 article</span></div>
        </article>
        <article class="card story" data-cat="cyber">
          <div class="tags"><span class="sev med">Medium</span><span class="tag">Breach · Stored credentials</span></div>
          <h4>easyDNS breach reportedly exposed AWS keys that customers had stored with the registrar</h4>
          <p class="sum">The Hacker News reports that a breach at the Canadian domain registrar and DNS provider exposed AWS keys customers had stored there, plus customer contact details and password hashes from its email service. This surfaced in late November, so it is older than the usual window, but it appeared again in this scan.</p>
          <p class="sum extra">Customers of the service who kept cloud credentials in their DNS or registrar account should assume those keys are compromised. DNS control is also a route to email interception and certificate abuse.</p>
          <p class="why"><b>Why it matters:</b> Rotate cloud keys held in third-party accounts, enable MFA on registrar and DNS logins, and review who can change DNS records.</p>
          <div class="srcs"><span class="lbl">Reported by</span>
            ${a('The Hacker News',THN)}
            <span class="count">1 source · 1 article</span></div>
        </article>
      </div>

      <!-- MARKETS -->
      <div class="sechead story-sec" data-sec="mkt"><h3>Markets &amp; Business</h3><span>Moves big enough to matter</span></div>
      <div class="cards">
        <article class="card story" data-cat="mkt">
          <div class="tags"><span class="sev med">Market-moving</span><span class="tag">Equities</span></div>
          <h4>US stocks close Friday higher for a third session, with the Nasdaq back out of correction territory</h4>
          <p class="sum">All three major indexes finished Friday, December 18 higher. The S&amp;P 500 closed at 7,301.33 (up about 1.5%), the Dow at 49,574.63 (up about 600 points) and the Nasdaq at 24,888.18 (up about 1.9%). Roundups say about 92% of S&amp;P stocks rose and all 11 sectors advanced.</p>
          <p class="sum extra">For the week, the S&amp;P gained more than 3% and the Nasdaq about 5%. Micron fell after a cautious outlook weighed on the chip rally. Markets were closed over the weekend, so these are the latest closes.</p>
          <div class="tickers"><span class="tk">S&amp;P 500 <span class="up">▲1.5%</span></span><span class="tk">NDX <span class="up">▲1.9%</span></span><span class="tk">DOW <span class="up">▲1.2%</span></span></div>
          <p class="why"><b>Why it matters:</b> A risk-on tape helps private security vendors seeking funding or an exit, which fits the AI-security rounds in the startup radar below.</p>
          <div class="srcs"><span class="lbl">Reported by</span>
            ${MKT.map(m=>a(m[0],m[1])).join('\n            ')}
            <details class="arts"><summary><span class="count">3 sources · 3 articles</span></summary>
            <ol>
              <li>${a('How major US stock indexes fared Friday 12/18/2026',MKT[0][1])}<span class="o">La Nacion</span></li>
              <li>${a('Dow adds 600 points as stocks secure weekly wins',MKT[1][1])}<span class="o">Finviz</span></li>
              <li>${a('U.S. stocks close higher, extending rebound for 3rd session',MKT[2][1])}<span class="o">The Star</span></li>
            </ol></details></div>
        </article>
      </div>

      <!-- QUICK HITS -->
      <div class="sechead story-sec" data-sec="hits"><h3>Quick Hits</h3><span>One-liners worth knowing</span></div>
      <ul class="hits">
        <li class="story" data-cat="cyber"><span class="k">Cyber</span>${a('Cognition, the AI lab behind Devin, buys security research firm Zellic (terms undisclosed)','https://fortune.com/newsletters/termsheet/')}<span class="s">Fortune Term Sheet</span></li>
        <li class="story" data-cat="cyber"><span class="k">Cyber</span>${a('Term Sheet readers predict a major grid cyberattack in 2027 will drive grid-security investment','https://fortune.com/newsletters/termsheet/')}<span class="s">Fortune Term Sheet</span></li>
        <li class="story" data-cat="mkt"><span class="k">Markets</span>${a('Micron falls after a cautious outlook, even as chip stocks rally',MKT[2][1])}<span class="s">The Star</span></li>
      </ul>`;
rep(225,359,main);
// controls, masthead, tape
rep(211,213,`    <button class="fbtn" data-f="all" aria-pressed="true">All<span class="n">8</span></button>
    <button class="fbtn" data-f="cyber" aria-pressed="false">Cyber<span class="n">6</span></button>
    <button class="fbtn" data-f="mkt" aria-pressed="false">Markets<span class="n">2</span></button>`);
rep(203,204,`      <span><strong>Monday, December 21, 2026</strong> · Edition #018</span>
      <span><strong>13</strong> articles from <strong>9</strong> sources, merged into <strong>8</strong> stories</span>`);
rep(183,194,`<div class="tape"><div class="wrap">
  <span><b>S&amp;P 500</b>7,301.33 <span class="up">▲1.5%</span></span>
  <span><b>NASDAQ</b>24,888.18 <span class="up">▲1.9%</span></span>
  <span><b>DOW</b>49,574.63 <span class="up">▲1.2%</span></span>
  <span class="stamp">Fri Dec 18 close</span>
</div></div>
`);
fs.writeFileSync(p,L.join('\n'));
