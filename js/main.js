/**
 * Main Game Controller — Xavier's Super Rooftop Run
 * -------------------------------------------------
 * - Clean state machine ('START' | 'PLAYING')
 * - Responsive High-DPI Canvas scaling for iPad, tablets, phones & desktops
 * - Tablet-first single-tap jump & mid-air double-jump + desktop Space/Up/Click
 * - Birthday Party Meter with 6-second BIRTHDAY BLAST! confetti & rainbow mode
 */

import { soundEngine } from './audio.js?v=28';
import {
  WORLD_HEIGHT,
  Player,
  Daisy,
  WorldSpawner,
  TapRipple,
  ComicPopup,
  getLevelConfig,
  rectsOverlap,
  spawnStarBurst,
  spawnSymbioteBurst,
  spawnWebBurst,
  spawnFireworks,
  spawnConfettiCannon,
} from './entities.js?v=30';
import {
  GameRenderer,
  drawCharacterCardPreview,
  drawBadgeCanvas,
  preloadSprites,
} from './renderer.js?v=30';
import {
  loadLeaderboard,
  recordHighScore,
  saveLeaderboardEntry,
} from './leaderboard.js?v=19';

const BASE_SPEED = 335;
const PARTY_DURATION = 6.0;
const DAISY_RIDE_DURATION = 30.0;

/**
 * Computes a live Countdown to Christmas using the user's local device date/time.
 */
function getChristmasCountdownInfo(now = new Date()) {
  const year = now.getFullYear();
  const month = now.getMonth(); // 0-indexed (11 = December)
  const date = now.getDate();

  if (month === 11 && date === 25) {
    return {
      isChristmasDay: true,
      pill: "IT'S CHRISTMAS DAY! MERRY CHRISTMAS!",
      hud: 'MERRY CHRISTMAS!',
      banner: '★ MERRY CHRISTMAS! ★',
    };
  }

  let target = new Date(year, 11, 25, 0, 0, 0, 0);
  if (now >= target) {
    target = new Date(year + 1, 11, 25, 0, 0, 0, 0);
  }
  const diffMs = Math.max(0, target.getTime() - now.getTime());
  const totalMins = Math.floor(diffMs / 60000);
  const days = Math.floor(totalMins / (60 * 24));
  const hours = Math.floor((totalMins % (60 * 24)) / 60);
  const mins = totalMins % 60;

  if (days === 0) {
    const hrsLabel = hours > 0 ? `${hours}H ${mins}M` : `${Math.max(1, mins)}M`;
    return {
      isChristmasDay: false,
      pill: `CHRISTMAS EVE — ${hrsLabel} TO CHRISTMAS!`,
      hud: `XMAS EVE · ${hrsLabel}!`,
      banner: `★ CHRISTMAS EVE — ${hrsLabel}! ★`,
    };
  }

  const dayWord = days === 1 ? 'DAY' : 'DAYS';
  return {
    isChristmasDay: false,
    pill: `${days} ${dayWord}, ${hours} HRS TO CHRISTMAS!`,
    hud: `${days} ${dayWord} TO CHRISTMAS!`,
    banner: `★ ${days} ${dayWord} TO CHRISTMAS! ★`,
  };
}

class SuperRooftopGame {
  constructor() {
    preloadSprites();
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');

    // UI Elements
    this.gameRoot = document.getElementById('gameRoot');
    this.startOverlay = document.getElementById('startOverlay');
    this.startRibbonText = document.getElementById('startRibbonText');
    this.startTitleMain = document.getElementById('startTitleMain');
    this.btnModeClassic = document.getElementById('btnModeClassic');
    this.btnModeChristmas = document.getElementById('btnModeChristmas');
    this.startChristmasCountdown = document.getElementById('startChristmasCountdown');
    this.startChristmasCountdownText = document.getElementById('startChristmasCountdownText');
    this.hudChristmasCountdown = document.getElementById('hudChristmasCountdown');
    this.hudChristmasCountdownText = document.getElementById('hudChristmasCountdownText');
    this.hudOverlay = document.getElementById('hudOverlay');
    this.cardXavier = document.getElementById('cardXavier');
    this.cardIsaac = document.getElementById('cardIsaac');
    this.cardKaia = document.getElementById('cardKaia');
    this.roleXavier = this.cardXavier ? this.cardXavier.querySelector('.char-role') : null;
    this.roleIsaac = this.cardIsaac ? this.cardIsaac.querySelector('.char-role') : null;
    this.roleKaia = this.cardKaia ? this.cardKaia.querySelector('.char-role') : null;
    this.previewXavierCanvas = document.getElementById('previewXavierCanvas');
    this.previewIsaacCanvas = document.getElementById('previewIsaacCanvas');
    this.previewKaiaCanvas = document.getElementById('previewKaiaCanvas');
    this.badgeVenomCanvas = document.getElementById('badgeVenomCanvas');
    this.badgeSpiderCanvas = document.getElementById('badgeSpiderCanvas');
    this.badgeKaiaCanvas = document.getElementById('badgeKaiaCanvas');
    this.heartsPill = document.getElementById('heartsPill');
    this.heartIcons = this.heartsPill
      ? Array.from(this.heartsPill.querySelectorAll('.heart-icon'))
      : [];
    this.heroStatusCanvas = document.getElementById('heroStatusCanvas');
    this.heroStatusBadge = document.getElementById('heroStatusBadge');

    this.btnHome = document.getElementById('btnHome');
    this.btnMute = document.getElementById('btnMute');
    this.iconSoundOn = document.getElementById('iconSoundOn');
    this.iconSoundOff = document.getElementById('iconSoundOff');

    this.levelBadgeText = document.getElementById('levelBadgeText');
    this.levelFillBar = document.getElementById('levelFillBar');

    this.scoreValueEl = document.getElementById('scoreValue');
    this.partyMeterWrap = document.getElementById('partyMeterWrap');
    this.partyBarFill = document.getElementById('partyBarFill');
    this.partyBlastPill = document.getElementById('partyBlastPill');
    this.daisyRidePill = document.getElementById('daisyRidePill');
    this.daisyRideLabel = document.getElementById('daisyRideLabel');
    this.daisyRideTimeEl = document.getElementById('daisyRideTime');

    // Level Complete, Game Over & Family Leaderboard UI
    this.btnStartLeaderboard = document.getElementById('btnStartLeaderboard');
    this.levelCompleteOverlay = document.getElementById('levelCompleteOverlay');
    this.completeCard = this.levelCompleteOverlay
      ? this.levelCompleteOverlay.querySelector('.complete-card')
      : null;
    this.completeTitle = document.getElementById('completeTitle');
    this.completeSubtitle = document.getElementById('completeSubtitle');
    this.completeScoreRow = document.getElementById('completeScoreRow');
    this.completeScoreValue = document.getElementById('completeScoreValue');
    this.completeBonusBox = document.getElementById('completeBonusBox');
    this.completeBonusLabel = document.getElementById('completeBonusLabel');
    this.completeBonusValue = document.getElementById('completeBonusValue');
    this.nameEntryForm = document.getElementById('nameEntryForm');
    this.playerNameInput = document.getElementById('playerNameInput');
    this.btnSaveScore = document.getElementById('btnSaveScore');
    this.saveFeedback = document.getElementById('saveFeedback');
    this.leaderboardList = document.getElementById('leaderboardList');
    this.btnNextLevel = document.getElementById('btnNextLevel');
    this.btnNextLevelText = document.getElementById('btnNextLevelText');
    this.btnBackToSelect = document.getElementById('btnBackToSelect');

    // Xavier-Exclusive End-of-Level Birthday Cake Celebration Modal
    this.birthdayCakeOverlay = document.getElementById('birthdayCakeOverlay');
    this.cakeModalSubtitle = document.getElementById('cakeModalSubtitle');
    this.btnCakeCandles = document.getElementById('btnCakeCandles');
    this.cakePromptPill = document.getElementById('cakePromptPill');
    this.btnReplayBirthdaySong = document.getElementById('btnReplayBirthdaySong');
    this.btnContinueFromCake = document.getElementById('btnContinueFromCake');
    this.candlesBlownOut = false;

    this.rotateHint = document.getElementById('rotateHint');
    this.btnDismissRotate = document.getElementById('btnDismissRotate');
    this.rotateHintDismissed = false;

    // Flight controls state (used during 30s Super Daisy flight!)
    this.isPointerHeld = false;
    this.pointerMovedWhileHeld = false;
    this.pointerStartY = null;
    this.pointerDragY = null;
    this.isFlyUpKeyHeld = false;
    this.isFlyDownKeyHeld = false;
    this._lastFlightBoostSfx = 0;

    // Viewport & Logical World Metrics
    this.cssWidth = window.innerWidth;
    this.cssHeight = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.scale = 1;
    this.worldWidth = 1024;
    this.worldHeight = WORLD_HEIGHT;
    this.groundBaseY = 560;

    // Subsystems
    this.renderer = new GameRenderer();
    this.spawner = new WorldSpawner();

    // Game State
    this.mode = 'START'; // 'START' | 'PLAYING' | 'LEVEL_COMPLETE'
    this.completeModalAction = 'next'; // 'next' | 'retry'
    this.selectedCharacter = 'xavier';
    this.grandparentVariant = 'default'; // 'default' (Grandma & Grandpa) | 'linda_kim' (Kaia-only Ma Linda & Pa Kim)
    try {
      this.christmasMode = localStorage.getItem('xavier_run_christmas_mode') === '1';
    } catch {
      this.christmasMode = false;
    }
    this._xmasCountdown = getChristmasCountdownInfo();
    soundEngine.setChristmasMode(this.christmasMode);

    this.level = 1;
    this.levelConfig = getLevelConfig(1);
    this.levelDistance = 0;
    this.finishGate = null;
    this.scoreSavedForScreen = false;
    this.lastSavedEntryId = null;

    this.time = 0;
    this.scrollDistance = 0;
    this.speed = BASE_SPEED;
    this.score = 0;
    this.combo = 0;

    // Birthday Party Meter (0..100)
    this.partyMeter = 0;
    this.partyActive = false;
    this.partyTimer = 0;
    this.confettiTimer = 0;

    // Entities
    this.player = null;
    this.daisy = null;
    this.rooftops = [];
    this.collectibles = [];
    this.powerUps = [];
    this.hazards = [];
    this.goals = [];
    this.particles = [];
    this.tapRipples = [];
    this.popups = [];

    this._lastTimestamp = performance.now();
    this._setupResize();
    this._setupControls();
    this._applyChristmasModeUI();
    this._syncMuteIcon();
    this._initStartBackgroundWorld();

    // Keep live Christmas countdown fresh every 30 seconds
    this._countdownInterval = setInterval(() => this._refreshChristmasCountdown(), 30000);

    // Expose safe inspection hook for verification & debugging
    window.__GAME__ = this;

    requestAnimationFrame((ts) => this._loop(ts));
  }

