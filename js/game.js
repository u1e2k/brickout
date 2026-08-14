/**
 * Cyber Breakout - Main Game Engine
 */

// ステージレイアウト定義
const LEVEL_LAYOUTS = [
  // Stage 1: Basic Warmup
  {
    rows: 4,
    cols: 10,
    brickHeight: 22,
    grid: [
      ['NORMAL_CYAN', 'NORMAL_CYAN', 'NORMAL_CYAN', 'NORMAL_CYAN', 'ITEM', 'ITEM', 'NORMAL_CYAN', 'NORMAL_CYAN', 'NORMAL_CYAN', 'NORMAL_CYAN'],
      ['NORMAL_PINK', 'NORMAL_PINK', 'ARMORED', 'NORMAL_PINK', 'NORMAL_PINK', 'NORMAL_PINK', 'NORMAL_PINK', 'ARMORED', 'NORMAL_PINK', 'NORMAL_PINK'],
      ['NORMAL_YELLOW', 'NORMAL_YELLOW', 'NORMAL_YELLOW', 'EXPLOSIVE', 'NORMAL_YELLOW', 'NORMAL_YELLOW', 'EXPLOSIVE', 'NORMAL_YELLOW', 'NORMAL_YELLOW', 'NORMAL_YELLOW'],
      ['NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN']
    ]
  },
  // Stage 2: Pyramid & Armor
  {
    rows: 5,
    cols: 10,
    brickHeight: 22,
    grid: [
      [null, null, null, null, 'HEAVY_ARMORED', 'HEAVY_ARMORED', null, null, null, null],
      [null, null, null, 'ARMORED', 'ITEM', 'ITEM', 'ARMORED', null, null, null],
      [null, null, 'NORMAL_PINK', 'NORMAL_PINK', 'EXPLOSIVE', 'EXPLOSIVE', 'NORMAL_PINK', 'NORMAL_PINK', null, null],
      [null, 'NORMAL_CYAN', 'ARMORED', 'NORMAL_CYAN', 'NORMAL_CYAN', 'NORMAL_CYAN', 'NORMAL_CYAN', 'ARMORED', 'NORMAL_CYAN', null],
      ['NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN']
    ]
  },
  // Stage 3: Explosive Fortress
  {
    rows: 6,
    cols: 10,
    brickHeight: 22,
    grid: [
      ['HEAVY_ARMORED', 'EXPLOSIVE', 'HEAVY_ARMORED', 'EXPLOSIVE', 'ITEM', 'ITEM', 'EXPLOSIVE', 'HEAVY_ARMORED', 'EXPLOSIVE', 'HEAVY_ARMORED'],
      ['NORMAL_PINK', 'ARMORED', 'NORMAL_PINK', 'ARMORED', 'NORMAL_PINK', 'NORMAL_PINK', 'ARMORED', 'NORMAL_PINK', 'ARMORED', 'NORMAL_PINK'],
      ['NORMAL_CYAN', 'EXPLOSIVE', 'NORMAL_CYAN', 'NORMAL_CYAN', 'EXPLOSIVE', 'EXPLOSIVE', 'NORMAL_CYAN', 'NORMAL_CYAN', 'EXPLOSIVE', 'NORMAL_CYAN'],
      ['NORMAL_YELLOW', 'NORMAL_YELLOW', 'ARMORED', 'NORMAL_YELLOW', 'ITEM', 'ITEM', 'NORMAL_YELLOW', 'ARMORED', 'NORMAL_YELLOW', 'NORMAL_YELLOW'],
      ['NORMAL_GREEN', 'EXPLOSIVE', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'EXPLOSIVE', 'NORMAL_GREEN'],
      ['NORMAL_CYAN', 'NORMAL_CYAN', 'NORMAL_CYAN', 'NORMAL_CYAN', 'NORMAL_CYAN', 'NORMAL_CYAN', 'NORMAL_CYAN', 'NORMAL_CYAN', 'NORMAL_CYAN', 'NORMAL_CYAN']
    ]
  },
  // Stage 4: Cyber Matrix
  {
    rows: 6,
    cols: 10,
    brickHeight: 22,
    grid: [
      ['HEAVY_ARMORED', 'ITEM', 'HEAVY_ARMORED', 'ITEM', 'HEAVY_ARMORED', 'HEAVY_ARMORED', 'ITEM', 'HEAVY_ARMORED', 'ITEM', 'HEAVY_ARMORED'],
      ['EXPLOSIVE', 'ARMORED', 'EXPLOSIVE', 'ARMORED', 'EXPLOSIVE', 'EXPLOSIVE', 'ARMORED', 'EXPLOSIVE', 'ARMORED', 'EXPLOSIVE'],
      ['NORMAL_PINK', 'NORMAL_PINK', 'HEAVY_ARMORED', 'NORMAL_PINK', 'NORMAL_PINK', 'NORMAL_PINK', 'NORMAL_PINK', 'HEAVY_ARMORED', 'NORMAL_PINK', 'NORMAL_PINK'],
      ['NORMAL_CYAN', 'ARMORED', 'NORMAL_CYAN', 'ARMORED', 'NORMAL_CYAN', 'NORMAL_CYAN', 'ARMORED', 'NORMAL_CYAN', 'ARMORED', 'NORMAL_CYAN'],
      ['NORMAL_YELLOW', 'NORMAL_YELLOW', 'EXPLOSIVE', 'NORMAL_YELLOW', 'NORMAL_YELLOW', 'NORMAL_YELLOW', 'NORMAL_YELLOW', 'EXPLOSIVE', 'NORMAL_YELLOW', 'NORMAL_YELLOW'],
      ['NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'ITEM', 'ITEM', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN', 'NORMAL_GREEN']
    ]
  }
];

