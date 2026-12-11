/* MK Sushi Bar — homepage: hero stage · sashimi scroll film · collection · aburi list */
(() => {
'use strict';
const { $, $$, clamp, esc, RM } = window.MK;

/* ---------- hero stage ---------- */
const D = [
  { k: 'salmon', w: 'Salmon', jp: 'サーモン', bg: '#D04A22', deep: '#5a1808', kick: 'Signature platter', h: 'Freshness in <em>every bite.</em>', p: 'A salmon sashimi rose ringed with torched aburi, tuna and kani rolls, finished with tobiko and spicy mayo.', ing: ['salmon', 'scallion', 'sesame', 'tobiko', 'chopsticks', 'salmon'] },
  { k: 'golden', w: 'Golden', jp: '黄金', bg: '#DB920F', deep: '#5c3400', kick: 'Mango kani rolls', h: 'The golden <em>crunch.</em>', p: 'Mango-wrapped kani rolls under glossy mango sauce, around a mountain of crunchy kani salad.', ing: ['mango', 'tobiko', 'tempura', 'sesame', 'mango', 'tempura'] },
  { k: 'crimson', w: 'Crimson', jp: '深紅', bg: '#8E1230', deep: '#2a040e', kick: 'Sashimi rose', h: 'Bold. Pure. <em>Unforgettable.</em>', p: 'Thick-cut tuna sashimi crowned with gold leaf around a hand-folded salmon rose.', ing: ['tuna', 'gold', 'ginger', 'gold', 'tuna', 'salmon'] },
  { k: 'emerald', w: 'Emerald', jp: '翡翠', bg: '#1E7A4C', deep: '#06261a', kick: 'Fresh spring rolls', h: 'Fresh, <em>rolled by hand.</em>', p: 'Rice-paper rolls packed with kani, mango, carrot, cucumber and crisp lettuce.', ing: ['lettuce', 'scallion', 'sesame', 'mango', 'lettuce', 'scallion'] },
  { k: 'midnight', w: 'Midnight', jp: '真夜中', bg: '#3a0f1a', deep: '#05070d', kick: 'Dynamite aburi', h: 'Darkness never <em>tasted better.</em>', p: 'Torched dynamite rolls buried in tempura crunch, eel sauce and tobiko.', ing: ['tempura', 'tobiko', 'sesame', 'wasabi', 'tempura', 'scallion'] },
  { k: 'party', w: 'Barkada', jp: '祭り', bg: '#F3E8D6', deep: '#cdb894', kick: 'Party platter', h: 'Made for the <em>whole barkada.</em>', p: 'Mango, aburi and black-sesame rolls around salmon and tuna sashimi. Built for celebrations.', ing: ['salmon', 'tuna', 'ginger', 'wasabi', 'mango', 'chopsticks'] }
];
const FILE = { salmon: 'salmon', golden: 'golden', crimson: 'crimson', emerald: 'emerald', midnight: 'midnight', party: 'taytay' };
const plateSrc = k => `assets/img/plates/plate-${FILE[k]}.webp`;
const S = [[10, 30, 150, -20, 1.4, 0], [82, 22, 110, 25, 1.1, 0], [18, 76, 90, 10, .7, 1], [86, 68, 130, -15, 1.6, 0], [30, 18, 70, 40, .5, 1], [70, 86, 100, -30, 1.2, 0]];
const DUR = 7000;
const hero = $('.hero');
if (hero) {
  const word = $('#word'), plate = $('#plate'), stage = $('#stage3d'), ings = $('#ings'), copy = $('#copy'), bar = $('#bar'), jpn = $('#jpn');
  D.forEach(d => { const i = new Image(); i.src = plateSrc(d.k); });
  ings.innerHTML = S.map((s, i) => `<div class="ing${s[5] ? ' blur' : ''}" style="left:${s[0]}%;top:${s[1]}%;--s:clamp(${Math.round(s[2] * .5)}px,${(s[2] / 14).toFixed(1)}vw,${s[2]}px);--r:${s[3]}deg;--t:${2.8 + i * .4}s"><img alt="" src=""></div>`).join('');
  const ingEls = [...ings.children];
  $('#names').innerHTML = D.map((d, i) => `<button role="tab" data-i="${i}">${d.w}</button>`).join('');
  bar.style.setProperty('--dur', DUR + 'ms');
  let cur = 0, busy = false, timer = null, vis = true;
  const paint = i => {
    const d = D[i];
    hero.dataset.k = d.k; hero.style.setProperty('--bg', d.bg); hero.style.setProperty('--deep', d.deep);
    word.innerHTML = [...d.w.toUpperCase()].map((c, j) => `<span style="transition-delay:${j * 40}ms">${c}</span>`).join('');
    jpn.textContent = d.jp; $('#kick').textContent = d.kick; $('#head').innerHTML = d.h; $('#desc').textContent = d.p;
    $('#num').textContent = String(i + 1).padStart(2, '0');
    $$('#names button').forEach((b, j) => b.setAttribute('aria-current', j === i));
    ingEls.forEach((el, j) => { el.querySelector('img').src = `assets/img/ingredients/${d.ing[j]}.webp`; });
  };
  const auto = () => {
    clearInterval(timer); bar.classList.remove('run'); void bar.offsetWidth;
    if (RM || !vis) return;
    bar.classList.add('run'); timer = setInterval(() => go(cur + 1), DUR);
  };
  const go = n => {
    if (busy) return;
    n = (n + D.length) % D.length; if (n === cur) return;
    busy = true;
    if (RM) { cur = n; paint(n); plate.src = plateSrc(D[n].k); busy = false; return; }
    word.classList.add('out'); plate.classList.add('out'); copy.classList.add('out'); jpn.style.opacity = 0;
    ingEls.forEach((el, j) => { const s = S[j]; el.style.translate = `${(s[0] - 50) * 3}px ${(s[1] - 50) * 3}px`; el.classList.add('out'); });
    setTimeout(() => {
      cur = n; paint(n);
      plate.classList.remove('out'); plate.classList.add('pre'); plate.src = plateSrc(D[n].k);
      void plate.offsetWidth; plate.classList.remove('pre');
      requestAnimationFrame(() => { word.classList.remove('out'); copy.classList.remove('out'); jpn.style.opacity = 1; ingEls.forEach(el => { el.style.translate = ''; el.classList.remove('out'); }); });
      setTimeout(() => { busy = false; }, 650);
    }, 560);
    auto();
  };
  paint(0); setTimeout(auto, 1900);
  new IntersectionObserver(es => { vis = es[0].isIntersecting; auto(); }).observe(hero);
  $('#next').onclick = () => go(cur + 1); $('#prev').onclick = () => go(cur - 1);
  $('#names').onclick = e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); };
  addEventListener('keydown', e => { if (!vis || e.target.closest('input')) return; if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1); });
  let sx = null, sy = null;
  hero.addEventListener('pointerdown', e => { if (!e.target.closest('a,button')) { sx = e.clientX; sy = e.clientY; } });
  addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(cur + (dx < 0 ? 1 : -1)); });
  plate.style.transform = 'rotateX(10deg)';
  if (!RM) hero.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = hero.getBoundingClientRect(), mx = (e.clientX - r.left) / r.width - .5, my = (e.clientY - r.top) / r.height - .5;
    ingEls.forEach((el, j) => { if (!el.classList.contains('out')) el.style.transform = `translate(${mx * -44 * S[j][4]}px,${my * -44 * S[j][4]}px)`; });
    plate.style.transform = `rotateX(${10 + my * -14}deg) rotateY(${mx * 18}deg)`;
    stage.style.translate = `calc(-50% + ${mx * 14}px) calc(-50% + ${my * 10}px)`;
    word.style.transform = `translate(${mx * 12}px,${my * 6}px)`;
  });
  // phones: gentle tilt from device motion is blocked in many browsers, so the plate breathes instead
  if (!RM && matchMedia('(hover: none)').matches) plate.animate([{ transform: 'rotateX(10deg) rotateY(-6deg)' }, { transform: 'rotateX(14deg) rotateY(6deg)' }], { duration: 5000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
}

/* ---------- sashimi scroll film ---------- */
const story = $('#story');
if (story) {
  const seq = new window.MK.Seq($('#explodeCanvas'), 'assets/frames/explode', 120, $('#explodeLoad'));
  const caps = $$('.cap', story), meter = $('#explodeMeter');
  window.MK.onScroll.push(() => {
    const p = window.MK.progress(story);
    seq.draw(p * (seq.n - 1));
    meter.style.transform = `scaleY(${p})`;
    caps.forEach(c => c.classList.toggle('on', p >= +c.dataset.from && p < +c.dataset.to));
  });
}

/* ---------- collection ---------- */
const col = $('#collection');
if (col) {
  const track = $('#track');
  track.innerHTML = D.map(d => {
    const bg = d.k === 'party' ? 'radial-gradient(ellipse 70% 70% at 50% 45%,#B80E2A,#3a0610)' : `radial-gradient(ellipse 70% 70% at 50% 45%,${d.bg},${d.deep})`;
    return `<div class="panel" style="background:${bg}"><div class="bw d">${d.w}</div><img src="${plateSrc(d.k)}" alt="${esc(d.kick)} from MK Sushi Bar" loading="lazy"><div class="tag"><span class="jp">${d.jp}</span><b>${esc(d.kick)}</b><span>${d.h.replace(/<\/?em>/g, '')}</span></div></div>`;
  }).join('');
  const imgs = $$('img', track), words = $$('.bw', track);
  col.style.height = (D.length * 100) + 'svh';
  window.MK.onScroll.push(() => {
    const r = col.getBoundingClientRect(), max = col.offsetHeight - innerHeight;
    const x = clamp(-r.top / max, 0, 1) * (D.length - 1);
    track.style.transform = `translateX(${-x * 100}vw)`;
    if (!RM) imgs.forEach((im, i) => { const o = x - i; im.style.transform = `rotateX(${Math.abs(o) * 25}deg) rotate(${o * -50}deg) scale(${1 - Math.min(.3, Math.abs(o) * .3)})`; words[i].style.transform = `translateX(${o * 30}%)`; });
  });
}

/* ---------- aburi list ---------- */
const al = $('#aburiList');
if (al) al.innerHTML = ((window.MK_MENU || []).find(c => c.id === 'aburi') || { items: [] }).items.slice(0, 6).map(window.MK.priceRow).join('');
window.MK.update();
})();
