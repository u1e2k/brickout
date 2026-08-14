/**
 * ORB x PIT - Main Rogue-lite Game Engine
 */

/// ボール定義（最大Lv.10の強化仕様・マイルド成長設計）
const BALL_DEFINITIONS = {
  NORMAL: {
    id: 'NORMAL',
    name: 'アイアンボール',
    icon: '⚪',
    color: '#f8fafc',
    rarity: 'common',
    maxLevel: 10,
    desc: (lvl) => {
      if (lvl === 1) return '最下部で1回跳ね返る鉄壁バウンス。';
      if (lvl === 10) return '【★Lv.10 MAX】最下部で無限バウンス＋全攻撃力+50%！';
      const bounces = lvl >= 7 ? 3 : (lvl >= 4 ? 2 : 1);
      const dmgBonus = (lvl - 1) * 6;
      return `最下部バウンス${bounces}回 / ボール基礎威力 +${dmgBonus}%`;
    }
  },
  LIGHTNING: {
    id: 'LIGHTNING',
    name: 'ライトニングボール',
    icon: '⚡',
    color: '#00f0ff',
    rarity: 'rare',
    maxLevel: 10,
    desc: (lvl) => {
      if (lvl === 1) return '衝突時に周囲2体に電撃連鎖。';
      if (lvl === 10) return '【★Lv.10 MAX】電撃連鎖5体＋連鎖電撃ダメージ+80%！';
      const chains = lvl >= 8 ? 5 : (lvl >= 5 ? 4 : (lvl >= 2 ? 3 : 2));
      const dmgBonus = (lvl - 1) * 7;
      return `周囲${chains}体に電撃連鎖 / 電撃ダメージ +${dmgBonus}%`;
    }
  },
  FIRE: {
    id: 'FIRE',
    name: 'ファイアボール',
    icon: '🔥',
    color: '#ff5500',
    rarity: 'rare',
    maxLevel: 10,
    desc: (lvl) => {
      if (lvl === 1) return '着弾時に小爆発＆炎上ドット付与。';
      if (lvl === 10) return '【★Lv.10 MAX】超広域爆発＋炎上ドット威力2倍！';
      const radiusBonus = (lvl - 1) * 5;
      const burnBonus = (lvl - 1) * 8;
      return `爆破半径 +${radiusBonus}% / 炎上ドットダメージ +${burnBonus}%`;
    }
  },
  ICE: {
    id: 'ICE',
    name: 'フロストボール',
    icon: '❄️',
    color: '#38bdf8',
    rarity: 'rare',
    maxLevel: 10,
    desc: (lvl) => {
      if (lvl === 1) return '敵モンスターを凍結させ前進を足止め。';
      if (lvl === 10) return '【★Lv.10 MAX】凍結時間+60%＋凍結敵へのダメージ+40%！';
      const freezeBonus = (lvl - 1) * 6;
      return `敵の凍結時間 +${freezeBonus}% / 凍結敵への威力UP`;
    }
  },
  POISON: {
    id: 'POISON',
    name: 'ポイズンボール',
    icon: '🧪',
    color: '#00ff66',
    rarity: 'rare',
    maxLevel: 10,
    desc: (lvl) => {
      if (lvl === 1) return '猛毒を撒き散らし持続ダメージ。';
      if (lvl === 10) return '【★Lv.10 MAX】撃破時に周囲へ毒感染拡散＋毒威力2倍！';
      const poisonBonus = (lvl - 1) * 7;
      return `毒ドット持続威力 +${poisonBonus}% (Lv.10で感染拡散)`;
    }
  },
  BOMB: {
    id: 'BOMB',
    name: 'メガボムボール',
    icon: '💣',
    color: '#ff0055',
    rarity: 'epic',
    maxLevel: 10,
    desc: (lvl) => {
      if (lvl === 1) return '巨大爆破で広範囲を一撃粉砕。';
      if (lvl === 10) return '【★Lv.10 MAX】画面広域の核爆発級メガクラッシュ！';
      const bombRadius = (lvl - 1) * 5;
      const bombDmg = (lvl - 1) * 8;
      return `メガ爆破半径 +${bombRadius}% / 爆破ダメージ +${bombDmg}%`;
    }
  },
  VOID: {
    id: 'VOID',
    name: 'ヴォイドボール',
    icon: '🌀',
    color: '#c084fc',
    rarity: 'legendary',
    maxLevel: 10,
    desc: (lvl) => {
      if (lvl === 1) return '深淵の力で敵を引き裂き貫通。';
      if (lvl === 10) return '【★Lv.10 MAX】超強力ブラックホール吸引＋貫通威力+60%！';
      const pullBonus = (lvl - 1) * 6;
      return `敵の引力吸引力 +${pullBonus}% / 貫通ダメージ上昇`;
    }
  },
  MULTI: {
    id: 'MULTI',
    name: 'スプリットボール',
    icon: '🔮',
    color: '#ffe600',
    rarity: 'rare',
    maxLevel: 10,
    desc: (lvl) => {
      if (lvl === 1) return '衝突時に子弾を1発分裂射出。';
      if (lvl === 10) return '【★Lv.10 MAX】分裂数4発＋子弾も敵を完全貫通！';
      const splits = lvl >= 8 ? 4 : (lvl >= 5 ? 3 : (lvl >= 2 ? 2 : 1));
      return `衝突時に子弾を ${splits} 発分裂射出`;
    }
  }
};

// 遺物・レリック定義（最大Lv.10の強化仕様・マイルド成長設計）
const RELIC_DEFINITIONS = {
  RELIC_MAGNET: {
    id: 'RELIC_MAGNET',
    name: 'マグネットリング',
    icon: '🧲',
    rarity: 'rare',
    maxLevel: 10,
    desc: (lvl) => {
      if (lvl === 10) return '【★Lv.10 MAX】全画面のジェムを瞬時に吸い寄せる！(吸引5.0倍)';
      const magMult = (1.0 + lvl * 0.4).toFixed(1);
      return `EXPジェムの吸引範囲と速度が ${magMult} 倍に強化！`;
    }
  },
  RELIC_VAMPIRE: {
    id: 'RELIC_VAMPIRE',
    name: '吸血の牙',
    icon: '🩸',
    rarity: 'rare',
    maxLevel: 10,
    desc: (lvl) => {
      const chance = Math.round((0.05 + lvl * 0.03) * 100);
      const amt = lvl >= 8 ? 2 : 1;
      return `敵撃破時に ${chance}% の確率で拠点HP+${amt} 回復。`;
    }
  },
  RELIC_AEGIS: {
    id: 'RELIC_AEGIS',
    name: 'イージスの大盾',
    icon: '🛡️',
    rarity: 'epic',
    maxLevel: 10,
    desc: (lvl) => {
      const cut = Math.round(lvl * 6);
      return `防衛ライン突破時の被ダメージを ${cut}% カット！`;
    }
  },
  RELIC_CHRONO: {
    id: 'RELIC_CHRONO',
    name: '時の砂時計',
    icon: '⌛',
    rarity: 'rare',
    maxLevel: 10,
    desc: (lvl) => {
      const slow = Math.round(lvl * 4.5);
      return `敵全体の降下速度が常時 ${slow}% 遅延する。`;
    }
  },
  RELIC_CROWN: {
    id: 'RELIC_CROWN',
    name: '黄金の王冠',
    icon: '👑',
    rarity: 'rare',
    maxLevel: 10,
    desc: (lvl) => {
      const gold = Math.round(lvl * 12);
      return `敵撃破＆クリア時の獲得GOLDが +${gold}% 増加！`;
    }
  },
  RELIC_TALISMAN: {
    id: 'RELIC_TALISMAN',
    name: '業火のタリスマン',
    icon: '🔥',
    rarity: 'epic',
    maxLevel: 10,
    desc: (lvl) => {
      const chance = Math.round((0.08 + lvl * 0.04) * 100);
      return `全ボール衝突時に ${chance}% の確率で追加炎上爆発！`;
    }
  }
};

