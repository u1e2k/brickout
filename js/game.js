/**
 * ORB x PIT - Main Rogue-lite Game Engine
 */

// アップグレードカード定義プール（ボール、パッシブ、アクセサリ）
const UPGRADE_CARD_POOL = [
  // ボール系
  {
    id: 'ADD_LIGHTNING',
    type: 'BALL',
    title: '⚡ ライトニングボール',
    icon: '⚡',
    rarity: 'rare',
    desc: '衝突時に近傍の敵へ電撃連鎖するボールをデッキに追加。',
    apply: (game) => game.addBallToDeck('LIGHTNING')
  },
  {
    id: 'ADD_FIRE',
    type: 'BALL',
    title: '🔥 ファイアボール',
    icon: '🔥',
    rarity: 'rare',
    desc: '着弾時に爆破＆炎上ドットダメージを与えるボールを追加。',
    apply: (game) => game.addBallToDeck('FIRE')
  },
  {
    id: 'ADD_ICE',
    type: 'BALL',
    title: '❄️ フロストボール',
    icon: '❄️',
    rarity: 'rare',
    desc: '敵モンスターを凍結させ前進を足止めするボールを追加。',
    apply: (game) => game.addBallToDeck('ICE')
  },
  {
    id: 'ADD_POISON',
    type: 'BALL',
    title: '🧪 ポイズンボール',
    icon: '🧪',
    rarity: 'rare',
    desc: '猛毒を撒き散らし持続ダメージを与えるボールを追加。',
    apply: (game) => game.addBallToDeck('POISON')
  },
  {
    id: 'ADD_BOMB',
    type: 'BALL',
    title: '💣 メガボムボール',
    icon: '💣',
    rarity: 'epic',
    desc: '超巨大爆破で広範囲を一撃粉砕する重爆弾ボールを追加。',
    apply: (game) => game.addBallToDeck('BOMB')
  },
  {
    id: 'ADD_VOID',
    type: 'BALL',
    title: '🌀 ヴォイドボール',
    icon: '🌀',
    rarity: 'legendary',
    desc: '深淵の力で敵を引き裂き貫通する最高位ボールを追加。',
    apply: (game) => game.addBallToDeck('VOID')
  },
  {
    id: 'ADD_MULTI',
    type: 'BALL',
    title: '🔮 スプリットボール',
    icon: '🔮',
    rarity: 'rare',
    desc: '衝突時に子弾を2発分裂射出する増殖ボールを追加。',
    apply: (game) => game.addBallToDeck('MULTI')
  },

  // 遺物・アクセサリ系（RELIC）
  {
    id: 'RELIC_MAGNET',
    type: 'RELIC',
    title: '🧲 マグネットリング',
    icon: '🧲',
    rarity: 'rare',
    desc: 'EXPジェムの吸引範囲と回収スピードが2倍に超強化！',
    apply: (game) => game.addAccessory('RELIC_MAGNET', 'マグネットリング', '🧲')
  },
  {
    id: 'RELIC_VAMPIRE',
    type: 'RELIC',
    title: '🩸 吸血の牙',
    icon: '🩸',
    rarity: 'rare',
    desc: '敵撃破時に15%の確率で拠点HPが +1 回復する。',
    apply: (game) => game.addAccessory('RELIC_VAMPIRE', '吸血の牙', '🩸')
  },
  {
    id: 'RELIC_AEGIS',
    type: 'RELIC',
    title: '🛡️ イージスの大盾',
    icon: '🛡️',
    rarity: 'epic',
    desc: 'モンスターが拠点に到達した時の被ダメージを40%軽減！',
    apply: (game) => game.addAccessory('RELIC_AEGIS', 'イージスの大盾', '🛡️')
  },
  {
    id: 'RELIC_CHRONO',
    type: 'RELIC',
    title: '⌛ 時の砂時計',
    icon: '⌛',
    rarity: 'rare',
    desc: '敵モンスター全体の降下スピードが常時25%遅延する。',
    apply: (game) => game.addAccessory('RELIC_CHRONO', '時の砂時計', '⌛')
  },
  {
    id: 'RELIC_CROWN',
    type: 'RELIC',
    title: '👑 黄金の王冠',
    icon: '👑',
    rarity: 'rare',
    desc: '敵撃破時＆ウェーブクリア時の獲得GOLDが +50% 増加！',
    apply: (game) => game.addAccessory('RELIC_CROWN', '黄金の王冠', '👑')
  },
  {
    id: 'RELIC_TALISMAN',
    type: 'RELIC',
    title: '🔥 業火のタリスマン',
    icon: '🔥',
    rarity: 'epic',
    desc: '全ボールの衝突時に20%の確率で追加の炎上小爆破が発生！',
    apply: (game) => game.addAccessory('RELIC_TALISMAN', '業火のタリスマン', '🔥')
  },

  // パッシブ強化カード
  {
    id: 'PASSIVE_DAMAGE',
    type: 'PASSIVE',
    title: '⚔️ 攻撃力アップ',
    icon: '🗡️',
    rarity: 'common',
    desc: '全ボールの基本ダメージが +25% 増加する。',
    apply: (game) => { game.damageMultiplier += 0.25; }
  },
  {
    id: 'PASSIVE_CRIT',
    type: 'PASSIVE',
    title: '🎯 クリティカル強化',
    icon: '🎯',
    rarity: 'rare',
    desc: 'クリティカル率が +15% 上昇（2.0倍ダメージ）。',
    apply: (game) => { game.critChance += 0.15; }
  },
  {
    id: 'PASSIVE_SHOOT_RATE',
    type: 'PASSIVE',
    title: '⏩ 連射スピードアップ',
    icon: '⚡',
    rarity: 'rare',
    desc: 'ボールの自動連射間隔が 25% 短縮される。',
    apply: (game) => { game.autoShootInterval = Math.max(20, Math.floor(game.autoShootInterval * 0.75)); }
  },
  {
    id: 'PASSIVE_PADDLE_WIDTH',
    type: 'PASSIVE',
    title: '📏 ワイドパドル',
    icon: '🛡️',
    rarity: 'common',
    desc: '防衛パドルの幅が +25px 拡張される。',
    apply: (game) => { game.paddle.width += 25; }
  },
  {
    id: 'PASSIVE_HEAL',
    type: 'PASSIVE',
    title: '💖 拠点修理 & HP上限UP',
    icon: '💖',
    rarity: 'common',
    desc: '拠点HPの最大値が +30 増加し、HPが全回復する。',
    apply: (game) => {
      game.maxHp += 30;
      game.hp = game.maxHp;
    }
  }
];

