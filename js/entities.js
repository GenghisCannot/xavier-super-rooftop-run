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
    name: 'SUNNY ROOFTOPS',
    theme: 'sunny',
    targetDistance: 10500,
    baseSpeed: 295,
    maxSpeed: 345,
    gapMin: 95,
    gapMax: 150,
    heightSwing: 80,
    doubleHazardChance: 0,
  },
  {
    name: 'SUNSET SKYLINE',
    theme: 'sunset',
    targetDistance: 13500,
    baseSpeed: 335,
    maxSpeed: 395,
    gapMin: 112,
    gapMax: 175,
    heightSwing: 100,
    doubleHazardChance: 0.35,
  },
  {
    name: 'NEON TWILIGHT',
    theme: 'twilight',
    targetDistance: 16500,
    baseSpeed: 375,
    maxSpeed: 440,
    gapMin: 125,
    gapMax: 195,
    heightSwing: 118,
    doubleHazardChance: 0.6,
  },
  {
    name: 'STARLIGHT TURBO',
    theme: 'starlight',
    targetDistance: 19500,
    baseSpeed: 410,
    maxSpeed: 485,
    gapMin: 138,
    gapMax: 210,
    heightSwing: 132,
    doubleHazardChance: 0.78,
  },
];

export function getLevelConfig(levelNumber = 1) {
  const lvl = Math.max(1, Math.floor(levelNumber));
  const idx = Math.min(lvl - 1, LEVEL_THEMES.length - 1);
  const base = LEVEL_THEMES[idx];
  const extra = Math.max(0, lvl - LEVEL_THEMES.length);
  return {
    level: lvl,
    name: extra > 0 ? `SUPER TURBO ${lvl}` : base.name,
    theme: LEVEL_THEMES[(lvl - 1) % LEVEL_THEMES.length].theme,
    targetDistance: base.targetDistance + extra * 2500,
    baseSpeed: Math.min(520, base.baseSpeed + extra * 22),
    maxSpeed: Math.min(580, base.maxSpeed + extra * 24),
    gapMin: Math.min(165, base.gapMin + extra * 6),
    gapMax: Math.min(235, base.gapMax + extra * 8),
    heightSwing: Math.min(150, base.heightSwing + extra * 6),
    doubleHazardChance: Math.min(0.9, base.doubleHazardChance + extra * 0.05),
    finishBonus: lvl * 50,
  };
}

export class FinishGate {
  constructor(x, y, level) {
    this.x = x;
    this.y = y; // Rooftop surface y
    this.level = level;
    this.crossed = false;
  }

  update(dt, speed) {
    this.x -= speed * dt;
  }
}

const BUILDING_PALETTES = [
  { wall: '#f97316', shade: '#ea580c', ledge: '#fef08a', windowLit: '#fffbeb', windowDark: '#7c2d12' },
  { wall: '#3b82f6', shade: '#2563eb', ledge: '#e0f2fe', windowLit: '#fef9c3', windowDark: '#1e3a8a' },
  { wall: '#ec4899', shade: '#db2777', ledge: '#fce7f3', windowLit: '#fef9c3', windowDark: '#831843' },
  { wall: '#10b981', shade: '#059669', ledge: '#d1fae5', windowLit: '#fef9c3', windowDark: '#064e3b' },
  { wall: '#eab308', shade: '#ca8a04', ledge: '#fef9c3', windowLit: '#ffffff', windowDark: '#713f12' },
  { wall: '#ef4444', shade: '#dc2626', ledge: '#fee2e2', windowLit: '#fef08a', windowDark: '#7f1d1d' },
];

export class Player {
  constructor(character = 'xavier', groundY = 560) {
    this.character = character; // 'xavier' | 'isaac'
    this.hasSuit = false;

    // Xavier (4yo) is adorably shorter; Isaac (7yo) is noticeably taller
    this.x = 240;
    this.y = groundY; // Feet y-coordinate
    this.vy = 0;

    this.grounded = true;
    this.jumpsUsed = 0;
    this.maxJumps = 2;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;

    // Animation & visual timers
    this.runCycle = 0;
    this.squashX = 1;
    this.squashY = 1;
    this.spinAngle = 0;

    // Superhero swing visual state (tendrils / web-sling)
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

    // 3 Kid-Friendly Hearts (suit acts as extra armor protecting your hearts!)
    this.maxHearts = 3;
    this.hearts = 3;
  }

