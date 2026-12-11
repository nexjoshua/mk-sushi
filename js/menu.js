/* MK Sushi Bar — menu page: 3D menu-board showcase · lightbox · searchable full menu */
(() => {
'use strict';
const { $, $$, esc, RM } = window.MK;
const MENU = window.MK_MENU || [];

/* the restaurant's own printed menu boards */
const BOARDS = [
  ['uramaki', 'Special Uramaki', 'Rolls'], ['futomaki', 'Futomaki & Dragon', 'Rolls'], ['lite', 'Lite Series', 'Rice-free'],
  ['aburi', 'Aburi & Nigiri', 'Flame-seared'], ['sashimi', 'Chilled Sashimi', 'Raw bar'], ['sets', 'Sushi Sets & Platters', 'Sharing'],
  ['party', 'Party Platters', 'Celebrations'], ['baked', 'Cheesy Baked Sushi', 'Oven-baked'], ['salad', 'Salads & Bento', 'Fresh'],
  ['donburi', 'Donburi & Katsu', 'Rice bowls'], ['donburi2', 'Donburi Bowls', 'Rice bowls'], ['ramen', 'Ramen & Noodles', 'Hot bowls'],
  ['hot', 'Hot Food', 'Appetizers'], ['dessert', 'Desserts', 'Sweet'], ['cookies', 'MK Cookies', 'Baked daily'],
  ['drinks', 'Refreshers', 'Drinks'], ['cans', 'Drinks & Add-ons', 'Drinks']
].map(([k, title, tag]) => ({ k, title, tag, src: `assets/img/boards/${k}.webp` }));
const BOARD_FOR = { uramaki: 'uramaki', dragon: 'futomaki', lite: 'lite', aburi: 'aburi', sashimi: 'sashimi', sets: 'sets', party: 'party', baked: 'baked', salad: 'salad', rice: 'donburi', ramen: 'ramen', hot: 'hot', sweets: 'dessert', drinks: 'drinks' };

/* ---------- coverflow ---------- */
const flow = $('#flow');
if (flow) {
  flow.innerHTML = BOARDS.map((b, i) => `<button class="card" data-i="${i}" aria-label="Open the ${esc(b.title)} menu board"><img src="${b.src}" alt="${esc(b.title)} menu board" loading="${i < 4 ? 'eager' : 'lazy'}"></button>`).join('');
  const cards = $$('.card', flow), title = $('#flowTitle');
  let cur = 0, pos = 0, drag = null;
  const layout = () => {
    const narrow = innerWidth < 760;
    cards.forEach((c, i) => {
      const o = i - pos, a = Math.abs(o);
      const x = Math.sign(o) * (Math.min(a, 1) * (narrow ? 58 : 62) + Math.max(0, a - 1) * (narrow ? 22 : 30));
      c.style.transform = `translateX(${x}%) translateZ(${-Math.min(a, 1) * 220 - Math.max(0, a - 1) * 90}px) rotateY(${Math.max(-50, Math.min(50, o * -50))}deg)`;
      c.style.zIndex = 100 - Math.round(a * 10);
      c.style.opacity = a > 3.5 ? 0 : 1;
      c.style.filter = `brightness(${1 - Math.min(a, 3) * .22})`;
      c.tabIndex = Math.round(o) === 0 ? 0 : -1;
    });
    const b = BOARDS[cur];
    title.innerHTML = `<b>${esc(b.title)}</b><span>${String(cur + 1).padStart(2, '0')} / ${BOARDS.length} · ${esc(b.tag)}</span>`;
  };
  const goTo = i => { cur = Math.max(0, Math.min(BOARDS.length - 1, i)); pos = cur; layout(); };
  $('#flowPrev').onclick = () => goTo(cur - 1); $('#flowNext').onclick = () => goTo(cur + 1);
  flow.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { goTo(cur + 1); e.preventDefault(); } if (e.key === 'ArrowLeft') { goTo(cur - 1); e.preventDefault(); } });
  flow.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, p: pos, moved: false }; });
  addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(e.clientY - drag.y)) drag.moved = true;
    if (!drag.moved) return;
    pos = Math.max(-.4, Math.min(BOARDS.length - .6, drag.p - dx / (flow.clientWidth * .28)));
    cards.forEach(c => { c.style.transition = 'none'; }); layout();
  });
  addEventListener('pointerup', e => {
    if (!drag) return;
    cards.forEach(c => { c.style.transition = ''; });
    const d = drag; drag = null;
    if (d.moved) { goTo(Math.round(pos)); return; }
    const card = e.target.closest('.card');
    if (card) { const i = +card.dataset.i; if (i === cur) window.MK.lightbox(BOARDS, i); else goTo(i); }
  });
  flow.addEventListener('click', e => { const c = e.target.closest('.card'); if (c && e.detail === 0) window.MK.lightbox(BOARDS, +c.dataset.i); }); // keyboard Enter
  addEventListener('resize', layout);
  layout();
}

