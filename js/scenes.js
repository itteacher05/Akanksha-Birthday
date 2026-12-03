/* Scene manager: transitions, progress dots, tracked timers */
(function () {
  'use strict';
  const list = [...document.querySelectorAll('.scene')], dots = document.getElementById('dots'), sweep = document.getElementById('sweep');
  const hooks = {}; let cur = 0, busy = false, timers = [];
  list.forEach(() => dots.appendChild(document.createElement('i')));
  const mark = () => [...dots.children].forEach((d, i) => d.classList.toggle('on', i === cur));
  mark();

  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function clear() { timers.forEach(clearTimeout); timers = []; }
  function go(n, opts) {
    opts = opts || {}; const target = list[n - 1]; if (!target || busy) return;
    busy = true; sweep.classList.remove('run'); void sweep.offsetWidth; sweep.classList.add('run');
    setTimeout(() => {
      clear(); if (opts.onSwap) opts.onSwap();
      list[cur].classList.remove('active'); target.classList.add('active'); target.scrollTop = 0; cur = n - 1; mark();
      if (hooks[n]) hooks[n]();
    }, 550);
    setTimeout(() => { busy = false; }, 1150);
  }
  window.Scenes = { go, next: () => go(cur + 2), later, clear, onEnter: (n, fn) => { hooks[n] = fn; } };
})();