  get width() {
    if (this.ridingDaisy) return 96;
    if (this.character === 'xavier') {
      return this.hasSuit ? 88 : 58;
    }
    return this.hasSuit ? 76 : 66;
  }

  get height() {
    if (this.ridingDaisy) return 124;
    if (this.character === 'xavier') {
      // Venom-Xavier grows dramatically taller & hulking (~148px vs 96px boy Xavier!)
      return this.hasSuit ? 148 : 96;
    }
    // Spider-Isaac grows noticeably taller & athletic (~146px vs 114px boy Isaac!)
    return this.hasSuit ? 146 : 114;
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

    // Sparkling golden & red superhero cape flight trail behind Super Daisy!
    if (Math.random() < 0.78) {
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
          5 + Math.random() * 6,
          0.48,
          'star'
        )
      );
    }
  }

  requestJump(audio, particles, popups) {
    this.jumpBufferTimer = 0.14;
    return this.tryConsumeJump(audio, particles, popups);
  }

  tryConsumeJump(audio, particles, popups) {
    if (this.jumpBufferTimer <= 0) return false;

    // First jump (grounded or within coyote window)
    if (this.grounded || this.coyoteTimer > 0) {
      this.vy = -810;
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

    // Double-jump in mid-air
    if (this.jumpsUsed < this.maxJumps) {
      this.vy = this.hasSuit ? -770 : -735;
      this.jumpsUsed = 2;
      this.jumpBufferTimer = 0;
      this.squashX = 0.84;
      this.squashY = 1.22;

      audio.playDoubleJump(this.character, this.hasSuit);

      if (this.hasSuit) {
        // Trigger symbiote tendril swing (Xavier) or web-sling (Isaac)
        this.swingTimer = 0.44;
        this.swingAnchorX = this.x + 210;
        this.swingAnchorY = -30;
        if (this.character === 'xavier') {
          spawnSymbioteBurst(particles, this.x, this.y - this.height * 0.5, 14);
          popups.push(new ComicPopup(this.x + 42, this.y - this.height - 54, 'SWING!', '#18181b', '#ffffff'));
        } else {
          spawnWebBurst(particles, this.x, this.y - this.height * 0.5, 14);
          popups.push(new ComicPopup(this.x + 42, this.y - this.height - 54, 'THWIP!', '#ef4444', '#ffffff'));
        }
      } else {
        // Playful mid-air spin flip!
        this.spinAngle = 0.01;
        spawnStarBurst(particles, this.x, this.y - 24, 10, '#facc15');
      }
      return true;
    }

    return false;
  }

  update(dt, rooftops, speed, audio, particles, popups, partyActive, worldHeight) {
    if (this.jumpBufferTimer > 0) this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dt);
    if (this.coyoteTimer > 0) this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
    if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    if (this.stumbleTimer > 0) this.stumbleTimer = Math.max(0, this.stumbleTimer - dt);
    if (this.transformTimer > 0) this.transformTimer = Math.max(0, this.transformTimer - dt);
    if (this.swingTimer > 0) {
      this.swingTimer = Math.max(0, this.swingTimer - dt);
      // Anchor scrolls past slightly as hero swings forward
      this.swingAnchorX -= speed * dt * 0.45;
    }

    // Smooth squash & stretch recovery
    this.squashX += (1 - this.squashX) * Math.min(1, dt * 14);
    this.squashY += (1 - this.squashY) * Math.min(1, dt * 14);

    // Fun mid-air flip spin when double-jumping without suit
    if (this.spinAngle > 0) {
      this.spinAngle += dt * 12.5;
      if (this.spinAngle >= Math.PI * 2) {
        this.spinAngle = 0;
      }
    }

    const prevY = this.y;
    const gravity = this.swingTimer > 0.12 ? 1480 : 1920;
    this.vy += gravity * dt;
    this.vy = Math.min(this.vy, 1100);
    this.y += this.vy * dt;

    // Check landing on rooftops (one-way forgiving top surface)
    let landed = false;
    const footMargin = 20;
    for (const roof of rooftops) {
      if (this.x + footMargin >= roof.x && this.x - footMargin <= roof.x + roof.w) {
        if (this.vy >= 0 && prevY <= roof.y + 24 && this.y >= roof.y) {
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
          this.coyoteTimer = 0.15;
          landed = true;
          break;
        }
      }
    }

    if (!landed) {
      if (this.grounded) {
        this.grounded = false;
        this.coyoteTimer = 0.15;
      }
    } else if (this.jumpBufferTimer > 0) {
      this.tryConsumeJump(audio, particles, popups);
    }

    // Zero-frustration gap rescue! If a 4-year-old slips into a gap, bounce right back up
    // BEFORE ever clipping across the next building wall!
    const overlappingRoofWall = rooftops.find(
      (r) => this.x + 18 >= r.x && this.x - 18 <= r.x + r.w && this.y > r.y + 30
    );
    const fellDeepInGap = this.y > worldHeight - 40;
    if (overlappingRoofWall || fellDeepInGap) {
      const targetRoof =
        overlappingRoofWall ||
        rooftops.find((r) => r.x + r.w > this.x + 10) ||
        rooftops[rooftops.length - 1];
      const rescueY = targetRoof ? targetRoof.y : worldHeight - 160;
      this.y = rescueY - 6;
      this.vy = -760;
      this.grounded = false;
      this.jumpsUsed = 1;
      this.invulnTimer = Math.max(this.invulnTimer, 0.65);
      this.squashX = 0.78;
      this.squashY = 1.28;
      audio.playTrampolineBounce();
      spawnStarBurst(particles, this.x, rescueY + 10, 14, '#38bdf8');
      popups.push(new ComicPopup(this.x + 16, this.y - 64, 'BOING!', '#38bdf8', '#ffffff'));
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
      } else {
        // Spider-Isaac crisp white web sparkles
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
  constructor(playerX, groundY) {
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
      popups.push(new ComicPopup(this.x + 8, this.y - 68, text, '#facc15', '#1a1a2e'));
    }
  }

  update(dt, player, rooftops, hazards, collectibles, speed, worldHeight, particles, partyActive, onCollect) {
    this.tailPhase += dt * 16;
    if (this.barkTimer > 0) this.barkTimer = Math.max(0, this.barkTimer - dt);
    if (this.happyJumpCooldown > 0) this.happyJumpCooldown = Math.max(0, this.happyJumpCooldown - dt);

    // Stay playfully alongside/behind player
    const desiredX = Math.max(54, player.x + this.targetOffsetX + Math.sin(this.tailPhase * 0.22) * 14);
    this.x += (desiredX - this.x) * Math.min(1, dt * 6);

    // Auto-jump lookahead for gaps, higher upcoming rooftops, and hazards
    if (this.grounded) {
      let shouldJump = false;
      const currentRoof = rooftops.find((r) => this.x >= r.x - 16 && this.x <= r.x + r.w + 10);
      if (currentRoof && this.x > currentRoof.x + currentRoof.w - 72) {
        shouldJump = true;
      }

      for (const hz of hazards) {
        if (!hz.knockedAway && hz.x > this.x + 12 && hz.x < this.x + 110 && Math.abs(hz.y - this.y) < 70) {
          shouldJump = true;
          break;
        }
      }

      // Also leap happily if player jumped high
      if (!shouldJump && !player.grounded && player.y < this.y - 90 && this.happyJumpCooldown <= 0) {
        shouldJump = true;
        this.happyJumpCooldown = 0.65;
      }

      if (shouldJump) {
        this.vy = -730;
        this.grounded = false;
      }
    }

    const prevY = this.y;
    this.vy += 1880 * dt;
    this.vy = Math.min(this.vy, 1000);
    this.y += this.vy * dt;

    let landed = false;
    for (const roof of rooftops) {
      if (this.x + 18 >= roof.x && this.x - 18 <= roof.x + roof.w) {
        if (this.vy >= 0 && prevY <= roof.y + 26 && this.y >= roof.y) {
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

    // Superhero cape rescue if Daisy ever slips below a gap edge
    const daisyWall = rooftops.find(
      (r) => this.x + 16 >= r.x && this.x - 16 <= r.x + r.w && this.y > r.y + 30
    );
    if (daisyWall || this.y > worldHeight - 40) {
      const nextRoof = daisyWall || rooftops.find((r) => r.x + r.w > this.x) || rooftops[0];
      this.y = (nextRoof ? nextRoof.y : worldHeight - 160) - 8;
      this.vy = -620;
    }

    this.runCycle += dt * (this.grounded ? speed / 22 : 6);

    // Magnetically scoop up nearby missed collectibles!
    const magnetRadius = 135;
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
  constructor(x, y, w, paletteIndex, decorSeed) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.palette = BUILDING_PALETTES[paletteIndex % BUILDING_PALETTES.length];
    this.decorSeed = decorSeed;
    this.hasBalloons = decorSeed % 3 === 0;
    this.hasAntenna = decorSeed % 2 === 0;
    this.hasWaterTower = w > 540 && decorSeed % 4 === 1;
    this.windowRows = 5;
  }
}

export class Collectible {
  constructor(x, y, type) {
    this.x = x;
    this.y = y;
    this.baseY = y;
    this.type = type; // 'footy' | 'basketball' | 'pizza'
    this.collected = false;
    this.phase = Math.random() * Math.PI * 2;
    this.radius = type === 'pizza' ? 24 : 21;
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
  constructor(x, y, type) {
    this.x = x;
    this.y = y;
    this.baseY = y;
    this.type = type; // 'cone' | 'robot' | 'puddle' | 'barrel' | 'drone' | 'barrier'
    this.phase = Math.random() * Math.PI * 2;
    this.hit = false;
    this.knockedAway = false;
    this.vx = 0;
    this.vy = 0;
    this.rot = 0;
  }

  getHitbox() {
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
    if (this.knockedAway) {
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      this.vy += 1400 * dt;
      this.rot += dt * 11;
      return;
    }

    if (this.type === 'barrel') {
      // Rolls left slightly faster than the rooftop with cartoon spin!
      this.x -= (speed + 78) * dt;
      this.rot -= dt * 7.5;
      return;
    }

    if (this.type === 'drone') {
      // Hovering pumpkin-glider drone flies slightly faster & bobs in mid-air!
      this.x -= (speed + 52) * dt;
      this.y = this.baseY - 78 + Math.sin(this.phase * 1.15) * 20;
      return;
    }

    this.x -= speed * dt;
    if (this.type === 'robot') {
      // Gently hovers at jumpable rooftop height
      this.y = this.baseY - 22 + Math.sin(this.phase) * 14;
    }
  }
}

export class GoalStructure {
  constructor(x, y, type) {
    this.x = x;
    this.y = y; // Rooftop surface y
    this.type = type; // 'hoop' | 'afl'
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
  constructor(x, y, text, bgColor = '#facc15', textColor = '#1a1a2e') {
    this.x = x;
    this.y = y;
    this.text = text;
    this.bgColor = bgColor;
    this.textColor = textColor;
    this.life = 1.0;
    this.maxLife = 1.0;
  }

  update(dt) {
    this.life -= dt;
    this.y -= 58 * dt;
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
    this.powerUpCooldown = 3.2; // Spawn first Hero Power-Up quickly so kids get to transform!
    this.boneCooldown = 8.0; // Spawn first Glowing Dog Bone shortly after!
    this.goalCooldown = 2; // Spawn a fun sports goal every few rooftops
  }

  createInitialWorld(
    worldWidth,
    groundBaseY,
    character = 'xavier',
    includeGameplayObjects = true,
    levelConfig = getLevelConfig(1)
  ) {
    this.reset();
    const rooftops = [];
    const collectibles = [];
    const powerUps = [];
    const hazards = [];
    const goals = [];

    // Extra wide welcoming starting rooftop
    const firstRoof = new Rooftop(-80, groundBaseY, Math.max(880, worldWidth * 0.9), 0, 1);
    rooftops.push(firstRoof);
    this.nextPalette = 1;
    this.rooftopCount = 1;

    // Friendly starter arc of collectibles right in view
    this._spawnCollectibleArc(collectibles, 460, groundBaseY - 56, 5, 68, 72);

    if (includeGameplayObjects) {
      // Spawn a friendly starter cone near the right half of rooftop #1 so jumping starts right away!
      hazards.push(new Hazard(firstRoof.x + firstRoof.w - 175, groundBaseY, 'cone'));
      // Spawn the first Hero Power-Up right on rooftop #2 so Xavier/Isaac transform fast!
      this.powerUpCooldown = 0;
      // Spawn a Glowing Dog Bone on rooftop #3 so kids can try riding Flying Super Daisy soon!
      this.boneCooldown = 0.5;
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
        levelConfig
      );
    }
    return { rooftops, collectibles, powerUps, hazards, goals };
  }

  spawnFinishRooftop(rooftops, collectibles, groundBaseY, levelConfig) {
    const prev = rooftops[rooftops.length - 1];
    const prevRight = prev ? prev.x + prev.w : 0;
    const gap = 105;
    const width = 960;
    const roof = new Rooftop(prevRight + gap, groundBaseY, width, this.nextPalette++, this.decorCounter++);
    roof.hasBalloons = true;
    rooftops.push(roof);

    // Celebratory victory trail leading straight into the Finish Gate!
    this._spawnCollectibleArc(collectibles, roof.x + 110, groundBaseY - 62, 4, 62, 45, true);
    const gate = new FinishGate(roof.x + 420, groundBaseY, levelConfig.level);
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
    levelConfig = getLevelConfig(1)
  ) {
    const prev = rooftops[rooftops.length - 1];
    const prevRight = prev ? prev.x + prev.w : 0;

    // Difficulty-scaled gaps & rooftop heights (still fair and joyful for kids!)
    const gap = levelConfig.gapMin + Math.random() * (levelConfig.gapMax - levelConfig.gapMin);
    const width = 490 + Math.random() * 350;

    const minY = groundBaseY - Math.min(110, 70 + (levelConfig.level - 1) * 14);
    const maxY = groundBaseY + 35;
    const prevY = prev ? prev.y : groundBaseY;
    const deltaY = (Math.random() - 0.5) * levelConfig.heightSwing;
    const y = Math.max(minY, Math.min(maxY, prevY + deltaY));

    const roof = new Rooftop(prevRight + gap, y, width, this.nextPalette++, this.decorCounter++);
    rooftops.push(roof);
    this.rooftopCount++;

    // Inviting jump arc right over the rooftop gap!
    const gapCenterX = prevRight + gap * 0.5;
    const gapPeakY = Math.min(prevY, y) - 110;
    collectibles.push(new Collectible(gapCenterX - 38, gapPeakY + 26, this._randomCollectible(partyActive)));
    collectibles.push(new Collectible(gapCenterX, gapPeakY, partyActive ? 'pizza' : this._randomCollectible(partyActive)));
    collectibles.push(new Collectible(gapCenterX + 38, gapPeakY + 26, this._randomCollectible(partyActive)));

    // Spawn Hero Power-Up OR Glowing Dog Bone Power-Up (Ride Super Daisy for 30s!)
    let spawnedPowerUp = false;
    if (this.powerUpCooldown <= 0) {
      const px = roof.x + Math.min(165, roof.w * 0.25);
      const py = ridingDaisy ? Math.max(175, roof.y - 195) : roof.y - 78;
      powerUps.push(new PowerUp(px, py, character, 'suit'));
      spawnedPowerUp = true;
      this.powerUpCooldown = playerHasSuit ? 14.0 : 5.5;
    } else if (!ridingDaisy && (this.boneCooldown <= 0 || this.rooftopCount === 3)) {
      const px = roof.x + Math.min(180, roof.w * 0.28);
      const py = roof.y - 88;
      powerUps.push(new PowerUp(px, py, character, 'bone'));
      spawnedPowerUp = true;
      this.boneCooldown = 22.0;
    }

    // Spawn occasional Rooftop Basketball Hoop or AFL Goalposts
    let spawnedGoal = false;
    this.goalCooldown--;
    if (this.goalCooldown <= 0 && roof.w >= 540) {
      const gx = roof.x + roof.w - 130;
      const gType = this.rooftopCount % 2 === 0 ? 'afl' : 'hoop';
      goals.push(new GoalStructure(gx, roof.y, gType));
      spawnedGoal = true;
      this.goalCooldown = 2 + Math.floor(Math.random() * 2);

      // Lead-in collectibles pointing right through the goal!
      collectibles.push(new Collectible(gx - 78, roof.y - 105, gType === 'afl' ? 'footy' : 'basketball'));
      collectibles.push(new Collectible(gx, roof.y - 135, gType === 'afl' ? 'footy' : 'basketball'));
    }

    // Spawn lively varied cartoon obstacles (cones, robots, puddles, rolling barrels, zap barriers, pumpkin drones!)
    const hazardSafeStart = spawnedPowerUp ? roof.x + 250 : roof.x + 125;
    const hazardSafeEnd = spawnedGoal ? roof.x + roof.w - 220 : roof.x + roof.w - 95;
    const hazardSpan = hazardSafeEnd - hazardSafeStart;

    const groundTypes = ['cone', 'robot', 'puddle', 'barrel', 'barrier'];
    const allTypes = ['cone', 'robot', 'puddle', 'barrel', 'barrier', 'drone'];
    const pickHazard = (pool) => pool[Math.floor(Math.random() * pool.length)];

    if (hazardSpan >= 55) {
      const multiChance = Math.min(0.88, 0.35 + levelConfig.doubleHazardChance);
      if (hazardSpan >= 440 && levelConfig.level >= 2 && Math.random() < 0.45) {
        // 3 nicely spaced obstacles on long higher-level rooftops!
        const xs = [hazardSafeStart + 40, hazardSafeStart + hazardSpan * 0.5, hazardSafeEnd - 40];
        for (const hx of xs) {
          hazards.push(new Hazard(hx, roof.y, pickHazard(allTypes)));
          this._spawnCollectibleArc(collectibles, hx - 54, roof.y - 56, 3, 54, 88, partyActive);
        }
      } else if (hazardSpan >= 245 && Math.random() < multiChance) {
        // 2 well-spaced obstacles!
        const hx1 = hazardSafeStart + 40;
        const hx2 = hazardSafeEnd - 40;
        hazards.push(new Hazard(hx1, roof.y, pickHazard(groundTypes)));
        hazards.push(new Hazard(hx2, roof.y, pickHazard(allTypes)));
        this._spawnCollectibleArc(collectibles, hx1 - 56, roof.y - 56, 3, 56, 88, partyActive);
        this._spawnCollectibleArc(collectibles, hx2 - 56, roof.y - 56, 3, 56, 88, partyActive);
      } else {
        const hx = hazardSafeStart + hazardSpan * (0.28 + Math.random() * 0.44);
        hazards.push(new Hazard(hx, roof.y, pickHazard(allTypes)));
        this._spawnCollectibleArc(collectibles, hx - 66, roof.y - 56, 3, 66, 92, partyActive);
      }
    } else {
      // Narrow leftover stretch: still spawn a fun hovering drone overhead or collectible arc
      if (Math.random() < 0.55) {
        hazards.push(new Hazard(roof.x + roof.w * 0.55, roof.y, 'drone'));
      }
      this._spawnCollectibleArc(
        collectibles,
        roof.x + 110,
        roof.y - 52,
        partyActive ? 6 : 4,
        68,
        55,
        partyActive
      );
    }

    // High-altitude sky collectibles while soaring on Super Daisy!
    if (ridingDaisy) {
      const skyY = Math.max(165, groundBaseY - 220 - Math.random() * 110);
      this._spawnCollectibleArc(collectibles, roof.x + 70, skyY, 5, 74, 52, true);
    }

    // Bonus rapid items during BIRTHDAY BLAST!
    if (partyActive) {
      this._spawnCollectibleArc(collectibles, roof.x + 80, roof.y - 135, 5, 76, 48, true);
    }

    return roof.x + roof.w;
  }

  _spawnCollectibleArc(collectibles, startX, baseY, count, stepX, arcHeight, partyActive = false) {
    for (let i = 0; i < count; i++) {
      const t = count > 1 ? i / (count - 1) : 0.5;
      const arch = Math.sin(t * Math.PI) * arcHeight;
      const type = i === Math.floor(count / 2) && (partyActive || Math.random() < 0.55)
        ? 'pizza'
        : this._randomCollectible(partyActive);
      collectibles.push(new Collectible(startX + i * stepX, baseY - arch, type));
    }
  }

  _randomCollectible(partyActive = false) {
    const r = Math.random();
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
