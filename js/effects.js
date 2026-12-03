/* Golden dust background, fireworks and confetti (pure canvas, no libraries) */
(function () {
  'use strict';
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bg = document.getElementById('dust'), fx = document.getElementById('fx');
  const bctx = bg.getContext('2d'), fctx = fx.getContext('2d');
  const GOLD = ['#D4AF37', '#F5DEB3', '#FFD700', '#FFFFFF', '#B8860B'];
  const rnd = (a, b) => a + Math.random() * (b - a);
  let W = 0, H = 0, dpr = 1, dust = [], parts = [], fxRaf = 0, fwTimer = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    [bg, fx].forEach(c => { c.width = W * dpr; c.height = H * dpr; });
    bctx.setTransform(dpr, 0, 0, dpr, 0, 0); fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = rm ? 18 : (W < 600 ? 40 : 80);
    dust = Array.from({ length: n }, () => ({ x: rnd(0, W), y: rnd(0, H), r: rnd(.6, 2.2), vy: rnd(.08, .35), vx: rnd(-.08, .08), a: rnd(.2, .7), p: rnd(0, 6.28) }));
    if (rm) drawDust(0);
  }
  function drawDust(t) {
    bctx.clearRect(0, 0, W, H);
    for (const d of dust) {
      if (!rm) { d.y -= d.vy; d.x += d.vx + Math.sin(t / 2000 + d.p) * .12; if (d.y < -5) { d.y = H + 5; d.x = rnd(0, W); } }
      bctx.fillStyle = 'rgba(245,222,179,' + (d.a * (.65 + .35 * Math.sin(t / 900 + d.p))).toFixed(3) + ')';
      bctx.beginPath(); bctx.arc(d.x, d.y, d.r, 0, 6.283); bctx.fill();
    }
  }
  function dustLoop(t) { if (!document.hidden) drawDust(t); if (!rm) requestAnimationFrame(dustLoop); }

  function add(p) { parts.push(p); if (!fxRaf) fxRaf = requestAnimationFrame(fxLoop); }
  function fxLoop() {
    fctx.clearRect(0, 0, W, H);
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      if (p.t === 'r') {                       // rocket
        p.x += p.vx; p.y += p.vy; p.vy *= .985;
        fctx.fillStyle = '#FFD700'; fctx.fillRect(p.x - 1, p.y, 2, 9);
        if (p.y <= p.ty) { burst(p.x, p.y); parts.splice(i, 1); }
      } else if (p.t === 's') {                // spark
        p.vx *= .98; p.vy = p.vy * .98 + .045; p.x += p.vx; p.y += p.vy; p.life--;
        fctx.globalAlpha = Math.max(p.life / p.max, 0); fctx.fillStyle = p.c;
        fctx.beginPath(); fctx.arc(p.x, p.y, p.s, 0, 6.283); fctx.fill(); fctx.globalAlpha = 1;
        if (p.life <= 0) parts.splice(i, 1);
      } else {                                 // confetti
        p.vy += .12; p.vx *= .99; p.vy *= .992; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life--;
        fctx.save(); fctx.globalAlpha = Math.min(1, p.life / 30); fctx.translate(p.x, p.y); fctx.rotate(p.rot);
        fctx.scale(1, Math.cos(p.rot * 2)); fctx.fillStyle = p.c; fctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); fctx.restore();
        if (p.life <= 0 || p.y > H + 30) parts.splice(i, 1);
      }
    }
    if (parts.length) fxRaf = requestAnimationFrame(fxLoop); else { fxRaf = 0; fctx.clearRect(0, 0, W, H); }
  }

  function burst(x, y) {
    const n = rm ? 14 : (W < 600 ? 36 : 60), c = GOLD[Math.floor(rnd(0, 3))];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283 + rnd(-.1, .1), v = rnd(1.5, 5.2), life = Math.floor(rnd(45, 80));
      add({ t: 's', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life, max: life, c: Math.random() < .2 ? '#FFFFFF' : c, s: rnd(1.2, 2.4) });
    }
  }
  function rocket() {
    const x = rnd(W * .15, W * .85);
    add({ t: 'r', x, y: H + 10, vx: rnd(-.6, .6), vy: -rnd(11, 14), ty: rnd(H * .12, H * .45) });
  }
  function fireworks(ms) {
    stop(false);
    if (rm) { burst(W * .3, H * .3); burst(W * .7, H * .35); return; }
    rocket(); const t0 = Date.now();
    fwTimer = setInterval(() => {
      if (Date.now() - t0 > ms) { clearInterval(fwTimer); fwTimer = 0; return; }
      rocket(); if (Math.random() < .5) setTimeout(rocket, 180);
    }, 650);
  }
  function confetti(n, ox, oy) {
    n = rm ? Math.min(n, 30) : Math.round(n * (W < 600 ? .7 : 1));
    for (let i = 0; i < n; i++) {
      const life = Math.floor(rnd(110, 190));
      add({ t: 'c', x: ox * W, y: oy * H, vx: rnd(-7, 7), vy: rnd(-14, -4), rot: rnd(0, 6.28), vr: rnd(-.25, .25),
        w: rnd(5, 10), h: rnd(3, 6), c: GOLD[Math.floor(rnd(0, GOLD.length))], life });
    }
  }
  function stop(clear) {
    if (fwTimer) { clearInterval(fwTimer); fwTimer = 0; }
    if (clear !== false) { parts.length = 0; fctx.clearRect(0, 0, W, H); }
  }

  window.addEventListener('resize', resize);
  resize(); requestAnimationFrame(dustLoop);
  window.Effects = { fireworks, confetti, burst, stop };
})();
