import re
p='/Users/mdesoto/github/asenasecurity.com/brief/'
L=open(p+'index.html').read().split('\n')
def frag(n): return open(p+'.frag'+n+'.html').read().rstrip('\n').split('\n')
def rep(a,b,new): L[a-1:b]=new
rep(487,487,["  const EDITION = '2026-12-22';"])
rep(463,463,['    The Asena Brief · curated for Asena Security · Stories reported by more than one outlet are merged into one entry with every source listed. Choices this edition: market levels are from Yahoo Finance quote pages (S&amp;P 500, Nasdaq and Dow as of the Dec 21 close; HACK ETF shown in place of a cyber ETF); VIX and 10-year yield were left out because the pages showed intraday values; Cyera\'s round date is only known to fall within Dec 12-18; several listed sources were not scanned this run (see Source Health). Summaries are original and attribute claims to the outlets. <a href="/privacy.html">Privacy</a> · <a href="/terms.html">Terms</a>'])
rep(379,459,frag('C'))
rep(364,373,frag('D'))
rep(225,359,frag('A')+['']+frag('B'))
rep(211,213,['    <button class="fbtn" data-f="all" aria-pressed="true">All<span class="n">14</span></button>','    <button class="fbtn" data-f="cyber" aria-pressed="false">Cyber<span class="n">10</span></button>','    <button class="fbtn" data-f="mkt" aria-pressed="false">Markets<span class="n">4</span></button>'])
rep(203,205,['      <span><strong>Tuesday, December 22, 2026</strong> · Edition #019</span>','      <span><strong>24</strong> articles from <strong>9</strong> sources, merged into <strong>14</strong> stories</span>','      <span>Next edition: Mon–Fri · 6:00 AM PT</span>'])
rep(194,195,[''])
rep(182,192,['<!-- MARKET TAPE -->','<div class="tape"><div class="wrap">','  <span><b>S&amp;P 500</b>7,349.16 <span class="up">▲0.66%</span></span>','  <span><b>NASDAQ</b>25,017.28 <span class="up">▲0.52%</span></span>','  <span><b>DOW</b>49,799.83 <span class="up">▲0.45%</span></span>','  <span><b>HACK ETF</b>150.75 <span class="up">▲0.98%</span></span>','  <span class="stamp">Dec 21 close · as of 06:00 PT</span>','</div></div>'])
open(p+'index.html','w').write('\n'.join(L))