// パッシブ能力カード
const PASSIVE_CARDS = [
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
    id: 'PASSIVE_BURST_CHARGE',
    type: 'PASSIVE',
    title: '⚡ ハイパーチャージャー',
    icon: '⚡',
    rarity: 'epic',
    desc: '一斉バースト射出のクールダウン時間が 30% 短縮される！',
    apply: (game) => {
      game.burstCooldownMultiplier = (game.burstCooldownMultiplier || 1.0) * 0.70;
      game.maxBurstCooldown = Math.max(35, Math.floor(150 * game.burstCooldownMultiplier));
      game.burstCooldown = 0;
    }
  },
  {
    id: 'PASSIVE_SHOOT_RATE',
    type: 'PASSIVE',
    title: '⏩ 連射スピードアップ',
    icon: '⏩',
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

// 拠点キャンプ永続アップグレード定義（周回プレイ用価格設定）
const TOWN_UPGRADES = [
  {
    id: 'TOWN_START_BALLS',
    name: '初期ボール数',
    desc: '出撃時の初期ボール所持数 +1',
    cost: (lvl) => (lvl + 1) * 150,
    maxLevel: 5
  },
  {
    id: 'TOWN_BASE_HP',
    name: '拠点耐久力',
    desc: '出撃時の初期拠点HP +20',
    cost: (lvl) => (lvl + 1) * 100,
    maxLevel: 5
  },
  {
    id: 'TOWN_BURST_CD',
    name: 'バースト充填技術',
    desc: '初期バーストクールダウン -10%',
    cost: (lvl) => (lvl + 1) * 180,
    maxLevel: 5
  },
  {
    id: 'TOWN_GOLD_GAIN',
    name: 'ゴールド獲得率',
    desc: '獲得ゴールド倍率 +20%',
    cost: (lvl) => (lvl + 1) * 120,
    maxLevel: 5
  },
  {
    id: 'TOWN_BASE_DAMAGE',
    name: '基礎打撃力',
    desc: '初期全ボールダメージ +15%',
    cost: (lvl) => (lvl + 1) * 200,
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
    this.shareXBtn = document.getElementById('share-x-btn');
    this.debugPanel = document.getElementById('debug-panel');

    // 永続データロード
    this.savedGold = parseInt(localStorage.getItem('ballxpit_gold') || '0', 10);
    this.savedTownUpgrades = JSON.parse(localStorage.getItem('ballxpit_upgrades') || '{}');

    // ゲーム状態
    this.state = 'TOWN';
    this.wave = 1;
    this.score = 0;
    this.gold = 0;
    this.level = 1;
    this.exp = 0;
    this.expToNext = 50;

    // キルカウントとボス進捗（最初はじっくり育成できるよう50体に調整）
    this.totalKills = 0;
    this.killsSinceLastBoss = 0;
    this.killsForNextBoss = 50;

    // 戦闘ステータス
    this.maxHp = 100;
    this.hp = 100;
    this.damageMultiplier = 1.0;
    this.critChance = 0.05;
    this.goldMultiplier = 1.0;
    this.autoShootInterval = 90; // 初期レート約1.5秒に1発
    this.autoShootTimer = 0;

    // バースト発射クールダウン（約2.5秒 = 150フレーム）
    this.burstCooldown = 0;
    this.burstCooldownMultiplier = 1.0;
    this.maxBurstCooldown = 150;

    // デバッグモードフラグ & ステータス
    this.isDebug = new URLSearchParams(window.location.search).get('debug') === 'true';
    this.godMode = false;
    this.lastFrameTime = performance.now();
    this.fps = 60;

    // ボールとレリックのレベル管理 { id: level (1..3) }
    this.ballLevels = { NORMAL: 1 };
    this.relicLevels = {};

    // ゲームエンティティ
    this.paddle = new Paddle(this.canvas.width, this.canvas.height);
    this.balls = [];
    this.enemyProjectiles = [];
    this.ballDeck = ['NORMAL'];
    this.bricks = [];
    this.expGems = [];

    // 入力
    this.keys = {};
    this.mouseX = null;
    this.mouseY = null;
    this.currentChoices = [];
    this.selectedCardIndex = 0;

    this.initEventListeners();
    this.renderTownHub();
    this.updateHUD();

    if (this.isDebug) {
      this.initDebugMode();
    }
  }

  initEventListeners() {
    const handleKeyDown = (e) => {
      window.soundManager.init();
      this.keys[e.code] = true;
      if (e.key) {
        this.keys[e.key] = true;
        this.keys[e.key.toLowerCase()] = true;
      }

      // デバッグ専用ショートカットキー
      if (this.isDebug) {
        if (e.code === 'KeyL') {
          this.gainExp(this.expToNext - this.exp);
          return;
        } else if (e.code === 'KeyG') {
          this.gold += 1000;
          this.updateHUD();
          window.particleSystem.addFloatingText(this.paddle.x + this.paddle.width/2, this.paddle.y - 20, '+1,000 GOLD!', '#ffd000', 16);
          return;
        } else if (e.code === 'KeyK') {
          this.bricks.forEach(b => { if (!b.destroyed) this.destroyMonster(b); });
          return;
        } else if (e.code === 'KeyB') {
          this.spawnBossEvent();
          return;
        } else if (e.code === 'KeyH') {
          this.hp = this.maxHp;
          this.updateHUD();
          window.particleSystem.addFloatingText(this.paddle.x + this.paddle.width/2, this.paddle.y - 20, 'FULL HEAL!', '#00ff66', 16);
          return;
        } else if (e.code === 'KeyT') {
          this.godMode = !this.godMode;
          window.particleSystem.addFloatingText(this.paddle.x + this.paddle.width/2, this.paddle.y - 20, this.godMode ? '🛡️ GOD MODE ON' : 'GOD MODE OFF', '#ff0055', 16);
          const godBtn = document.getElementById('debug-btn-god');
          if (godBtn) godBtn.classList.toggle('active-god', this.godMode);
          return;
        } else if (e.code === 'KeyN') {
          this.bricks = [];
          this.checkWaveClear();
          return;
        } else if (e.code === 'KeyR') {
          this.burstCooldown = 0;
          window.particleSystem.addFloatingText(this.paddle.x + this.paddle.width/2, this.paddle.y - 20, 'BURST READY!', '#00f0ff', 16);
          return;
        }
      }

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

    // ポインター（マウス / タッチ）位置のスケール変換
    const updatePointerPos = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const scaleX = this.canvas.width / rect.width;
      const scaleY = this.canvas.height / rect.height;
      this.mouseX = (e.clientX - rect.left) * scaleX;
      this.mouseY = (e.clientY - rect.top) * scaleY;
    };

    this.canvas.addEventListener('pointermove', updatePointerPos);
    this.canvas.addEventListener('pointerdown', (e) => {
      window.soundManager.init();
      updatePointerPos(e);
      if (this.state === 'PLAYING') {
        this.burstLaunch();
      }
    });

    this.canvas.addEventListener('pointerleave', () => {
      this.mouseX = null;
      this.mouseY = null;
    });

    this.canvas.addEventListener('pointerup', () => {
      // タッチ終了時も座標クリアはせず滑らかに保持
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
    if (this.shareXBtn) {
      this.shareXBtn.addEventListener('click', () => this.shareOnX());
    }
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
    this.expToNext = 260; // 序盤の育成をじっくり楽しめるよう大幅適正化

    this.totalKills = 0;
    this.killsSinceLastBoss = 0;
    this.killsForNextBoss = 50; // 初回は50体撃破でボス出現

    const extraHp = (this.savedTownUpgrades['TOWN_BASE_HP'] || 0) * 20;
    this.maxHp = 100 + extraHp;
    this.hp = this.maxHp;

    const extraDmg = (this.savedTownUpgrades['TOWN_BASE_DAMAGE'] || 0) * 0.15;
    this.damageMultiplier = 1.0 + extraDmg;

    const extraGoldRate = (this.savedTownUpgrades['TOWN_GOLD_GAIN'] || 0) * 0.20;
    this.goldMultiplier = 1.0 + extraGoldRate;

    const burstCdReduction = (this.savedTownUpgrades['TOWN_BURST_CD'] || 0) * 0.10;
    this.burstCooldownMultiplier = Math.max(0.3, 1.0 - burstCdReduction);
    this.maxBurstCooldown = Math.max(35, Math.floor(150 * this.burstCooldownMultiplier));

    const extraStartBalls = this.savedTownUpgrades['TOWN_START_BALLS'] || 0;
    this.ballDeck = ['NORMAL'];
    for (let i = 0; i < extraStartBalls; i++) {
      this.ballDeck.push('NORMAL');
    }

    this.ballLevels = { NORMAL: 1 };
    this.relicLevels = {};

    this.critChance = 0.05;
    this.autoShootInterval = 90;
    this.autoShootTimer = 0;
    this.burstCooldown = 0;

    this.paddle.reset();
    this.balls = [];
    this.enemyProjectiles = [];
    this.bossReinforcementTimer = 160;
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

  // デッキスロットの描画（最大3枠固定表示：アイコン + レベルバッジ + 空きスロット）
  renderDeckSlots() {
    const counts = {};
    this.ballDeck.forEach(id => {
      counts[id] = (counts[id] || 0) + 1;
    });

    let html = '';
    let renderedCount = 0;
    for (const [id, count] of Object.entries(counts)) {
      const cfg = BALL_DEFINITIONS[id] || BALL_DEFINITIONS.NORMAL;
      const lvl = this.ballLevels[id] || 1;
      const lvlStr = lvl >= 10 ? '★MAX' : `Lv.${lvl}`;
      html += `
        <div class="deck-ball-tag" style="border-color:${cfg.color}; color:${cfg.color}" title="${cfg.name} (${lvlStr})">
          <span>${cfg.icon}</span>
          <span class="count">${lvlStr}${count > 1 ? ` x${count}` : ''}</span>
        </div>
      `;
      renderedCount++;
    }

    // 残りの空きスロット（最大3枠）
    for (let i = renderedCount; i < 3; i++) {
      html += `<div class="deck-ball-tag empty-slot" title="空きボールスロット (${i+1}/3)"><span>🔮</span><span class="count">空き</span></div>`;
    }

    this.deckSlots.innerHTML = html;
  }

  // 遺物スロットの描画（最大3枠固定表示：アイコン + レベルバッジ + 空きスロット）
  renderAccessorySlots() {
    if (!this.accessorySlots) return;
    let html = '';
    let renderedCount = 0;
    for (const [id, lvl] of Object.entries(this.relicLevels)) {
      if (lvl > 0) {
        const def = RELIC_DEFINITIONS[id];
        const lvlStr = lvl >= 10 ? '★MAX' : `Lv.${lvl}`;
        html += `
          <div class="relic-tag" title="${def.name} (${lvlStr})">
            <span>${def.icon}</span>
            <span class="count" style="margin-left:2px; font-size:0.6rem; color:var(--neon-gold);">${lvlStr}</span>
          </div>
        `;
        renderedCount++;
      }
    }

    // 残りの空きスロット（最大3枠）
    for (let i = renderedCount; i < 3; i++) {
      html += `<div class="relic-tag empty-slot" title="空きレリックスロット (${i+1}/3)"><span>💍</span><span class="count" style="margin-left:2px; font-size:0.6rem; color:#666;">空き</span></div>`;
    }

    this.accessorySlots.innerHTML = html;
  }

  upgradeBall(typeId) {
    const curLvl = this.ballLevels[typeId] || 0;
    if (curLvl === 0) {
      this.ballLevels[typeId] = 1;
      this.ballDeck.push(typeId);
    } else if (curLvl < 10) {
      this.ballLevels[typeId] = curLvl + 1;
    }
    this.renderDeckSlots();
    const newLvl = this.ballLevels[typeId];
    const lvlText = newLvl >= 10 ? '★Lv.10 MAX' : `Lv.${newLvl}`;
    window.particleSystem.addFloatingText(
      this.canvas.width / 2,
      this.canvas.height / 2,
      `+ ${BALL_DEFINITIONS[typeId].name} ${lvlText}!`,
      BALL_DEFINITIONS[typeId].color,
      22
    );
  }

  upgradeRelic(id) {
    const curLvl = this.relicLevels[id] || 0;
    this.relicLevels[id] = Math.min(10, curLvl + 1);
    this.renderAccessorySlots();

    const def = RELIC_DEFINITIONS[id];
    const newLvl = this.relicLevels[id];
    const lvlText = newLvl >= 10 ? '★Lv.10 MAX' : `Lv.${newLvl}`;
    window.particleSystem.addFloatingText(
      this.canvas.width / 2,
      this.canvas.height / 2,
      `+ 遺物強化: ${def.name} ${lvlText}!`,
      '#ffd000',
      22
    );
  }

  getRelicLevel(id) {
    return this.relicLevels[id] || 0;
  }

  // 敵機のランダム配置＆上部スポーン
  spawnWave(waveNum) {
    this.bricks = [];
    const count = 18 + Math.min(22, waveNum * 3);
    const normalSpeciesList = ['SLIME', 'BAT', 'GOLEM', 'EYE'];

    for (let i = 0; i < count; i++) {
      // 画面横幅内でランダムに散らばる配置
      const bx = 30 + Math.random() * (this.canvas.width - 120);
      const targetY = 35 + (i % 6) * 32 + (Math.random() - 0.5) * 14;

      let species = normalSpeciesList[Math.floor(Math.random() * normalSpeciesList.length)];
      let type = 'NORMAL';
      let sizeCategory = 'NORMAL';
      let bw = 52;
      let bh = 22;
      let hp = 30 + (waveNum - 1) * 18;

      const rand = Math.random();
      if (rand < 0.30) {
        sizeCategory = 'MINI';
        bw = 36;
        bh = 16;
      } else if (rand > 0.82) {
        sizeCategory = 'LARGE';
        bw = 72;
        bh = 26;
        hp = Math.round(hp * 1.5);
      }

      if (Math.random() < 0.12 + waveNum * 0.015) {
        type = 'ELITE';
        species = 'SKULL';
        sizeCategory = 'LARGE';
        bw = 76;
        bh = 28;
      }

      const brick = new MonsterBrick(bx, targetY, bw, bh, hp, type, species, sizeCategory, waveNum);
      this.bricks.push(brick);
    }

    window.particleSystem.addFloatingText(
      this.canvas.width / 2,
      this.canvas.height / 2 - 30,
      `WAVE ${waveNum}`,
      '#ffd000',
      32
    );
  }

  // ボス襲来召喚イベント（多様なボスのバリエーション）
  spawnBossEvent(forcedSpecies = null) {
    const bossVariations = [
      { species: 'DRAGON', name: '深淵竜 ドラゴンロード', icon: '🐲', color: '#ff3344', width: 130, height: 38, baseHp: 320, hpPerWave: 120 },
      { species: 'KRAKEN', name: '深淵の巨妖 クラーケン', icon: '🐙', color: '#0284c7', width: 110, height: 46, baseHp: 380, hpPerWave: 130 },
      { species: 'SKULL_KING', name: '死霊王 ネクロロード', icon: '💀', color: '#9333ea', width: 105, height: 36, baseHp: 280, hpPerWave: 110 },
      { species: 'ELDER_EYE', name: '全知の虚無神 アビス・アイ', icon: '👁️', color: '#ea580c', width: 120, height: 46, baseHp: 340, hpPerWave: 125 },
      { species: 'TITAN', name: '古代機神 ゴーレム・コロッサス', icon: '🤖', color: '#16a34a', width: 140, height: 42, baseHp: 460, hpPerWave: 150 }
    ];

    let bossData = null;
    if (forcedSpecies) {
      bossData = bossVariations.find(b => b.species === forcedSpecies) || bossVariations[0];
    } else {
      bossData = bossVariations[Math.floor(Math.random() * bossVariations.length)];
    }

    window.soundManager.bossWarning();
    window.particleSystem.addShake(16);
    window.particleSystem.addFloatingText(
      this.canvas.width / 2,
      this.canvas.height / 2 - 40,
      `⚠️ WARNING! ${bossData.icon} ${bossData.name} ARRIVES!`,
      bossData.color,
      24
    );

    const bx = (this.canvas.width - bossData.width) / 2;
    const targetY = 58;
    const bossHp = bossData.baseHp + this.wave * bossData.hpPerWave;
    const boss = new MonsterBrick(bx, targetY, bossData.width, bossData.height, bossHp, 'BOSS', bossData.species, 'GIANT', this.wave);
    boss.name = bossData.name;
    this.bricks.push(boss);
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
    const lvl = this.ballLevels[chosenType] || 1;
    const ball = new Ball(this.paddle.x + this.paddle.width / 2, this.paddle.y - 8, chosenType, false, lvl);

    const angleOffset = (Math.random() - 0.5) * 0.6;
    const vx = Math.sin(angleOffset) * ball.speed + this.paddle.vx * 0.2;
    const vy = -Math.cos(angleOffset) * ball.speed;

    ball.launch(vx, vy);
    this.balls.push(ball);
    window.soundManager.ballHit();
  }

  burstLaunch() {
    // クールダウン中は発射不可（連打防止）
    if (this.burstCooldown > 0) {
      window.soundManager.ballHit();
      const remainSec = (this.burstCooldown / 60).toFixed(1);
      window.particleSystem.addFloatingText(
        this.paddle.x + this.paddle.width / 2,
        this.paddle.y - 18,
        `⏳ CHARGING... (${remainSec}s)`,
        '#ffd000',
        13
      );
      return;
    }

    // 連射速度パッシブや強化によるクールダウン短縮
    const rateFactor = (this.autoShootInterval / 90);
    this.burstCooldown = Math.max(45, Math.floor(this.maxBurstCooldown * rateFactor));

    window.soundManager.burstLaunch();
    window.particleSystem.addShake(4);
    window.particleSystem.addFloatingText(
      this.paddle.x + this.paddle.width / 2,
      this.paddle.y - 20,
      '⚡ BURST LAUNCH!',
      '#00f0ff',
      16
    );

    this.ballDeck.forEach((typeId, idx) => {
      setTimeout(() => {
        const lvl = this.ballLevels[typeId] || 1;
        const ball = new Ball(this.paddle.x + this.paddle.width / 2, this.paddle.y - 8, typeId, false, lvl);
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
      this.expToNext = Math.floor(this.expToNext * 1.32 + 50);
      this.triggerLevelUp();
    }

    this.updateHUD();
  }

  // レベルアップ3択カード生成（最大Lv.10対応 ＆ ボール・レリック各最大3種所持枠制限）
  triggerLevelUp() {
    this.state = 'LEVELUP';
    window.soundManager.levelUp();

    const candidateCards = [];

    // 所持済みのボール種別（Lv > 0）
    const ownedBalls = Object.keys(this.ballLevels).filter(id => (this.ballLevels[id] || 0) > 0);
    const canAddNewBall = ownedBalls.length < 3;

    // 1. ボール候補 (Lv.10まで & 最大3種まで所持制限)
    Object.keys(BALL_DEFINITIONS).forEach(id => {
      const curLvl = this.ballLevels[id] || 0;
      // 既に3種所持している場合は、所持済みボールのみ出現（4種目以降は出ない）
      if (curLvl === 0 && !canAddNewBall) return;

      if (curLvl < 10) {
        const nextLvl = curLvl + 1;
        const def = BALL_DEFINITIONS[id];
        const lvlBadge = curLvl === 0 ? '新規獲得 [Lv.1]' : (nextLvl === 10 ? '[★Lv.10 MAX]' : `[Lv.${curLvl} → Lv.${nextLvl}]`);
        candidateCards.push({
          id: `BALL_${id}`,
          type: 'BALL',
          title: `${def.icon} ${def.name} ${lvlBadge}`,
          icon: def.icon,
          rarity: def.rarity,
          desc: def.desc(nextLvl),
          apply: (game) => game.upgradeBall(id)
        });
      }
    });

    // 所持済みのレリック種別（Lv > 0）
    const ownedRelics = Object.keys(this.relicLevels).filter(id => (this.relicLevels[id] || 0) > 0);
    const canAddNewRelic = ownedRelics.length < 3;

    // 2. 遺物・レリック候補 (Lv.10まで & 最大3種まで所持制限)
    Object.keys(RELIC_DEFINITIONS).forEach(id => {
      const curLvl = this.relicLevels[id] || 0;
      // 既に3種所持している場合は、所持済みレリックのみ出現（4種目以降は出ない）
      if (curLvl === 0 && !canAddNewRelic) return;

      if (curLvl < 10) {
        const nextLvl = curLvl + 1;
        const def = RELIC_DEFINITIONS[id];
        const lvlBadge = curLvl === 0 ? '新規獲得 [Lv.1]' : (nextLvl === 10 ? '[★Lv.10 MAX]' : `[Lv.${curLvl} → Lv.${nextLvl}]`);
        candidateCards.push({
          id: `RELIC_${id}`,
          type: 'RELIC',
          title: `${def.icon} ${def.name} ${lvlBadge}`,
          icon: def.icon,
          rarity: def.rarity,
          desc: def.desc(nextLvl),
          apply: (game) => game.upgradeRelic(id)
        });
      }
    });

    // 3. パッシブ候補
    PASSIVE_CARDS.forEach(c => candidateCards.push(c));

    const shuffled = [...candidateCards].sort(() => 0.5 - Math.random());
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
        let damage = ball.config.baseDamage * this.damageMultiplier * critMultiplier;

        // アイアンボールLv3の攻撃力1.5倍
        if (ball.typeId === 'NORMAL' && ball.level >= 3) {
          damage *= 1.5;
        }

        // フロストLv3の凍結時被ダメ35%UP
        if (brick.frozenTicks > 0 && this.ballLevels['ICE'] >= 3) {
          damage *= 1.35;
        }

        const isDead = brick.takeDamage(damage, isCrit);

        // 業火のタリスマン
        const talismanLvl = this.getRelicLevel('RELIC_TALISMAN');
        if (talismanLvl > 0) {
          const talismanChance = talismanLvl === 1 ? 0.20 : (talismanLvl === 2 ? 0.35 : 0.50);
          if (Math.random() < talismanChance) {
            brick.applyStatus('BURN', 150);
            window.particleSystem.createExplosionParticles(brick.x + brick.width/2, brick.y + brick.height/2, '#ff5500', 8);
          }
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
    const lvl = ball.level || 1;

    if (typeId === 'LIGHTNING') {
      window.soundManager.lightningShock();
      let chains = lvl >= 8 ? 5 : (lvl >= 5 ? 4 : (lvl >= 2 ? 3 : 2));
      let lastX = hitBrick.x + hitBrick.width / 2;
      let lastY = hitBrick.y + hitBrick.height / 2;
      const dmgMult = 0.7 + lvl * 0.08;

      this.bricks.forEach(other => {
        if (!other.destroyed && other !== hitBrick && chains > 0) {
          const dist = Math.hypot(lastX - (other.x + other.width / 2), lastY - (other.y + other.height / 2));
          if (dist < 140) {
            chains--;
            const chainDmg = ball.config.baseDamage * dmgMult * this.damageMultiplier;
            const isDead = other.takeDamage(chainDmg, false);
            window.particleSystem.addLightning(lastX, lastY, other.x + other.width / 2, other.y + other.height / 2, '#00f0ff');
            if (isDead) this.destroyMonster(other);
          }
        }
      });
    } else if (typeId === 'FIRE' || typeId === 'BOMB') {
      window.soundManager.explosion();
      let radius = typeId === 'BOMB' ? (80 + lvl * 6) : (45 + lvl * 4);
      const bx = hitBrick.x + hitBrick.width / 2;
      const by = hitBrick.y + hitBrick.height / 2;

      window.particleSystem.createShockwave(bx, by, ball.config.color, radius);
      window.particleSystem.createExplosionParticles(bx, by, ball.config.color, 16);
      window.particleSystem.addShake(typeId === 'BOMB' ? 8 : 4);

      this.bricks.forEach(other => {
        if (!other.destroyed) {
          const dist = Math.hypot(bx - (other.x + other.width / 2), by - (other.y + other.height / 2));
          if (dist <= radius) {
            const splashDmg = ball.config.baseDamage * (0.6 + lvl * 0.05) * this.damageMultiplier;
            const isDead = other.takeDamage(splashDmg, false);
            other.applyStatus('BURN', 120 + lvl * 15);
            if (isDead) this.destroyMonster(other);
          }
        }
      });
    } else if (typeId === 'ICE') {
      window.soundManager.freeze();
      hitBrick.applyStatus('FREEZE', 180 + lvl * 25);
    } else if (typeId === 'POISON') {
      window.soundManager.poison();
      hitBrick.applyStatus('POISON', 150 + lvl * 15);
    } else if (typeId === 'MULTI') {
      const splitCount = lvl >= 8 ? 4 : (lvl >= 5 ? 3 : (lvl >= 2 ? 2 : 1));
      for (let m = 0; m < splitCount; m++) {
        const sub = new Ball(ball.x, ball.y, 'NORMAL', true, lvl);
        const ang = (Math.random() - 0.5) * 2;
        sub.launch(Math.sin(ang) * 6.5, -Math.cos(ang) * 6.5);
        this.balls.push(sub);
      }
    }
  }

  destroyMonster(brick) {
    brick.destroyed = true;
    this.totalKills++;
    this.killsSinceLastBoss++;

    // 基本スコア加算
    this.score += Math.round(brick.maxHp * 2);

    // 一定数撃破ボーナス（10体ごと、25体ごと、50体ごと）
    if (this.totalKills % 10 === 0) {
      const bonusScore = 1500 + this.totalKills * 50;
      this.score += bonusScore;
      window.soundManager.levelUp();
      window.particleSystem.addFloatingText(
        this.canvas.width / 2,
        this.canvas.height / 2 - 10,
        `🎯 ${this.totalKills} KILLS BONUS! +${bonusScore} PTS!`,
        '#00f0ff',
        22
      );
    }

    // GOLD計算（王冠レリック倍率反映）
    const crownLvl = this.getRelicLevel('RELIC_CROWN');
    const crownMult = 1.0 + crownLvl * 0.12;
    const gainedGold = Math.round(brick.goldReward * this.goldMultiplier * crownMult);
    this.gold += gainedGold;

    // 吸血の牙（吸血回復効果）
    const vampLvl = this.getRelicLevel('RELIC_VAMPIRE');
    if (vampLvl > 0) {
      const vampChance = 0.05 + vampLvl * 0.03;
      const healAmt = vampLvl >= 8 ? 2 : 1;
      if (Math.random() < vampChance && this.hp < this.maxHp) {
        this.hp = Math.min(this.maxHp, this.hp + healAmt);
        window.particleSystem.addFloatingText(this.paddle.x + this.paddle.width/2, this.paddle.y - 15, `+${healAmt} HP`, '#00ff66', 13);
      }
    }

    // ポイズンLv10 MAX: 撃破時周囲感染毒
    if (this.ballLevels['POISON'] >= 10) {
      this.bricks.forEach(other => {
        if (!other.destroyed) {
          const d = Math.hypot(brick.x - other.x, brick.y - other.y);
          if (d < 90) other.applyStatus('POISON', 200);
        }
      });
    }

    this.expGems.push(new ExpGem(brick.x + brick.width / 2, brick.y + brick.height / 2, brick.expReward));

    window.particleSystem.createExplosionParticles(
      brick.x + brick.width / 2, brick.y + brick.height / 2, brick.color, 12
    );

    // 一定数撃破でボス出現イベント！（出現ごとに次回までの必要キル数を+15体ずつ増加しテンポ最適化）
    if (this.killsSinceLastBoss >= this.killsForNextBoss) {
      this.killsSinceLastBoss = 0;
      this.killsForNextBoss += 15;
      this.spawnBossEvent();
    }

    this.updateHUD();
  }

  // ボス戦中の増援モブスポーン
  spawnMinionReinforcements(count = 2) {
    const normalSpeciesList = ['SLIME', 'BAT', 'GOLEM', 'EYE'];
    for (let i = 0; i < count; i++) {
      const bx = 40 + Math.random() * (this.canvas.width - 120);
      const targetY = 70 + Math.random() * 80;
      const species = normalSpeciesList[Math.floor(Math.random() * normalSpeciesList.length)];
      const minion = new MonsterBrick(bx, targetY, 44, 20, 30 + this.wave * 12, 'NORMAL', species, 'MINI');
      this.bricks.push(minion);
    }
  }

  updateMonsters() {
    const chronoLvl = this.getRelicLevel('RELIC_CHRONO');
    const chronoFactor = Math.max(0.55, 1.0 - chronoLvl * 0.045);
    let breachedDamage = 0;

    // ボス戦中の増援スポーンチェック
    const hasBoss = this.bricks.some(b => !b.destroyed && b.type === 'BOSS');
    if (hasBoss) {
      if (!this.bossReinforcementTimer) this.bossReinforcementTimer = 160;
      this.bossReinforcementTimer--;
      if (this.bossReinforcementTimer <= 0) {
        this.bossReinforcementTimer = 160; // 約2.6秒ごとに2体増援
        this.spawnMinionReinforcements(2);
      }
    }

    for (let i = 0; i < this.bricks.length; i++) {
      const brick = this.bricks[i];
      if (brick.destroyed) continue;

      // パドル情報と敵弾配列を渡して射撃更新
      brick.update(chronoFactor, this.paddle, this.enemyProjectiles);

      // 状態異常（燃焼・毒）による死亡を検知し確実にジェムをドロップ
      if (brick.pendingKilled || brick.hp <= 0) {
        brick.pendingKilled = false;
        this.destroyMonster(brick);
        continue;
      }

      // 防衛突破判定（自機のY座標または画面下部）
      if (brick.y + brick.height >= this.paddle.y && brick.y + brick.height <= this.paddle.y + this.paddle.height + 15) {
        // パドルと直接接触
        brick.destroyed = true;
        let dmg = 15;
        const aegisLvl = this.getRelicLevel('RELIC_AEGIS');
        const cut = Math.min(0.65, aegisLvl * 0.06);
        dmg = Math.max(1, Math.round(dmg * (1.0 - cut)));
        breachedDamage += dmg;
      } else if (brick.y + brick.height >= this.canvas.height - 10) {
        // 最下部防衛線突破
        brick.destroyed = true;
        let dmg = 20;
        const aegisLvl = this.getRelicLevel('RELIC_AEGIS');
        const cut = Math.min(0.65, aegisLvl * 0.06);
        dmg = Math.max(1, Math.round(dmg * (1.0 - cut)));
        breachedDamage += dmg;
      }
    }

    if (breachedDamage > 0 && !this.godMode) {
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

  // 敵の飛び道具（弾幕）の更新・ボールとの相殺・パドル被弾判定
  updateEnemyProjectiles() {
    for (let i = this.enemyProjectiles.length - 1; i >= 0; i--) {
      const proj = this.enemyProjectiles[i];
      const result = proj.update(this.paddle, this.canvas.width, this.canvas.height);

      // 自機オーブ（ボール）との衝突相殺判定（※相殺不能弾 isUnstoppable は相殺されない！）
      if (!proj.isUnstoppable) {
        for (let b = 0; b < this.balls.length; b++) {
          const ball = this.balls[b];
          const dist = Math.hypot(ball.x - proj.x, ball.y - proj.y);
          if (dist <= ball.radius + proj.radius) {
            proj.destroyed = true;
            window.soundManager.ballHit();
            window.particleSystem.createShockwave(proj.x, proj.y, '#00f0ff', 20);
            window.particleSystem.addFloatingText(proj.x, proj.y - 8, '✨ CANCELLED!', '#00f0ff', 11);
            break;
          }
        }
      }

      // パドル直撃被弾判定
      if (result === 'hit_paddle') {
        let dmg = proj.damage;
        const aegisLvl = this.getRelicLevel('RELIC_AEGIS');
        const cut = Math.min(0.65, aegisLvl * 0.06);
        dmg = Math.max(1, Math.round(dmg * (1.0 - cut)));

        if (!this.godMode) {
          this.hp -= dmg;
          window.soundManager.paddleDamage();
          window.particleSystem.addShake(proj.isMeteor ? 14 : 7);
          window.particleSystem.createExplosionParticles(proj.x, proj.y, proj.color, 10);
          window.particleSystem.addFloatingText(this.paddle.x + this.paddle.width / 2, this.paddle.y - 15, `-${dmg} HP!`, '#ff0055', 16);
          this.updateHUD();

          if (this.hp <= 0) {
            this.handleGameOver();
          }
        } else {
          window.particleSystem.addFloatingText(this.paddle.x + this.paddle.width / 2, this.paddle.y - 15, '🛡️ BLOCKED!', '#00f0ff', 14);
        }
      }

      if (proj.destroyed) {
        this.enemyProjectiles.splice(i, 1);
      }
    }
  }

  checkWaveClear() {
    const aliveBricks = this.bricks.filter(b => !b.destroyed);
    if (aliveBricks.length === 0 && this.state === 'PLAYING') {
      const bonusGold = 15 + this.wave * 8;
      const crownLvl = this.getRelicLevel('RELIC_CROWN');
      const crownMult = 1.0 + crownLvl * 0.12;
      this.gold += Math.round(bonusGold * this.goldMultiplier * crownMult);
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

  shareOnX() {
    const text = `🎮【ORB x PIT - 深淵の魔球サバイバー】で深淵モンスターを撃退！\n` +
                 `━━━━━━━━━━━━━━━━━\n` +
                 `⚔️ 到達WAVE: ${this.wave}\n` +
                 `🎯 最終スコア: ${this.score.toLocaleString()} PTS\n` +
                 `💰 獲得GOLD: ${this.gold}G\n` +
                 `⭐ 最終レベル: Lv.${this.level}\n` +
                 `━━━━━━━━━━━━━━━━━\n` +
                 `#ORBxPIT #深淵の魔球サバイバー #ブラウザゲーム #ローグライト`;
    const url = window.location.origin + window.location.pathname;
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    window.open(tweetUrl, '_blank', 'width=600,height=450');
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
    // バーストクールダウンのカウントダウン
    if (this.burstCooldown > 0) {
      this.burstCooldown--;
    }

    // 自機移動更新（前後左右2D）
    this.paddle.update(this.keys, this.mouseX, this.mouseY);
    this.updateAutoShooter();
    this.updateMonsters();
    this.updateEnemyProjectiles();

    for (let i = this.balls.length - 1; i >= 0; i--) {
      const ball = this.balls[i];
      ball.update(this.paddle, this.canvas.width, this.canvas.height);

      this.checkBallMonsterCollisions(ball);

      if (ball.y - ball.radius > this.canvas.height + 20) {
        this.balls.splice(i, 1);
      }
    }

    const magnetLvl = this.getRelicLevel('RELIC_MAGNET');
    const magnetMultiplier = 1.0 + magnetLvl * 0.4;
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

    // デバッグHUDの更新
    if (this.isDebug) {
      this.updateDebugStats();
    }
  }

  draw() {
    const shake = window.particleSystem.getShakeOffset();

    this.ctx.save();
    this.ctx.translate(shake.x, shake.y);

    this.ctx.fillStyle = '#060812';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.drawPitGrid();

    this.bricks.forEach(b => b.draw(this.ctx));
    this.enemyProjectiles.forEach(p => p.draw(this.ctx));
    this.expGems.forEach(g => g.draw(this.ctx));
    this.balls.forEach(b => b.draw(this.ctx));
    this.paddle.draw(this.ctx);

    // バーストチャージゲージ（自機直下）の描画
    this.drawBurstGauge();

    window.particleSystem.draw(this.ctx);

    this.ctx.restore();
  }

  // バーストチャージゲージの描画
  drawBurstGauge() {
    if (this.state !== 'PLAYING') return;
    this.ctx.save();

    const gx = this.paddle.x;
    const gy = this.paddle.y + this.paddle.height + 5;
    const gw = this.paddle.width;
    const gh = 3;

    if (this.burstCooldown > 0) {
      const progress = 1 - (this.burstCooldown / this.maxBurstCooldown);
      this.ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
      this.ctx.fillRect(gx, gy, gw, gh);
      this.ctx.fillStyle = '#ffd000';
      this.ctx.shadowBlur = 6;
      this.ctx.shadowColor = '#ffd000';
      this.ctx.fillRect(gx, gy, gw * progress, gh);
    } else {
      // READY 発光表示
      this.ctx.fillStyle = '#00f0ff';
      this.ctx.shadowBlur = 8;
      this.ctx.shadowColor = '#00f0ff';
      this.ctx.fillRect(gx, gy, gw, gh);

      this.ctx.font = '600 9px Orbitron, sans-serif';
      this.ctx.textAlign = 'center';
      this.ctx.fillStyle = 'rgba(0, 240, 255, 0.85)';
      this.ctx.fillText('⚡ BURST READY', this.paddle.x + this.paddle.width / 2, gy + 12);
    }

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

  // デバッグ用：ボールレベルの直接変更（最大3種所持枠制限）
  setBallLevel(typeId, targetLvl) {
    targetLvl = Math.max(0, Math.min(10, targetLvl));
    const curKeys = Object.keys(this.ballLevels).filter(k => (this.ballLevels[k] || 0) > 0);

    if (targetLvl === 0) {
      delete this.ballLevels[typeId];
      this.ballDeck = this.ballDeck.filter(id => id !== typeId);
    } else {
      // 未所持の新規追加で既に3種所持している場合はブロック
      if (!this.ballLevels[typeId] && curKeys.length >= 3) {
        window.particleSystem.addFloatingText(
          this.canvas.width / 2,
          this.canvas.height / 2,
          '⚠️ ボール所持上限（最大3種）です！',
          '#ff3344',
          18
        );
        return;
      }
      this.ballLevels[typeId] = targetLvl;
      if (!this.ballDeck.includes(typeId)) {
        this.ballDeck.push(typeId);
      }
    }
    this.renderDeckSlots();
    this.renderDebugLevelEditor();
    this.updateHUD();
  }

  // デバッグ用：レリックレベルの直接変更（最大3種所持枠制限）
  setRelicLevel(id, targetLvl) {
    targetLvl = Math.max(0, Math.min(10, targetLvl));
    const curKeys = Object.keys(this.relicLevels).filter(k => (this.relicLevels[k] || 0) > 0);

    if (targetLvl === 0) {
      delete this.relicLevels[id];
    } else {
      // 未所持の新規追加で既に3種所持している場合はブロック
      if (!this.relicLevels[id] && curKeys.length >= 3) {
        window.particleSystem.addFloatingText(
          this.canvas.width / 2,
          this.canvas.height / 2,
          '⚠️ レリック所持上限（最大3種）です！',
          '#ffd000',
          18
        );
        return;
      }
      this.relicLevels[id] = targetLvl;
    }
    this.renderAccessorySlots();
    this.renderDebugLevelEditor();
    this.updateHUD();
  }

  renderDebugLevelEditor() {
    const ballContainer = document.getElementById('dbg-ball-editor-list');
    const relicContainer = document.getElementById('dbg-relic-editor-list');
    if (!ballContainer || !relicContainer) return;

    // ボール一覧
    let bHtml = '';
    Object.keys(BALL_DEFINITIONS).forEach(id => {
      const def = BALL_DEFINITIONS[id];
      const curLvl = this.ballLevels[id] || 0;
      bHtml += `
        <div class="dbg-editor-row">
          <span class="dbg-item-name" style="color:${def.color};">${def.icon} ${def.name.slice(0, 7)}</span>
          <button class="dbg-mini-btn" onclick="window.game.setBallLevel('${id}', ${(curLvl - 1)})">-</button>
          <span class="dbg-lvl-badge ${curLvl === 10 ? 'max' : (curLvl > 0 ? 'active' : '')}">${curLvl === 0 ? 'OFF' : (curLvl === 10 ? 'MAX' : `Lv.${curLvl}`)}</span>
          <button class="dbg-mini-btn" onclick="window.game.setBallLevel('${id}', ${(curLvl + 1)})">+</button>
        </div>
      `;
    });
    ballContainer.innerHTML = bHtml;

    // レリック一覧
    let rHtml = '';
    Object.keys(RELIC_DEFINITIONS).forEach(id => {
      const def = RELIC_DEFINITIONS[id];
      const curLvl = this.relicLevels[id] || 0;
      rHtml += `
        <div class="dbg-editor-row">
          <span class="dbg-item-name">${def.icon} ${def.name.slice(0, 7)}</span>
          <button class="dbg-mini-btn" onclick="window.game.setRelicLevel('${id}', ${(curLvl - 1)})">-</button>
          <span class="dbg-lvl-badge ${curLvl === 10 ? 'max' : (curLvl > 0 ? 'active' : '')}">${curLvl === 0 ? 'OFF' : (curLvl === 10 ? 'MAX' : `Lv.${curLvl}`)}</span>
          <button class="dbg-mini-btn" onclick="window.game.setRelicLevel('${id}', ${(curLvl + 1)})">+</button>
        </div>
      `;
    });
    relicContainer.innerHTML = rHtml;
  }

  // デバッグパネルの初期化とUI構築
  initDebugMode() {
    if (!this.debugPanel) return;
    this.debugPanel.classList.remove('hidden');

    this.debugPanel.innerHTML = `
      <div class="debug-header" id="debug-header">
        <span>🛠️ DEBUG PANEL</span>
        <span id="debug-toggle-icon">▼</span>
      </div>
      <div class="debug-content">
        <div class="debug-info">
          <span>FPS: <b id="dbg-fps">60</b></span>
          <span>BALLS: <b id="dbg-balls">0</b></span>
          <span>ENEMIES: <b id="dbg-enemies">0</b></span>
          <span>GEMS: <b id="dbg-gems">0</b></span>
        </div>
        <div class="debug-btn-grid">
          <button class="debug-btn" id="debug-btn-lvup">⚡ Lv UP (L)</button>
          <button class="debug-btn" id="debug-btn-gold">💰 +1000G (G)</button>
          <button class="debug-btn" id="debug-btn-kill">👾 Kill All (K)</button>
          <button class="debug-btn" id="debug-btn-boss">🐲 Boss (B)</button>
          <button class="debug-btn" id="debug-btn-heal">💖 Heal (H)</button>
          <button class="debug-btn" id="debug-btn-god">🛡️ GodMode (T)</button>
          <button class="debug-btn" id="debug-btn-wave">⏩ NextWave (N)</button>
          <button class="debug-btn" id="debug-btn-burst">⏱️ Burst (R)</button>
        </div>

        <div class="debug-section-title">🔮 BALL LEVEL EDITOR</div>
        <div class="dbg-editor-container" id="dbg-ball-editor-list"></div>

        <div class="debug-section-title" style="margin-top:6px;">💍 RELIC LEVEL EDITOR</div>
        <div class="dbg-editor-container" id="dbg-relic-editor-list"></div>
      </div>
    `;

    document.getElementById('debug-header').addEventListener('click', () => {
      this.debugPanel.classList.toggle('minimized');
      document.getElementById('debug-toggle-icon').textContent = this.debugPanel.classList.contains('minimized') ? '▲' : '▼';
    });

    document.getElementById('debug-btn-lvup').addEventListener('click', () => {
      this.gainExp(this.expToNext - this.exp);
    });
    document.getElementById('debug-btn-gold').addEventListener('click', () => {
      this.gold += 1000;
      this.updateHUD();
    });
    document.getElementById('debug-btn-kill').addEventListener('click', () => {
      this.bricks.forEach(b => { if (!b.destroyed) this.destroyMonster(b); });
    });
    document.getElementById('debug-btn-boss').addEventListener('click', () => {
      this.spawnBossEvent();
    });
    document.getElementById('debug-btn-heal').addEventListener('click', () => {
      this.hp = this.maxHp;
      this.updateHUD();
    });
    document.getElementById('debug-btn-god').addEventListener('click', (e) => {
      this.godMode = !this.godMode;
      e.target.classList.toggle('active-god', this.godMode);
    });
    document.getElementById('debug-btn-wave').addEventListener('click', () => {
      this.bricks = [];
      this.checkWaveClear();
    });
    document.getElementById('debug-btn-burst').addEventListener('click', () => {
      this.burstCooldown = 0;
    });

    this.renderDebugLevelEditor();
  }

  updateDebugStats() {
    const now = performance.now();
    const delta = now - this.lastFrameTime;
    this.lastFrameTime = now;
    if (delta > 0) {
      this.fps = Math.round(1000 / delta);
    }

    const fpsEl = document.getElementById('dbg-fps');
    const ballsEl = document.getElementById('dbg-balls');
    const enemiesEl = document.getElementById('dbg-enemies');
    const gemsEl = document.getElementById('dbg-gems');

    if (fpsEl) fpsEl.textContent = this.fps;
    if (ballsEl) ballsEl.textContent = this.balls.length;
    if (enemiesEl) enemiesEl.textContent = this.bricks.filter(b => !b.destroyed).length;
    if (gemsEl) gemsEl.textContent = this.expGems.length;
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
