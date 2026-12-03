/* Envelope opening + typewriter letter */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let text = '', timers = [], typing = 0, opened = false;
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); };

  function init(letter, seal) { text = letter; $('seal').textContent = seal; reset(); }
  function finish() {
    clearInterval(typing); typing = 0; $('letterText').textContent = text; $('letterText').classList.remove('typing');
    const n = document.querySelector('#scene4 [data-next]'); if (n.hidden) n.hidden = false;
  }
  function open() {
    if (opened) return; opened = true;
    const b = $('letterBtn'); b.disabled = true;
    Music.sfx('open'); Effects.confetti(50, .5, .5);
    $('envelope').classList.add('open');
    later(() => $('envelope').classList.add('gone'), 1100);
    later(() => {
      $('paper').classList.add('show'); b.hidden = true;
      const el = $('letterText'); el.classList.add('typing'); let i = 0;
      if (rm) return finish();
      typing = setInterval(() => { i += 1; el.textContent = text.slice(0, i); $('paper').scrollTop = $('paper').scrollHeight; if (i >= text.length) finish(); }, 32);
    }, 1500);
  }
  function reset() {
    timers.forEach(clearTimeout); timers = []; clearInterval(typing); typing = 0; opened = false;
    $('envelope').classList.remove('open', 'gone'); $('paper').classList.remove('show'); $('paper').scrollTop = 0;
    $('letterText').textContent = ''; $('letterText').classList.remove('typing');
    const b = $('letterBtn'); b.hidden = false; b.disabled = false;
    document.querySelector('#scene4 [data-next]').hidden = true;
  }
  $('letterBtn').addEventListener('click', open);
  $('paper').addEventListener('click', () => { if (typing) finish(); });
  window.Letter = { init, reset };
})();