class Game {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');

    // UI 要素
    this.hudStage = document.getElementById('hud-stage');
    this.hudScore = document.getElementById('hud-score');
    this.hudHighScore = document.getElementById('hud-highscore');
    this.hudCombo = document.getElementById('hud-combo');
    this.hudComboContainer = document.querySelector('.hud-combo');
    this.hudLives = document.getElementById('hud-lives');
    this.soundBtn = document.getElementById('sound-btn');
    this.volumeSlider = document.getElementById('volume-slider');
    this.pauseBtn = document.getElementById('pause-btn');
    this.activePowerupsHud = document.getElementById('active-powerups-hud');

    // モーダル
    this.startModal = document.getElementById('start-modal');
    this.pauseModal = document.getElementById('pause-modal');
    this.gameOverModal = document.getElementById('game-over-modal');
    this.resultTitle = document.getElementById('result-title');
    this.resultSubtitle = document.getElementById('result-subtitle');
    this.finalScore = document.getElementById('final-score');
    this.resultHighScore = document.getElementById('result-highscore');
    this.finalStage = document.getElementById('final-stage');
    this.finalCombo = document.getElementById('final-combo');

    // ボタン
    this.startGameBtn = document.getElementById('start-game-btn');
    this.resumeBtn = document.getElementById('resume-btn');
    this.restartFromPauseBtn = document.getElementById('restart-from-pause-btn');
    this.retryBtn = document.getElementById('retry-btn');

    // 状態管理
    this.state = 'MENU'; // 'MENU' | 'PLAYING' | 'PAUSED' | 'GAMEOVER' | 'VICTORY'
    this.stage = 1;
    this.score = 0;
    this.highScore = parseInt(localStorage.getItem('cyber_breakout_highscore') || '0', 10);
    this.lives = 3;
    this.maxLives = 3;
    this.combo = 0;
    this.maxCombo = 0;

    // ゲームオブジェクト
    this.paddle = new Paddle(this.canvas.width, this.canvas.height);
    this.balls = [];
    this.bricks = [];
    this.powerups = [];
    this.bullets = [];
    this.movingTargets = [];
    this.barrier = new SafetyBarrier(this.canvas.width, this.canvas.height);

    // 動く的のスポーンタイマー (フレーム数)
    this.targetSpawnTimer = 400; // 初回は約6.5秒後

    // アクティブなパワーアップのタイマー管理
    this.activeBuffs = {
      WIDE: 0,
      LASER: 0,
      FIREBALL: 0,
      BARRIER: 0,
      SLOW: 0
    };

    // 入力管理
    this.keys = {};
    this.mouseX = null;
    this.lastTime = 0;