// 拠点キャンプ永続アップグレード定義
const TOWN_UPGRADES = [
  {
    id: 'TOWN_START_BALLS',
    name: '初期ボール数',
    desc: '出撃時の初期ボール所持数 +1',
    cost: (lvl) => (lvl + 1) * 30,
    maxLevel: 5
  },
  {
    id: 'TOWN_BASE_HP',
    name: '拠点耐久力',
    desc: '出撃時の初期拠点HP +20',
    cost: (lvl) => (lvl + 1) * 20,
    maxLevel: 5
  },
  {
    id: 'TOWN_GOLD_GAIN',
    name: 'ゴールド獲得率',
    desc: '獲得ゴールド倍率 +20%',
    cost: (lvl) => (lvl + 1) * 25,
    maxLevel: 5
  },
  {
    id: 'TOWN_BASE_DAMAGE',
    name: '基礎打撃力',
    desc: '初期全ボールダメージ +15%',
    cost: (lvl) => (lvl + 1) * 35,
    maxLevel: 5
  }
];

class Game {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');

    // UI要素
    this.hudLevel = document.getElementById('hud-level');
    this.hudWave = document.getElementById('hud-wave');
    this.hudScore = document.getElementById('hud-score');
    this.hudGold = document.getElementById('hud-gold');
    this.expBarFill = document.getElementById('exp-bar-fill');
    this.expBarText = document.getElementById('exp-bar-text');
    this.hpBarFill = document.getElementById('hp-bar-fill');
    this.hpBarText = document.getElementById('hp-bar-text');
    this.deckSlots = document.getElementById('deck-slots');
    this.accessorySlots = document.getElementById('accessory-slots');
    this.soundBtn = document.getElementById('sound-btn');
    this.volumeSlider = document.getElementById('volume-slider');
    this.pauseBtn = document.getElementById('pause-btn');

    // モーダル
    this.startModal = document.getElementById('start-modal');
    this.levelupModal = document.getElementById('levelup-modal');
    this.pauseModal = document.getElementById('pause-modal');
    this.gameOverModal = document.getElementById('game-over-modal');
    this.cardChoicesGrid = document.getElementById('card-choices-grid');
    this.townUpgradeGrid = document.getElementById('town-upgrade-grid');
    this.townGoldDisplay = document.getElementById('town-gold-display');

    // リザルト要素
    this.resultTitle = document.getElementById('result-title');
    this.resultSubtitle = document.getElementById('result-subtitle');
    this.finalWave = document.getElementById('final-wave');
    this.finalScore = document.getElementById('final-score');
    this.finalGold = document.getElementById('final-gold');
    this.finalLevel = document.getElementById('final-level');

