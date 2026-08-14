/**
 * Cyber Breakout - Game Entities
 */

// パドル
class Paddle {
  constructor(canvasWidth, canvasHeight) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.baseWidth = 110;
    this.width = this.baseWidth;
    this.height = 14;
    this.x = (canvasWidth - this.width) / 2;
    this.y = canvasHeight - 38;
    this.speed = 8.5;
    this.vx = 0;
    this.hasLaser = false;
    this.isWide = false;
    this.laserCooldown = 0;
  }

  reset() {
    this.width = this.baseWidth;
    this.x = (this.canvasWidth - this.width) / 2;
    this.vx = 0;
    this.hasLaser = false;
    this.isWide = false;
    this.laserCooldown = 0;
  }

  setWide(active) {
    this.isWide = active;
    const targetWidth = active ? 160 : this.baseWidth;
    // 中心を維持して幅を変更
    const centerX = this.x + this.width / 2;
    this.width = targetWidth;
    this.x = Math.max(0, Math.min(this.canvasWidth - this.width, centerX - this.width / 2));
  }

  update(keys, mouseX = null) {
    let moveDir = 0;
    if (
      keys['ArrowLeft'] ||
      keys['KeyA'] ||
      keys['a'] ||
      keys['A'] ||
      keys['Left']
    ) {
      moveDir -= 1;
    }
    if (
      keys['ArrowRight'] ||
      keys['KeyD'] ||
      keys['d'] ||
      keys['D'] ||
      keys['Right']
    ) {
      moveDir += 1;
    }

    if (mouseX !== null && !isNaN(mouseX)) {
      // マウス操作時はマウス位置へスムーズに追従
      const targetX = mouseX - this.width / 2;
      this.x += (targetX - this.x) * 0.45;
      this.vx = targetX - this.x;
    } else {
      // キーボード操作時
      const targetVx = moveDir * 10.0;
      this.vx += (targetVx - this.vx) * 0.5;
      this.x += this.vx;
    }

    // 画面外への移動を制限
    if (this.x < 0) {
      this.x = 0;
      this.vx = 0;
    } else if (this.x + this.width > this.canvasWidth) {
      this.x = this.canvasWidth - this.width;
      this.vx = 0;
    }

    if (this.laserCooldown > 0) {
      this.laserCooldown--;
    }
  }

  draw(ctx) {
    ctx.save();

    // パドルのグロー効果
    const glowColor = this.hasLaser ? '#ff0055' : (this.isWide ? '#00ff66' : '#00f0ff');
    ctx.shadowBlur = 12;
    ctx.shadowColor = glowColor;

    // パドル本体（丸角グラデーション）
    const grad = ctx.createLinearGradient(this.x, this.y, this.x, this.y + this.height);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.3, glowColor);
    grad.addColorStop(1, '#051329');

    ctx.fillStyle = grad;
    this.drawRoundedRect(ctx, this.x, this.y, this.width, this.height, 6);
    ctx.fill();

    // 枠線
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    this.drawRoundedRect(ctx, this.x, this.y, this.width, this.height, 6);
    ctx.stroke();

    // レーザーキャノン砲塔の描画（レーザーパワーアップ時）
    if (this.hasLaser) {
      ctx.fillStyle = '#ff0055';
      ctx.shadowColor = '#ff0055';
      ctx.shadowBlur = 8;
      // 左キャノン
      ctx.fillRect(this.x + 4, this.y - 5, 5, 6);
      // 右キャノン
      ctx.fillRect(this.x + this.width - 9, this.y - 5, 5, 6);
    }

    // パドル中央のエネルギーコア
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(this.x + this.width / 2, this.y + this.height / 2, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
}

