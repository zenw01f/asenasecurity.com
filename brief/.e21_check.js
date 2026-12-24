
  const btns = document.querySelectorAll('.fbtn[data-f]');
  btns.forEach(b => b.addEventListener('click', () => {
    btns.forEach(x => x.setAttribute('aria-pressed', x === b));
    const f = b.dataset.f;
    document.querySelectorAll('.story').forEach(s => s.hidden = !(f === 'all' || s.dataset.cat === f));
    document.querySelectorAll('.story-sec').forEach(h => {
      const sec = h.dataset.sec;
      h.hidden = !(f === 'all' || sec === f || sec === 'hits');
    });
  }));
  const dens = document.getElementById('dens');
  function setDensity(c){ document.body.classList.toggle('compact', c); dens.setAttribute('aria-pressed', c); }
  try { setDensity(localStorage.getItem('asenaDensity') === 'compact'); } catch(e) {}
  dens.addEventListener('click', () => {
    const c = !document.body.classList.contains('compact'); setDensity(c);
    try { localStorage.setItem('asenaDensity', c ? 'compact' : 'comfortable'); } catch(e) {}
  });

  /* ---- collapse / read state, saved per edition ---- */
  const EDITION = '2026-12-24';
  const KEY = 'asenaRead:' + EDITION;
  const hash = t => { let h=0; for (const c of t) h=(h*31 + c.charCodeAt(0))|0; return 'h'+(h>>>0).toString(36); };
  let read = new Set();
  try { read = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch(e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...read])); } catch(e) {} };
  const stories = [...document.querySelectorAll('article.story')];
  const rc = document.getElementById('readcount');
  const updateCount = () => rc.textContent = read.size + ' of ' + stories.length + ' read';

  stories.forEach(card => {
    const head = card.querySelector('h2,h4');
    const id = card.dataset.id || hash(head.textContent.trim());
    const btn = document.createElement('button');
    btn.className = 'cbtn';
    const paint = () => {
      const c = read.has(id);
      card.classList.toggle('collapsed', c);
      btn.textContent = c ? 'Expand' : 'Mark read';
      btn.setAttribute('aria-expanded', !c);
    };
    const toggle = () => { read.has(id) ? read.delete(id) : read.add(id); save(); paint(); updateCount(); };
    btn.addEventListener('click', toggle);
    head.addEventListener('click', () => { if (card.classList.contains('collapsed')) toggle(); });
    card.querySelector('.tags').appendChild(btn);
    card._paint = paint; card._id = id;
    paint();
  });
  updateCount();

  const hr = document.getElementById('hideread');
  hr.addEventListener('click', () => {
    const on = !document.body.classList.contains('hide-read');
    document.body.classList.toggle('hide-read', on); hr.setAttribute('aria-pressed', on);
  });
  document.getElementById('resetread').addEventListener('click', () => {
    read.clear(); save(); stories.forEach(c => c._paint()); updateCount();
  });

  // Clean up read-state from editions older than 7 days
  try { Object.keys(localStorage).filter(k => k.startsWith('asenaRead:') && k < 'asenaRead:' + new Date(Date.now()-7*864e5).toISOString().slice(0,10)).forEach(k => localStorage.removeItem(k)); } catch(e) {}

  /* ---- startup radar filter ---- */
  const rf=document.querySelectorAll('.rf');
  rf.forEach(b=>b.addEventListener('click',()=>{
    rf.forEach(x=>x.setAttribute('aria-pressed',x===b));
    const f=b.dataset.r;
    document.querySelectorAll('.ritem').forEach(r=>r.hidden=!(f==='all'||r.dataset.sf===f));
  }));
