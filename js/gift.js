/* Mystery gift box: shake -> ribbon loosens -> lid opens -> golden light -> photo + message */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  let timers = [], busy = false;
  const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };

  function init(g, fmt) {
    const im = $('giftImg'); im.src = g.photo; im.alt = ''; if (g.pos) im.style.objectPosition = g.pos;
    im.onerror = () => { im.style.visibility = 'hidden'; im.style.height = '0'; };
    $('giftTitle').textContent = fmt(g.title || ''); $('giftMsg').textContent = fmt(g.message || '');
  }
  function open() {
    if (busy) return; busy = true; $('giftBtn').disabled = true;
    const g = $('gift'); g.classList.add('shake'); Music.sfx('shake');
    later(() => { g.classList.remove('shake'); g.classList.add('loosen'); }, 850);
    later(() => { g.classList.add('open'); Music.sfx('shimmer'); Effects.confetti(80, .5, .45); }, 1500);
    later(() => { g.classList.add('done'); $('giftCard').classList.add('show'); $('giftBtn').hidden = true; Music.sfx('chime'); }, 2900);
    later(() => { document.querySelector('#scene6 [data-next]').hidden = false; }, 4200);
  }
  function reset() {
    timers.forEach(clearTimeout); timers = []; busy = false;
    $('gift').classList.remove('shake', 'loosen', 'open', 'done'); $('giftCard').classList.remove('show');
    const b = $('giftBtn'); b.hidden = false; b.disabled = false; document.querySelector('#scene6 [data-next]').hidden = true;
  }
  $('giftBtn').addEventListener('click', open);
  window.Gift = { init, reset };
})();