// ボール
class Ball {
  constructor(x, y, radius = 6.5) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.vx = 0;
    this.vy = 0;
    this.baseSpeed = 6.0;
    this.speed = this.baseSpeed;
    this.stuck = true; // 発射前はパドル上に固定
    this.stuckOffset = 0; // パドル中心からのズレ
    this.isFireball = false; // 貫通モード
    this.trail = [];
    this.maxTrailLength = 8;
  }

  launch(vx, vy) {
    this.stuck = false;
    const len = Math.hypot(vx, vy) || 1;
    this.vx = (vx / len) * this.speed;
    this.vy = (vy / len) * this.speed;
  }

  update(paddle, canvasWidth, canvasHeight) {
    if (this.stuck) {
      this.x = paddle.x + paddle.width / 2 + this.stuckOffset;
      this.y = paddle.y - this.radius - 1;
      this.trail = [];
      return;
    }

    // トレイル（軌跡）を記録
    this.trail.unshift({ x: this.x, y: this.y });
    if (this.trail.length > this.maxTrailLength) {
      this.trail.pop();
    }

    this.x += this.vx;
    this.y += this.vy;

    // 左右の壁反射
    if (this.x - this.radius < 0) {
      this.x = this.radius;
      this.vx = Math.abs(this.vx);
      window.soundManager.wallHit();
      window.particleSystem.createShockwave(this.x, this.y, '#00f0ff', 25);
    } else if (this.x + this.radius > canvasWidth) {
      this.x = canvasWidth - this.radius;
      this.vx = -Math.abs(this.vx);
      window.soundManager.wallHit();
      window.particleSystem.createShockwave(this.x, this.y, '#00f0ff', 25);
    }

    // 上部の天井反射
    if (this.y - this.radius < 0) {
      this.y = this.radius;
      this.vy = Math.abs(this.vy);
      window.soundManager.wallHit();
      window.particleSystem.createShockwave(this.x, this.y, '#00f0ff', 25);
    }

    // パドルとの衝突判定
    if (
      this.vy > 0 &&
      this.y + this.radius >= paddle.y &&
      this.y - this.radius <= paddle.y + paddle.height &&
      this.x + this.radius >= paddle.x &&
      this.x - this.radius <= paddle.x + paddle.width
    ) {
      this.y = paddle.y - this.radius;
      
      // パドルの当たった位置（-1.0 〜 1.0）によって跳ね返り角度を算出
      const hitPoint = (this.x - (paddle.x + paddle.width / 2)) / (paddle.width / 2);
      const clampedHit = Math.max(-0.9, Math.min(0.9, hitPoint));
      
      // 最大反射角度 約65度
      const maxAngle = (65 * Math.PI) / 180;
      const angle = clampedHit * maxAngle;

      this.vx = this.speed * Math.sin(angle);
      this.vy = -this.speed * Math.cos(angle);

      // パドルの移動速度を少し加算して操作感を向上
      this.vx += paddle.vx * 0.2;

      // 速度を一定に正規化
      const currentSpeed = Math.hypot(this.vx, this.vy);
      this.vx = (this.vx / currentSpeed) * this.speed;
      this.vy = (this.vy / currentSpeed) * this.speed;

      window.soundManager.paddleHit(Math.abs(clampedHit));
      window.particleSystem.createShockwave(this.x, this.y, '#00f0ff', 35);
      return 'paddle_hit';
    }

    return null;
  }

  draw(ctx) {
    ctx.save();

    const ballColor = this.isFireball ? '#ff3b00' : '#00f0ff';
    const coreColor = '#ffffff';

    // トレイル描画
    for (let i = 0; i < this.trail.length; i++) {
      const pos = this.trail[i];
      const ratio = 1 - (i / this.trail.length);
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, this.radius * ratio * 0.8, 0, Math.PI * 2);
      ctx.fillStyle = ballColor;
      ctx.globalAlpha = ratio * 0.4;
      ctx.shadowBlur = 8;
      ctx.shadowColor = ballColor;
      ctx.fill();
    }

    // ボール本体
    ctx.globalAlpha = 1.0;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = coreColor;
    ctx.shadowBlur = this.isFireball ? 16 : 10;
    ctx.shadowColor = ballColor;
    ctx.fill();

    // 外周グローリング
    ctx.strokeStyle = ballColor;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore();
  }
}

// ブロック種別定義
const BRICK_TYPES = {
  NORMAL_CYAN:   { hp: 1, color: '#00f0ff', score: 100 },
  NORMAL_PINK:   { hp: 1, color: '#ff007f', score: 100 },
  NORMAL_YELLOW: { hp: 1, color: '#ffe600', score: 100 },
  NORMAL_GREEN:  { hp: 1, color: '#00ff66', score: 100 },
  ARMORED:       { hp: 2, color: '#9d00ff', score: 250, label: '2' },
  HEAVY_ARMORED: { hp: 3, color: '#3a86ff', score: 400, label: '3' },
  EXPLOSIVE:     { hp: 1, color: '#ff4500', score: 200, isExplosive: true, label: '💥' },
  ITEM:          { hp: 1, color: '#e0aaff', score: 150, hasItem: true, label: '★' }
};