/* ---------- full menu ---------- */
const chips = $('#chips'), body = $('#menuBody'), search = $('#menuSearch');
if (body) {
  const BADGE = { best: 'Best seller', new: 'New', spicy: 'Spicy' };
  const item = (it, i) => `<div class="item" style="animation-delay:${Math.min(i, 10) * 30}ms"><div class="row-item"><span class="nm">${esc(it.n)}${it.tag ? `<span class="badge ${it.tag}">${BADGE[it.tag]}</span>` : ''}</span><span class="dots"></span><span class="pr">₱${esc(it.p)}</span></div>${it.d ? `<p class="ds">${esc(it.d)}</p>` : ''}</div>`;
  const cat = (c, items) => {
    const bk = BOARD_FOR[c.id], bi = BOARDS.findIndex(b => b.k === bk);
    return `<section class="cat" id="cat-${c.id}"><div class="cat-side"><span class="jp">${esc(c.jp)}</span><h3>${esc(c.name)}</h3><p>${esc(c.note || '')}</p>${bi > -1 ? `<button class="thumb" data-b="${bi}" aria-label="View the ${esc(c.name)} menu board"><img src="${BOARDS[bi].src}" alt="" loading="lazy"><span>View board</span></button>` : ''}</div><div class="items">${items.map(item).join('')}</div></section>`;
  };
  const renderAll = () => { body.innerHTML = MENU.map(c => cat(c, c.items)).join(''); spy(); };
  chips.innerHTML = MENU.map((c, i) => `<button role="tab" data-id="${c.id}" aria-selected="${i === 0}">${esc(c.name)}</button>`).join('');
  chips.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (search.value) { search.value = ''; renderAll(); }
    const el = $('#cat-' + b.dataset.id); if (el) window.MK.scrollTo(el, -140);
  });
  body.addEventListener('click', e => { const t = e.target.closest('.thumb'); if (t) window.MK.lightbox(BOARDS, +t.dataset.b); });
  let spyIO = null;
  function spy() {
    if (spyIO) spyIO.disconnect();
    spyIO = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      const id = en.target.id.replace('cat-', '');
      $$('button', chips).forEach(b => {
        const on = b.dataset.id === id; b.setAttribute('aria-selected', on);
        if (on) chips.scrollTo({ left: b.offsetLeft - chips.clientWidth / 2 + b.clientWidth / 2, behavior: RM ? 'auto' : 'smooth' });
      });
    }), { rootMargin: '-40% 0px -55% 0px' });
    $$('.cat', body).forEach(s => spyIO.observe(s));
  }
  search.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase();
    if (!q) { renderAll(); return; }
    const html = MENU.map(c => { const m = c.items.filter(it => (it.n + ' ' + it.d + ' ' + c.name).toLowerCase().includes(q)); return m.length ? cat(c, m) : ''; }).join('');
    body.innerHTML = html || `<p class="empty">Nothing matches “${esc(search.value)}”. Try salmon, ramen or platter.</p>`;
    spy();
  });
  renderAll();
  if (location.hash.startsWith('#cat-')) setTimeout(() => { const el = $(location.hash); if (el) window.MK.scrollTo(el, -140); }, 400);
}
})();
