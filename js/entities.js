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

// パドル（プレイヤー防衛戦闘砲台）
class Paddle {
  constructor(canvasWidth, canvasHeight) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.baseWidth = 120;
    this.width = this.baseWidth;
    this.height = 16;
    this.x = (canvasWidth - this.width) / 2;
    this.defaultY = canvasHeight - 34;
    this.minY = 260;
    this.maxY = canvasHeight - 24;
    this.y = this.defaultY;
    this.vx = 0;
    this.vy = 0;
    this.speed = 9.0;
    this.speedY = 7.5;
    this.pulse = 0;
    this.thrusters = [];
  }

  reset() {
    this.width = this.baseWidth;
    this.x = (this.canvasWidth - this.width) / 2;
    this.y = this.defaultY;
    this.vx = 0;
    this.vy = 0;
    this.thrusters = [];
  }

  update(keys, mouseX = null, mouseY = null) {
    this.pulse += 0.08;

    // キーボード入力方向
    let moveDirX = 0;
    let moveDirY = 0;

    if (keys['ArrowLeft'] || keys['KeyA'] || keys['a'] || keys['A'] || keys['Left']) moveDirX -= 1;
    if (keys['ArrowRight'] || keys['KeyD'] || keys['d'] || keys['D'] || keys['Right']) moveDirX += 1;
    if (keys['ArrowUp'] || keys['KeyW'] || keys['w'] || keys['W'] || keys['Up']) moveDirY -= 1;
    if (keys['ArrowDown'] || keys['KeyS'] || keys['s'] || keys['S'] || keys['Down']) moveDirY += 1;

    // キーボード入力があればマウス追従よりもキーボード移動を優先
    if (moveDirX !== 0) {
      const targetVx = moveDirX * this.speed;
      this.vx += (targetVx - this.vx) * 0.45;
      this.x += this.vx;
    } else if (mouseX !== null && !isNaN(mouseX)) {
      const targetX = mouseX - this.width / 2;
      this.x += (targetX - this.x) * 0.45;
      this.vx = targetX - this.x;
    } else {
      this.vx *= 0.8;
      this.x += this.vx;
    }

    if (moveDirY !== 0) {
      const targetVy = moveDirY * this.speedY;
      this.vy += (targetVy - this.vy) * 0.45;
      this.y += this.vy;
    } else if (mouseY !== null && !isNaN(mouseY)) {
      const targetY = Math.max(this.minY, Math.min(this.maxY, mouseY - this.height / 2));
      this.y += (targetY - this.y) * 0.45;
      this.vy = targetY - this.y;
    } else {
      this.vy *= 0.8;
      this.y += this.vy;
    }

    // 画面内クランプ
    if (this.x < 0) {
      this.x = 0;
      this.vx = 0;
    } else if (this.x + this.width > this.canvasWidth) {
      this.x = this.canvasWidth - this.width;
      this.vx = 0;
    }

    if (this.y < this.minY) {
      this.y = this.minY;
      this.vy = 0;
    } else if (this.y > this.maxY) {
      this.y = this.maxY;
      this.vy = 0;
    }

    // スラスター噴射パーティクル
    if (Math.random() < 0.7) {
      this.thrusters.push({
        x: this.x + 12 + Math.random() * (this.width - 24),
        y: this.y + this.height + 2,
        vx: (Math.random() - 0.5) * 1.5,
        vy: 2.5 + Math.random() * 3 + (this.vy < 0 ? 2 : 0),
        size: 3.5 + Math.random() * 2.5,
        alpha: 0.9,
        color: Math.random() < 0.6 ? '#00f0ff' : '#ffd000'
      });
    }

    // スラスター更新
    for (let i = this.thrusters.length - 1; i >= 0; i--) {
      const p = this.thrusters[i];
      p.x += p.vx;
      p.y += p.vy;
      p.size *= 0.92;
      p.alpha -= 0.05;
      if (p.alpha <= 0 || p.size < 0.5) {
        this.thrusters.splice(i, 1);
      }
    }
  }

  draw(ctx) {
    ctx.save();

    // スラスター噴射炎
    this.thrusters.forEach(p => {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.shadowBlur = 6;
      ctx.shadowColor = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalAlpha = 1.0;
    ctx.shadowBlur = 14;
    ctx.shadowColor = '#ffd000';

    // 船体グラデーション
    const grad = ctx.createLinearGradient(this.x, this.y, this.x, this.y + this.height);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.25, '#ffd000');
    grad.addColorStop(0.7, '#d97706');
    grad.addColorStop(1, '#1e1405');

    ctx.fillStyle = grad;
    this.drawRoundedRect(ctx, this.x, this.y, this.width, this.height, 6);
    ctx.fill();

    // 外枠
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    this.drawRoundedRect(ctx, this.x, this.y, this.width, this.height, 6);
    ctx.stroke();

    // 左右ウィングスタビライザー
    ctx.fillStyle = '#00f0ff';
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 6;
    ctx.fillRect(this.x + 3, this.y + 3, 6, this.height - 6);
    ctx.fillRect(this.x + this.width - 9, this.y + 3, 6, this.height - 6);

    // 中央動力コア
    ctx.fillStyle = '#00f0ff';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(this.x + this.width / 2, this.y + this.height / 2, 4.5 + Math.sin(this.pulse) * 1.5, 0, Math.PI * 2);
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

    // アイアンボール（NORMAL）専用：最大Lv.10対応の最下部反射能力
    if (typeId === 'NORMAL' && !isSubBall) {
      if (level < 4) this.bottomBounces = 1;
      else if (level < 7) this.bottomBounces = 2;
      else if (level < 10) this.bottomBounces = 3;
      else this.bottomBounces = 999; // Lv10 MAX: 無限バウンス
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

    // パドルとの反射判定（自機が上下どこにいても正確に跳ね返す）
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

      this.vx = this.speed * Math.sin(angle) + paddle.vx * 0.25;
      this.vy = -this.speed * Math.cos(angle) + Math.min(0, paddle.vy * 0.25);

      const curSpeed = Math.hypot(this.vx, this.vy) || 1;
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
  constructor(x, targetY, width, height, maxHp = 50, type = 'NORMAL', species = 'SLIME', sizeCategory = 'NORMAL', wave = 1) {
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

    this.wave = wave;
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

    // EXPドロップ量を大幅マイルド化（じっくり成長するゲームテンポ）
    const baseExp = type === 'BOSS' ? 50 : (type === 'ELITE' ? 18 : (sizeCategory === 'MINI' ? 3 : (sizeCategory === 'LARGE' ? 9 : 5)));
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

    // 飛び道具攻撃タイマー（序盤は極めて穏やか、WAVE進行に伴って過激化）
    const waveSpeedFactor = Math.max(0.55, 1.0 - (wave - 1) * 0.07);
    if (this.type === 'BOSS') {
      this.shootInterval = Math.round((wave <= 2 ? 150 : 100) * waveSpeedFactor);
      this.shootTimer = 90;
    } else if (this.type === 'ELITE' || this.species === 'SKULL') {
      this.shootInterval = Math.round((wave <= 2 ? 320 : 220) * waveSpeedFactor + Math.random() * 60);
      this.shootTimer = this.shootInterval;
    } else if (this.species === 'EYE' || this.species === 'BAT') {
      this.shootInterval = Math.round((wave <= 2 ? 400 : 280) * waveSpeedFactor + Math.random() * 80);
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
    if (this.burnTicks > 0 && !this.destroyed) {
      this.burnTicks--;
      if (this.burnTicks % 25 === 0) {
        if (this.takeDamage(8, false)) {
          this.pendingKilled = true;
        }
        window.particleSystem.createExplosionParticles(
          this.x + Math.random() * this.width,
          this.y + Math.random() * this.height,
          '#ff5500',
          3
        );
      }
    }

    // 毒ドットダメージ
    if (this.poisonTicks > 0 && !this.destroyed) {
      this.poisonTicks--;
      if (this.poisonTicks % 20 === 0) {
        if (this.takeDamage(6, false)) {
          this.pendingKilled = true;
        }
      }
    }
  }

  // 飛び道具発射処理（WAVE連動の相殺不能弾スケーリング）
  fireProjectiles(paddle, projectiles) {
    const cx = this.x + this.width / 2;
    const cy = this.y + this.height;
    const targetX = paddle.x + paddle.width / 2;
    const targetY = paddle.y;
    const angle = Math.atan2(targetY - cy, targetX - cx);

    // 序盤（WAVE 1〜2）は相殺不能弾ゼロ、WAVE 3以降から徐々に解禁
    const unstoppableChance = (this.wave || 1) <= 2 ? 0 : Math.min(0.45, ((this.wave || 1) - 2) * 0.09);

    if (this.type === 'BOSS') {
      window.soundManager.bossShoot();
      this.fireBossProjectiles(cx, cy, angle, targetX, targetY, projectiles);
    } else if (this.type === 'ELITE' || this.species === 'SKULL') {
      window.soundManager.enemyShoot();
      const isUnstoppable = Math.random() < unstoppableChance;
      if (isUnstoppable) {
        projectiles.push(new EnemyProjectile(cx, cy, Math.cos(angle) * 3.2, Math.sin(angle) * 3.2, 16, '#c084fc', 8, false, true));
      } else {
        for (let i = -0.15; i <= 0.15; i += 0.3) {
          const a = angle + i;
          projectiles.push(new EnemyProjectile(cx, cy, Math.cos(a) * 3.0, Math.sin(a) * 3.0, 10, '#a855f7', 5.5));
        }
      }
    } else if (this.species === 'EYE') {
      window.soundManager.enemyShoot();
      const isUnstoppable = Math.random() < unstoppableChance * 0.7;
      projectiles.push(new EnemyProjectile(cx, cy, Math.cos(angle) * (isUnstoppable ? 3.6 : 2.8), Math.sin(angle) * (isUnstoppable ? 3.6 : 2.8), isUnstoppable ? 14 : 8, isUnstoppable ? '#ff0055' : '#f59e0b', isUnstoppable ? 7 : 5, false, isUnstoppable));
    } else if (this.species === 'BAT') {
      window.soundManager.enemyShoot();
      // 音波弾
      projectiles.push(new EnemyProjectile(cx, cy, Math.cos(angle) * 3.2, Math.sin(angle) * 3.2, 7, '#a855f7', 4.5));
    }
  }

  // ボス固有の多様な弾幕攻撃パターン
  fireBossProjectiles(cx, cy, angle, targetX, targetY, projectiles) {
    const pattern = Math.floor(Math.random() * 3);

    if (this.species === 'KRAKEN') {
      // 🐙 クラーケン：スパイラル触手弾幕 & 深淵タイダル
      if (pattern === 0) {
        for (let i = 0; i < 7; i++) {
          const a = angle + (i - 3) * 0.18 + Math.sin(this.animTime) * 0.2;
          projectiles.push(new EnemyProjectile(cx, cy, Math.cos(a) * 3.0, Math.sin(a) * 3.0, 11, '#38bdf8', 6));
        }
      } else if (pattern === 1) {
        // 【相殺不能】深淵タイダルウェーブ
        window.particleSystem.addFloatingText(cx, cy - 20, '⚠️ ABYSS TIDAL WAVE!', '#00f0ff', 14);
        for (let i = -1; i <= 1; i++) {
          const a = angle + i * 0.25;
          projectiles.push(new EnemyProjectile(cx, cy, Math.cos(a) * 3.6, Math.sin(a) * 3.6, 20, '#00f0ff', 10, false, true));
        }
      } else {
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2 + this.animTime;
          projectiles.push(new EnemyProjectile(cx, cy, Math.cos(a) * 2.8, Math.sin(a) * 2.8, 10, '#c084fc', 5.5));
        }
      }
    } else if (this.species === 'SKULL_KING') {
      // 💀 死霊王：怨念ソウル & 相殺不能デスレーザー
      if (pattern === 0) {
        for (let i = -2; i <= 2; i++) {
          const a = angle + i * 0.2;
          projectiles.push(new EnemyProjectile(cx, cy, Math.cos(a) * 3.4, Math.sin(a) * 3.4, 13, '#a855f7', 6.5));
        }
      } else if (pattern === 1) {
        // 【相殺不能】死霊王のデスビーム
        window.particleSystem.addFloatingText(cx, cy - 20, '⚠️ DEATH RAY BLAST!', '#ff0055', 14);
        for (let i = -1; i <= 1; i++) {
          const a = angle + i * 0.12;
          projectiles.push(new EnemyProjectile(cx, cy, Math.cos(a) * 4.4, Math.sin(a) * 4.4, 22, '#ff0055', 9, false, true));
        }
      } else {
        for (let i = 0; i < 6; i++) {
          const a = angle + (Math.random() - 0.5) * 0.8;
          projectiles.push(new EnemyProjectile(cx, cy, Math.cos(a) * (2.5 + Math.random()), Math.sin(a) * (2.5 + Math.random()), 12, '#e879f9', 6));
        }
      }
    } else if (this.species === 'ELDER_EYE') {
      // 👁️ エルダーアイ：全方位アイレーザー & 相殺不能ヴォイドゲイズ
      if (pattern === 0) {
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * Math.PI * 2;
          projectiles.push(new EnemyProjectile(cx, cy, Math.cos(a) * 2.9, Math.sin(a) * 2.9, 10, '#f59e0b', 5.5));
        }
      } else if (pattern === 1) {
        // 【相殺不能】虚無神の凝視ビーム
        window.particleSystem.addFloatingText(cx, cy - 20, '⚠️ VOID GAZE BEAM!', '#9d00ff', 14);
        projectiles.push(new EnemyProjectile(cx, cy, Math.cos(angle) * 3.5, Math.sin(angle) * 3.5, 28, '#9d00ff', 13, true, true));
      } else {
        for (let i = -2; i <= 2; i++) {
          const a = angle + i * 0.16;
          projectiles.push(new EnemyProjectile(cx, cy, Math.cos(a) * 3.8, Math.sin(a) * 3.8, 14, '#ff3344', 6));
        }
      }
    } else if (this.species === 'TITAN') {
      // 🤖 古代機神：拡散ロケット & 相殺不能重力キャノン
      if (pattern === 0) {
        for (let i = -3; i <= 3; i++) {
          const a = angle + i * 0.14;
          projectiles.push(new EnemyProjectile(cx, cy, Math.cos(a) * 3.3, Math.sin(a) * 3.3, 14, '#00ff66', 7));
        }
      } else if (pattern === 1) {
        // 【相殺不能】超重力コロッサルブラスト
        window.particleSystem.addFloatingText(cx, cy - 20, '⚠️ GRAVITY IMPACT!', '#ffd000', 14);
        projectiles.push(new EnemyProjectile(cx, cy, Math.cos(angle) * 2.7, Math.sin(angle) * 2.7, 32, '#ffd000', 15, true, true));
      } else {
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2 + 0.3;
          projectiles.push(new EnemyProjectile(cx, cy, Math.cos(a) * 3.0, Math.sin(a) * 3.0, 11, '#38bdf8', 6.5));
        }
      }
    } else {
      // 🐲 ドラゴンロード（デフォルト）
      if (pattern === 0) {
        for (let i = -2; i <= 2; i++) {
          const a = angle + i * 0.22;
          projectiles.push(new EnemyProjectile(cx, cy, Math.cos(a) * 3.2, Math.sin(a) * 3.2, 12, '#ff3300', 7));
        }
      } else if (pattern === 1) {
        window.particleSystem.addFloatingText(cx, cy - 20, '⚠️ UNSTOPPABLE METEOR!', '#ff0055', 14);
        projectiles.push(new EnemyProjectile(cx, cy, Math.cos(angle) * 2.8, Math.sin(angle) * 2.8, 30, '#9d00ff', 14, true, true));
      } else {
        for (let i = -1; i <= 1; i++) {
          const a = angle + i * 0.18;
          projectiles.push(new EnemyProjectile(cx, cy, Math.cos(a) * 4.2, Math.sin(a) * 4.2, 18, '#ff007f', 8, false, true));
        }
      }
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

    ctx.shadowBlur = 8;
    ctx.shadowColor = renderColor;
    ctx.fillStyle = renderColor;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.2;

    if (this.type === 'BOSS') {
      if (this.species === 'KRAKEN') {
        this.drawBossKraken(ctx, cx, drawY, renderColor);
      } else if (this.species === 'SKULL_KING') {
        this.drawBossSkullKing(ctx, cx, drawY, renderColor);
      } else if (this.species === 'ELDER_EYE') {
        this.drawBossElderEye(ctx, cx, drawY, renderColor);
      } else if (this.species === 'TITAN') {
        this.drawBossTitan(ctx, cx, drawY, renderColor);
      } else {
        this.drawBossDragon(ctx, cx, drawY, renderColor);
      }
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
    ctx.lineTo(this.x + this.width, drawY + this.height / 2);
    ctx.lineTo(this.x + this.width - 8, drawY + this.height);
    ctx.lineTo(this.x + 8, drawY + this.height);
    ctx.lineTo(this.x, drawY + this.height / 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // コアアイ
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(cx, drawY + this.height * 0.5, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // 4. ビホルダー・単眼型
  drawBeholderEye(ctx, cx, drawY, color) {
    const r = Math.min(this.width, this.height) * 0.48;
    // 本体球体
    ctx.beginPath();
    ctx.arc(cx, drawY + this.height / 2, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // ギョロギョロ動く瞳
    const lookOffset = Math.sin(this.animTime) * 3;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(cx + lookOffset * 0.5, drawY + this.height / 2, r * 0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(cx + lookOffset, drawY + this.height / 2, r * 0.22, 0, Math.PI * 2);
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

  // 6. ボス・ドラゴン型 (DRAGON)
  drawBossDragon(ctx, cx, drawY, color) {
    // 巨大な王冠 / 龍の角
    ctx.fillStyle = '#ffd000';
    ctx.beginPath();
    ctx.moveTo(this.x + 2, drawY + 4);
    ctx.lineTo(this.x - 8, drawY - 10);
    ctx.lineTo(cx - 14, drawY - 2);
    ctx.lineTo(cx, drawY - 12);
    ctx.lineTo(cx + 14, drawY - 2);
    ctx.lineTo(this.x + this.width + 8, drawY - 10);
    ctx.lineTo(this.x + this.width - 2, drawY + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 装甲本体
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(this.x, drawY, this.width, this.height, 6);
    ctx.fill();
    ctx.stroke();

    // 脈動するドラゴンの目
    ctx.fillStyle = '#ffe600';
    ctx.beginPath();
    ctx.ellipse(cx - 14, drawY + this.height * 0.5, 5, 3.5, -0.2, 0, Math.PI * 2);
    ctx.ellipse(cx + 14, drawY + this.height * 0.5, 5, 3.5, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff0000';
    ctx.fillRect(cx - 15, drawY + this.height * 0.4, 2.5, 6);
    ctx.fillRect(cx + 13, drawY + this.height * 0.4, 2.5, 6);
  }

  // 7. ボス・クラーケン型 (KRAKEN)
  drawBossKraken(ctx, cx, drawY, color) {
    // うねる触手
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    for (let t = -3; t <= 3; t++) {
      const tx = cx + t * (this.width / 8);
      const wave = Math.sin(this.animTime * 3 + t) * 8;
      ctx.beginPath();
      ctx.moveTo(tx, drawY + this.height - 2);
      ctx.quadraticCurveTo(tx + wave, drawY + this.height + 14, tx + wave * 1.5, drawY + this.height + 24);
      ctx.stroke();
    }

    // ドーム状の巨頭
    ctx.fillStyle = color;
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, drawY + this.height * 0.4, this.width * 0.42, Math.PI, 0);
    ctx.lineTo(this.x + this.width, drawY + this.height);
    ctx.lineTo(this.x, drawY + this.height);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 巨大な深淵単眼
    ctx.fillStyle = '#00f0ff';
    ctx.beginPath();
    ctx.arc(cx, drawY + this.height * 0.45, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#050b14';
    ctx.beginPath();
    ctx.arc(cx, drawY + this.height * 0.45, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // 8. ボス・死霊王型 (SKULL_KING)
  drawBossSkullKing(ctx, cx, drawY, color) {
    // 浮かぶ暗黒クラウン
    ctx.fillStyle = '#c084fc';
    ctx.beginPath();
    ctx.moveTo(cx - 18, drawY - 14);
    ctx.lineTo(cx - 10, drawY - 4);
    ctx.lineTo(cx, drawY - 16);
    ctx.lineTo(cx + 10, drawY - 4);
    ctx.lineTo(cx + 18, drawY - 14);
    ctx.lineTo(cx + 12, drawY - 2);
    ctx.lineTo(cx - 12, drawY - 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 巨大ドクロヘッド
    ctx.fillStyle = '#1e1b4b';
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(this.x + 4, drawY, this.width - 8, this.height, 8);
    ctx.fill();
    ctx.stroke();

    // 燃え盛るソウルアイ
    ctx.fillStyle = '#ff007f';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#ff007f';
    ctx.beginPath();
    ctx.arc(cx - 12, drawY + this.height * 0.5, 4.5, 0, Math.PI * 2);
    ctx.arc(cx + 12, drawY + this.height * 0.5, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // 9. ボス・虚無神エルダーアイ (ELDER_EYE)
  drawBossElderEye(ctx, cx, drawY, color) {
    // 周囲を旋回する4つのミニアイ
    for (let i = 0; i < 4; i++) {
      const a = this.animTime * 2 + (i * Math.PI / 2);
      const ex = cx + Math.cos(a) * (this.width * 0.55);
      const ey = (drawY + this.height / 2) + Math.sin(a) * 16;
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(ex, ey, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(ex, ey, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // 中央の虚無神大眼
    ctx.fillStyle = '#2e1065';
    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(cx, drawY + this.height / 2, this.width * 0.42, this.height * 0.7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 瞳孔
    ctx.fillStyle = '#ff0055';
    ctx.shadowBlur = 12;
    ctx.shadowColor = '#ff0055';
    ctx.beginPath();
    ctx.ellipse(cx, drawY + this.height / 2, 8, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // 10. ボス・古代機神タイタン (TITAN)
  drawBossTitan(ctx, cx, drawY, color) {
    // 機体装甲外骨格
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#00ff66';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(this.x, drawY + 8);
    ctx.lineTo(this.x + 16, drawY);
    ctx.lineTo(this.x + this.width - 16, drawY);
    ctx.lineTo(this.x + this.width, drawY + 8);
    ctx.lineTo(this.x + this.width - 8, drawY + this.height);
    ctx.lineTo(this.x + 8, drawY + this.height);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 左右キャノン
    ctx.fillStyle = '#00ff66';
    ctx.fillRect(this.x - 4, drawY + 4, 8, 12);
    ctx.fillRect(this.x + this.width - 4, drawY + 4, 8, 12);

    // 高出力ネオンリアクター
    ctx.fillStyle = '#00ff66';
    ctx.shadowBlur = 14;
    ctx.shadowColor = '#00ff66';
    ctx.beginPath();
    ctx.rect(cx - 14, drawY + this.height * 0.35, 28, 6);
    ctx.fill();
  }
}

// EXPジェム（プレイヤーに吸い寄せられる）
class ExpGem {
  constructor(x, y, expValue = 15) {
    this.x = x;
    this.y = y;
    this.expValue = expValue;
    this.radius = expValue >= 50 ? 5.5 : 4.5;
    this.color = expValue >= 100 ? '#ffd000' : (expValue >= 40 ? '#c084fc' : '#00f0ff');
    this.vx = (Math.random() - 0.5) * 4.5;
    this.vy = -Math.random() * 3.5 - 1.5; // 上方向にポップアップ
    this.gravity = 0.07;
    this.magnet = false;
    this.collected = false;
    this.pulse = Math.random() * Math.PI * 2;
  }

  update(paddle, magnetMultiplier = 1.0) {
    this.pulse += 0.12;

    const targetX = paddle.x + paddle.width / 2;
    const targetY = paddle.y + paddle.height / 2;
    const dx = targetX - this.x;
    const dy = targetY - this.y;
    const dist = Math.hypot(dx, dy);

    // マグネット吸引範囲
    const attractRange = 260 * magnetMultiplier;

    if (dist < attractRange || this.magnet) {
      this.magnet = true;
      const speed = Math.min(18, (240 * magnetMultiplier) / (dist + 8) + 4.5);
      this.vx += (dx / dist) * speed * 0.24;
      this.vy += (dy / dist) * speed * 0.24;

      // 慣性減速
      this.vx *= 0.94;
      this.vy *= 0.94;
    } else {
      this.vy += this.gravity;
      this.vx *= 0.98;
    }

    this.x += this.vx;
    this.y += this.vy;

    // 自機（パドル）との当たり判定（上下位置にも完全対応）
    const inPaddleX = this.x >= paddle.x - 10 && this.x <= paddle.x + paddle.width + 10;
    const inPaddleY = this.y >= paddle.y - 12 && this.y <= paddle.y + paddle.height + 12;

    if ((inPaddleX && inPaddleY) || dist < Math.max(paddle.width / 2, 28)) {
      this.collected = true;
    }
  }

  draw(ctx) {
    if (this.collected) return;
    ctx.save();

    const scale = 1 + Math.sin(this.pulse) * 0.2;
    const r = this.radius * scale;

    ctx.fillStyle = this.color;
    ctx.shadowBlur = 10;
    ctx.shadowColor = this.color;

    // クリスタルひし形描画
    ctx.beginPath();
    ctx.moveTo(this.x, this.y - r);
    ctx.lineTo(this.x + r * 0.75, this.y);
    ctx.lineTo(this.x, this.y + r);
    ctx.lineTo(this.x - r * 0.75, this.y);
    ctx.closePath();
    ctx.fill();

    // コアハイライト
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(this.x, this.y, r * 0.35, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

// 敵の飛び道具（敵弾・相殺不能弾・メテオ）
class EnemyProjectile {
  constructor(x, y, vx, vy, damage = 10, color = '#ff3344', radius = 6, isMeteor = false, isUnstoppable = false) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.damage = damage;
    this.color = color;
    this.radius = radius;
    this.isMeteor = isMeteor;
    this.isUnstoppable = isUnstoppable; // ボールで相殺できない攻撃
    this.trail = [];
    this.destroyed = false;
    this.rot = Math.random() * Math.PI * 2;
  }

  update(paddle, canvasWidth, canvasHeight) {
    this.rot += 0.15;
    this.trail.unshift({ x: this.x, y: this.y });
    if (this.trail.length > (this.isUnstoppable ? 8 : 5)) this.trail.pop();

    this.x += this.vx;
    this.y += this.vy;

    // パドルへの直撃判定（上下位置にも追従）
    if (
      this.y + this.radius >= paddle.y &&
      this.y - this.radius <= paddle.y + paddle.height &&
      this.x + this.radius >= paddle.x &&
      this.x - this.radius <= paddle.x + paddle.width
    ) {
      this.destroyed = true;
      return 'hit_paddle';
    }

    // 画面外判定
    if (
      this.x < -30 || this.x > canvasWidth + 30 ||
      this.y < -40 || this.y > canvasHeight + 40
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
      ctx.arc(pos.x, pos.y, this.radius * ratio * 0.85, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = ratio * 0.45;
      ctx.fill();
    }

    ctx.globalAlpha = 1.0;

    if (this.isUnstoppable) {
      // ⚠️ 相殺不能弾の禍々しいオーラ描画
      ctx.shadowBlur = 18;
      ctx.shadowColor = this.color;

      // 外周回転スパーク
      ctx.strokeStyle = this.color;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius + 3 + Math.sin(this.rot * 2) * 1.5, this.rot, this.rot + Math.PI * 1.4);
      ctx.stroke();

      // 暗黒コア
      ctx.fillStyle = '#120024';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();

      // 中心部パルス
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius * 0.6, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // 通常弾
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = this.color;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    ctx.restore();
  }
}

