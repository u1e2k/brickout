/**
 * ORB x PIT - Game Entities
 */

// ボール属性定義
const BALL_TYPES = {
  NORMAL: {
    id: 'NORMAL',
    name: 'アイアンボール',
    icon: '⚪',
    color: '#f8fafc',
    baseDamage: 28,
    speed: 6.5,
    rarity: 'common',
    desc: '高硬度ボール。1回だけ画面最下部の枠で跳ね返る鉄壁バウンス能力を持つ！'
  },
  LIGHTNING: {
    id: 'LIGHTNING',
    name: 'ライトニングボール',
    icon: '⚡',
    color: '#00f0ff',
    baseDamage: 22,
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
    baseDamage: 32,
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
    baseDamage: 24,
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
    baseDamage: 20,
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
    baseDamage: 55,
    speed: 5.5,
    splashRadius: 95,
    rarity: 'epic',
    desc: '衝突時に巨大な大爆発を起こし、一帯のモンスターを吹き飛ばす。'
  },
  VOID: {
    id: 'VOID',
    name: 'ヴォイドボール',
    icon: '🌀',
    color: '#c084fc',
    baseDamage: 38,
    speed: 6.8,
    rarity: 'legendary',
    desc: '深淵の引力で貫通しながら周囲のブロックを引き裂く。'
  },
  MULTI: {
    id: 'MULTI',
    name: 'スプリットボール',
    icon: '🔮',
    color: '#ffe600',
    baseDamage: 22,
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

    // 中央コア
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

// ボールクラス（各属性・レベル対応）
class Ball {
  constructor(x, y, typeId = 'NORMAL', isSubBall = false, level = 1) {
    this.x = x;
    this.y = y;
    this.typeId = typeId;
    this.level = level;
    this.config = BALL_TYPES[typeId] || BALL_TYPES.NORMAL;
    this.radius = isSubBall ? 4.5 : 6.5;
    this.isSubBall = isSubBall;
    this.vx = 0;
    this.vy = 0;
    this.speed = this.config.speed + (level - 1) * 0.4;
    this.stuck = false;
    this.trail = [];
    this.maxTrailLength = 6;
    this.destroyed = false;

    // アイアンボール（NORMAL）専用：レベルごとの最下部反射能力
    if (typeId === 'NORMAL' && !isSubBall) {
      if (level === 1) this.bottomBounces = 1;
      else if (level === 2) this.bottomBounces = 2;
      else this.bottomBounces = 999; // Lv3: 実質無限バウンス
    } else {
      this.bottomBounces = 0;
    }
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

    // アイアンボール専用：最下部反射（バウンス）
    if (this.bottomBounces > 0 && this.y + this.radius >= canvasHeight - 2 && this.vy > 0) {
      this.y = canvasHeight - this.radius - 3;
      this.vy = -Math.abs(this.vy);
      if (this.level < 3) this.bottomBounces--;
      window.soundManager.ballHit();
      window.particleSystem.createShockwave(this.x, canvasHeight - 5, '#ffffff', 45);
      window.particleSystem.addFloatingText(this.x, canvasHeight - 25, '⚪ IRON BOUNCE!', '#ffffff', 13);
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

    // アイアンボールがバウンス保持中の場合、外側に白いシールドリングを表示
    if (this.bottomBounces > 0) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius + 3, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }
}

// モンスターブロック（敵）
class MonsterBrick {
  constructor(x, targetY, width, height, maxHp = 50, type = 'NORMAL', species = 'SLIME', sizeCategory = 'NORMAL') {
    this.x = x;
    this.targetY = targetY;
    // 画面外の上部（-60px〜-30px）からゆっくり進入してスポーン
    this.y = -60 - Math.random() * 40;
    this.width = width;
    this.height = height;
    this.sizeCategory = sizeCategory; // 'MINI' | 'NORMAL' | 'LARGE' | 'GIANT'
    this.type = type; // 'NORMAL' | 'ELITE' | 'BOSS'
    this.species = species; // 'SLIME' | 'BAT' | 'GOLEM' | 'EYE' | 'SKULL' | 'DRAGON'
    
    let sizeMultiplier = 1.0;
    if (sizeCategory === 'MINI') sizeMultiplier = 0.65;
    else if (sizeCategory === 'LARGE') sizeMultiplier = 1.6;
    else if (sizeCategory === 'GIANT') sizeMultiplier = 3.2;

    this.maxHp = Math.round(maxHp * sizeMultiplier);
    this.hp = this.maxHp;

    if (type === 'BOSS') {
      this.color = '#ff0055';
    } else if (type === 'ELITE') {
      this.color = '#c084fc';
    } else {
      if (species === 'SLIME') this.color = '#00ff88';
      else if (species === 'BAT') this.color = '#a855f7';
      else if (species === 'GOLEM') this.color = '#38bdf8';
      else if (species === 'EYE') this.color = '#f59e0b';
      else this.color = '#00f0ff';
    }

    const baseExp = type === 'BOSS' ? 200 : (type === 'ELITE' ? 60 : (sizeCategory === 'MINI' ? 10 : (sizeCategory === 'LARGE' ? 25 : 15)));
    const baseGold = type === 'BOSS' ? 30 : (type === 'ELITE' ? 10 : (sizeCategory === 'LARGE' ? 4 : 2));
    this.expReward = baseExp;
    this.goldReward = baseGold;
    this.destroyed = false;

    // 滑らかな下降速度（px/frame）
    const speedByScale = sizeCategory === 'MINI' ? 0.09 : (sizeCategory === 'LARGE' ? 0.065 : (sizeCategory === 'GIANT' ? 0.045 : 0.075));
    this.descendSpeed = speedByScale;

    // スポーン時の初期降下速度（目標位置に到達するまではやや速めにスムーズ進入）
    this.isSpawning = true;

    this.animTime = Math.random() * 100;
    this.floatOffset = Math.random() * Math.PI * 2;

    this.burnTicks = 0;
    this.poisonTicks = 0;
    this.frozenTicks = 0;
    this.hitFlash = 0;

    // 飛び道具攻撃タイマー
    if (this.type === 'BOSS') {
      this.shootInterval = 85; // ボスは約1.4秒ごとに弾幕
      this.shootTimer = 60;
    } else if (this.type === 'ELITE' || this.species === 'SKULL') {
      this.shootInterval = 160 + Math.random() * 80; // エリートは約3秒ごと
      this.shootTimer = this.shootInterval;
    } else if (this.species === 'EYE' || this.species === 'BAT') {
      this.shootInterval = 220 + Math.random() * 120; // ビホルダー/バットは約4〜5秒ごと
      this.shootTimer = this.shootInterval;
    } else {
      this.shootInterval = 0; // スライム・ゴーレムは射撃なし（体当たり）
      this.shootTimer = 0;
    }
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
      return true;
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

  update(chronoSlowFactor = 1.0, paddle = null, projectiles = []) {
    if (this.hitFlash > 0) this.hitFlash--;

    this.animTime += 0.08;
    this.floatOffset += 0.04;

    // スポーン時は画面上部外から目標位置へスムーズに降りて進入
    if (this.isSpawning) {
      this.y += (this.targetY - this.y) * 0.06 + 0.6;
      if (this.y >= this.targetY) {
        this.y = this.targetY;
        this.isSpawning = false;
      }
    } else {
      // 通常時のゆっくりした進軍降下
      let currentSpeed = this.descendSpeed * chronoSlowFactor;
      if (this.frozenTicks > 0) {
        currentSpeed *= 0.2;
        this.frozenTicks--;
      }
      this.y += currentSpeed;
    }

    // 飛び道具攻撃の実行
    if (!this.isSpawning && this.shootInterval > 0 && paddle && this.frozenTicks <= 0) {
      this.shootTimer--;
      if (this.shootTimer <= 0) {
        this.shootTimer = this.shootInterval;
        this.fireProjectiles(paddle, projectiles);
      }
    }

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
  }

  // 飛び道具発射処理
  fireProjectiles(paddle, projectiles) {
    const cx = this.x + this.width / 2;
    const cy = this.y + this.height;
    const targetX = paddle.x + paddle.width / 2;
    const targetY = paddle.y;
    const angle = Math.atan2(targetY - cy, targetX - cx);

    if (this.type === 'BOSS') {
      window.soundManager.bossShoot();
      const pattern = Math.floor(Math.random() * 3);
      if (pattern === 0) {
        // ① 5-WAY ドラゴンフレイム弾幕
        for (let i = -2; i <= 2; i++) {
          const a = angle + i * 0.22;
          projectiles.push(new EnemyProjectile(cx, cy, Math.cos(a) * 3.2, Math.sin(a) * 3.2, 12, '#ff3300', 7));
        }
      } else if (pattern === 1) {
        // ② 超巨大火球メテオ
        projectiles.push(new EnemyProjectile(cx, cy, Math.cos(angle) * 2.5, Math.sin(angle) * 2.5, 25, '#ff0055', 12, true));
      } else {
        // ③ 8方向リング放電
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          projectiles.push(new EnemyProjectile(cx, cy, Math.cos(a) * 2.8, Math.sin(a) * 2.8, 10, '#00f0ff', 6));
        }
      }
    } else if (this.type === 'ELITE' || this.species === 'SKULL') {
      window.soundManager.enemyShoot();
      // 2連射ダークショット
      for (let i = -0.15; i <= 0.15; i += 0.3) {
        const a = angle + i;
        projectiles.push(new EnemyProjectile(cx, cy, Math.cos(a) * 3.0, Math.sin(a) * 3.0, 10, '#c084fc', 5));
      }
    } else if (this.species === 'EYE') {
      window.soundManager.enemyShoot();
      // 単眼エナジー弾
      projectiles.push(new EnemyProjectile(cx, cy, Math.cos(angle) * 2.8, Math.sin(angle) * 2.8, 8, '#f59e0b', 5));
    } else if (this.species === 'BAT') {
      window.soundManager.enemyShoot();
      // 音波弾
      projectiles.push(new EnemyProjectile(cx, cy, Math.cos(angle) * 3.2, Math.sin(angle) * 3.2, 7, '#a855f7', 4.5));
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

    const drawY = this.y + Math.sin(this.floatOffset) * 1.5;
    const cx = this.x + this.width / 2;
    const cy = drawY + this.height / 2;

    ctx.shadowBlur = 8;
    ctx.shadowColor = renderColor;
    ctx.fillStyle = renderColor;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.2;

    if (this.type === 'BOSS') {
      // 👑 ドラゴン/ボス形状
      this.drawBossDragon(ctx, cx, drawY, renderColor);
    } else if (this.type === 'ELITE' || this.species === 'SKULL') {
      // 💀 エリート・スカル/デーモン形状
      this.drawSkullDemon(ctx, cx, drawY, renderColor);
    } else if (this.species === 'BAT') {
      // 🦇 コウモリ・ウィング形状
      this.drawBatFlyer(ctx, cx, drawY, renderColor);
    } else if (this.species === 'GOLEM') {
      // 💎 クリスタル・ゴーレム形状
      this.drawCrystalGolem(ctx, cx, drawY, renderColor);
    } else if (this.species === 'EYE') {
      // 👁️ ビホルダー・単眼形状
      this.drawBeholderEye(ctx, cx, drawY, renderColor);
    } else {
      // 👾 スライム・ジェリー形状
      this.drawSlimeJelly(ctx, cx, drawY, renderColor);
    }

    // HPゲージ（頭上）
    const hpRatio = Math.max(0, this.hp / this.maxHp);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(this.x, drawY + this.height - 3, this.width, 3);
    ctx.fillStyle = hpRatio > 0.5 ? '#00ff66' : (hpRatio > 0.2 ? '#ffe600' : '#ff3344');
    ctx.fillRect(this.x, drawY + this.height - 3, this.width * hpRatio, 3);

    ctx.restore();
  }

  // 1. スライム・ジェリー型
  drawSlimeJelly(ctx, cx, drawY, color) {
    const squish = Math.sin(this.animTime * 2) * 1.5;
    ctx.beginPath();
    ctx.moveTo(this.x + 4, drawY + this.height);
    ctx.quadraticCurveTo(this.x, drawY + 4 + squish, cx, drawY - squish);
    ctx.quadraticCurveTo(this.x + this.width, drawY + 4 + squish, this.x + this.width - 4, drawY + this.height);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 大きなつぶらな瞳
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(cx - 7, drawY + this.height * 0.45, 3, 0, Math.PI * 2);
    ctx.arc(cx + 7, drawY + this.height * 0.45, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(cx - 8, drawY + this.height * 0.4, 1.2, 0, Math.PI * 2);
    ctx.arc(cx + 6, drawY + this.height * 0.4, 1.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. コウモリ・ウィング型
  drawBatFlyer(ctx, cx, drawY, color) {
    const wingFlap = Math.sin(this.animTime * 4) * 4;
    // 翼（左右）
    ctx.beginPath();
    ctx.moveTo(this.x, drawY + 8 + wingFlap);
    ctx.lineTo(this.x + 8, drawY + 2);
    ctx.lineTo(cx, drawY + 6);
    ctx.lineTo(this.x + this.width - 8, drawY + 2);
    ctx.lineTo(this.x + this.width, drawY + 8 + wingFlap);
    ctx.lineTo(cx, drawY + this.height - 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 尖った耳
    ctx.beginPath();
    ctx.moveTo(cx - 8, drawY + 4);
    ctx.lineTo(cx - 12, drawY - 3);
    ctx.lineTo(cx - 4, drawY + 2);
    ctx.moveTo(cx + 8, drawY + 4);
    ctx.lineTo(cx + 12, drawY - 3);
    ctx.lineTo(cx + 4, drawY + 2);
    ctx.fill();
    ctx.stroke();

    // 光る赤い目
    ctx.fillStyle = '#ff0033';
    ctx.beginPath();
    ctx.arc(cx - 5, drawY + this.height * 0.5, 2.2, 0, Math.PI * 2);
    ctx.arc(cx + 5, drawY + this.height * 0.5, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. クリスタル・ゴーレム型
  drawCrystalGolem(ctx, cx, drawY, color) {
    ctx.beginPath();
    ctx.moveTo(this.x + 8, drawY);
    ctx.lineTo(this.x + this.width - 8, drawY);
    ctx.lineTo(this.x + this.width, drawY + this.height * 0.6);
    ctx.lineTo(cx, drawY + this.height);
    ctx.lineTo(this.x, drawY + this.height * 0.6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 中央のクリスタルライン
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.beginPath();
    ctx.moveTo(cx, drawY + 2);
    ctx.lineTo(cx, drawY + this.height - 4);
    ctx.stroke();

    // 四角いコアアイ
    ctx.fillStyle = '#fff';
    ctx.fillRect(cx - 6, drawY + this.height * 0.35, 4, 4);
    ctx.fillRect(cx + 2, drawY + this.height * 0.35, 4, 4);
  }

  // 4. ビホルダー・単眼型
  drawBeholderEye(ctx, cx, drawY, color) {
    const r = Math.min(this.width, this.height) / 2 - 2;
    // トゲ触手
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 3) {
      const tx = cx + Math.cos(a + this.animTime) * (r + 4);
      const ty = (drawY + this.height / 2) + Math.sin(a + this.animTime) * (r + 4);
      ctx.beginPath();
      ctx.arc(tx, ty, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // 本体球体
    ctx.beginPath();
    ctx.arc(cx, drawY + this.height / 2, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 巨大な単眼
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx, drawY + this.height / 2, r * 0.65, 0, Math.PI * 2);
    ctx.fill();

    // ギョロギョロ動く瞳
    const lookOffset = Math.sin(this.animTime * 1.5) * 2;
    ctx.fillStyle = '#990000';
    ctx.beginPath();
    ctx.arc(cx + lookOffset, drawY + this.height / 2, r * 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(cx + lookOffset, drawY + this.height / 2, r * 0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // 5. エリート・スカル型
  drawSkullDemon(ctx, cx, drawY, color) {
    // 悪魔の角（ホーン）
    ctx.beginPath();
    ctx.moveTo(this.x + 4, drawY + 6);
    ctx.quadraticCurveTo(this.x - 4, drawY - 6, this.x + 8, drawY - 4);
    ctx.moveTo(this.x + this.width - 4, drawY + 6);
    ctx.quadraticCurveTo(this.x + this.width + 4, drawY - 6, this.x + this.width - 8, drawY - 4);
    ctx.fill();
    ctx.stroke();

    // ドクロ頭部
    ctx.beginPath();
    ctx.roundRect(this.x + 2, drawY, this.width - 4, this.height, 6);
    ctx.fill();
    ctx.stroke();

    // 邪悪な目
    ctx.fillStyle = '#ff0055';
    ctx.beginPath();
    ctx.moveTo(cx - 9, drawY + 6);
    ctx.lineTo(cx - 3, drawY + 9);
    ctx.lineTo(cx - 7, drawY + 13);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx + 9, drawY + 6);
    ctx.lineTo(cx + 3, drawY + 9);
    ctx.lineTo(cx + 7, drawY + 13);
    ctx.closePath();
    ctx.fill();
  }

  // 6. ボス・ドラゴン型
  drawBossDragon(ctx, cx, drawY, color) {
    // 巨大な王冠 / 龍の角
    ctx.fillStyle = '#ffd000';
    ctx.beginPath();
    ctx.moveTo(this.x + 2, drawY + 4);
    ctx.lineTo(this.x - 6, drawY - 8);
    ctx.lineTo(cx - 10, drawY - 2);
    ctx.lineTo(cx, drawY - 10);
    ctx.lineTo(cx + 10, drawY - 2);
    ctx.lineTo(this.x + this.width + 6, drawY - 8);
    ctx.lineTo(this.x + this.width - 2, drawY + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 装甲本体
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(this.x, drawY, this.width, this.height, 5);
    ctx.fill();
    ctx.stroke();

    // 脈動するドラゴンの目
    ctx.fillStyle = '#ffe600';
    ctx.beginPath();
    ctx.ellipse(cx - 12, drawY + this.height * 0.5, 4, 3, -0.2, 0, Math.PI * 2);
    ctx.ellipse(cx + 12, drawY + this.height * 0.5, 4, 3, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff0000';
    ctx.fillRect(cx - 13, drawY + this.height * 0.4, 2, 5);
    ctx.fillRect(cx + 11, drawY + this.height * 0.4, 2, 5);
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

  update(paddle, magnetMultiplier = 1.0) {
    const targetX = paddle.x + paddle.width / 2;
    const targetY = paddle.y + paddle.height / 2;
    const dx = targetX - this.x;
    const dy = targetY - this.y;
    const dist = Math.hypot(dx, dy);

    const attractRange = 260 * magnetMultiplier;

    if (dist < attractRange || this.magnet) {
      this.magnet = true;
      const speed = Math.min(14, (200 * magnetMultiplier) / (dist + 10) + 4);
      this.vx += (dx / dist) * speed * 0.18;
      this.vy += (dy / dist) * speed * 0.18;
    } else {
      this.vy += 0.06;
    }

    this.x += this.vx;
    this.y += this.vy;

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

// 敵の飛び道具（敵弾・ボス弾幕・メテオ）
class EnemyProjectile {
  constructor(x, y, vx, vy, damage = 10, color = '#ff3344', radius = 6, isMeteor = false) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.damage = damage;
    this.color = color;
    this.radius = radius;
    this.isMeteor = isMeteor;
    this.trail = [];
    this.destroyed = false;
  }

  update(paddle, canvasWidth, canvasHeight) {
    this.trail.unshift({ x: this.x, y: this.y });
    if (this.trail.length > 5) this.trail.pop();

    this.x += this.vx;
    this.y += this.vy;

    // パドルへの直撃判定
    if (
      this.y + this.radius >= paddle.y &&
      this.y - this.radius <= paddle.y + paddle.height &&
      this.x + this.radius >= paddle.x &&
      this.x - this.radius <= paddle.x + paddle.width
    ) {
      this.destroyed = true;
      return 'hit_paddle';
    }

    // 画面外
    if (
      this.x < -20 || this.x > canvasWidth + 20 ||
      this.y < -30 || this.y > canvasHeight + 30
    ) {
      this.destroyed = true;
    }

    return null;
  }

  draw(ctx) {
    if (this.destroyed) return;
    ctx.save();

    // トレイル
    for (let i = 0; i < this.trail.length; i++) {
      const pos = this.trail[i];
      const ratio = 1 - (i / this.trail.length);
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, this.radius * ratio * 0.8, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = ratio * 0.4;
      ctx.fill();
    }

    // 弾丸コア
    ctx.globalAlpha = 1.0;
    ctx.shadowBlur = 10;
    ctx.shadowColor = this.color;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = this.color;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.restore();
  }
}

