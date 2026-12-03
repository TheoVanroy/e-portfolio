document.documentElement.classList.replace('no-js', 'js');

/* ---------- Menu mobile ---------- */
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

/* ---------- Accordéons : cliquer pour découvrir le texte ---------- */
function setOpen(btn, open) {
  btn.setAttribute('aria-expanded', String(open));
  const panel = document.getElementById(btn.getAttribute('aria-controls'));
  if (panel) panel.classList.toggle('open', open);
  const box = btn.closest('[data-acc-box]');
  if (box) box.classList.toggle('is-open', open);
}
document.querySelectorAll('[data-acc]').forEach(btn => {
  btn.addEventListener('click', () => setOpen(btn, btn.getAttribute('aria-expanded') !== 'true'));
});

/* Bouton « Tout ouvrir / Tout fermer » */
document.querySelectorAll('[data-open-all]').forEach(b => {
  b.addEventListener('click', () => {
    const scope = document.getElementById(b.dataset.openAll);
    const btns = [...scope.querySelectorAll('[data-acc]')];
    const open = btns.some(x => x.getAttribute('aria-expanded') !== 'true');
    btns.forEach(x => setOpen(x, open));
    b.textContent = open ? 'Tout refermer' : 'Tout ouvrir';
  });
});

/* ---------- Onglets (thèmes et étapes) ---------- */
function selectTab(tab, focus, updateHash = true) {
  const list = tab.closest('[role="tablist"]');
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const idx = tabs.indexOf(tab);
  tabs.forEach((t, i) => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    t.classList.toggle('done', i < idx);
    const p = document.getElementById(t.getAttribute('aria-controls'));
    if (p) p.hidden = !on;
  });
  if (focus) tab.focus();
  if (updateHash && list.hasAttribute('data-hash') && tab.dataset.key) {
    history.replaceState(null, '', '#' + tab.dataset.key);
  }
  const bar = list.parentElement.querySelector('.progress span');
  if (bar) bar.style.width = ((idx + 1) / tabs.length * 100) + '%';
  const next = list.parentElement.querySelector('[data-next]');
  if (next) next.textContent = idx === tabs.length - 1 ? '↺ Revenir au début' : 'Étape suivante →';
}
document.querySelectorAll('[role="tablist"]').forEach(list => {
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const current = tabs.find(t => t.getAttribute('aria-selected') === 'true') || tabs[0];
  selectTab(current, false, false);
  tabs.forEach(t => t.addEventListener('click', () => selectTab(t, false)));
  list.addEventListener('keydown', e => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); selectTab(tabs[(i + 1) % tabs.length], true); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); selectTab(tabs[(i - 1 + tabs.length) % tabs.length], true); }
  });
});
/* Bouton « Étape suivante » des expériences */
document.querySelectorAll('[data-next]').forEach(b => {
  b.addEventListener('click', () => {
    const tabs = [...b.closest('.exp-body').querySelectorAll('[role="tab"]')];
    const i = tabs.findIndex(t => t.getAttribute('aria-selected') === 'true');
    selectTab(tabs[(i + 1) % tabs.length], true);
  });
});

/* ---------- Ikigaï interactif ---------- */
const zones = [...document.querySelectorAll('.ik-zone, .ik-dot')];
function showIk(key) {
  document.querySelectorAll('[data-ik-panel]').forEach(p => { p.hidden = p.dataset.ikPanel !== key; });
  zones.forEach(z => z.classList.toggle('active', z.dataset.ik === key));
}
zones.forEach(z => {
  z.addEventListener('click', () => showIk(z.dataset.ik));
  z.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showIk(z.dataset.ik); }
  });
});
if (document.querySelector('[data-ik-panel]')) showIk('intro');

/* ---------- Liens directs : caracterise.html#swot, experiences.html#exp-2 ---------- */
function openFromHash() {
  const key = decodeURIComponent(location.hash.slice(1));
  if (!key) return;
  const tab = document.querySelector('[role="tab"][data-key="' + key + '"]');
  if (tab) { selectTab(tab, false); return; }
  const box = document.getElementById(key);
  if (box && box.matches('[data-acc-box]')) {
    document.querySelectorAll('.exp[data-acc-box] > [data-acc]').forEach(b => setOpen(b, false));
    setOpen(box.querySelector('[data-acc]'), true);
    setTimeout(() => box.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
  }
}
openFromHash();
window.addEventListener('hashchange', openFromHash);

/* ---------- Compteurs animés (page d'accueil) ---------- */
const counters = document.querySelectorAll('[data-count]');
const countObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const end = Number(el.dataset.count);
    const t0 = performance.now();
    const tick = now => {
      const k = Math.min((now - t0) / 1200, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countObs.unobserve(el);
  });
}, { threshold: .6 });
counters.forEach(c => countObs.observe(c));

/* ---------- Apparition au défilement ---------- */
const fadeObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); fadeObs.unobserve(e.target); } });
}, { threshold: .12 });
document.querySelectorAll('.fade').forEach(el => fadeObs.observe(el));

/* ---------- Vidéo YouTube : remplir data-youtube-id dans video.html ---------- */
const frame = document.querySelector('.video-frame');
const vid = (frame && frame.dataset.youtubeId || '').trim();
if (vid) {
  const iframe = document.createElement('iframe');
  iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(vid) + '?rel=0';
  iframe.title = 'Vidéo de présentation de Théo Vanroy';
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
  iframe.allowFullscreen = true;
  frame.replaceChildren(iframe);
}
