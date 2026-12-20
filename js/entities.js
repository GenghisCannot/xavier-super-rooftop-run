/**
 * Entities & World Generation for Xavier's Super Rooftop Run
 * ----------------------------------------------------------
 * Designed specifically for a 4-year-old playing on a tablet:
 * - Forgiving coyote time, jump buffering, and floaty jump arcs.
 * - Super Mario-style suit mechanic: grab Hero Power-Up to transform into
 *   Venom-Xavier or Spider-Isaac; bumping a hazard knocks the suit off first.
 * - Zero frustration: bumping a hazard as a regular boy gives a goofy rubber
 *   boing stumble (never Game Over), and Daisy barks encouragingly!
 * - Daisy the Dog runs automatically, jumps gaps/hazards, and magnetically
 *   scoops up nearby missed collectibles.
 */

export const WORLD_HEIGHT = 720;

const LEVEL_THEMES = [
  {
    name: 'MIDNIGHT METRO',
    theme: 'sunny',
    targetDistance: 9000,
    baseSpeed: 290,
    maxSpeed: 345,
    gapMin: 100,
    gapMax: 155,
    heightSwing: 92,
    doubleHazardChance: 0.12,
  },
  {
    name: 'CRIMSON DUSK',
    theme: 'sunset',
    targetDistance: 13800,
    baseSpeed: 380,
    maxSpeed: 450,
    gapMin: 145,
    gapMax: 225,
    heightSwing: 155,
    doubleHazardChance: 0.6,
  },
  {
    name: 'STORM SKYLINE',
    theme: 'twilight',
    targetDistance: 16800,
    baseSpeed: 425,
    maxSpeed: 500,
    gapMin: 160,
    gapMax: 245,
    heightSwing: 175,
    doubleHazardChance: 0.8,
  },
  {
    name: 'APEX NIGHTFALL',
    theme: 'starlight',
    targetDistance: 19800,
    baseSpeed: 465,
    maxSpeed: 545,
    gapMin: 175,
    gapMax: 265,
    heightSwing: 190,
    doubleHazardChance: 0.9,
  },
];

export function getLevelConfig(levelNumber = 1) {
  const lvl = Math.max(1, Math.floor(levelNumber));
  const idx = Math.min(lvl - 1, LEVEL_THEMES.length - 1);
  const base = LEVEL_THEMES[idx];
  const extra = Math.max(0, lvl - LEVEL_THEMES.length);
  return {
    level: lvl,
    name: extra > 0 ? `APEX OVERDRIVE ${lvl}` : base.name,
    theme: LEVEL_THEMES[(lvl - 1) % LEVEL_THEMES.length].theme,
    targetDistance: base.targetDistance + extra * 2500,
    baseSpeed: Math.min(560, base.baseSpeed + extra * 22),
    maxSpeed: Math.min(620, base.maxSpeed + extra * 24),
    gapMin: Math.min(195, base.gapMin + extra * 6),
    gapMax: Math.min(285, base.gapMax + extra * 8),
    heightSwing: Math.min(210, base.heightSwing + extra * 6),
    doubleHazardChance: Math.min(0.95, base.doubleHazardChance + extra * 0.05),
    finishBonus: lvl * 50,
  };
}

export class FinishGate {
  constructor(x, y, level, roof = null) {
    this.x = x;
    this.y = y; // Rooftop surface y
    this.level = level;
    this.roof = roof;
    this.crossed = false;
  }

  update(dt, speed) {
    this.x -= speed * dt;
    if (this.roof) {
      this.y = this.roof.y;
    }
  }
}

const BUILDING_PALETTES = [
  { wall: '#182234', shade: '#0f172a', ledge: '#e2e8f0', trim: '#f59e0b', windowLit: '#fde68a', windowDark: '#0b1120' },
  { wall: '#1e293b', shade: '#111827', ledge: '#cbd5e1', trim: '#38bdf8', windowLit: '#bae6fd', windowDark: '#0f172a' },
  { wall: '#281d2b', shade: '#1a121d', ledge: '#e2e8f0', trim: '#e11d48', windowLit: '#fed7aa', windowDark: '#120c14' },
  { wall: '#17252f', shade: '#0d171f', ledge: '#cbd5e1', trim: '#10b981', windowLit: '#fef08a', windowDark: '#091118' },
  { wall: '#27232c', shade: '#18151d', ledge: '#e2e8f0', trim: '#fbbf24', windowLit: '#fef3c7', windowDark: '#110f16' },
  { wall: '#1b2438', shade: '#111827', ledge: '#f1f5f9', trim: '#ef4444', windowLit: '#fde68a', windowDark: '#0a0f1d' },
];

export class Player {
  constructor(character = 'xavier', groundY = 560) {
    this.character = character; // 'xavier' | 'isaac'
    this.hasSuit = false;

    // Xavier (4yo) is adorably shorter; Issac (7yo) is noticeably taller
    this.x = 240;
    this.y = groundY; // Feet y-coordinate
    this.vy = 0;

    this.grounded = true;
    this.jumpsUsed = 0;
    this.maxJumps = 3;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;

    // Animation & visual timers
    this.runCycle = 0;
    this.squashX = 1;
    this.squashY = 1;
    this.spinAngle = 0;

    // Superhero swing visual state (tendrils / web-sling)
    this.swingDuration = 0.5;
    this.swingTimer = 0;
    this.swingAnchorX = 0;
    this.swingAnchorY = 0;

    // Super Mario-style damage & transformation feedback
    this.invulnTimer = 0;
    this.stumbleTimer = 0;
    this.transformTimer = 0;

    // Super Daisy 30-second flying ride mode!
    this.ridingDaisy = false;
    this.daisyRideTimer = 0;

    // Real rooftop gap-fall state (falling between buildings = Game Over!)
    this.fallingBetweenBuildings = false;
    this.fellIntoGap = false;

    // 5 Hearts (suit acts as extra armor protecting your hearts!)
    this.maxHearts = 5;
    this.hearts = 5;
  }

  get width() {
    if (this.ridingDaisy) return 96;
    if (this.character === 'kaia') return 52;
    return this.character === 'xavier' ? 58 : 66;
  }

  get height() {
    if (this.ridingDaisy) return 124;
    // Exact child sprite height with no scale change: Kaia (1.5yo) < Xavier (4yo) < Issac (7yo)
    if (this.character === 'kaia') return 82;
    return this.character === 'xavier' ? 96 : 114;
  }

  getHitbox() {
    // Forgiving inner hitbox for a 4-year-old
    const w = this.width * 0.68;
    const h = this.height * 0.82;
    return {
      x: this.x - w * 0.5,
      y: this.y - h,
      w,
      h,
    };
  }

