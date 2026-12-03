/* Responsive gallery + fullscreen lightbox (swipe, keyboard, lazy loading, graceful missing files) */
(function () {
  'use strict';
  const C = window.birthdayConfig, $ = id => document.getElementById(id);
  let list = C.photos || [], idx = 0, lastFocus = null, tx = 0;
  const lb = $('lightbox'), img = $('lbImg');

  function placeholder(label, sub) {
    const d = document.createElement('div'); d.className = 'ph';
    d.innerHTML = '<span>PLACEHOLDER</span><small></small>'; d.lastChild.textContent = sub || label; return d;
  }
  function makeImg(p, alt) {
    if (p.placeholder) return placeholder('Placeholder', 'Add your photo in js/config.js');
    const im = document.createElement('img'); im.loading = 'lazy'; im.decoding = 'async'; im.alt = alt; im.src = p.src;
    if (p.pos) im.style.objectPosition = p.pos;
    im.addEventListener('error', () => im.replaceWith(placeholder('Missing', 'Photo not found: ' + p.src)), { once: true });
    return im;
  }
  function build() {
    const strip = $('strip'); strip.innerHTML = '';
    list.forEach((p, i) => {
      const fig = document.createElement('figure'); fig.className = 'card'; fig.setAttribute('role', 'listitem');
      const b = document.createElement('button'); b.className = 'frame'; b.type = 'button'; b.setAttribute('aria-label', 'Open photo ' + (i + 1) + ' full screen');
      b.appendChild(makeImg(p, p.caption || ('Photo ' + (i + 1)))); b.addEventListener('click', () => open(i));
      const cap = document.createElement('figcaption'); cap.textContent = p.caption || '';
      fig.append(b, cap); strip.appendChild(fig);
    });
    $('stripPrev').onclick = () => strip.scrollBy({ left: -320, behavior: 'smooth' });
    $('stripNext').onclick = () => strip.scrollBy({ left: 320, behavior: 'smooth' });
  }
  function show(i) {
    idx = (i + list.length) % list.length; const p = list[idx];
    img.style.opacity = .2; img.alt = p.caption || '';
    img.onload = () => { img.style.opacity = 1; };
    img.onerror = () => { img.removeAttribute('src'); img.alt = 'Photo not found'; img.style.opacity = 1; };
    if (p.placeholder) { img.removeAttribute('src'); img.style.opacity = 1; } else img.src = p.src;
    $('lbCap').textContent = p.caption || ''; $('lbCount').textContent = (idx + 1) + ' / ' + list.length;
    [1, -1].forEach(d => { const n = list[(idx + d + list.length) % list.length]; if (n && !n.placeholder) new Image().src = n.src; });
  }
  function onKey(e) {
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') show(idx + 1); else if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'Tab') { const f = [...lb.querySelectorAll('button')]; const a = f.indexOf(document.activeElement);
      if (e.shiftKey && a <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f.length - 1) { e.preventDefault(); f[0].focus(); } }
  }
  function open(i) {
    lastFocus = document.activeElement; lb.hidden = false; show(i); $('lbClose').focus();
    document.addEventListener('keydown', onKey);
  }
  function close() {
    if (lb.hidden) return; lb.hidden = true; document.removeEventListener('keydown', onKey);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $('lbClose').onclick = close; $('lbPrev').onclick = () => show(idx - 1); $('lbNext').onclick = () => show(idx + 1);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  lb.addEventListener('touchstart', e => { tx = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); }, { passive: true });

  window.Gallery = { build, close };
})();
