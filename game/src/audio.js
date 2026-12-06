// ARSIP TUA — suara: semua bunyi disintesis dengan Web Audio API.
// Satu pekerjaan file ini: mesin suara (klik, ambil, buka kunci, halaman,
// denting menang) dan dengung ambien arsip tua. Tanpa file audio, tanpa network.

export class SoundBoard {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.ambient = null;
  }

  // AudioContext hanya dibuat setelah interaksi pertama (aturan autoplay browser).
  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();
      this.startAmbient();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return true;
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.ctx) this.ctx.suspend();
    if (!this.muted && this.ctx) this.ctx.resume();
    return this.muted;
  }

  // Dengung arsip: dua osilator rendah + filter, pelan sekali.
  startAmbient() {
    const ctx = this.ctx;
    const gain = ctx.createGain();
    gain.gain.value = 0.035;
    gain.connect(ctx.destination);
    const oscA = ctx.createOscillator();
    oscA.type = 'sine';
    oscA.frequency.value = 55;
    const oscB = ctx.createOscillator();
    oscB.type = 'triangle';
    oscB.frequency.value = 55.7;
    oscA.connect(gain);
    oscB.connect(gain);
    oscA.start();
    oscB.start();
    this.ambient = { gain, oscA, oscB };
  }

  tone(freq, dur, type = 'sine', vol = 0.12, when = 0) {
    if (!this.ctx || this.muted) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  // Desis kertas: noise buffer pendek lewat bandpass.
  rustle() {
    if (!this.ctx || this.muted) return;
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * 0.18);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1800;
    const gain = ctx.createGain();
    gain.gain.value = 0.15;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();
  }

  click() { this.tone(660, 0.07, 'square', 0.05); }
  hover() { this.tone(880, 0.04, 'sine', 0.03); }
  pickup() { this.tone(523, 0.12, 'sine', 0.1); this.tone(784, 0.18, 'sine', 0.1, 0.08); }
  unlock() { this.tone(220, 0.1, 'square', 0.08); this.tone(330, 0.12, 'square', 0.08, 0.09); this.tone(440, 0.2, 'square', 0.08, 0.18); }
  wrong() { this.tone(160, 0.25, 'sawtooth', 0.07); }
  match() { this.rustle(); this.tone(1200, 0.1, 'sine', 0.06, 0.05); }
  step() { this.tone(140, 0.06, 'sine', 0.05); }
  win() {
    [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.5, 'sine', 0.1, i * 0.14));
    this.tone(1319, 0.9, 'sine', 0.08, 0.6);
  }
}