  /**
   * Smooth kid-friendly flying physics when riding Super Daisy (30s):
   * - Hold touch/mouse/Space/Up (or tap repeatedly) to fly UP smoothly.
   * - Release to glide gently DOWN (or hold Down/S to swoop down faster).
   * - Skims cleanly above rooftops & never drops into rooftop gaps!
   */
  updateDaisyFlight(dt, flyUpHeld, flyDownHeld, targetTouchY, rooftops, speed, particles, partyActive, worldHeight) {
    if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    if (this.transformTimer > 0) this.transformTimer = Math.max(0, this.transformTimer - dt);
    this.stumbleTimer = 0;
    this.spinAngle = 0;
    this.swingTimer = 0;
    this.grounded = false;
    this.jumpsUsed = 0;

    this.squashX += (1 - this.squashX) * Math.min(1, dt * 12);
    this.squashY += (1 - this.squashY) * Math.min(1, dt * 12);

    const minY = 124;
    const underRoof = rooftops.find((r) => this.x + 28 >= r.x && this.x - 28 <= r.x + r.w);
    const maxY = underRoof ? underRoof.y - 10 : worldHeight - 115;

    if (typeof targetTouchY === 'number') {
      // Direct responsive touch-drag steering while holding finger on tablet!
      const desiredY = Math.max(minY, Math.min(maxY, targetTouchY + 34));
      const diff = desiredY - this.y;
      this.vy = Math.max(-460, Math.min(460, diff * 7.5));
    } else if (flyUpHeld) {
      // Smooth upward flight lift!
      this.vy -= 1420 * dt;
      this.vy = Math.max(-430, this.vy);
    } else if (flyDownHeld) {
      // Optional faster downward swoop (Down Arrow / S)
      this.vy += 1500 * dt;
      this.vy = Math.min(440, this.vy);
    } else {
      // Gentle, floaty glide downward when released
      this.vy += 760 * dt;
      this.vy = Math.min(290, this.vy);
    }

    this.y += this.vy * dt;

    if (this.y < minY) {
      this.y = minY;
      this.vy = Math.max(0, this.vy * 0.2);
    } else if (this.y > maxY) {
      this.y = maxY;
      this.vy = Math.min(0, this.vy * 0.2);
    }

    this.runCycle += dt * (speed / 24);

    // Sparkling golden & red superhero cape flight trail behind Super Daisy (frame-rate independent!)
    this._flightTrailAcc = (this._flightTrailAcc || 0) + dt;
    if (this._flightTrailAcc >= 0.055 && particles.length < 85) {
      this._flightTrailAcc = 0;
      const flightColors = partyActive
        ? ['#ef4444', '#facc15', '#22c55e', '#38bdf8', '#ec4899']
        : ['#facc15', '#fef08a', '#ef4444', '#ffffff'];
      particles.push(
        new Particle(
          this.x - 42,
          this.y - 44 + (Math.random() - 0.5) * 28,
          -170 - Math.random() * 90,
          (Math.random() - 0.5) * 45,
          flightColors[Math.floor(Math.random() * flightColors.length)],
          5 + Math.random() * 5,
          0.42,
          'star'
        )
      );
    }
  }

  requestJump(audio, particles, popups, christmasMode = false) {
    this.jumpBufferTimer = 0.14;
    return this.tryConsumeJump(audio, particles, popups, christmasMode);
  }

  tryConsumeJump(audio, particles, popups, christmasMode = false) {
    if (this.jumpBufferTimer <= 0 || this.fallingBetweenBuildings) return false;

    // First jump (grounded or within coyote window)
    if (this.grounded || this.coyoteTimer > 0) {
      this.vy = -825;
      this.grounded = false;
      this.coyoteTimer = 0;
      this.jumpsUsed = 1;
      this.jumpBufferTimer = 0;
      this.squashX = 0.82;
      this.squashY = 1.24;
      audio.playJump();
      spawnDustBurst(particles, this.x, this.y, 7);
      return true;
    }

    // Mid-air extra jumps: Double-Jump & Triple-Jump (plus festive extra hop when Buddy the Elf or Pink Troll!)
    const effectiveMaxJumps = christmasMode && this.hasSuit ? 4 : this.maxJumps;
    if (this.jumpsUsed < effectiveMaxJumps) {
      const isThirdJump = this.jumpsUsed === 2;
      const isFourthJump = this.jumpsUsed >= 3;
      this.vy = this.hasSuit
        ? (isFourthJump ? -745 : isThirdJump ? -770 : -790)
        : (isThirdJump ? -735 : -755);
      this.jumpsUsed++;
      this.jumpBufferTimer = 0;
      this.squashX = 0.84;
      this.squashY = 1.22;

      audio.playDoubleJump(this.character, this.hasSuit);

      if (this.hasSuit) {
        // Trigger smooth pendulum swing / glitter arc
        this.swingDuration = 0.5;
        this.swingTimer = this.swingDuration;
        this.swingAnchorX = this.x + 255;
        this.swingAnchorY = -24;
        const popY = Math.max(108, this.y - this.height - 96);

        if (christmasMode) {
          // Festive Buddy the Elf & Pink-Haired Troll triple-jump flips & sparkle bursts!
          if (isThirdJump || isFourthJump) {
            this.spinAngle = 0.01;
          }
          if (this.character === 'kaia') {
            spawnStarBurst(particles, this.x + 18, this.y - this.height * 0.55, isThirdJump || isFourthJump ? 20 : 14, '#f472b6');
            const label = isFourthJump ? 'SUPER TROLL!' : isThirdJump ? 'TRIPLE TROLL!' : 'TROLL HOP!';
            popups.push(new ComicPopup(this.x + 82, popY, label, '#ec4899', '#fef08a', 28, -88));
          } else {
            spawnStarBurst(particles, this.x + 14, this.y - this.height * 0.6, isThirdJump || isFourthJump ? 20 : 14, '#22c55e');
            const label = isFourthJump ? 'SUPER BUDDY!' : isThirdJump ? 'TRIPLE ELF!' : 'ELF LEAP!';
            popups.push(new ComicPopup(this.x + 82, popY, label, '#15803d', '#fef08a', 28, -88));
          }
        } else if (this.character === 'xavier') {
          spawnSymbioteBurst(particles, this.x + 12, this.y - this.height * 0.65, 12);
          popups.push(new ComicPopup(this.x + 82, popY, isThirdJump ? 'SUPER SWING!' : 'SWING!', '#18181b', '#ffffff', 28, -88));
        } else if (this.character === 'kaia') {
          spawnStarBurst(particles, this.x + 22, this.y - this.height * 0.55, 16, '#c084fc');
          popups.push(new ComicPopup(this.x + 82, popY, isThirdJump ? 'SUPER SLASH!' : 'SLASH!', '#7e22ce', '#fef08a', 28, -88));
        } else {
          spawnWebBurst(particles, this.x + 12, this.y - this.height * 0.65, 12);
          popups.push(new ComicPopup(this.x + 82, popY, isThirdJump ? 'MEGA THWIP!' : 'THWIP!', '#ef4444', '#ffffff', 28, -88));
        }
      } else {
        // Playful mid-air spin flip!
        this.spinAngle = 0.01;
        spawnStarBurst(particles, this.x, this.y - 24, isThirdJump ? 14 : 10, isThirdJump ? '#38bdf8' : '#facc15');
        if (isThirdJump) {
          const popY = Math.max(108, this.y - this.height - 86);
          popups.push(new ComicPopup(this.x + 68, popY, 'TRIPLE!', '#38bdf8', '#090d16', 24, -84));
        }
      }
      return true;
    }

    return false;
  }

  update(dt, rooftops, speed, audio, particles, popups, partyActive, worldHeight, christmasMode = false) {
    if (this.jumpBufferTimer > 0) this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dt);
    if (this.coyoteTimer > 0) this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
    if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    if (this.stumbleTimer > 0) this.stumbleTimer = Math.max(0, this.stumbleTimer - dt);
    if (this.transformTimer > 0) this.transformTimer = Math.max(0, this.transformTimer - dt);
    if (this.swingTimer > 0) {
      this.swingTimer = Math.max(0, this.swingTimer - dt);
      // Anchor sweeps past smoothly so the web/tendril forms a true pendulum arc
      this.swingAnchorX -= speed * dt * 1.15;
    }

    // Smooth squash & stretch recovery
    this.squashX += (1 - this.squashX) * Math.min(1, dt * 14);
    this.squashY += (1 - this.squashY) * Math.min(1, dt * 14);

    // Fun mid-air flip spin when double/triple-jumping
    if (this.spinAngle > 0) {
      this.spinAngle += dt * 12.5;
      if (this.spinAngle >= Math.PI * 2) {
        this.spinAngle = 0;
      }
    }

    const wasGrounded = this.grounded;
    const footMargin = 16;
    if (wasGrounded && !this.fallingBetweenBuildings) {
      const ridingRoof = rooftops.find(
        (r) => this.x + footMargin >= r.x && this.x - footMargin <= r.x + r.w
      );
      if (ridingRoof && Math.abs(this.y - ridingRoof.prevY) <= 20) {
        this.y += ridingRoof.y - ridingRoof.prevY;
      }
    }