    // ボタン
    this.startGameBtn = document.getElementById('start-game-btn');
    this.resumeBtn = document.getElementById('resume-btn');
    this.restartFromPauseBtn = document.getElementById('restart-from-pause-btn');
    this.retryBtn = document.getElementById('retry-btn');

    // 永続データロード
    this.savedGold = parseInt(localStorage.getItem('ballxpit_gold') || '0', 10);
    this.savedTownUpgrades = JSON.parse(localStorage.getItem('ballxpit_upgrades') || '{}');

    // ゲーム状態
    this.state = 'TOWN'; // 'TOWN' | 'PLAYING' | 'LEVELUP' | 'PAUSED' | 'GAMEOVER'
    this.wave = 1;
    this.score = 0;
    this.gold = 0;
    this.level = 1;
    this.exp = 0;
    this.expToNext = 50;

    // 戦闘ステータス
    this.maxHp = 100;
    this.hp = 100;
    this.damageMultiplier = 1.0;
    this.critChance = 0.05;
    this.goldMultiplier = 1.0;
    this.autoShootInterval = 35;
    this.autoShootTimer = 0;

    // ゲームエンティティ
    this.paddle = new Paddle(this.canvas.width, this.canvas.height);
    this.balls = [];
    this.ballDeck = ['NORMAL'];
    this.accessories = []; // 所持アクセサリ一覧
    this.bricks = [];
    this.expGems = [];

    // 入力
    this.keys = {};
    this.mouseX = null;
    this.currentChoices = [];
    this.selectedCardIndex = 0;

    this.initEventListeners();
    this.renderTownHub();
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

      // レベルアップモーダル表示中のキーボード操作
      if (this.state === 'LEVELUP') {
        if (e.code === 'Digit1' || e.code === 'Numpad1' || e.key === '1') {
          e.preventDefault();
          this.selectUpgradeCard(0);
          return;
        } else if (e.code === 'Digit2' || e.code === 'Numpad2' || e.key === '2') {
          e.preventDefault();
          this.selectUpgradeCard(1);
          return;
        } else if (e.code === 'Digit3' || e.code === 'Numpad3' || e.key === '3') {
          e.preventDefault();
          this.selectUpgradeCard(2);
          return;
        } else if (e.code === 'ArrowLeft' || e.key === 'ArrowLeft' || e.code === 'KeyA') {
          e.preventDefault();
          this.selectedCardIndex = (this.selectedCardIndex + 2) % 3;
          this.updateCardSelectionHighlight();
          return;
        } else if (e.code === 'ArrowRight' || e.key === 'ArrowRight' || e.code === 'KeyD') {
          e.preventDefault();
          this.selectedCardIndex = (this.selectedCardIndex + 1) % 3;
          this.updateCardSelectionHighlight();
          return;
        } else if (e.code === 'Enter' || e.code === 'Space' || e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.selectUpgradeCard(this.selectedCardIndex);
          return;
        }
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

    this.canvas.addEventListener('pointermove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.canvas.width / rect.width;
      this.mouseX = (e.clientX - rect.left) * scaleX;
    });

    this.canvas.addEventListener('pointerleave', () => {
      this.mouseX = null;
    });

    this.canvas.addEventListener('pointerdown', () => {
      window.soundManager.init();
      if (this.state === 'PLAYING') {
        this.burstLaunch();
      }
    });

    if (this.volumeSlider) {
      this.volumeSlider.addEventListener('input', (e) => {
        window.soundManager.init();
        const val = parseFloat(e.target.value) / 100;
        window.soundManager.setVolume(val);
        this.soundBtn.querySelector('.icon').textContent = val === 0 ? '🔇' : '🔊';
      });
    }

