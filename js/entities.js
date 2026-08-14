/**
 * BALL x PIT - Game Entities
 */

// ボール属性定義
const BALL_TYPES = {
  NORMAL: {
    id: 'NORMAL',
    name: 'アイアンボール',
    icon: '⚪',
    color: '#f8fafc',
    baseDamage: 25,
    speed: 6.5,
    rarity: 'common',
    desc: '標準的な高硬度ボール。バランスの良い打撃を与える。'
  },
  LIGHTNING: {
    id: 'LIGHTNING',
    name: 'ライトニングボール',
    icon: '⚡',
    color: '#00f0ff',
    baseDamage: 20,
    speed: 7.2,
    chainCount: 3,
    rarity: 'rare',
    desc: '衝突時に周囲の敵2〜3体に電撃を連鎖放電する。'
  },
  FIRE: {
    id: 'FIRE',
    name: 'ファイアボール',
    icon: '🔥',
    color: '#ff5500',
    baseDamage: 30,
    speed: 6.0,
    splashRadius: 55,
    rarity: 'rare',
    desc: '衝突時に小爆発を起こし、周囲の敵ブロックに炎上ダメージを与える。'
  },
  ICE: {
    id: 'ICE',
    name: 'フロストボール',
    icon: '❄️',
    color: '#38bdf8',
    baseDamage: 22,
    speed: 6.2,
    slowDuration: 180,
    rarity: 'rare',
    desc: '衝突した敵ブロックを凍結させ、前進を足止めする。'
  },
  POISON: {
    id: 'POISON',
    name: 'ポイズンボール',
    icon: '🧪',
    color: '#00ff66',
    baseDamage: 18,
    speed: 6.0,
    poisonTicks: 6,
    rarity: 'rare',
    desc: '猛毒を付与し、敵に強力な持続ドットダメージを与える。'
  },
  BOMB: {
    id: 'BOMB',
    name: 'メガボムボール',
    icon: '💣',
    color: '#ff0055',
    baseDamage: 50,
    speed: 5.5,
    splashRadius: 90,
    rarity: 'epic',
    desc: '衝突時に巨大な大爆発を起こし、一帯のモンスターを吹き飛ばす。'
  },
  VOID: {
    id: 'VOID',
    name: 'ヴォイドボール',
    icon: '🌀',
    color: '#c084fc',
    baseDamage: 35,
    speed: 6.8,
    rarity: 'legendary',
    desc: '深淵の引力で貫通しながら周囲のブロックを引き裂く。'
  },
  MULTI: {
    id: 'MULTI',
    name: 'スプリットボール',
    icon: '🔮',
    color: '#ffe600',
    baseDamage: 20,
    speed: 6.5,
    rarity: 'rare',
    desc: '衝突時に小さなサブボールを2つ分裂射出する。'
  }
};