    const prevY = this.y;
    const gravity = this.swingTimer > 0.12 ? 1580 : 2100;
    this.vy += gravity * dt;
    this.vy = Math.min(this.vy, 1220);
    this.y += this.vy * dt;
    // Gentle sky ceiling so chaining Buddy/Troll triple jumps stays clearly below the HUD!
    if (this.y < 118) {
      this.y = 118;
      this.vy = Math.max(this.vy, 0);
    }

    // Check landing on rooftops (only if not already tumbling down between buildings!)
    let landed = false;
    if (!this.fallingBetweenBuildings) {
      for (const roof of rooftops) {
        if (this.x + footMargin >= roof.x && this.x - footMargin <= roof.x + roof.w) {
          const stickSnap = wasGrounded ? 10 : 0;
          if (this.vy >= 0 && prevY <= roof.y + 24 && this.y >= roof.y - stickSnap) {
            this.y = roof.y;
            this.vy = 0;
            if (!this.grounded) {
              this.squashX = 1.22;
              this.squashY = 0.8;
              spawnDustBurst(particles, this.x, this.y, 5);
            }
            this.grounded = true;
            this.jumpsUsed = 0;
            this.spinAngle = 0;
            this.coyoteTimer = 0.11;
            landed = true;
            break;
          }
        }
      }
    }

    if (!landed) {
      if (this.grounded) {
        this.grounded = false;
        this.coyoteTimer = 0.11;
      }
    } else if (this.jumpBufferTimer > 0) {
      this.tryConsumeJump(audio, particles, popups, christmasMode);
    }

    // Real rooftop gaps: hitting a building's side wall below the ledge sends the hero
    // tumbling between the buildings instead of rescuing them!
    if (!landed && !this.fallingBetweenBuildings) {
      const hitBuildingWall = rooftops.find(
        (r) => this.x + 14 >= r.x && this.x - 14 <= r.x + r.w && this.y > r.y + 26
      );
      if (hitBuildingWall || this.y > worldHeight - 8) {
        this.fallingBetweenBuildings = true;
        this.grounded = false;
        this.jumpsUsed = this.maxJumps;
        this.stumbleTimer = 0.8;
        this.vy = Math.max(this.vy, 240);
        if (hitBuildingWall) {
          this.x = Math.max(36, Math.min(this.x, hitBuildingWall.x - 16));
          popups.push(new ComicPopup(this.x + 76, Math.max(108, this.y - this.height - 118), 'WHOA!!', '#ef4444', '#ffffff', 28, -94));
        }
      }
    }

    // Trigger Game Over once the hero falls between buildings below the screen!
    if (this.y > worldHeight + 95) {
      this.fellIntoGap = true;
    }

    // Advance run cycle
    if (this.grounded) {
      this.runCycle += dt * (speed / 28);
    } else {
      this.runCycle += dt * 4;
    }

    // Emit superhero suit particle trail or Birthday Blast rainbow trail!
    if (partyActive && Math.random() < 0.85) {
      const colors = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#38bdf8', '#ec4899'];
      particles.push(
        new Particle(
          this.x - 18,
          this.y - this.height * 0.45 + (Math.random() - 0.5) * 34,
          -140 - Math.random() * 80,
          (Math.random() - 0.5) * 60,
          colors[Math.floor(Math.random() * colors.length)],
          6 + Math.random() * 6,
          0.55,
          'star'
        )
      );
    } else if (this.hasSuit && Math.random() < 0.55) {
      if (this.character === 'xavier') {
        // Swirling black symbiote tendril particles
        particles.push(
          new Particle(
            this.x - 16,
            this.y - this.height * 0.45 + (Math.random() - 0.5) * 40,
            -95 - Math.random() * 65,
            (Math.random() - 0.5) * 70,
            Math.random() < 0.2 ? '#ffffff' : '#18181b',
            5 + Math.random() * 6,
            0.46,
            'goo'
          )
        );
      } else if (this.character === 'kaia') {
        // K-Pop Demon Hunter Kaia neon purple, cyan & gold energy stars!
        const r = Math.random();
        particles.push(
          new Particle(
            this.x - 14,
            this.y - this.height * 0.52 + (Math.random() - 0.5) * 30,
            -115 - Math.random() * 55,
            (Math.random() - 0.5) * 50,
            r < 0.45 ? '#c084fc' : r < 0.78 ? '#22d3ee' : '#facc15',
            5 + Math.random() * 4.5,
            0.44,
            'star'
          )
        );
      } else {
        // Spider-Issac crisp white web sparkles
        particles.push(
          new Particle(
            this.x - 16,
            this.y - this.height * 0.5 + (Math.random() - 0.5) * 34,
            -110 - Math.random() * 55,
            (Math.random() - 0.5) * 50,
            Math.random() < 0.25 ? '#ef4444' : '#ffffff',
            4 + Math.random() * 4,
            0.42,
            'web'
          )
        );
      }
    }
  }
}

export class Daisy {
  constructor(playerX, groundY, dogType = 'daisy') {
    this.dogType = dogType === 'winston' ? 'winston' : 'daisy';
    this.x = playerX - 98;
    this.targetOffsetX = -96;
    this.y = groundY;
    this.vy = 0;
    this.grounded = true;
    this.runCycle = 0;
    this.barkTimer = 0;
    this.tailPhase = 0;
    this.happyJumpCooldown = 0;
  }

  bark(audio, popups, text = 'WOOF!') {
    this.barkTimer = 0.85;
    audio.playDaisyBark();
    if (popups) {
      popups.push(new ComicPopup(Math.max(58, this.x - 24), Math.max(108, this.y - 126), text, '#facc15', '#1a1a2e', -14, -84));
    }
  }

