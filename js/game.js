/**
 * ORB x PIT - Main Rogue-lite Game Engine
 */

// ボール定義（Lv1〜Lv3の強化仕様）
const BALL_DEFINITIONS = {
  NORMAL: {
    id: 'NORMAL',
    name: 'アイアンボール',
    icon: '⚪',
    color: '#f8fafc',
    rarity: 'common',
    desc: (lvl) => lvl === 1 ? '最下部で1回跳ね返る鉄壁バウンス。' : (lvl === 2 ? '最下部で2回跳ね返るように強化！' : '【MAX】最下部で無限バウンス＋基本攻撃力1.5倍！')
  },
  LIGHTNING: {
    id: 'LIGHTNING',
    name: 'ライトニングボール',
    icon: '⚡',
    color: '#00f0ff',
    rarity: 'rare',
    desc: (lvl) => lvl === 1 ? '衝突時に周囲3体に電撃連鎖。' : (lvl === 2 ? '連鎖数が5体に増加！' : '【MAX】連鎖数7体＋電撃ダメージ2倍！')
  },
  FIRE: {
    id: 'FIRE',
    name: 'ファイアボール',
    icon: '🔥',
    color: '#ff5500',
    rarity: 'rare',
    desc: (lvl) => lvl === 1 ? '着弾時に小爆発＆炎上ドット付与。' : (lvl === 2 ? '爆破範囲+40%＆炎上ダメージ強化！' : '【MAX】巨大爆破＆炎上持続2倍！')
  },
  ICE: {
    id: 'ICE',
    name: 'フロストボール',
    icon: '❄️',
    color: '#38bdf8',
    rarity: 'rare',
    desc: (lvl) => lvl === 1 ? '敵モンスターを凍結させ前進を足止め。' : (lvl === 2 ? '凍結時間が+50%延長！' : '【MAX】凍結中の敵へのダメージ+35%！')
  },
  POISON: {
    id: 'POISON',
    name: 'ポイズンボール',
    icon: '🧪',
    color: '#00ff66',
    rarity: 'rare',
    desc: (lvl) => lvl === 1 ? '猛毒を撒き散らし持続ダメージ。' : (lvl === 2 ? '毒ドットの発生速度が2倍！' : '【MAX】撃破時に周囲の敵へ毒を感染拡散！')
  },
  BOMB: {
    id: 'BOMB',
    name: 'メガボムボール',
    icon: '💣',
    color: '#ff0055',
    rarity: 'epic',
    desc: (lvl) => lvl === 1 ? '巨大爆破で広範囲を一撃粉砕。' : (lvl === 2 ? '爆破半径が1.5倍に超拡大！' : '【MAX】核爆発級の超巨大メガクラッシュ！')
  },
  VOID: {
    id: 'VOID',
    name: 'ヴォイドボール',
    icon: '🌀',
    color: '#c084fc',
    rarity: 'legendary',
    desc: (lvl) => lvl === 1 ? '深淵の力で敵を引き裂き貫通。' : (lvl === 2 ? '通過時に周囲の敵を激しく引き寄せる！' : '【MAX】ブラックホールで敵を一箇所に集約！')
  },
  MULTI: {
    id: 'MULTI',
    name: 'スプリットボール',
    icon: '🔮',
    color: '#ffe600',
    rarity: 'rare',
    desc: (lvl) => lvl === 1 ? '衝突時に子弾を2発分裂射出。' : (lvl === 2 ? '分裂数が3発に増加！' : '【MAX】分裂数4発＋子弾も敵を貫通！')
  }
};