// ブロック
class Brick {
  constructor(x, y, width, height, typeKey = 'NORMAL_CYAN') {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.typeKey = typeKey;
    const template = BRICK_TYPES[typeKey] || BRICK_TYPES.NORMAL_CYAN;
    this.maxHp = template.hp;
    this.hp = template.hp;
    this.color = template.color;
    this.score = template.score;
    this.isExplosive = !!template.isExplosive;
    this.hasItem = !!template.hasItem;
    this.label = template.label || '';
    this.destroyed = false;
  }

  hit(damage = 1) {
    this.hp -= damage;
    return this.hp <= 0;
  }

  draw(ctx) {
    if (this.destroyed) return;
    ctx.save();

    const hpRatio = this.hp / this.maxHp;

    // ブロック背景
    ctx.fillStyle = this.color;
    ctx.globalAlpha = 0.85;
    ctx.shadowBlur = 8;
    ctx.shadowColor = this.color;

    // 角丸ブロック
    const r = 4;
    ctx.beginPath();
    ctx.moveTo(this.x + r, this.y);
    ctx.lineTo(this.x + this.width - r, this.y);
    ctx.quadraticCurveTo(this.x + this.width, this.y, this.x + this.width, this.y + r);
    ctx.lineTo(this.x + this.width, this.y + this.height - r);
    ctx.quadraticCurveTo(this.x + this.width, this.y + this.height, this.x + this.width - r, this.y + this.height);
    ctx.lineTo(this.x + r, this.y + this.height);
    ctx.quadraticCurveTo(this.x, this.y + this.height, this.x, this.y + this.height - r);
    ctx.lineTo(this.x, this.y + r);
    ctx.quadraticCurveTo(this.x, this.y, this.x + r, this.y);
    ctx.closePath();
    ctx.fill();

    // 枠線
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.6;
    ctx.stroke();

    // 内側ハイライト
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.fillRect(this.x + 2, this.y + 2, this.width - 4, (this.height - 4) / 2);

    // HP減少時のヒビ割れ表示
    if (this.maxHp > 1 && this.hp < this.maxHp) {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(this.x + 8, this.y + 4);
      ctx.lineTo(this.x + this.width / 2, this.y + this.height - 4);
      ctx.lineTo(this.x + this.width - 6, this.y + 6);
      ctx.stroke();
    }

    // アイコンやHPラベル
    if (this.label) {
      ctx.font = `bold 11px 'Orbitron', sans-serif`;
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowBlur = 4;
      ctx.shadowColor = '#000';
      ctx.fillText(this.label, this.x + this.width / 2, this.y + this.height / 2);
    }

    ctx.restore();
  }
}

// パワーアップアイテム種別
const POWERUP_TYPES = {
  MULTIBALL: { icon: '⚽', name: 'MULTI BALL', color: '#00f0ff', duration: 0 },
  WIDE:      { icon: '📏', name: 'WIDE PADDLE', color: '#00ff66', duration: 12000 },
  LASER:     { icon: '🔫', name: 'LASER CANNON', color: '#ff0055', duration: 10000 },
  FIREBALL:  { icon: '🔥', name: 'FIREBALL', color: '#ff6600', duration: 8000 },
  BARRIER:   { icon: '🛡️', name: 'SAFETY BARRIER', color: '#ffe600', duration: 15000 },
  SLOW:      { icon: '🐌', name: 'SPEED SLOW', color: '#b5179e', duration: 8000 }
};

// 落ちてくるパワーアップアイテム
class PowerUp {
  constructor(x, y, typeKey) {
    this.x = x;
    this.y = y;
    this.width = 24;
    this.height = 24;
    this.typeKey = typeKey;
    this.type = POWERUP_TYPES[typeKey] || POWERUP_TYPES.MULTIBALL;
    this.vy = 2.2;
    this.rotation = 0;
    this.collected = false;
  }