  update(dt, player, rooftops, hazards, collectibles, speed, worldHeight, particles, partyActive, onCollect) {
    this.tailPhase += dt * 16;
    if (this.barkTimer > 0) this.barkTimer = Math.max(0, this.barkTimer - dt);
    if (this.happyJumpCooldown > 0) this.happyJumpCooldown = Math.max(0, this.happyJumpCooldown - dt);

    // Stay playfully alongside/behind player
    const desiredX = Math.max(54, player.x + this.targetOffsetX + Math.sin(this.tailPhase * 0.22) * 14);
    this.x += (desiredX - this.x) * Math.min(1, dt * 6);

    // Find current rooftop under dog & upcoming rooftop ahead
    const currentRoof = rooftops.find((r) => this.x + 18 >= r.x && this.x - 18 <= r.x + r.w);
    const nextRoof =
      rooftops.find((r) => r !== currentRoof && r.x + r.w > this.x + 16) || currentRoof || rooftops[0];

    // Smart auto-jump lookahead for gaps, higher upcoming rooftops, and hazards
    if (this.grounded) {
      let shouldJump = false;
      let jumpVy = -760;

      // Edge-of-rooftop jump scaled smoothly for gap distance & next building elevation!
      if (currentRoof && this.x > currentRoof.x + currentRoof.w - 96) {
        shouldJump = true;
        const climb = nextRoof ? Math.max(0, this.y - nextRoof.y) : 0;
        const gapWidth = nextRoof && nextRoof !== currentRoof ? Math.max(0, nextRoof.x - (currentRoof.x + currentRoof.w)) : 140;
        jumpVy = -Math.min(960, 760 + climb * 1.65 + gapWidth * 0.5);
      }

      // Leap cleanly over oncoming hazards (including Grandma & Hulk Grandpa!)
      if (!shouldJump) {
        for (const hz of hazards) {
          if (!hz.knockedAway && hz.x > this.x + 10 && hz.x < this.x + 120 && Math.abs(hz.y - this.y) < 85) {
            shouldJump = true;
            jumpVy = hz.type === 'grandma' || hz.type === 'grandpa' ? -830 : -760;
            break;
          }
        }
      }

      // Playful happy jump with hero ONLY when plenty of rooftop remains ahead (won't waste jump before a gap)
      if (
        !shouldJump &&
        currentRoof &&
        currentRoof.x + currentRoof.w - this.x > 165 &&
        !player.grounded &&
        player.y < this.y - 90 &&
        this.happyJumpCooldown <= 0
      ) {
        shouldJump = true;
        jumpVy = -720;
        this.happyJumpCooldown = 0.7;
      }

      if (shouldJump) {
        this.vy = jumpVy;
        this.grounded = false;
      }
    }

    const wasGrounded = this.grounded;
    if (wasGrounded) {
      const ridingRoof = rooftops.find((r) => this.x + 18 >= r.x && this.x - 18 <= r.x + r.w);
      if (ridingRoof && Math.abs(this.y - ridingRoof.prevY) <= 22) {
        this.y += ridingRoof.y - ridingRoof.prevY;
      }
    }

    const prevY = this.y;
    // Slightly floatier cape gravity in mid-air so leaps across wide gaps look effortless!
    this.vy += 1720 * dt;
    this.vy = Math.min(this.vy, 900);

    // Smooth mid-air superhero cape flutter/double-jump: prevents EVER falling below a rooftop ledge!
    if (!wasGrounded) {
      const targetRoof = currentRoof || nextRoof;
      if (targetRoof) {
        const approachingLedge = !currentRoof && targetRoof.x - this.x < 280;
        const safeLineY = targetRoof.y - 32;
        if (approachingLedge && this.y > safeLineY) {
          // Graceful upward cape-boost arc so the dog clears even steep higher rooftops cleanly!
          const deficit = this.y - safeLineY;
          const desiredVy = -Math.min(820, 440 + deficit * 3.0);
          if (this.vy > desiredVy) {
            this.vy += (desiredVy - this.vy) * Math.min(1, dt * 16);
          }
        } else if (this.vy > -40 && this.y > targetRoof.y + 8) {
          this.vy = Math.min(this.vy, -560);
        }
      }
    }

    this.y += this.vy * dt;

    let landed = false;
    for (const roof of rooftops) {
      if (this.x + 18 >= roof.x && this.x - 18 <= roof.x + roof.w) {
        const stickSnap = wasGrounded ? 10 : 0;
        if (this.vy >= 0 && prevY <= roof.y + 32 && this.y >= roof.y - stickSnap) {
          this.y = roof.y;
          this.vy = 0;
          this.grounded = true;
          landed = true;
          break;
        }
      }
    }
    if (!landed) {
      this.grounded = false;
    }

    // Soft continuous aerodynamic glide clamp if ever dipping near a building edge (never teleports!)
    const safetyRoof = currentRoof || nextRoof;
    if (!landed && safetyRoof) {
      const minClearY = safetyRoof.y - 6;
      if (this.x + 22 >= safetyRoof.x && this.x - 18 <= safetyRoof.x + safetyRoof.w && this.y > safetyRoof.y + 8) {
        // Smoothly glide right up onto the rooftop surface instead of dropping into the wall
        this.y += (minClearY - this.y) * Math.min(1, dt * 18);
        this.vy = Math.min(this.vy, -360);
      } else if (this.y > worldHeight - 90) {
        this.vy = Math.min(this.vy, -620);
      }
    }

    this.runCycle += dt * (this.grounded ? speed / 22 : 6);

    // Gently scoop up only very close missed collectibles near Daisy
    const magnetRadius = 68;
    for (const item of collectibles) {
      if (item.collected) continue;
      const dx = this.x - item.x;
      const dy = (this.y - 26) - item.y;
      const dist = Math.hypot(dx, dy);
      if (dist < magnetRadius) {
        const pull = Math.min(1, dt * 11);
        item.x += dx * pull;
        item.y += dy * pull;
        if (dist < 42) {
          item.collected = true;
          onCollect(item, true);
        }
      }
    }

    // Party rainbow sparkles behind Daisy's cape
    if (partyActive && Math.random() < 0.5) {
      const colors = ['#facc15', '#38bdf8', '#ef4444', '#22c55e'];
      particles.push(
        new Particle(
          this.x - 24,
          this.y - 28,
          -100,
          (Math.random() - 0.5) * 40,
          colors[Math.floor(Math.random() * colors.length)],
          5,
          0.4,
          'star'
        )
      );
    }
  }
}

export class Rooftop {
  constructor(x, y, w, paletteIndex, decorSeed, bobAmp = 0, isXavier = false) {
    this.x = x;
    this.y = y;
    this.baseY = y;
    this.prevY = y;
    this.w = w;
    this.palette = BUILDING_PALETTES[paletteIndex % BUILDING_PALETTES.length];
    this.decorSeed = decorSeed;
    this.isXavier = Boolean(isXavier);
    this.hasBalloons = isXavier ? decorSeed % 2 === 0 : decorSeed % 3 === 0;
    this.hasBirthdaySign = isXavier && w >= 420 && decorSeed % 3 === 1;
    this.hasPartyBunting = isXavier && decorSeed % 2 === 1;
    this.hasAntenna = decorSeed % 2 === 0;
    this.hasWaterTower = !this.hasBirthdaySign && w > 540 && decorSeed % 4 === 1;
    this.windowRows = 5;

    // Gentle vertical up-and-down motion for dynamic rooftops!
    this.bobAmp = bobAmp;
    this.bobSpeed = 1.45 + (decorSeed % 4) * 0.22;
    this.bobPhase = decorSeed * 1.35;
  }

  update(dt) {
    this.prevY = this.y;
    if (this.bobAmp > 0) {
      this.bobPhase += dt * this.bobSpeed;
      this.y = this.baseY + Math.sin(this.bobPhase) * this.bobAmp;
    }
  }
}

export class Collectible {
  constructor(x, y, type) {
    this.x = x;
    this.y = y;
    this.baseY = y;
    this.type = type; // 'footy' | 'basketball' | 'pizza' | 'gift' | 'cupcake'
    this.collected = false;
    this.phase = Math.random() * Math.PI * 2;
    this.radius = type === 'pizza' || type === 'gift' || type === 'cupcake' ? 24 : 21;
  }

  update(dt, speed) {
    this.x -= speed * dt;
    this.phase += dt * 4.5;
    this.y = this.baseY + Math.sin(this.phase) * 7;
  }
}

export class PowerUp {
  constructor(x, y, character, kind = 'suit') {
    this.x = x;
    this.y = y;
    this.baseY = y;
    this.character = character; // 'xavier' (Venom) | 'isaac' (Spider-Man)
    this.kind = kind; // 'suit' | 'bone' (30s Super Daisy flight!)
    this.collected = false;
    this.phase = Math.random() * Math.PI * 2;
    this.radius = kind === 'bone' ? 32 : 29;
  }

  update(dt, speed) {
    this.x -= speed * dt;
    this.phase += dt * 5;
    this.y = this.baseY + Math.sin(this.phase) * 10;
  }
}

export class Hazard {
  constructor(x, y, type, roof = null, variant = 'default') {
    this.x = x;
    this.y = y;
    this.baseY = y;
    this.type = type; // 'cone' | 'robot' | 'puddle' | 'barrel' | 'drone' | 'barrier' | 'grandma' | 'grandpa'
    this.variant = variant; // 'default' | 'linda_kim' (Kaia-only random grandparent set!)
    this.roof = roof;
    this.localOffset = roof ? x - roof.x : 0;
    this.announced = false;
    this.isHulk = false;
    this.transformTimer = 0;
    this.phase = Math.random() * Math.PI * 2;
    this.hit = false;
    this.knockedAway = false;
    this.vx = 0;
    this.vy = 0;
    this.rot = 0;
  }

