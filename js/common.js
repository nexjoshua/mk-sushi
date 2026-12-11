/* MK Sushi Bar — shared behaviour for every page
   smooth scroll · header · reveals · phone action bar · photo strips · hero parallax
   · autoplay videos · lightbox · frame-sequence player (window.MK) */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MK = window.MK = { $, $$, clamp, esc, RM, onScroll: [] };

/* smooth scroll */
let lenis = null;
if (window.Lenis && !RM) {
  lenis = new window.Lenis({ lerp: 0.09, smoothWheel: true });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}
MK.lenis = lenis;
MK.scrollTo = (el, off = 0) => {
  if (lenis) lenis.scrollTo(el, { offset: off, duration: 1.3 });
  else (typeof el === 'number' ? scrollTo({ top: el, behavior: RM ? 'auto' : 'smooth' }) : el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }));
};

/* header */
const nav = $('#nav'), burger = $('#burger');
const setOpen = open => {
  nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open);
  document.documentElement.style.overflow = open ? 'hidden' : '';
  if (lenis) open ? lenis.stop() : lenis.start();
};
burger.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) setOpen(false); });
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href'), el = id.length > 1 ? $(id) : null;
  if (!el && id !== '#top') return;
  e.preventDefault(); setOpen(false);
  MK.scrollTo(el || 0, -10);
});

/* reveals */
const revIO = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('in'); revIO.unobserve(en.target); }
}), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
MK.reveal = root => $$('[data-reveal]:not(.in)', root).forEach(el => revIO.observe(el));
MK.reveal();

/* phone action bar + header state */
const mbar = $('#mbar');
let ticking = false;
const tick = () => {
  ticking = false;
  nav.classList.toggle('solid', scrollY > 40);
  if (mbar) mbar.classList.toggle('show', scrollY > innerHeight * .5);
  MK.onScroll.forEach(fn => fn());
};
MK.update = () => { if (!ticking) { ticking = true; requestAnimationFrame(tick); } };
addEventListener('scroll', MK.update, { passive: true });
addEventListener('resize', MK.update);

/* sub-page hero parallax */
const bgimg = $('.phero .bgimg');
if (bgimg && !RM) MK.onScroll.push(() => { const y = Math.min(scrollY, innerHeight); bgimg.style.transform = `translateY(${y * .18}px) scale(${1 + y / innerHeight * .06})`; });

/* photo strips with arrows + 3D tilt */
$$('[data-strip]').forEach(box => {
  const strip = $('.strip', box), figs = $$('figure', strip);
  const tilt = () => {
    if (RM) return;
    const cx = innerWidth / 2;
    figs.forEach(f => { const r = f.getBoundingClientRect(), o = clamp((r.left + r.width / 2 - cx) / cx, -1, 1); f.style.transform = `rotateY(${o * -12}deg) translateZ(${-Math.abs(o) * 50}px)`; });
  };
  strip.addEventListener('scroll', () => requestAnimationFrame(tilt), { passive: true });
  MK.onScroll.push(tilt);
  const step = d => strip.scrollBy({ left: d * strip.clientWidth * .8, behavior: 'smooth' });
  $('[data-prev]', box)?.addEventListener('click', () => step(-1));
  $('[data-next]', box)?.addEventListener('click', () => step(1));
  tilt();
});

/* videos that play only while on screen */
$$('video[data-autoplay]').forEach(v => {
  new IntersectionObserver(es => {
    if (es[0].isIntersecting && !RM) { const p = v.play(); if (p) p.catch(() => {}); } else v.pause();
  }, { threshold: 0.15 }).observe(v);
});

/* lightbox */
const lb = $('#lb');
if (lb) {
  const img = $('img', lb), cap = $('.cap2', lb);
  let list = [], idx = 0, sx = null;
  const show = i => { idx = (i + list.length) % list.length; img.src = list[idx].src; img.alt = list[idx].title; cap.textContent = list[idx].title; };
  MK.lightbox = (items, i) => { list = items; show(i); lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); if (lenis) lenis.stop(); $('.x', lb).focus(); };
  const close = () => { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); if (lenis) lenis.start(); };
  $('.x', lb).onclick = close; $('.lp', lb).onclick = () => show(idx - 1); $('.ln', lb).onclick = () => show(idx + 1);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(idx + 1); if (e.key === 'ArrowLeft') show(idx - 1); });
  lb.addEventListener('pointerdown', e => { sx = e.clientX; });
  lb.addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); });
}