  /* ========================================================================
     Responsive High-DPI Canvas Scaling
     ======================================================================== */

  _setupResize() {
    const onResize = () => this.resize();
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('orientationchange', () => {
      setTimeout(onResize, 80);
    });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', onResize, { passive: true });
    }
    this.resize();
  }

  resize() {
    const vv = window.visualViewport;
    this.cssWidth = Math.max(320, Math.floor(vv ? vv.width : window.innerWidth));
    this.cssHeight = Math.max(320, Math.floor(vv ? vv.height : window.innerHeight));
    const maxDpr = this.cssWidth < 768 ? 1.5 : 2;
    this.dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

    this.canvas.width = Math.floor(this.cssWidth * this.dpr);
    this.canvas.height = Math.floor(this.cssHeight * this.dpr);
    this.canvas.style.width = `${this.cssWidth}px`;
    this.canvas.style.height = `${this.cssHeight}px`;

    // Adapt gracefully to both landscape tablets & portrait screens
    const scaleH = this.cssHeight / WORLD_HEIGHT;
    const scaleW = this.cssWidth / 640;
    this.scale = Math.min(scaleH, scaleW);

    this.worldWidth = this.cssWidth / this.scale;
    this.worldHeight = this.cssHeight / this.scale;

    const prevGround = this.groundBaseY;
    this.groundBaseY = Math.round(this.worldHeight * 0.78);

    // Keep active entities smoothly anchored if device is rotated mid-run
    if (this.player) {
      const playerTargetX = Math.min(265, Math.max(155, this.worldWidth * 0.24));
      this.player.x = playerTargetX;
      const dy = this.groundBaseY - prevGround;
      if (Math.abs(dy) > 2) {
        this.player.y += dy;
        if (this.daisy) this.daisy.y += dy;
        for (const r of this.rooftops) {
          r.baseY += dy;
          r.prevY += dy;
          r.y += dy;
        }
        for (const c of this.collectibles) {
          c.baseY += dy;
          c.y += dy;
        }
        for (const p of this.powerUps) {
          p.baseY += dy;
          p.y += dy;
        }
        for (const h of this.hazards) {
          h.baseY += dy;
          h.y += dy;
        }
        for (const g of this.goals) g.y += dy;
        if (this.finishGate) this.finishGate.y += dy;
      }
    }

    this._syncRotateHint();
  }

  _syncRotateHint() {
    // Subtle non-blocking rotate hint ONLY during active narrow-portrait gameplay
    const isNarrowPortrait = this.cssHeight > this.cssWidth && this.cssWidth / this.cssHeight < 0.78;
    if (this.mode === 'PLAYING' && isNarrowPortrait && !this.rotateHintDismissed) {
      this.rotateHint.classList.remove('hidden');
    } else {
      this.rotateHint.classList.add('hidden');
    }
  }

  /* ========================================================================
     Controls (Tablet Touch + Desktop Keyboard/Mouse)
     ======================================================================== */

  _setupControls() {
    // Character Select Cards — first tap unlocks mobile Web Audio & launches right in!
    const pickCharacter = (character) => {
      soundEngine.playSelect(character);
      this.startGame(character);
    };

    this.cardXavier.addEventListener('click', () => pickCharacter('xavier'));
    this.cardIsaac.addEventListener('click', () => pickCharacter('isaac'));
    if (this.cardKaia) {
      this.cardKaia.addEventListener('click', () => pickCharacter('kaia'));
    }

    // Mode Toggle (Classic vs Christmas Mode)
    if (this.btnModeClassic) {
      this.btnModeClassic.addEventListener('click', () => {
        soundEngine.unlock();
        this.setChristmasMode(false);
        soundEngine.playSelect('xavier');
      });
    }
    if (this.btnModeChristmas) {
      this.btnModeChristmas.addEventListener('click', () => {
        soundEngine.unlock();
        this.setChristmasMode(true);
        soundEngine.playSelect('xavier');
      });
    }

    // Top-corner HUD buttons (stop propagation so tapping them never triggers a jump)
    this.btnHome.addEventListener('pointerdown', (e) => e.stopPropagation());
    this.btnHome.addEventListener('click', (e) => {
      e.stopPropagation();
      soundEngine.unlock();
      this.returnToStart();
    });

    this.btnMute.addEventListener('pointerdown', (e) => e.stopPropagation());
    this.btnMute.addEventListener('click', (e) => {
      e.stopPropagation();
      soundEngine.toggleMute();
      this._syncMuteIcon();
      if (!soundEngine.muted && this.mode === 'PLAYING' && this.christmasMode) {
        soundEngine.startChristmasMusic();
      }
    });

    this.btnDismissRotate.addEventListener('pointerdown', (e) => e.stopPropagation());
    this.btnDismissRotate.addEventListener('click', (e) => {
      e.stopPropagation();
      this.rotateHintDismissed = true;
      this.rotateHint.classList.add('hidden');
    });

    // Start Screen Trophy shortcut to view the Family Leaderboard anytime
    this.btnStartLeaderboard.addEventListener('click', () => {
      soundEngine.unlock();
      this._openLeaderboardOnly();
    });

    // Quick-tap name chips for 4-year-old & family convenience
    document.querySelectorAll('.name-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        this.playerNameInput.value = chip.dataset.name || '';
        this.playerNameInput.focus();
      });
    });

    // Save score to persistent Family Leaderboard
    this.nameEntryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (this.scoreSavedForScreen) return;
      soundEngine.unlock();
      const rawName = this.playerNameInput.value;
      const { entries, entry, rank } = saveLeaderboardEntry({
        name: rawName,
        score: this.score,
        level: this.level,
        character: this.selectedCharacter,
      });
      this.scoreSavedForScreen = true;
      this.lastSavedEntryId = entry.id;
      this.btnSaveScore.disabled = true;
      this.btnSaveScore.textContent = 'SAVED!';
      this.saveFeedback.textContent =
        rank > 0
          ? `Awesome ${entry.name}! Saved at #${rank} on the Leaderboard!`
          : `Score saved for ${entry.name}!`;
      this.saveFeedback.classList.remove('hidden');
      this._renderLeaderboardList(entries, entry.id);
      soundEngine.playCollect('pizza', 5);
    });

    // Advance to the next, harder level OR restart Level 1 after losing all 3 hearts!
    this.btnNextLevel.addEventListener('click', () => {
      soundEngine.playSelect(this.selectedCharacter);
      if (this.completeModalAction === 'retry') {
        this.startLevel(1, { keepScore: false, keepSuit: false });
        return;
      }
      const keepSuit = Boolean(this.player && this.player.hasSuit);
      const nextHearts = Math.min(3, (this.player ? this.player.hearts : 2) + 1);
      this.startLevel(this.level + 1, { keepScore: true, keepSuit, prevHearts: nextHearts });
    });

    this.btnBackToSelect.addEventListener('click', () => {
      soundEngine.unlock();
      this.returnToStart();
    });

    // Xavier-Exclusive Interactive Birthday Cake Celebration Modal
    if (this.btnCakeCandles) {
      this.btnCakeCandles.addEventListener('click', () => {
        soundEngine.unlock();
        if (!this.candlesBlownOut) {
          this.candlesBlownOut = true;
          this.btnCakeCandles.classList.add('blown-out');
          if (this.cakePromptPill) {
            this.cakePromptPill.textContent = '★ WISH MADE! HAPPY 4TH BIRTHDAY! ★';
            this.cakePromptPill.classList.add('wish-made');
          }
          if (this.cakeModalSubtitle) {
            this.cakeModalSubtitle.textContent = 'SUPERHERO BIRTHDAY WISH GRANTED!';
          }
          soundEngine.playBlowCandlesCheer();
          spawnConfettiCannon(this.particles, this.worldWidth, this.worldHeight);
          spawnFireworks(this.particles, this.worldWidth * 0.35, this.worldHeight * 0.36);
          spawnFireworks(this.particles, this.worldWidth * 0.65, this.worldHeight * 0.34);
        } else {
          // Extra playful fireworks burst if Xavier taps the cake again!
          soundEngine.playCollect('gift', 6);
          spawnFireworks(this.particles, this.worldWidth * (0.3 + Math.random() * 0.4), this.worldHeight * 0.34);
        }
      });
    }

    if (this.btnReplayBirthdaySong) {
      this.btnReplayBirthdaySong.addEventListener('click', () => {
        soundEngine.unlock();
        this._resetBirthdayCakeState();
        soundEngine.playHappyBirthdaySong();
        spawnConfettiCannon(this.particles, this.worldWidth, this.worldHeight);
      });
    }

    if (this.btnContinueFromCake) {
      this.btnContinueFromCake.addEventListener('click', () => {
        soundEngine.unlock();
        soundEngine.stopHappyBirthdaySong();
        if (this.birthdayCakeOverlay) {
          this.birthdayCakeOverlay.classList.add('hidden');
        }
        this.levelCompleteOverlay.classList.remove('hidden');
      });
    }

    // Prevent pinch/double-tap zoom & scroll on iPad Safari
    this.canvas.addEventListener(
      'touchstart',
      (e) => {
        if (this.mode === 'PLAYING') {
          e.preventDefault();
        }
      },
      { passive: false }
    );

    // Unified Pointer input (handles touch, stylus, and mouse with zero double-fire)
    this.canvas.addEventListener('pointerdown', (e) => {
      if (this.mode !== 'PLAYING') return;
      e.preventDefault();
      soundEngine.unlock();

      const rect = this.canvas.getBoundingClientRect();
      const worldX = (e.clientX - rect.left) / this.scale;
      const worldY = (e.clientY - rect.top) / this.scale;
      this.isPointerHeld = true;
      this.pointerStartY = worldY;
      this.pointerMovedWhileHeld = false;
      this.pointerDragY = null;
      this._triggerJumpInput(worldX, worldY);
    });

    this.canvas.addEventListener('pointermove', (e) => {
      if (!this.isPointerHeld || this.mode !== 'PLAYING') return;
      if (!this.player || !this.player.ridingDaisy) return;
      const rect = this.canvas.getBoundingClientRect();
      const worldY = (e.clientY - rect.top) / this.scale;
      if (this.pointerStartY !== null && Math.abs(worldY - this.pointerStartY) > 18) {
        this.pointerMovedWhileHeld = true;
      }
      if (this.pointerMovedWhileHeld) {
        this.pointerDragY = worldY;
      }
    });

    const releasePointer = () => {
      this.isPointerHeld = false;
      this.pointerMovedWhileHeld = false;
      this.pointerStartY = null;
      this.pointerDragY = null;
    };
    window.addEventListener('pointerup', releasePointer);
    window.addEventListener('pointercancel', releasePointer);
    window.addEventListener('blur', () => {
      releasePointer();
      this.isFlyUpKeyHeld = false;
      this.isFlyDownKeyHeld = false;
    });

    // Desktop keyboard support (Space / Up Arrow / W to jump or fly UP; Down / S to fly DOWN)
    window.addEventListener('keydown', (e) => {
      if (e.code === 'KeyM') {
        soundEngine.toggleMute();
        this._syncMuteIcon();
        if (!soundEngine.muted && this.mode === 'PLAYING' && this.christmasMode) {
          soundEngine.startChristmasMusic();
        }
        return;
      }

      if (this.mode !== 'PLAYING') return;

      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        this.isFlyUpKeyHeld = true;
        if (e.repeat) return;
        soundEngine.unlock();
        this._triggerJumpInput(
          this.player ? this.player.x + 12 : this.worldWidth * 0.25,
          this.player ? this.player.y - 45 : this.groundBaseY - 45
        );
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault();
        this.isFlyDownKeyHeld = true;
      } else if (e.code === 'Escape') {
        this.returnToStart();
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        this.isFlyUpKeyHeld = false;
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        this.isFlyDownKeyHeld = false;
      }
    });
  }

  _triggerJumpInput(rippleX, rippleY) {
    if (!this.player) return;

    // Always show joyful tap ripple right where the screen was touched
    const rippleColor = this.player.ridingDaisy
      ? '#facc15'
      : this.player.hasSuit
        ? this.player.character === 'xavier'
          ? '#38bdf8'
          : this.player.character === 'kaia'
            ? '#a855f7'
            : '#ef4444'
        : '#facc15';
    this.tapRipples.push(new TapRipple(rippleX, rippleY, rippleColor));

    if (this.player.ridingDaisy) {
      // Responsive upward lift impulse so rapid tapping AND holding both fly smoothly!
      this.player.vy = Math.min(this.player.vy - 180, -250);
      if (this.time - this._lastFlightBoostSfx > 0.25) {
        this._lastFlightBoostSfx = this.time;
        soundEngine.playDaisyFlyBoost();
      }
      return;
    }

    this.player.requestJump(soundEngine, this.particles, this.popups, this.christmasMode);
  }

  _syncMuteIcon() {
    const isMuted = soundEngine.muted;
    this.btnMute.classList.toggle('muted', isMuted);
    this.iconSoundOn.classList.toggle('hidden', isMuted);
    this.iconSoundOff.classList.toggle('hidden', !isMuted);
    this.btnMute.setAttribute('aria-pressed', String(isMuted));
  }

  setChristmasMode(enabled) {
    const next = Boolean(enabled);
    this.christmasMode = next;
    try {
      localStorage.setItem('xavier_run_christmas_mode', next ? '1' : '0');
    } catch {
      // Ignore storage errors in private browsing
    }
    soundEngine.setChristmasMode(next);
    if (!next) {
      soundEngine.stopChristmasMusic();
    } else if (this.mode === 'PLAYING' && !soundEngine.muted) {
      soundEngine.startChristmasMusic();
    }
    this._applyChristmasModeUI();
    if (this.mode === 'START') {
      this._initStartBackgroundWorld();
    } else {
      this._updateHUD(true);
    }
  }

  _refreshChristmasCountdown() {
    this._xmasCountdown = getChristmasCountdownInfo();
    if (this.startChristmasCountdownText) {
      this.startChristmasCountdownText.textContent = this._xmasCountdown.pill;
    }
    if (this.hudChristmasCountdownText) {
      this.hudChristmasCountdownText.textContent = this._xmasCountdown.hud;
    }
  }

  _applyChristmasModeUI() {
    const xmas = this.christmasMode;
    this._refreshChristmasCountdown();

    if (this.gameRoot) {
      this.gameRoot.classList.toggle('christmas-mode', xmas);
    }
    if (this.btnModeClassic) {
      this.btnModeClassic.classList.toggle('active', !xmas);
      this.btnModeClassic.setAttribute('aria-pressed', String(!xmas));
    }
    if (this.btnModeChristmas) {
      this.btnModeChristmas.classList.toggle('active', xmas);
      this.btnModeChristmas.setAttribute('aria-pressed', String(xmas));
    }
    if (this.startRibbonText) {
      this.startRibbonText.textContent = xmas
        ? 'MERRY CHRISTMAS!'
        : 'HAPPY 4TH BIRTHDAY XAVIER';
    }
    if (this.startTitleMain) {
      this.startTitleMain.textContent = xmas ? 'CHRISTMAS ROOFTOP RUN' : 'SUPER ROOFTOP RUN';
    }
    if (this.roleXavier) {
      this.roleXavier.textContent = xmas ? 'BUDDY ELF + DAISY' : 'VENOM + DAISY';
    }
    if (this.roleIsaac) {
      this.roleIsaac.textContent = xmas ? 'BUDDY ELF + DAISY' : 'SPIDER + DAISY';
    }
    if (this.roleKaia) {
      this.roleKaia.textContent = xmas ? 'PINK TROLL + WINSTON' : 'HUNTER + WINSTON';
    }
    if (this.startChristmasCountdown) {
      this.startChristmasCountdown.classList.toggle('hidden', !xmas);
    }
    if (this.partyBlastPill) {
      this.partyBlastPill.textContent = xmas ? 'CHRISTMAS BLAST!' : 'BIRTHDAY BLAST!';
    }
  }

  /* ========================================================================
     State Transitions
     ======================================================================== */

  _initStartBackgroundWorld() {
    const { rooftops, collectibles } = this.spawner.createInitialWorld(
      this.worldWidth,
      this.groundBaseY,
      'xavier',
      false,
      getLevelConfig(1),
      'default',
      this.christmasMode
    );
    this.rooftops = rooftops;
    this.collectibles = collectibles;
    this.powerUps = [];
    this.hazards = [];
    this.goals = [];
    this.particles = [];
    this.tapRipples = [];
    this.popups = [];
    this.player = null;
    this.daisy = null;
  }

  _getHeroDisplayName(upper = false) {
    const name =
      this.selectedCharacter === 'isaac'
        ? 'Issac'
        : this.selectedCharacter === 'kaia'
          ? 'Kaia'
          : 'Xavier';
    return upper ? name.toUpperCase() : name;
  }

  _getDogName(upper = false) {
    const name = this.selectedCharacter === 'kaia' ? 'Winston' : 'Daisy';
    return upper ? name.toUpperCase() : name;
  }

  startGame(character) {
    this.selectedCharacter =
      character === 'isaac' ? 'isaac' : character === 'kaia' ? 'kaia' : 'xavier';
    this.startLevel(1, { keepScore: false, keepSuit: false });
  }

  startLevel(levelNumber, { keepScore = false, keepSuit = false, prevHearts = null } = {}) {
    this.level = Math.max(1, Math.floor(levelNumber));
    this.levelConfig = getLevelConfig(this.level);
    this.mode = 'PLAYING';
    this.completeModalAction = 'next';
    this.levelDistance = 0;
    this.finishGate = null;
    this.scoreSavedForScreen = false;
    this.speed = this.levelConfig.baseSpeed;

    if (!keepScore) {
      this.scrollDistance = 0;
      this.score = 0;
      this.combo = 0;
      this.partyMeter = 0;
      // When starting a new game as Kaia ONLY, randomly pick between Ma Linda & Pa Kim vs Grandma & Grandpa!
      this.grandparentVariant =
        this.selectedCharacter === 'kaia'
          ? Math.random() < 0.5
            ? 'linda_kim'
            : 'default'
          : 'default';
    } else if (this.selectedCharacter !== 'kaia') {
      this.grandparentVariant = 'default';
    }
    this.partyActive = false;
    this.partyTimer = 0;
    this.confettiTimer = 0;
    this.isPointerHeld = false;
    this.pointerMovedWhileHeld = false;
    this.pointerDragY = null;
    this.isFlyUpKeyHeld = false;
    this.isFlyDownKeyHeld = false;

    // Build starter world tuned to the current level's difficulty!
    const { rooftops, collectibles, powerUps, hazards, goals } = this.spawner.createInitialWorld(
      this.worldWidth,
      this.groundBaseY,
      this.selectedCharacter,
      true,
      this.levelConfig,
      this.grandparentVariant,
      this.christmasMode
    );
    this.rooftops = rooftops;
    this.collectibles = collectibles;
    this.powerUps = powerUps;
    this.hazards = hazards;
    this.goals = goals;
    this.particles = [];
    this.tapRipples = [];
    this.popups = [];

    // Spawn hero + dog sidekick (Winston the French Bulldog for Kaia; Daisy for Xavier & Issac!)
    this.player = new Player(this.selectedCharacter, this.groundBaseY);
    this.player.x = Math.min(265, Math.max(155, this.worldWidth * 0.24));
    this.player.hasSuit = Boolean(keepSuit);
    if (prevHearts !== null) {
      this.player.hearts = Math.max(1, Math.min(this.player.maxHearts, prevHearts));
    }
    const dogType = this.selectedCharacter === 'kaia' ? 'winston' : 'daisy';
    this.daisy = new Daisy(this.player.x, this.groundBaseY, dogType);

    // Friendly celebration burst announcing the level!
    spawnStarBurst(this.particles, this.player.x, this.player.y - 50, 14, this.christmasMode ? '#4ade80' : '#facc15');
    const banner =
      this.level === 1
        ? this.christmasMode
          ? `HO HO GO ${this._getHeroDisplayName(true)}!`
          : `GO ${this._getHeroDisplayName(true)}!`
        : `LEVEL ${this.level}: ${this.levelConfig.name}!`;
    this._spawnPopup(this.player.x + 86, this.player.y - this.player.height - 72, banner, '#facc15', '#1a1a2e', 24);

    // Toggle overlays & festive music
    soundEngine.stopHappyBirthdaySong();
    if (this.christmasMode) {
      soundEngine.startChristmasMusic();
    } else {
      soundEngine.stopChristmasMusic();
    }
    if (this.completeCard) {
      this.completeCard.classList.remove('xmas-victory');
    }
    this.startOverlay.classList.add('hidden');
    this.levelCompleteOverlay.classList.add('hidden');
    if (this.birthdayCakeOverlay) {
      this.birthdayCakeOverlay.classList.add('hidden');
    }
    this.hudOverlay.classList.remove('hidden');
    this._syncRotateHint();
    this._updateHUD(true);
  }

  _resetBirthdayCakeState() {
    this.candlesBlownOut = false;
    if (this.btnCakeCandles) {
      this.btnCakeCandles.classList.remove('blown-out');
    }
    if (this.cakePromptPill) {
      this.cakePromptPill.textContent = 'TAP THE CAKE TO BLOW OUT THE CANDLES!';
      this.cakePromptPill.classList.remove('wish-made');
    }
    if (this.cakeModalSubtitle) {
      this.cakeModalSubtitle.textContent = `LEVEL ${this.level} CLEARED — SING ALONG!`;
    }
  }

  _completeLevel() {
    if (this.mode === 'LEVEL_COMPLETE') return;
    this.mode = 'LEVEL_COMPLETE';
    this.completeModalAction = 'next';
    this.isPointerHeld = false;
    this.pointerMovedWhileHeld = false;
    this.pointerDragY = null;
    this.isFlyUpKeyHeld = false;
    this.isFlyDownKeyHeld = false;
    soundEngine.stopChristmasMusic();

    const bonus = this.levelConfig.finishBonus;
    this.score += bonus;
    this.scoreSavedForScreen = false;
    recordHighScore(this.score);

    const isXavierBirthday = !this.christmasMode && this.selectedCharacter === 'xavier';
    spawnConfettiCannon(this.particles, this.worldWidth, this.worldHeight);
    spawnFireworks(this.particles, this.player.x + 60, this.player.y - 110);

    // Populate Level Complete & Leaderboard modal
    const nextCfg = getLevelConfig(this.level + 1);
    if (this.christmasMode) {
      this._refreshChristmasCountdown();
      this.completeTitle.textContent = '🎄 MERRY CHRISTMAS! 🎅';
      this.completeSubtitle.textContent = `NORTH POLE LVL ${this.level} CLEARED! — ${this._xmasCountdown.hud}`;
      if (this.completeCard) {
        this.completeCard.classList.add('xmas-victory');
      }
    } else {
      this.completeTitle.textContent = `LEVEL ${this.level} COMPLETE!`;
      this.completeSubtitle.textContent = `${this.levelConfig.name} CLEARED!`;
      if (this.completeCard) {
        this.completeCard.classList.remove('xmas-victory');
      }
    }
    this.completeScoreRow.classList.remove('hidden', 'single-stat');
    this.completeBonusBox.classList.remove('hidden', 'stat-high-score');
    this.completeBonusBox.classList.add('stat-bonus');
    this.completeBonusLabel.textContent = this.christmasMode ? 'NORTH POLE BONUS' : 'LEVEL BONUS';
    this.completeScoreValue.textContent = String(this.score);
    this.completeBonusValue.textContent = `+${bonus}`;

    this.nameEntryForm.classList.remove('hidden');
    this.playerNameInput.value = this._getHeroDisplayName(false);
    this.btnSaveScore.disabled = false;
    this.btnSaveScore.textContent = 'SAVE SCORE';
    this.saveFeedback.classList.add('hidden');

    this.btnNextLevel.classList.remove('hidden');
    this.btnNextLevelText.textContent = `NEXT: LVL ${nextCfg.level} (${nextCfg.name})`;
    this.btnBackToSelect.textContent = 'HERO SELECT';

    this._renderLeaderboardList(loadLeaderboard(), this.lastSavedEntryId);
    this.daisyRidePill.classList.add('hidden');

    if (this.christmasMode) {
      soundEngine.playChristmasVictory();
      this.levelCompleteOverlay.classList.remove('hidden');
    } else if (isXavierBirthday && this.birthdayCakeOverlay) {
      // Xavier-Exclusive Special Birthday Cake Popup + Real Human Happy Birthday Song!
      this._resetBirthdayCakeState();
      this.levelCompleteOverlay.classList.add('hidden');
      this.birthdayCakeOverlay.classList.remove('hidden');
      soundEngine.playHappyBirthdaySong();
    } else {
      soundEngine.playLevelComplete();
      this.levelCompleteOverlay.classList.remove('hidden');
    }

    this._syncRotateHint();
    this._updateHUD(true);
  }

  _triggerRunOver(reason = 'hearts') {
    if (this.mode === 'LEVEL_COMPLETE') return;
    this.mode = 'LEVEL_COMPLETE';
    this.completeModalAction = 'retry';
    this.isPointerHeld = false;
    this.pointerMovedWhileHeld = false;
    this.pointerDragY = null;
    this.isFlyUpKeyHeld = false;
    this.isFlyDownKeyHeld = false;
    this.scoreSavedForScreen = false;
    soundEngine.stopChristmasMusic();

    if (this.completeCard) {
      this.completeCard.classList.remove('xmas-victory');
    }

    const { highScore, isNewRecord } = recordHighScore(this.score);

    soundEngine.playRunOver();
    spawnStarBurst(this.particles, this.player.x, Math.min(this.player.y - 50, this.worldHeight - 80), 18, '#facc15');

    const heroName = this._getHeroDisplayName(true);
    this.completeTitle.textContent = 'GAME OVER!';
    this.completeSubtitle.textContent =
      reason === 'fall'
        ? `${heroName} FELL BETWEEN BUILDINGS — LVL ${this.level}`
        : reason === 'ma_linda'
        ? `MA LINDA SENT ${heroName} TO BED! — LVL ${this.level}`
        : reason === 'grandma'
        ? `GRANDMA SENT ${heroName} TO BED! — LVL ${this.level}`
        : reason === 'pa_kim'
        ? `HULK PA KIM SMASHED ${heroName}! — LVL ${this.level}`
        : reason === 'grandpa'
        ? `HULK GRANDPA SMASHED ${heroName}! — LVL ${this.level}`
        : reason === 'daniel'
        ? `DANIEL CHEERED "GO THE TIGERS!" — LVL ${this.level}`
        : reason === 'krystina'
        ? `KRYSTINA SAID "STOP THAT BOYS!" — LVL ${this.level}`
        : reason === 'santa'
        ? `SANTA LAUGHED "HO HO HO!" — LVL ${this.level}`
        : reason === 'rudolph'
        ? `RUDOLPH BOOPED ${heroName} WITH HIS RED NOSE! — LVL ${this.level}`
        : reason === 'reindeer'
        ? `SANTA'S REINDEER DASHED PAST ${heroName}! — LVL ${this.level}`
        : `${heroName} RAN OUT OF HEARTS — LVL ${this.level}`;
    this.completeScoreRow.classList.remove('hidden', 'single-stat');
    this.completeBonusBox.classList.remove('hidden', 'stat-bonus');
    this.completeBonusBox.classList.add('stat-high-score');
    this.completeBonusLabel.textContent = isNewRecord ? '🏆 NEW HIGH SCORE!' : '🏆 HIGH SCORE';
    this.completeScoreValue.textContent = String(this.score);
    this.completeBonusValue.textContent = String(highScore);

    this.nameEntryForm.classList.remove('hidden');
    this.playerNameInput.value = this._getHeroDisplayName(false);
    this.btnSaveScore.disabled = false;
    this.btnSaveScore.textContent = 'SAVE SCORE';
    this.saveFeedback.classList.add('hidden');

    this.btnNextLevel.classList.remove('hidden');
    this.btnNextLevelText.textContent = 'PLAY AGAIN';
    this.btnBackToSelect.textContent = 'HERO SELECT';

    this._renderLeaderboardList(loadLeaderboard(), this.lastSavedEntryId);
    this.daisyRidePill.classList.add('hidden');
    this.levelCompleteOverlay.classList.remove('hidden');
    this._syncRotateHint();
    this._updateHUD(true);
  }

  _openLeaderboardOnly() {
    if (this.completeCard) {
      this.completeCard.classList.remove('xmas-victory');
    }
    this.completeTitle.textContent = 'FAMILY LEADERBOARD';
    this.completeSubtitle.textContent = 'TOP ROOFTOP SUPERHEROES!';
    this.completeScoreRow.classList.add('hidden');
    this.nameEntryForm.classList.add('hidden');
    this.btnNextLevel.classList.add('hidden');
    this.btnBackToSelect.textContent = 'BACK TO HEROES';
    this._renderLeaderboardList(loadLeaderboard(), this.lastSavedEntryId);
    this.levelCompleteOverlay.classList.remove('hidden');
  }

  _renderLeaderboardList(entries, highlightId = null) {
    this.leaderboardList.innerHTML = '';
    if (!entries || entries.length === 0) {
      const li = document.createElement('li');
      li.className = 'lb-empty';
      li.textContent = 'Finish Level 1 to post the very first hero score!';
      this.leaderboardList.appendChild(li);
      return;
    }

    const medals = ['🥇', '🥈', '🥉'];
    entries.forEach((entry, idx) => {
      const li = document.createElement('li');
      li.className = `lb-row${entry.id === highlightId ? ' lb-highlight' : ''}`;

      const rankEl = document.createElement('span');
      rankEl.className = 'lb-rank';
      rankEl.textContent = medals[idx] || `#${idx + 1}`;

      const nameEl = document.createElement('span');
      nameEl.className = 'lb-name';
      nameEl.textContent = entry.name;

      const metaEl = document.createElement('span');
      metaEl.className = 'lb-meta';
      const suitTag =
        entry.character === 'isaac' ? 'Spider' : entry.character === 'kaia' ? 'Hunter' : 'Venom';
      metaEl.textContent = `${suitTag} · LVL ${entry.level}`;

      const scoreEl = document.createElement('span');
      scoreEl.className = 'lb-score';
      scoreEl.textContent = String(entry.score);

      li.append(rankEl, nameEl, metaEl, scoreEl);
      this.leaderboardList.appendChild(li);
    });
  }

  returnToStart() {
    soundEngine.stopHappyBirthdaySong();
    soundEngine.stopChristmasMusic();
    if (this.completeCard) {
      this.completeCard.classList.remove('xmas-victory');
    }
    this.mode = 'START';
    this.partyActive = false;
    this.partyTimer = 0;
    this.finishGate = null;
    this.level = 1;
    this.levelConfig = getLevelConfig(1);
    this.isPointerHeld = false;
    this.pointerMovedWhileHeld = false;
    this.pointerDragY = null;
    this.isFlyUpKeyHeld = false;
    this.isFlyDownKeyHeld = false;
    this.daisyRidePill.classList.add('hidden');
    this.levelCompleteOverlay.classList.add('hidden');
    if (this.birthdayCakeOverlay) {
      this.birthdayCakeOverlay.classList.add('hidden');
    }
    this.hudOverlay.classList.add('hidden');
    this.startOverlay.classList.remove('hidden');
    this._applyChristmasModeUI();
    this._syncRotateHint();
    this._initStartBackgroundWorld();
  }

  /* ========================================================================
     Gameplay Events & Mechanics
     ======================================================================== */

  _spawnPopup(x, y, text, bgColor, textColor, vx = 22, vy = -82) {
    // Keep popups safely inside horizontal margins and well clear of the top HUD
    let px = Math.max(66, Math.min(this.worldWidth - 74, x));
    let py = Math.max(108, y);

    // Keep popups completely outside the player's body + bounce clearance zone!
    if (this.player) {
      const clearTopY = this.player.y - this.player.height - 118;
      if (Math.abs(px - this.player.x) < 76 && py > clearTopY) {
        py = Math.max(104, clearTopY);
      }
    }

    // Anti-overlap nudge if another popup is currently nearby
    for (const existing of this.popups) {
      if (Math.abs(existing.x - px) < 122 && Math.abs(existing.y - py) < 34) {
        py = Math.max(96, existing.y - 38);
      }
    }

    this.popups.push(new ComicPopup(px, py, text, bgColor, textColor, vx, vy));
  }

  _handleCollectItem(item, byDaisy = false) {
    this.combo++;
    const isBirthdayBonus = item.type === 'gift' || item.type === 'cupcake';
    const isPizza = item.type === 'pizza';
    const basePoints = isBirthdayBonus ? 4 : isPizza ? 3 : 1;
    const points = this.partyActive ? basePoints * 2 : basePoints;
    this.score += points;

    soundEngine.playCollect(item.type, this.combo);

    const burstColor =
      item.type === 'gift'
        ? '#e11d48'
        : item.type === 'cupcake'
        ? '#f472b6'
        : isPizza
        ? '#f97316'
        : item.type === 'footy'
        ? '#ef4444'
        : '#facc15';
    spawnStarBurst(this.particles, item.x, item.y, isBirthdayBonus ? 14 : isPizza ? 12 : 7, burstColor);

    if (isBirthdayBonus) {
      const clearY = Math.min(item.y - 96, this.player.y - this.player.height - 96);
      const label = item.type === 'gift' ? `GIFT! +${points}` : `B-DAY! +${points}`;
      this._spawnPopup(item.x + 68, clearY, label, '#fbbf24', '#090d16', 30, -88);
    } else if (isPizza) {
      const clearY = Math.min(item.y - 96, this.player.y - this.player.height - 92);
      this._spawnPopup(item.x + 68, clearY, 'YUM! +' + points, '#facc15', '#1a1a2e', 30, -86);
    } else if (byDaisy && (!this._lastPawPopupTime || this.time - this._lastPawPopupTime > 0.65)) {
      this._lastPawPopupTime = this.time;
      const dogClearY = this.daisy ? Math.min(item.y - 96, this.daisy.y - 122) : item.y - 96;
      this._spawnPopup(item.x - 24, dogClearY, 'PAW! +' + points, '#fef08a', '#1a1a2e', -14, -84);
    }

    if (!this.partyActive) {
      this._addPartyCharge(byDaisy ? 1.5 : isBirthdayBonus ? 6.5 : isPizza ? 5.0 : 2.2);
    }
  }

  _handlePowerUpCollect(pu) {
    if (pu.kind === 'bone') {
      // Glowing Dog Bone activates 30 seconds of Flying Super Daisy!
      // Works in ALL forms: Xavier, Venom-Xavier, Isaac, and Spider-Isaac!
      const alreadyRiding = this.player.ridingDaisy;
      this.player.ridingDaisy = true;
      this.player.daisyRideTimer = DAISY_RIDE_DURATION;
      this.player.grounded = false;
      this.player.vy = -300;
      this.player.transformTimer = 0.7;
      this.player.squashX = 1.2;
      this.player.squashY = 1.2;

      this.score += alreadyRiding ? 10 : 8;
      soundEngine.playDaisyFlightStart();
      spawnStarBurst(this.particles, this.player.x, this.player.y - 55, 24, '#facc15');
      const dogUpper = this._getDogName(true);
      this._spawnPopup(
        this.player.x + 86,
        this.player.y - this.player.height - 118,
        alreadyRiding ? `SUPER ${dogUpper} +30s!` : `FLY ${dogUpper}! 30s`,
        '#facc15',
        '#1a1a2e',
        26,
        -88
      );

      if (!this.partyActive) {
        this._addPartyCharge(14);
      }
      this._updateHUD(true);
      return;
    }

    const alreadyHadSuit = this.player.hasSuit;
    this.player.hasSuit = true;
    this.player.transformTimer = 0.7;
    this.player.squashX = 1.25;
    this.player.squashY = 1.25;
    if (this.christmasMode) {
      // Refresh mid-air jumps right on transform so Buddy the Elf / Pink Troll can immediately triple-jump!
      this.player.jumpsUsed = Math.min(this.player.jumpsUsed, 1);
    }

    this.score += alreadyHadSuit ? 10 : 5;
    soundEngine.playPowerUp(this.player.character);

    const heroPopupY = this.player.y - this.player.height - 114;
    if (this.christmasMode) {
      if (this.player.character === 'kaia') {
        spawnStarBurst(this.particles, this.player.x, this.player.y - 48, 28, '#f472b6');
        this._spawnPopup(this.player.x + 86, heroPopupY, 'PINK TROLL KAIA!', '#ec4899', '#fef08a', 28, -88);
      } else {
        spawnStarBurst(this.particles, this.player.x, this.player.y - 52, 28, '#22c55e');
        this._spawnPopup(this.player.x + 86, heroPopupY, 'BUDDY THE ELF!', '#15803d', '#fef08a', 28, -88);
      }
    } else if (this.player.character === 'xavier') {
      spawnSymbioteBurst(this.particles, this.player.x, this.player.y - 50, 28);
      this._spawnPopup(this.player.x + 86, heroPopupY, 'VENOM XAVIER!', '#18181b', '#ffffff', 28, -88);
    } else if (this.player.character === 'kaia') {
      spawnStarBurst(this.particles, this.player.x, this.player.y - 45, 28, '#c084fc');
      this._spawnPopup(this.player.x + 86, heroPopupY, 'HUNTER KAIA!', '#7e22ce', '#fef08a', 28, -88);
    } else {
      spawnWebBurst(this.particles, this.player.x, this.player.y - 55, 28);
      this._spawnPopup(this.player.x + 86, heroPopupY, 'SPIDER ISSAC!', '#ef4444', '#ffffff', 28, -88);
    }

    // Dog sidekick (Daisy or Winston) barks happily during transformations!
    if (this.daisy && !this.player.ridingDaisy) {
      this.daisy.bark(soundEngine, this.popups, 'WOOF!');
    }

    if (!this.partyActive) {
      this._addPartyCharge(10);
    }

    this._updateHUD(true);
  }

  _handleHazardHit(hazard) {
    const isGrandma = hazard.type === 'grandma';
    const isGrandpa = hazard.type === 'grandpa';
    const isDaniel = hazard.type === 'daniel';
    const isKrystina = hazard.type === 'krystina';
    const isSanta = hazard.type === 'santa';
    const isRudolph = hazard.type === 'rudolph';
    const isReindeer = hazard.type === 'reindeer';
    const isCharacterHazard =
      isGrandma || isGrandpa || isDaniel || isKrystina || isSanta || isRudolph || isReindeer;
    const isLindaKim = hazard.variant === 'linda_kim';

    // During Birthday/Christmas Blast or Super Dog Flight, playfully bonk hazards away into stars!
    if (this.partyActive || this.player.ridingDaisy) {
      hazard.knockAway();
      this.score += isCharacterHazard ? 5 : 2;
      soundEngine.playCollect('basketball', this.combo + 2);
      spawnStarBurst(
        this.particles,
        hazard.x,
        hazard.y - 20,
        12,
        isGrandpa ? '#4ade80' : isSanta || isRudolph ? '#ef4444' : isReindeer ? '#22c55e' : '#facc15'
      );
      this._spawnPopup(
        hazard.x + 56,
        hazard.y - 112,
        isGrandpa
          ? isLindaKim
            ? 'PA KIM BONK! +5'
            : 'GEMINI BONK! +5'
          : isGrandma
          ? isLindaKim
            ? 'MA LINDA +5'
            : '5 MORE MINS! +5'
          : isDaniel
          ? 'GO TIGERS! +5'
          : isKrystina
          ? 'NICE TRY! +5'
          : isSanta
          ? 'HO HO BONK! +5'
          : isRudolph
          ? 'RUDOLPH +5'
          : isReindeer
          ? 'JINGLE BONK! +5'
          : this.player.ridingDaisy
          ? 'WOOF! BONK!'
          : 'BAM!',
        isGrandpa ? '#22c55e' : isSanta ? '#dc2626' : isRudolph ? '#ef4444' : isReindeer ? '#16a34a' : '#facc15',
        isSanta || isRudolph || isReindeer ? '#ffffff' : '#1a1a2e',
        26,
        -88
      );
      return;
    }

    if (this.player.invulnTimer > 0) return;

    hazard.hit = true;
    hazard.knockAway();

    // Place damage/ouch popups high above the full knockback bounce peak & forward in open sky!
    const hitPopupX = this.player.x + 96;
    const hitPopupY = Math.min(this.player.y - this.player.height - 146, this.worldHeight * 0.36);

    if (this.player.hasSuit) {
      // Super Mario-style suit loss: knocks suit off back to regular kid + 2.5s flashing invuln!
      this.player.hasSuit = false;
      this.player.invulnTimer = 2.5;
      this.player.vy = -420;
      this.player.grounded = false;
      this.player.squashX = 1.28;
      this.player.squashY = 0.78;

      soundEngine.playSuitLost(this.player.character);

      const suitText = isGrandpa
        ? 'GEMINI SMASH!'
        : isGrandma
        ? 'NO BEDTIME!'
        : isDaniel
        ? 'GO TIGERS!'
        : isKrystina
        ? 'STOP THAT!'
        : isSanta
        ? 'HO HO HO!'
        : isRudolph
        ? 'RED NOSE!'
        : isReindeer
        ? 'JINGLE BELLS!'
        : null;
      if (this.christmasMode) {
        if (this.player.character === 'kaia') {
          spawnStarBurst(this.particles, this.player.x, this.player.y - 45, 24, '#f472b6');
          this._spawnPopup(hitPopupX, hitPopupY, suitText || 'POOF!', '#ec4899', '#fef08a', 32, -98);
        } else {
          spawnStarBurst(this.particles, this.player.x, this.player.y - 45, 24, '#22c55e');
          this._spawnPopup(hitPopupX, hitPopupY, suitText || 'POOF!', '#15803d', '#fef08a', 32, -98);
        }
      } else if (this.player.character === 'xavier') {
        spawnSymbioteBurst(this.particles, this.player.x, this.player.y - 45, 30);
        this._spawnPopup(hitPopupX, hitPopupY, suitText || 'SPLAT!', '#18181b', '#ffffff', 32, -98);
      } else if (this.player.character === 'kaia') {
        spawnStarBurst(this.particles, this.player.x, this.player.y - 45, 24, '#c084fc');
        this._spawnPopup(hitPopupX, hitPopupY, suitText || 'POOF!', '#7e22ce', '#fef08a', 32, -98);
      } else {
        spawnWebBurst(this.particles, this.player.x, this.player.y - 50, 30);
        this._spawnPopup(hitPopupX, hitPopupY, suitText || 'POOF!', '#ef4444', '#ffffff', 32, -98);
      }
      this._updateHUD(true);
    } else {
      // Regular hero: loses 1 of 5 hearts! At 0 hearts, triggers the friendly Run Over + Leaderboard screen.
      this.player.hearts = Math.max(0, this.player.hearts - 1);
      this.combo = 0;
      this.speed = Math.max(this.levelConfig.baseSpeed, this.speed - 38);
      this.player.invulnTimer = 2.0;
      this.player.stumbleTimer = 0.55;
      this.player.vy = -370;
      this.player.grounded = false;
      this.player.squashX = 1.3;
      this.player.squashY = 0.74;

      spawnStarBurst(
        this.particles,
        this.player.x,
        this.player.y - 36,
        12,
        isGrandpa ? '#22c55e' : isDaniel ? '#facc15' : isReindeer ? '#16a34a' : '#ef4444'
      );

      if (this.player.hearts <= 0) {
        this._spawnPopup(
          hitPopupX,
          hitPopupY,
          isGrandpa
            ? 'GEMINI!!'
            : isGrandma
            ? 'BEDTIME!!'
            : isDaniel
            ? 'TIGERS!!'
            : isKrystina
            ? 'STOP THAT!!'
            : isSanta
            ? 'HO HO HO!!'
            : isRudolph
            ? 'RED NOSE!!'
            : isReindeer
            ? 'JINGLE!!'
            : 'OOPS!',
          isGrandpa ? '#22c55e' : isDaniel ? '#facc15' : isReindeer ? '#16a34a' : '#ef4444',
          isGrandpa ? '#052e16' : isDaniel ? '#090d16' : '#ffffff',
          32,
          -98
        );
        const reason = isGrandpa
          ? isLindaKim
            ? 'pa_kim'
            : 'grandpa'
          : isGrandma
          ? isLindaKim
            ? 'ma_linda'
            : 'grandma'
          : isDaniel
          ? 'daniel'
          : isKrystina
          ? 'krystina'
          : isSanta
          ? 'santa'
          : isRudolph
          ? 'rudolph'
          : isReindeer
          ? 'reindeer'
          : 'hearts';
        this._triggerRunOver(reason);
        return;
      }

      soundEngine.playStumble();
      this._spawnPopup(
        hitPopupX,
        hitPopupY,
        isGrandpa
          ? 'GEMINI! -1 ❤️'
          : isGrandma
          ? 'BEDTIME! -1 ❤️'
          : isDaniel
          ? 'TIGERS! -1 ❤️'
          : isKrystina
          ? 'STOP THAT! -1 ❤️'
          : isSanta
          ? 'HO HO HO! -1 ❤️'
          : isRudolph
          ? 'RED NOSE! -1 ❤️'
          : isReindeer
          ? 'JINGLE! -1 ❤️'
          : 'OUCH! -1 ❤️',
        isGrandpa ? '#22c55e' : isDaniel ? '#facc15' : isReindeer ? '#16a34a' : '#ef4444',
        isGrandpa ? '#052e16' : isDaniel ? '#090d16' : '#ffffff',
        32,
        -98
      );

      if (this.daisy) {
        this.daisy.bark(soundEngine, this.popups, 'GO! WOOF!');
      }
      this._updateHUD(true);
    }
  }

  _handleGoalScored(goal) {
    goal.scored = true;
    goal.celebrateTimer = 1.6;
    this.score += 10;

    soundEngine.playBigGoal();
    spawnFireworks(this.particles, goal.x, goal.y - 120);

    const label = goal.type === 'hoop' ? 'SWISH! +10' : 'GOAL!! +10';
    this._spawnPopup(goal.x + 28, goal.y - 185, label, '#22c55e', '#ffffff', 20);

    if (this.daisy && !this.player.ridingDaisy) {
      this.daisy.bark(soundEngine, this.popups, 'WOOF!');
    }

    if (!this.partyActive) {
      this._addPartyCharge(16);
    }
  }

  _addPartyCharge(amount) {
    this.partyMeter = Math.min(100, this.partyMeter + amount);
    if (this.partyMeter >= 100 && !this.partyActive) {
      this._triggerBirthdayBlast();
    }
  }

  _triggerBirthdayBlast() {
    this.partyActive = true;
    this.partyTimer = PARTY_DURATION;
    this.partyMeter = 100;
    this.confettiTimer = 0;

    soundEngine.playBirthdayBlast();
    spawnConfettiCannon(this.particles, this.worldWidth, this.worldHeight);
    this.popups.push(
      new ComicPopup(
        this.worldWidth * 0.5,
        this.worldHeight * 0.34,
        this.christmasMode ? 'CHRISTMAS BLAST!!' : 'BIRTHDAY BLAST!!',
        this.christmasMode ? '#16a34a' : '#ef4444',
        '#fef08a'
      )
    );

    if (this.daisy && !this.player.ridingDaisy) {
      this.daisy.bark(soundEngine, this.popups, 'PARTY WOOF!');
    }

    this._updateHUD(true);
  }

  /* ========================================================================
     Main Update & Render Loop
     ======================================================================== */

  _loop(timestamp) {
    const dt = Math.min(0.05, Math.max(0.001, (timestamp - this._lastTimestamp) / 1000));
    this._lastTimestamp = timestamp;
    this.time += dt;

    if (this.mode === 'START') {
      this._updateStartScreen(dt);
    } else if (this.mode === 'LEVEL_COMPLETE') {
      // Keep celebratory confetti & fireworks alive behind the Level Complete modal!
      for (const p of this.particles) p.update(dt);
      for (const pop of this.popups) pop.update(dt);
      this.particles = this.particles.filter((p) => p.life > 0);
      this.popups = this.popups.filter((pop) => pop.life > 0);
    } else {
      this._updateGameplay(dt);
    }

    this._render();
    requestAnimationFrame((ts) => this._loop(ts));
  }

  _updateStartScreen(dt) {
    // Gently scroll sunlit rooftops in the background of the Start Screen!
    const idleSpeed = 85;
    this.scrollDistance += idleSpeed * dt;

    for (const roof of this.rooftops) {
      roof.x -= idleSpeed * dt;
      roof.update(dt);
    }
    for (const item of this.collectibles) {
      item.update(dt, idleSpeed);
    }
    this.rooftops = this.rooftops.filter((r) => r.x + r.w > -200);
    this.collectibles = this.collectibles.filter((c) => c.x > -80);

    let rightEdge = this.rooftops.length
      ? this.rooftops[this.rooftops.length - 1].x + this.rooftops[this.rooftops.length - 1].w
      : 0;
    while (rightEdge < this.worldWidth + 600) {
      rightEdge = this.spawner.spawnNextRooftop(
        this.rooftops,
        this.collectibles,
        [],
        [],
        [],
        this.groundBaseY,
        'xavier',
        false,
        false,
        false,
        this.levelConfig,
        false,
        'default',
        this.christmasMode
      );
    }

    // Animate the live character cards & superhero emblem badges!
    drawCharacterCardPreview(this.previewXavierCanvas, 'xavier', this.time, this.christmasMode);
    drawCharacterCardPreview(this.previewIsaacCanvas, 'isaac', this.time, this.christmasMode);
    drawCharacterCardPreview(this.previewKaiaCanvas, 'kaia', this.time, this.christmasMode);
    drawBadgeCanvas(this.badgeVenomCanvas, this.christmasMode ? 'buddy' : 'venom', this.time);
    drawBadgeCanvas(this.badgeSpiderCanvas, this.christmasMode ? 'buddy' : 'spider', this.time);
    drawBadgeCanvas(this.badgeKaiaCanvas, this.christmasMode ? 'troll' : 'ghost', this.time);
  }

  _updateGameplay(dt) {
    // Progressive speed scaled cleanly to the current level's difficulty!
    const levelProgress = Math.min(1, this.levelDistance / this.levelConfig.targetDistance);
    const targetSpeed =
      this.levelConfig.baseSpeed +
      (this.levelConfig.maxSpeed - this.levelConfig.baseSpeed) * levelProgress;
    const activeTarget = this.partyActive
      ? targetSpeed + 45
      : this.player.ridingDaisy
        ? targetSpeed + 35
        : targetSpeed;
    this.speed += (activeTarget - this.speed) * Math.min(1, dt * 1.4);

    const stepDist = this.speed * dt;
    this.scrollDistance += stepDist;
    this.levelDistance += stepDist;
    this.spawner.powerUpCooldown = Math.max(0, this.spawner.powerUpCooldown - dt);
    if (!this.player.ridingDaisy) {
      this.spawner.boneCooldown = Math.max(0, this.spawner.boneCooldown - dt);
    }

    // Update 30-second Super Daisy / Super Winston flight timer!
    if (this.player.ridingDaisy) {
      this.player.daisyRideTimer -= dt;
      if (this.player.daisyRideTimer <= 0) {
        this.player.ridingDaisy = false;
        this.player.daisyRideTimer = 0;
        this.player.invulnTimer = Math.max(this.player.invulnTimer, 2.0);
        this.player.vy = -260;
        if (this.daisy) {
          this.daisy.x = Math.max(54, this.player.x - 96);
          this.daisy.y = this.player.y;
          this.daisy.vy = -220;
        }
        soundEngine.playDaisyFlightEnd();
        spawnStarBurst(this.particles, this.player.x, this.player.y - 45, 16, '#facc15');
        const endMsg = this.selectedCharacter === 'kaia' ? 'GOOD BOY WINSTON!' : 'GOOD GIRL DAISY!';
        this._spawnPopup(this.player.x + 70, this.player.y - this.player.height - 64, endMsg, '#facc15', '#1a1a2e', 24);
        this._updateHUD(true);
      }
    }

    // Update Birthday Blast timer & periodic confetti cannons
    if (this.partyActive) {
      this.partyTimer -= dt;
      this.partyMeter = Math.max(0, (this.partyTimer / PARTY_DURATION) * 100);
      this.confettiTimer -= dt;
      if (this.confettiTimer <= 0) {
        spawnConfettiCannon(this.particles, this.worldWidth, this.worldHeight);
        this.confettiTimer = 1.4;
      }
      if (this.partyTimer <= 0) {
        this.partyActive = false;
        this.partyTimer = 0;
        this.partyMeter = 0;
        this._updateHUD(true);
      }
    }

    // Scroll & gently bob rooftops up and down!
    for (const roof of this.rooftops) {
      roof.x -= stepDist;
      roof.update(dt);
    }

    // Spawn new rooftops (or the Level Finish Gate rooftop once target distance is reached!)
    let rightEdge = this.rooftops.length
      ? this.rooftops[this.rooftops.length - 1].x + this.rooftops[this.rooftops.length - 1].w
      : 0;
    while (rightEdge < this.worldWidth + 750) {
      if (!this.finishGate && this.levelDistance >= this.levelConfig.targetDistance) {
        const res = this.spawner.spawnFinishRooftop(
          this.rooftops,
          this.collectibles,
          this.groundBaseY,
          this.levelConfig,
          this.player.character
        );
        this.finishGate = res.gate;
        rightEdge = res.rightEdge;
      } else {
        rightEdge = this.spawner.spawnNextRooftop(
          this.rooftops,
          this.collectibles,
          this.powerUps,
          this.hazards,
          this.goals,
          this.groundBaseY,
          this.player.character,
          this.player.hasSuit,
          this.partyActive,
          this.player.ridingDaisy,
          this.levelConfig,
          true,
          this.grandparentVariant,
          this.christmasMode
        );
      }
    }

    // Update entities
    for (const item of this.collectibles) item.update(dt, this.speed);
    for (const pu of this.powerUps) pu.update(dt, this.speed);
    for (const hz of this.hazards) {
      hz.update(dt, this.speed);
      if (hz.type === 'grandma' && !hz.announced && !hz.knockedAway && hz.x < this.worldWidth - 20) {
        hz.announced = true;
        soundEngine.playGrandmaBedtime(hz.variant);
      } else if (hz.type === 'daniel' && !hz.announced && !hz.knockedAway && hz.x < this.worldWidth - 20) {
        hz.announced = true;
        soundEngine.playDanielTigers();
      } else if (hz.type === 'krystina' && !hz.announced && !hz.knockedAway && hz.x < this.worldWidth - 20) {
        hz.announced = true;
        soundEngine.playKrystinaStop();
      } else if (hz.type === 'santa' && !hz.announced && !hz.knockedAway && hz.x < this.worldWidth - 20) {
        hz.announced = true;
        soundEngine.playSantaHoHoHo();
      } else if (hz.type === 'rudolph' && !hz.announced && !hz.knockedAway && hz.x < this.worldWidth - 20) {
        hz.announced = true;
        soundEngine.playRudolphMerry();
      } else if (hz.type === 'reindeer' && !hz.announced && !hz.knockedAway && hz.x < this.worldWidth - 20) {
        hz.announced = true;
        soundEngine.playReindeerDash();
      } else if (
        hz.type === 'grandpa' &&
        !hz.isHulk &&
        !hz.knockedAway &&
        hz.x < this.worldWidth - 65 &&
        hz.x - this.player.x < Math.min(285, Math.max(195, (this.worldWidth - this.player.x) * 0.44))
      ) {
        // BOOM! Grandpa / Pa Kim marches in clearly as human first, then transforms into Green Hulk yelling "GEMINI!"
        hz.isHulk = true;
        hz.announced = true;
        hz.transformTimer = 0.6;
        soundEngine.playGrandpaGemini(hz.variant);
        spawnStarBurst(this.particles, hz.x, hz.y - 74, 24, '#22c55e');
      }
    }
    for (const g of this.goals) g.update(dt, this.speed);
    if (this.finishGate) this.finishGate.update(dt, this.speed);

    // Update Player (either flying on Super Daisy OR running/jumping on rooftops!)
    if (this.player.ridingDaisy) {
      const flyUpHeld = this.isFlyUpKeyHeld || (this.isPointerHeld && !this.pointerMovedWhileHeld);
      const dragY = this.isPointerHeld && this.pointerMovedWhileHeld ? this.pointerDragY : null;
      this.player.updateDaisyFlight(
        dt,
        flyUpHeld,
        this.isFlyDownKeyHeld,
        dragY,
        this.rooftops,
        this.speed,
        this.particles,
        this.partyActive,
        this.worldHeight
      );
      if (this.daisy) {
        this.daisy.x = this.player.x;
        this.daisy.y = this.player.y;
        this.daisy.vy = this.player.vy;
        this.daisy.tailPhase += dt * 22;
      }
    } else {
      this.player.update(
        dt,
        this.rooftops,
        this.speed,
        soundEngine,
        this.particles,
        this.popups,
        this.partyActive,
        this.worldHeight,
        this.christmasMode
      );

      // Falling between buildings triggers Game Over with High Score!
      if (this.player.fellIntoGap) {
        this._triggerRunOver('fall');
        return;
      }

      // Update Daisy the Dog sidekick (with close collectible scoop!)
      this.daisy.update(
        dt,
        this.player,
        this.rooftops,
        this.hazards,
        this.collectibles,
        this.speed,
        this.worldHeight,
        this.particles,
        this.partyActive,
        (item, byDaisy) => this._handleCollectItem(item, byDaisy)
      );
    }

    // Collisions: Player <-> Collectibles (must jump up into aerial arcs to score!)
    const pBox = this.player.getHitbox();
    const pCenterX = pBox.x + pBox.w * 0.5;
    const pCenterY = pBox.y + pBox.h * 0.5;
    const collectPad = this.player.ridingDaisy ? 44 : 26;

    for (const item of this.collectibles) {
      if (item.collected) continue;
      const dist = Math.hypot(pCenterX - item.x, pCenterY - item.y);
      if (dist < item.radius + collectPad) {
        item.collected = true;
        this._handleCollectItem(item, false);
      }
    }

    // Collisions: Player <-> Hero & Dog Bone Power-Ups
    for (const pu of this.powerUps) {
      if (pu.collected) continue;
      const dist = Math.hypot(pCenterX - pu.x, pCenterY - pu.y);
      if (dist < pu.radius + (this.player.ridingDaisy ? 52 : 42)) {
        pu.collected = true;
        this._handlePowerUpCollect(pu);
      }
    }

    // Collisions: Player <-> Rooftop Sports Goals
    for (const goal of this.goals) {
      if (goal.scored) continue;
      if (rectsOverlap(pBox, goal.getTriggerZone())) {
        this._handleGoalScored(goal);
      }
    }

    // Collisions: Player <-> Hazards
    for (const hz of this.hazards) {
      if (hz.hit || hz.knockedAway) continue;
      if (rectsOverlap(pBox, hz.getHitbox())) {
        this._handleHazardHit(hz);
        if (this.mode !== 'PLAYING') return;
      }
    }

    // Check crossing the Level Finish Line Arch!
    if (this.finishGate && !this.finishGate.crossed && this.player.x >= this.finishGate.x - 16) {
      this.finishGate.crossed = true;
      this._completeLevel();
      return;
    }

    // Update visual effects
    for (const p of this.particles) p.update(dt);
    for (const r of this.tapRipples) r.update(dt);
    for (const pop of this.popups) pop.update(dt);

    // Cleanup off-screen / expired objects
    this.rooftops = this.rooftops.filter((r) => r.x + r.w > -220);
    this.collectibles = this.collectibles.filter((c) => !c.collected && c.x > -100);
    this.powerUps = this.powerUps.filter((p) => !p.collected && p.x > -100);
    this.hazards = this.hazards.filter(
      (h) => h.x > -140 && (!h.knockedAway || h.x < this.worldWidth + 600) && h.y < this.worldHeight + 250
    );
    this.goals = this.goals.filter((g) => g.x > -180);
    this.particles = this.particles.filter((p) => p.life > 0);
    if (this.particles.length > 90) {
      this.particles.splice(0, this.particles.length - 90);
    }
    this.tapRipples = this.tapRipples.filter((r) => r.life > 0);
    this.popups = this.popups.filter((pop) => pop.life > 0);
    if (this.popups.length > 6) {
      this.popups.splice(0, this.popups.length - 6);
    }

    this._updateHUD(false);
  }

  _updateHUD(forceBadgeRedraw = false) {
    const cache = this._hudCache || (this._hudCache = {});

    if (forceBadgeRedraw || cache.score !== this.score) {
      cache.score = this.score;
      this.scoreValueEl.textContent = String(this.score);
    }

    if (forceBadgeRedraw || cache.level !== this.level) {
      cache.level = this.level;
      this.levelBadgeText.textContent = `LVL ${this.level}`;
    }

    const lvlPct = Math.max(
      0,
      Math.min(100, Math.round((this.levelDistance / this.levelConfig.targetDistance) * 100))
    );
    if (forceBadgeRedraw || cache.lvlPct !== lvlPct) {
      cache.lvlPct = lvlPct;
      this.levelFillBar.style.width = `${lvlPct}%`;
    }

    const pct = Math.max(0, Math.min(100, Math.round(this.partyMeter)));
    if (forceBadgeRedraw || cache.pct !== pct) {
      cache.pct = pct;
      this.partyBarFill.style.width = `${pct}%`;
      this.partyMeterWrap.setAttribute('aria-valuenow', String(pct));
    }

    if (forceBadgeRedraw || cache.partyActive !== this.partyActive) {
      cache.partyActive = this.partyActive;
      this.partyMeterWrap.classList.toggle('party-active', this.partyActive);
      this.partyBlastPill.classList.toggle('hidden', !this.partyActive);
    }

    if (this.player) {
      if (this.heartsPill && (forceBadgeRedraw || cache.hearts !== this.player.hearts)) {
        cache.hearts = this.player.hearts;
        this.heartsPill.dataset.hearts = String(this.player.hearts);
        this.heartIcons.forEach((icon, idx) => {
          icon.classList.toggle('lost', idx >= this.player.hearts);
        });
      }

      const riding = this.player.ridingDaisy && this.player.daisyRideTimer > 0;
      if (forceBadgeRedraw || cache.riding !== riding) {
        cache.riding = riding;
        this.daisyRidePill.classList.toggle('hidden', !riding);
        if (riding && this.daisyRideLabel) {
          this.daisyRideLabel.textContent = `SUPER ${this._getDogName(true)}`;
        }
      }
      if (riding) {
        const secs = Math.max(1, Math.ceil(this.player.daisyRideTimer));
        if (forceBadgeRedraw || cache.rideSecs !== secs) {
          cache.rideSecs = secs;
          this.daisyRideTimeEl.textContent = `${secs}s`;
        }
        const ending = this.player.daisyRideTimer <= 4.0;
        if (forceBadgeRedraw || cache.rideEnding !== ending) {
          cache.rideEnding = ending;
          this.daisyRidePill.classList.toggle('ending', ending);
        }
      } else {
        cache.rideSecs = -1;
        cache.rideEnding = false;
      }

      const showXmasHud = this.christmasMode && !this.partyActive && !riding;
      if (this.hudChristmasCountdown && (forceBadgeRedraw || cache.showXmasHud !== showXmasHud)) {
        cache.showXmasHud = showXmasHud;
        this.hudChristmasCountdown.classList.toggle('hidden', !showXmasHud);
      }

      if (forceBadgeRedraw || cache.hasSuit !== this.player.hasSuit) {
        cache.hasSuit = this.player.hasSuit;
        this.heroStatusBadge.classList.toggle('powered', this.player.hasSuit);
      }

      const badgeType = this.player.hasSuit
        ? this.christmasMode
          ? this.player.character === 'kaia'
            ? 'troll'
            : 'buddy'
          : this.player.character === 'xavier'
            ? 'venom'
            : this.player.character === 'kaia'
              ? 'ghost'
              : 'spider'
        : this.player.character;
      const shouldRedrawVenom = badgeType === 'venom' && this.time - (cache.lastBadgeDraw || 0) >= 0.12;
      if (forceBadgeRedraw || cache.badgeType !== badgeType || shouldRedrawVenom) {
        cache.badgeType = badgeType;
        cache.lastBadgeDraw = this.time;
        drawBadgeCanvas(this.heroStatusCanvas, badgeType, this.time);
      }
    }
  }

  _render() {
    this.ctx.save();
    this.ctx.setTransform(this.dpr * this.scale, 0, 0, this.dpr * this.scale, 0, 0);

    this.renderer.render(this.ctx, {
      worldWidth: this.worldWidth,
      worldHeight: this.worldHeight,
      time: this.time,
      scrollDistance: this.scrollDistance,
      partyActive: this.partyActive,
      christmasMode: this.christmasMode,
      christmasBannerText: this._xmasCountdown
        ? this._xmasCountdown.banner
        : '★ MERRY CHRISTMAS! ★',
      levelTheme: this.mode === 'START' ? 'sunny' : this.levelConfig.theme,
      finishGate: this.finishGate,
      rooftops: this.rooftops,
      goals: this.goals,
      hazards: this.hazards,
      collectibles: this.collectibles,
      powerUps: this.powerUps,
      player: this.player,
      daisy: this.daisy,
      particles: this.particles,
      tapRipples: this.tapRipples,
      popups: this.popups,
    });

    this.ctx.restore();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new SuperRooftopGame();
});