// 遺物・レリック定義（Lv1〜Lv3の強化仕様）
const RELIC_DEFINITIONS = {
  RELIC_MAGNET: {
    id: 'RELIC_MAGNET',
    name: 'マグネットリング',
    icon: '🧲',
    rarity: 'rare',
    desc: (lvl) => lvl === 1 ? 'EXPジェムの吸引範囲と速度が2倍！' : (lvl === 2 ? '吸引範囲が3.5倍に拡大！' : '【MAX】全画面のジェムを瞬時に吸い寄せる！')
  },
  RELIC_VAMPIRE: {
    id: 'RELIC_VAMPIRE',
    name: '吸血の牙',
    icon: '🩸',
    rarity: 'rare',
    desc: (lvl) => lvl === 1 ? '敵撃破時に15%の確率で拠点HP+1回復。' : (lvl === 2 ? '発動確率が25%に上昇！' : '【MAX】発動確率35%＋1回でHP+2回復！')
  },
  RELIC_AEGIS: {
    id: 'RELIC_AEGIS',
    name: 'イージスの大盾',
    icon: '🛡️',
    rarity: 'epic',
    desc: (lvl) => lvl === 1 ? '防衛ライン突破時の被ダメージ40%カット。' : (lvl === 2 ? '被ダメージを60%カットに強化！' : '【MAX】被ダメ75%カット＋到達敵を即座に吹き飛ばす！')
  },
  RELIC_CHRONO: {
    id: 'RELIC_CHRONO',
    name: '時の砂時計',
    icon: '⌛',
    rarity: 'rare',
    desc: (lvl) => lvl === 1 ? '敵全体の降下速度が常時25%遅延。' : (lvl === 2 ? '降下遅延が40%に強化！' : '【MAX】降下遅延55%＋敵の攻撃頻度低下！')
  },
  RELIC_CROWN: {
    id: 'RELIC_CROWN',
    name: '黄金の王冠',
    icon: '👑',
    rarity: 'rare',
    desc: (lvl) => lvl === 1 ? '撃破＆クリア時の獲得GOLDが+50%。' : (lvl === 2 ? '獲得GOLDが+100%（2倍）！' : '【MAX】獲得GOLDが+150%（2.5倍）！')
  },
  RELIC_TALISMAN: {
    id: 'RELIC_TALISMAN',
    name: '業火のタリスマン',
    icon: '🔥',
    rarity: 'epic',
    desc: (lvl) => lvl === 1 ? '全ボール衝突時に20%で炎上爆破。' : (lvl === 2 ? '発動確率が35%に上昇！' : '【MAX】発動確率50%＋全画面の炎上敵に誘爆！')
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
    this.state = 'TOWN';
    this.wave = 1;
    this.score = 0;
    this.gold = 0;
    this.level = 1;
    this.exp = 0;
    this.expToNext = 50;

    // キルカウントとボス進捗
    this.totalKills = 0;
    this.killsSinceLastBoss = 0;
    this.killsForNextBoss = 25; // 25体撃破ごとにボス襲来！

    // 戦闘ステータス
    this.maxHp = 100;
    this.hp = 100;
    this.damageMultiplier = 1.0;
    this.critChance = 0.05;
    this.goldMultiplier = 1.0;
    this.autoShootInterval = 90; // 初期レート約1.5秒に1発
    this.autoShootTimer = 0;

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

    this.totalKills = 0;
    this.killsSinceLastBoss = 0;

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

    this.ballLevels = { NORMAL: 1 };
    this.relicLevels = {};

    this.critChance = 0.05;
    this.autoShootInterval = 90;
    this.autoShootTimer = 0;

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

  // デッキスロットの描画（アイコン + レベルバッジ）
  renderDeckSlots() {
    const counts = {};
    this.ballDeck.forEach(id => {
      counts[id] = (counts[id] || 0) + 1;
    });

    let html = '';
    for (const [id, count] of Object.entries(counts)) {
      const cfg = BALL_DEFINITIONS[id] || BALL_DEFINITIONS.NORMAL;
      const lvl = this.ballLevels[id] || 1;
      const lvlStr = lvl >= 3 ? 'MAX' : `Lv.${lvl}`;
      html += `
        <div class="deck-ball-tag" style="border-color:${cfg.color}; color:${cfg.color}" title="${cfg.name} (${lvlStr})">
          <span>${cfg.icon}</span>
          <span class="count">${lvlStr}${count > 1 ? ` x${count}` : ''}</span>
        </div>
      `;
    }
    this.deckSlots.innerHTML = html;
  }

  // 遺物スロットの描画（アイコン + レベルバッジ）
  renderAccessorySlots() {
    if (!this.accessorySlots) return;
    let html = '';
    for (const [id, lvl] of Object.entries(this.relicLevels)) {
      if (lvl > 0) {
        const def = RELIC_DEFINITIONS[id];
        const lvlStr = lvl >= 3 ? 'MAX' : `Lv.${lvl}`;
        html += `
          <div class="relic-tag" title="${def.name} (${lvlStr})">
            <span>${def.icon}</span>
            <span class="count" style="margin-left:2px; font-size:0.6rem; color:var(--neon-gold);">${lvlStr}</span>
          </div>
        `;
      }
    }
    this.accessorySlots.innerHTML = html;
  }

  upgradeBall(typeId) {
    const curLvl = this.ballLevels[typeId] || 0;
    if (curLvl === 0) {
      this.ballLevels[typeId] = 1;
      this.ballDeck.push(typeId);
    } else if (curLvl < 3) {
      this.ballLevels[typeId] = curLvl + 1;
    }
    this.renderDeckSlots();
    const newLvl = this.ballLevels[typeId];
    window.particleSystem.addFloatingText(
      this.canvas.width / 2,
      this.canvas.height / 2,
      `+ ${BALL_DEFINITIONS[typeId].name} Lv.${newLvl}!`,
      BALL_DEFINITIONS[typeId].color,
      22
    );
  }

  upgradeRelic(id) {
    const curLvl = this.relicLevels[id] || 0;
    this.relicLevels[id] = Math.min(3, curLvl + 1);
    this.renderAccessorySlots();

    const def = RELIC_DEFINITIONS[id];
    const newLvl = this.relicLevels[id];
    window.particleSystem.addFloatingText(
      this.canvas.width / 2,
      this.canvas.height / 2,
      `+ 遺物強化: ${def.name} Lv.${newLvl}!`,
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

      const brick = new MonsterBrick(bx, targetY, bw, bh, hp, type, species, sizeCategory);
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

  // ボス襲来召喚イベント
  spawnBossEvent() {
    window.soundManager.bossWarning();
    window.particleSystem.addShake(15);
    window.particleSystem.addFloatingText(
      this.canvas.width / 2,
      this.canvas.height / 2 - 40,
      '⚠️ WARNING! BOSS APPROACHING!',
      '#ff0055',
      28
    );

    const bx = this.canvas.width / 2 - 60;
    const targetY = 60;
    const bossHp = 250 + this.wave * 120;
    const boss = new MonsterBrick(bx, targetY, 120, 36, bossHp, 'BOSS', 'DRAGON', 'GIANT');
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
    window.soundManager.burstLaunch();
    window.particleSystem.addShake(4);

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
      this.expToNext = Math.floor(this.expToNext * 1.35 + 20);
      this.triggerLevelUp();
    }

    this.updateHUD();
  }

  // レベルアップ3択カード生成（レベルシステム対応）
  triggerLevelUp() {
    this.state = 'LEVELUP';
    window.soundManager.levelUp();

    const candidateCards = [];

    // 1. ボール候補
    Object.keys(BALL_DEFINITIONS).forEach(id => {
      const curLvl = this.ballLevels[id] || 0;
      if (curLvl < 3) {
        const nextLvl = curLvl + 1;
        const def = BALL_DEFINITIONS[id];
        candidateCards.push({
          id: `BALL_${id}`,
          type: 'BALL',
          title: `${def.icon} ${def.name} ${curLvl === 0 ? '新規獲得' : `[Lv.${nextLvl}]`}`,
          icon: def.icon,
          rarity: def.rarity,
          desc: def.desc(nextLvl),
          apply: (game) => game.upgradeBall(id)
        });
      }
    });

    // 2. 遺物・レリック候補
    Object.keys(RELIC_DEFINITIONS).forEach(id => {
      const curLvl = this.relicLevels[id] || 0;
      if (curLvl < 3) {
        const nextLvl = curLvl + 1;
        const def = RELIC_DEFINITIONS[id];
        candidateCards.push({
          id: `RELIC_${id}`,
          type: 'RELIC',
          title: `${def.icon} ${def.name} ${curLvl === 0 ? '新規獲得' : `[Lv.${nextLvl}]`}`,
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
      let chains = lvl === 1 ? 3 : (lvl === 2 ? 5 : 7);
      let lastX = hitBrick.x + hitBrick.width / 2;
      let lastY = hitBrick.y + hitBrick.height / 2;
      const dmgMult = lvl >= 3 ? 1.6 : 0.8;

      this.bricks.forEach(other => {
        if (!other.destroyed && other !== hitBrick && chains > 0) {
          const dist = Math.hypot(lastX - (other.x + other.width / 2), lastY - (other.y + other.height / 2));
          if (dist < 150) {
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
      let radius = typeId === 'BOMB' ? (lvl === 1 ? 95 : (lvl === 2 ? 140 : 180)) : (lvl === 1 ? 55 : (lvl === 2 ? 80 : 110));
      const bx = hitBrick.x + hitBrick.width / 2;
      const by = hitBrick.y + hitBrick.height / 2;

      window.particleSystem.createShockwave(bx, by, ball.config.color, radius);
      window.particleSystem.createExplosionParticles(bx, by, ball.config.color, 16);
      window.particleSystem.addShake(typeId === 'BOMB' ? 9 : 4);

      this.bricks.forEach(other => {
        if (!other.destroyed) {
          const dist = Math.hypot(bx - (other.x + other.width / 2), by - (other.y + other.height / 2));
          if (dist <= radius) {
            const splashDmg = ball.config.baseDamage * (lvl >= 3 ? 1.0 : 0.7) * this.damageMultiplier;
            const isDead = other.takeDamage(splashDmg, false);
            other.applyStatus('BURN', lvl >= 3 ? 240 : 150);
            if (isDead) this.destroyMonster(other);
          }
        }
      });
    } else if (typeId === 'ICE') {
      window.soundManager.freeze();
      hitBrick.applyStatus('FREEZE', lvl === 1 ? 240 : (lvl === 2 ? 360 : 480));
    } else if (typeId === 'POISON') {
      window.soundManager.poison();
      hitBrick.applyStatus('POISON', lvl >= 2 ? 240 : 180);
    } else if (typeId === 'MULTI') {
      const splitCount = lvl === 1 ? 2 : (lvl === 2 ? 3 : 4);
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
    const crownMult = crownLvl === 1 ? 1.5 : (crownLvl === 2 ? 2.0 : (crownLvl >= 3 ? 2.5 : 1.0));
    const gainedGold = Math.round(brick.goldReward * this.goldMultiplier * crownMult);
    this.gold += gainedGold;

    // 吸血の牙（吸血回復効果）
    const vampLvl = this.getRelicLevel('RELIC_VAMPIRE');
    if (vampLvl > 0) {
      const vampChance = vampLvl === 1 ? 0.15 : (vampLvl === 2 ? 0.25 : 0.35);
      const healAmt = vampLvl >= 3 ? 2 : 1;
      if (Math.random() < vampChance && this.hp < this.maxHp) {
        this.hp = Math.min(this.maxHp, this.hp + healAmt);
        window.particleSystem.addFloatingText(this.paddle.x + this.paddle.width/2, this.paddle.y - 15, `+${healAmt} HP`, '#00ff66', 13);
      }
    }

    // ポイズンLv3: 周囲感染毒
    if (this.ballLevels['POISON'] >= 3) {
      this.bricks.forEach(other => {
        if (!other.destroyed) {
          const d = Math.hypot(brick.x - other.x, brick.y - other.y);
          if (d < 90) other.applyStatus('POISON', 180);
        }
      });
    }

    this.expGems.push(new ExpGem(brick.x + brick.width / 2, brick.y + brick.height / 2, brick.expReward));

    window.particleSystem.createExplosionParticles(
      brick.x + brick.width / 2, brick.y + brick.height / 2, brick.color, 12
    );

    // 一定数撃破でボス出現イベント！
    if (this.killsSinceLastBoss >= this.killsForNextBoss) {
      this.killsSinceLastBoss = 0;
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
    const chronoFactor = chronoLvl === 1 ? 0.75 : (chronoLvl === 2 ? 0.60 : (chronoLvl >= 3 ? 0.45 : 1.0));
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

      if (brick.y + brick.height >= this.paddle.y) {
        brick.destroyed = true;

        let dmg = 15;
        const aegisLvl = this.getRelicLevel('RELIC_AEGIS');
        if (aegisLvl === 1) dmg = Math.round(dmg * 0.6);
        else if (aegisLvl === 2) dmg = Math.round(dmg * 0.4);
        else if (aegisLvl >= 3) dmg = Math.round(dmg * 0.25);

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

  // 敵の飛び道具（弾幕）の更新・ボールとの相殺・パドル被弾判定
  updateEnemyProjectiles() {
    for (let i = this.enemyProjectiles.length - 1; i >= 0; i--) {
      const proj = this.enemyProjectiles[i];
      const result = proj.update(this.paddle, this.canvas.width, this.canvas.height);

      // 自機オーブ（ボール）との衝突相殺判定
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

      // パドル直撃被弾判定
      if (result === 'hit_paddle') {
        let dmg = proj.damage;
        const aegisLvl = this.getRelicLevel('RELIC_AEGIS');
        if (aegisLvl === 1) dmg = Math.round(dmg * 0.6);
        else if (aegisLvl === 2) dmg = Math.round(dmg * 0.4);
        else if (aegisLvl >= 3) dmg = Math.round(dmg * 0.25);

        this.hp -= dmg;
        window.soundManager.paddleDamage();
        window.particleSystem.addShake(proj.isMeteor ? 14 : 7);
        window.particleSystem.createExplosionParticles(proj.x, proj.y, proj.color, 10);
        window.particleSystem.addFloatingText(this.paddle.x + this.paddle.width / 2, this.paddle.y - 15, `-${dmg} HP!`, '#ff0055', 16);
        this.updateHUD();

        if (this.hp <= 0) {
          this.handleGameOver();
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
      const crownMult = crownLvl === 1 ? 1.5 : (crownLvl === 2 ? 2.0 : (crownLvl >= 3 ? 2.5 : 1.0));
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
    const magnetMultiplier = magnetLvl === 1 ? 2.0 : (magnetLvl === 2 ? 3.5 : (magnetLvl >= 3 ? 6.0 : 1.0));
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
    this.enemyProjectiles.forEach(p => p.draw(this.ctx));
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
