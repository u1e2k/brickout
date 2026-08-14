/**
 * BALL x PIT - Audio System
 */
class SoundManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.enabled = true;
    this.volume = 0.7;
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

  // ボール通常ヒット音
  ballHit() {
    if (!this.enabled) return;
    this.init();
    const freq = 480 + Math.random() * 80;
    this.playTone(freq, 'triangle', 0.05, 0.15);
  }

  // ライトニング電撃連鎖音
  lightningShock() {
    if (!this.enabled) return;
    this.init();
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1200, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(this.masterGain || this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch (e) {}
  }

  // ファイア/ボム爆発音
  explosion() {
    if (!this.enabled) return;
    this.init();
    try {
      const bufferSize = this.ctx.sampleRate * 0.2;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, this.ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(60, this.ctx.currentTime + 0.2);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.2);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain || this.ctx.destination);

      whiteNoise.start();
      whiteNoise.stop(this.ctx.currentTime + 0.2);
    } catch (e) {}
  }

  // アイス凍結音
  freeze() {
    if (!this.enabled) return;
    this.init();
    this.playTone(980, 'sine', 0.12, 0.18);
    setTimeout(() => this.playTone(1320, 'sine', 0.15, 0.15), 30);
  }

  // ポイズン毒散布音
  poison() {
    if (!this.enabled) return;
    this.init();
    this.playTone(320, 'sawtooth', 0.08, 0.15);
  }

  // EXPジェム取得音
  gemCollect() {
    if (!this.enabled) return;
    this.init();
    const freq = 600 + Math.random() * 300;
    this.playTone(freq, 'sine', 0.05, 0.08);
  }

  // ゴールドコイン取得音
  goldCollect() {
    if (!this.enabled) return;
    this.init();
    this.playTone(987.77, 'triangle', 0.06, 0.12);
    setTimeout(() => this.playTone(1318.51, 'triangle', 0.08, 0.15), 40);
  }

  // レベルアップファンファーレ
  levelUp() {
    if (!this.enabled) return;
    this.init();
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 'triangle', 0.12, 0.2), i * 55);
    });
  }

  // 敵の射撃音
  enemyShoot() {
    if (!this.enabled) return;
    this.init();
    this.playTone(280, 'sine', 0.06, 0.12);
  }

  // ボスの弾幕射撃音
  bossShoot() {
    if (!this.enabled) return;
    this.init();
    this.playTone(180, 'sawtooth', 0.15, 0.25);
    setTimeout(() => this.playTone(140, 'sawtooth', 0.12, 0.2), 40);
  }

  // ボス襲来警告サイレン音
  bossWarning() {
    if (!this.enabled) return;
    this.init();
    this.playTone(440, 'sawtooth', 0.35, 0.4);
    setTimeout(() => this.playTone(330, 'sawtooth', 0.35, 0.4), 200);
    setTimeout(() => this.playTone(440, 'sawtooth', 0.4, 0.5), 400);
  }

  // カード選択音
  cardSelect() {
    if (!this.enabled) return;
    this.init();
    this.playTone(880, 'sine', 0.08, 0.2);
    setTimeout(() => this.playTone(1760, 'sine', 0.12, 0.2), 60);
  }

  // バースト射出音
  burstLaunch() {
    if (!this.enabled) return;
    this.init();
    this.playTone(330, 'sawtooth', 0.15, 0.25);
    setTimeout(() => this.playTone(660, 'sawtooth', 0.12, 0.2), 50);
  }

  // パドル被ダメージ音
  paddleDamage() {
    if (!this.enabled) return;
    this.init();
    this.playTone(150, 'sawtooth', 0.2, 0.3);
  }

  // ゲームオーバー
  gameOver() {
    if (!this.enabled) return;
    this.init();
    const notes = [370, 330, 293, 220];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playTone(freq, 'sawtooth', 0.22, 0.2);
      }, idx * 100);
    });
  }
}

window.soundManager = new SoundManager();
