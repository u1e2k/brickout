/**
 * Cyber Breakout - Audio System (Web Audio API Synthesizer)
 */
class SoundManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.enabled = true;
    this.volume = 0.7; // 0.0 - 1.0
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.enabled ? this.volume : 0, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      const targetGain = this.enabled ? this.volume : 0;
      this.masterGain.gain.setValueAtTime(targetGain, this.ctx.currentTime);
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.masterGain && this.ctx) {
      const targetGain = this.enabled ? this.volume : 0;
      this.masterGain.gain.setValueAtTime(targetGain, this.ctx.currentTime);
    }
    return this.enabled;
  }

  playTone(freq, type = 'sine', duration = 0.1, gainVal = 0.18) {
    if (!this.enabled) return;
    this.init();

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.masterGain || this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {}
  }

  // パドル反射音
  paddleHit(offsetRatio = 0) {
    if (!this.enabled) return;
    this.init();
    const freq = 440 + offsetRatio * 200;
    this.playTone(freq, 'triangle', 0.07, 0.22);
  }

  // 壁反射音
  wallHit() {
    if (!this.enabled) return;
    this.playTone(280, 'square', 0.04, 0.12);
  }

  // ブロック破壊・消去音（歯切れよく爽快なチップチューン音）
  brickBreak(combo = 1) {
    if (!this.enabled) return;
    this.init();
    try {
      const baseFreq = 540;
      const pitchMultiplier = Math.min(2.8, 1 + (combo - 1) * 0.1);
      const freq = baseFreq * pitchMultiplier;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.8, this.ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.25, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.1);

      osc.connect(gain);
      gain.connect(this.masterGain || this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.1);

      // 同時に短いクリック高音を追加してアタック感を強調
      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();
      osc2.type = 'square';
      osc2.frequency.setValueAtTime(freq * 2, this.ctx.currentTime);
      gain2.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain2.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
      osc2.connect(gain2);
      gain2.connect(this.masterGain || this.ctx.destination);
      osc2.start();
      osc2.stop(this.ctx.currentTime + 0.04);
    } catch (e) {}
  }

  // 強化ブロックの打撃音（まだ破壊されていない時）
  brickArmorHit() {
    if (!this.enabled) return;
    this.init();
    this.playTone(240, 'sawtooth', 0.06, 0.2);
  }

  // 爆発音
  explosion() {
    if (!this.enabled) return;
    this.init();
    try {
      const bufferSize = this.ctx.sampleRate * 0.25;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(900, this.ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(70, this.ctx.currentTime + 0.25);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.35, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.25);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain || this.ctx.destination);

      whiteNoise.start();
      whiteNoise.stop(this.ctx.currentTime + 0.25);
    } catch (e) {}
  }

  // 動く的（ターゲット）出現アラート音
  targetSpawn() {
    if (!this.enabled) return;
    this.init();
    const freqs = [700, 900, 1100];
    freqs.forEach((f, i) => {
      setTimeout(() => {
        this.playTone(f, 'sine', 0.06, 0.15);
      }, i * 60);
    });
  }

  // 動く的（ターゲット）破壊ボーナス音
  targetDestroy() {
    if (!this.enabled) return;
    this.init();
    const notes = [659.25, 830.61, 987.77, 1318.51, 1661.22];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playTone(freq, 'triangle', 0.18, 0.25);
      }, idx * 50);
    });
  }

  // アイテム取得音（上昇アルペジオ）
  powerUpCollect() {
    if (!this.enabled) return;
    this.init();
    const notes = [587.33, 739.99, 880.0, 1174.66];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playTone(freq, 'sine', 0.12, 0.18);
      }, idx * 45);
    });
  }

  // レーザー発射音
  laserShoot() {
    if (!this.enabled) return;
    this.init();
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(950, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(200, this.ctx.currentTime + 0.09);

      gain.gain.setValueAtTime(0.18, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.09);

      osc.connect(gain);
      gain.connect(this.masterGain || this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.09);
    } catch (e) {}
  }

  // ボールロスト音
  ballLost() {
    if (!this.enabled) return;
    this.init();
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(350, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.35);

      gain.gain.setValueAtTime(0.25, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);

      osc.connect(gain);
      gain.connect(this.masterGain || this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.35);
    } catch (e) {}
  }

  // ステージクリア音
  stageClear() {
    if (!this.enabled) return;
    this.init();
    const chords = [
      [523.25, 659.25, 783.99],
      [587.33, 739.99, 880.0],
      [659.25, 830.61, 987.77],
      [783.99, 987.77, 1174.66, 1567.98]
    ];
    chords.forEach((chord, step) => {
      setTimeout(() => {
        chord.forEach(freq => {
          this.playTone(freq, 'triangle', 0.25, 0.15);
        });
      }, step * 120);
    });
  }

  // ゲームオーバー音
  gameOver() {
    if (!this.enabled) return;
    this.init();
    const notes = [370, 349, 330, 293, 220];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playTone(freq, 'sawtooth', 0.22, 0.2);
      }, idx * 110);
    });
  }
}

window.soundManager = new SoundManager();