  getHitbox() {
    if (this.type === 'grandpa') {
      if (this.isHulk) {
        return { x: this.x - 26, y: this.y - 112, w: 52, h: 112 };
      }
      return { x: this.x - 22, y: this.y - 96, w: 44, h: 96 };
    }
    if (this.type === 'grandma' || this.type === 'daniel' || this.type === 'krystina' || this.type === 'santa') {
      // Generous, fair hitbox so jumping over family / Santa enemies feels crisp!
      return { x: this.x - 22, y: this.y - 96, w: 44, h: 96 };
    }
    if (this.type === 'rudolph' || this.type === 'reindeer') {
      // Prancing reindeer hitbox (fair & jumpable!)
      return { x: this.x - 24, y: this.y - 84, w: 48, h: 84 };
    }
    if (this.type === 'cone') {
      return { x: this.x - 16, y: this.y - 40, w: 32, h: 40 };
    }
    if (this.type === 'robot') {
      return { x: this.x - 20, y: this.y - 46, w: 40, h: 42 };
    }
    if (this.type === 'barrel') {
      return { x: this.x - 20, y: this.y - 44, w: 40, h: 44 };
    }
    if (this.type === 'drone') {
      return { x: this.x - 22, y: this.y - 42, w: 44, h: 38 };
    }
    if (this.type === 'barrier') {
      return { x: this.x - 22, y: this.y - 58, w: 44, h: 58 };
    }
    // puddle
    return { x: this.x - 32, y: this.y - 16, w: 64, h: 16 };
  }

  knockAway() {
    this.knockedAway = true;
    this.vx = 360 + Math.random() * 140;
    this.vy = -520 - Math.random() * 120;
  }

  update(dt, speed) {
    this.phase += dt * 5.2;
    if (this.transformTimer > 0) {
      this.transformTimer = Math.max(0, this.transformTimer - dt);
    }

    if (this.knockedAway) {
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      this.vy += 1400 * dt;
      this.rot += dt * 11;
      return;
    }

    if (this.type === 'grandpa') {
      // Marches left across his rooftop — stomps faster once he transforms into Green Hulk Grandpa!
      const marchSpeed = this.isHulk ? 48 : 32;
      if (this.roof) {
        this.localOffset = Math.max(66, this.localOffset - marchSpeed * dt);
        this.x = this.roof.x + this.localOffset;
        this.y = this.roof.y;
      } else {
        this.x -= (speed + marchSpeed) * dt;
      }
      return;
    }

    if (
      this.type === 'grandma' ||
      this.type === 'daniel' ||
      this.type === 'krystina' ||
      this.type === 'santa' ||
      this.type === 'rudolph' ||
      this.type === 'reindeer'
    ) {
      // Marches / prances briskly left across their rooftop toward the heroes, staying safely on the roof!
      const marchSpeed =
        this.type === 'rudolph' || this.type === 'reindeer'
          ? 52
          : this.type === 'daniel'
          ? 42
          : 38;
      if (this.roof) {
        this.localOffset = Math.max(66, this.localOffset - marchSpeed * dt);
        this.x = this.roof.x + this.localOffset;
        this.y = this.roof.y;
      } else {
        this.x -= (speed + marchSpeed - 6) * dt;
      }
      return;
    }

    if (this.type === 'barrel') {
      // Rolls left slightly faster than the rooftop with cartoon spin!
      this.x -= (speed + 78) * dt;
      if (this.roof && this.x >= this.roof.x - 10 && this.x <= this.roof.x + this.roof.w + 10) {
        this.y = this.roof.y;
      }
      this.rot -= dt * 7.5;
      return;
    }

    if (this.type === 'drone') {
      // Hovering pumpkin-glider drone flies slightly faster & bobs in mid-air!
      this.x -= (speed + 52) * dt;
      if (this.roof) this.baseY = this.roof.y;
      this.y = this.baseY - 78 + Math.sin(this.phase * 1.15) * 20;
      return;
    }

    this.x -= speed * dt;
    if (this.roof) {
      this.baseY = this.roof.y;
      if (this.type !== 'robot') {
        this.y = this.roof.y;
      }
    }
    if (this.type === 'robot') {
      // Gently hovers at jumpable rooftop height
      this.y = this.baseY - 22 + Math.sin(this.phase) * 14;
    }
  }
}

export class GoalStructure {
  constructor(x, y, type, roof = null) {
    this.x = x;
    this.y = y; // Rooftop surface y
    this.type = type; // 'hoop' | 'afl'
    this.roof = roof;
    this.scored = false;
    this.celebrateTimer = 0;
  }

  getTriggerZone() {
    if (this.type === 'hoop') {
      return { x: this.x - 52, y: this.y - 165, w: 84, h: 96 };
    }
    // AFL goalposts (generous zone between posts)
    return { x: this.x - 42, y: this.y - 190, w: 84, h: 165 };
  }

  update(dt, speed) {
    this.x -= speed * dt;
    if (this.roof) {
      this.y = this.roof.y;
    }
    if (this.celebrateTimer > 0) {
      this.celebrateTimer = Math.max(0, this.celebrateTimer - dt);
    }
  }
}

export class Particle {
  constructor(x, y, vx, vy, color, size, life, shape = 'circle') {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.color = color;
    this.size = size;
    this.life = life;
    this.maxLife = life;
    this.shape = shape; // 'circle' | 'star' | 'confetti' | 'goo' | 'web'
    this.rot = Math.random() * Math.PI * 2;
    this.vRot = (Math.random() - 0.5) * 12;
    this.gravity = shape === 'confetti' ? 280 : shape === 'goo' ? 560 : 320;
  }

  update(dt) {
    this.life -= dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.vy += this.gravity * dt;
    this.rot += this.vRot * dt;
  }
}

export class TapRipple {
  constructor(x, y, color = '#facc15') {
    this.x = x;
    this.y = y;
    this.color = color;
    this.life = 0.42;
    this.maxLife = 0.42;
  }

  update(dt) {
    this.life -= dt;
  }
}

export class ComicPopup {
  constructor(x, y, text, bgColor = '#facc15', textColor = '#1a1a2e', vx = 18, vy = -76) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.text = text;
    this.bgColor = bgColor;
    this.textColor = textColor;
    this.life = 0.88;
    this.maxLife = 0.88;
  }

  update(dt) {
    this.life -= dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
  }
}

/* ==========================================================================
   Particle Burst Helpers
   ========================================================================== */

export function spawnDustBurst(particles, x, y, count = 6) {
  for (let i = 0; i < count; i++) {
    particles.push(
      new Particle(
        x + (Math.random() - 0.5) * 26,
        y - 4,
        (Math.random() - 0.5) * 140 - 40,
        -40 - Math.random() * 90,
        '#f8fafc',
        5 + Math.random() * 5,
        0.35 + Math.random() * 0.15,
        'circle'
      )
    );
  }
}

export function spawnStarBurst(particles, x, y, count = 12, primaryColor = '#facc15') {
  const palette = [primaryColor, '#ffffff', '#facc15', '#38bdf8'];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
    const spd = 130 + Math.random() * 210;
    particles.push(
      new Particle(
        x,
        y,
        Math.cos(angle) * spd,
        Math.sin(angle) * spd - 70,
        palette[i % palette.length],
        6 + Math.random() * 6,
        0.55 + Math.random() * 0.25,
        'star'
      )
    );
  }
}

export function spawnSymbioteBurst(particles, x, y, count = 22) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const spd = 120 + Math.random() * 290;
    particles.push(
      new Particle(
        x,
        y,
        Math.cos(angle) * spd,
        Math.sin(angle) * spd - 90,
        i % 5 === 0 ? '#ffffff' : '#18181b',
        7 + Math.random() * 9,
        0.6 + Math.random() * 0.3,
        'goo'
      )
    );
  }
}

export function spawnWebBurst(particles, x, y, count = 22) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const spd = 140 + Math.random() * 260;
    particles.push(
      new Particle(
        x,
        y,
        Math.cos(angle) * spd,
        Math.sin(angle) * spd - 80,
        i % 4 === 0 ? '#ef4444' : '#ffffff',
        5 + Math.random() * 6,
        0.58 + Math.random() * 0.25,
        'web'
      )
    );
  }
}