// パドル（プレイヤー防衛砲台）
class Paddle {
  constructor(canvasWidth, canvasHeight) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.baseWidth = 120;
    this.width = this.baseWidth;
    this.height = 16;
    this.x = (canvasWidth - this.width) / 2;
    this.y = canvasHeight - 34;
    this.vx = 0;
    this.speed = 9.0;
    this.pulse = 0;
  }

  reset() {
    this.width = this.baseWidth;
    this.x = (this.canvasWidth - this.width) / 2;
    this.vx = 0;
  }

  update(keys, mouseX = null) {
    this.pulse += 0.08;
    let moveDir = 0;
    if (keys['ArrowLeft'] || keys['KeyA'] || keys['a'] || keys['A'] || keys['Left']) moveDir -= 1;
    if (keys['ArrowRight'] || keys['KeyD'] || keys['d'] || keys['D'] || keys['Right']) moveDir += 1;

    if (mouseX !== null && !isNaN(mouseX)) {
      const targetX = mouseX - this.width / 2;
      this.x += (targetX - this.x) * 0.45;
      this.vx = targetX - this.x;
    } else {
      const targetVx = moveDir * this.speed;
      this.vx += (targetVx - this.vx) * 0.45;
      this.x += this.vx;
    }

    if (this.x < 0) {
      this.x = 0;
      this.vx = 0;
    } else if (this.x + this.width > this.canvasWidth) {
      this.x = this.canvasWidth - this.width;
      this.vx = 0;
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.shadowBlur = 12;
    ctx.shadowColor = '#ffd000';

    // パドル本体グラデーション
    const grad = ctx.createLinearGradient(this.x, this.y, this.x, this.y + this.height);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.3, '#ffd000');
    grad.addColorStop(1, '#1e1405');

    ctx.fillStyle = grad;
    this.drawRoundedRect(ctx, this.x, this.y, this.width, this.height, 6);
    ctx.fill();

    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    this.drawRoundedRect(ctx, this.x, this.y, this.width, this.height, 6);
    ctx.stroke();

    // 中央の射出口コア（エネルギーチャージ表示）
    ctx.fillStyle = '#00f0ff';
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(this.x + this.width / 2, this.y + this.height / 2, 4 + Math.sin(this.pulse) * 1.5, 0, Math.PI * 2);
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

// ボールクラス（各属性対応）
class Ball {
  constructor(x, y, typeId = 'NORMAL', isSubBall = false) {
    this.x = x;
    this.y = y;
    this.typeId = typeId;
    this.config = BALL_TYPES[typeId] || BALL_TYPES.NORMAL;
    this.radius = isSubBall ? 4.5 : 6.5;
    this.isSubBall = isSubBall;
    this.vx = 0;
    this.vy = 0;
    this.speed = this.config.speed;
    this.stuck = false;
    this.trail = [];
    this.maxTrailLength = 6;
    this.destroyed = false;
  }

  launch(vx, vy) {
    this.stuck = false;
    const len = Math.hypot(vx, vy) || 1;
    this.vx = (vx / len) * this.speed;
    this.vy = (vy / len) * this.speed;
  }

  update(paddle, canvasWidth, canvasHeight) {
    if (this.stuck) {
      this.x = paddle.x + paddle.width / 2;
      this.y = paddle.y - this.radius - 2;
      this.trail = [];
      return null;
    }

    this.trail.unshift({ x: this.x, y: this.y });
    if (this.trail.length > this.maxTrailLength) {
      this.trail.pop();
    }

    this.x += this.vx;
    this.y += this.vy;

    // 左右壁
    if (this.x - this.radius < 0) {
      this.x = this.radius;
      this.vx = Math.abs(this.vx);
      window.soundManager.ballHit();
    } else if (this.x + this.radius > canvasWidth) {
      this.x = canvasWidth - this.radius;
      this.vx = -Math.abs(this.vx);
      window.soundManager.ballHit();
    }

    // 上部天井
    if (this.y - this.radius < 0) {
      this.y = this.radius;
      this.vy = Math.abs(this.vy);
      window.soundManager.ballHit();
    }

    // パドルとの反射判定
    if (
      this.vy > 0 &&
      this.y + this.radius >= paddle.y &&
      this.y - this.radius <= paddle.y + paddle.height &&
      this.x + this.radius >= paddle.x &&
      this.x - this.radius <= paddle.x + paddle.width
    ) {
      this.y = paddle.y - this.radius;
      const hitPoint = (this.x - (paddle.x + paddle.width / 2)) / (paddle.width / 2);
      const clampedHit = Math.max(-0.85, Math.min(0.85, hitPoint));
      const angle = clampedHit * (60 * Math.PI / 180);

      this.vx = this.speed * Math.sin(angle) + paddle.vx * 0.2;
      this.vy = -this.speed * Math.cos(angle);

      const curSpeed = Math.hypot(this.vx, this.vy);
      this.vx = (this.vx / curSpeed) * this.speed;
      this.vy = (this.vy / curSpeed) * this.speed;

      window.soundManager.ballHit();
      window.particleSystem.createShockwave(this.x, this.y, this.config.color, 25);
      return 'paddle_hit';
    }

    return null;
  }

  draw(ctx) {
    ctx.save();
    const color = this.config.color;

    // トレイル
    for (let i = 0; i < this.trail.length; i++) {
      const pos = this.trail[i];
      const ratio = 1 - (i / this.trail.length);
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, this.radius * ratio, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.globalAlpha = ratio * 0.35;
      ctx.fill();
    }

    // ボール本体
    ctx.globalAlpha = 1.0;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.shadowBlur = 10;
    ctx.shadowColor = color;
    ctx.fill();

    // 属性外輪
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.restore();
  }
}

// モンスターブロック（敵）
class MonsterBrick {
  constructor(x, y, width, height, maxHp = 50, type = 'NORMAL') {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.maxHp = maxHp;
    this.hp = maxHp;
    this.type = type; // 'NORMAL' | 'ELITE' | 'BOSS'
    this.color = type === 'BOSS' ? '#ff0055' : (type === 'ELITE' ? '#c084fc' : '#38bdf8');
    this.expReward = type === 'BOSS' ? 150 : (type === 'ELITE' ? 50 : 15);
    this.goldReward = type === 'BOSS' ? 25 : (type === 'ELITE' ? 8 : 2);
    this.destroyed = false;

    // 状態異常
    this.burnTicks = 0;
    this.poisonTicks = 0;
    this.frozenTicks = 0;
    this.hitFlash = 0;
  }

  takeDamage(amount, isCritical = false) {
    this.hp -= amount;
    this.hitFlash = 4;
    window.particleSystem.addDamageText(
      this.x + this.width / 2,
      this.y + this.height / 2,
      Math.round(amount),
      isCritical,
      isCritical ? '#ff0055' : '#ffffff'
    );

    if (this.hp <= 0) {
      this.hp = 0;
      this.destroyed = true;
      return true; // 撃破
    }
    return false;
  }

  applyStatus(statusType, duration = 120) {
    if (statusType === 'BURN') {
      this.burnTicks = duration;
    } else if (statusType === 'POISON') {
      this.poisonTicks = duration;
    } else if (statusType === 'FREEZE') {
      this.frozenTicks = duration;
    }
  }

  update() {
    if (this.hitFlash > 0) this.hitFlash--;

    // 炎上ドットダメージ
    if (this.burnTicks > 0) {
      this.burnTicks--;
      if (this.burnTicks % 25 === 0) {
        this.takeDamage(8, false);
        window.particleSystem.createExplosionParticles(
          this.x + Math.random() * this.width,
          this.y + Math.random() * this.height,
          '#ff5500',
          3
        );
      }
    }

    // 毒ドットダメージ
    if (this.poisonTicks > 0) {
      this.poisonTicks--;
      if (this.poisonTicks % 20 === 0) {
        this.takeDamage(6, false);
      }
    }

    // 凍結
    if (this.frozenTicks > 0) {
      this.frozenTicks--;
    }
  }

  draw(ctx) {
    if (this.destroyed) return;
    ctx.save();

    let renderColor = this.color;
    if (this.hitFlash > 0) {
      renderColor = '#ffffff';
    } else if (this.frozenTicks > 0) {
      renderColor = '#7dd3fc';
    } else if (this.poisonTicks > 0) {
      renderColor = '#4ade80';
    } else if (this.burnTicks > 0) {
      renderColor = '#fb923c';
    }

    // モンスターブロック本体
    ctx.shadowBlur = 8;
    ctx.shadowColor = renderColor;
    ctx.fillStyle = renderColor;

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
    ctx.stroke();

    // モンスターの目（生き物感の演出）
    const eyeSize = this.type === 'BOSS' ? 4 : 2.5;
    const eyeY = this.y + this.height / 2;
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(this.x + this.width * 0.35, eyeY, eyeSize, 0, Math.PI * 2);
    ctx.arc(this.x + this.width * 0.65, eyeY, eyeSize, 0, Math.PI * 2);
    ctx.fill();

    // HPゲージ（頭上）
    const hpRatio = Math.max(0, this.hp / this.maxHp);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.fillRect(this.x, this.y + this.height - 4, this.width, 3);
    ctx.fillStyle = hpRatio > 0.5 ? '#00ff66' : (hpRatio > 0.2 ? '#ffe600' : '#ff3344');
    ctx.fillRect(this.x, this.y + this.height - 4, this.width * hpRatio, 3);

    ctx.restore();
  }
}

// EXPジェム（プレイヤーに吸い寄せられる）
class ExpGem {
  constructor(x, y, expValue = 15) {
    this.x = x;
    this.y = y;
    this.expValue = expValue;
    this.radius = 4;
    this.color = expValue >= 50 ? '#c084fc' : '#00f0ff';
    this.vx = (Math.random() - 0.5) * 4;
    this.vy = -Math.random() * 3 - 1;
    this.magnet = false;
    this.collected = false;
  }

  update(paddle) {
    const targetX = paddle.x + paddle.width / 2;
    const targetY = paddle.y + paddle.height / 2;
    const dx = targetX - this.x;
    const dy = targetY - this.y;
    const dist = Math.hypot(dx, dy);

    // 磁石のようにパドルへ加速吸引
    if (dist < 260 || this.magnet) {
      this.magnet = true;
      const speed = Math.min(12, 200 / (dist + 10) + 4);
      this.vx += (dx / dist) * speed * 0.15;
      this.vy += (dy / dist) * speed * 0.15;
    } else {
      this.vy += 0.06; // 緩やかな重力
    }

    this.x += this.vx;
    this.y += this.vy;

    // パドルに到達
    if (dist < paddle.width / 2 + 10 && this.y >= paddle.y - 10 && this.y <= paddle.y + paddle.height + 10) {
      this.collected = true;
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 8;
    ctx.shadowColor = this.color;

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}
