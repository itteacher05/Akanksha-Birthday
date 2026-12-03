/* Floating music player + sound effects.
   Plays assets/music/birthday.mp3 if it exists, otherwise a built-in synthesised instrumental.
   Nothing plays before the first user interaction. */
(function () {
  'use strict';
  const C = window.birthdayConfig;
  const $ = id => document.getElementById(id);
  let ctx, master, musicG, sfxG, noiseBuf, audio, mode = '', playing = false, muted = false, vol = .6,
    timer = 0, nextT = 0, step = 0, fadeT = 0;
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  const CH = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]];
  const ARP = [0, 1, 2, 1, 2, 1, 0, 1];
  const MEL = [79, 0, 76, 0, 72, 0, 76, 0, 81, 0, 76, 0, 72, 0, 69, 0, 77, 0, 72, 0, 69, 0, 72, 0, 79, 0, 74, 0, 71, 0, 74, 79];
  const SD = 60 / 74 / 2;

  function ac() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = muted ? 0 : vol; master.connect(ctx.destination);
      musicG = ctx.createGain(); musicG.gain.value = 0; musicG.connect(master);
      sfxG = ctx.createGain(); sfxG.gain.value = .85; sfxG.connect(master);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(f, t, d, type, g, dest) {
    const o = ctx.createOscillator(), e = ctx.createGain(); o.type = type; o.frequency.value = f;
    e.gain.setValueAtTime(.0001, t); e.gain.linearRampToValueAtTime(g, t + .012); e.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(e); e.connect(dest); o.start(t); o.stop(t + d + .05);
  }
  function pad(f, t, d, g) {
    const o = ctx.createOscillator(), e = ctx.createGain(); o.type = 'sine'; o.frequency.value = f;
    e.gain.setValueAtTime(.0001, t); e.gain.linearRampToValueAtTime(g, t + 1); e.gain.linearRampToValueAtTime(.0001, t + d);
    o.connect(e); e.connect(musicG); o.start(t); o.stop(t + d + .05);
  }
  function noise(t, d, f, q, g, type) {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf;
    const b = ctx.createBiquadFilter(); b.type = type || 'bandpass'; b.frequency.value = f; b.Q.value = q || 1;
    const e = ctx.createGain(); e.gain.setValueAtTime(.0001, t); e.gain.linearRampToValueAtTime(g, t + d * .2); e.gain.exponentialRampToValueAtTime(.0001, t + d);
    s.connect(b); b.connect(e); e.connect(sfxG); s.start(t); s.stop(t + d + .05);
  }

  /* ---- synthesised instrumental (music-box arpeggio + soft pad) ---- */
  function schedule(s, t) {
    const ch = CH[Math.floor(s / 8) % 4], k = s % 8;
    tone(mtof(ch[ARP[k]] + 12), t, 1.6, 'triangle', .07, musicG);
    tone(mtof(ch[ARP[k]] + 24), t, .7, 'sine', .02, musicG);
    if (k === 0) { tone(mtof(ch[0] - 12), t, 3.4, 'sine', .16, musicG); ch.forEach(m => pad(mtof(m), t, SD * 8 + .6, .035)); }
    const m = MEL[s]; if (m) { tone(mtof(m), t, 1.8, 'triangle', .06, musicG); tone(mtof(m + 12), t, .8, 'sine', .015, musicG); }
  }
  function pump() { while (nextT < ctx.currentTime + .35) { schedule(step, nextT); nextT += SD; step = (step + 1) % 32; } }
  function startSynth() {
    mode = 'synth'; nextT = ctx.currentTime + .08; clearInterval(timer); timer = setInterval(pump, 120);
    musicG.gain.cancelScheduledValues(ctx.currentTime); musicG.gain.setValueAtTime(musicG.gain.value, ctx.currentTime);
    musicG.gain.linearRampToValueAtTime(1, ctx.currentTime + 2.5);
  }
  function stopSynth() {
    musicG.gain.cancelScheduledValues(ctx.currentTime); musicG.gain.setValueAtTime(musicG.gain.value, ctx.currentTime);
    musicG.gain.linearRampToValueAtTime(0, ctx.currentTime + .8);
    setTimeout(() => { if (!playing) clearInterval(timer); }, 900);
  }
  /* ---- optional real music file ---- */
  function fadeFile(to, ms, done) {
    clearInterval(fadeT); const from = audio.volume, n = 20; let i = 0;
    fadeT = setInterval(() => { i++; audio.volume = Math.max(0, Math.min(1, from + (to - from) * i / n)); if (i >= n) { clearInterval(fadeT); done && done(); } }, ms / n);
  }
  function start() {
    if (playing) return; ac(); playing = true; setUI();
    const synth = () => { if (playing) startSynth(); };
    if (audio && !audio.error) {
      audio.volume = 0; audio.muted = muted;
      const p = audio.play();
      if (p && p.then) p.then(() => { mode = 'file'; fadeFile(vol, 2200); }).catch(synth); else { mode = 'file'; fadeFile(vol, 2200); }
    } else synth();
  }
  function pause() {
    if (!playing) return; playing = false; setUI();
    if (mode === 'file') fadeFile(0, 700, () => audio.pause()); else if (ctx) stopSynth();
  }
  function setMuted(m) {
    muted = m; if (master) master.gain.setTargetAtTime(m ? 0 : vol, ctx.currentTime, .05);
    if (audio) audio.muted = m; setUI();
  }
  function setVol(v) {
    vol = v; if (master && !muted) master.gain.setTargetAtTime(vol, ctx.currentTime, .05);
    if (audio && mode === 'file') { clearInterval(fadeT); audio.volume = vol; }
  }
  function setUI() {
    const p = $('player'); p.classList.toggle('playing', playing); p.classList.toggle('muted', muted);
    $('mPlay').setAttribute('aria-pressed', playing); $('mPlay').setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
    $('mMute').setAttribute('aria-pressed', muted); $('mMute').setAttribute('aria-label', muted ? 'Unmute music' : 'Mute music');
  }

  /* ---- sound effects ---- */
  const FX = {
    open(t) { [84, 88, 91, 96, 100].forEach((m, i) => tone(mtof(m), t + i * .07, .9, 'triangle', .07, sfxG)); noise(t, 1.1, 2400, .8, .12); },
    tick(t) { tone(880, t, .15, 'sine', .12, sfxG); },
    boom(t) {
      const o = ctx.createOscillator(), e = ctx.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(38, t + .5);
      e.gain.setValueAtTime(.5, t); e.gain.exponentialRampToValueAtTime(.0001, t + .7); o.connect(e); e.connect(sfxG); o.start(t); o.stop(t + .8);
      noise(t, .6, 900, .5, .25, 'lowpass');
    },
    chime(t) { [79, 84, 88].forEach((m, i) => tone(mtof(m), t + i * .09, 1, 'triangle', .08, sfxG)); },
    blow(t) { noise(t, 1.1, 700, .7, .3); },
    pop(t) { noise(t, .25, 1800, .6, .3); tone(mtof(91), t, .5, 'triangle', .06, sfxG); },
    shake(t) { for (let i = 0; i < 6; i++) noise(t + i * .1, .09, 300, 2, .2); },
    shimmer(t) { [96, 100, 103, 108].forEach((m, i) => tone(mtof(m), t + i * .08, 1.2, 'sine', .05, sfxG)); noise(t, 1.2, 3500, .6, .1); },
    cheer(t) { [72, 76, 79, 84, 88, 91].forEach((m, i) => tone(mtof(m), t + i * .1, 1.4, 'triangle', .07, sfxG)); }
  };
  function sfx(n) { if (!ac() || !FX[n]) return; try { FX[n](ctx.currentTime + .01); } catch (e) { /* ignore */ } }

  function init() {
    if (C.music) {
      audio = new Audio(); audio.loop = true; audio.preload = 'auto'; audio.src = C.music;
      audio.addEventListener('error', () => { if (playing && mode !== 'synth' && ctx) startSynth(); });
    }
    $('mPlay').addEventListener('click', () => playing ? pause() : start());
    $('mMute').addEventListener('click', () => { ac(); setMuted(!muted); });
    $('mVol').addEventListener('input', e => { ac(); setVol(parseFloat(e.target.value)); });
    document.addEventListener('visibilitychange', () => { if (ctx && playing && mode === 'synth') { document.hidden ? ctx.suspend() : ctx.resume(); } });
    setUI();
  }
  init();
  window.Music = { start, pause, sfx };
})();
