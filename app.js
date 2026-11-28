(() => {
  'use strict';
  const cfg = window.TOKEN_CONFIG || {};
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const validCA = value => /^0x[0-9a-fA-F]{40}$/.test(String(value || '').trim());
  function safeUrl(value) { try { const u = new URL(value); return u.protocol === 'https:' ? u.href : null; } catch { return null; } }
  const setText = (selector, value) => { if (typeof value === 'string' && value.trim()) $$(selector).forEach(el => {el.textContent = value;}); };
  setText('[data-token-name]', cfg.name); setText('[data-ticker]', cfg.ticker ? '$'+cfg.ticker.replace(/^\$/,'') : ''); setText('[data-network]',cfg.network); setText('[data-supply]',cfg.totalSupply); setText('[data-tax]',cfg.tax);
  const essay = safeUrl(cfg.originalEssayUrl); if (essay) $$('[data-essay]').forEach(a => a.href = essay);
  const ca = String(cfg.contractAddress || '').trim();
  const address = $('#contract-address'), copy = $('#copy-ca'), status = $('#copy-status'), scan = $('#etherscan-link');
  let copyTimer;
  if (validCA(ca)) {
    address.textContent = ca.slice(0,8)+'…'+ca.slice(-6); address.title = ca; address.setAttribute('aria-label',ca); copy.disabled = false;
    scan.href = 'https://etherscan.io/token/'+ca; scan.hidden=false;
  }
  async function copyAddress() {
    if (!validCA(ca)) return;
    let copied=false;
    try { if (navigator.clipboard && window.isSecureContext) {await navigator.clipboard.writeText(ca); copied=true;} } catch {}
    if(!copied){const field=document.createElement('textarea');field.value=ca;field.setAttribute('readonly','');field.style.cssText='position:fixed;left:-9999px;top:0';document.body.append(field);field.select();try{copied=document.execCommand('copy');}catch{}field.remove();}
    clearTimeout(copyTimer);
    if(copied){$('span',copy).textContent='✓ Copied!';copy.classList.add('copied');status.textContent='Contract address copied.';}
    else{address.textContent=ca;status.textContent='Copy unavailable. Select the full contract address manually.';$('span',copy).textContent='Try again';}
    copyTimer=setTimeout(()=>{$('span',copy).textContent='Copy CA';copy.classList.remove('copied');},2000);
  }
  copy.addEventListener('click',copyAddress);
  let missing=0; $$('[data-social]').forEach(a=>{const url=safeUrl(cfg[a.dataset.social]); if(url){a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.removeAttribute('aria-disabled');}else{missing++;a.title='Coming soon';a.setAttribute('role','link');}});
  $('#social-status').hidden=missing===0; if(missing===1) $('#social-status').textContent='Additional social link coming soon.';
  const trade=safeUrl(cfg.tradingUrl); if(trade&&validCA(ca)){const link=$('#trade-link');link.href=trade;link.hidden=false;}
  // Pinned nav: scroll spy with intentional handling of desktop side-by-side anchors.
  const nav=$('#main-nav'), toggle=$('.menu-toggle'), links=$$('.nav a');
  const targets=links.map(a=>document.getElementById(a.hash.slice(1)));
  let preferredPair='tokenomics', lockUntil=0, scheduled=false;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  function setActive(id){links.forEach(a=>{const active=a.hash==='#'+id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
  function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}
  toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
  function sameRow(){return Math.abs(targets[4].getBoundingClientRect().top-targets[5].getBoundingClientRect().top)<10;}
  function syncScroll(){scheduled=false; const bar=$('#topbar').offsetHeight; if(performance.now()>lockUntil){let current='home'; const marker=bar+Math.min(window.innerHeight*.32,240); for(const el of targets){if(el.getBoundingClientRect().top<=marker)current=el.id;}
    if(sameRow()&&(current==='tokenomics'||current==='roadmap'))current=preferredPair;
    if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-4 && document.documentElement.scrollHeight>innerHeight+4)current='community';setActive(current);}
    if(!reduce.matches){const shift=Math.min(window.scrollY*.025,14);document.documentElement.style.setProperty('--captain-shift',shift+'px');}
  }
  function requestSync(){if(!scheduled){scheduled=true;requestAnimationFrame(syncScroll);}}
  function jump(id){const el=document.getElementById(id);if(!el)return; if(id==='tokenomics'||id==='roadmap')preferredPair=id;lockUntil=performance.now()+850;setActive(id);closeMenu();el.scrollIntoView({behavior:reduce.matches?'instant':'smooth',block:'start'});try{history.pushState(null,'','#'+id);}catch{}setTimeout(requestSync,900);}
  [...links,$('.brand'),$('.hero-actions a[href="#community"]')].forEach(a=>a.addEventListener('click',e=>{e.preventDefault();jump(a.hash.slice(1));}));
  addEventListener('scroll',requestSync,{passive:true});addEventListener('resize',()=>{if(innerWidth>850)closeMenu();requestSync();});addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(id==='tokenomics'||id==='roadmap')preferredPair=id;requestSync();});
  if('IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');obs.unobserve(entry.target);}}),{threshold:.18});$$('.manifesto,.token-road').forEach(el=>obs.observe(el));}
  const initial=location.hash.slice(1);if(initial==='tokenomics'||initial==='roadmap')preferredPair=initial;requestSync();
})();
