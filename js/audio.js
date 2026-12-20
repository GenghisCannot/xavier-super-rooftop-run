/**
 * Modular Web Audio Engine for Xavier's Super Rooftop Run
 * -------------------------------------------------------
 * - Zero external audio files required in v1: all SFX are cleanly synthesized
 *   with Web Audio API oscillators, envelopes, and filtered noise bursts.
 * - Future-proofed for Xavier's recorded voice clips via `js/voiceConfig.js`
 *   and `assets/audio/voices/manifest.json` with zero 404 console spam.
 * - Cleanly unlocks on iOS/iPad Safari on the very first user tap.
 */

import {
  VOICE_BASE_PATH,
  VOICE_COOLDOWN_MS,
  VOICE_EVENT_COOLDOWN_MS,
  VOICE_CONFIG,
} from './voiceConfig.js?v=28';

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.noiseBuffer = null;
    this.muted = false;
    this.unlocked = false;
    this.christmasMode = false;
    this._xmasMusicTimer = null;
    this._xmasMusicStep = 0;
    this._xmasMusicPlaying = false;

    /** @type {Map<string, AudioBuffer>} */
    this.voiceBuffers = new Map();
    this.voicesLoaded = false;
    this.loadingVoices = false;

    this.lastAnyVoiceTime = 0;
    /** @type {Map<string, number>} */
    this.lastEventVoiceTime = new Map();
    this.activeVoiceSource = null;
    this.activeEnemyVoiceSource = null;
    this.activeBirthdaySource = null;
    this._preloadPromise = null;

    // Restore mute preference if available
    try {
      const saved = localStorage.getItem('xavier_run_muted');
      if (saved === '1') this.muted = true;
    } catch {
      // Ignore storage restrictions
    }
  }

  setChristmasMode(enabled) {
    this.christmasMode = Boolean(enabled);
    if (!this.christmasMode) {
      this.stopChristmasMusic();
    }
  }

  /** Must be called inside a user gesture (tap / click / keydown) */
  unlock() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.72;
      this.masterGain.connect(this.ctx.destination);
      this.noiseBuffer = this._createNoiseBuffer();
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    if (!this.unlocked && this.ctx) {
      // Prime iOS Safari Web Audio with a silent 1-sample buffer
      try {
        const silent = this.ctx.createBuffer(1, 1, 22050);
        const src = this.ctx.createBufferSource();
        src.buffer = silent;
        src.connect(this.ctx.destination);
        src.start(0);
        this.unlocked = true;
      } catch {
        // Ignore
      }
    }

    if (!this.voicesLoaded && !this.loadingVoices) {
      this.preloadConfiguredVoices();
    }
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.muted ? 0 : 0.72,
        this.ctx.currentTime,
        0.02
      );
    }
    if (this.muted) {
      this.stopChristmasMusic();
      for (const prop of ['activeVoiceSource', 'activeEnemyVoiceSource', 'activeBirthdaySource']) {
        if (this[prop]) {
          try {
            this[prop].stop();
          } catch {
            // Ignore
          }
          this[prop] = null;
        }
      }
    }
    try {
      localStorage.setItem('xavier_run_muted', this.muted ? '1' : '0');
    } catch {
      // Ignore
    }
    return this.muted;
  }

  toggleMute() {
    this.unlock();
    return this.setMuted(!this.muted);
  }

  /**
   * Preloads only voice clips that are explicitly enabled in voiceConfig.js
   * or listed in assets/audio/voices/manifest.json — guaranteeing zero 404 spam.
   */
  preloadConfiguredVoices() {
    if (this.voicesLoaded) return Promise.resolve();
    if (this._preloadPromise) return this._preloadPromise;
    this.loadingVoices = true;

    this._preloadPromise = (async () => {
      const availableFiles = new Set();
      try {
        const resp = await fetch(`${VOICE_BASE_PATH}manifest.json`, {
          cache: 'no-cache',
        });
        if (resp.ok) {
          const data = await resp.json();
          if (Array.isArray(data?.available)) {
            for (const f of data.available) {
              if (typeof f === 'string') availableFiles.add(f);
            }
          }
        }
      } catch {
        // Silently ignore if running from file:// or offline
      }

      const loadTasks = [];
      for (const [eventKey, cfg] of Object.entries(VOICE_CONFIG)) {
        if (!cfg || !cfg.file) continue;
        if (!cfg.enabled && !availableFiles.has(cfg.file)) continue;

        const url = `${VOICE_BASE_PATH}${cfg.file}?v=21`;
        loadTasks.push(
          fetch(url)
            .then((r) => (r.ok ? r.arrayBuffer() : null))
            .then((buf) => (buf && this.ctx ? this.ctx.decodeAudioData(buf) : null))
            .then((decoded) => {
              if (decoded) this.voiceBuffers.set(eventKey, decoded);
            })
            .catch(() => {
              // Gracefully fall back to synthesized SFX
            })
        );
      }

      await Promise.all(loadTasks);
      this.voicesLoaded = true;
      this.loadingVoices = false;
    })();

    return this._preloadPromise;
  }

  /**
   * Plays a preloaded human voice clip on a dedicated channel ('voice' | 'enemy' | 'birthday').
   */
  _playPreloadedClip(eventKey, { volume = 1.12, slot = 'voice', onEnded = null } = {}) {
    if (this.muted || !this.ctx || !this.masterGain) return false;
    const buffer = this.voiceBuffers.get(eventKey);
    if (!buffer) return false;

    const slotProp =
      slot === 'birthday'
        ? 'activeBirthdaySource'
        : slot === 'enemy'
        ? 'activeEnemyVoiceSource'
        : 'activeVoiceSource';

    try {
      if (this[slotProp]) {
        try {
          this[slotProp].stop();
        } catch {
          // Ignore
        }
        this[slotProp] = null;
      }

      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      const gain = this.ctx.createGain();
      gain.gain.value = volume;
      source.connect(gain);
      gain.connect(this.masterGain);
      source.onended = () => {
        if (this[slotProp] === source) {
          this[slotProp] = null;
        }
        if (typeof onEnded === 'function') {
          onEnded();
        }
      };
      source.start(0);
      this[slotProp] = source;
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Attempts to play a custom recorded voice clip for `eventKey`.
   * Enforces cooldown so clips never overlap chaotically.
   * Returns true if a voice clip played, false if falling back to SFX only.
   */
  playVoiceEvent(eventKey) {
    if (this.muted || !this.ctx || !this.masterGain) return false;
    const buffer = this.voiceBuffers.get(eventKey);
    if (!buffer) return false;

    const now = performance.now();
    if (now - this.lastAnyVoiceTime < VOICE_COOLDOWN_MS) return false;

    const lastForEvent = this.lastEventVoiceTime.get(eventKey) || 0;
    if (now - lastForEvent < VOICE_EVENT_COOLDOWN_MS) return false;

    try {
      if (this.activeVoiceSource) {
        try {
          this.activeVoiceSource.stop();
        } catch {
          // Ignore
        }
      }
      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      const gain = this.ctx.createGain();
      gain.gain.value = 1.05;
      source.connect(gain);
      gain.connect(this.masterGain);
      source.onended = () => {
        if (this.activeVoiceSource === source) {
          this.activeVoiceSource = null;
        }
      };
      source.start(0);
      this.activeVoiceSource = source;
      this.lastAnyVoiceTime = now;
      this.lastEventVoiceTime.set(eventKey, now);
      return true;
    } catch {
      return false;
    }
  }

  _ready() {
    if (this.muted) return false;
    if (!this.ctx || !this.masterGain) return false;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  _createNoiseBuffer() {
    const length = Math.floor(this.ctx.sampleRate * 0.6);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  _tone(type, startFreq, endFreq, duration, volume = 0.25, delay = 0) {
    if (!this._ready()) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, startFreq), now);
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.015, duration * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  _noise(filterType, freqStart, freqEnd, q, duration, volume = 0.22, delay = 0) {
    if (!this._ready() || !this.noiseBuffer) return;
    const now = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    }

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(now);
    src.stop(now + duration + 0.02);
  }

  /* ========================================================================
     Synthesized Saturday-Morning Cartoon Sound Effects
     ======================================================================== */

  playSelect(character) {
    this.unlock();
    const eventKey = character === 'xavier' ? 'selectXavier' : 'selectIsaac';
    if (character !== 'kaia') {
      this.playVoiceEvent(eventKey);
    }

    // Cheerful hero pop chord (extra bright sparkle pitch for Kaia!)
    const mul = character === 'kaia' ? 1.18 : 1;
    this._tone('triangle', 330 * mul, 520 * mul, 0.12, 0.26, 0);
    this._tone('sine', 523.25 * mul, 659.25 * mul, 0.16, 0.22, 0.07);
    this._tone('triangle', 783.99 * mul, 1046.5 * mul, 0.22, 0.24, 0.13);
  }

  _sleighBell(delay = 0, vol = 0.085) {
    // Crisp high festive sleigh-bell shimmer (only used in Christmas Mode!)
    this._noise('highpass', 5400, 7200, 1.8, 0.085, vol, delay);
    this._tone('sine', 2637.02, 2637.02, 0.08, vol * 0.65, delay);
    this._tone('sine', 3135.96, 3135.96, 0.09, vol * 0.55, delay + 0.025);
  }

  playJump() {
    // Bouncy cartoon spring "boing!"
    this._tone('sine', 240, 590, 0.16, 0.28, 0);
    this._tone('triangle', 320, 680, 0.12, 0.16, 0.02);
    if (this.christmasMode) {
      this._sleighBell(0.01, 0.07);
    }
  }

  playDoubleJump(character, hasSuit) {
    if (this.christmasMode) {
      this._sleighBell(0, 0.085);
      this._sleighBell(0.06, 0.065);
    }
    if (hasSuit && (character === 'isaac' || character === 'kaia')) {
      // Iconic web-sling "THWIP!" (brighter sparkle pitch for Super Kaia!)
      const pitch = character === 'kaia' ? 1.15 : 1;
      this._noise('bandpass', 2600 * pitch, 950 * pitch, 5.5, 0.13, 0.36, 0);
      this._tone('triangle', 620 * pitch, 1480 * pitch, 0.1, 0.18, 0.01);
      return;
    }

    if (hasSuit && character === 'xavier') {
      // Organic Venom symbiote tendril "SHWIP-WHOOSH!"
      this._noise('bandpass', 720, 2100, 3.2, 0.18, 0.32, 0);
      this._tone('sawtooth', 140, 340, 0.15, 0.16, 0);
      this._tone('sine', 260, 580, 0.14, 0.18, 0.03);
      return;
    }

    // Playful mid-air flip pop
    this._tone('sine', 380, 820, 0.15, 0.24, 0);
    this._tone('triangle', 520, 960, 0.11, 0.16, 0.03);
  }

  playPowerUp(character) {
    const isVenom = character === 'xavier';
    this.playVoiceEvent(isVenom ? 'powerUpVenom' : 'powerUpSpider');
    if (this.christmasMode) {
      this._sleighBell(0, 0.1);
      this._sleighBell(0.09, 0.1);
    }

    if (isVenom) {
      // Friendly cartoon Venom symbiote roar/whoosh + power chord!
      this._noise('bandpass', 300, 1400, 2.2, 0.36, 0.28, 0);
      this._tone('sawtooth', 110, 210, 0.26, 0.19, 0);
      this._tone('sawtooth', 210, 155, 0.22, 0.16, 0.16);
      // Heroic rising sting
      this._tone('triangle', 261.6, 523.2, 0.22, 0.22, 0.14);
      this._tone('triangle', 392.0, 784.0, 0.28, 0.22, 0.24);
    } else {
      // Spider-Issac / Super-Kaia energetic web zing + bright hero fanfare
      const mul = character === 'kaia' ? 1.12 : 1;
      this._noise('bandpass', 2400 * mul, 1100 * mul, 5.0, 0.14, 0.26, 0);
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        this._tone('triangle', n * mul, n * mul * 1.03, 0.16, 0.22, idx * 0.065);
      });
    }
  }

  playSuitLost(character) {
    this.playVoiceEvent('suitLost');

    if (character === 'xavier') {
      // Comical stretchy symbiote splat-bloop
      this._noise('lowpass', 1400, 260, 2.5, 0.26, 0.3, 0);
      this._tone('sawtooth', 320, 110, 0.22, 0.16, 0);
      this._tone('sine', 440, 190, 0.2, 0.22, 0.06);
    } else {
      // Playful web twang-poof
      this._noise('bandpass', 1900, 600, 3.0, 0.2, 0.26, 0);
      this._tone('triangle', 540, 210, 0.24, 0.22, 0);
      this._tone('sine', 340, 170, 0.18, 0.18, 0.08);
    }
  }

  playStumble() {
    // Goofy rubber cartoon "BOING-WOBBLE!" (friendly & silly!)
    this._tone('sine', 190, 420, 0.11, 0.26, 0);
    this._tone('sine', 420, 210, 0.12, 0.24, 0.1);
    this._tone('triangle', 220, 340, 0.12, 0.18, 0.2);
  }

  playTrampolineBounce() {
    // Extra big joyful spring bounce when saved from a rooftop gap
    this._tone('sine', 180, 740, 0.26, 0.3, 0);
    this._tone('triangle', 260, 880, 0.22, 0.18, 0.04);
  }

  playCollect(type, combo = 1) {
    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (this._lastCollectSfxMs && nowMs - this._lastCollectSfxMs < 45 && type !== 'gift' && type !== 'cupcake') {
      return;
    }
    this._lastCollectSfxMs = nowMs;

    if (this.christmasMode) {
      // Sparkling Christmas glockenspiel & sleigh-bell chime!
      const boost = Math.min(combo, 10);
      const base = (type === 'gift' || type === 'cupcake' ? 659.25 : 587.33) * Math.pow(2, boost / 20);
      this._tone('sine', base * 2, base * 2.01, 0.15, 0.16, 0);
      this._tone('triangle', base * 1.5, base * 1.51, 0.14, 0.14, 0.035);
      this._sleighBell(0.01, 0.065);
      return;
    }

    if (type === 'gift' || type === 'cupcake') {
      // Extra festive birthday present / cupcake sparkle chord!
      this._tone('triangle', 587.33, 880, 0.13, 0.24, 0);
      this._tone('sine', 783.99, 1174.66, 0.16, 0.22, 0.055);
      this._tone('triangle', 1046.5, 1318.5, 0.2, 0.2, 0.11);
      return;
    }

    if (type === 'pizza') {
      this.playVoiceEvent('pizzaCollect');
      // Extra sparkly pizza chime!
      this._tone('triangle', 587.3, 880, 0.12, 0.24, 0);
      this._tone('sine', 880, 1174.6, 0.18, 0.22, 0.07);
      return;
    }

    // Pop/chime gently pitching up with combo
    const semitoneBoost = Math.min(combo, 10);
    const base = 523.25 * Math.pow(2, semitoneBoost / 18);
    this._tone('sine', base, base * 1.28, 0.11, 0.22, 0);
    this._tone('triangle', base * 1.5, base * 1.52, 0.13, 0.14, 0.045);
  }

  playDaisyBark() {
    // Adorable cartoon double "ARF! ARF!"
    this._tone('triangle', 460, 760, 0.075, 0.22, 0);
    this._tone('triangle', 720, 380, 0.075, 0.18, 0.065);
    this._noise('bandpass', 1400, 900, 2.0, 0.06, 0.1, 0.01);

    this._tone('triangle', 500, 840, 0.075, 0.22, 0.17);
    this._tone('triangle', 800, 420, 0.08, 0.18, 0.235);
    this._noise('bandpass', 1500, 950, 2.0, 0.06, 0.1, 0.18);
  }

  playBigGoal() {
    this.playVoiceEvent('bigGoal');

    // Crowd cheer swell + stadium fanfare + firework pops
    this._noise('bandpass', 900, 1700, 1.2, 0.55, 0.22, 0.02);
    const fanfare = [523.25, 659.25, 783.99, 1046.5];
    fanfare.forEach((f, idx) => {
      this._tone('triangle', f, f, 0.18, 0.22, idx * 0.08);
      this._tone('sine', f * 0.5, f * 0.5, 0.18, 0.12, idx * 0.08);
    });
    // Firework pops
    this._noise('highpass', 1800, 900, 1.5, 0.09, 0.2, 0.28);
    this._noise('highpass', 2200, 1100, 1.5, 0.1, 0.2, 0.42);
  }

  playBirthdayBlast() {
    this.playVoiceEvent('birthdayParty');

    // Party popper POP + joyful Happy Birthday motif!
    this._noise('highpass', 1600, 600, 1.2, 0.12, 0.34, 0);
    const melody = [
      { f: 523.25, t: 0.04, d: 0.12 },
      { f: 523.25, t: 0.16, d: 0.1 },
      { f: 587.33, t: 0.27, d: 0.18 },
      { f: 523.25, t: 0.46, d: 0.18 },
      { f: 698.46, t: 0.65, d: 0.2 },
      { f: 659.25, t: 0.87, d: 0.34 },
    ];
    for (const n of melody) {
      this._tone('triangle', n.f, n.f * 1.01, n.d, 0.26, n.t);
      this._tone('sine', n.f * 2, n.f * 2, n.d * 0.7, 0.1, n.t);
    }
  }

  playDaisyFlightStart() {
    // Super heroic ascending flight fanfare + excited Daisy double-bark!
    this.playDaisyBark();
    const notes = [440, 554.37, 659.25, 880, 1108.73];
    notes.forEach((f, idx) => {
      this._tone('triangle', f, f * 1.03, 0.18, 0.22, 0.05 + idx * 0.065);
    });
    this._noise('bandpass', 700, 2200, 2.0, 0.32, 0.18, 0.05);
  }

  playDaisyFlyBoost() {
    // Gentle airy cape whoosh when lifting up on Super Daisy
    this._noise('bandpass', 650, 1550, 2.4, 0.12, 0.12, 0);
    this._tone('sine', 420, 660, 0.1, 0.1, 0);
  }

  playDaisyFlightEnd() {
    // Soft landing chime + encouraging Daisy bark
    this._tone('triangle', 783.99, 523.25, 0.22, 0.2, 0);
    this._tone('sine', 523.25, 392.0, 0.25, 0.18, 0.12);
    this.playDaisyBark();
  }

  playLevelComplete() {
    // Big celebratory victory fanfare + fireworks + happy Daisy bark!
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0.0, 0.1, 0.2, 0.32, 0.48, 0.6];
    const durs  = [0.12, 0.12, 0.14, 0.18, 0.12, 0.42];
    notes.forEach((f, idx) => {
      this._tone('triangle', f, f * 1.01, durs[idx], 0.26, times[idx]);
      this._tone('sine', f * 0.5, f * 0.5, durs[idx], 0.12, times[idx]);
    });
    this._noise('highpass', 1700, 750, 1.4, 0.12, 0.22, 0.34);
    this._noise('highpass', 2100, 950, 1.4, 0.14, 0.24, 0.62);
  }

  playRunOver() {
    // Warm, playful cartoon "great try!" cadence (never scary for a 4-year-old!)
    this._tone('triangle', 523.25, 440, 0.18, 0.22, 0);
    this._tone('triangle', 440, 392, 0.18, 0.2, 0.16);
    this._tone('triangle', 392, 329.63, 0.28, 0.22, 0.32);
    this._tone('sine', 261.63, 261.63, 0.35, 0.16, 0.52);
  }

  playGrandmaBedtime(variant = 'default') {
    if (!this._ready()) return;
    const clipKey = variant === 'linda_kim' ? 'maLindaBedtime' : 'grandmaBedtime';
    // Soft twinkling lullaby accent + Gemini 2.5 Flash TTS voice ("Time for bed!")
    this._tone('sine', 783.99, 783.99, 0.12, 0.1, 0);
    this._tone('sine', 659.25, 659.25, 0.14, 0.1, 0.09);
    const played = this._playPreloadedClip(clipKey, { volume: 1.18, slot: 'enemy' });
    if (!played) {
      this._tone('triangle', 523.25, 523.25, 0.18, 0.16, 0.18);
      this._tone('sine', 587.33, 587.33, 0.22, 0.14, 0.3);
      if (this._preloadPromise) {
        this._preloadPromise.then(() => {
          if (!this.muted) this._playPreloadedClip(clipKey, { volume: 1.18, slot: 'enemy' });
        });
      }
    }
  }

  playGrandpaGemini(variant = 'default') {
    if (!this._ready()) return;
    const clipKey = variant === 'linda_kim' ? 'paKimGemini' : 'grandpaGemini';
    // Heroic green-giant gamma surge rumble + Gemini 2.5 Flash TTS shout ("Gemini!")
    this._tone('sawtooth', 95, 190, 0.22, 0.16, 0);
    this._tone('triangle', 140, 280, 0.2, 0.17, 0.06);
    this._noise('lowpass', 720, 220, 2.2, 0.24, 0.16, 0.03);
    const played = this._playPreloadedClip(clipKey, { volume: 1.24, slot: 'enemy' });
    if (!played && this._preloadPromise) {
      this._preloadPromise.then(() => {
        if (!this.muted) this._playPreloadedClip(clipKey, { volume: 1.24, slot: 'enemy' });
      });
    }
  }

  playDanielTigers() {
    if (!this._ready()) return;
    // Quick upbeat footy horn cheer accent + Gemini 2.5 Flash TTS voice ("Go the Tigers!")
    this._tone('triangle', 392.0, 523.25, 0.11, 0.11, 0);
    this._tone('triangle', 523.25, 659.25, 0.14, 0.11, 0.08);
    const played = this._playPreloadedClip('danielTigers', { volume: 1.22, slot: 'enemy' });
    if (!played && this._preloadPromise) {
      this._preloadPromise.then(() => {
        if (!this.muted) this._playPreloadedClip('danielTigers', { volume: 1.22, slot: 'enemy' });
      });
    }
  }

  playKrystinaStop() {
    if (!this._ready()) return;
    // Playful mom-calling-out chime accent + Gemini 2.5 Flash TTS voice ("Stop that, boys!")
    this._tone('sine', 659.25, 587.33, 0.11, 0.1, 0);
    this._tone('sine', 523.25, 523.25, 0.13, 0.1, 0.09);
    const played = this._playPreloadedClip('krystinaStop', { volume: 1.2, slot: 'enemy' });
    if (!played && this._preloadPromise) {
      this._preloadPromise.then(() => {
        if (!this.muted) this._playPreloadedClip('krystinaStop', { volume: 1.2, slot: 'enemy' });
      });
    }
  }

  playHappyBirthdaySong(onEnded = null) {
    this.unlock();
    if (!this._ready()) return;
    this.stopHappyBirthdaySong();
    const played = this._playPreloadedClip('happyBirthdayXavier', {
      volume: 1.18,
      slot: 'birthday',
      onEnded,
    });
    if (!played) {
      const wait = this._preloadPromise || this.preloadConfiguredVoices();
      wait.then(() => {
        if (!this.muted && !this.activeBirthdaySource) {
          this._playPreloadedClip('happyBirthdayXavier', {
            volume: 1.18,
            slot: 'birthday',
            onEnded,
          });
        }
      });
    }
  }

  stopHappyBirthdaySong() {
    if (this.activeBirthdaySource) {
      try {
        this.activeBirthdaySource.stop();
      } catch {
        // Ignore
      }
      this.activeBirthdaySource = null;
    }
  }

  playBlowCandlesCheer() {
    this.unlock();
    if (!this._ready()) return;
    // Playful wind-puff "WHOOSH!" + party popper sparkle + warm human birthday cheer!
    this._noise('bandpass', 1200, 420, 1.4, 0.26, 0.28, 0);
    this._noise('highpass', 1800, 800, 1.2, 0.14, 0.26, 0.22);
    const sparkle = [587.33, 739.99, 880, 1174.66];
    sparkle.forEach((f, idx) => {
      this._tone('triangle', f, f * 1.02, 0.18, 0.16, 0.2 + idx * 0.06);
    });
    this.stopHappyBirthdaySong();
    const played = this._playPreloadedClip('xavierBlowCandles', {
      volume: 1.18,
      slot: 'birthday',
    });
    if (!played && this._preloadPromise) {
      this._preloadPromise.then(() => {
        if (!this.muted) {
          this._playPreloadedClip('xavierBlowCandles', { volume: 1.18, slot: 'birthday' });
        }
      });
    }
  }

  /* ========================================================================
     Christmas Mode Music, Voices & Festive Victory Fanfare
     ======================================================================== */

  startChristmasMusic() {
    if (!this.christmasMode || this.muted || this._xmasMusicPlaying) return;
    this.unlock();
    if (!this._ready()) return;
    this._xmasMusicPlaying = true;
    this._xmasMusicStep = 0;

    // Cheerful Jingle Bells + We Wish You a Merry Christmas celesta music-box loop!
    // [freqHz, durBeats] where 0 = rest; gentle low volume so gameplay & voices shine clearly
    const E5 = 659.25, F5 = 698.46, G5 = 783.99, C5 = 523.25, D5 = 587.33, A5 = 880.0, B4 = 493.88, A4 = 440.0, G4 = 392.0;
    const melody = [
      // "Jingle bells, jingle bells, jingle all the way!"
      [E5, 1], [E5, 1], [E5, 2],
      [E5, 1], [E5, 1], [E5, 2],
      [E5, 1], [G5, 1], [C5, 1.5], [D5, 0.5],
      [E5, 3], [0, 1],
      // "Oh what fun it is to ride in a one-horse open sleigh!"
      [F5, 1], [F5, 1], [F5, 1.5], [F5, 0.5],
      [F5, 1], [E5, 1], [E5, 1], [E5, 1],
      [E5, 1], [D5, 1], [D5, 1], [E5, 1],
      [D5, 2], [G5, 2],
      // "Jingle bells, jingle bells, jingle all the way!"
      [E5, 1], [E5, 1], [E5, 2],
      [E5, 1], [E5, 1], [E5, 2],
      [E5, 1], [G5, 1], [C5, 1.5], [D5, 0.5],
      [E5, 3], [0, 1],
      // "Oh what fun it is to ride in a one-horse open sleigh!"
      [F5, 1], [F5, 1], [F5, 1.5], [F5, 0.5],
      [F5, 1], [E5, 1], [E5, 1], [E5, 1],
      [G5, 1], [G5, 1], [F5, 1], [D5, 1],
      [C5, 3], [0, 1],
      // Gentle bass sparkle turnaround
      [G4, 1], [C5, 1], [E5, 1], [G5, 1],
      [A5, 1], [G5, 1], [F5, 1], [D5, 1],
      [B4, 1], [A4, 1], [G4, 2],
    ];
    const beatMs = 235;

    const tick = () => {
      if (!this._xmasMusicPlaying || !this.christmasMode || this.muted) {
        this.stopChristmasMusic();
        return;
      }
      if (!this._ready()) {
        this._xmasMusicTimer = setTimeout(tick, 350);
        return;
      }
      const [freq, beats] = melody[this._xmasMusicStep % melody.length];
      this._xmasMusicStep++;
      if (freq > 0) {
        // Warm music-box chime + soft harmonic sparkle
        this._tone('triangle', freq, freq, Math.min(0.42, beats * 0.2), 0.055, 0);
        this._tone('sine', freq * 2, freq * 2, Math.min(0.28, beats * 0.14), 0.022, 0.01);
        // Subtle gentle sleigh-bell pulse every other note
        if (this._xmasMusicStep % 2 === 1) {
          this._noise('highpass', 5800, 7400, 1.6, 0.05, 0.022, 0);
        }
      }
      this._xmasMusicTimer = setTimeout(tick, Math.round(beats * beatMs));
    };

    tick();
  }

  stopChristmasMusic() {
    this._xmasMusicPlaying = false;
    if (this._xmasMusicTimer) {
      clearTimeout(this._xmasMusicTimer);
      this._xmasMusicTimer = null;
    }
  }

  playSantaHoHoHo() {
    if (!this._ready()) return;
    this._sleighBell(0, 0.11);
    this._sleighBell(0.11, 0.09);
    const played = this._playPreloadedClip('santaHoHoHo', { volume: 1.24, slot: 'enemy' });
    if (!played && this._preloadPromise) {
      this._preloadPromise.then(() => {
        if (!this.muted) this._playPreloadedClip('santaHoHoHo', { volume: 1.24, slot: 'enemy' });
      });
    }
  }

  playRudolphMerry() {
    if (!this._ready()) return;
    this._sleighBell(0, 0.1);
    this._tone('sine', 880, 1174.66, 0.14, 0.1, 0.02);
    const played = this._playPreloadedClip('rudolphMerry', { volume: 1.2, slot: 'enemy' });
    if (!played && this._preloadPromise) {
      this._preloadPromise.then(() => {
        if (!this.muted) this._playPreloadedClip('rudolphMerry', { volume: 1.2, slot: 'enemy' });
      });
    }
  }

  playReindeerDash() {
    if (!this._ready()) return;
    this._sleighBell(0, 0.1);
    this._sleighBell(0.08, 0.09);
    const played = this._playPreloadedClip('reindeerDash', { volume: 1.18, slot: 'enemy' });
    if (!played && this._preloadPromise) {
      this._preloadPromise.then(() => {
        if (!this.muted) this._playPreloadedClip('reindeerDash', { volume: 1.18, slot: 'enemy' });
      });
    }
  }

  playChristmasVictory() {
    this.unlock();
    if (!this._ready()) return;
    this.stopChristmasMusic();
    this.stopHappyBirthdaySong();
    // Celebratory "We Wish You a Merry Christmas!" sparkling bell fanfare + sleigh bells!
    const fanfare = [
      [392.0, 0.0, 0.18],   // G4
      [523.25, 0.18, 0.22], // C5
      [523.25, 0.40, 0.12], // C5
      [587.33, 0.52, 0.12], // D5
      [523.25, 0.64, 0.12], // C5
      [493.88, 0.76, 0.12], // B4
      [440.0, 0.88, 0.22],  // A4
      [440.0, 1.10, 0.22],  // A4
      [587.33, 1.32, 0.22], // D5
      [659.25, 1.54, 0.14], // E5
      [587.33, 1.68, 0.14], // D5
      [523.25, 1.82, 0.14], // C5
      [493.88, 1.96, 0.22], // B4
      [392.0, 2.18, 0.22],  // G4
      [783.99, 2.40, 0.36], // G5!
    ];
    for (const [f, t, d] of fanfare) {
      this._tone('triangle', f, f * 1.005, d, 0.22, t);
      this._tone('sine', f * 2, f * 2, d * 0.85, 0.08, t + 0.01);
    }
    this._sleighBell(0.0, 0.12);
    this._sleighBell(0.4, 0.11);
    this._sleighBell(0.88, 0.11);
    this._sleighBell(1.32, 0.12);
    this._sleighBell(2.4, 0.14);

    // Follow with warm Santa Gemini TTS "Ho ho ho! Merry Christmas!"
    setTimeout(() => {
      if (this.muted) return;
      const played = this._playPreloadedClip('merryChristmasWin', {
        volume: 1.24,
        slot: 'birthday',
      });
      if (!played && this._preloadPromise) {
        this._preloadPromise.then(() => {
          if (!this.muted) {
            this._playPreloadedClip('merryChristmasWin', { volume: 1.24, slot: 'birthday' });
          }
        });
      }
    }, 850);
  }
}

export const soundEngine = new SoundEngine();