  update() {
    this.y += this.vy;
    this.rotation += 0.04;
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
    ctx.rotate(Math.sin(this.rotation) * 0.2);

    // カプセル背景
    ctx.shadowBlur = 12;
    ctx.shadowColor = this.type.color;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.strokeStyle = this.type.color;
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.arc(0, 0, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // アイコン
    ctx.font = '13px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.type.icon, 0, 1);

    ctx.restore();
  }
}

// レーザー弾丸
class LaserBullet {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 4;
    this.height = 14;
    this.vy = -10;
    this.color = '#ff0055';
    this.destroyed = false;
  }

  update() {
    this.y += this.vy;
    if (this.y + this.height < 0) {
      this.destroyed = true;
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.shadowBlur = 10;
    ctx.shadowColor = this.color;
    ctx.fillRect(this.x - this.width / 2, this.y, this.width, this.height);
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 1;
    ctx.strokeRect(this.x - this.width / 2, this.y, this.width, this.height);
    ctx.restore();
  }
}

// 防御バリア
class SafetyBarrier {
  constructor(canvasWidth, canvasHeight) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.y = canvasHeight - 8;
    this.height = 6;
    this.active = false;
    this.pulse = 0;
  }

  update() {
    this.pulse += 0.05;
  }

  draw(ctx) {
    if (!this.active) return;
    ctx.save();
    ctx.shadowBlur = 14;
    ctx.shadowColor = '#ffe600';
    ctx.fillStyle = `rgba(255, 230, 0, ${0.6 + Math.sin(this.pulse) * 0.3})`;
    ctx.fillRect(0, this.y, this.canvasWidth, this.height);
    ctx.restore();
  }
}

// 動く的（ボーナス・サイバードローン / UFO）
class MovingTarget {
  constructor(canvasWidth, direction = 1) {
    this.canvasWidth = canvasWidth;
    this.width = 46;
    this.height = 20;
    this.direction = direction; // 1: 左→右, -1: 右→左
    this.x = direction === 1 ? -this.width : canvasWidth;
    this.y = 15; // 画面最上部
    this.speed = 2.4 * direction;
    this.score = 2500;
    this.maxLife = 540; // 約9秒
    this.life = this.maxLife;
    this.destroyed = false;
    this.pulse = 0;
  }

  update() {
    this.x += this.speed;
    this.pulse += 0.12;
    this.life--;

    // 画面外への抜け、または時間切れ
    if (this.life <= 0) {
      this.destroyed = true;
    } else if (this.direction === 1 && this.x > this.canvasWidth + 20) {
      this.destroyed = true;
    } else if (this.direction === -1 && this.x + this.width < -20) {
      this.destroyed = true;
    }
  }

  hit(damage = 1) {
    this.destroyed = true;
    return true;
  }

  draw(ctx) {
    if (this.destroyed) return;
    ctx.save();

    const cx = this.x + this.width / 2;
    const cy = this.y + this.height / 2;

    // ドローン本体のネオングロー
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff007f';

    // 機体ベース（流線型サイバーUFO）
    ctx.fillStyle = '#111827';
    ctx.strokeStyle = '#ff007f';
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.ellipse(cx, cy, this.width / 2, this.height / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 中央のエネルギーコア（脈動）
    const coreGlow = 0.5 + Math.sin(this.pulse) * 0.4;
    ctx.fillStyle = `rgba(0, 240, 255, ${coreGlow})`;
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fill();

    // 左右の点滅スラスター
    ctx.fillStyle = '#ffe600';
    ctx.fillRect(this.x + 4, cy - 2, 4, 4);
    ctx.fillRect(this.x + this.width - 8, cy - 2, 4, 4);

    // 頭上の残り時間ゲージ
    const lifeRatio = Math.max(0, this.life / this.maxLife);
    ctx.fillStyle = 'rgba(255, 0, 127, 0.3)';
    ctx.fillRect(this.x, this.y - 6, this.width, 3);
    ctx.fillStyle = '#00ff66';
    ctx.shadowBlur = 4;
    ctx.shadowColor = '#00ff66';
    ctx.fillRect(this.x, this.y - 6, this.width * lifeRatio, 3);

    // TARGET表示ラベル
    ctx.font = 'bold 8px Orbitron, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText('BONUS', cx, this.y - 7);

    ctx.restore();
  }
}