/* frame-sequence player: draws video frames to a canvas, loading coarse → fine */
MK.Seq = class {
  constructor(canvas, dir, count, loader) {
    this.c = canvas; this.ctx = canvas.getContext('2d'); this.dir = dir; this.n = count; this.loader = loader;
    this.imgs = []; this.ok = new Array(count).fill(false); this.done = 0; this.cur = -1; this.want = 0; this.started = false;
    this.ro = new ResizeObserver(() => this.size()); this.ro.observe(canvas);
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { this.start(); o.disconnect(); } }, { rootMargin: '150% 0px' }).observe(canvas);
  }
  src(i) { return `${this.dir}/f_${String(i + 1).padStart(3, '0')}.webp`; }
  start() {
    if (this.started) return; this.started = true;
    const order = [], seen = new Set();
    [8, 4, 2, 1].forEach(st => { for (let i = 0; i < this.n; i += st) if (!seen.has(i)) { seen.add(i); order.push(i); } });
    if (!seen.has(this.n - 1)) order.push(this.n - 1);
    let q = 0;
    const next = () => {
      if (q >= order.length) return;
      const i = order[q++], im = new Image();
      im.decoding = 'async';
      im.onload = () => { this.ok[i] = true; this.tick(); next(); this.draw(this.want, true); };
      im.onerror = () => { this.tick(); next(); };
      im.src = this.src(i); this.imgs[i] = im;
    };
    for (let l = 0; l < 6; l++) next();
  }
  tick() { this.done++; if (this.loader) { this.loader.firstElementChild.style.transform = `scaleX(${this.done / this.n})`; if (this.done >= this.n) this.loader.classList.add('done'); } }
  size() {
    const dpr = Math.min(devicePixelRatio || 1, 2), w = this.c.clientWidth, h = this.c.clientHeight;
    if (!w || !h) return;
    this.c.width = Math.round(w * dpr); this.c.height = Math.round(h * dpr); this.draw(this.want, true);
  }
  nearest(i) { if (this.ok[i]) return i; for (let d = 1; d < this.n; d++) { if (this.ok[i - d]) return i - d; if (this.ok[i + d]) return i + d; } return -1; }
  draw(i, force) {
    i = clamp(Math.round(i), 0, this.n - 1); this.want = i;
    const k = this.nearest(i); if (k < 0 || (k === this.cur && !force)) return;
    this.cur = k;
    const im = this.imgs[k], W = this.c.width, H = this.c.height, iw = im.naturalWidth, ih = im.naturalHeight, x = this.ctx;
    let s, cy = .5;
    const portrait = W / H < 1;
    if (portrait) { s = (W * 1.9) / iw; cy = .38; } else s = Math.max(W / iw, H / ih);
    const dw = iw * s, dh = ih * s, y0 = H * cy - dh / 2;
    x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
    x.drawImage(im, (W - dw) / 2, y0, dw, dh);
    if (portrait) {
      const f = dh * .22, g1 = x.createLinearGradient(0, y0, 0, y0 + f), g2 = x.createLinearGradient(0, y0 + dh - f, 0, y0 + dh);
      g1.addColorStop(0, '#000'); g1.addColorStop(1, 'rgba(0,0,0,0)'); g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(1, '#000');
      x.fillStyle = g1; x.fillRect(0, y0, W, f); x.fillStyle = g2; x.fillRect(0, y0 + dh - f, W, f);
    }
  }
};
/* scroll progress through a tall pinned section (0 → 1) */
MK.progress = el => { const r = el.getBoundingClientRect(), max = el.offsetHeight - innerHeight; return max > 10 ? clamp(-r.top / max, 0, 1) : clamp((innerHeight - r.top) / (innerHeight + r.height), 0, 1); };
MK.priceRow = it => `<li class="row-item"><span class="nm">${esc(it.n)}</span><span class="dots"></span><span class="pr">₱${esc(it.p)}</span></li>`;
MK.findItem = name => { for (const c of (window.MK_MENU || [])) { const i = c.items.find(x => x.n === name); if (i) return i; } return null; };

/* current year */
$$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
requestAnimationFrame(tick);
})();
