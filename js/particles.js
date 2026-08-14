/**
 * BALL x PIT - Particle & Visual FX Engine
 */
class ParticleSystem {
  constructor() {
    this.particles = [];
    this.shockwaves = [];
    this.damageTexts = [];
    this.lightningBolts = [];
    this.shakeAmount = 0;
    this.shakeDecay = 0.88;
  }

  addShake(amount) {
    this.shakeAmount = Math.min(this.shakeAmount + amount, 25);
  }

  // ダメージ数値ポップアップ
  addDamageText(x, y, damage, isCritical = false, color = '#fff') {
    this.damageTexts.push({
      x: x + (Math.random() - 0.5) * 16,
      y: y - 5,
      text: damage.toString(),
      isCritical: isCritical,
      color: isCritical ? '#ff0055' : color,
      fontSize: isCritical ? 20 : 13,
      alpha: 1,
      vy: isCritical ? -2.2 : -1.4,
      life: 35,
      maxLife: 35
    });
  }

  // 一般のフローティングテキスト
  addFloatingText(x, y, text, color = '#ffd000', fontSize = 16) {
    this.damageTexts.push({
      x: x,
      y: y,
      text: text,
      isCritical: false,
      color: color,
      fontSize: fontSize,
      alpha: 1,
      vy: -1.5,
      life: 45,
      maxLife: 45
    });
  }

  // 電撃連鎖ビームラインの描画登録
  addLightning(x1, y1, x2, y2, color = '#00f0ff') {
    this.lightningBolts.push({
      x1: x1,
      y1: y1,
      x2: x2,
      y2: y2,
      color: color,
      alpha: 1,
      life: 8,
      maxLife: 8
    });
  }

  // 属性エフェクト・破壊パーティクル
  createExplosionParticles(x, y, color = '#ff7700', count = 16) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 2;
      this.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 4 + 2,
        color: color,
        alpha: 1,
        life: Math.random() * 20 + 20,
        maxLife: 35,
        gravity: 0.05
      });
    }
  }

  createShockwave(x, y, color = '#ffd000', maxRadius = 60) {
    this.shockwaves.push({
      x: x,
      y: y,
      radius: 4,
      maxRadius: maxRadius,
      color: color,
      alpha: 1,
      speed: 4.5
    });
  }

  update() {
    if (this.shakeAmount > 0.1) {
      this.shakeAmount *= this.shakeDecay;
    } else {
      this.shakeAmount = 0;
    }

    // パーティクル更新
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.life--;
      p.alpha = Math.max(0, p.life / p.maxLife);
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }

    // 衝撃波更新
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.radius += sw.speed;
      sw.alpha = Math.max(0, 1 - (sw.radius / sw.maxRadius));
      if (sw.radius >= sw.maxRadius) {
        this.shockwaves.splice(i, 1);
      }
    }

    // ダメージテキスト更新
    for (let i = this.damageTexts.length - 1; i >= 0; i--) {
      const dt = this.damageTexts[i];
      dt.y += dt.vy;
      dt.life--;
      dt.alpha = Math.max(0, dt.life / dt.maxLife);
      if (dt.life <= 0) {
        this.damageTexts.splice(i, 1);
      }
    }

    // 電撃ライン更新
    for (let i = this.lightningBolts.length - 1; i >= 0; i--) {
      const lb = this.lightningBolts[i];
      lb.life--;
      lb.alpha = Math.max(0, lb.life / lb.maxLife);
      if (lb.life <= 0) {
        this.lightningBolts.splice(i, 1);
      }
    }
  }

  draw(ctx) {
    ctx.save();

    // 電撃連鎖ラインの描画（ジグザグ稲妻）
    for (const lb of this.lightningBolts) {
      ctx.beginPath();
      ctx.strokeStyle = lb.color;
      ctx.lineWidth = 2.5;
      ctx.globalAlpha = lb.alpha;
      ctx.shadowBlur = 12;
      ctx.shadowColor = lb.color;

      const midX = (lb.x1 + lb.x2) / 2 + (Math.random() - 0.5) * 20;
      const midY = (lb.y1 + lb.y2) / 2 + (Math.random() - 0.5) * 20;
      ctx.moveTo(lb.x1, lb.y1);
      ctx.lineTo(midX, midY);
      ctx.lineTo(lb.x2, lb.y2);
      ctx.stroke();
    }

    // 衝撃波描画
    for (const sw of this.shockwaves) {
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
      ctx.strokeStyle = sw.color;
      ctx.lineWidth = 3;
      ctx.globalAlpha = sw.alpha * 0.8;
      ctx.shadowBlur = 10;
      ctx.shadowColor = sw.color;
      ctx.stroke();
    }

    // パーティクル描画
    for (const p of this.particles) {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.shadowBlur = 6;
      ctx.shadowColor = p.color;
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    }

    // ダメージ・フローティングテキスト描画
    for (const dt of this.damageTexts) {
      ctx.font = dt.isCritical
        ? `900 ${dt.fontSize}px 'Orbitron', sans-serif`
        : `700 ${dt.fontSize}px 'Rajdhani', sans-serif`;
      ctx.fillStyle = dt.color;
      ctx.globalAlpha = dt.alpha;
      ctx.textAlign = 'center';
      ctx.shadowBlur = dt.isCritical ? 10 : 4;
      ctx.shadowColor = dt.color;
      ctx.fillText(dt.text, dt.x, dt.y);
    }

    ctx.restore();
  }

  getShakeOffset() {
    if (this.shakeAmount <= 0) return { x: 0, y: 0 };
    return {
      x: (Math.random() - 0.5) * this.shakeAmount * 2,
      y: (Math.random() - 0.5) * this.shakeAmount * 2
    };
  }

  clear() {
    this.particles = [];
    this.shockwaves = [];
    this.damageTexts = [];
    this.lightningBolts = [];
    this.shakeAmount = 0;
  }
}

window.particleSystem = new ParticleSystem();
