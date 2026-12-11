/* MK Sushi Bar — platters page: turning tray film · platter cards · plate orbit */
(() => {
'use strict';
const { $, $$, clamp, esc, RM } = window.MK;
const MENU = window.MK_MENU || [];

/* ---------- tray film: scroll turns it, drag spins it ---------- */
const tray = $('#tray'), stage = $('#trayStage');
if (tray) {
  const seq = new window.MK.Seq($('#trayCanvas'), 'assets/frames/platter', 120, $('#trayLoad'));
  let extra = 0, dragging = false, lx = 0;
  const draw = () => seq.draw(clamp(window.MK.progress(tray) * (seq.n - 1) + extra, 0, seq.n - 1));
  stage.addEventListener('pointerdown', e => { dragging = true; lx = e.clientX; $('#dragHint').classList.add('gone'); });
  addEventListener('pointermove', e => { if (!dragging) return; extra += (e.clientX - lx) / stage.clientWidth * 90; lx = e.clientX; draw(); });
  addEventListener('pointerup', () => { dragging = false; });
  window.MK.onScroll.push(draw);
  $('#trayList').innerHTML = ["12's Assorted", "20's with Salmon", '40s California Platter', 'Sushi Boat 35s', '57 Happy Bites', '72s Deluxe Platter'].map(window.MK.findItem).filter(Boolean).map(window.MK.priceRow).join('');
}

/* ---------- platter cards ---------- */
const grid = (id, cat, sub) => {
  const el = $(id), c = MENU.find(x => x.id === cat); if (!el || !c) return;
  el.innerHTML = c.items.map((it, i) => `<article class="pcard" data-reveal="${(i % 3) + 1}">${it.tag ? `<span class="badge ${it.tag}">${it.tag === 'best' ? 'Best seller' : it.tag === 'new' ? 'New' : 'Spicy'}</span>` : ''}<div class="pc">${esc(sub)}</div><h3>${esc(it.n)}</h3><p>${esc(it.d || '')}</p><div class="price"><small>PHP</small>${esc(it.p)}</div></article>`).join('');
  window.MK.reveal(el);
};
grid('#setsGrid', 'sets', 'Sushi set');
grid('#partyGrid', 'party', 'Party platter');

/* ---------- orbit ---------- */
const ring = $('#ring');
if (ring) {
  ring.innerHTML = ['salmon', 'golden', 'crimson', 'emerald', 'midnight', 'taytay'].map(k => `<img src="assets/img/plates/plate-${k}.webp" alt="" loading="lazy">`).join('');
  const imgs = [...ring.children]; let ang = 0, on = false;
  new IntersectionObserver(es => { on = es[0].isIntersecting; }).observe(ring);
  const draw = () => {
    const W = ring.clientWidth, H = ring.clientHeight, rx = Math.min(W * .42, 560), ry = Math.min(H * .3, 260);
    imgs.forEach((im, i) => {
      const t = ang + i * Math.PI * 2 / imgs.length, z = (Math.sin(t) + 1) / 2;
      im.style.transform = `translate(${Math.cos(t) * rx}px,${Math.sin(t) * ry}px) scale(${.6 + z * .5})`;
      im.style.zIndex = Math.round(z * 10); im.style.opacity = .35 + z * .65;
      im.style.filter = `blur(${((1 - z) * 2).toFixed(2)}px) drop-shadow(0 30px 30px rgba(0,0,0,.7))`;
    });
  };
  draw(); addEventListener('resize', draw);
  (function loop() { if (on && !RM) { ang += .003; draw(); } requestAnimationFrame(loop); })();
}
window.MK.update();
})();