export function spawnFireworks(particles, x, y) {
  const colors = ['#ef4444', '#facc15', '#22c55e', '#38bdf8', '#f97316', '#ec4899'];
  for (let burst = 0; burst < 2; burst++) {
    const bx = x + (burst === 0 ? -36 : 36);
    const by = y - 60 - burst * 40;
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 20; i++) {
      const a = (Math.PI * 2 * i) / 20;
      const spd = 120 + Math.random() * 220;
      particles.push(
        new Particle(
          bx,
          by,
          Math.cos(a) * spd,
          Math.sin(a) * spd - 40,
          i % 2 === 0 ? color : '#fef08a',
          6 + Math.random() * 5,
          0.75 + Math.random() * 0.35,
          'star'
        )
      );
    }
  }
}

export function spawnConfettiCannon(particles, worldWidth, worldHeight) {
  const colors = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#38bdf8', '#ec4899', '#ffffff'];
  for (let side = 0; side < 2; side++) {
    const originX = side === 0 ? 20 : worldWidth - 20;
    const originY = worldHeight * 0.58;
    for (let i = 0; i < 26; i++) {
      const dir = side === 0 ? 1 : -1;
      const vx = dir * (220 + Math.random() * 380);
      const vy = -260 - Math.random() * 380;
      particles.push(
        new Particle(
          originX,
          originY,
          vx,
          vy,
          colors[i % colors.length],
          7 + Math.random() * 6,
          1.4 + Math.random() * 0.7,
          'confetti'
        )
      );
    }
  }
}

/* ==========================================================================
   Rooftop & Content Spawner (Kid-Friendly Pacing)
   ========================================================================== */

export class WorldSpawner {
  constructor() {
    this.reset();
  }

  reset() {
    this.nextPalette = 0;
    this.decorCounter = 1;
    this.rooftopCount = 0;
    this.heightDir = -1; // Alternates up/down so players bounce vertically across rooftops!
    this.powerUpCooldown = 6.0;
    this.suitPowerUpsSpawned = 0;
    this.maxSuitPowerUps = 2; // Strictly 1-2 Hero Transform Power-Ups per level!
    this.boneCooldown = 14.0;
    this.bonePowerUpsSpawned = 0;
    this.maxBonePowerUps = 1;
    this.goalCooldown = 3;
    this.grandpaCooldown = 3;
    this.grandmaCooldown = 6;
    this.danielCooldown = 2;
    this.krystinaCooldown = 4;
    this.santaCooldown = 2;
    this.rudolphCooldown = 4;
    this.reindeerCooldown = 6;
    this.reindeerNameIdx = 0;
  }

  createInitialWorld(
    worldWidth,
    groundBaseY,
    character = 'xavier',
    includeGameplayObjects = true,
    levelConfig = getLevelConfig(1),
    grandparentVariant = 'default',
    christmasMode = false
  ) {
    this.reset();
    const isXavier = includeGameplayObjects && character === 'xavier';
    const rooftops = [];
    const collectibles = [];
    const powerUps = [];
    const hazards = [];
    const goals = [];

    // Crisp steady starting rooftop leading cleanly into the first bobbing rooftop jump!
    const firstRoof = new Rooftop(-80, groundBaseY, Math.max(740, worldWidth * 0.76), 0, 1, 0, isXavier);
    if (isXavier) {
      firstRoof.hasBalloons = true;
      firstRoof.hasBirthdaySign = true;
      firstRoof.hasPartyBunting = true;
    }
    rooftops.push(firstRoof);
    this.nextPalette = 1;
    this.rooftopCount = 1;

    // High jump-arc starter collectibles (Xavier immediately gets a celebratory Birthday Gift in his first arc!)
    this._spawnCollectibleArc(collectibles, 470, groundBaseY - 118, 3, 64, 54, false, isXavier);
    if (isXavier && collectibles.length >= 2) {
      collectibles[1].type = 'gift';
      collectibles[1].radius = 24;
    }

    if (includeGameplayObjects) {
      // Starter cone near the right end of rooftop #1
      hazards.push(new Hazard(firstRoof.x + firstRoof.w - 185, groundBaseY, 'cone', firstRoof));
      // 1st Hero Transform Power-Up spawns on rooftop #2-#3; at most 1-2 per entire level!
      this.powerUpCooldown = 0;
      this.suitPowerUpsSpawned = 0;
      this.boneCooldown = 14.0;
      this.bonePowerUpsSpawned = 0;
    }

    // Pre-fill ahead
    let rightEdge = firstRoof.x + firstRoof.w;
    while (rightEdge < worldWidth + 900) {
      rightEdge = this.spawnNextRooftop(
        rooftops,
        collectibles,
        includeGameplayObjects ? powerUps : [],
        includeGameplayObjects ? hazards : [],
        includeGameplayObjects ? goals : [],
        groundBaseY,
        character,
        false,
        false,
        false,
        levelConfig,
        includeGameplayObjects,
        grandparentVariant,
        christmasMode
      );
    }
    return { rooftops, collectibles, powerUps, hazards, goals };
  }

  spawnFinishRooftop(rooftops, collectibles, groundBaseY, levelConfig, character = 'xavier') {
    const isXavier = character === 'xavier';
    const prev = rooftops[rooftops.length - 1];
    const prevRight = prev ? prev.x + prev.w : 0;
    const gap = Math.max(125, levelConfig.gapMin);
    const width = 920;
    const roof = new Rooftop(prevRight + gap, groundBaseY, width, this.nextPalette++, this.decorCounter++, 0, isXavier);
    roof.hasBalloons = true;
    if (isXavier) {
      roof.hasBirthdaySign = true;
      roof.hasPartyBunting = true;
    }
    rooftops.push(roof);

    // High victory arc leading into the Finish Gate
    this._spawnCollectibleArc(collectibles, roof.x + 120, groundBaseY - 125, 3, 66, 48, true, isXavier);
    const gate = new FinishGate(roof.x + 420, groundBaseY, levelConfig.level, roof);
    return { gate, rightEdge: roof.x + roof.w };
  }