    this.initEventListeners();
    this.updateHUD();
  }

  initEventListeners() {
    const handleKeyDown = (e) => {
      window.soundManager.init();

      this.keys[e.code] = true;
      if (e.key) {
        this.keys[e.key] = true;
        this.keys[e.key.toLowerCase()] = true;
      }

      if (e.code === 'Space' || e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        this.handleSpacePress();
      } else if (e.code === 'KeyP' || e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
        e.preventDefault();
        this.togglePause();
      } else if (e.code === 'KeyM' || e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        this.toggleSound();
      }
    };

    const handleKeyUp = (e) => {
      this.keys[e.code] = false;
      if (e.key) {
        this.keys[e.key] = false;
        this.keys[e.key.toLowerCase()] = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    document.addEventListener('keyup', handleKeyUp);

    // マウス・タッチ操作にも対応
    this.canvas.addEventListener('pointermove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.canvas.width / rect.width;
      this.mouseX = (e.clientX - rect.left) * scaleX;
    });

    this.canvas.addEventListener('pointerleave', () => {
      this.mouseX = null;
    });

    this.canvas.addEventListener('pointerdown', (e) => {
      window.soundManager.init();
      if (this.state === 'PLAYING') {
        this.handleSpacePress();
      }
    });

    // 音量スライダー
    if (this.volumeSlider) {
      this.volumeSlider.addEventListener('input', (e) => {
        window.soundManager.init();
        const val = parseFloat(e.target.value) / 100;
        window.soundManager.setVolume(val);
        if (val === 0) {
          this.soundBtn.querySelector('.icon').textContent = '🔇';
        } else {
          this.soundBtn.querySelector('.icon').textContent = '🔊';
        }
      });
    }

    // ボタンイベント
    this.startGameBtn.addEventListener('click', () => {
      window.soundManager.init();
      this.startNewGame();
    });
    this.resumeBtn.addEventListener('click', () => {
      window.soundManager.init();
      this.togglePause();
    });
    this.restartFromPauseBtn.addEventListener('click', () => {
      window.soundManager.init();
      this.pauseModal.classList.add('hidden');
      this.startNewGame();
    });
    this.retryBtn.addEventListener('click', () => {
      window.soundManager.init();
      this.gameOverModal.classList.add('hidden');
      this.startNewGame();
    });
    this.soundBtn.addEventListener('click', () => this.toggleSound());
    this.pauseBtn.addEventListener('click', () => this.togglePause());
  }

  handleSpacePress() {
    if (this.state === 'MENU') {
      this.startNewGame();
    } else if (this.state === 'PLAYING') {
      // ボール発射
      let launchedAny = false;
      this.balls.forEach(ball => {
        if (ball.stuck) {
          const vx = (this.paddle.vx * 0.4) + (Math.random() - 0.5) * 2;
          ball.launch(vx, -5.5);
          launchedAny = true;
          window.soundManager.paddleHit(0);
        }
      });

      // レーザー射撃
      if (!launchedAny && this.paddle.hasLaser && this.paddle.laserCooldown <= 0) {
        this.shootLasers();
      }
    } else if (this.state === 'PAUSED') {
      this.togglePause();
    } else if (this.state === 'GAMEOVER' || this.state === 'VICTORY') {
      this.gameOverModal.classList.add('hidden');
      this.startNewGame();
    }
  }

  shootLasers() {
    this.paddle.laserCooldown = 14;
    this.bullets.push(new LaserBullet(this.paddle.x + 6, this.paddle.y - 4));
    this.bullets.push(new LaserBullet(this.paddle.x + this.paddle.width - 6, this.paddle.y - 4));
    window.soundManager.laserShoot();
    window.particleSystem.addShake(1.5);
  }

  toggleSound() {
    const isEnabled = window.soundManager.toggle();
    this.soundBtn.querySelector('.icon').textContent = isEnabled ? '🔊' : '🔇';
    this.soundBtn.style.opacity = isEnabled ? '1' : '0.5';
    if (this.volumeSlider) {
      this.volumeSlider.value = isEnabled ? Math.round(window.soundManager.volume * 100) : 0;
    }
  }

  togglePause() {
    if (this.state === 'PLAYING') {
      this.state = 'PAUSED';
      this.pauseModal.classList.remove('hidden');
    } else if (this.state === 'PAUSED') {
      this.state = 'PLAYING';
      this.pauseModal.classList.add('hidden');
      this.lastTime = performance.now();
      requestAnimationFrame((t) => this.gameLoop(t));
    }
  }

  startNewGame() {
    this.state = 'PLAYING';
    this.stage = 1;
    this.score = 0;
    this.lives = 3;
    this.combo = 0;
    this.maxCombo = 0;
    this.movingTargets = [];
    this.targetSpawnTimer = 350;
    this.clearAllBuffs();

    this.startModal.classList.add('hidden');
    this.pauseModal.classList.add('hidden');
    this.gameOverModal.classList.add('hidden');

    this.loadStage(this.stage);
    this.resetPaddleAndBall();
    this.updateHUD();

    this.lastTime = performance.now();
    requestAnimationFrame((t) => this.gameLoop(t));
  }

  resetPaddleAndBall() {
    this.paddle.reset();
    this.balls = [];
    const ball = new Ball(this.canvas.width / 2, this.canvas.height - 50);
    this.balls.push(ball);
    this.bullets = [];
  }

  loadStage(stageIndex) {
    const layoutIdx = (stageIndex - 1) % LEVEL_LAYOUTS.length;
    const layout = LEVEL_LAYOUTS[layoutIdx];

    this.bricks = [];
    this.movingTargets = [];
    this.targetSpawnTimer = 350;

    const brickHeight = layout.brickHeight;
    const padding = 6;
    const marginTop = 50;
    const marginSide = 25;
    const availableWidth = this.canvas.width - marginSide * 2;
    const brickWidth = (availableWidth - padding * (layout.cols - 1)) / layout.cols;

    for (let r = 0; r < layout.rows; r++) {
      for (let c = 0; c < layout.cols; c++) {
        const typeKey = layout.grid[r][c];
        if (typeKey) {
          const bx = marginSide + c * (brickWidth + padding);
          const by = marginTop + r * (brickHeight + padding);
          this.bricks.push(new Brick(bx, by, brickWidth, brickHeight, typeKey));
        }
      }
    }

    window.particleSystem.addFloatingText(
      this.canvas.width / 2,
      this.canvas.height / 2 - 40,
      `STAGE ${this.stage}`,
      '#00f0ff',
      28
    );
  }

  // 動く的（ターゲット）の出現管理
  updateMovingTargetSpawner() {
    if (this.state !== 'PLAYING') return;

    this.targetSpawnTimer--;
    if (this.targetSpawnTimer <= 0) {
      // 画面内にターゲットがまだいなければ出現
      if (this.movingTargets.length === 0) {
        const direction = Math.random() < 0.5 ? 1 : -1;
        const target = new MovingTarget(this.canvas.width, direction);
        this.movingTargets.push(target);

        window.soundManager.targetSpawn();
        window.particleSystem.addFloatingText(
          this.canvas.width / 2,
          25,
          '⚠️ BONUS TARGET APPROACHING!',
          '#ff007f',
          16
        );
      }
      // 次の出現まで約14〜22秒 (850〜1350フレーム)
      this.targetSpawnTimer = Math.floor(Math.random() * 500) + 850;
    }
  }

  // 動く的とボール・レーザーの衝突判定
  checkMovingTargetCollisions() {
    for (let t = this.movingTargets.length - 1; t >= 0; t--) {
      const target = this.movingTargets[t];
      target.update();

      if (target.destroyed) {
        this.movingTargets.splice(t, 1);
        continue;
      }

      // ボールとの衝突判定
      let hitByBall = false;
      this.balls.forEach(ball => {
        if (ball.stuck || hitByBall) return;
        const nearestX = Math.max(target.x, Math.min(ball.x, target.x + target.width));
        const nearestY = Math.max(target.y, Math.min(ball.y, target.y + target.height));
        const dx = ball.x - nearestX;
        const dy = ball.y - nearestY;

        if ((dx * dx + dy * dy) < (ball.radius * ball.radius)) {
          hitByBall = true;
          if (!ball.isFireball) {
            ball.vy = Math.abs(ball.vy); // 下方向へ反射
          }
        }
      });

      // レーザー弾丸との衝突判定
      let hitByLaser = false;
      for (let b = this.bullets.length - 1; b >= 0; b--) {
        const bullet = this.bullets[b];
        if (
          bullet.x >= target.x &&
          bullet.x <= target.x + target.width &&
          bullet.y >= target.y &&
          bullet.y <= target.y + target.height
        ) {
          bullet.destroyed = true;
          hitByLaser = true;
          break;
        }
      }

      // 命中・撃破処理
      if (hitByBall || hitByLaser) {
        target.hit();
        this.movingTargets.splice(t, 1);

        // ボーナススコア加算
        this.score += target.score;
        this.updateHUD();

        // 破壊音＆エフェクト
        window.soundManager.targetDestroy();
        window.particleSystem.addShake(7);
        window.particleSystem.createBrickBreakParticles(
          target.x, target.y, target.width, target.height, '#ff007f', 24
        );
        window.particleSystem.createShockwave(
          target.x + target.width / 2, target.y + target.height / 2, '#ff007f', 80
        );
        window.particleSystem.addFloatingText(
          target.x + target.width / 2,
          target.y,
          `+${target.score} TARGET BONUS!`,
          '#ffe600',
          20
        );

        // パワーアップアイテムを確定ドロップ
        const keys = Object.keys(POWERUP_TYPES);
        const chosenKey = keys[Math.floor(Math.random() * keys.length)];
        this.powerups.push(new PowerUp(target.x + target.width / 2 - 12, target.y + target.height, chosenKey));
      }
    }
  }

  // パワーアップの適用
  applyPowerUp(powerup) {
    window.soundManager.powerUpCollect();
    const typeKey = powerup.typeKey;
    const config = POWERUP_TYPES[typeKey];

    // アイテム取得時にもボーナススコア
    this.score += 200;
    this.updateHUD();

    window.particleSystem.addFloatingText(
      powerup.x + powerup.width / 2,
      powerup.y,
      `+ ${config.name}!`,
      config.color,
      16
    );

    if (typeKey === 'MULTIBALL') {
      const newBalls = [];
      this.balls.forEach(b => {
        if (!b.stuck) {
          const b1 = new Ball(b.x, b.y);
          b1.stuck = false;
          b1.speed = b.speed;
          b1.isFireball = b.isFireball;
          b1.launch(b.vx - 2, b.vy);

          const b2 = new Ball(b.x, b.y);
          b2.stuck = false;
          b2.speed = b.speed;
          b2.isFireball = b.isFireball;
          b2.launch(b.vx + 2, b.vy);

          newBalls.push(b1, b2);
        }
      });

      if (newBalls.length === 0) {
        const b = new Ball(this.paddle.x + this.paddle.width / 2, this.paddle.y - 10);
        b.launch(Math.random() * 4 - 2, -6);
        newBalls.push(b);
      }

      this.balls.push(...newBalls);
    } else {
      this.activeBuffs[typeKey] = Date.now() + config.duration;

      if (typeKey === 'WIDE') {
        this.paddle.setWide(true);
      } else if (typeKey === 'LASER') {
        this.paddle.hasLaser = true;
      } else if (typeKey === 'FIREBALL') {
        this.balls.forEach(b => b.isFireball = true);
      } else if (typeKey === 'BARRIER') {
        this.barrier.active = true;
      } else if (typeKey === 'SLOW') {
        this.balls.forEach(b => b.speed = b.baseSpeed * 0.7);
      }
    }

    this.renderPowerupsHUD();
  }

  updateBuffs() {
    const now = Date.now();

    if (this.activeBuffs.WIDE > 0 && now > this.activeBuffs.WIDE) {
      this.activeBuffs.WIDE = 0;
      this.paddle.setWide(false);
    }
    if (this.activeBuffs.LASER > 0 && now > this.activeBuffs.LASER) {
      this.activeBuffs.LASER = 0;
      this.paddle.hasLaser = false;
    }
    if (this.activeBuffs.FIREBALL > 0 && now > this.activeBuffs.FIREBALL) {
      this.activeBuffs.FIREBALL = 0;
      this.balls.forEach(b => b.isFireball = false);
    }
    if (this.activeBuffs.BARRIER > 0 && now > this.activeBuffs.BARRIER) {
      this.activeBuffs.BARRIER = 0;
      this.barrier.active = false;
    }
    if (this.activeBuffs.SLOW > 0 && now > this.activeBuffs.SLOW) {
      this.activeBuffs.SLOW = 0;
      this.balls.forEach(b => b.speed = b.baseSpeed);
    }

    this.renderPowerupsHUD();
  }

  clearAllBuffs() {
    for (const key in this.activeBuffs) {
      this.activeBuffs[key] = 0;
    }
    this.paddle.setWide(false);
    this.paddle.hasLaser = false;
    this.barrier.active = false;
    this.renderPowerupsHUD();
  }

  renderPowerupsHUD() {
    const now = Date.now();
    let html = '';

    for (const [key, endTime] of Object.entries(this.activeBuffs)) {
      if (endTime > now) {
        const remainingSec = Math.ceil((endTime - now) / 1000);
        const config = POWERUP_TYPES[key];
        const isExpiring = remainingSec <= 3;
        html += `
          <div class="powerup-pill ${isExpiring ? 'expiring' : ''}" style="border-color:${config.color}">
            <span>${config.icon}</span>
            <span>${config.name}</span>
            <span>${remainingSec}s</span>
          </div>
        `;
      }
    }

    this.activePowerupsHud.innerHTML = html;
  }

  // ブロック破壊・消去処理
  destroyBrick(brick, isExplosionOrigin = false) {
    if (brick.destroyed) return;
    brick.destroyed = true;

    // スコア加算（コンボ倍率適用）
    this.combo++;
    if (this.combo > this.maxCombo) {
      this.maxCombo = this.combo;
    }
    const comboMultiplier = 1 + (this.combo - 1) * 0.25;
    const gainedScore = Math.round(brick.score * comboMultiplier);
    this.score += gainedScore;

    // 効果音とパーティクル
    window.soundManager.brickBreak(this.combo);
    window.particleSystem.createBrickBreakParticles(
      brick.x, brick.y, brick.width, brick.height, brick.color, 18
    );

    // 得点フロートテキスト
    window.particleSystem.addFloatingText(
      brick.x + brick.width / 2,
      brick.y + brick.height / 2,
      `+${gainedScore}`,
      brick.color,
      14
    );

    // 爆発ブロックの誘爆処理
    if (brick.isExplosive) {
      window.soundManager.explosion();
      window.particleSystem.addShake(8);
      window.particleSystem.createShockwave(
        brick.x + brick.width / 2,
        brick.y + brick.height / 2,
        '#ff4500',
        90
      );

      const explosionRadius = 75;
      const centerBx = brick.x + brick.width / 2;
      const centerBy = brick.y + brick.height / 2;

      this.bricks.forEach(other => {
        if (!other.destroyed) {
          const otherCx = other.x + other.width / 2;
          const otherCy = other.y + other.height / 2;
          const dist = Math.hypot(centerBx - otherCx, centerBy - otherCy);
          if (dist <= explosionRadius) {
            this.destroyBrick(other, true);
          }
        }
      });
    }

    // アイテムドロップ判定
    if (brick.hasItem || Math.random() < 0.22) {
      const keys = Object.keys(POWERUP_TYPES);
      const chosenKey = keys[Math.floor(Math.random() * keys.length)];
      this.powerups.push(new PowerUp(brick.x + brick.width / 2 - 12, brick.y + brick.height / 2, chosenKey));
    }

    this.updateHUD();
  }

  // ボールとブロックの衝突判定
  checkBallBrickCollisions(ball) {
    if (ball.stuck) return;

    for (let i = 0; i < this.bricks.length; i++) {
      const brick = this.bricks[i];
      if (brick.destroyed) continue;

      // 簡易AABB判定で高速フィルタリング
      if (
        ball.x + ball.radius >= brick.x &&
        ball.x - ball.radius <= brick.x + brick.width &&
        ball.y + ball.radius >= brick.y &&
        ball.y - ball.radius <= brick.y + brick.height
      ) {
        // ヒット処理
        const wasDestroyed = brick.hit(1);

        if (wasDestroyed) {
          this.destroyBrick(brick);
        } else {
          // ダメージ時にも基本スコア加算 & アーマー打撃音
          this.score += 50;
          this.updateHUD();
          window.soundManager.brickArmorHit();
          window.particleSystem.createBrickBreakParticles(
            brick.x, brick.y, brick.width, brick.height, '#ffffff', 8
          );
          window.particleSystem.addFloatingText(
            brick.x + brick.width / 2,
            brick.y + brick.height / 2,
            '+50',
            '#aaa',
            11
          );
        }

        // ファイアボールでない場合は反射＆位置押し戻し
        if (!ball.isFireball) {
          const overlapLeft = (ball.x + ball.radius) - brick.x;
          const overlapRight = (brick.x + brick.width) - (ball.x - ball.radius);
          const overlapTop = (ball.y + ball.radius) - brick.y;
          const overlapBottom = (brick.y + brick.height) - (ball.y - ball.radius);

          const minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);

          if (minOverlap === overlapLeft) {
            ball.vx = -Math.abs(ball.vx);
            ball.x = brick.x - ball.radius - 1;
          } else if (minOverlap === overlapRight) {
            ball.vx = Math.abs(ball.vx);
            ball.x = brick.x + brick.width + ball.radius + 1;
          } else if (minOverlap === overlapTop) {
            ball.vy = -Math.abs(ball.vy);
            ball.y = brick.y - ball.radius - 1;
          } else {
            ball.vy = Math.abs(ball.vy);
            ball.y = brick.y + brick.height + ball.radius + 1;
          }
        } else {
          window.particleSystem.addShake(3);
          window.particleSystem.createShockwave(ball.x, ball.y, '#ff3b00', 40);
        }

        break;
      }
    }
  }

  // レーザーとブロックの衝突判定
  checkLaserBrickCollisions() {
    for (let b = this.bullets.length - 1; b >= 0; b--) {
      const bullet = this.bullets[b];
      for (let i = 0; i < this.bricks.length; i++) {
        const brick = this.bricks[i];
        if (brick.destroyed) continue;

        if (
          bullet.x >= brick.x &&
          bullet.x <= brick.x + brick.width &&
          bullet.y >= brick.y &&
          bullet.y <= brick.y + brick.height
        ) {
          bullet.destroyed = true;
          const wasDestroyed = brick.hit(1);
          if (wasDestroyed) {
            this.destroyBrick(brick);
          } else {
            this.score += 50;
            this.updateHUD();
            window.soundManager.brickArmorHit();
          }
          break;
        }
      }
    }
  }

  // アイテムとパドルの取得判定
  checkPowerupCollisions() {
    for (let i = this.powerups.length - 1; i >= 0; i--) {
      const p = this.powerups[i];
      p.update();

      if (
        p.y + p.height >= this.paddle.y &&
        p.y <= this.paddle.y + this.paddle.height &&
        p.x + p.width >= this.paddle.x &&
        p.x <= this.paddle.x + this.paddle.width
      ) {
        this.applyPowerUp(p);
        this.powerups.splice(i, 1);
        continue;
      }

      if (p.y > this.canvas.height + 20) {
        this.powerups.splice(i, 1);
      }
    }
  }

  // ボールの落下・バリア判定
  checkBallFalls() {
    for (let i = this.balls.length - 1; i >= 0; i--) {
      const ball = this.balls[i];
      if (ball.stuck) continue;

      // バリアがアクティブな場合の救済
      if (this.barrier.active && ball.y + ball.radius >= this.barrier.y) {
        ball.y = this.barrier.y - ball.radius;
        ball.vy = -Math.abs(ball.vy);
        window.soundManager.paddleHit(0);
        window.particleSystem.createShockwave(ball.x, ball.y, '#ffe600', 50);
        continue;
      }

      // 画面最下部への落下
      if (ball.y - ball.radius > this.canvas.height) {
        this.balls.splice(i, 1);
      }
    }

    // 全てのボールを失った場合
    if (this.balls.length === 0) {
      this.combo = 0;
      this.lives--;
      window.soundManager.ballLost();
      window.particleSystem.addShake(10);
      this.updateHUD();

      if (this.lives > 0) {
        this.clearAllBuffs();
        this.paddle.reset();
        const newBall = new Ball(this.canvas.width / 2, this.canvas.height - 50);
        this.balls.push(newBall);
      } else {
        this.handleGameOver();
      }
    }
  }

  // ステージクリア判定
  checkStageClear() {
    const remainingBricks = this.bricks.filter(b => !b.destroyed);
    if (remainingBricks.length === 0) {
      window.soundManager.stageClear();

      if (this.stage < LEVEL_LAYOUTS.length) {
        this.stage++;
        this.loadStage(this.stage);
        this.resetPaddleAndBall();
        this.updateHUD();
      } else {
        this.handleVictory();
      }
    }
  }

  handleGameOver() {
    this.state = 'GAMEOVER';
    window.soundManager.gameOver();

    if (this.score > this.highScore) {
      this.highScore = this.score;
      localStorage.setItem('cyber_breakout_highscore', this.highScore.toString());
    }

    this.resultTitle.textContent = 'GAME OVER';
    this.resultTitle.className = 'result-title';
    this.resultSubtitle.textContent = 'システムダウン / ミッション失敗';
    this.finalScore.textContent = this.score.toLocaleString();
    this.resultHighScore.textContent = this.highScore.toLocaleString();
    this.finalStage.textContent = this.stage;
    this.finalCombo.textContent = `x${this.maxCombo}`;

    this.gameOverModal.classList.remove('hidden');
  }

  handleVictory() {
    this.state = 'VICTORY';

    if (this.score > this.highScore) {
      this.highScore = this.score;
      localStorage.setItem('cyber_breakout_highscore', this.highScore.toString());
    }

    this.resultTitle.textContent = 'MISSION ACCOMPLISHED';
    this.resultTitle.className = 'result-title victory';
    this.resultSubtitle.textContent = '全ステージ防衛完了！ネオンマスター！';
    this.finalScore.textContent = this.score.toLocaleString();
    this.resultHighScore.textContent = this.highScore.toLocaleString();
    this.finalStage.textContent = 'ALL CLEAR';
    this.finalCombo.textContent = `x${this.maxCombo}`;

    this.gameOverModal.classList.remove('hidden');
  }

  updateHUD() {
    this.hudStage.textContent = this.stage;
    this.hudScore.textContent = this.score.toString().padStart(6, '0');

    if (this.score > (this.prevScore || 0)) {
      this.hudScore.style.transform = 'scale(1.15)';
      this.hudScore.style.color = '#ffffff';
      setTimeout(() => {
        if (this.hudScore) {
          this.hudScore.style.transform = 'scale(1)';
          this.hudScore.style.color = 'var(--neon-yellow)';
        }
      }, 150);
      this.prevScore = this.score;
    }

    if (this.score > this.highScore) {
      this.highScore = this.score;
    }
    this.hudHighScore.textContent = this.highScore.toString().padStart(6, '0');
    this.hudCombo.textContent = `x${this.combo}`;

    if (this.combo > 1) {
      this.hudComboContainer.classList.add('active');
    } else {
      this.hudComboContainer.classList.remove('active');
    }

    // 残機アイコン更新
    const orbs = this.hudLives.querySelectorAll('.life-orb');
    orbs.forEach((orb, idx) => {
      if (idx < this.lives) {
        orb.classList.add('active');
      } else {
        orb.classList.remove('active');
      }
    });
  }

  // メイン更新処理
  update() {
    this.paddle.update(this.keys, this.mouseX);
    this.updateBuffs();
    this.barrier.update();
    this.updateMovingTargetSpawner();

    // ボール更新
    this.balls.forEach(ball => {
      const hitEvent = ball.update(this.paddle, this.canvas.width, this.canvas.height);
      if (hitEvent === 'paddle_hit') {
        this.combo = 0;
        this.updateHUD();
      }
      this.checkBallBrickCollisions(ball);
    });

    // 弾丸更新
    for (let i = this.bullets.length - 1; i >= 0; i--) {
      this.bullets[i].update();
      if (this.bullets[i].destroyed) {
        this.bullets.splice(i, 1);
      }
    }
    this.checkLaserBrickCollisions();
    this.checkMovingTargetCollisions();

    this.checkPowerupCollisions();
    this.checkBallFalls();
    this.checkStageClear();

    window.particleSystem.update();
  }

  // メイン描画処理
  draw() {
    const shake = window.particleSystem.getShakeOffset();

    this.ctx.save();
    this.ctx.translate(shake.x, shake.y);

    // キャンバス背景クリア
    this.ctx.fillStyle = '#080a14';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // グリッド線
    this.drawGrid();

    // 防御バリア
    this.barrier.draw(this.ctx);

    // ブロック描画
    this.bricks.forEach(brick => brick.draw(this.ctx));

    // 動く的（ターゲット）描画
    this.movingTargets.forEach(target => target.draw(this.ctx));

    // パワーアップアイテム描画
    this.powerups.forEach(p => p.draw(this.ctx));

    // 弾丸描画
    this.bullets.forEach(b => b.draw(this.ctx));

    // パドル描画
    this.paddle.draw(this.ctx);

    // ボール描画
    this.balls.forEach(ball => ball.draw(this.ctx));

    // パーティクル＆エフェクト描画
    window.particleSystem.draw(this.ctx);

    this.ctx.restore();
  }

  drawGrid() {
    this.ctx.save();
    this.ctx.strokeStyle = 'rgba(0, 240, 255, 0.04)';
    this.ctx.lineWidth = 1;

    for (let x = 0; x < this.canvas.width; x += 40) {
      this.ctx.beginPath();
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, this.canvas.height);
      this.ctx.stroke();
    }

    for (let y = 0; y < this.canvas.height; y += 40) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(this.canvas.width, y);
      this.ctx.stroke();
    }
    this.ctx.restore();
  }

  gameLoop(timestamp) {
    if (this.state !== 'PLAYING') return;

    this.update();
    this.draw();

    requestAnimationFrame((t) => this.gameLoop(t));
  }
}

// ゲーム起動
window.addEventListener('DOMContentLoaded', () => {
  window.game = new Game();
});
