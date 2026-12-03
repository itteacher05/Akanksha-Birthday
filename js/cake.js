/* Birthday cake: candles, blow-out (button or optional microphone), smoke, confetti */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const X = [108, 129, 150, 171, 192], rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let blown = false, stream = null, mctx = null, raf = 0, timers = [];
  const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };

  function build() {
    let s = '';
    X.forEach((x, i) => {
      s += '<rect x="' + (x - 3) + '" y="64" width="6" height="46" rx="3" fill="url(#gGold)"/>' +
        '<line x1="' + x + '" y1="64" x2="' + x + '" y2="58" stroke="#333" stroke-width="1.5"/>' +
        '<g transform="translate(' + x + ',58)"><g class="flame"><ellipse cx="0" cy="-14" rx="11" ry="16" fill="#FFD700" opacity=".28" filter="url(#blur3)"/>' +
        '<path d="M0 0C-6.5-7-6-15 0-27 6-15 6.5-7 0 0Z" fill="url(#gFlame)"/></g></g>';
      for (let k = 0; k < 3; k++) s += '<circle class="puff" cx="' + x + '" cy="50" r="4" style="--d:' + (i * 120 + k * 380) + ';--sx:' + ((k - 1) * 14 + (i - 2) * 4) + 'px"/>';
    });
    $('candles').innerHTML = s;
  }
  function stopMic() {
    cancelAnimationFrame(raf); raf = 0;
    if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
    if (mctx) { mctx.close().catch(() => {}); mctx = null; }
  }
  function blow() {
    if (blown) return; blown = true; stopMic();
    $('wishRow').hidden = true; $('micNote').textContent = '';
    Music.sfx('blow');
    later(() => {
      $('cakeWrap').classList.add('blown'); $('cake').classList.add('blown');
      document.querySelector('.cake-wrap').classList.add('blown');
      Music.sfx('pop'); Effects.confetti(170, .5, .55); Effects.fireworks(2600); Music.sfx('cheer');
      $('wishDone').classList.add('show');
    }, 450);
    later(() => { document.querySelector('#scene5 [data-next]').hidden = false; }, 2600);
  }
  async function mic() {
    const note = $('micNote');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { note.textContent = 'Microphone is not available here. Use the button instead.'; return; }
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch (e) { note.textContent = 'Microphone permission was not given. Use the button instead.'; return; }
    note.textContent = 'Listening… blow towards your phone.';
    const AC = window.AudioContext || window.webkitAudioContext; mctx = new AC();
    const an = mctx.createAnalyser(); an.fftSize = 512; mctx.createMediaStreamSource(stream).connect(an);
    const buf = new Uint8Array(an.fftSize); let hot = 0;
    (function loop() {
      an.getByteTimeDomainData(buf); let sum = 0;
      for (let i = 0; i < buf.length; i++) { const v = (buf[i] - 128) / 128; sum += v * v; }
      hot = Math.sqrt(sum / buf.length) > .2 ? hot + 1 : Math.max(0, hot - 1);
      if (hot > 8) return blow();
      raf = requestAnimationFrame(loop);
    })();
  }
  function reset() {
    timers.forEach(clearTimeout); timers = []; stopMic(); blown = false;
    document.querySelector('.cake-wrap').classList.remove('blown'); $('cake').classList.remove('blown');
    $('wishRow').hidden = false; $('micNote').textContent = '';
    $('wishDone').classList.remove('show'); document.querySelector('#scene5 [data-next]').hidden = true;
  }
  /* gentle 3D tilt following the pointer */
  const sc = $('scene5');
  if (!rm) sc.addEventListener('pointermove', e => {
    const r = sc.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    $('cake').style.setProperty('--ry', (x * 14).toFixed(1) + 'deg'); $('cake').style.setProperty('--rx', (-y * 10).toFixed(1) + 'deg');
  });
  build();
  $('blowBtn').addEventListener('click', blow);
  $('micBtn').addEventListener('click', mic);
  window.Cake = { reset };
})();