  spawnNextRooftop(
    rooftops,
    collectibles,
    powerUps,
    hazards,
    goals,
    groundBaseY,
    character,
    playerHasSuit,
    partyActive,
    ridingDaisy = false,
    levelConfig = getLevelConfig(1),
    isActiveGameplay = true,
    grandparentVariant = 'default',
    christmasMode = false
  ) {
    const isXavier = isActiveGameplay && character === 'xavier';
    const gpVariant = character === 'kaia' && grandparentVariant === 'linda_kim' ? 'linda_kim' : 'default';
    const prev = rooftops[rooftops.length - 1];
    const prevRight = prev ? prev.x + prev.w : 0;

    // Challenging gaps & tighter rooftops so players bounce across buildings frequently!
    const gap = levelConfig.gapMin + Math.random() * (levelConfig.gapMax - levelConfig.gapMin);
    const width = 390 + Math.random() * 270;

    // Pronounced up-and-down rooftop elevation steps + gentle live vertical bobbing!
    const minY = groundBaseY - Math.min(138, 102 + (levelConfig.level - 1) * 14);
    const maxY = groundBaseY + 52;
    const prevY = prev ? prev.baseY : groundBaseY;
    this.heightDir = Math.random() < 0.72 ? -this.heightDir : this.heightDir;
    const stepMag = levelConfig.heightSwing * (0.45 + Math.random() * 0.55);
    let y = prevY + this.heightDir * stepMag;
    if (y < minY) {
      y = minY + Math.random() * 18;
      this.heightDir = 1;
    } else if (y > maxY) {
      y = maxY - Math.random() * 18;
      this.heightDir = -1;
    }

    const bobAmp = 14 + (this.decorCounter % 3) * 5; // Smooth 14-24px vertical rooftop motion!
    const roof = new Rooftop(prevRight + gap, Math.round(y), width, this.nextPalette++, this.decorCounter++, bobAmp, isXavier);
    rooftops.push(roof);
    this.rooftopCount++;

    // Sparse, elevated gap collectibles (must jump high over the gap to snag them!)
    if (partyActive || Math.random() < 0.65) {
      const gapCenterX = prevRight + gap * 0.5;
      const gapPeakY = Math.min(prevY, roof.y) - 138;
      collectibles.push(new Collectible(gapCenterX - 28, gapPeakY + 14, this._randomCollectible(partyActive, isXavier)));
      collectibles.push(new Collectible(gapCenterX + 28, gapPeakY, partyActive ? (isXavier ? 'gift' : 'pizza') : this._randomCollectible(partyActive, isXavier)));
    }

    // Spawn Hero Transform Power-Up (strictly 1-2 per level!) OR Glowing Dog Bone (1 per level)
    let spawnedPowerUp = false;
    const canSpawnSuit =
      this.suitPowerUpsSpawned < this.maxSuitPowerUps &&
      this.powerUpCooldown <= 0 &&
      (this.suitPowerUpsSpawned === 0 ? this.rooftopCount >= 2 : !playerHasSuit && this.rooftopCount >= 10);

    if (canSpawnSuit) {
      const px = roof.x + Math.min(155, roof.w * 0.28);
      const py = ridingDaisy ? Math.max(165, roof.y - 210) : roof.y - 122;
      powerUps.push(new PowerUp(px, py, character, 'suit'));
      spawnedPowerUp = true;
      this.suitPowerUpsSpawned++;
      // Long cooldown so a 2nd transform orb only appears late in the level (1-2 total per level)
      this.powerUpCooldown = 19.0;
    } else if (!ridingDaisy && this.bonePowerUpsSpawned < this.maxBonePowerUps && this.boneCooldown <= 0) {
      const px = roof.x + Math.min(170, roof.w * 0.3);
      const py = roof.y - 135;
      powerUps.push(new PowerUp(px, py, character, 'bone'));
      spawnedPowerUp = true;
      this.bonePowerUpsSpawned++;
      this.boneCooldown = 36.0;
    }

    // Spawn occasional Rooftop Basketball Hoop or AFL Goalposts (high jump reward!)
    let spawnedGoal = false;
    this.goalCooldown--;
    if (this.goalCooldown <= 0 && roof.w >= 480) {
      const gx = roof.x + roof.w - 120;
      const gType = this.rooftopCount % 2 === 0 ? 'afl' : 'hoop';
      goals.push(new GoalStructure(gx, roof.y, gType, roof));
      spawnedGoal = true;
      this.goalCooldown = 3 + Math.floor(Math.random() * 2);

      // Single high reward item right inside the goal hoop/posts
      collectibles.push(new Collectible(gx, roof.y - 148, gType === 'afl' ? 'footy' : 'basketball'));
    }

    // Spawn lively varied cartoon obstacles — plus occasional Grandpa/Pa Kim ("GEMINI!" Hulk!) & Grandma/Ma Linda ("TIME FOR BED!")!
    const hazardSafeStart = spawnedPowerUp ? roof.x + 215 : roof.x + 110;
    const hazardSafeEnd = spawnedGoal ? roof.x + roof.w - 205 : roof.x + roof.w - 85;
    const hazardSpan = hazardSafeEnd - hazardSafeStart;

    const groundTypes = ['cone', 'robot', 'puddle', 'barrel', 'barrier'];
    const allTypes = ['cone', 'robot', 'puddle', 'barrel', 'barrier', 'drone'];
    const pickHazard = (pool) => pool[Math.floor(Math.random() * pool.length)];

    const isBoysRun = isActiveGameplay && (character === 'xavier' || character === 'isaac');
    let spawnedSpecialEnemy = false;

    if (christmasMode && isActiveGameplay) {
      this.santaCooldown--;
      this.rudolphCooldown--;
      this.reindeerCooldown--;

      if (this.santaCooldown <= 0 && roof.w >= 340 && hazardSpan >= 80) {
        // Jolly Santa Claus marches out cheering "HO HO HO!"
        const gx = hazardSafeStart + hazardSpan * 0.68;
        hazards.push(new Hazard(gx, roof.y, 'santa', roof));
        this.santaCooldown = 5 + Math.floor(Math.random() * 2);
        if (this.rudolphCooldown <= 0) this.rudolphCooldown = 2;
        if (this.reindeerCooldown <= 0) this.reindeerCooldown = 2;
        collectibles.push(new Collectible(gx - 28, roof.y - 194, 'gift'));
        collectibles.push(new Collectible(gx + 26, roof.y - 210, 'cupcake'));
        spawnedSpecialEnemy = true;
      } else if (this.rudolphCooldown <= 0 && roof.w >= 340 && hazardSpan >= 80) {
        // Rudolph the Red-Nosed Reindeer prances out with glowing red nose!
        const gx = hazardSafeStart + hazardSpan * 0.68;
        hazards.push(new Hazard(gx, roof.y, 'rudolph', roof));
        this.rudolphCooldown = 5 + Math.floor(Math.random() * 2);
        if (this.santaCooldown <= 0) this.santaCooldown = 2;
        if (this.reindeerCooldown <= 0) this.reindeerCooldown = 2;
        collectibles.push(new Collectible(gx - 28, roof.y - 186, 'footy'));
        collectibles.push(new Collectible(gx + 26, roof.y - 202, 'gift'));
        spawnedSpecialEnemy = true;
      } else if (this.reindeerCooldown <= 0 && roof.w >= 340 && hazardSpan >= 80) {
        // Santa's other reindeer (Dasher, Prancer, Comet, Blitzen, Vixen) prance across snowy rooftops!
        const team = ['DASHER', 'PRANCER', 'COMET', 'BLITZEN', 'VIXEN'];
        const rName = team[this.reindeerNameIdx++ % team.length];
        const gx = hazardSafeStart + hazardSpan * 0.68;
        hazards.push(new Hazard(gx, roof.y, 'reindeer', roof, rName));
        this.reindeerCooldown = 4 + Math.floor(Math.random() * 2);
        if (this.santaCooldown <= 0) this.santaCooldown = 2;
        if (this.rudolphCooldown <= 0) this.rudolphCooldown = 2;
        collectibles.push(new Collectible(gx - 28, roof.y - 186, 'basketball'));
        collectibles.push(new Collectible(gx + 26, roof.y - 202, 'pizza'));
        spawnedSpecialEnemy = true;
      }
    } else {
      this.grandpaCooldown--;
      this.grandmaCooldown--;
      if (isBoysRun) {
        this.danielCooldown--;
        this.krystinaCooldown--;
      }

      if (isBoysRun && this.danielCooldown <= 0 && roof.w >= 340 && hazardSpan >= 80) {
        // Daniel marches out exclusively for Xavier & Issac cheering "GO THE TIGERS!"
        const gx = hazardSafeStart + hazardSpan * 0.68;
        hazards.push(new Hazard(gx, roof.y, 'daniel', roof));
        this.danielCooldown = 6 + Math.floor(Math.random() * 2);
        if (this.krystinaCooldown <= 0) this.krystinaCooldown = 2;
        if (this.grandpaCooldown <= 0) this.grandpaCooldown = 2;
        if (this.grandmaCooldown <= 0) this.grandmaCooldown = 2;

        collectibles.push(new Collectible(gx - 28, roof.y - 190, 'footy'));
        collectibles.push(new Collectible(gx + 26, roof.y - 206, isXavier ? 'gift' : 'pizza'));
        spawnedSpecialEnemy = true;
      } else if (isBoysRun && this.krystinaCooldown <= 0 && roof.w >= 340 && hazardSpan >= 80) {
        // Krystina marches out exclusively for Xavier & Issac saying "STOP THAT BOYS!"
        const gx = hazardSafeStart + hazardSpan * 0.68;
        hazards.push(new Hazard(gx, roof.y, 'krystina', roof));
        this.krystinaCooldown = 6 + Math.floor(Math.random() * 2);
        if (this.danielCooldown <= 0) this.danielCooldown = 2;
        if (this.grandpaCooldown <= 0) this.grandpaCooldown = 2;
        if (this.grandmaCooldown <= 0) this.grandmaCooldown = 2;

        collectibles.push(new Collectible(gx - 28, roof.y - 190, this._randomCollectible(partyActive, isXavier)));
        collectibles.push(new Collectible(gx + 26, roof.y - 206, isXavier ? 'cupcake' : 'pizza'));
        spawnedSpecialEnemy = true;
      } else if (this.grandpaCooldown <= 0 && roof.w >= 350 && hazardSpan >= 80) {
        // Grandpa (or Kaia's Pa Kim!) marches out as human, then Hulks out green yelling "GEMINI!" as you approach!
        const gx = hazardSafeStart + hazardSpan * 0.72;
        hazards.push(new Hazard(gx, roof.y, 'grandpa', roof, gpVariant));
        this.grandpaCooldown = 5 + Math.floor(Math.random() * 2);
        if (this.grandmaCooldown <= 0) this.grandmaCooldown = 2;
        if (this.danielCooldown <= 0) this.danielCooldown = 2;
        if (this.krystinaCooldown <= 0) this.krystinaCooldown = 2;

        collectibles.push(new Collectible(gx - 30, roof.y - 208, this._randomCollectible(partyActive, isXavier)));
        collectibles.push(new Collectible(gx + 26, roof.y - 224, isXavier ? 'gift' : 'pizza'));
        spawnedSpecialEnemy = true;
      } else if (this.grandmaCooldown <= 0 && roof.w >= 340 && hazardSpan >= 80) {
        // Grandma (or Kaia's Ma Linda!) marches out on her rooftop telling the kids "TIME FOR BED!"
        const gx = hazardSafeStart + hazardSpan * 0.68;
        hazards.push(new Hazard(gx, roof.y, 'grandma', roof, gpVariant));
        this.grandmaCooldown = 5 + Math.floor(Math.random() * 2);
        if (this.grandpaCooldown <= 0) this.grandpaCooldown = 2;
        if (this.danielCooldown <= 0) this.danielCooldown = 2;
        if (this.krystinaCooldown <= 0) this.krystinaCooldown = 2;

        collectibles.push(new Collectible(gx - 28, roof.y - 188, this._randomCollectible(partyActive, isXavier)));
        collectibles.push(new Collectible(gx + 26, roof.y - 204, isXavier ? 'cupcake' : 'pizza'));
        spawnedSpecialEnemy = true;
      }
    }

    if (spawnedSpecialEnemy) {
      // Special character enemy spawned with high jump-reward collectibles
    } else if (hazardSpan >= 50) {
      const multiChance = levelConfig.level === 1
        ? levelConfig.doubleHazardChance
        : Math.min(0.92, 0.45 + levelConfig.doubleHazardChance);
      if (hazardSpan >= 370 && levelConfig.level >= 2 && Math.random() < 0.5) {
        // 3 spaced obstacles on long higher-level rooftops!
        const xs = [hazardSafeStart + 35, hazardSafeStart + hazardSpan * 0.5, hazardSafeEnd - 35];
        for (const hx of xs) {
          const hType = pickHazard(allTypes);
          hazards.push(new Hazard(hx, roof.y, hType, roof));
          if (Math.random() < 0.45) {
            const apexY = hType === 'drone' ? roof.y - 195 : roof.y - 142;
            collectibles.push(new Collectible(hx, apexY, this._randomCollectible(partyActive, isXavier)));
          }
        }
      } else if (hazardSpan >= 205 && Math.random() < multiChance) {
        // 2 well-spaced obstacles!
        const hx1 = hazardSafeStart + 35;
        const hx2 = hazardSafeEnd - 35;
        const t1 = pickHazard(groundTypes);
        const t2 = pickHazard(allTypes);
        hazards.push(new Hazard(hx1, roof.y, t1, roof));
        hazards.push(new Hazard(hx2, roof.y, t2, roof));
        if (Math.random() < 0.55) {
          collectibles.push(new Collectible(hx1, roof.y - 142, this._randomCollectible(partyActive, isXavier)));
        }
        if (Math.random() < 0.5) {
          collectibles.push(new Collectible(hx2, t2 === 'drone' ? roof.y - 195 : roof.y - 150, this._randomCollectible(partyActive, isXavier)));
        }
      } else {
        const hx = hazardSafeStart + hazardSpan * (0.25 + Math.random() * 0.5);
        const hType = pickHazard(allTypes);
        hazards.push(new Hazard(hx, roof.y, hType, roof));
        // Place 1-2 high items above the obstacle so you must bounce high to grab them!
        if (Math.random() < 0.6) {
          const apexY = hType === 'drone' ? roof.y - 195 : roof.y - 145;
          collectibles.push(new Collectible(hx, apexY, this._randomCollectible(partyActive, isXavier)));
          if (Math.random() < 0.45) {
            collectibles.push(new Collectible(hx + 52, apexY - 24, isXavier ? (Math.random() < 0.5 ? 'gift' : 'cupcake') : 'pizza'));
          }
        }
      }
    } else {
      // Narrow leftover stretch: hovering drone OR high double-jump bonus items!
      if (Math.random() < 0.65) {
        hazards.push(new Hazard(roof.x + roof.w * 0.55, roof.y, 'drone', roof));
      }
      if (Math.random() < 0.6) {
        this._spawnCollectibleArc(
          collectibles,
          roof.x + 120,
          roof.y - 150,
          partyActive ? 4 : 2,
          68,
          44,
          partyActive,
          isXavier
        );
      }
    }

    // High-altitude sky collectibles while soaring on Super Daisy!
    if (ridingDaisy) {
      const skyY = Math.max(150, groundBaseY - 245 - Math.random() * 95);
      this._spawnCollectibleArc(collectibles, roof.x + 80, skyY, 3, 78, 46, true, isXavier);
    }

    // Bonus upper-sky items during BIRTHDAY BLAST!
    if (partyActive) {
      this._spawnCollectibleArc(collectibles, roof.x + 90, roof.y - 165, 3, 76, 44, true, isXavier);
    }

    return roof.x + roof.w;
  }