    this.startGameBtn.addEventListener('click', () => {
      window.soundManager.init();
      this.startRun();
    });
    this.resumeBtn.addEventListener('click', () => this.togglePause());
    this.restartFromPauseBtn.addEventListener('click', () => {
      this.pauseModal.classList.add('hidden');
      this.returnToTown();
    });
    this.retryBtn.addEventListener('click', () => {
      this.gameOverModal.classList.add('hidden');
      this.returnToTown();
    });
    this.soundBtn.addEventListener('click', () => this.toggleSound());
    this.pauseBtn.addEventListener('click', () => this.togglePause());
  }

  handleSpacePress() {
    if (this.state === 'TOWN') {
      this.startRun();
    } else if (this.state === 'PLAYING') {
      this.burstLaunch();
    } else if (this.state === 'PAUSED') {
      this.togglePause();
    } else if (this.state === 'GAMEOVER') {
      this.gameOverModal.classList.add('hidden');
      this.returnToTown();
    }
  }

  toggleSound() {
    const isEnabled = window.soundManager.toggle();
    this.soundBtn.querySelector('.icon').textContent = isEnabled ? '🔊' : '🔇';
    this.soundBtn.style.opacity = isEnabled ? '1' : '0.5';
  }

  togglePause() {
    if (this.state === 'PLAYING') {
      this.state = 'PAUSED';
      this.pauseModal.classList.remove('hidden');
    } else if (this.state === 'PAUSED') {
      this.state = 'PLAYING';
      this.pauseModal.classList.add('hidden');
      requestAnimationFrame((t) => this.gameLoop(t));
    }
  }

  renderTownHub() {
    this.townGoldDisplay.textContent = `💰 所持GOLD: ${this.savedGold}`;
    let html = '';

    TOWN_UPGRADES.forEach(u => {
      const curLvl = this.savedTownUpgrades[u.id] || 0;
      const isMax = curLvl >= u.maxLevel;
      const cost = u.cost(curLvl);
      const canAfford = this.savedGold >= cost && !isMax;

      html += `
        <div class="town-upgrade-card">
          <div class="upgrade-info">
            <span class="upgrade-name">${u.name} (Lv.${curLvl}/${u.maxLevel})</span>
            <span class="upgrade-desc">${u.desc}</span>
          </div>
          <button class="upgrade-btn" data-id="${u.id}" ${canAfford ? '' : 'disabled'}>
            ${isMax ? 'MAX' : `💰 ${cost}G 強化`}
          </button>
        </div>
      `;
    });

    this.townUpgradeGrid.innerHTML = html;

    this.townUpgradeGrid.querySelectorAll('.upgrade-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.target.getAttribute('data-id');
        this.buyTownUpgrade(id);
      });
    });
  }

  buyTownUpgrade(id) {
    const u = TOWN_UPGRADES.find(item => item.id === id);
    if (!u) return;
    const curLvl = this.savedTownUpgrades[id] || 0;
    const cost = u.cost(curLvl);

    if (this.savedGold >= cost && curLvl < u.maxLevel) {
      this.savedGold -= cost;
      this.savedTownUpgrades[id] = curLvl + 1;
      localStorage.setItem('ballxpit_gold', this.savedGold.toString());
      localStorage.setItem('ballxpit_upgrades', JSON.stringify(this.savedTownUpgrades));
      window.soundManager.goldCollect();
      this.renderTownHub();
    }
  }

  startRun() {
    this.state = 'PLAYING';
    this.wave = 1;
    this.score = 0;
    this.gold = 0;
    this.level = 1;
    this.exp = 0;
    this.expToNext = 50;

    const extraHp = (this.savedTownUpgrades['TOWN_BASE_HP'] || 0) * 20;
    this.maxHp = 100 + extraHp;
    this.hp = this.maxHp;

    const extraDmg = (this.savedTownUpgrades['TOWN_BASE_DAMAGE'] || 0) * 0.15;
    this.damageMultiplier = 1.0 + extraDmg;

    const extraGoldRate = (this.savedTownUpgrades['TOWN_GOLD_GAIN'] || 0) * 0.20;
    this.goldMultiplier = 1.0 + extraGoldRate;

    const extraStartBalls = this.savedTownUpgrades['TOWN_START_BALLS'] || 0;
    this.ballDeck = ['NORMAL'];
    for (let i = 0; i < extraStartBalls; i++) {
      this.ballDeck.push('NORMAL');
    }

    this.accessories = [];
    this.critChance = 0.05;
    this.autoShootInterval = 90; // 初期レートを約1.5秒に1発へ引き下げ
    this.autoShootTimer = 0;

    this.paddle.reset();
    this.balls = [];
    this.bricks = [];
    this.expGems = [];

    this.startModal.classList.add('hidden');
    this.pauseModal.classList.add('hidden');
    this.gameOverModal.classList.add('hidden');
    this.levelupModal.classList.add('hidden');

    this.spawnWave(this.wave);
    this.renderDeckSlots();
    this.renderAccessorySlots();
    this.updateHUD();

    requestAnimationFrame((t) => this.gameLoop(t));
  }

  returnToTown() {
    this.state = 'TOWN';
    this.savedGold += this.gold;
    localStorage.setItem('ballxpit_gold', this.savedGold.toString());

    this.startModal.classList.remove('hidden');
    this.renderTownHub();
    this.updateHUD();
  }

  // デッキスロットの描画（アイコンのみ）
  renderDeckSlots() {
    const counts = {};
    this.ballDeck.forEach(id => {
      counts[id] = (counts[id] || 0) + 1;
    });

    let html = '';
    for (const [id, count] of Object.entries(counts)) {
      const cfg = BALL_TYPES[id] || BALL_TYPES.NORMAL;
      html += `
        <div class="deck-ball-tag" style="border-color:${cfg.color}; color:${cfg.color}" title="${cfg.name}">
          <span>${cfg.icon}</span>
          ${count > 1 ? `<span class="count">x${count}</span>` : ''}
        </div>
      `;
    }
    this.deckSlots.innerHTML = html;
  }

  // 遺物スロットの描画（アイコンのみ）
  renderAccessorySlots() {
    if (!this.accessorySlots) return;
    if (this.accessories.length === 0) {
      this.accessorySlots.innerHTML = '';
      return;
    }

    let html = '';
    this.accessories.forEach(acc => {
      html += `
        <div class="relic-tag" title="${acc.name}">
          <span>${acc.icon}</span>
        </div>
      `;
    });
    this.accessorySlots.innerHTML = html;
  }

  addBallToDeck(typeId) {
    this.ballDeck.push(typeId);
    this.renderDeckSlots();
    window.particleSystem.addFloatingText(
      this.canvas.width / 2,
      this.canvas.height / 2,
      `+ ${BALL_TYPES[typeId].name}!`,
      BALL_TYPES[typeId].color,
      20
    );
  }

  addAccessory(id, name, icon = '💍') {
    this.accessories.push({ id, name, icon });
    this.renderAccessorySlots();

    if (id === 'RELIC_CROWN') {
      this.goldMultiplier += 0.5;
    }

    window.particleSystem.addFloatingText(
      this.canvas.width / 2,
      this.canvas.height / 2,
      `+ 遺物獲得: ${name}!`,
      '#ffd000',
      20
    );
  }

  hasAccessory(id) {
    return this.accessories.some(a => a.id === id);
  }

  // ウェーブのモンスター生成（多様なサイズバリエーション）
  spawnWave(waveNum) {
    this.bricks = [];
    const rows = Math.min(6, 3 + Math.floor(waveNum / 2));
    const cols = 9;
    const standardWidth = (this.canvas.width - 60) / cols - 6;
    const startY = 40;

    const baseHp = 35 + (waveNum - 1) * 20;
    const normalSpeciesList = ['SLIME', 'BAT', 'GOLEM', 'EYE'];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (Math.random() < 0.85) {
          const bx = 30 + c * (standardWidth + 6);
          const by = startY + r * 30;

          let type = 'NORMAL';
          let species = normalSpeciesList[(r + c + waveNum) % normalSpeciesList.length];
          let sizeCategory = 'NORMAL';
          let bw = standardWidth;
          let bh = 24;

          // ボス出現
          if (waveNum % 5 === 0 && r === 0 && (c === 3 || c === 5)) {
            type = 'BOSS';
            species = 'DRAGON';
            sizeCategory = 'GIANT';
            bw = standardWidth * 1.5;
            bh = 32;
          } else if (Math.random() < 0.15 + waveNum * 0.02) {
            // エリート出現
            type = 'ELITE';
            species = 'SKULL';
            sizeCategory = 'LARGE';
            bw = standardWidth * 1.2;
            bh = 28;
          } else {
            // 通常敵のサイズ多様性（MINI / NORMAL / LARGE）
            const sizeRand = Math.random();
            if (sizeRand < 0.28) {
              sizeCategory = 'MINI'; // 小型
              bw = standardWidth * 0.75;
              bh = 18;
            } else if (sizeRand > 0.80) {
              sizeCategory = 'LARGE'; // 大型ゴーレム/バット
              bw = standardWidth * 1.15;
              bh = 28;
            }
          }

          const brick = new MonsterBrick(bx, by, bw, bh, baseHp, type, species, sizeCategory);
          this.bricks.push(brick);
        }
      }
    }

    window.particleSystem.addFloatingText(
      this.canvas.width / 2,
      this.canvas.height / 2 - 30,
      `WAVE ${waveNum}`,
      '#ffd000',
      32
    );
  }

  updateAutoShooter() {
    this.autoShootTimer++;
    if (this.autoShootTimer >= this.autoShootInterval) {
      this.autoShootTimer = 0;
      this.shootSingleBall();
    }
  }

  shootSingleBall() {
    if (this.ballDeck.length === 0) return;
    const chosenType = this.ballDeck[Math.floor(Math.random() * this.ballDeck.length)];
    const ball = new Ball(this.paddle.x + this.paddle.width / 2, this.paddle.y - 8, chosenType);

    const angleOffset = (Math.random() - 0.5) * 0.6;
    const vx = Math.sin(angleOffset) * ball.speed + this.paddle.vx * 0.2;
    const vy = -Math.cos(angleOffset) * ball.speed;

    ball.launch(vx, vy);
    this.balls.push(ball);
    window.soundManager.ballHit();
  }

  burstLaunch() {
    window.soundManager.burstLaunch();
    window.particleSystem.addShake(4);

    this.ballDeck.forEach((typeId, idx) => {
      setTimeout(() => {
        const ball = new Ball(this.paddle.x + this.paddle.width / 2, this.paddle.y - 8, typeId);
        const spreadAngle = (idx - (this.ballDeck.length - 1) / 2) * 0.15 + (Math.random() - 0.5) * 0.2;
        ball.launch(Math.sin(spreadAngle) * ball.speed, -Math.cos(spreadAngle) * ball.speed);
        this.balls.push(ball);
      }, idx * 40);
    });
  }

  gainExp(amount) {
    this.exp += amount;
    window.soundManager.gemCollect();

    while (this.exp >= this.expToNext) {
      this.exp -= this.expToNext;
      this.level++;
      this.expToNext = Math.floor(this.expToNext * 1.35 + 20);
      this.triggerLevelUp();
    }

    this.updateHUD();
  }

  triggerLevelUp() {
    this.state = 'LEVELUP';
    window.soundManager.levelUp();

    // 既に所持しているユニーク遺物は除外して抽出
    const availablePool = UPGRADE_CARD_POOL.filter(card => {
      if (card.type === 'RELIC') {
        return !this.hasAccessory(card.id);
      }
      return true;
    });

    const shuffled = [...availablePool].sort(() => 0.5 - Math.random());
    this.currentChoices = shuffled.slice(0, 3);
    this.selectedCardIndex = 0;

    let html = '';
    this.currentChoices.forEach((card, idx) => {
      html += `
        <div class="skill-card ${card.rarity} ${idx === 0 ? 'selected' : ''}" data-idx="${idx}">
          <div class="card-key-badge">[ ${idx + 1} ]</div>
          <div class="card-icon">${card.icon}</div>
          <span class="card-type">${card.type}</span>
          <h3 class="card-title">${card.title}</h3>
          <p class="card-description">${card.desc}</p>
        </div>
      `;
    });

    this.cardChoicesGrid.innerHTML = html;
    this.levelupModal.classList.remove('hidden');

    this.cardChoicesGrid.querySelectorAll('.skill-card').forEach((el, idx) => {
      el.addEventListener('click', () => {
        this.selectUpgradeCard(idx);
      });
    });
  }

  updateCardSelectionHighlight() {
    const cards = this.cardChoicesGrid.querySelectorAll('.skill-card');
    cards.forEach((card, idx) => {
      if (idx === this.selectedCardIndex) {
        card.classList.add('selected');
      } else {
        card.classList.remove('selected');
      }
    });
  }

  selectUpgradeCard(idx) {
    if (!this.currentChoices || !this.currentChoices[idx]) return;
    window.soundManager.cardSelect();
    this.currentChoices[idx].apply(this);
    this.levelupModal.classList.add('hidden');
    this.state = 'PLAYING';
    this.updateHUD();
    requestAnimationFrame((t) => this.gameLoop(t));
  }

  checkBallMonsterCollisions(ball) {
    for (let i = 0; i < this.bricks.length; i++) {
      const brick = this.bricks[i];
      if (brick.destroyed) continue;

      if (
        ball.x + ball.radius >= brick.x &&
        ball.x - ball.radius <= brick.x + brick.width &&
        ball.y + ball.radius >= brick.y &&
        ball.y - ball.radius <= brick.y + brick.height
      ) {
        const isCrit = Math.random() < this.critChance;
        const critMultiplier = isCrit ? 2.0 : 1.0;
        const damage = ball.config.baseDamage * this.damageMultiplier * critMultiplier;

        const isDead = brick.takeDamage(damage, isCrit);

        // クリティカル時の遺物効果（過負荷コイル）
        if (isCrit && this.hasAccessory('RELIC_COIL')) {
          window.soundManager.lightningShock();
          this.bricks.forEach(other => {
            if (!other.destroyed && other !== brick) {
              const d = Math.hypot(brick.x - other.x, brick.y - other.y);
              if (d < 120) {
                other.takeDamage(18 * this.damageMultiplier, false);
                window.particleSystem.addLightning(brick.x + brick.width/2, brick.y + brick.height/2, other.x + other.width/2, other.y + other.height/2, '#00f0ff');
              }
            }
          });
        }

        // 業火のタリスマン効果
        if (this.hasAccessory('RELIC_TALISMAN') && Math.random() < 0.20) {
          brick.applyStatus('BURN', 150);
          window.particleSystem.createExplosionParticles(brick.x + brick.width/2, brick.y + brick.height/2, '#ff5500', 8);
        }

        this.triggerBallElementalEffect(ball, brick);

        if (ball.typeId !== 'VOID') {
          const overlapLeft = (ball.x + ball.radius) - brick.x;
          const overlapRight = (brick.x + brick.width) - (ball.x - ball.radius);
          const overlapTop = (ball.y + ball.radius) - brick.y;
          const overlapBottom = (brick.y + brick.height) - (ball.y - ball.radius);
          const minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);

          if (minOverlap === overlapLeft) ball.vx = -Math.abs(ball.vx);
          else if (minOverlap === overlapRight) ball.vx = Math.abs(ball.vx);
          else if (minOverlap === overlapTop) ball.vy = -Math.abs(ball.vy);
          else ball.vy = Math.abs(ball.vy);
        }

        if (isDead) {
          this.destroyMonster(brick);
        }

        break;
      }
    }
  }

  triggerBallElementalEffect(ball, hitBrick) {
    const typeId = ball.typeId;

    if (typeId === 'LIGHTNING') {
      window.soundManager.lightningShock();
      let chains = ball.config.chainCount || 3;
      let lastX = hitBrick.x + hitBrick.width / 2;
      let lastY = hitBrick.y + hitBrick.height / 2;

      this.bricks.forEach(other => {
        if (!other.destroyed && other !== hitBrick && chains > 0) {
          const dist = Math.hypot(lastX - (other.x + other.width / 2), lastY - (other.y + other.height / 2));
          if (dist < 140) {
            chains--;
            const chainDmg = ball.config.baseDamage * 0.8 * this.damageMultiplier;
            const isDead = other.takeDamage(chainDmg, false);
            window.particleSystem.addLightning(lastX, lastY, other.x + other.width / 2, other.y + other.height / 2, '#00f0ff');
            if (isDead) this.destroyMonster(other);
          }
        }
      });
    } else if (typeId === 'FIRE' || typeId === 'BOMB') {
      window.soundManager.explosion();
      const radius = ball.config.splashRadius || 60;
      const bx = hitBrick.x + hitBrick.width / 2;
      const by = hitBrick.y + hitBrick.height / 2;

      window.particleSystem.createShockwave(bx, by, ball.config.color, radius);
      window.particleSystem.createExplosionParticles(bx, by, ball.config.color, 16);
      window.particleSystem.addShake(typeId === 'BOMB' ? 8 : 4);

      this.bricks.forEach(other => {
        if (!other.destroyed) {
          const dist = Math.hypot(bx - (other.x + other.width / 2), by - (other.y + other.height / 2));
          if (dist <= radius) {
            const splashDmg = ball.config.baseDamage * 0.7 * this.damageMultiplier;
            const isDead = other.takeDamage(splashDmg, false);
            other.applyStatus('BURN', 150);
            if (isDead) this.destroyMonster(other);
          }
        }
      });
    } else if (typeId === 'ICE') {
      window.soundManager.freeze();
      hitBrick.applyStatus('FREEZE', 240);
    } else if (typeId === 'POISON') {
      window.soundManager.poison();
      hitBrick.applyStatus('POISON', 180);
    } else if (typeId === 'MULTI') {
      for (let m = 0; m < 2; m++) {
        const sub = new Ball(ball.x, ball.y, 'NORMAL', true);
        const ang = (Math.random() - 0.5) * 2;
        sub.launch(Math.sin(ang) * 6, -Math.cos(ang) * 6);
        this.balls.push(sub);
      }
    }
  }

  destroyMonster(brick) {
    brick.destroyed = true;
    this.score += Math.round(brick.maxHp * 2);

    const gainedGold = Math.round(brick.goldReward * this.goldMultiplier);
    this.gold += gainedGold;

    // 吸血の牙（吸血回復効果）
    if (this.hasAccessory('RELIC_VAMPIRE') && Math.random() < 0.15) {
      if (this.hp < this.maxHp) {
        this.hp = Math.min(this.maxHp, this.hp + 1);
        window.particleSystem.addFloatingText(this.paddle.x + this.paddle.width/2, this.paddle.y - 15, '+1 HP', '#00ff66', 12);
      }
    }

    this.expGems.push(new ExpGem(brick.x + brick.width / 2, brick.y + brick.height / 2, brick.expReward));

    window.particleSystem.createExplosionParticles(
      brick.x + brick.width / 2, brick.y + brick.height / 2, brick.color, 12
    );

    this.updateHUD();
  }

  // モンスターの滑らかな降下更新 & 防衛ライン突破判定
  updateMonsters() {
    const chronoFactor = this.hasAccessory('RELIC_CHRONO') ? 0.75 : 1.0;
    let breachedDamage = 0;

    for (let i = 0; i < this.bricks.length; i++) {
      const brick = this.bricks[i];
      if (brick.destroyed) continue;

      brick.update(chronoFactor);

      // パドル防衛ラインへの到達判定
      if (brick.y + brick.height >= this.paddle.y) {
        brick.destroyed = true;

        let dmg = 15;
        // イージス大盾で軽減
        if (this.hasAccessory('RELIC_AEGIS')) {
          dmg = Math.round(dmg * 0.6);
        }
        breachedDamage += dmg;
      }
    }

    if (breachedDamage > 0) {
      this.hp -= breachedDamage;
      window.soundManager.paddleDamage();
      window.particleSystem.addShake(12);
      window.particleSystem.addFloatingText(
        this.canvas.width / 2,
        this.paddle.y - 20,
        `-${breachedDamage} BASE HP!`,
        '#ff3344',
        22
      );
      this.updateHUD();

      if (this.hp <= 0) {
        this.handleGameOver();
      }
    }
  }

  checkWaveClear() {
    const aliveBricks = this.bricks.filter(b => !b.destroyed);
    if (aliveBricks.length === 0 && this.state === 'PLAYING') {
      const bonusGold = 10 + this.wave * 5;
      this.gold += Math.round(bonusGold * this.goldMultiplier);
      window.soundManager.levelUp();

      window.particleSystem.addFloatingText(
        this.canvas.width / 2,
        this.canvas.height / 2,
        `WAVE ${this.wave} CLEARED! +${bonusGold}G`,
        '#ffd000',
        24
      );

      this.wave++;
      this.spawnWave(this.wave);
      this.updateHUD();
    }
  }

  handleGameOver() {
    this.state = 'GAMEOVER';
    window.soundManager.gameOver();

    this.finalWave.textContent = this.wave;
    this.finalScore.textContent = this.score.toLocaleString();
    this.finalGold.textContent = `💰 ${this.gold}G`;
    this.finalLevel.textContent = this.level;

    this.gameOverModal.classList.remove('hidden');
  }

  updateHUD() {
    this.hudLevel.textContent = this.level;
    this.hudWave.textContent = this.wave;
    this.hudScore.textContent = this.score.toString().padStart(6, '0');
    this.hudGold.textContent = `💰 ${this.gold}G`;

    const expRatio = Math.min(1, Math.max(0, this.exp / this.expToNext));
    this.expBarFill.style.width = `${expRatio * 100}%`;
    this.expBarText.textContent = `EXP ${this.exp} / ${this.expToNext}`;

    const hpRatio = Math.min(1, Math.max(0, this.hp / this.maxHp));
    this.hpBarFill.style.width = `${hpRatio * 100}%`;
    this.hpBarText.textContent = `${Math.max(0, this.hp)} / ${this.maxHp}`;
  }

  update() {
    this.paddle.update(this.keys, this.mouseX);
    this.updateAutoShooter();
    this.updateMonsters();

    // ボール更新
    for (let i = this.balls.length - 1; i >= 0; i--) {
      const ball = this.balls[i];
      ball.update(this.paddle, this.canvas.width, this.canvas.height);

      this.checkBallMonsterCollisions(ball);

      if (ball.y - ball.radius > this.canvas.height + 20) {
        this.balls.splice(i, 1);
      }
    }

    // EXPジェム更新（マグネット効果適用）
    const magnetMultiplier = this.hasAccessory('RELIC_MAGNET') ? 2.0 : 1.0;
    for (let i = this.expGems.length - 1; i >= 0; i--) {
      const gem = this.expGems[i];
      gem.update(this.paddle, magnetMultiplier);
      if (gem.collected) {
        this.gainExp(gem.expValue);
        this.expGems.splice(i, 1);
      } else if (gem.y > this.canvas.height + 30) {
        this.expGems.splice(i, 1);
      }
    }

    this.checkWaveClear();
    window.particleSystem.update();
  }

  draw() {
    const shake = window.particleSystem.getShakeOffset();

    this.ctx.save();
    this.ctx.translate(shake.x, shake.y);

    this.ctx.fillStyle = '#060812';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.drawPitGrid();

    this.bricks.forEach(b => b.draw(this.ctx));
    this.expGems.forEach(g => g.draw(this.ctx));
    this.balls.forEach(b => b.draw(this.ctx));
    this.paddle.draw(this.ctx);

    window.particleSystem.draw(this.ctx);

    this.ctx.restore();
  }

  drawPitGrid() {
    this.ctx.save();
    this.ctx.strokeStyle = 'rgba(255, 208, 0, 0.03)';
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

window.addEventListener('DOMContentLoaded', () => {
  window.game = new Game();
});
