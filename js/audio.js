'use strict';
/* ============================================================
   1945 SKY ASSAULT — Procedural WebAudio sound engine
   (No external audio assets required.)
   ============================================================ */

const midiToFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);

class AudioManager {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.sfxGain = null;
    this.musicGain = null;
    this.noiseBuf = null;
    this.sfxOn = true;
    this.musicOn = true;
    this.lastShot = 0;
    this.lastEnemyShot = 0;
    this.musicTimer = null;
    this.step = 0;
    this.bgm = null;
    this.bgmSrc = 'audio/theme.mp3';
    this.musicVolume = 0.55;
  }

  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.7;
      this.master.connect(this.ctx.destination);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.55;
      this.sfxGain.connect(this.master);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.18;
      this.musicGain.connect(this.master);

      // one second of reusable white noise
      const len = this.ctx.sampleRate;
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
    } catch (e) {
      this.ctx = null;
    }
  }

  ensure() {
    if (!this.ctx) this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.musicOn) this.startMusic();
  }

  applySettings(settings) {
    this.sfxOn = !!settings.sfx;
    this.musicOn = !!settings.music;
    if (this.musicOn) this.startMusic();
    else this.stopMusic();
  }

  tone(freq, dur, type, vol, endFreq, delay) {
    if (!this.ctx || !this.sfxOn) return;
    const t0 = this.ctx.currentTime + (delay || 0);
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type || 'square';
    o.frequency.setValueAtTime(freq, t0);
    if (endFreq) o.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g);
    g.connect(this.sfxGain);
    o.start(t0);
    o.stop(t0 + dur + 0.02);
  }

  noise(dur, vol, freq, q, delay, type) {
    if (!this.ctx || !this.sfxOn || !this.noiseBuf) return;
    const t0 = this.ctx.currentTime + (delay || 0);
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = type || 'lowpass';
    filter.frequency.setValueAtTime(freq || 1200, t0);
    filter.frequency.exponentialRampToValueAtTime(Math.max(80, (freq || 1200) * 0.25), t0 + dur);
    filter.Q.value = q || 0.7;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.sfxGain);
    src.start(t0);
    src.stop(t0 + dur + 0.02);
  }

  shoot() { /* gun SFX removed by request */ }

  enemyShot() { /* gun SFX removed by request */ }

  hit() {
    this.tone(420, 0.035, 'square', 0.03, 300);
  }

  explosion(big) {
    if (big) {
      this.noise(0.7, 0.4, 900, 0.8);
      this.tone(90, 0.6, 'sine', 0.32, 28);
      this.noise(0.45, 0.22, 2400, 1.4, 0.04);
    } else {
      this.noise(0.28, 0.2, 1400, 0.9);
      this.tone(130, 0.25, 'sine', 0.16, 40);
    }
  }

  powerup() {
    [0, 0.07, 0.14].forEach((d, i) => this.tone(620 + i * 180, 0.1, 'triangle', 0.09, null, d));
  }

  coin() {
    this.tone(1250, 0.06, 'triangle', 0.05, 1700);
  }

  bomb() {
    this.noise(1.1, 0.45, 500, 0.7);
    this.tone(60, 0.9, 'sine', 0.35, 20);
    this.tone(180, 0.5, 'sawtooth', 0.12, 40);
  }

  alarm() {
    this.tone(440, 0.22, 'square', 0.07);
    this.tone(330, 0.3, 'square', 0.07, null, 0.26);
    this.tone(440, 0.22, 'square', 0.07, null, 0.62);
  }

  click() {
    this.tone(700, 0.04, 'square', 0.03, 500);
  }

  /* ---------------- music ---------------- */
  startMusic() {
    if (!this.musicOn) return;
    if (!this.bgm) {
      try {
        this.bgm = new Audio(this.bgmSrc);
        this.bgm.loop = true;
        this.bgm.preload = 'auto';
        this.bgm.volume = this.musicVolume;
      } catch (e) {
        this.bgm = null;
        return;
      }
    }
    this.bgm.volume = this.musicVolume;
    if (this.bgm.paused) {
      const p = this.bgm.play();
      if (p && p.catch) p.catch(() => {});
    }
  }

  stopMusic() {
    if (this.bgm && !this.bgm.paused) this.bgm.pause();
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  musicTick() {
    if (!this.ctx || !this.musicOn) return;
    const t = this.ctx.currentTime + 0.05;
    const step = this.step++;
    const s = step % 32;
    const bar = Math.floor(step / 8) % 4;
    const roots = [45, 41, 48, 43]; // A2, F2, C3, G2
    const root = roots[bar];
    const chords = [[69, 72, 76], [65, 69, 72], [72, 76, 79], [67, 71, 74]];

    // bass pulse every 2 steps
    if (s % 2 === 0) {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'triangle';
      o.frequency.value = midiToFreq(root - 12 + (s % 8 === 6 ? 7 : 0));
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.16, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      o.connect(g); g.connect(this.musicGain);
      o.start(t); o.stop(t + 0.22);
    }
    // arpeggio
    if (s % 2 === 1) {
      const ch = chords[bar];
      const note = ch[(s >> 1) % ch.length] + (s % 8 === 7 ? 12 : 0);
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'square';
      o.frequency.value = midiToFreq(note);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.045, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(g); g.connect(this.musicGain);
      o.start(t); o.stop(t + 0.18);
    }
    // kick + hat
    if (s % 8 === 0) {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(140, t);
      o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
      g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(g); g.connect(this.musicGain);
      o.start(t); o.stop(t + 0.18);
    }
    if (s % 4 === 2 && this.noiseBuf) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      const f = this.ctx.createBiquadFilter();
      f.type = 'highpass'; f.frequency.value = 7000;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.028, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      src.connect(f); f.connect(g); g.connect(this.musicGain);
      src.start(t); src.stop(t + 0.07);
    }
  }
}

const sound = new AudioManager();