  _spawnCollectibleArc(collectibles, startX, baseY, count, stepX, arcHeight, partyActive = false, isXavier = false) {
    for (let i = 0; i < count; i++) {
      const t = count > 1 ? i / (count - 1) : 0.5;
      const arch = Math.sin(t * Math.PI) * arcHeight;
      const centerBonus = isXavier ? (i % 2 === 0 ? 'cupcake' : 'gift') : 'pizza';
      const type = i === Math.floor(count / 2) && (partyActive || Math.random() < 0.55)
        ? centerBonus
        : this._randomCollectible(partyActive, isXavier);
      collectibles.push(new Collectible(startX + i * stepX, baseY - arch, type));
    }
  }

  _randomCollectible(partyActive = false, isXavier = false) {
    const r = Math.random();
    if (isXavier) {
      if (partyActive) {
        if (r < 0.28) return 'gift';
        if (r < 0.52) return 'cupcake';
        if (r < 0.72) return 'pizza';
        if (r < 0.86) return 'footy';
        return 'basketball';
      }
      if (r < 0.16) return 'gift';
      if (r < 0.30) return 'cupcake';
      if (r < 0.54) return 'footy';
      if (r < 0.80) return 'basketball';
      return 'pizza';
    }
    if (partyActive) {
      if (r < 0.45) return 'pizza';
      if (r < 0.73) return 'footy';
      return 'basketball';
    }
    if (r < 0.42) return 'footy';
    if (r < 0.78) return 'basketball';
    return 'pizza';
  }
}

export function rectsOverlap(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}
