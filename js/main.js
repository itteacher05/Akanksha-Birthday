/* Wiring: fills text from config, connects scenes and buttons */
(function () {
  'use strict';
  const C = window.birthdayConfig;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const fmt = s => String(s).replace(/\{NAME\}/g, C.name.toUpperCase()).replace(/\{name\}/g, C.name)
    .replace(/\{SHORT\}/g, C.shortName.toUpperCase()).replace(/\{short\}/g, C.shortName).replace(/\{sender\}/g, C.sender);

  function words(el, text) {            // letter-by-letter reveal
    el.textContent = ''; el.setAttribute('aria-label', text); let i = 0;
    text.split(' ').forEach(w => {
      const s = document.createElement('span'); s.className = 'w'; s.setAttribute('aria-hidden', 'true');
      [...w].forEach(ch => { const l = document.createElement('span'); l.textContent = ch; l.style.setProperty('--i', i++); s.appendChild(l); });
      el.appendChild(s);
    });
  }
  function nameLines(el) {
    const parts = C.name.toUpperCase().split(/\s+/); el.textContent = ''; el.setAttribute('aria-label', C.name.toUpperCase() + '!');
    parts.forEach((p, i) => { const d = document.createElement('span'); d.className = 'nline'; d.setAttribute('aria-hidden', 'true'); d.textContent = p + (i === parts.length - 1 ? '!' : ''); el.appendChild(d); });
  }
  function fill() {
    $$('[data-t]').forEach(el => { const v = C[el.dataset.t]; if (v != null) el.textContent = fmt(v); });
    $$('[data-credit]').forEach(el => { el.textContent = C.watermark; });
    words($('#hbText'), fmt(C.birthdayTitle)); nameLines($('#bigName')); nameLines($('#finaleName'));
    $('#memoText').textContent = fmt(C.memoriesMessage);
    $('#scene2 .sub').textContent = fmt(C.birthdayMessage);
    const hb8 = $('#scene8 .hb'); words(hb8, fmt(C.birthdayTitle));
    const memo = $('#memo'); memo.innerHTML = '';
    (C.memoryPhotos || []).forEach(i => { const p = C.photos[i]; if (!p || p.placeholder) return;
      const f = document.createElement('figure'), im = document.createElement('img'); im.src = p.src; im.alt = p.caption || ''; im.loading = 'lazy';
      if (p.pos) im.style.objectPosition = p.pos; im.onerror = () => f.remove(); f.appendChild(im); memo.appendChild(f); });
  }

  /* Scene 2 — countdown then reveal */
  Scenes.onEnter(2, () => {
    const cd = $('#countdown'), num = $('#cdNum'), rev = $('#reveal'), btn = $('#scene2 [data-next]'); let n = 3;
    rev.hidden = true; btn.hidden = true; cd.hidden = false;
    const show = () => { cd.hidden = true; rev.hidden = false; Music.sfx('boom'); Effects.fireworks(6500); Effects.confetti(90, .5, .45); Scenes.later(() => { btn.hidden = false; }, 3600); };
    const tick = () => { num.textContent = n; num.classList.remove('pop'); void num.offsetWidth; num.classList.add('pop'); Music.sfx('tick'); n--; Scenes.later(n > 0 ? tick : show, 1000); };
    Scenes.later(tick, 350);
  });
  Scenes.onEnter(5, () => {});
  Scenes.onEnter(7, () => {
    $$('#memo figure').forEach((f, i) => Scenes.later(() => f.classList.add('in'), 400 + i * 500));
    Scenes.later(() => $('#memoText').classList.add('in'), 300);
  });
  Scenes.onEnter(8, () => {
    Music.sfx('boom'); Music.sfx('cheer'); Effects.fireworks(Infinity); Effects.confetti(160, .5, .6);
    const loop = () => { Effects.confetti(60, Math.random() < .5 ? .1 : .9, .95); Scenes.later(loop, 3500); };
    Scenes.later(loop, 2500);
  });

  function resetAll() {
    Effects.stop(); Gallery.close(); Letter.reset(); Cake.reset(); Gift.reset();
    $$('#memo figure').forEach(f => f.classList.remove('in')); $('#memoText').classList.remove('in');
    $('#reveal').hidden = true; $('#countdown').hidden = false;
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-next]'); if (b) { Music.sfx('chime'); Scenes.next(); }
  });
  $('#openBtn').addEventListener('click', () => {
    Music.start(); Music.sfx('open'); Effects.confetti(80, .5, .65); Scenes.go(2);
  });
  $('#replayBtn').addEventListener('click', () => { Effects.stop(); Scenes.go(1, { onSwap: resetAll }); });

  fill();
  Gallery.build(); Letter.init(fmt(C.letter), (C.shortName || C.name).charAt(0).toUpperCase()); Gift.init(C.gift, fmt);
})();
