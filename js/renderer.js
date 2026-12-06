/**
 * Saturday-Morning Cartoon / Comic-Book Canvas Renderer
 * -----------------------------------------------------
 * Renders all visuals procedurally on HTML5 Canvas 2D with bold comic ink
 * outlines, cel-shaded highlights, expressive character animation, and rich
 * parallax cityscapes — zero external image assets required.
 */

const INK = '#1a1a2e';

const SPRITE_PATHS = {
  xavier: 'assets/sprites/xavier.png?v=11',
  isaac: 'assets/sprites/isaac.png?v=11',
  kaia: 'assets/sprites/kaia.png?v=11',
  daisy: 'assets/sprites/daisy.png?v=11',
  winston: 'assets/sprites/winston.png?v=11',
  xavierRig: 'assets/sprites/xavier_rig.png?v=11',
  isaacRig: 'assets/sprites/isaac_rig.png?v=11',
  kaiaRig: 'assets/sprites/kaia_rig.png?v=11',
  daisyRig: 'assets/sprites/daisy_rig.png?v=11',
  winstonRig: 'assets/sprites/winston_rig.png?v=11',
  xavierVenomRig: 'assets/sprites/xavier_venom_rig.png?v=11',
  isaacSpiderRig: 'assets/sprites/isaac_spider_rig.png?v=11',
  kaiaHeroRig: 'assets/sprites/kaia_hero_rig.png?v=11',
  grandma: 'assets/sprites/grandma.png?v=15',
  grandpa: 'assets/sprites/grandpa.png?v=16',
  grandpaHulk: 'assets/sprites/grandpa_hulk.png?v=16',
  maLinda: 'assets/sprites/ma_linda.png?v=19',
  paKim: 'assets/sprites/pa_kim.png?v=19',
  paKimHulk: 'assets/sprites/pa_kim_hulk.png?v=19',
  birthdayCake: 'assets/sprites/birthday_cake.png?v=18',
};

export const SPRITES = {
  xavier: { img: null, loaded: false, failed: false },
  isaac: { img: null, loaded: false, failed: false },
  kaia: { img: null, loaded: false, failed: false },
  daisy: { img: null, loaded: false, failed: false },
  winston: { img: null, loaded: false, failed: false },
  xavierRig: { img: null, loaded: false, failed: false },
  isaacRig: { img: null, loaded: false, failed: false },
  kaiaRig: { img: null, loaded: false, failed: false },
  daisyRig: { img: null, loaded: false, failed: false },
  winstonRig: { img: null, loaded: false, failed: false },
  xavierVenomRig: { img: null, loaded: false, failed: false },
  isaacSpiderRig: { img: null, loaded: false, failed: false },
  kaiaHeroRig: { img: null, loaded: false, failed: false },
  grandma: { img: null, loaded: false, failed: false },
  grandpa: { img: null, loaded: false, failed: false },
  grandpaHulk: { img: null, loaded: false, failed: false },
  maLinda: { img: null, loaded: false, failed: false },
  paKim: { img: null, loaded: false, failed: false },
  paKimHulk: { img: null, loaded: false, failed: false },
  birthdayCake: { img: null, loaded: false, failed: false },
};

const XAVIER_RIG_PARTS = {
  backArm:  { sx: 4,   sy: 4, sw: 112, sh: 124, ox: 0,   oy: 225, px: 94,  py: 244 },
  frontArm: { sx: 120, sy: 4, sw: 147, sh: 111, ox: 225, oy: 148, px: 238, py: 236 },
  backLeg:  { sx: 271, sy: 4, sw: 131, sh: 126, ox: 16,  oy: 386, px: 124, py: 396 },
  frontLeg: { sx: 406, sy: 4, sw: 117, sh: 138, ox: 168, oy: 316, px: 182, py: 348 },
  body:     { sx: 527, sy: 4, sw: 226, sh: 438, ox: 67,  oy: 0,   px: 186, py: 260 },
};

const ISAAC_RIG_PARTS = {
  backArm:  { sx: 4,   sy: 4, sw: 134, sh: 116, ox: 52,  oy: 173, px: 170, py: 198 },
  frontArm: { sx: 142, sy: 4, sw: 123, sh: 109, ox: 287, oy: 174, px: 296, py: 240 },
  backLeg:  { sx: 269, sy: 4, sw: 169, sh: 100, ox: 0,   oy: 362, px: 154, py: 370 },
  frontLeg: { sx: 442, sy: 4, sw: 109, sh: 184, ox: 229, oy: 328, px: 242, py: 352 },
  body:     { sx: 555, sy: 4, sw: 255, sh: 417, ox: 114, oy: 0,   px: 215, py: 260 },
};

const KAIA_RIG_PARTS = {
  backArm:  { sx: 4,   sy: 4, sw: 147, sh: 144, ox: 0,   oy: 199, px: 124, py: 232 },
  frontArm: { sx: 155, sy: 4, sw: 155, sh: 129, ox: 232, oy: 137, px: 254, py: 228 },
  backLeg:  { sx: 314, sy: 4, sw: 139, sh: 124, ox: 20,  oy: 388, px: 128, py: 408 },
  frontLeg: { sx: 457, sy: 4, sw: 116, sh: 142, ox: 178, oy: 309, px: 200, py: 346 },
  body:     { sx: 577, sy: 4, sw: 201, sh: 421, ox: 85,  oy: 0,   px: 194, py: 260 },
};

const KAIA_HERO_RIG_PARTS = {
  backArm:  { sx: 4,   sy: 4, sw: 127, sh: 129, ox: 0,   oy: 214, px: 108, py: 246 },
  frontArm: { sx: 135, sy: 4, sw: 145, sh: 261, ox: 242, oy: 4,   px: 260, py: 224 },
  backLeg:  { sx: 284, sy: 4, sw: 139, sh: 120, ox: 20,  oy: 392, px: 130, py: 412 },
  frontLeg: { sx: 427, sy: 4, sw: 149, sh: 138, ox: 180, oy: 313, px: 202, py: 348 },
  body:     { sx: 580, sy: 4, sw: 331, sh: 420, ox: 2,   oy: 0,   px: 194, py: 260 },
};

const RIG_META = {
  xavier: {
    atlasKey: 'xavierRig',
    srcW: 372,
    srcH: 512,
    order: ['frontArm', 'backLeg', 'frontLeg', 'backArm', 'body'],
    parts: XAVIER_RIG_PARTS,
  },
  xavierVenom: {
    atlasKey: 'xavierVenomRig',
    srcW: 372,
    srcH: 512,
    order: ['frontArm', 'backLeg', 'frontLeg', 'backArm', 'body'],
    parts: XAVIER_RIG_PARTS,
  },
  isaac: {
    atlasKey: 'isaacRig',
    srcW: 410,
    srcH: 512,
    order: ['frontArm', 'backLeg', 'frontLeg', 'backArm', 'body'],
    parts: ISAAC_RIG_PARTS,
  },
  isaacSpider: {
    atlasKey: 'isaacSpiderRig',
    srcW: 410,
    srcH: 512,
    order: ['frontArm', 'backLeg', 'frontLeg', 'backArm', 'body'],
    parts: ISAAC_RIG_PARTS,
  },
  kaia: {
    atlasKey: 'kaiaRig',
    srcW: 387,
    srcH: 512,
    order: ['frontArm', 'backLeg', 'frontLeg', 'backArm', 'body'],
    parts: KAIA_RIG_PARTS,
  },
  kaiaHero: {
    atlasKey: 'kaiaHeroRig',
    srcW: 387,
    srcH: 512,
    order: ['frontArm', 'backLeg', 'frontLeg', 'backArm', 'body'],
    parts: KAIA_HERO_RIG_PARTS,
  },
  daisy: {
    atlasKey: 'daisyRig',
    srcW: 601,
    srcH: 512,
    order: ['tail', 'cape', 'backLegFar', 'frontLegFar', 'backLegNear', 'frontLegNear', 'body'],
    parts: {
      tail:         { sx: 4,    sy: 4, sw: 163, sh: 167, ox: 6,   oy: 151, px: 138, py: 272 },
      cape:         { sx: 171,  sy: 4, sw: 273, sh: 114, ox: 92,  oy: 135, px: 336, py: 198 },
      backLegNear:  { sx: 448,  sy: 4, sw: 127, sh: 160, ox: 0,   oy: 352, px: 92,  py: 386 },
      backLegFar:   { sx: 579,  sy: 4, sw: 118, sh: 128, ox: 103, oy: 380, px: 170, py: 410 },
      frontLegFar:  { sx: 701,  sy: 4, sw: 159, sh: 109, ox: 442, oy: 334, px: 474, py: 378 },
      frontLegNear: { sx: 864,  sy: 4, sw: 148, sh: 142, ox: 370, oy: 370, px: 404, py: 404 },
      body:         { sx: 1016, sy: 4, sw: 522, sh: 451, ox: 64,  oy: 0,   px: 320, py: 280 },
    },
  },
  winston: {
    atlasKey: 'winstonRig',
    srcW: 625,
    srcH: 512,
    order: ['cape', 'backLegFar', 'frontLegFar', 'backLegNear', 'frontLegNear', 'body'],
    parts: {
      cape:         { sx: 4,   sy: 4, sw: 272, sh: 114, ox: 94,  oy: 114, px: 356, py: 192 },
      backLegNear:  { sx: 280, sy: 4, sw: 133, sh: 152, ox: 0,   oy: 360, px: 108, py: 384 },
      backLegFar:   { sx: 417, sy: 4, sw: 169, sh: 121, ox: 118, oy: 386, px: 198, py: 408 },
      frontLegFar:  { sx: 590, sy: 4, sw: 168, sh: 96,  ox: 457, oy: 343, px: 482, py: 378 },
      frontLegNear: { sx: 762, sy: 4, sw: 189, sh: 146, ox: 346, oy: 366, px: 406, py: 390 },
      body:         { sx: 955, sy: 4, sw: 520, sh: 427, ox: 88,  oy: 0,   px: 320, py: 280 },
    },
  },
};

let spritesPreloadStarted = false;

/**
 * Preloads the transparent PNG character sprites & articulated rig atlases once.
 * Any sprite still loading gracefully falls back without crashing.
 */
export function preloadSprites() {
  if (spritesPreloadStarted || typeof Image === 'undefined') return;
  spritesPreloadStarted = true;

  for (const [key, src] of Object.entries(SPRITE_PATHS)) {
    const img = new Image();
    img.decoding = 'async';
    SPRITES[key].img = img;
    img.onload = () => {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        SPRITES[key].loaded = true;
      }
    };
    img.onerror = () => {
      SPRITES[key].failed = true;
    };
    img.src = src;
  }
}

function getReadySprite(key) {
  const entry = SPRITES[key];
  if (entry && entry.loaded && entry.img && entry.img.complete && entry.img.naturalWidth > 0) {
    return entry.img;
  }
  return null;
}

/**
 * Draws an articulated 2D cutout character rig centered horizontally at x=0
 * with feet/paws resting on y=0, rotating each limb cleanly around its pivot.
 */
function drawArticulatedRig(ctx, characterKey, targetH, anglesRad, partFilter = null) {
  const rig = RIG_META[characterKey];
  if (!rig) return false;
  const atlas = getReadySprite(rig.atlasKey);
  if (!atlas) return false;

  const s = targetH / rig.srcH;
  const halfW = rig.srcW * 0.5;
  const partsToDraw = partFilter || rig.order;

  ctx.save();
  ctx.scale(s, s);
  ctx.translate(-halfW, -rig.srcH);

  for (const partKey of partsToDraw) {
    const p = rig.parts[partKey];
    if (!p) continue;
    const ang = anglesRad[partKey] || 0;
    ctx.save();
    ctx.translate(p.px, p.py);
    if (ang) ctx.rotate(ang);
    ctx.drawImage(atlas, p.sx, p.sy, p.sw, p.sh, p.ox - p.px, p.oy - p.py, p.sw, p.sh);
    ctx.restore();
  }

  ctx.restore();
  return true;
}

export class GameRenderer {
  constructor() {
    preloadSprites();
    this.clouds = Array.from({ length: 8 }, (_, i) => ({
      x: i * 210 + (i * 53) % 95,
      y: 72 + (i % 3) * 44,
      scale: 0.72 + (i % 4) * 0.17,
      speed: 10 + (i % 3) * 6,
      alpha: 0.42 + (i % 3) * 0.12,
    }));

    // Layer 1: Distant hazy metropolis silhouettes (tall art-deco spires & stepped skyscrapers)
    this.farBuildings = Array.from({ length: 16 }, (_, i) => ({
      x: i * 126,
      w: 78 + ((i * 37) % 58),
      h: 225 + ((i * 89) % 245),
      stepped: i % 3 === 0,
      hasSpire: i % 3 === 0 || i % 5 === 1,
      spireH: 48 + ((i * 29) % 54),
      color: i % 2 === 0 ? '#162146' : '#1b2854',
    }));

    // Layer 2: Midground city towers with subtle beacons, soft windows & glowing neon roof signs
    const neonPalettes = [
      { core: '#22d3ee', glow: 'rgba(34, 211, 238, 0.32)', accent: '#a5f3fc', kind: 'cyan' },
      { core: '#f472b6', glow: 'rgba(236, 72, 153, 0.32)', accent: '#fbcfe8', kind: 'magenta' },
      { core: '#fbbf24', glow: 'rgba(245, 158, 11, 0.30)', accent: '#fef08a', kind: 'amber' },
      { core: '#a855f7', glow: 'rgba(168, 85, 247, 0.30)', accent: '#e9d5ff', kind: 'violet' },
    ];
    this.midBuildings = Array.from({ length: 14 }, (_, i) => ({
      x: i * 168,
      w: 106 + ((i * 43) % 66),
      h: 175 + ((i * 67) % 195),
      color: i % 3 === 0 ? '#111936' : i % 3 === 1 ? '#152042' : '#18244a',
      hasAntenna: i % 3 === 1,
      roofSign: i % 4 === 2 ? neonPalettes[i % neonPalettes.length] : null,
    }));

    // Layer 3: Darker foreground skyline silhouettes with bold vertical glowing cyan/magenta/warm billboards!
    this.nearBuildings = Array.from({ length: 11 }, (_, i) => ({
      x: i * 245,
      w: 118 + ((i * 51) % 72),
      h: 145 + ((i * 83) % 210),
      color: i % 2 === 0 ? '#0b1024' : '#0e152e',
      billboard: i % 2 === 0 ? neonPalettes[(i * 3) % neonPalettes.length] : null,
      sideSign: i % 3 === 1 ? neonPalettes[(i + 1) % neonPalettes.length] : null,
      slantRoof: i % 4 === 3,
    }));

    // Subtle floating neon arcade dust/spark motes across the night atmosphere
    this.ambientSparks = Array.from({ length: 24 }, (_, i) => ({
      seed: i * 19.37 + 3.1,
      xFrac: (i * 0.6180339) % 1,
      yFrac: 0.18 + ((i * 0.381966) % 0.62),
      size: 1.3 + (i % 3) * 0.75,
      speed: 18 + (i % 5) * 9,
      color: i % 3 === 0 ? '#67e8f9' : i % 3 === 1 ? '#f472b6' : '#fde68a',
    }));

    this.blimpX = 760;
  }

  render(ctx, state) {
    const {
      worldWidth,
      worldHeight,
      time,
      scrollDistance,
      partyActive,
      levelTheme = 'sunny',
      finishGate = null,
      rooftops,
      goals,
      hazards,
      collectibles,
      powerUps,
      player,
      daisy,
      particles,
      tapRipples,
      popups,
    } = state;

    ctx.save();

    // 1. Deep Midnight-to-Indigo Neon Night Sky & Twinkling Stars
    this._drawSky(ctx, worldWidth, worldHeight, time, partyActive, levelTheme);

    // 2. Glowing Crescent Moon, Layered Night Clouds, 3-Layer Parallax Neon Skyline & Volumetric Blimp
    const isXavierBirthday = Boolean(player && player.character === 'xavier');
    this._drawSunAndClouds(ctx, worldWidth, worldHeight, time, scrollDistance);
    this._drawParallaxSkyline(ctx, worldWidth, worldHeight, scrollDistance, time, partyActive);
    this._drawBirthdayBlimp(ctx, worldWidth, worldHeight, time, isXavierBirthday);

    // 3. Industrial Metallic Rooftops + Inter-Building Hanging Cables
    for (const roof of rooftops) {
      if (roof.x + roof.w < -120 || roof.x > worldWidth + 120) continue;
      this._drawRooftop(ctx, roof, worldHeight, time);
    }
    this._drawRooftopCables(ctx, rooftops, worldWidth, time);

    // 4. Rooftop Sports Goals & Level Finish Gate (back layer behind player)
    for (const goal of goals) {
      if (goal.x < -140 || goal.x > worldWidth + 140) continue;
      this._drawGoalStructure(ctx, goal, time);
    }
    if (finishGate && finishGate.x > -220 && finishGate.x < worldWidth + 220) {
      this._drawFinishGate(ctx, finishGate, time);
    }

    // 5. Hazards (friendly cartoon cones, hovering robots, puddles)
    for (const hz of hazards) {
      if (hz.x < -120 || hz.x > worldWidth + 160) continue;
      this._drawHazard(ctx, hz, time);
    }

    // 6. Collectibles (AFL Footies, Basketballs, Pizza Slices)
    for (const item of collectibles) {
      if (item.collected || item.x < -60 || item.x > worldWidth + 60) continue;
      this._drawCollectible(ctx, item, time);
    }

    // 7. Hero Power-Ups (Black Symbiote Goo Orb / Red & Blue Spider Emblem / Dog Bone)
    for (const pu of powerUps) {
      if (pu.collected || pu.x < -80 || pu.x > worldWidth + 80) continue;
      this._drawPowerUp(ctx, pu, time);
    }

    // 8. Superhero Tendril Swing / Web-Sling line (drawn behind player hand)
    if (player && player.hasSuit && player.swingTimer > 0) {
      this._drawSwingLine(ctx, player, time);
    }

    // 9. Daisy / Winston the Dog Sidekick (drawn separately unless player is riding them!)
    if (daisy && !(player && player.ridingDaisy)) {
      drawDaisySprite(
        ctx,
        daisy.x,
        daisy.y,
        daisy.runCycle,
        daisy.tailPhase,
        daisy.barkTimer > 0,
        !daisy.grounded,
        daisy.vy,
        daisy.dogType
      );
    }

    // 10. Player Character (Xavier / Venom-Xavier / Isaac / Spider-Isaac)
    if (player) {
      this._drawPlayer(ctx, player, time, partyActive);
    }

    // 11. Particles (symbiote goo, spider webs, confetti, fireworks, rainbow stars)
    for (const p of particles) {
      this._drawParticle(ctx, p);
    }

    // 12. Animated Touch / Tap Ripples
    for (const r of tapRipples) {
      this._drawTapRipple(ctx, r);
    }

    // 13. Floating Comic Action Popups
    for (const pop of popups) {
      this._drawComicPopup(ctx, pop);
    }

    ctx.restore();
  }

  _drawSky(ctx, w, h, time, partyActive, levelTheme = 'sunny') {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    if (partyActive) {
      grad.addColorStop(0, '#070a1c');
      grad.addColorStop(0.38, '#231342');
      grad.addColorStop(0.75, '#591c5c');
      grad.addColorStop(1, '#9d2c5e');
    } else if (levelTheme === 'sunset') {
      // CRIMSON DUSK — rich neon twilight plum & indigo
      grad.addColorStop(0, '#060918');
      grad.addColorStop(0.38, '#1a153a');
      grad.addColorStop(0.74, '#461e47');
      grad.addColorStop(1, '#7a2c48');
    } else if (levelTheme === 'twilight') {
      // STORM SKYLINE — deep electric cobalt & midnight cyan
      grad.addColorStop(0, '#040817');
      grad.addColorStop(0.42, '#0c1c3e');
      grad.addColorStop(0.78, '#183766');
      grad.addColorStop(1, '#265282');
    } else if (levelTheme === 'starlight') {
      // APEX NIGHTFALL — ultra-deep indigo cosmos
      grad.addColorStop(0, '#030612');
      grad.addColorStop(0.44, '#0c1534');
      grad.addColorStop(0.8, '#1a2a5c');
      grad.addColorStop(1, '#2a417e');
    } else {
      // MIDNIGHT METRO — signature neon-arcade midnight-blue to indigo night sky
      grad.addColorStop(0, '#050a1a');
      grad.addColorStop(0.38, '#0f1b3d');
      grad.addColorStop(0.74, '#1d2f63');
      grad.addColorStop(1, '#334882');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle crisp twinkling stars + tiny 4-point arcade star glints across the upper sky
    ctx.save();
    const starCount = levelTheme === 'starlight' ? 52 : 38;
    for (let i = 0; i < starCount; i++) {
      const hx = Math.abs(Math.sin(i * 127.1 + 311.7) * 43758.5453) % 1;
      const hy = Math.abs(Math.sin(i * 269.5 + 183.3) * 43758.5453) % 1;
      const sx = hx * Math.max(640, w);
      const sy = 16 + hy * Math.min(280, h * 0.44);
      const tw = 0.22 + 0.72 * Math.abs(Math.sin(time * (1.5 + (i % 4) * 0.4) + i * 1.7));
      ctx.globalAlpha = tw;
      ctx.fillStyle = i % 5 === 0 ? '#bae6fd' : i % 7 === 0 ? '#fef08a' : '#f1f5f9';

      if (i % 9 === 0) {
        // Delicate 4-point star sparkle
        drawStarShape(ctx, sx, sy, 4, 4.2, 1.1);
        ctx.fill();
      } else {
        const r = i % 4 === 0 ? 1.75 : 1.1;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // Soft atmospheric horizon mist glow behind the skyline
    const horizonGrad = ctx.createLinearGradient(0, h * 0.46, 0, h);
    horizonGrad.addColorStop(0, 'rgba(71, 98, 168, 0)');
    horizonGrad.addColorStop(
      0.6,
      partyActive
        ? 'rgba(236, 72, 153, 0.16)'
        : levelTheme === 'sunset'
        ? 'rgba(217, 70, 118, 0.14)'
        : 'rgba(99, 132, 212, 0.16)'
    );
    horizonGrad.addColorStop(
      1,
      partyActive
        ? 'rgba(245, 158, 11, 0.24)'
        : 'rgba(56, 189, 248, 0.12)'
    );
    ctx.fillStyle = horizonGrad;
    ctx.fillRect(0, h * 0.46, w, h * 0.54);
  }

  _drawFinishGate(ctx, gate, time) {
    const x = gate.x;
    const y = gate.y;
    const archH = 225;
    const halfSpan = 58;

    ctx.save();
    ctx.strokeStyle = '#060912';
    ctx.lineWidth = 3.5;

    // Two sleek metallic-gold beacon towers
    for (const side of [-1, 1]) {
      const px = x + side * halfSpan;
      ctx.fillStyle = '#1e293b';
      roundRect(ctx, px - 8, y - archH, 16, archH, 5);
      ctx.fill();
      ctx.stroke();

      // Gold vertical light strip
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(px - 2.5, y - archH + 14, 5, archH - 22);

      // Sharp crimson/amber pennant
      const wave = Math.sin(time * 10 + side) * 5;
      ctx.fillStyle = side < 0 ? '#e11d48' : '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(px + side * 6, y - archH + 4);
      ctx.lineTo(px + side * 44, y - archH + 13 + wave);
      ctx.lineTo(px + side * 6, y - archH + 26);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Modern Obsidian & Gold Finish Banner across the top
    const bx = x - halfSpan - 14;
    const by = y - archH + 8;
    const bw = (halfSpan + 14) * 2;
    const bh = 46;
    ctx.fillStyle = '#0b1120';
    roundRect(ctx, bx, by, bw, bh, 8);
    ctx.fill();

    // Checkered tactical accent bars top & bottom
    ctx.save();
    ctx.beginPath();
    roundRect(ctx, bx, by, bw, bh, 8);
    ctx.clip();
    const sq = 12;
    for (let col = 0; col < Math.ceil(bw / sq); col++) {
      ctx.fillStyle = col % 2 === 0 ? '#f59e0b' : '#1e293b';
      ctx.fillRect(bx + col * sq, by, sq, 7);
      ctx.fillStyle = col % 2 === 1 ? '#f59e0b' : '#1e293b';
      ctx.fillRect(bx + col * sq, by + bh - 7, sq, 7);
    }
    ctx.restore();

    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.5;
    roundRect(ctx, bx, by, bw, bh, 8);
    ctx.stroke();

    // Bold modern italic FINISH callout
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'italic 900 24px "Barlow Condensed", Impact, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`LVL ${gate.level} FINISH`, x, by + bh * 0.52);

    ctx.restore();
  }

  _getMoonCanvas() {
    if (this._moonCanvas) return this._moonCanvas;
    if (typeof document === 'undefined') return null;
    const size = 112;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const mctx = c.getContext('2d');
    const cx = size * 0.5;
    const cy = size * 0.5;
    const r = 36;

    mctx.save();
    mctx.translate(cx, cy);
    mctx.rotate(-0.38);

    // Full glowing lunar disc
    const moonGrad = mctx.createLinearGradient(-r, -r, r, r);
    moonGrad.addColorStop(0, '#ffffff');
    moonGrad.addColorStop(0.58, '#e0f2fe');
    moonGrad.addColorStop(1, '#bfdbfe');
    mctx.fillStyle = moonGrad;
    mctx.beginPath();
    mctx.arc(0, 0, r, 0, Math.PI * 2);
    mctx.fill();

    // Carve mathematically smooth crescent silhouette with destination-out on offscreen buffer
    mctx.globalCompositeOperation = 'destination-out';
    mctx.beginPath();
    mctx.arc(r * 0.44, -r * 0.16, r * 0.86, 0, Math.PI * 2);
    mctx.fill();
    mctx.restore();

    this._moonCanvas = c;
    return c;
  }

  _drawSunAndClouds(ctx, w, h, time, scrollDistance) {
    const isPortrait = h > w * 1.1;
    // Glowing Crescent Moon in upper right (clears 2-row HUD cleanly in portrait!)
    const moonX = w - Math.min(118, Math.max(76, w * 0.16));
    const moonY = isPortrait ? 196 : 112;

    ctx.save();
    // Soft luminous atmospheric moon halo (layered radial glow, zero shadowBlur)
    const aura = ctx.createRadialGradient(moonX - 4, moonY + 2, 12, moonX, moonY, 132);
    aura.addColorStop(0, 'rgba(224, 242, 254, 0.44)');
    aura.addColorStop(0.32, 'rgba(147, 197, 253, 0.22)');
    aura.addColorStop(0.68, 'rgba(99, 132, 212, 0.07)');
    aura.addColorStop(1, 'rgba(99, 132, 212, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 132, 0, Math.PI * 2);
    ctx.fill();

    // Draw cached mathematically seamless crescent moon
    const moonCanvas = this._getMoonCanvas();
    if (moonCanvas) {
      ctx.drawImage(moonCanvas, moonX - moonCanvas.width * 0.5, moonY - moonCanvas.height * 0.5);
    }
    ctx.restore();

    // Soft layered nocturnal clouds with cool moonlight rim highlights
    const span = w + 340;
    const cloudOffsetY = isPortrait ? 84 : 0;
    for (const c of this.clouds) {
      const cx = ((c.x - scrollDistance * 0.045 - time * c.speed) % span + span) % span - 150;
      const cy = c.y + cloudOffsetY;
      const s = c.scale;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(s, s);
      ctx.globalAlpha = c.alpha;

      // Soft lower indigo shadow puff
      ctx.fillStyle = '#152247';
      ctx.beginPath();
      ctx.arc(-34, 12, 20, 0, Math.PI * 2);
      ctx.arc(-6, 4, 27, 0, Math.PI * 2);
      ctx.arc(26, 8, 24, 0, Math.PI * 2);
      ctx.arc(52, 16, 17, 0, Math.PI * 2);
      ctx.arc(-54, 18, 15, 0, Math.PI * 2);
      ctx.fill();

      // Mid translucent cloud body
      const cloudGrad = ctx.createLinearGradient(0, -24, 0, 26);
      cloudGrad.addColorStop(0, 'rgba(148, 184, 240, 0.36)');
      cloudGrad.addColorStop(0.55, 'rgba(51, 76, 134, 0.42)');
      cloudGrad.addColorStop(1, 'rgba(18, 28, 60, 0.12)');
      ctx.fillStyle = cloudGrad;
      ctx.beginPath();
      ctx.arc(-26, 6, 20, 0, Math.PI * 2);
      ctx.arc(2, -4, 28, 0, Math.PI * 2);
      ctx.arc(32, 5, 22, 0, Math.PI * 2);
      ctx.arc(50, 14, 14, 0, Math.PI * 2);
      ctx.arc(-46, 14, 14, 0, Math.PI * 2);
      ctx.fill();

      // Delicate silvery moonlight rim along top crests
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.32)';
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(2, -4, 26, Math.PI * 1.15, Math.PI * 1.82);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(32, 5, 20, Math.PI * 1.18, Math.PI * 1.78);
      ctx.stroke();

      ctx.restore();
    }
  }

  _drawBirthdayBlimp(ctx, w, h, time, isXavierBirthday = false) {
    const isPortrait = h > w * 1.1;
    const span = w + (isXavierBirthday ? 580 : 360);
    const bx = ((this.blimpX - time * 24) % span + span) % span - 180;
    const by = (isPortrait ? 216 : 148) + Math.sin(time * 1.6) * 8;

    ctx.save();
    ctx.translate(bx, by);

    // Smooth Volumetric Spotlight Cone using additive blending ('lighter') for cinematic depth!
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const sway = Math.sin(time * 0.85) * 18;
    const beamH = Math.min(390, Math.max(250, h * 0.56));
    const beamTiltX = -86 + sway;

    // Outer wide volumetric beam
    const outerCone = ctx.createLinearGradient(0, 22, beamTiltX, 22 + beamH);
    if (isXavierBirthday) {
      outerCone.addColorStop(0, 'rgba(254, 240, 138, 0.34)');
      outerCone.addColorStop(0.28, 'rgba(186, 230, 253, 0.22)');
      outerCone.addColorStop(0.7, 'rgba(125, 211, 252, 0.08)');
      outerCone.addColorStop(1, 'rgba(125, 211, 252, 0)');
    } else {
      outerCone.addColorStop(0, 'rgba(224, 242, 254, 0.36)');
      outerCone.addColorStop(0.3, 'rgba(147, 197, 253, 0.20)');
      outerCone.addColorStop(0.72, 'rgba(96, 165, 250, 0.07)');
      outerCone.addColorStop(1, 'rgba(96, 165, 250, 0)');
    }
    ctx.fillStyle = outerCone;
    ctx.beginPath();
    ctx.moveTo(-10, 22);
    ctx.lineTo(beamTiltX - 88, 22 + beamH);
    ctx.lineTo(beamTiltX + 76, 22 + beamH);
    ctx.lineTo(10, 22);
    ctx.closePath();
    ctx.fill();

    // Inner bright focused spotlight core
    const innerCone = ctx.createLinearGradient(0, 22, beamTiltX * 0.92, 22 + beamH * 0.82);
    innerCone.addColorStop(0, 'rgba(255, 255, 255, 0.38)');
    innerCone.addColorStop(0.35, 'rgba(224, 242, 254, 0.16)');
    innerCone.addColorStop(1, 'rgba(224, 242, 254, 0)');
    ctx.fillStyle = innerCone;
    ctx.beginPath();
    ctx.moveTo(-5, 22);
    ctx.lineTo(beamTiltX * 0.92 - 42, 22 + beamH * 0.82);
    ctx.lineTo(beamTiltX * 0.92 + 34, 22 + beamH * 0.82);
    ctx.lineTo(5, 22);
    ctx.closePath();
    ctx.fill();

    // Emitter lens hotspot right under gondola
    const lensGlow = ctx.createRadialGradient(0, 24, 1, 0, 24, 22);
    lensGlow.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
    lensGlow.addColorStop(0.45, 'rgba(125, 211, 252, 0.28)');
    lensGlow.addColorStop(1, 'rgba(125, 211, 252, 0)');
    ctx.fillStyle = lensGlow;
    ctx.beginPath();
    ctx.arc(0, 24, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Xavier-Exclusive Trailing Illuminated Superhero Birthday Sky Banner!
    if (isXavierBirthday) {
      const wave = Math.sin(time * 3.8) * 3.5;
      const bannerX = 82;
      const bannerW = 196;
      const bannerH = 30;
      const bannerY = -bannerH * 0.5 + wave * 0.5;

      // Twin glowing gold tow cables from dirigible tail
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.78)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(58, -5);
      ctx.lineTo(bannerX, bannerY + 4);
      ctx.moveTo(58, 5);
      ctx.lineTo(bannerX, bannerY + bannerH - 4);
      ctx.stroke();

      // Dark neon obsidian & gold sky banner with swallowtail notch
      ctx.save();
      ctx.fillStyle = 'rgba(9, 13, 28, 0.92)';
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(bannerX, bannerY);
      ctx.lineTo(bannerX + bannerW, bannerY + wave);
      ctx.lineTo(bannerX + bannerW - 12, bannerY + bannerH * 0.5 + wave);
      ctx.lineTo(bannerX + bannerW, bannerY + bannerH + wave);
      ctx.lineTo(bannerX, bannerY + bannerH);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Crimson-magenta top neon accent stripe
      ctx.fillStyle = '#f43f5e';
      ctx.fillRect(bannerX + 2, bannerY + 2, bannerW - 18, 3.5);

      // Bold gold birthday text
      ctx.fillStyle = '#fde68a';
      ctx.font = 'italic 900 17px "Barlow Condensed", Impact, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('★ HAPPY 4TH XAVIER! ★', bannerX + bannerW * 0.47, bannerY + bannerH * 0.56 + wave * 0.45);
      ctx.restore();
    }

    // Sleek crimson tail fins with bright edge highlight
    ctx.fillStyle = '#e11d48';
    ctx.strokeStyle = '#060912';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(42, -7);
    ctx.lineTo(66, -22);
    ctx.lineTo(61, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(42, 7);
    ctx.lineTo(66, 20);
    ctx.lineTo(61, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Armored gondola with subtle glowing status strip
    ctx.fillStyle = '#1e293b';
    roundRect(ctx, -16, 17, 32, 10, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(-10, 20, 20, 2.5);

    // Main stealth metallic dirigible hull with moonlight cyan top specular
    const hullGrad = ctx.createLinearGradient(0, -22, 0, 22);
    hullGrad.addColorStop(0, '#475569');
    hullGrad.addColorStop(0.28, '#26344d');
    hullGrad.addColorStop(0.68, '#131c31');
    hullGrad.addColorStop(1, '#080c18');
    ctx.fillStyle = hullGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, 56, 21, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Subtle cool cyan top rim highlight along hull crest
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.48)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, -1, 51, 17, 0, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();

    // Glowing crimson-pink neon hull stripe
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.ellipse(0, 0, 53, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(254, 205, 211, 0.55)';
    ctx.beginPath();
    ctx.ellipse(0, -1, 46, 1.8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Illuminated Golden "4!" Beacon Emblem
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(-6, 0, 12.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.fillStyle = '#090d16';
    ctx.font = 'italic 900 16px "Barlow Condensed", Impact, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('4!', -6, 1);

    ctx.restore();
  }

  _drawNeonBillboard(ctx, x, y, w, h, pal, time, seed, vertical = true) {
    const pulse = 0.84 + 0.16 * Math.sin(time * 3.2 + seed);
    ctx.save();

    // Soft additive outer neon halo (layered rects, zero ctx.shadowBlur cost!)
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.45 * pulse;
    ctx.fillStyle = pal.glow;
    roundRect(ctx, x - 9, y - 9, w + 18, h + 18, 9);
    ctx.fill();
    ctx.globalAlpha = 0.65 * pulse;
    roundRect(ctx, x - 4, y - 4, w + 8, h + 8, 6);
    ctx.fill();
    ctx.restore();

    // Dark glass billboard frame
    const bgGrad = ctx.createLinearGradient(x, y, x + w, y + h);
    bgGrad.addColorStop(0, '#090e20');
    bgGrad.addColorStop(0.5, pal.glow);
    bgGrad.addColorStop(1, '#090e20');
    ctx.fillStyle = bgGrad;
    roundRect(ctx, x, y, w, h, 3);
    ctx.fill();

    // Crisp glowing neon tube frame
    ctx.strokeStyle = pal.core;
    ctx.lineWidth = 2.4;
    roundRect(ctx, x, y, w, h, 3);
    ctx.stroke();

    // Inner bright neon core highlight + arcade geometric emblem inside billboard
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 1.1;
    ctx.globalAlpha = 0.85 * pulse;
    if (vertical && h > 44) {
      // Stylized geometric neon wave / ring graphic
      ctx.beginPath();
      ctx.arc(x + w * 0.5, y + h * 0.34, Math.min(w * 0.32, 12), 0, Math.PI * 2);
      ctx.stroke();
      for (let ly = y + h * 0.58; ly < y + h - 8; ly += 8) {
        ctx.beginPath();
        ctx.moveTo(x + 5, ly);
        ctx.lineTo(x + w - 5, ly);
        ctx.stroke();
      }
    } else {
      // Diagonal glowing arcade bars
      ctx.beginPath();
      ctx.moveTo(x + 4, y + h * 0.5);
      ctx.lineTo(x + w - 4, y + h * 0.5);
      ctx.stroke();
    }

    ctx.restore();
  }

  _drawParallaxSkyline(ctx, w, h, scrollDistance, time = 0, partyActive = false) {
    // =========================================================================
    // LAYER 1: Distant Hazy Metropolis Silhouettes (Tall Art-Deco Spires)
    // =========================================================================
    const farSpan = this.farBuildings.length * 126;
    const farOffset = (scrollDistance * 0.1) % farSpan;
    for (let repeat = 0; repeat < 2; repeat++) {
      for (let idx = 0; idx < this.farBuildings.length; idx++) {
        const b = this.farBuildings[idx];
        const bx = b.x - farOffset + repeat * farSpan;
        if (bx + b.w < -30 || bx > w + 30) continue;
        const by = h - b.h - 24;
        ctx.fillStyle = b.color;
        ctx.fillRect(bx, by, b.w, b.h + 44);

        // Stepped art-deco crown silhouette
        if (b.stepped) {
          const sw = b.w * 0.66;
          const sx = bx + (b.w - sw) * 0.5;
          ctx.fillRect(sx, by - 26, sw, 28);
          const sw2 = b.w * 0.38;
          ctx.fillRect(bx + (b.w - sw2) * 0.5, by - 46, sw2, 22);
        }

        // Tall needle spire + subtle blinking red aviation beacon
        if (b.hasSpire) {
          const topY = b.stepped ? by - 46 : by;
          const cx = bx + b.w * 0.5;
          ctx.fillStyle = b.color;
          ctx.beginPath();
          ctx.moveTo(cx - 4, topY);
          ctx.lineTo(cx, topY - b.spireH);
          ctx.lineTo(cx + 4, topY);
          ctx.closePath();
          ctx.fill();

          const blink = 0.45 + 0.55 * Math.abs(Math.sin(time * 2.4 + idx * 1.3));
          ctx.fillStyle = `rgba(244, 63, 94, ${blink.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(cx, topY - b.spireH, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Atmospheric Mist Layer 1 (softly separates distant skyscrapers from midground)
    const mist1 = ctx.createLinearGradient(0, h * 0.42, 0, h * 0.92);
    mist1.addColorStop(0, 'rgba(42, 62, 118, 0)');
    mist1.addColorStop(0.55, partyActive ? 'rgba(131, 44, 118, 0.22)' : 'rgba(54, 78, 146, 0.24)');
    mist1.addColorStop(1, 'rgba(30, 46, 94, 0.14)');
    ctx.fillStyle = mist1;
    ctx.fillRect(0, h * 0.42, w, h * 0.52);

    // =========================================================================
    // OCCASIONAL BACKGROUND KAIJU / MECHA-GODZILLA (Purely Atmospheric, Zero Gameplay Interaction!)
    // =========================================================================
    this._drawBackgroundKaiju(ctx, w, h, scrollDistance, time);

    // =========================================================================
    // LAYER 2: Midground City Towers (Windows, Rooftop Neon & Aviation Beacons)
    // =========================================================================
    const midSpan = this.midBuildings.length * 168;
    const midOffset = (scrollDistance * 0.22) % midSpan;
    for (let repeat = 0; repeat < 2; repeat++) {
      for (let idx = 0; idx < this.midBuildings.length; idx++) {
        const b = this.midBuildings[idx];
        const bx = b.x - midOffset + repeat * midSpan;
        if (bx + b.w < -30 || bx > w + 30) continue;
        const by = h - b.h - 10;
        ctx.fillStyle = b.color;
        ctx.fillRect(bx, by, b.w, b.h + 36);

        // Cool moonlight top roof rim
        ctx.fillStyle = 'rgba(147, 197, 253, 0.18)';
        ctx.fillRect(bx, by, b.w, 2);

        // Optional antenna + beacon
        if (b.hasAntenna) {
          const ax = bx + b.w * 0.72;
          ctx.fillStyle = '#1e294e';
          ctx.fillRect(ax - 1.2, by - 32, 2.4, 32);
          const blink = 0.4 + 0.6 * Math.abs(Math.sin(time * 3.1 + idx));
          ctx.fillStyle = `rgba(251, 113, 133, ${blink.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(ax, by - 32, 2.4, 0, Math.PI * 2);
          ctx.fill();
        }

        // Subtle varied midground tower windows (warm gold & cool cyan)
        let row = 0;
        for (let wy = by + 18; wy < h - 36; wy += 24) {
          let col = 0;
          for (let wx = bx + 14; wx < bx + b.w - 18; wx += 20) {
            const hash = (idx * 7 + row * 13 + col * 5) % 13;
            if (hash < 4) {
              ctx.fillStyle =
                hash === 0
                  ? 'rgba(253, 224, 71, 0.34)'
                  : hash === 1
                  ? 'rgba(125, 211, 252, 0.24)'
                  : 'rgba(191, 219, 254, 0.16)';
              ctx.fillRect(wx, wy, 9, 11);
            }
            col++;
          }
          row++;
        }

        // Small glowing neon rooftop sign on select midground towers
        if (b.roofSign) {
          this._drawNeonBillboard(ctx, bx + 12, by - 22, 34, 16, b.roofSign, time, idx * 1.7, false);
        }
      }
    }

    // Atmospheric Mist Layer 2 (creates crisp depth separation before near silhouettes)
    const mist2 = ctx.createLinearGradient(0, h * 0.56, 0, h);
    mist2.addColorStop(0, 'rgba(46, 68, 128, 0)');
    mist2.addColorStop(0.55, partyActive ? 'rgba(157, 44, 116, 0.18)' : 'rgba(62, 88, 158, 0.22)');
    mist2.addColorStop(1, 'rgba(18, 28, 62, 0.26)');
    ctx.fillStyle = mist2;
    ctx.fillRect(0, h * 0.56, w, h * 0.44);

    // =========================================================================
    // LAYER 3: Darker Foreground Silhouette Towers + Glowing Neon Billboards!
    // =========================================================================
    const nearSpan = this.nearBuildings.length * 245;
    const nearOffset = (scrollDistance * 0.38) % nearSpan;
    for (let repeat = 0; repeat < 2; repeat++) {
      for (let idx = 0; idx < this.nearBuildings.length; idx++) {
        const b = this.nearBuildings[idx];
        const bx = b.x - nearOffset + repeat * nearSpan;
        if (bx + b.w < -40 || bx > w + 40) continue;
        const by = h - b.h;

        ctx.fillStyle = b.color;
        if (b.slantRoof) {
          ctx.beginPath();
          ctx.moveTo(bx, by + 18);
          ctx.lineTo(bx + b.w, by);
          ctx.lineTo(bx + b.w, h + 20);
          ctx.lineTo(bx, h + 20);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillRect(bx, by, b.w, b.h + 20);
        }

        // Subtle dark side shadow plane & crisp cyan rim along building corner
        ctx.fillStyle = 'rgba(4, 7, 16, 0.48)';
        ctx.fillRect(bx + b.w - 18, by + (b.slantRoof ? 0 : 0), 18, b.h + 20);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
        ctx.fillRect(bx, by + (b.slantRoof ? 18 : 0), 2, b.h);

        // Glowing cyan / magenta / amber neon vertical billboard mounted to tower facade
        if (b.billboard) {
          const bbw = Math.min(34, b.w * 0.28);
          const bbh = Math.min(82, b.h * 0.44);
          this._drawNeonBillboard(ctx, bx + b.w - bbw - 12, by + 22, bbw, bbh, b.billboard, time, idx * 2.1, true);
        }

        // Compact side neon sign hanging off tower edge
        if (b.sideSign) {
          this._drawNeonBillboard(ctx, bx - 10, by + 48, 20, 44, b.sideSign, time, idx * 3.3, true);
        }
      }
    }

    // Subtle floating ambient neon dust & sparkles drifting softly across the skyline
    ctx.save();
    for (const sp of this.ambientSparks) {
      const sx = ((sp.xFrac * (w + 120) - scrollDistance * 0.18 - time * sp.speed) % (w + 120) + (w + 120)) % (w + 120) - 60;
      const sy = sp.yFrac * h + Math.sin(time * 1.8 + sp.seed) * 14;
      const alpha = 0.22 + 0.42 * Math.abs(Math.sin(time * 2.4 + sp.seed));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = sp.color;
      ctx.beginPath();
      ctx.arc(sx, sy, sp.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  /**
   * Purely background atmospheric Kaiju & Mecha-Godzilla silhouettes that occasionally
   * rise up behind the midground skyline, look around / charge / roar, and sink back down.
   * Zero gameplay collision or interaction.
   */
  _drawBackgroundKaiju(ctx, w, h, scrollDistance, time) {
    const cycleDur = 14.0;
    const cycleIdx = Math.floor(time / cycleDur);
    const localT = time - cycleIdx * cycleDur;

    // Gentle calm pause between appearances (first Mecha-Godzilla peeks early at t=1.6s!)
    const riseStart = cycleIdx === 0 ? 1.4 : 2.2;
    const riseEnd = riseStart + 1.8;
    const holdEnd = riseEnd + 5.8;
    const sinkEnd = holdEnd + 1.8;

    if (localT < riseStart || localT > sinkEnd) return;

    let emerge = 1;
    if (localT < riseEnd) {
      const u = (localT - riseStart) / (riseEnd - riseStart);
      emerge = 1 - Math.pow(1 - u, 3); // smooth cubic ease-out rise
    } else if (localT > holdEnd) {
      const u = (localT - holdEnd) / (sinkEnd - holdEnd);
      emerge = 1 - u * u * u; // smooth cubic ease-in descent
    }

    // Roar / energy-charge wave peaking while fully emerged
    let roarPhase = 0;
    if (localT > riseEnd + 0.6 && localT < holdEnd - 0.6) {
      const u = (localT - (riseEnd + 0.6)) / (holdEnd - riseEnd - 1.2);
      roarPhase = Math.sin(u * Math.PI);
    }

    const roster = ['mechagodzilla', 'kong', 'hydra', 'mechagodzilla', 'kraken'];
    const kind = roster[cycleIdx % roster.length];

    // Varied skyline anchor X (clamped cleanly inside viewport for both portrait & landscape)
    const xFracs = [0.64, 0.34, 0.56, 0.28, 0.68];
    const baseFrac = xFracs[cycleIdx % xFracs.length];
    const drift = (localT - riseStart) * -4.5;
    const kx = Math.max(92, Math.min(w - 92, w * baseFrac + drift));

    // Anchor cleanly behind Layer 2 midground towers so shoulders/neck hide behind buildings
    const isPortrait = h > w * 1.1;
    const scale = isPortrait ? 0.96 : 1.06;
    const peakBaseY = isPortrait ? h - 370 : h - 228;
    const hideDropY = (isPortrait ? 310 : 265) * scale;
    const breathBob = Math.sin(time * 2.1 + cycleIdx) * 4.5 * emerge;
    const ky = peakBaseY + (1 - emerge) * hideDropY + breathBob;

    // Facing direction: look toward center of skyline
    const flipX = baseFrac < 0.45 ? -1 : 1;

    ctx.save();
    ctx.translate(kx, ky);
    ctx.scale(scale * flipX, scale);

    // Subtle atmospheric silhouette backlight glow (fast additive radial gradient, zero shadowBlur)
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.55 * emerge;
    const halo = ctx.createRadialGradient(0, -125, 16, 0, -125, 175);
    if (kind === 'mechagodzilla') {
      halo.addColorStop(0, 'rgba(34, 211, 238, 0.26)');
      halo.addColorStop(0.45, 'rgba(236, 72, 153, 0.14)');
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    } else if (kind === 'kong') {
      halo.addColorStop(0, 'rgba(251, 191, 36, 0.22)');
      halo.addColorStop(0.5, 'rgba(249, 115, 22, 0.10)');
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    } else if (kind === 'hydra') {
      halo.addColorStop(0, 'rgba(250, 204, 21, 0.28)');
      halo.addColorStop(0.5, 'rgba(56, 189, 248, 0.12)');
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    } else {
      halo.addColorStop(0, 'rgba(168, 85, 247, 0.26)');
      halo.addColorStop(0.5, 'rgba(34, 211, 238, 0.14)');
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    }
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, -125, 175, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (kind === 'mechagodzilla') {
      this._drawMechaGodzilla(ctx, time, roarPhase);
    } else if (kind === 'kong') {
      this._drawCyberKong(ctx, time, roarPhase);
    } else if (kind === 'hydra') {
      this._drawNeonHydra(ctx, time, roarPhase);
    } else {
      this._drawColossalKraken(ctx, time, roarPhase);
    }

    ctx.restore();
  }

  _drawMechaGodzilla(ctx, time, roarPhase) {
    const headTilt = Math.sin(time * 1.35) * 0.045 - roarPhase * 0.08;
    const jawOpen = roarPhase * 15;
    const chargePulse = 0.55 + 0.45 * Math.sin(time * 11);

    // 1. Serrated Neon-Cyan Glowing Dorsal Fin Spikes rising behind neck
    const spines = [
      { x: 34, y: -152, w: 38, h: 28, rot: -0.22 },
      { x: 46, y: -116, w: 46, h: 32, rot: -0.08 },
      { x: 54, y: -76, w: 50, h: 34, rot: 0.06 },
    ];
    for (let i = 0; i < spines.length; i++) {
      const sp = spines[i];
      ctx.save();
      ctx.translate(sp.x, sp.y);
      ctx.rotate(sp.rot);

      // Additive cyan fin energy glow
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = `rgba(34, 211, 238, ${(0.28 + roarPhase * 0.36 * chargePulse).toFixed(2)})`;
      ctx.beginPath();
      ctx.moveTo(-6, -sp.h * 0.6);
      ctx.lineTo(sp.w + 10, -4);
      ctx.lineTo(-6, sp.h * 0.6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Armored jagged dorsal plate
      ctx.fillStyle = '#182548';
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.72)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -sp.h * 0.48);
      ctx.lineTo(sp.w, -6);
      ctx.lineTo(sp.w * 0.68, 4);
      ctx.lineTo(sp.w * 0.82, 12);
      ctx.lineTo(0, sp.h * 0.45);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Bright inner cyan plasma vein
      ctx.fillStyle = `rgba(165, 243, 252, ${(0.45 + roarPhase * 0.5 * chargePulse).toFixed(2)})`;
      ctx.beginPath();
      ctx.moveTo(4, -4);
      ctx.lineTo(sp.w * 0.82, -4);
      ctx.lineTo(4, 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 2. Massive Armored Cyber Shoulders, Torso & Shoulder Missile Pods
    const bodyGrad = ctx.createLinearGradient(-72, -135, 76, 40);
    bodyGrad.addColorStop(0, '#23325c');
    bodyGrad.addColorStop(0.5, '#162040');
    bodyGrad.addColorStop(1, '#0d142c');
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = 'rgba(125, 211, 252, 0.25)';
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.moveTo(-68, 120);
    ctx.lineTo(-76, -34);
    ctx.lineTo(-56, -78);
    ctx.lineTo(-22, -118);
    ctx.lineTo(36, -118);
    ctx.lineTo(68, -74);
    ctx.lineTo(84, -24);
    ctx.lineTo(78, 120);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Shoulder armor pauldrons + subtle red warning lights
    ctx.fillStyle = '#1e2c52';
    ctx.beginPath();
    ctx.moveTo(-78, -42);
    ctx.lineTo(-52, -92);
    ctx.lineTo(-24, -76);
    ctx.lineTo(-42, -32);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(78, -36);
    ctx.lineTo(62, -88);
    ctx.lineTo(28, -74);
    ctx.lineTo(44, -26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing chest reactor core & metallic rib vents
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const coreGlow = ctx.createRadialGradient(-2, -32, 3, -2, -32, 30);
    coreGlow.addColorStop(0, `rgba(244, 63, 94, ${(0.52 + roarPhase * 0.35).toFixed(2)})`);
    coreGlow.addColorStop(0.55, 'rgba(34, 211, 238, 0.22)');
    coreGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = coreGlow;
    ctx.beginPath();
    ctx.arc(-2, -32, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.moveTo(-14, -40);
    ctx.lineTo(10, -40);
    ctx.lineTo(4, -24);
    ctx.lineTo(-8, -24);
    ctx.closePath();
    ctx.fill();

    // 3. Articulated Angular Mecha-Godzilla Head & Hinged Jaw
    ctx.save();
    ctx.translate(4, -142);
    ctx.rotate(headTilt);

    // Charging cyan-magenta atomic plasma glow inside mouth when jaw opens!
    if (roarPhase > 0.08) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const mouthGlow = ctx.createRadialGradient(-34, 14 + jawOpen * 0.35, 3, -34, 14 + jawOpen * 0.35, 42 * roarPhase + 10);
      mouthGlow.addColorStop(0, `rgba(255, 255, 255, ${(0.85 * roarPhase).toFixed(2)})`);
      mouthGlow.addColorStop(0.35, `rgba(34, 211, 238, ${(0.65 * roarPhase).toFixed(2)})`);
      mouthGlow.addColorStop(0.7, `rgba(236, 72, 153, ${(0.38 * roarPhase).toFixed(2)})`);
      mouthGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = mouthGlow;
      ctx.beginPath();
      ctx.arc(-34, 14 + jawOpen * 0.35, 42 * roarPhase + 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Lower armored metallic jaw (rotates open during roar!)
    ctx.save();
    ctx.translate(6, 12);
    ctx.rotate(-jawOpen * 0.028);
    ctx.fillStyle = '#182447';
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-64, 4);
    ctx.lineTo(-56, 17);
    ctx.lineTo(8, 22);
    ctx.lineTo(16, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Gleaming triangular lower steel fangs
    ctx.fillStyle = '#e2e8f0';
    for (let tx = -54; tx <= -16; tx += 12) {
      ctx.beginPath();
      ctx.moveTo(tx, 4);
      ctx.lineTo(tx + 4, -5);
      ctx.lineTo(tx + 8, 4);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Upper armored mecha skull + angled snout + crest fin
    const skullGrad = ctx.createLinearGradient(-70, -48, 34, 20);
    skullGrad.addColorStop(0, '#33487a');
    skullGrad.addColorStop(0.45, '#1e2c54');
    skullGrad.addColorStop(1, '#111a36');
    ctx.fillStyle = skullGrad;
    ctx.strokeStyle = 'rgba(147, 197, 253, 0.42)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-72, 8);
    ctx.lineTo(-68, -14);
    ctx.lineTo(-36, -24);
    ctx.lineTo(-14, -44); // heavy mecha brow ridge
    ctx.lineTo(26, -42);
    ctx.lineTo(38, -22);
    ctx.lineTo(34, 14);
    ctx.lineTo(-72, 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Upper steel fangs
    ctx.fillStyle = '#f1f5f9';
    for (let tx = -62; tx <= -20; tx += 12) {
      ctx.beginPath();
      ctx.moveTo(tx, 11);
      ctx.lineTo(tx + 4, 20);
      ctx.lineTo(tx + 8, 11);
      ctx.closePath();
      ctx.fill();
    }

    // Angular ear/sensor fin on back of head
    ctx.fillStyle = '#253663';
    ctx.beginPath();
    ctx.moveTo(14, -36);
    ctx.lineTo(42, -52);
    ctx.lineTo(32, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Armor panel seam lines + glowing cyan cheek vent
    ctx.strokeStyle = 'rgba(103, 232, 249, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-46, -12);
    ctx.lineTo(-12, -12);
    ctx.lineTo(8, 2);
    ctx.stroke();

    // Iconic Glowing Crimson-Magenta Cyber Visor Eye + Laser Glint Flare!
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const eyeGlow = ctx.createRadialGradient(-22, -20, 2, -22, -20, 26);
    eyeGlow.addColorStop(0, 'rgba(255, 228, 230, 0.95)');
    eyeGlow.addColorStop(0.35, 'rgba(244, 63, 94, 0.78)');
    eyeGlow.addColorStop(1, 'rgba(244, 63, 94, 0)');
    ctx.fillStyle = eyeGlow;
    ctx.beginPath();
    ctx.arc(-22, -20, 26, 0, Math.PI * 2);
    ctx.fill();

    // Crisp horizontal neon visor glint streak
    const streak = ctx.createLinearGradient(-56, -20, 10, -20);
    streak.addColorStop(0, 'rgba(244, 63, 94, 0)');
    streak.addColorStop(0.5, 'rgba(255, 241, 242, 0.85)');
    streak.addColorStop(1, 'rgba(244, 63, 94, 0)');
    ctx.strokeStyle = streak;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-54, -20);
    ctx.lineTo(8, -20);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#ffe4e6';
    ctx.beginPath();
    ctx.moveTo(-34, -22);
    ctx.lineTo(-12, -26);
    ctx.lineTo(-14, -15);
    ctx.lineTo(-32, -16);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  _drawCyberKong(ctx, time, roarPhase) {
    const sway = Math.sin(time * 1.4) * 0.04;
    const pound = Math.sin(time * 6.5) * 6 * roarPhase;

    ctx.save();
    ctx.rotate(sway);

    // Massive hulking gorilla silhouette (furred broad shoulders + muscular trapezius)
    const furGrad = ctx.createLinearGradient(0, -198, 0, 110);
    furGrad.addColorStop(0, '#27365e');
    furGrad.addColorStop(0.42, '#162040');
    furGrad.addColorStop(1, '#0b1024');
    ctx.fillStyle = furGrad;
    ctx.strokeStyle = 'rgba(147, 197, 253, 0.28)';
    ctx.lineWidth = 1.6;

    // Rugged furred shoulders + towering trapezius
    ctx.beginPath();
    ctx.moveTo(-108, 120);
    ctx.lineTo(-114, -18);
    ctx.lineTo(-98, -68);
    ctx.lineTo(-76, -86);
    ctx.lineTo(-64, -108);
    ctx.lineTo(-36, -124);
    ctx.lineTo(36, -124);
    ctx.lineTo(64, -108);
    ctx.lineTo(76, -86);
    ctx.lineTo(98, -68);
    ctx.lineTo(114, -18);
    ctx.lineTo(108, 120);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Sculpted pectoral armor/chest contour lines
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-58, -56);
    ctx.quadraticCurveTo(-24, -34, 0, -48);
    ctx.quadraticCurveTo(24, -34, 58, -56);
    ctx.stroke();

    // Giant clenched gorilla fists gripping neighboring skyline ledges!
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(side * 96, -30 + (side === -1 ? pound : -pound));
      ctx.fillStyle = '#1b274b';
      ctx.strokeStyle = 'rgba(147, 197, 253, 0.3)';
      ctx.lineWidth = 1.5;
      roundRect(ctx, -24, -22, 48, 40, 11);
      ctx.fill();
      ctx.stroke();
      // Knuckle ridges
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.32)';
      ctx.lineWidth = 1.4;
      for (let kx = -11; kx <= 11; kx += 11) {
        ctx.beginPath();
        ctx.moveTo(kx, -18);
        ctx.lineTo(kx, 4);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Sculpted Gorilla Ears on sides of head
    ctx.fillStyle = '#192445';
    ctx.strokeStyle = 'rgba(147, 197, 253, 0.28)';
    ctx.lineWidth = 1.5;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(side * 46, -150, 9, 13, side * 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Fierce Angular King Kong Skull (sagittal crest, flared cheekbones, heavy jaw!)
    ctx.fillStyle = furGrad;
    ctx.beginPath();
    ctx.moveTo(-44, -124);
    ctx.lineTo(-48, -146);
    ctx.lineTo(-42, -168);
    ctx.lineTo(-26, -186);
    ctx.lineTo(-10, -196); // iconic gorilla crown crest
    ctx.lineTo(0, -202);
    ctx.lineTo(10, -196);
    ctx.lineTo(26, -186);
    ctx.lineTo(42, -168);
    ctx.lineTo(48, -146);
    ctx.lineTo(44, -124);
    ctx.lineTo(34, -92);
    ctx.lineTo(16, -80);
    ctx.lineTo(-16, -80);
    ctx.lineTo(-34, -92);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Sculpted inner gorilla face mask (brow, snout bridge, flared nostrils)
    ctx.fillStyle = '#111933';
    ctx.beginPath();
    ctx.moveTo(-36, -154);
    ctx.quadraticCurveTo(0, -166, 36, -154);
    ctx.lineTo(32, -110);
    ctx.quadraticCurveTo(0, -88, -32, -110);
    ctx.closePath();
    ctx.fill();

    // Heavy furrowed brow ridge overhanging eyes
    ctx.fillStyle = '#253560';
    ctx.beginPath();
    ctx.moveTo(-39, -158);
    ctx.lineTo(-8, -152);
    ctx.lineTo(0, -147);
    ctx.lineTo(8, -152);
    ctx.lineTo(39, -158);
    ctx.lineTo(36, -167);
    ctx.quadraticCurveTo(0, -163, -36, -167);
    ctx.closePath();
    ctx.fill();

    // Fierce Glowing Golden-Amber Eyes!
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const ex of [-16, 16]) {
      const eg = ctx.createRadialGradient(ex, -146, 1, ex, -146, 17);
      eg.addColorStop(0, 'rgba(254, 249, 195, 0.96)');
      eg.addColorStop(0.4, 'rgba(251, 191, 36, 0.76)');
      eg.addColorStop(1, 'rgba(249, 115, 22, 0)');
      ctx.fillStyle = eg;
      ctx.beginPath();
      ctx.arc(ex, -146, 17, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.moveTo(-25, -150);
    ctx.lineTo(-8, -146);
    ctx.lineTo(-12, -141);
    ctx.lineTo(-24, -143);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(25, -150);
    ctx.lineTo(8, -146);
    ctx.lineTo(12, -141);
    ctx.lineTo(24, -143);
    ctx.closePath();
    ctx.fill();

    // Wide flared gorilla nostrils
    ctx.fillStyle = '#070b16';
    ctx.beginPath();
    ctx.ellipse(-7, -131, 4.5, 2.8, 0.35, 0, Math.PI * 2);
    ctx.ellipse(7, -131, 4.5, 2.8, -0.35, 0, Math.PI * 2);
    ctx.fill();

    // Roaring open gorilla jaws with upper & lower fangs!
    const mouthH = 9 + roarPhase * 18;
    ctx.fillStyle = '#070b16';
    roundRect(ctx, -23, -121, 46, mouthH, 8);
    ctx.fill();
    if (roarPhase > 0.15) {
      ctx.fillStyle = 'rgba(244, 63, 94, 0.52)';
      roundRect(ctx, -16, -116, 32, Math.max(4, mouthH - 9), 5);
      ctx.fill();
    }
    ctx.fillStyle = '#f8fafc';
    // Upper canines & teeth
    ctx.beginPath();
    ctx.moveTo(-18, -121);
    ctx.lineTo(-14, -111);
    ctx.lineTo(-9, -121);
    ctx.moveTo(9, -121);
    ctx.lineTo(14, -111);
    ctx.lineTo(18, -121);
    ctx.fill();
    // Lower canines when roaring wide
    if (roarPhase > 0.25) {
      const botY = -121 + mouthH;
      ctx.beginPath();
      ctx.moveTo(-15, botY);
      ctx.lineTo(-11, botY - 8);
      ctx.lineTo(-7, botY);
      ctx.moveTo(7, botY);
      ctx.lineTo(11, botY - 8);
      ctx.lineTo(15, botY);
      ctx.fill();
    }

    ctx.restore();
  }

  _drawNeonHydra(ctx, time, roarPhase) {
    // Sweeping scalloped Kaiju dragon wing silhouettes fanning wide behind the skyline!
    ctx.save();
    const wingBeat = Math.sin(time * 2.2) * 11;
    for (const side of [-1, 1]) {
      const wg = ctx.createLinearGradient(0, -165, side * 155, 10);
      wg.addColorStop(0, 'rgba(30, 42, 82, 0.9)');
      wg.addColorStop(1, 'rgba(12, 18, 42, 0.85)');
      ctx.fillStyle = wg;
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.42)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(side * 16, -24);
      ctx.quadraticCurveTo(side * 76, -128 + wingBeat * 0.6, side * 138, -158 + wingBeat);
      ctx.quadraticCurveTo(side * 144, -108 + wingBeat * 0.5, side * 154, -76 + wingBeat * 0.4);
      ctx.quadraticCurveTo(side * 124, -78, side * 118, -50);
      ctx.quadraticCurveTo(side * 96, -54, side * 92, -16);
      ctx.lineTo(side * 24, 80);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Subtle glowing wing bone ribs
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.22)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(side * 18, -22);
      ctx.lineTo(side * 150, -76 + wingBeat * 0.4);
      ctx.moveTo(side * 18, -22);
      ctx.lineTo(side * 116, -50);
      ctx.stroke();
    }
    ctx.restore();

    // Three organically curved S-shaped serpentine Kaiju dragon necks & fierce horned heads!
    const heads = [
      { cx: -72, cy: -146, cp1x: -36, cp2x: -96, scale: 0.82, tilt: -0.2 + Math.sin(time * 2.4 + 1.2) * 0.1, dir: -1 },
      { cx: 72, cy: -144, cp1x: 36, cp2x: 96, scale: 0.82, tilt: 0.2 + Math.sin(time * 2.2 + 2.5) * 0.1, dir: 1 },
      { cx: 0, cy: -196, cp1x: -22, cp2x: 24, scale: 0.98, tilt: Math.sin(time * 1.8) * 0.08, dir: -1 },
    ];

    for (let i = 0; i < heads.length; i++) {
      const hd = heads[i];
      const swayX = Math.sin(time * 2.0 + i * 1.8) * 10;
      const hx = hd.cx + swayX;
      const hy = hd.cy + Math.cos(time * 2.1 + i) * 5;

      // Muscular S-curved scaled neck
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#172346';
      ctx.lineWidth = 22 * hd.scale;
      ctx.beginPath();
      ctx.moveTo(hd.cx * 0.22, 110);
      ctx.bezierCurveTo(hd.cp1x, -12, hd.cp2x + swayX * 0.5, -94, hx, hy + 10);
      ctx.stroke();

      // Golden dorsal scale crest running along neck curve
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.36)';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Fierce Sculpted Dragon Head (tapered snout + hinged lower jaw + swept curved horns!)
      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(hd.tilt);
      ctx.scale(hd.scale * (hd.dir < 0 ? 1 : -1), hd.scale);

      // Curved sweeping Ghidorah crown horns
      ctx.fillStyle = '#233466';
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.65)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(4, -12);
      ctx.quadraticCurveTo(26, -24, 42, -46);
      ctx.quadraticCurveTo(28, -16, 16, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-4, -14);
      ctx.quadraticCurveTo(10, -32, 24, -48);
      ctx.quadraticCurveTo(14, -22, 6, -10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Articulated lower roaring dragon jaw
      const jawDrop = roarPhase * 12;
      ctx.save();
      ctx.translate(6, 5);
      ctx.rotate(-jawDrop * 0.032);
      ctx.fillStyle = '#182447';
      ctx.beginPath();
      ctx.moveTo(-42, 2);
      ctx.lineTo(-34, 10);
      ctx.lineTo(10, 12);
      ctx.lineTo(12, 1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Tapered fierce upper dragon skull & snout
      const headGrad = ctx.createLinearGradient(-46, -18, 22, 10);
      headGrad.addColorStop(0, '#324882');
      headGrad.addColorStop(1, '#182447');
      ctx.fillStyle = headGrad;
      ctx.beginPath();
      ctx.moveTo(-48, 4); // sharp snout tip
      ctx.lineTo(-42, -7);
      ctx.lineTo(-16, -14); // brow peak
      ctx.lineTo(14, -18);
      ctx.lineTo(24, -2);
      ctx.lineTo(12, 8);
      ctx.lineTo(-44, 7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Sharp white dragon fangs along snout
      ctx.fillStyle = '#fef9c3';
      for (let tx = -38; tx <= -14; tx += 10) {
        ctx.beginPath();
        ctx.moveTo(tx, 6);
        ctx.lineTo(tx + 3, 13);
        ctx.lineTo(tx + 6, 6);
        ctx.closePath();
        ctx.fill();
      }

      // Glowing electric-gold dragon eye
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const eg = ctx.createRadialGradient(-12, -6, 1, -12, -6, 16);
      eg.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
      eg.addColorStop(0.4, 'rgba(250, 204, 21, 0.85)');
      eg.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = eg;
      ctx.beginPath();
      ctx.arc(-12, -6, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.moveTo(-21, -7);
      ctx.lineTo(-6, -10);
      ctx.lineTo(-8, -2);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    // Crackling electric-gold gravity lightning arcing between the 3 dragon heads during roar!
    if (roarPhase > 0.3) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const tick = Math.floor(time * 14);
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.78)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-64, -162);
      ctx.lineTo(-32, -182 + Math.sin(tick * 3.1) * 11);
      ctx.lineTo(0, -206);
      ctx.lineTo(32, -180 + Math.cos(tick * 2.7) * 11);
      ctx.lineTo(64, -160);
      ctx.stroke();
      ctx.restore();
    }
  }

  _drawColossalKraken(ctx, time, roarPhase) {
    // 4 Giant undulating neon-ringed tentacles curling up behind the skyline!
    const tentacles = [
      { bx: -76, tipX: -124, tipY: -168, phase: 0.0, w: 22 },
      { bx: -42, tipX: -88, tipY: -136, phase: 1.4, w: 18 },
      { bx: 42, tipX: 90, tipY: -140, phase: 2.6, w: 18 },
      { bx: 76, tipX: 126, tipY: -172, phase: 4.0, w: 22 },
    ];
    for (const tn of tentacles) {
      const wave1 = Math.sin(time * 2.3 + tn.phase) * 16;
      const wave2 = Math.cos(time * 2.8 + tn.phase) * 14;
      ctx.save();
      ctx.strokeStyle = '#182246';
      ctx.lineWidth = tn.w;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tn.bx, 48);
      ctx.bezierCurveTo(tn.bx + wave1, -30, tn.tipX - wave2, -96, tn.tipX + wave1 * 0.7, tn.tipY);
      ctx.stroke();

      // Luminous cyan edge highlight along tentacle curve
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.34)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Bioluminescent neon cyan/violet suction dots along tentacle
      ctx.fillStyle = 'rgba(103, 232, 249, 0.65)';
      for (let t = 0.28; t <= 0.85; t += 0.2) {
        const px = tn.bx * (1 - t) + (tn.tipX + wave1 * 0.5) * t;
        const py = 48 * (1 - t) + tn.tipY * t;
        ctx.beginPath();
        ctx.arc(px, py, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Towering Domed Abyssal Kraken Mantle Head
    const domeGrad = ctx.createLinearGradient(0, -210, 0, 20);
    domeGrad.addColorStop(0, '#2a225c');
    domeGrad.addColorStop(0.55, '#171c42');
    domeGrad.addColorStop(1, '#0c1129');
    ctx.fillStyle = domeGrad;
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.36)';
    ctx.lineWidth = 1.8;

    ctx.beginPath();
    ctx.moveTo(-54, 48);
    ctx.quadraticCurveTo(-68, -48, -56, -124);
    ctx.quadraticCurveTo(-52, -206, 0, -212);
    ctx.quadraticCurveTo(52, -206, 56, -124);
    ctx.quadraticCurveTo(68, -48, 54, 48);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing bioluminescent crown chevron stripes
    ctx.strokeStyle = `rgba(34, 211, 238, ${(0.35 + roarPhase * 0.45).toFixed(2)})`;
    ctx.lineWidth = 2.4;
    for (let cy = -182; cy <= -146; cy += 18) {
      ctx.beginPath();
      ctx.moveTo(-26, cy + 8);
      ctx.lineTo(0, cy);
      ctx.lineTo(26, cy + 8);
      ctx.stroke();
    }

    // Twin Huge Hypnotic Glowing Cyan-Magenta Kraken Eyes!
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const ex of [-24, 24]) {
      const eg = ctx.createRadialGradient(ex, -104, 2, ex, -104, 26);
      eg.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      eg.addColorStop(0.4, 'rgba(236, 72, 153, 0.78)');
      eg.addColorStop(1, 'rgba(168, 85, 247, 0)');
      ctx.fillStyle = eg;
      ctx.beginPath();
      ctx.arc(ex, -104, 26, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.fillStyle = '#fbcfe8';
    ctx.beginPath();
    ctx.ellipse(-24, -104, 12, 7, 0.25, 0, Math.PI * 2);
    ctx.ellipse(24, -104, 12, 7, -0.25, 0, Math.PI * 2);
    ctx.fill();
  }

  _drawRooftop(ctx, roof, worldHeight, time) {
    const p = roof.palette;
    const buildingHeight = Math.max(200, worldHeight - roof.y + 80);

    // Optional iconic New York / Gotham rooftop silhouette water tower
    if (roof.hasWaterTower) {
      const tx = roof.x + roof.w * 0.25;
      ctx.save();
      ctx.strokeStyle = '#060912';
      ctx.lineWidth = 3;
      // Steel trestle legs
      ctx.beginPath();
      ctx.moveTo(tx - 20, roof.y);
      ctx.lineTo(tx - 14, roof.y - 36);
      ctx.moveTo(tx + 20, roof.y);
      ctx.lineTo(tx + 14, roof.y - 36);
      ctx.moveTo(tx - 17, roof.y - 16);
      ctx.lineTo(tx + 17, roof.y - 16);
      ctx.stroke();
      // Weathered dark cedar tank
      ctx.fillStyle = '#47362b';
      roundRect(ctx, tx - 24, roof.y - 78, 48, 44, 4);
      ctx.fill();
      ctx.stroke();
      // Steel bands
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(tx - 24, roof.y - 64, 48, 4);
      ctx.fillRect(tx - 24, roof.y - 48, 48, 4);
      // Conical steel cap
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.moveTo(tx - 28, roof.y - 76);
      ctx.lineTo(tx, roof.y - 98);
      ctx.lineTo(tx + 28, roof.y - 76);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Xavier-Exclusive Sleek Dark-Modern Illuminated Rooftop Birthday Billboard!
    if (roof.hasBirthdaySign) {
      const sx = roof.x + roof.w * 0.34;
      const bw = 204;
      const bh = 44;
      const by = roof.y - 82;
      ctx.save();
      // Steel roof truss supports
      ctx.strokeStyle = '#060912';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(sx - bw * 0.34, roof.y);
      ctx.lineTo(sx - bw * 0.34, by + bh);
      ctx.moveTo(sx + bw * 0.34, roof.y);
      ctx.lineTo(sx + bw * 0.34, by + bh);
      ctx.moveTo(sx - bw * 0.34, roof.y - 16);
      ctx.lineTo(sx + bw * 0.34, by + bh + 4);
      ctx.moveTo(sx + bw * 0.34, roof.y - 16);
      ctx.lineTo(sx - bw * 0.34, by + bh + 4);
      ctx.stroke();

      // Subtle golden ambient marquee glow
      const signGlow = ctx.createRadialGradient(sx, by + bh * 0.5, 10, sx, by + bh * 0.5, bw * 0.72);
      signGlow.addColorStop(0, 'rgba(251, 191, 36, 0.28)');
      signGlow.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = signGlow;
      ctx.beginPath();
      ctx.ellipse(sx, by + bh * 0.5, bw * 0.72, bh * 1.15, 0, 0, Math.PI * 2);
      ctx.fill();

      // Billboard obsidian backing & gold trim
      ctx.fillStyle = '#090e1a';
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.6;
      roundRect(ctx, sx - bw * 0.5, by, bw, bh, 7);
      ctx.fill();
      ctx.stroke();

      // Crimson top highlight ribbon
      ctx.fillStyle = '#e11d48';
      ctx.fillRect(sx - bw * 0.5 + 3, by + 3, bw - 6, 4);

      // Chasing warm gold marquee bulbs along top & bottom edge
      const bulbCount = 11;
      for (let i = 0; i < bulbCount; i++) {
        const bx = sx - bw * 0.5 + 10 + (i / (bulbCount - 1)) * (bw - 20);
        const lit = Math.floor(time * 5 + i) % 2 === 0;
        ctx.fillStyle = lit ? '#fef08a' : '#b45309';
        ctx.beginPath();
        ctx.arc(bx, by + 2.5, 2.2, 0, Math.PI * 2);
        ctx.arc(bx, by + bh - 2.5, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Crisp bold display lettering
      ctx.fillStyle = '#fef08a';
      ctx.font = 'italic 900 20px "Barlow Condensed", Impact, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('★ HAPPY 4TH XAVIER! ★', sx, by + bh * 0.56);
      ctx.restore();
    }

    if (roof.hasBalloons) {
      const bx = roof.x + 42;
      const colors = ['#e11d48', '#f59e0b', '#38bdf8'];
      ctx.save();
      for (let i = 0; i < 3; i++) {
        const sway = Math.sin(time * 2.5 + i * 1.4 + roof.decorSeed) * 8;
        const xOff = (i - 1) * 18 + sway;
        const yOff = -58 - (i === 1 ? 16 : 0);
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.65)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(bx, roof.y);
        ctx.quadraticCurveTo(bx + xOff * 0.5, roof.y - 26, bx + xOff, roof.y + yOff);
        ctx.stroke();

        ctx.fillStyle = colors[i];
        ctx.beginPath();
        ctx.ellipse(bx + xOff, roof.y + yOff, 11.5, 14.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#060912';
        ctx.lineWidth = 2.2;
        ctx.stroke();

        ctx.fillStyle = 'rgba(255,255,255,0.42)';
        ctx.beginPath();
        ctx.ellipse(bx + xOff - 4, roof.y + yOff - 5, 2.8, 4.6, -0.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Main industrial midnight-steel building facade
    ctx.save();
    const wallGrad = ctx.createLinearGradient(roof.x, roof.y, roof.x, worldHeight + 40);
    wallGrad.addColorStop(0, '#14203d');
    wallGrad.addColorStop(0.45, '#0d162d');
    wallGrad.addColorStop(1, '#070c1b');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(roof.x, roof.y, roof.w, buildingHeight);

    // Subtle palette tint wash to preserve building variety
    ctx.globalAlpha = 0.24;
    ctx.fillStyle = p.wall;
    ctx.fillRect(roof.x, roof.y, roof.w, buildingHeight);
    ctx.globalAlpha = 1;

    // Deep architectural side shadow depth strip + recessed steel frame edges
    ctx.fillStyle = 'rgba(4, 7, 16, 0.56)';
    ctx.fillRect(roof.x + roof.w - 22, roof.y, 22, buildingHeight);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.fillRect(roof.x + 2, roof.y + 18, 2.5, buildingHeight);

    // Subtle vertical steel mullion ribs between window columns
    ctx.fillStyle = 'rgba(148, 163, 184, 0.06)';
    for (let rx = roof.x + 18; rx < roof.x + roof.w - 26; rx += 52) {
      ctx.fillRect(rx, roof.y + 18, 3, buildingHeight);
    }

    // Warm Glowing Architectural Building Windows with Realistic Brightness Variation
    const padX = 28;
    const stepX = 52;
    const stepY = 46;
    const winW = 26;
    const winH = 27;
    let row = 0;
    for (let wy = roof.y + 42; wy < worldHeight + 20; wy += stepY) {
      let col = 0;
      for (let wx = roof.x + padX; wx < roof.x + roof.w - 44; wx += stepX) {
        const hash = Math.abs(col * 7 + row * 13 + roof.decorSeed * 5) % 11;
        const winState = hash < 4 ? 'off' : hash < 7 ? 'dim' : 'bright';

        // Recessed dark architectural window well
        ctx.fillStyle = '#060a16';
        roundRect(ctx, wx - 2, wy - 2, winW + 4, winH + 4, 3);
        ctx.fill();

        if (winState === 'bright') {
          // Soft warm amber light spill directly around bright window (zero shadowBlur!)
          ctx.fillStyle = 'rgba(251, 191, 36, 0.14)';
          roundRect(ctx, wx - 5, wy - 4, winW + 10, winH + 8, 5);
          ctx.fill();

          // Warm glowing amber-to-gold gradient glass
          const wg = ctx.createLinearGradient(wx, wy, wx, wy + winH);
          wg.addColorStop(0, '#fef9c3');
          wg.addColorStop(0.42, '#fde047');
          wg.addColorStop(1, '#d97706');
          ctx.fillStyle = wg;
          roundRect(ctx, wx, wy, winW, winH, 2.5);
          ctx.fill();

          // Subtle top-left glass reflection glint
          ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
          ctx.fillRect(wx + 2, wy + 2, winW - 4, 4.5);
        } else if (winState === 'dim') {
          // Warm low-intensity dim interior room glow
          const dg = ctx.createLinearGradient(wx, wy, wx, wy + winH);
          dg.addColorStop(0, '#926728');
          dg.addColorStop(0.55, '#593e1b');
          dg.addColorStop(1, '#2d2114');
          ctx.fillStyle = dg;
          roundRect(ctx, wx, wy, winW, winH, 2.5);
          ctx.fill();
        } else {
          // Unlit midnight reflective glass
          const og = ctx.createLinearGradient(wx, wy, wx, wy + winH);
          og.addColorStop(0, '#13203d');
          og.addColorStop(1, '#091022');
          ctx.fillStyle = og;
          roundRect(ctx, wx, wy, winW, winH, 2.5);
          ctx.fill();
          ctx.fillStyle = 'rgba(148, 163, 184, 0.08)';
          ctx.fillRect(wx + 2, wy + 2, winW - 4, 3);
        }

        // Crisp dark steel window casing & subtle bottom sill
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = '#050812';
        roundRect(ctx, wx, wy, winW, winH, 2.5);
        ctx.stroke();
        ctx.fillStyle = 'rgba(100, 116, 139, 0.25)';
        ctx.fillRect(wx - 2, wy + winH + 1, winW + 4, 2);
        col++;
      }
      row++;
    }

    // Crisp outer silhouette outline
    ctx.lineWidth = 2.8;
    ctx.strokeStyle = '#050812';
    ctx.strokeRect(roof.x, roof.y, roof.w, buildingHeight);

    // =========================================================================
    // Under-Ledge Industrial Pipes, Conduits & Draped Utility Cables
    // =========================================================================
    // Horizontal steel conduit pipe hugging beneath rooftop deck
    const pipeY = roof.y + 20;
    const pipeGrad = ctx.createLinearGradient(0, pipeY - 3, 0, pipeY + 5);
    pipeGrad.addColorStop(0, '#64748b');
    pipeGrad.addColorStop(0.4, '#334155');
    pipeGrad.addColorStop(1, '#0f172a');
    ctx.fillStyle = pipeGrad;
    ctx.fillRect(roof.x + 2, pipeY - 2, roof.w - 4, 6);
    ctx.strokeStyle = '#050812';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(roof.x + 2, pipeY - 2, roof.w - 4, 6);

    // Vertical industrial conduit pipe dropping down the left side with 90° elbow
    const vPipeX = roof.x + 16;
    const vPipeGrad = ctx.createLinearGradient(vPipeX, 0, vPipeX + 9, 0);
    vPipeGrad.addColorStop(0, '#1e293b');
    vPipeGrad.addColorStop(0.38, '#64748b');
    vPipeGrad.addColorStop(1, '#0f172a');
    ctx.fillStyle = vPipeGrad;
    ctx.fillRect(vPipeX, pipeY, 8, Math.min(buildingHeight - 22, 165));
    ctx.strokeRect(vPipeX, pipeY, 8, Math.min(buildingHeight - 22, 165));

    // Pipe mounting collars / brackets along horizontal & vertical conduits
    ctx.fillStyle = '#0b1120';
    for (let bx = roof.x + 48; bx < roof.x + roof.w - 28; bx += 76) {
      ctx.fillRect(bx, pipeY - 3.5, 5, 9);
    }
    ctx.fillRect(vPipeX - 1.5, pipeY + 34, 11, 4.5);
    ctx.fillRect(vPipeX - 1.5, pipeY + 86, 11, 4.5);

    // Subtle draped cables hanging underneath the steel ledge
    ctx.save();
    ctx.lineCap = 'round';
    const cableSpan = Math.min(180, roof.w * 0.45);
    const cStartX = roof.x + 12;
    const cEndX = Math.min(roof.x + roof.w - 14, cStartX + cableSpan);
    ctx.strokeStyle = '#050812';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cStartX, roof.y + 18);
    ctx.quadraticCurveTo((cStartX + cEndX) * 0.5, roof.y + 42, cEndX, roof.y + 18);
    ctx.stroke();

    // Accent copper/crimson insulated power loop near right side of ledge
    if (roof.w > 190) {
      const rEnd = roof.x + roof.w - 14;
      const rStart = Math.max(roof.x + 80, rEnd - 115);
      ctx.strokeStyle = 'rgba(225, 29, 72, 0.72)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(rStart, roof.y + 18);
      ctx.quadraticCurveTo((rStart + rEnd) * 0.5, roof.y + 39, rEnd, roof.y + 18);
      ctx.stroke();
    }
    ctx.restore();

    // =========================================================================
    // Industrial Metallic Grate Deck Running Surface (Preserves Exact roof.y!)
    // =========================================================================
    const deckX = roof.x - 5;
    const deckY = roof.y - 3;
    const deckW = roof.w + 10;
    const deckH = 20;

    // Beveled metallic steel frame gradient
    const deckGrad = ctx.createLinearGradient(0, deckY, 0, deckY + deckH);
    deckGrad.addColorStop(0, '#64748b');
    deckGrad.addColorStop(0.22, '#334155');
    deckGrad.addColorStop(0.75, '#1e293b');
    deckGrad.addColorStop(1, '#0b1120');
    ctx.fillStyle = deckGrad;
    roundRect(ctx, deckX, deckY, deckW, deckH, 3.5);
    ctx.fill();

    // Recessed industrial metal mesh grate panels inset along the top running surface
    const bayW = 92;
    const bayGap = 10;
    const bayStep = bayW + bayGap;
    for (let gx = roof.x + 8; gx < roof.x + roof.w - 28; gx += bayStep) {
      const bw = Math.min(bayW, roof.x + roof.w - 8 - gx);
      if (bw < 22) break;
      const gy = roof.y + 1;
      const gh = 11.5;

      // Dark recessed grate cavity
      ctx.fillStyle = '#090f1e';
      ctx.fillRect(gx, gy, bw, gh);

      // Crisp metallic mesh grid bars
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.34)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      // Horizontal wire bars
      ctx.moveTo(gx, gy + 4);
      ctx.lineTo(gx + bw, gy + 4);
      ctx.moveTo(gx, gy + 8);
      ctx.lineTo(gx + bw, gy + 8);
      // Vertical grate slats
      for (let mx = gx + 7; mx < gx + bw; mx += 7) {
        ctx.moveTo(mx, gy);
        ctx.lineTo(mx, gy + gh);
      }
      ctx.stroke();

      // Subtle beveled grate border
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.28)';
      ctx.lineWidth = 1;
      ctx.strokeRect(gx, gy, bw, gh);
    }

    // Crisp outer steel beam border
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = '#050812';
    roundRect(ctx, deckX, deckY, deckW, deckH, 3.5);
    ctx.stroke();

    // Subtle industrial bolt rivets along lower steel flange
    ctx.fillStyle = 'rgba(148, 163, 184, 0.45)';
    for (let rx = roof.x + 6; rx < roof.x + roof.w - 6; rx += 34) {
      ctx.fillRect(rx, roof.y + 13.5, 2.5, 2.2);
    }

    // Xavier-Exclusive Superhero Birthday Party Bunting draped beneath the ledge!
    if (roof.hasPartyBunting) {
      const buntingColors = ['#e11d48', '#fbbf24', '#38bdf8', '#10b981'];
      const flagW = 24;
      const startX = roof.x + 12;
      const endX = roof.x + roof.w - 14;
      ctx.save();
      ctx.strokeStyle = 'rgba(248, 250, 252, 0.55)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(startX, roof.y + 18);
      ctx.lineTo(endX, roof.y + 18);
      ctx.stroke();

      let fi = 0;
      for (let fx = startX; fx + flagW <= endX; fx += flagW) {
        const sag = Math.sin(((fx - startX) / Math.max(1, endX - startX)) * Math.PI) * 5;
        const flutter = Math.sin(time * 6 + fi * 0.9) * 1.6;
        ctx.fillStyle = buntingColors[fi % buntingColors.length];
        ctx.strokeStyle = '#060912';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(fx, roof.y + 18 + sag * 0.35);
        ctx.lineTo(fx + flagW, roof.y + 18 + sag * 0.35);
        ctx.lineTo(fx + flagW * 0.5 + flutter, roof.y + 35 + sag);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        fi++;
      }
      ctx.restore();
    }

    // Crisp Luminous Cyan-Tinted Highlight along the Running Edge!
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = 'rgba(56, 189, 248, 0.36)';
    ctx.fillRect(deckX + 2, roof.y - 3.5, deckW - 4, 4.5);
    ctx.restore();
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(deckX + 3, roof.y - 2, deckW - 6, 2.4);

    ctx.restore();
  }

  _drawRooftopCables(ctx, rooftops, worldWidth, time) {
    if (!rooftops || rooftops.length < 2) return;
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < rooftops.length - 1; i++) {
      const r1 = rooftops[i];
      const r2 = rooftops[i + 1];
      const x1 = r1.x + r1.w - 1;
      const x2 = r2.x + 1;
      const gap = x2 - x1;
      if (gap < 10 || gap > 440) continue;
      if (x2 < -60 || x1 > worldWidth + 60) continue;

      const sway = Math.sin(time * 2.1 + i * 1.7) * 2.6;
      const midX = (x1 + x2) * 0.5;
      const baseMidY = (r1.y + r2.y) * 0.5;

      // Primary sagging dark utility cables spanning building gap
      const cables = [
        { yOff1: 24, yOff2: 26, sag: Math.min(54, gap * 0.24 + 16), width: 2.6, color: '#060a14' },
        { yOff1: 36, yOff2: 40, sag: Math.min(68, gap * 0.3 + 22), width: 2.0, color: '#0b1224' },
        { yOff1: 50, yOff2: 52, sag: Math.min(82, gap * 0.34 + 26), width: 1.5, color: 'rgba(15, 23, 42, 0.85)' },
      ];
      for (const c of cables) {
        ctx.strokeStyle = c.color;
        ctx.lineWidth = c.width;
        ctx.beginPath();
        ctx.moveTo(x1, r1.y + c.yOff1);
        ctx.quadraticCurveTo(midX, baseMidY + c.yOff1 + c.sag + sway, x2, r2.y + c.yOff2);
        ctx.stroke();
      }

      // Subtle cool cyan moonlight sheen along the top cable
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.22)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(x1, r1.y + 23.2);
      ctx.quadraticCurveTo(midX, baseMidY + 23.2 + Math.min(54, gap * 0.24 + 16) + sway, x2, r2.y + 25.2);
      ctx.stroke();
    }
    ctx.restore();
  }

  _drawGoalStructure(ctx, goal, time) {
    ctx.save();
    const x = goal.x;
    const y = goal.y;

    if (goal.type === 'hoop') {
      // Rooftop Basketball Hoop (exact dimensions/position preserved, upgraded neon-glass finish!)
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.6;

      // Brushed steel support pole
      const poleGrad = ctx.createLinearGradient(x + 22, 0, x + 34, 0);
      poleGrad.addColorStop(0, '#334155');
      poleGrad.addColorStop(0.45, '#94a3b8');
      poleGrad.addColorStop(1, '#1e293b');
      ctx.fillStyle = poleGrad;
      ctx.fillRect(x + 22, y - 160, 12, 160);
      ctx.strokeRect(x + 22, y - 160, 12, 160);

      // Metallic bolted deck base collar
      ctx.fillStyle = '#475569';
      roundRect(ctx, x + 17, y - 16, 22, 16, 3);
      ctx.fill();
      ctx.stroke();

      // Translucent smoked-acrylic backboard with luminous cyan neon frame
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
      roundRect(ctx, x + 4, y - 186, 36, 74, 8);
      ctx.fill();
      ctx.restore();

      const bbGrad = ctx.createLinearGradient(x + 8, y - 182, x + 36, y - 116);
      bbGrad.addColorStop(0, 'rgba(224, 242, 254, 0.92)');
      bbGrad.addColorStop(0.5, 'rgba(186, 230, 253, 0.78)');
      bbGrad.addColorStop(1, 'rgba(148, 163, 184, 0.88)');
      ctx.fillStyle = bbGrad;
      roundRect(ctx, x + 8, y - 182, 28, 66, 6);
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      roundRect(ctx, x + 7, y - 183, 30, 68, 6.5);
      ctx.stroke();

      // Glowing crimson inner shooter's square on backboard
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 3;
      ctx.strokeRect(x + 12, y - 162, 16, 28);

      // Swishing luminous nylon net
      const swish = goal.celebrateTimer > 0 ? Math.sin(time * 28) * 9 : Math.sin(time * 3) * 1.5;
      ctx.strokeStyle = 'rgba(241, 245, 249, 0.92)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(x - 42, y - 132);
      ctx.lineTo(x - 32 + swish, y - 92);
      ctx.lineTo(x - 4 + swish, y - 92);
      ctx.lineTo(x + 8, y - 132);
      // Cross hatch
      ctx.moveTo(x - 30, y - 132);
      ctx.lineTo(x - 14 + swish, y - 92);
      ctx.moveTo(x - 12, y - 132);
      ctx.lineTo(x - 24 + swish, y - 92);
      ctx.stroke();

      // Glowing neon orange rim
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = 'rgba(249, 115, 22, 0.48)';
      ctx.lineWidth = 11;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - 44, y - 132);
      ctx.lineTo(x + 10, y - 132);
      ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = INK;
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - 44, y - 132);
      ctx.lineTo(x + 10, y - 132);
      ctx.stroke();

      ctx.strokeStyle = '#fb923c';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x - 44, y - 132);
      ctx.lineTo(x + 10, y - 132);
      ctx.stroke();

      if (goal.scored) {
        ctx.fillStyle = '#facc15';
        drawStarShape(ctx, x - 18, y - 196, 5, 16, 7);
        ctx.fill();
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = INK;
        ctx.stroke();
      }
    } else {
      // Iconic Australian Rules (AFL) 4 Goalposts!
      // Exact positions, heights, widths, hitboxes, and red/blue color coding preserved!
      const posts = [
        { dx: -44, h: 112, w: 9, pad: '#2563eb', stripe: '#38bdf8', glow: 'rgba(56, 189, 248, 0.42)', spark: '#7dd3fc' },
        { dx: -16, h: 174, w: 11, pad: '#ef4444', stripe: '#f43f5e', glow: 'rgba(244, 63, 94, 0.44)', spark: '#fda4af' },
        { dx: 16, h: 174, w: 11, pad: '#ef4444', stripe: '#f43f5e', glow: 'rgba(244, 63, 94, 0.44)', spark: '#fda4af' },
        { dx: 44, h: 112, w: 9, pad: '#2563eb', stripe: '#38bdf8', glow: 'rgba(56, 189, 248, 0.42)', spark: '#7dd3fc' },
      ];

      // 1. Soft additive vertical neon glow aura behind each post (fast, zero shadowBlur!)
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const post of posts) {
        const px = x + post.dx;
        const auraGrad = ctx.createLinearGradient(px - 16, 0, px + 16, 0);
        auraGrad.addColorStop(0, 'rgba(0,0,0,0)');
        auraGrad.addColorStop(0.5, post.glow);
        auraGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = auraGrad;
        ctx.fillRect(px - 16, y - post.h - 8, 32, post.h + 8);
      }
      ctx.restore();

      // 2. Glossy neon-striped posts + metallic steel base collars
      for (let i = 0; i < posts.length; i++) {
        const post = posts[i];
        const px = x + post.dx - post.w * 0.5;

        // Post body clipped for glossy diagonal neon barber-stripes!
        ctx.save();
        ctx.beginPath();
        roundRect(ctx, px, y - post.h, post.w, post.h, 4);
        ctx.clip();

        // Luminous crisp white-silver core
        const tubeGrad = ctx.createLinearGradient(px, 0, px + post.w, 0);
        tubeGrad.addColorStop(0, '#cbd5e1');
        tubeGrad.addColorStop(0.35, '#ffffff');
        tubeGrad.addColorStop(0.7, '#e2e8f0');
        tubeGrad.addColorStop(1, '#94a3b8');
        ctx.fillStyle = tubeGrad;
        ctx.fillRect(px, y - post.h, post.w, post.h);

        // Glossy diagonal red / cyan-blue neon accent stripes
        ctx.fillStyle = post.stripe;
        const stripeStep = 18;
        for (let sy = y - post.h - 14; sy < y - 28; sy += stripeStep) {
          ctx.beginPath();
          ctx.moveTo(px - 2, sy + 7);
          ctx.lineTo(px + post.w + 2, sy - 1);
          ctx.lineTo(px + post.w + 2, sy + 7.5);
          ctx.lineTo(px - 2, sy + 15.5);
          ctx.closePath();
          ctx.fill();
        }

        // Crisp vertical glossy specular sheen ridge
        ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
        ctx.fillRect(px + post.w * 0.22, y - post.h + 2, post.w * 0.24, post.h - 34);
        ctx.restore();

        // Crisp dark outline around post tube
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = INK;
        roundRect(ctx, px, y - post.h, post.w, post.h, 4);
        ctx.stroke();

        // Industrial cylindrical metallic steel base + color-coded neon collar band
        const baseW = post.w + 6;
        const baseX = x + post.dx - baseW * 0.5;
        const baseGrad = ctx.createLinearGradient(baseX, 0, baseX + baseW, 0);
        baseGrad.addColorStop(0, '#1e293b');
        baseGrad.addColorStop(0.35, '#94a3b8');
        baseGrad.addColorStop(0.65, '#475569');
        baseGrad.addColorStop(1, '#0f172a');
        ctx.fillStyle = baseGrad;
        roundRect(ctx, baseX, y - 34, baseW, 34, 3.5);
        ctx.fill();
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = INK;
        ctx.stroke();

        // Color-coded neon power ring around metallic base collar (preserves red/blue coding!)
        ctx.fillStyle = post.pad;
        ctx.fillRect(baseX + 1.5, y - 28, baseW - 3, 7);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.fillRect(baseX + 3, y - 27, baseW * 0.35, 2.2);

        // Bolted deck anchor flange at rooftop level
        ctx.fillStyle = '#334155';
        roundRect(ctx, baseX - 2, y - 7, baseW + 4, 7, 2);
        ctx.fill();
        ctx.stroke();
      }

      // 3. Subtle Animated Crackling Electric Arcs & Sparks around outer & inner posts!
      const arcTick = Math.floor(time * 13);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const arcSpecs = [
        { px: x - 44, topY: y - 110, botY: y - 42, dir: -1, color: '#38bdf8', core: '#e0f2fe', seed: 1.3 },
        { px: x - 16, topY: y - 168, botY: y - 62, dir: -1, color: '#f43f5e', core: '#ffe4e6', seed: 3.1 },
        { px: x + 16, topY: y - 168, botY: y - 62, dir: 1, color: '#f43f5e', core: '#ffe4e6', seed: 5.7 },
        { px: x + 44, topY: y - 110, botY: y - 42, dir: 1, color: '#38bdf8', core: '#e0f2fe', seed: 7.9 },
      ];

      for (let aIdx = 0; aIdx < arcSpecs.length; aIdx++) {
        const a = arcSpecs[aIdx];
        // Stagger arcs so they crackle naturally without overwhelming the frame
        const pulse = Math.sin(time * 7.5 + a.seed);
        if (pulse < -0.15) continue;

        const segs = 5;
        const pts = [];
        for (let s = 0; s <= segs; s++) {
          const t = s / segs;
          const py = a.topY + (a.botY - a.topY) * t;
          const jitter =
            s === 0 || s === segs
              ? 2 * a.dir
              : (8 + Math.abs(Math.sin(arcTick * 2.7 + s * 4.3 + a.seed)) * 11) *
                a.dir *
                (s % 2 === 0 ? 0.55 : 1);
          pts.push([a.px + jitter, py]);
        }

        // Colored outer electric halo
        ctx.strokeStyle = a.color;
        ctx.lineWidth = 4.2;
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let s = 1; s < pts.length; s++) ctx.lineTo(pts[s][0], pts[s][1]);
        ctx.stroke();

        // Crisp white-hot lightning core
        ctx.strokeStyle = a.core;
        ctx.lineWidth = 1.6;
        ctx.globalAlpha = 0.92;
        ctx.stroke();

        // Tiny electric spark fleck popping off midpoint
        const midPt = pts[2];
        ctx.fillStyle = a.core;
        ctx.beginPath();
        ctx.arc(midPt[0] + a.dir * 5, midPt[1] - 4, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Waving golden goal flags when scored!
      if (goal.scored) {
        const wave = Math.sin(time * 18) * 6;
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = INK;
        for (const side of [-1, 1]) {
          const fx = x + side * 16;
          ctx.fillStyle = '#facc15';
          ctx.beginPath();
          ctx.moveTo(fx, y - 172);
          ctx.lineTo(fx + side * 34, y - 162 + wave);
          ctx.lineTo(fx, y - 148);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      }
    }

    ctx.restore();
  }

  _drawHazard(ctx, hz, time) {
    ctx.save();
    ctx.translate(hz.x, hz.y);
    if (hz.knockedAway) {
      ctx.rotate(hz.rot);
    }

    if (hz.type === 'grandpa') {
      // Grandpa (or Kaia's Pa Kim!) starts human, then transforms into Green Hulk yelling "GEMINI!"
      const isPaKim = hz.variant === 'linda_kim';
      const isHulk = hz.isHulk;
      const stride = Math.sin(hz.phase * (isHulk ? 1.85 : 1.4));
      const bobY = hz.knockedAway ? 0 : -Math.abs(stride) * (isHulk ? 8.5 : 6);
      const tilt = hz.knockedAway ? 0 : stride * (isHulk ? 0.075 : 0.05);

      // Elastic transformation swell + emerald gamma shockwave burst!
      const tPop = hz.transformTimer > 0 ? Math.sin((hz.transformTimer / 0.6) * Math.PI) : 0;
      const baseH = isHulk ? 148 : 122;
      const targetH = baseH + tPop * 22;
      const sx = hz.knockedAway ? 1 : 1 + Math.cos(hz.phase * 2.8) * 0.035 + tPop * 0.14;
      const sy = hz.knockedAway ? 1 : 1 - Math.cos(hz.phase * 2.8) * 0.035 + tPop * 0.08;

      // Grounded metallic-deck contact shadow + subtle emerald deck light reflection
      if (!hz.knockedAway) {
        ctx.save();
        ctx.fillStyle = 'rgba(4, 7, 16, 0.56)';
        ctx.beginPath();
        ctx.ellipse(0, 1.5, isHulk ? 40 : 30, 7.2, 0, 0, Math.PI * 2);
        ctx.fill();
        if (isHulk) {
          ctx.globalCompositeOperation = 'lighter';
          const footGlow = ctx.createRadialGradient(0, 0, 4, 0, 0, 52);
          footGlow.addColorStop(0, 'rgba(74, 222, 128, 0.48)');
          footGlow.addColorStop(1, 'rgba(34, 197, 94, 0)');
          ctx.fillStyle = footGlow;
          ctx.beginPath();
          ctx.ellipse(0, 0, 52, 12, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Non-destructive lighting halo + streaming emerald gamma energy ribbons behind Hulk Grandpa / Pa Kim
      if (!hz.knockedAway) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        if (isHulk) {
          // Layered emerald neon aura behind Hulk sprite
          const auraR = 92 + Math.sin(time * 8 + hz.phase) * 6;
          const aura = ctx.createRadialGradient(0, -targetH * 0.5, 10, 0, -targetH * 0.5, auraR);
          aura.addColorStop(0, 'rgba(74, 222, 128, 0.46)');
          aura.addColorStop(0.55, 'rgba(34, 197, 94, 0.22)');
          aura.addColorStop(1, 'rgba(34, 197, 94, 0)');
          ctx.fillStyle = aura;
          ctx.beginPath();
          ctx.arc(0, -targetH * 0.5, auraR, 0, Math.PI * 2);
          ctx.fill();

          // Streaming wavy emerald gamma speed trails behind Hulk Pa Kim / Hulk Grandpa
          const dirSign = 1; // Enemies march left across rooftops -> energy trails stream behind to the right
          for (let i = 0; i < 3; i++) {
            const ty = -targetH * (0.28 + i * 0.22);
            const len = 54 + i * 12;
            const wave = Math.sin(time * 10 + i * 2.1 + hz.phase) * 8;
            const trailGrad = ctx.createLinearGradient(8 * dirSign, ty, (10 + len) * dirSign, ty);
            trailGrad.addColorStop(0, 'rgba(134, 239, 172, 0.56)');
            trailGrad.addColorStop(0.5, 'rgba(34, 197, 94, 0.28)');
            trailGrad.addColorStop(1, 'rgba(34, 197, 94, 0)');
            ctx.strokeStyle = trailGrad;
            ctx.lineWidth = 10 - i * 2;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(8 * dirSign, ty);
            ctx.quadraticCurveTo((8 + len * 0.5) * dirSign, ty + wave, (10 + len) * dirSign, ty - wave * 0.5);
            ctx.stroke();
          }

          // Rising emerald gamma spark flecks
          for (let k = 0; k < 4; k++) {
            const pT = (time * 1.6 + k * 0.25 + hz.phase * 0.2) % 1;
            const px = Math.sin(k * 2.7 + hz.phase) * 34 + pT * 18;
            const py = -18 - pT * (targetH * 0.88);
            ctx.globalAlpha = (1 - pT) * 0.85;
            ctx.fillStyle = k % 2 === 0 ? '#bbf7d0' : '#4ade80';
            ctx.beginPath();
            ctx.arc(px, py, (1 - pT) * 2.4 + 0.8, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;

          if (hz.transformTimer > 0) {
            ctx.globalAlpha = Math.min(1, hz.transformTimer * 1.8);
            ctx.fillStyle = '#4ade80';
            drawStarShape(ctx, 0, -targetH * 0.52, 10, 96 * (1 - hz.transformTimer * 0.45), 52);
            ctx.fill();
          }
        } else {
          // Subtle cool-warm rim halo so human Grandpa / Pa Kim pop cleanly against night skyline
          const rim = ctx.createRadialGradient(0, -targetH * 0.52, 8, 0, -targetH * 0.52, 68);
          rim.addColorStop(0, 'rgba(186, 230, 253, 0.24)');
          rim.addColorStop(0.6, 'rgba(56, 189, 248, 0.10)');
          rim.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = rim;
          ctx.beginPath();
          ctx.arc(0, -targetH * 0.52, 68, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Draw Human/Hulk Grandpa OR Human/Hulk Pa Kim sprite (100% untouched PNG likeness!)
      const spriteKey = isPaKim
        ? isHulk
          ? 'paKimHulk'
          : 'paKim'
        : isHulk
        ? 'grandpaHulk'
        : 'grandpa';
      const fallbackKey = isPaKim ? 'paKim' : 'grandpa';
      const grandpaImg = getReadySprite(spriteKey) || getReadySprite(fallbackKey);
      ctx.save();
      ctx.translate(0, bobY + 2);
      ctx.rotate(tilt);
      ctx.scale(sx, sy);
      if (grandpaImg) {
        const targetW = targetH * (grandpaImg.naturalWidth / grandpaImg.naturalHeight);
        ctx.drawImage(grandpaImg, -targetW * 0.5, -targetH, targetW, targetH);
      } else {
        ctx.fillStyle = isHulk ? '#22c55e' : '#0d9488';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 3;
        roundRect(ctx, -22, -112, 44, 112, 14);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();

      // Upgraded Arcade Speech Bubble above head: "+ GEMINI!!" once Hulked out
      const bubbleY = -targetH - 26 + bobY * 0.45 + Math.sin(time * 6 + hz.phase) * 2.5;
      const bubbleText = hz.knockedAway
        ? 'WHOA GEMINI!'
        : isHulk
        ? 'GEMINI!!'
        : isPaKim
        ? 'HEY KAIA...'
        : 'HEY KIDS...';
      ctx.save();
      ctx.translate(0, bubbleY);

      ctx.font = isHulk
        ? 'italic 900 22px "Barlow Condensed", Impact, sans-serif'
        : 'italic 800 17px "Barlow Condensed", Impact, sans-serif';
      const labelW = ctx.measureText(bubbleText).width;
      const bw = Math.max(isHulk ? 118 : 98, labelW + 38);
      const bh = isHulk ? 34 : 28;

      // Soft neon halo behind Hulk speech bubble
      if (isHulk) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = 'rgba(34, 197, 94, 0.30)';
        roundRect(ctx, -bw * 0.5 - 5, -bh * 0.5 - 5, bw + 10, bh + 10, 14);
        ctx.fill();
        ctx.restore();
      }

      // Crisp drop shadow
      ctx.fillStyle = 'rgba(4, 7, 14, 0.65)';
      roundRect(ctx, -bw * 0.5 + 3, -bh * 0.5 + 3, bw, bh, 11);
      ctx.fill();

      // Glossy vibrant bubble fill
      const bubGrad = ctx.createLinearGradient(0, -bh * 0.5, 0, bh * 0.5);
      if (isHulk) {
        bubGrad.addColorStop(0, '#4ade80');
        bubGrad.addColorStop(0.5, '#22c55e');
        bubGrad.addColorStop(1, '#16a34a');
      } else {
        bubGrad.addColorStop(0, '#ffffff');
        bubGrad.addColorStop(1, '#cffafe');
      }
      ctx.fillStyle = bubGrad;
      ctx.strokeStyle = '#050812';
      ctx.lineWidth = 2.8;
      roundRect(ctx, -bw * 0.5, -bh * 0.5, bw, bh, 11);
      ctx.fill();
      ctx.stroke();

      // Subtle glossy upper pill highlight
      ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
      roundRect(ctx, -bw * 0.5 + 5, -bh * 0.5 + 2.5, bw - 10, 5, 3);
      ctx.fill();

      // Pointer tail aimed down
      ctx.fillStyle = isHulk ? '#16a34a' : '#cffafe';
      ctx.beginPath();
      ctx.moveTo(-7, bh * 0.5 - 2);
      ctx.lineTo(-14, bh * 0.5 + 10);
      ctx.lineTo(5, bh * 0.5 - 2);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-7, bh * 0.5 - 1);
      ctx.lineTo(-14, bh * 0.5 + 10);
      ctx.lineTo(5, bh * 0.5 - 1);
      ctx.stroke();

      // Crisp luminous 4-point Gemini star sparkle on left of bubble
      const sxIcon = -bw * 0.5 + 16;
      ctx.fillStyle = isHulk ? '#fef9c3' : '#0284c7';
      drawStarShape(ctx, sxIcon, 0, 4, 7.5, 2.8);
      ctx.fill();

      ctx.fillStyle = isHulk ? '#052e16' : '#0f172a';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bubbleText, 9, 1);

      // Sleek dark-glass nameplate pill tucked above bubble
      if (isPaKim) {
        const tagText = isHulk ? 'HULK PA KIM' : 'PA KIM';
        ctx.font = '800 11px "Space Grotesk", system-ui, sans-serif';
        const tw = ctx.measureText(tagText).width + 18;
        const th = 18;
        const ty = -bh * 0.5 - th - 5;
        ctx.fillStyle = 'rgba(9, 14, 28, 0.92)';
        ctx.strokeStyle = isHulk ? 'rgba(74, 222, 128, 0.85)' : 'rgba(251, 191, 36, 0.85)';
        ctx.lineWidth = 1.6;
        roundRect(ctx, -tw * 0.5, ty, tw, th, 9);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = isHulk ? '#dcfce7' : '#fef08a';
        ctx.fillText(tagText, 0, ty + th * 0.53);
      }

      ctx.restore();

      ctx.restore();
      return;
    }

    if (hz.type === 'grandma') {
      // Playful Grandma (or Kaia's Ma Linda!) marching across the rooftop saying "TIME FOR BED!"
      const isMaLinda = hz.variant === 'linda_kim';
      const stride = Math.sin(hz.phase * 1.45);
      const bobY = hz.knockedAway ? 0 : -Math.abs(stride) * 6.5;
      const tilt = hz.knockedAway ? 0 : stride * 0.055;
      const sx = hz.knockedAway ? 1 : 1 + Math.cos(hz.phase * 2.9) * 0.03;
      const sy = hz.knockedAway ? 1 : 1 - Math.cos(hz.phase * 2.9) * 0.03;

      // Grounded metallic-deck contact shadow
      if (!hz.knockedAway) {
        ctx.save();
        ctx.fillStyle = 'rgba(4, 7, 16, 0.54)';
        ctx.beginPath();
        ctx.ellipse(0, 1.5, 31, 6.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Soft sky-cyan / rose rim-light halo so sprite embeds naturally in the neon skyline
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const rim = ctx.createRadialGradient(0, -64, 8, 0, -64, 68);
        rim.addColorStop(0, isMaLinda ? 'rgba(125, 211, 252, 0.26)' : 'rgba(244, 114, 182, 0.24)');
        rim.addColorStop(0.6, isMaLinda ? 'rgba(56, 189, 248, 0.10)' : 'rgba(244, 114, 182, 0.08)');
        rim.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = rim;
        ctx.beginPath();
        ctx.arc(0, -64, 68, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw Grandma or Ma Linda sprite (100% untouched PNG likeness!)
      const grandmaImg = isMaLinda
        ? getReadySprite('maLinda') || getReadySprite('grandma')
        : getReadySprite('grandma');
      const targetH = 122;
      ctx.save();
      ctx.translate(0, bobY + 2);
      ctx.rotate(tilt);
      ctx.scale(sx, sy);
      if (grandmaImg) {
        const targetW = targetH * (grandmaImg.naturalWidth / grandmaImg.naturalHeight);
        ctx.drawImage(grandmaImg, -targetW * 0.5, -targetH, targetW, targetH);
      } else {
        // Fallback silhouette while PNG finishes loading
        ctx.fillStyle = isMaLinda ? '#7dd3fc' : '#f9a8d4';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 3;
        roundRect(ctx, -20, -104, 40, 104, 14);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();

      // Upgraded Arcade Speech Bubble above head: "TIME FOR BED!"
      const bubbleY = -targetH - 26 + bobY * 0.5 + Math.sin(time * 5 + hz.phase) * 2.5;
      const bubbleText = hz.knockedAway ? '5 MORE MINS!' : 'TIME FOR BED!';
      ctx.save();
      ctx.translate(0, bubbleY);

      ctx.font = 'italic 900 18px "Barlow Condensed", Impact, sans-serif';
      const labelW = ctx.measureText(bubbleText).width;
      const bw = Math.max(112, labelW + 38);
      const bh = 30;

      // Soft warm outer glow
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = 'rgba(251, 191, 36, 0.22)';
      roundRect(ctx, -bw * 0.5 - 4, -bh * 0.5 - 4, bw + 8, bh + 8, 13);
      ctx.fill();
      ctx.restore();

      // Crisp drop shadow
      ctx.fillStyle = 'rgba(4, 7, 14, 0.62)';
      roundRect(ctx, -bw * 0.5 + 3, -bh * 0.5 + 3, bw, bh, 11);
      ctx.fill();

      // Glossy speech bubble body
      const gBub = ctx.createLinearGradient(0, -bh * 0.5, 0, bh * 0.5);
      gBub.addColorStop(0, '#ffffff');
      gBub.addColorStop(1, '#fef3c7');
      ctx.fillStyle = gBub;
      ctx.strokeStyle = '#050812';
      ctx.lineWidth = 2.6;
      roundRect(ctx, -bw * 0.5, -bh * 0.5, bw, bh, 11);
      ctx.fill();
      ctx.stroke();

      // Speech bubble pointer tail aimed down
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.moveTo(-7, bh * 0.5 - 2);
      ctx.lineTo(-14, bh * 0.5 + 10);
      ctx.lineTo(5, bh * 0.5 - 2);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-7, bh * 0.5 - 1);
      ctx.lineTo(-14, bh * 0.5 + 10);
      ctx.lineTo(5, bh * 0.5 - 1);
      ctx.stroke();

      // Cute crescent moon icon on left of bubble
      const mx = -bw * 0.5 + 15;
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(mx, 0, 6.2, 0.35, Math.PI * 1.65);
      ctx.arc(mx + 2.6, -1, 5.0, Math.PI * 1.55, 0.45, true);
      ctx.closePath();
      ctx.fill();

      // Crisp dark uppercase callout text
      ctx.fillStyle = '#be123c';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bubbleText, 9, 1);

      // Sleek dark-glass MA LINDA nameplate pill tucked above bubble!
      if (isMaLinda) {
        const tagText = 'MA LINDA';
        ctx.font = '800 11px "Space Grotesk", system-ui, sans-serif';
        const tw = ctx.measureText(tagText).width + 18;
        const th = 18;
        const ty = -bh * 0.5 - th - 5;
        ctx.fillStyle = 'rgba(9, 14, 28, 0.92)';
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
        ctx.lineWidth = 1.6;
        roundRect(ctx, -tw * 0.5, ty, tw, th, 9);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#e0f2fe';
        ctx.fillText(tagText, 0, ty + th * 0.53);
      }

      ctx.restore();

      ctx.restore();
      return;
    }

    if (hz.type === 'cone') {
      // Bouncy goofy cartoon traffic cone with googly eyes!
      const bounce = 1 + Math.sin(hz.phase) * 0.08;
      ctx.scale(2 - bounce, bounce);

      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.2;

      // Base
      ctx.fillStyle = '#ea580c';
      roundRect(ctx, -23, -10, 46, 10, 4);
      ctx.fill();
      ctx.stroke();

      // Cone body
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(-18, -10);
      ctx.lineTo(-6, -46);
      ctx.lineTo(6, -46);
      ctx.lineTo(18, -10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Reflective white stripe
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-13, -23);
      ctx.lineTo(-9, -34);
      ctx.lineTo(9, -34);
      ctx.lineTo(13, -23);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Googly eyes!
      drawGooglyEye(ctx, -6, -28, 4.8, Math.sin(time * 6) * 1.4, 0);
      drawGooglyEye(ctx, 6, -28, 4.8, Math.cos(time * 6) * 1.4, 0);
    } else if (hz.type === 'barrel') {
      // Rolling cartoon hazard barrel spinning along the rooftop!
      ctx.save();
      ctx.translate(0, -23);
      ctx.rotate(hz.rot);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.2;

      // Outer hazard tire/barrel drum
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(0, 0, 23, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Yellow caution cross-spokes so spin is super obvious!
      ctx.fillStyle = '#facc15';
      for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.rotate((Math.PI * i) / 2);
        roundRect(ctx, -4, -19, 8, 38, 3);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Inner dark hub
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.arc(0, 0, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (hz.type === 'drone') {
      // Classic comic hovering Goblin Pumpkin-Glider Drone!
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;

      // Mini glider wings underneath
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.moveTo(-30, -10);
      ctx.lineTo(-14, -4);
      ctx.lineTo(14, -4);
      ctx.lineTo(30, -10);
      ctx.lineTo(22, -16);
      ctx.lineTo(-22, -16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Glowing green hover jets
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.ellipse(-18, -3 + Math.sin(time * 20) * 2, 6, 3.5, 0, 0, Math.PI * 2);
      ctx.ellipse(18, -3 + Math.cos(time * 20) * 2, 6, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Glowing orange cartoon pumpkin sphere
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.arc(0, -28, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Pumpkin ribs
      ctx.strokeStyle = '#c2410c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, -28, 9, 18, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Silly glowing yellow comic eyes & grin
      ctx.fillStyle = '#fef08a';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-11, -33);
      ctx.lineTo(-4, -30);
      ctx.lineTo(-9, -26);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(11, -33);
      ctx.lineTo(4, -30);
      ctx.lineTo(9, -26);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Green stem
      ctx.fillStyle = '#22c55e';
      roundRect(ctx, -3, -51, 6, 7, 2);
      ctx.fill();
      ctx.stroke();
    } else if (hz.type === 'barrier') {
      // Tall yellow-and-black construction hazard barrier with blinking red warning beacon!
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.2;

      // Support legs
      ctx.fillStyle = '#475569';
      roundRect(ctx, -20, -48, 8, 48, 3);
      ctx.fill();
      ctx.stroke();
      roundRect(ctx, 12, -48, 8, 48, 3);
      ctx.fill();
      ctx.stroke();

      // Yellow/black caution plank
      ctx.fillStyle = '#facc15';
      roundRect(ctx, -26, -50, 52, 22, 5);
      ctx.fill();
      ctx.save();
      ctx.beginPath();
      roundRect(ctx, -26, -50, 52, 22, 5);
      ctx.clip();
      ctx.fillStyle = INK;
      for (let sx = -26; sx < 32; sx += 16) {
        ctx.beginPath();
        ctx.moveTo(sx, -50);
        ctx.lineTo(sx + 8, -50);
        ctx.lineTo(sx + 2, -28);
        ctx.lineTo(sx - 6, -28);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
      roundRect(ctx, -26, -50, 52, 22, 5);
      ctx.stroke();

      // Blinking red warning beacon on top!
      const blink = Math.sin(time * 12) > 0;
      if (blink) {
        ctx.fillStyle = 'rgba(239, 68, 68, 0.35)';
        ctx.beginPath();
        ctx.arc(0, -58, 15, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = blink ? '#ef4444' : '#991b1b';
      ctx.beginPath();
      ctx.arc(0, -57, 8, Math.PI, 0);
      ctx.lineTo(8, -50);
      ctx.lineTo(-8, -50);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (hz.type === 'robot') {
      // Silly hovering cartoon robot with spinning propeller hat!
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.2;

      // Spinning propeller on top
      const propW = 10 + Math.abs(Math.cos(time * 24)) * 22;
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.ellipse(0, -56, propW, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -54);
      ctx.lineTo(0, -45);
      ctx.stroke();

      // Round teal robot body
      ctx.fillStyle = '#14b8a6';
      roundRect(ctx, -23, -46, 46, 38, 14);
      ctx.fill();
      ctx.stroke();

      // Visor face
      ctx.fillStyle = '#fef9c3';
      roundRect(ctx, -16, -38, 32, 18, 8);
      ctx.fill();
      ctx.stroke();

      // Silly mismatched eyes
      drawGooglyEye(ctx, -7, -29, 4.6, 1, 0);
      drawGooglyEye(ctx, 7, -29, 3.8, -1, 0);

      // Goofy zig-zag smile
      ctx.beginPath();
      ctx.moveTo(-8, -15);
      ctx.lineTo(-3, -12);
      ctx.lineTo(3, -15);
      ctx.lineTo(8, -12);
      ctx.stroke();

      // Little hover puff underneath
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.beginPath();
      ctx.arc(-8, -2 + Math.sin(time * 16) * 3, 5, 0, Math.PI * 2);
      ctx.arc(8, -1 + Math.cos(time * 16) * 3, 4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Splishy blue rooftop puddle with tiny yellow rubber ducky!
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath();
      ctx.ellipse(0, -4, 38, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Water shine ripples
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(-8, -5, 16 + Math.sin(time * 6) * 3, 4, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Tiny cute rubber ducky bobbing in the puddle!
      const bob = Math.sin(time * 5 + hz.phase) * 2.5;
      ctx.save();
      ctx.translate(14, -12 + bob);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.ellipse(0, 3, 9, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-4, -4, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Orange beak
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(-9, -4);
      ctx.lineTo(-14, -2);
      ctx.lineTo(-9, -1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  }

  _drawCollectible(ctx, item, time) {
    ctx.save();
    ctx.translate(item.x, item.y);

    const pulse = 0.88 + 0.12 * Math.sin(time * 7 + item.phase);

    // 1. Angled Golden-Orange Flame / Motion Trail + Trailing Spark Embers (no flat backing circle!)
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const trailAngle = item.type === 'basketball' ? -0.32 : -0.52;
    ctx.rotate(trailAngle);

    // Soft layered warm outer flame wake
    const wakeGrad = ctx.createLinearGradient(6, 0, -54, 0);
    wakeGrad.addColorStop(0, 'rgba(253, 224, 71, 0.56)');
    wakeGrad.addColorStop(0.45, 'rgba(249, 115, 22, 0.34)');
    wakeGrad.addColorStop(1, 'rgba(249, 115, 22, 0)');
    ctx.fillStyle = wakeGrad;
    ctx.beginPath();
    ctx.moveTo(6, -11);
    ctx.quadraticCurveTo(-22, -6, -54 - Math.sin(time * 12 + item.phase) * 5, 0);
    ctx.quadraticCurveTo(-22, 6, 6, 11);
    ctx.closePath();
    ctx.fill();

    // Crisp hot flame speed streaks
    ctx.lineCap = 'round';
    const streaks = [
      { y: -6, len: 34, w: 2.2, alpha: 0.72, color: '#fef08a' },
      { y: 0, len: 46, w: 3.0, alpha: 0.85, color: '#fb923c' },
      { y: 6.5, len: 30, w: 2.0, alpha: 0.65, color: '#fde047' },
    ];
    for (let s = 0; s < streaks.length; s++) {
      const st = streaks[s];
      const wobble = Math.sin(time * 14 + item.phase + s * 2.1) * 4;
      const sg = ctx.createLinearGradient(0, st.y, -(st.len + wobble), st.y);
      sg.addColorStop(0, st.color);
      sg.addColorStop(1, 'rgba(249, 115, 22, 0)');
      ctx.strokeStyle = sg;
      ctx.globalAlpha = st.alpha;
      ctx.lineWidth = st.w;
      ctx.beginPath();
      ctx.moveTo(-4, st.y);
      ctx.lineTo(-(st.len + wobble), st.y);
      ctx.stroke();
    }

    // Tiny glowing ember sparks trailing behind collectible
    for (let k = 0; k < 3; k++) {
      const tSpark = (time * 1.9 + item.phase * 0.4 + k * 0.33) % 1;
      const spX = -14 - tSpark * 38;
      const spY = Math.sin(k * 2.4 + item.phase) * 11 * (0.4 + tSpark);
      ctx.globalAlpha = (1 - tSpark) * 0.9;
      ctx.fillStyle = k === 0 ? '#ffffff' : '#fde047';
      ctx.beginPath();
      ctx.arc(spX, spY, (1 - tSpark) * 2.3 + 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 2. Soft Warm Radial Outer Glow (fades smoothly to 0, zero hard circle!)
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const glowR = (item.radius + 17) * pulse;
    const outerGlow = ctx.createRadialGradient(0, 0, 4, 0, 0, glowR);
    if (item.type === 'cupcake') {
      outerGlow.addColorStop(0, 'rgba(244, 114, 182, 0.46)');
      outerGlow.addColorStop(0.5, 'rgba(56, 189, 248, 0.20)');
      outerGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
    } else if (item.type === 'gift') {
      outerGlow.addColorStop(0, 'rgba(251, 191, 36, 0.50)');
      outerGlow.addColorStop(0.52, 'rgba(244, 63, 94, 0.22)');
      outerGlow.addColorStop(1, 'rgba(244, 63, 94, 0)');
    } else {
      outerGlow.addColorStop(0, 'rgba(253, 224, 71, 0.48)');
      outerGlow.addColorStop(0.48, 'rgba(249, 115, 22, 0.22)');
      outerGlow.addColorStop(1, 'rgba(249, 115, 22, 0)');
    }
    ctx.fillStyle = outerGlow;
    ctx.beginPath();
    ctx.arc(0, 0, glowR, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3. Crisp Glossy Silhouette Render
    ctx.strokeStyle = '#050812';
    ctx.lineWidth = 3;

    if (item.type === 'footy') {
      // Classic Red Sherrin AFL Footy!
      ctx.rotate(-0.35 + Math.sin(time * 4 + item.phase) * 0.14);
      const footyGrad = ctx.createLinearGradient(0, -13, 0, 13);
      footyGrad.addColorStop(0, '#f87171');
      footyGrad.addColorStop(0.32, '#dc2626');
      footyGrad.addColorStop(1, '#7f1d1d');
      ctx.fillStyle = footyGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, 21, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Glossy top leather specular highlight
      ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
      ctx.beginPath();
      ctx.ellipse(-4, -5.5, 11.5, 3.2, -0.08, 0, Math.PI * 2);
      ctx.fill();

      // White AFL laces
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-9, 0);
      ctx.lineTo(9, 0);
      for (let lx = -6; lx <= 6; lx += 4) {
        ctx.moveTo(lx, -3.5);
        ctx.lineTo(lx, 3.5);
      }
      ctx.stroke();
    } else if (item.type === 'basketball') {
      // Bright Orange Basketball!
      ctx.rotate(time * 2 + item.phase);
      const bballGrad = ctx.createRadialGradient(-5, -5, 2, 0, 0, 18);
      bballGrad.addColorStop(0, '#fdba74');
      bballGrad.addColorStop(0.38, '#f97316');
      bballGrad.addColorStop(1, '#9a3412');
      ctx.fillStyle = bballGrad;
      ctx.beginPath();
      ctx.arc(0, 0, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Black basketball seams
      ctx.strokeStyle = '#090d16';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-17, 0);
      ctx.lineTo(17, 0);
      ctx.moveTo(0, -17);
      ctx.lineTo(0, 17);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-15, 0, 13, -0.75, 0.75);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(15, 0, 13, Math.PI - 0.75, Math.PI + 0.75);
      ctx.stroke();

      // Crisp glossy highlight
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.beginPath();
      ctx.arc(-6, -6, 4.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (item.type === 'gift') {
      // Xavier-Exclusive Wrapped Superhero Birthday Gift Box (+4 pts)!
      ctx.rotate(Math.sin(time * 4.2 + item.phase) * 0.14);
      ctx.fillStyle = '#e11d48';
      roundRect(ctx, -16, -11, 32, 26, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f43f5e';
      roundRect(ctx, -18, -16, 36, 9, 3);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(-4, -15, 8, 29);
      ctx.strokeRect(-4, -15, 8, 29);
      ctx.fillRect(-15, -1, 30, 6.5);

      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.ellipse(-7, -20, 7.5, 4.8, -0.35, 0, Math.PI * 2);
      ctx.ellipse(7, -20, 7.5, 4.8, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(0, -18, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (item.type === 'cupcake') {
      // Xavier-Exclusive Frosted Superhero Birthday Cupcake with Lit Candle (+4 pts)!
      ctx.rotate(Math.sin(time * 3.8 + item.phase) * 0.12);
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(-14, 2);
      ctx.lineTo(14, 2);
      ctx.lineTo(10, 17);
      ctx.lineTo(-10, 17);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-5, 3);
      ctx.lineTo(-4, 16);
      ctx.moveTo(5, 3);
      ctx.lineTo(4, 16);
      ctx.stroke();

      ctx.strokeStyle = '#050812';
      ctx.lineWidth = 2.8;
      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.arc(-8, 0, 8, 0, Math.PI * 2);
      ctx.arc(8, 0, 8, 0, Math.PI * 2);
      ctx.arc(0, -6, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      const sp = [[-6, -4, '#fde047'], [5, -6, '#38bdf8'], [0, -1, '#ffffff'], [8, 0, '#fde047']];
      for (const [sx, sy, sc] of sp) {
        ctx.fillStyle = sc;
        ctx.beginPath();
        ctx.arc(sx, sy, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#fde047';
      roundRect(ctx, -2.5, -24, 5, 13, 1.5);
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.stroke();

      const flick = Math.sin(time * 24 + item.phase) * 1.4;
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(0, -34 + flick * 0.4);
      ctx.quadraticCurveTo(5, -28, 0, -24);
      ctx.quadraticCurveTo(-5, -28, 0, -34 + flick * 0.4);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(0, -27.5, 2.1, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Cheesy Pepperoni Pizza Slice!
      ctx.rotate(Math.sin(time * 4 + item.phase) * 0.16);
      const cheeseGrad = ctx.createLinearGradient(0, -14, 0, 20);
      cheeseGrad.addColorStop(0, '#fef08a');
      cheeseGrad.addColorStop(0.55, '#facc15');
      cheeseGrad.addColorStop(1, '#eab308');
      ctx.fillStyle = cheeseGrad;
      ctx.beginPath();
      ctx.moveTo(0, 20);
      ctx.lineTo(-18, -14);
      ctx.lineTo(18, -14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Golden toasted crust
      const crustGrad = ctx.createLinearGradient(0, -20, 0, -10);
      crustGrad.addColorStop(0, '#fbbf24');
      crustGrad.addColorStop(0.5, '#d97706');
      crustGrad.addColorStop(1, '#92400e');
      ctx.fillStyle = crustGrad;
      roundRect(ctx, -20, -20, 40, 10, 5);
      ctx.fill();
      ctx.stroke();

      // Glossy pepperoni circles
      ctx.fillStyle = '#dc2626';
      ctx.lineWidth = 2;
      for (const [px, py] of [[-6, -4], [6, -3], [0, 7]]) {
        ctx.beginPath();
        ctx.arc(px, py, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.beginPath();
        ctx.arc(px - 1.3, py - 1.3, 1.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#dc2626';
      }
    }

    ctx.restore();
  }

  _drawPowerUp(ctx, pu, time) {
    ctx.save();
    ctx.translate(pu.x, pu.y);

    const pulse = 1 + Math.sin(time * 8 + pu.phase) * 0.1;

    if (pu.kind === 'bone') {
      // Glowing Golden Dog Bone Power-Up (Activates 30s Super Daisy Flight!)
      ctx.save();
      ctx.rotate(time * 2.6);
      ctx.fillStyle = 'rgba(250, 204, 21, 0.48)';
      drawStarShape(ctx, 0, 0, 10, 48 * pulse, 30 * pulse);
      ctx.fill();
      ctx.restore();

      // Soft warm glow ring
      ctx.fillStyle = 'rgba(254, 249, 195, 0.45)';
      ctx.beginPath();
      ctx.arc(0, 0, 32 * pulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.scale(pulse, pulse);
      ctx.rotate(-0.2 + Math.sin(time * 5 + pu.phase) * 0.12);
      drawDogBoneIcon(ctx, 0, 0, 24);
      ctx.restore();
      return;
    }

    // Radiant superhero aura ring
    ctx.save();
    ctx.rotate(time * 2.2);
    ctx.fillStyle =
      pu.character === 'xavier'
        ? 'rgba(56, 189, 248, 0.35)'
        : pu.character === 'kaia'
          ? 'rgba(192, 132, 252, 0.52)'
          : 'rgba(250, 204, 21, 0.42)';
    drawStarShape(ctx, 0, 0, 8, 42 * pulse, 28 * pulse);
    ctx.fill();
    ctx.restore();

    ctx.scale(pulse, pulse);
    if (pu.character === 'xavier') {
      drawVenomIcon(ctx, 0, 0, 26, time);
    } else if (pu.character === 'kaia') {
      drawGhostSpiderIcon(ctx, 0, 0, 26);
    } else {
      drawSpiderIcon(ctx, 0, 0, 26);
    }

    ctx.restore();
  }

  _drawSwingLine(ctx, player, time) {
    const duration = player.swingDuration || 0.5;
    const p = Math.max(0, Math.min(1, 1 - player.swingTimer / duration));
    // Smooth shoot-out during first 16%, smooth release fade during final 26%
    const shootT = Math.min(1, p / 0.16);
    const easedShoot = 1 - Math.pow(1 - shootT, 3);
    const releaseAlpha = p > 0.74 ? Math.max(0, (1 - p) / 0.26) : 1;
    const swingBlend = Math.sin(p * Math.PI);

    // Track the hero's raised front hand smoothly as the body tilts through the swing
    const handX = player.x + 18 + swingBlend * 6;
    const handY = player.y - player.height * (0.72 + swingBlend * 0.14);
    const ax = player.swingAnchorX;
    const ay = player.swingAnchorY;
    const tipX = handX + (ax - handX) * easedShoot;
    const tipY = handY + (ay - handY) * easedShoot;

    ctx.save();
    ctx.globalAlpha = releaseAlpha;

    if (player.character === 'xavier') {
      // Smooth taut Venom symbiote tendril with cool silver-ice specular highlight (legible on dark night sky!)
      const midX = (handX + tipX) * 0.5;
      const midY = (handY + tipY) * 0.5;
      const sag = (1 - swingBlend) * 18 + Math.sin(time * 7) * 4;

      // Subtle cool symbiote outer rim glow so black tendril pops cleanly off dark skyline
      ctx.beginPath();
      ctx.moveTo(handX, handY);
      ctx.quadraticCurveTo(midX - 8, midY + sag, tipX, tipY);
      ctx.lineWidth = 10;
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
      ctx.lineCap = 'round';
      ctx.stroke();

      // Core obsidian symbiote strand
      ctx.lineWidth = 6.5;
      ctx.strokeStyle = '#090d16';
      ctx.stroke();

      // Crisp metallic-white symbiote sheen along spine
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.82)';
      ctx.stroke();

      // Secondary smooth organic wrap strand (gentle motion, zero jitter)
      ctx.beginPath();
      ctx.moveTo(handX, handY);
      const wave = Math.sin(p * Math.PI * 2) * 14;
      ctx.quadraticCurveTo(midX + wave, midY - 6 + sag * 0.5, tipX + 8, tipY);
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#18181b';
      ctx.stroke();
      ctx.lineWidth = 1.1;
      ctx.strokeStyle = 'rgba(148, 210, 255, 0.55)';
      ctx.stroke();

      // Wrist symbiote launch flare during shoot-out
      if (p < 0.28) {
        const burstAlpha = (1 - p / 0.28) * 0.85;
        ctx.globalAlpha = burstAlpha;
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath();
        ctx.arc(handX, handY, 6 + p * 22, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (player.character === 'kaia') {
      // K-Pop Demon Hunter smooth sweeping neon-purple & cyan crystal-sword crescent slash!
      const slashEase = 1 - Math.pow(1 - Math.min(1, p / 0.72), 3);
      const slashAlpha = p < 0.12 ? p / 0.12 : Math.max(0, (1 - p) / 0.88);
      ctx.globalAlpha = Math.min(1, slashAlpha * 1.15);
      ctx.translate(player.x + 18, player.y - player.height * 0.56);
      ctx.rotate(-0.65 + slashEase * 1.55);

      // Soft magenta-purple outer glow arc
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.35)';
      ctx.lineWidth = 20;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 0, 48, -Math.PI * 0.52, Math.PI * 0.26);
      ctx.stroke();

      // Core neon violet crescent
      ctx.strokeStyle = '#a855f7';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(0, 0, 48, -Math.PI * 0.48, Math.PI * 0.24);
      ctx.stroke();

      // Razor cyan inner blade highlight
      ctx.strokeStyle = '#a5f3fc';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 48, -Math.PI * 0.44, Math.PI * 0.2);
      ctx.stroke();

      // Sparkling gold K-Pop star accent riding the leading tip of the slash
      const tipAng = Math.PI * 0.22;
      ctx.fillStyle = '#fef08a';
      drawStarShape(ctx, Math.cos(tipAng) * 48, Math.sin(tipAng) * 48, 4, 12, 4.5);
      ctx.fill();
    } else {
      // Iconic taut Spider-Man web-sling silk line!
      const midX = (handX + tipX) * 0.5;
      const midY = (handY + tipY) * 0.5;
      const sag = (1 - swingBlend) * 10;

      // Soft silver-white glow halo
      ctx.beginPath();
      ctx.moveTo(handX, handY);
      ctx.quadraticCurveTo(midX, midY + sag, tipX, tipY);
      ctx.lineWidth = 7;
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.24)';
      ctx.lineCap = 'round';
      ctx.stroke();

      // Crisp dark outline + bright silk core
      ctx.lineWidth = 4.6;
      ctx.strokeStyle = 'rgba(9, 13, 22, 0.72)';
      ctx.stroke();

      ctx.lineWidth = 2.6;
      ctx.strokeStyle = '#f8fafc';
      ctx.stroke();

      // Brief crisp "THWIP!" radial web flare at wrist during initial shoot-out
      if (p < 0.26) {
        const burstAlpha = (1 - p / 0.26) * 0.9;
        const burstR = 9 + p * 34;
        ctx.globalAlpha = burstAlpha;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        for (let i = 0; i < 6; i++) {
          const a = (Math.PI * 2 * i) / 6 + 0.3;
          ctx.beginPath();
          ctx.moveTo(handX + Math.cos(a) * 3, handY + Math.sin(a) * 3);
          ctx.lineTo(handX + Math.cos(a) * burstR, handY + Math.sin(a) * burstR);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }

  _drawPlayer(ctx, player, time, partyActive) {
    // Classic Super Mario flashing invulnerability effect
    if (player.invulnTimer > 0 && Math.floor(time * 16) % 2 === 0) {
      ctx.save();
      ctx.globalAlpha = 0.42;
      this._renderHeroInner(ctx, player, time, partyActive);
      ctx.restore();
      return;
    }
    this._renderHeroInner(ctx, player, time, partyActive);
  }

  _renderHeroInner(ctx, player, time, partyActive) {
    if (player.ridingDaisy) {
      this._renderSuperDaisyRider(ctx, player, time, partyActive);
      return;
    }

    ctx.save();
    ctx.translate(player.x, player.y);

    // 1. Grounded metallic-deck contact shadow + subtle cyan deck bounce
    if (player.grounded) {
      ctx.save();
      ctx.fillStyle = 'rgba(4, 7, 16, 0.52)';
      ctx.beginPath();
      ctx.ellipse(0, 1.5, player.width * 0.48, 6.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 2. Non-destructive colored rim-light / glow halo behind untouched character sprite!
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const auraY = -player.height * 0.52;
    const auraR = Math.max(54, player.height * 0.64);
    const heroAura = ctx.createRadialGradient(0, auraY, 6, 0, auraY, auraR);
    if (partyActive) {
      const hue = Math.floor((time * 320) % 360);
      heroAura.addColorStop(0, `hsla(${hue}, 95%, 65%, 0.44)`);
      heroAura.addColorStop(0.55, `hsla(${(hue + 50) % 360}, 95%, 60%, 0.18)`);
      heroAura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    } else if (player.hasSuit) {
      if (player.character === 'kaia') {
        heroAura.addColorStop(0, 'rgba(192, 132, 252, 0.44)');
        heroAura.addColorStop(0.52, 'rgba(56, 189, 248, 0.22)');
        heroAura.addColorStop(1, 'rgba(56, 189, 248, 0)');
      } else if (player.character === 'xavier') {
        heroAura.addColorStop(0, 'rgba(56, 189, 248, 0.42)');
        heroAura.addColorStop(0.55, 'rgba(148, 163, 184, 0.18)');
        heroAura.addColorStop(1, 'rgba(56, 189, 248, 0)');
      } else {
        heroAura.addColorStop(0, 'rgba(244, 63, 94, 0.36)');
        heroAura.addColorStop(0.52, 'rgba(56, 189, 248, 0.20)');
        heroAura.addColorStop(1, 'rgba(56, 189, 248, 0)');
      }
    } else {
      // Soft moonlight sky-cyan halo so regular child likeness pops cleanly off the dark skyline
      heroAura.addColorStop(0, 'rgba(186, 230, 253, 0.34)');
      heroAura.addColorStop(0.55, 'rgba(56, 189, 248, 0.14)');
      heroAura.addColorStop(1, 'rgba(56, 189, 248, 0)');
    }
    ctx.fillStyle = heroAura;
    ctx.beginPath();
    ctx.arc(0, auraY, auraR, 0, Math.PI * 2);
    ctx.fill();

    // 3. Kinetic speed lines / airborne boost sparks (matches neon-arcade energy!)
    if (!player.grounded || player.swingTimer > 0) {
      // Crisp airborne boost sparks + angled jet-streak lines behind/below hero
      ctx.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        const sy = -player.height * (0.24 + i * 0.22);
        const len = 22 + ((i * 9 + Math.floor(time * 24)) % 16);
        const sg = ctx.createLinearGradient(-12, sy, -12 - len, sy + 9);
        sg.addColorStop(0, player.vy < 0 ? 'rgba(253, 224, 71, 0.72)' : 'rgba(125, 211, 252, 0.62)');
        sg.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.strokeStyle = sg;
        ctx.lineWidth = i === 1 ? 2.6 : 1.8;
        ctx.beginPath();
        ctx.moveTo(-12, sy);
        ctx.lineTo(-12 - len, sy + (player.vy < 0 ? 11 : 4));
        ctx.stroke();
      }

      // Warm golden-orange thruster spark embers during upward jump boost
      if (player.vy < 40) {
        for (let k = 0; k < 3; k++) {
          const tSp = (time * 3.4 + k * 0.33) % 1;
          const spX = -14 - tSp * 26 + Math.sin(k * 2.5) * 4;
          const spY = -10 + tSp * 24;
          ctx.globalAlpha = (1 - tSp) * 0.88;
          ctx.fillStyle = k === 0 ? '#fef08a' : '#fb923c';
          ctx.beginPath();
          ctx.arc(spX, spY, (1 - tSp) * 2.8 + 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
    } else {
      // Subtle cyan sprint motion lines trailing heels on rooftop deck
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.32)';
      ctx.lineWidth = 1.8;
      ctx.lineCap = 'round';
      for (let i = 0; i < 2; i++) {
        const ly = -12 - i * 16;
        const offset = (time * 160 + i * 18) % 18;
        ctx.beginPath();
        ctx.moveTo(-18 - offset * 0.3, ly);
        ctx.lineTo(-34 - offset, ly);
        ctx.stroke();
      }
    }
    ctx.restore();

    // Transform glow pop!
    if (player.transformTimer > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = Math.min(1, player.transformTimer * 1.4);
      ctx.fillStyle = player.character === 'xavier' ? '#38bdf8' : player.character === 'kaia' ? '#c084fc' : '#facc15';
      drawStarShape(ctx, 0, -player.height * 0.5, 10, 78, 48);
      ctx.fill();
      ctx.restore();
    }

    // Party rainbow aura ring
    if (partyActive) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = `hsl(${(time * 320) % 360}, 95%, 65%)`;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.ellipse(0, -player.height * 0.5, player.width * 0.74, player.height * 0.58, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Stumble wobble or mid-air spin flip
    if (player.stumbleTimer > 0) {
      ctx.translate(0, -player.height * 0.5);
      ctx.rotate(Math.sin(time * 38) * 0.3);
      ctx.translate(0, player.height * 0.5);
    } else if (player.spinAngle > 0) {
      ctx.translate(0, -player.height * 0.5);
      ctx.rotate(player.spinAngle);
      ctx.translate(0, player.height * 0.5);
    }

    ctx.scale(player.squashX, player.squashY);

    const swingDur = player.swingDuration || 0.5;
    const swingProgress =
      player.swingTimer > 0 ? Math.max(0, Math.min(1, 1 - player.swingTimer / swingDur)) : 0;

    drawHeroCharacter(ctx, {
      character: player.character,
      hasSuit: player.hasSuit,
      runCycle: player.runCycle,
      inAir: !player.grounded,
      swinging: player.swingTimer > 0,
      swingProgress,
      time,
      stumbling: player.stumbleTimer > 0,
      vy: player.vy,
    });

    ctx.restore();
  }

  /**
   * Renders the hero (Xavier, Venom-Xavier, Isaac, or Spider-Isaac) riding
   * astride Flying Super Daisy during the 30-second Dog Bone power-up!
   */
  _renderSuperDaisyRider(ctx, player, time, partyActive) {
    ctx.save();
    ctx.translate(player.x, player.y);

    // Smooth superhero flight pitch based on vertical climb / glide velocity!
    const pitch = Math.max(-0.3, Math.min(0.24, player.vy * 0.00065));
    const hoverBob = Math.sin(time * 8) * 4;
    ctx.translate(0, hoverBob);
    ctx.rotate(pitch);

    // Radiant golden-cyan additive flight aura & crisp wind speed streaks behind Super Daisy / Winston
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const flightAura = ctx.createRadialGradient(0, -48, 10, 0, -48, 86);
    if (partyActive) {
      const hue = Math.floor((time * 320) % 360);
      flightAura.addColorStop(0, `hsla(${hue}, 95%, 65%, 0.48)`);
      flightAura.addColorStop(0.55, `hsla(${(hue + 60) % 360}, 95%, 60%, 0.22)`);
      flightAura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    } else {
      flightAura.addColorStop(0, 'rgba(253, 224, 71, 0.45)');
      flightAura.addColorStop(0.55, 'rgba(56, 189, 248, 0.20)');
      flightAura.addColorStop(1, 'rgba(56, 189, 248, 0)');
    }
    ctx.fillStyle = flightAura;
    ctx.beginPath();
    ctx.arc(0, -48, 86, 0, Math.PI * 2);
    ctx.fill();

    // Crisp luminous air-stream wind lines + golden flight sparks
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const ly = -22 - i * 24;
      const lx = -54 - ((time * 180 + i * 26) % 32);
      const wg = ctx.createLinearGradient(lx, ly, lx - 34, ly);
      wg.addColorStop(0, 'rgba(254, 240, 138, 0.85)');
      wg.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.strokeStyle = wg;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx - 34, ly);
      ctx.stroke();
    }
    ctx.restore();

    // Transform pop starburst when activating or grabbing a suit mid-flight
    if (player.transformTimer > 0) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, player.transformTimer * 1.4);
      ctx.fillStyle = '#facc15';
      drawStarShape(ctx, 0, -56, 10, 82, 50);
      ctx.fill();
      ctx.restore();
    }

    // Authentic 3-layer straddling ride pose (far leg behind dog -> flying dog -> torso & near leg straddling dog's flank!)
    const dogKey = player.character === 'kaia' ? 'winston' : 'daisy';
    const DEG = Math.PI / 180;
    const capeWave = Math.sin(time * 18);
    const tailWag = Math.sin(time * 20);
    const flightBob = Math.sin(time * 9.5) * 2.6;
    const riderBounce = Math.sin(time * 9.5 - 0.65) * 2.8;
    const dogH = dogKey === 'winston' ? 80 : 86;

    const riderRigKey = player.hasSuit
      ? player.character === 'isaac'
        ? 'isaacSpider'
        : player.character === 'kaia'
          ? 'kaiaHero'
          : 'xavierVenom'
      : player.character;
    const riderAtlasKey = RIG_META[riderRigKey] ? RIG_META[riderRigKey].atlasKey : null;
    const hasRiderRig = Boolean(riderAtlasKey && getReadySprite(riderAtlasKey));

    const baseHeroH = player.character === 'isaac' ? 114 : player.character === 'kaia' ? 82 : 96;
    const riderH = baseHeroH * 0.8;
    const isHunterSword = player.character === 'kaia' && player.hasSuit;
    const cheerWave = Math.sin(time * 10.5);

    // Seated straddling angles: near leg draped naturally down dog's flank, front hand gripping collar/neck
    // (or holding Kaia's crystal sword forward), back arm raised joyfully cheering in the breeze!
    const seatedAngles = {
      backLeg: (-18 + cheerWave * 3) * DEG,
      frontLeg: ((player.character === 'isaac' ? 20 : 26) + cheerWave * 3) * DEG,
      frontArm: (isHunterSword ? 6 + cheerWave * 5 : 30 + cheerWave * 3) * DEG,
      backArm: (68 + cheerWave * 14) * DEG,
      body: (10 + cheerWave * 2.5) * DEG,
    };

    const seatX = dogKey === 'winston' ? -10 : -8;
    const seatY =
      (dogKey === 'winston' ? -14 : -16) +
      (player.character === 'isaac' ? 4 : player.character === 'kaia' ? -4 : 0) +
      riderBounce;
    const riderLean = 0.12 + Math.max(-0.08, Math.min(0.08, player.vy * 0.00018));

    // LAYER 1 (Behind dog): Rider's far-side leg tucked behind Daisy / Winston's back!
    if (hasRiderRig) {
      ctx.save();
      ctx.translate(seatX, seatY);
      ctx.rotate(riderLean);
      drawArticulatedRig(ctx, riderRigKey, riderH, seatedAngles, ['backLeg']);
      ctx.restore();
    }

    // LAYER 2 (Middle): SUPER FLYING DAISY / SUPER FLYING WINSTON in Superman flight pose!
    const dogLegWave = Math.sin(time * 12) * 3.5;
    const flightAngles = {
      backLegNear: (12 + dogLegWave) * DEG,
      backLegFar: (8 - dogLegWave * 0.6) * DEG,
      frontLegNear: (-14 - dogLegWave) * DEG,
      frontLegFar: (-10 + dogLegWave * 0.6) * DEG,
      tail: tailWag * 16 * DEG,
      cape: (-12 + capeWave * 15) * DEG,
      body: Math.sin(time * 9.5) * 2 * DEG,
    };

    ctx.save();
    ctx.translate(0, flightBob);
    ctx.scale(player.squashX, player.squashY);
    if (!drawArticulatedRig(ctx, dogKey, dogH, flightAngles)) {
      const dogImg = getReadySprite(dogKey);
      if (dogImg) {
        const dw = dogH * (dogImg.naturalWidth / dogImg.naturalHeight);
        ctx.drawImage(dogImg, -dw * 0.5, -dogH, dw, dogH);
      } else {
        drawDaisySprite(ctx, 0, 0, time * 8, time * 18, true, true, player.vy, dogKey);
      }
    }

    // Golden superhero flying saddle-strap & collar rein (anchors rider cleanly onto dog's back!)
    ctx.save();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    // Saddle blanket curve on dog's back
    ctx.fillStyle = player.character === 'kaia' ? '#a855f7' : '#facc15';
    ctx.beginPath();
    ctx.ellipse(seatX + 4, dogKey === 'winston' ? -40 : -44, 15, 7, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Glowing collar rein leading from dog's collar up to the rider's gripping hand
    if (!isHunterSword) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.moveTo(dogKey === 'winston' ? 16 : 18, dogKey === 'winston' ? -44 : -48);
      ctx.quadraticCurveTo(8, -50, seatX + 20, seatY - riderH * 0.42);
      ctx.stroke();
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore();

    // LAYER 3 (In front of dog's back!): Rider seated squarely on the saddle with near leg straddling dog's flank!
    ctx.save();
    ctx.translate(seatX, seatY);
    ctx.rotate(riderLean);
    if (hasRiderRig) {
      // Draw frontArm (holding collar/sword), body (seated torso + head), frontLeg (straddling dog's flank!), and cheering backArm!
      drawArticulatedRig(ctx, riderRigKey, riderH, seatedAngles, ['frontArm', 'backArm', 'body', 'frontLeg']);
    } else {
      ctx.scale(0.8, 0.8);
      drawHeroCharacter(ctx, {
        character: player.character,
        hasSuit: player.hasSuit,
        runCycle: time * 2,
        inAir: true,
        swinging: false,
        time,
        stumbling: false,
        vy: -160,
        riding: true,
      });
    }
    ctx.restore();

    ctx.restore();
  }

  _drawParticle(ctx, p) {
    const alpha = Math.max(0, p.life / p.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);

    if (p.shape === 'star') {
      // Soft additive neon spark glow behind pickup stars (zero shadowBlur!)
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = alpha * 0.42;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 1.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = p.color;
      drawStarShape(ctx, 0, 0, 5, p.size, p.size * 0.48);
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#050812';
      ctx.stroke();
    } else if (p.shape === 'confetti') {
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size * 0.65, -p.size * 0.35, p.size * 1.3, p.size * 0.7);
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = '#050812';
      ctx.strokeRect(-p.size * 0.65, -p.size * 0.35, p.size * 1.3, p.size * 0.7);
    } else if (p.shape === 'goo') {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.65, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = p.color === '#ffffff' ? '#050812' : '#3f3f46';
      ctx.stroke();
    } else if (p.shape === 'web') {
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-p.size, 0);
      ctx.lineTo(p.size, 0);
      ctx.moveTo(0, -p.size);
      ctx.lineTo(0, p.size);
      ctx.stroke();
    } else {
      // Crisp glowing spark dot with bright core
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = alpha * 0.45;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 1.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  _drawTapRipple(ctx, r) {
    const progress = 1 - r.life / r.maxLife;
    const radius = 14 + progress * 58;
    const alpha = Math.max(0, 1 - progress);

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = alpha * 0.85;
    ctx.strokeStyle = r.color;
    ctx.lineWidth = 4.5 * (1 - progress * 0.5);
    ctx.beginPath();
    ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(r.x, r.y, radius * 0.62, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  _drawComicPopup(ctx, pop) {
    const progress = 1 - pop.life / pop.maxLife;
    const scale = progress < 0.16 ? 0.68 + (progress / 0.16) * 0.36 : 1.04 - progress * 0.1;
    const alpha = progress > 0.68 ? (1 - progress) / 0.32 : 1;

    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.translate(pop.x, pop.y);
    ctx.scale(scale, scale);
    // Sharp kinetic comic skew
    ctx.transform(1, 0, -0.14, 1, 0, 0);

    ctx.font = 'italic 900 22px "Barlow Condensed", Impact, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const textW = Math.max(70, ctx.measureText(pop.text).width + 26);
    const pillH = 29;

    // Offset hard dark comic shadow
    ctx.fillStyle = 'rgba(4, 7, 14, 0.78)';
    roundRect(ctx, -textW * 0.5 + 3, -12, textW, pillH, 9);
    ctx.fill();

    // Main arcade pill fill with crisp dark comic outline
    ctx.fillStyle = pop.bgColor;
    ctx.strokeStyle = '#050812';
    ctx.lineWidth = 2.6;
    roundRect(ctx, -textW * 0.5, -15, textW, pillH, 9);
    ctx.fill();
    ctx.stroke();

    // Luminous inner top sheen + rim accent
    ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
    roundRect(ctx, -textW * 0.5 + 4, -13, textW - 8, 5, 3);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.32)';
    ctx.lineWidth = 1.1;
    roundRect(ctx, -textW * 0.5 + 1.5, -13.5, textW - 3, pillH - 3, 7.5);
    ctx.stroke();

    ctx.fillStyle = pop.textColor;
    ctx.fillText(pop.text, 0, -0.5);
    ctx.restore();
  }
}

/* ==========================================================================
   Shared Character & Icon Vector Art (Used in Game, Start Cards & HUD)
   ========================================================================== */

export function drawHeroCharacter(ctx, opts) {
  const {
    character,
    hasSuit,
    runCycle,
    inAir,
    swinging,
    swingProgress = 0,
    time = 0,
    stumbling = false,
    vy = 0,
    riding = false,
  } = opts;

  // Exact child sprite heights — zero scale change when putting on superhero suits!
  // Kaia (1.5yo) = 82px < Xavier (4yo) = 96px < Issac (7yo) = 114px
  const targetH = character === 'isaac' ? 114 : character === 'kaia' ? 82 : 96;

  if (hasSuit) {
    const rigKey =
      character === 'isaac' ? 'isaacSpider' : character === 'kaia' ? 'kaiaHero' : 'xavierVenom';
    const atlasKey =
      character === 'isaac' ? 'isaacSpiderRig' : character === 'kaia' ? 'kaiaHeroRig' : 'xavierVenomRig';
    if (getReadySprite(atlasKey)) {
      drawAnimatedBoySprite(
        ctx,
        rigKey,
        null,
        targetH,
        runCycle,
        inAir,
        vy,
        stumbling,
        time,
        {
          isIsaac: character === 'isaac',
          swinging,
          swingProgress,
          isKaiaHunter: character === 'kaia',
          venomTendrils: character === 'xavier' && !riding,
        }
      );
      return;
    }

    // Safe 1:1 child-scale fallback while suited rig PNG finishes loading
    if (character === 'xavier') {
      drawVenomXavier(ctx, runCycle, inAir, swinging, time);
    } else {
      drawSpiderIsaac(ctx, runCycle, inAir, swinging);
    }
    return;
  }

  // Normal child form: prefer articulated rig (moving arms & legs!), fallback to full PNG
  const rigAtlasKey =
    character === 'isaac' ? 'isaacRig' : character === 'kaia' ? 'kaiaRig' : 'xavierRig';
  const hasRig = Boolean(getReadySprite(rigAtlasKey));
  const spriteImg = getReadySprite(character);
  if (hasRig || spriteImg) {
    drawAnimatedBoySprite(ctx, character, spriteImg, targetH, runCycle, inAir, vy, stumbling, time, {
      isIsaac: character === 'isaac',
      swinging: false,
      venomTendrils: false,
    });
    return;
  }

  // Safe fallback while PNG sprites finish loading
  if (character === 'isaac') {
    drawBoyIsaac(ctx, runCycle, inAir, stumbling);
  } else {
    drawBoyXavier(ctx, runCycle, inAir, stumbling);
  }
}

/**
 * Brings Xavier, Issac, and Kaia's child sprites (both regular and suited)
 * to life with real swinging arms & pumping legs via their articulated cutout rigs, plus running
 * bob, jump pitch, smooth pendulum swing reach, and stumble wobble.
 */
function drawAnimatedBoySprite(
  ctx,
  rigKey,
  fallbackImg,
  targetH,
  runCycle,
  inAir,
  vy,
  stumbling,
  time,
  extra = {}
) {
  const {
    isIsaac = rigKey === 'isaac',
    swinging = false,
    swingProgress = 0,
    isKaiaHunter = rigKey === 'kaiaHero',
    venomTendrils = false,
  } = extra;
  ctx.save();

  // Playful wriggling black symbiote tendrils behind Venom-suited Xavier
  if (venomTendrils) {
    for (let i = 0; i < 3; i++) {
      const wave = Math.sin(time * 9 + i * 2.1) * 5;
      ctx.beginPath();
      ctx.moveTo(-10, -52 + i * 7);
      ctx.quadraticCurveTo(-26, -60 + i * 8 + wave, -42, -50 + i * 9 - wave * 0.6);
      ctx.lineWidth = 4.2 - i * 0.6;
      ctx.strokeStyle = '#0d0f18';
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  }

  let bobY = 0;
  let sx = 1;
  let sy = 1;
  let tilt = 0;

  const DEG = Math.PI / 180;
  let angles = { backLeg: 0, frontLeg: 0, backArm: 0, frontArm: 0, body: 0 };

  if (stumbling) {
    // Goofy rubber wobble/tilt + flailing arms/legs on stumble
    const w = Math.sin(time * 32);
    tilt = w * 0.14;
    sx = 1 + Math.sin(time * 26) * 0.07;
    sy = 1 - Math.sin(time * 26) * 0.07;
    angles = {
      backLeg: (-28 + w * 28) * DEG,
      frontLeg: (22 - w * 28) * DEG,
      backArm: (-24 - w * 32) * DEG,
      frontArm: (18 + w * 30) * DEG,
      body: w * 4 * DEG,
    };
  } else if (inAir && swinging) {
    // Smooth eased full-body superhero swing / sword-slash choreography (zero joint snap!)
    const p = Math.max(0, Math.min(1, swingProgress));
    const blend = Math.sin(p * Math.PI); // 0 -> 1 -> 0 smooth bell curve

    if (isKaiaHunter) {
      // K-Pop Demon Hunter smooth crystal-sword crescent slash arc!
      const slashEase = 1 - Math.pow(1 - Math.min(1, p / 0.78), 3);
      tilt = (-0.14 + slashEase * 0.3) * blend;
      sx = 1 + blend * 0.04;
      sy = 1 - blend * 0.025;
      angles = {
        backLeg: (16 * blend) * DEG,
        frontLeg: (-18 * blend) * DEG,
        backArm: (24 * blend) * DEG,
        // Crystal sword raises overhead (-26°) then sweeps smoothly forward (+42°)
        frontArm: (-26 + slashEase * 68) * blend * DEG,
        body: (-3 + slashEase * 8) * blend * DEG,
      };
    } else {
      // Classic Spider-Man / Venom pendulum web-swing arc!
      // Body leans smoothly back into the catch (-0.20 rad) then vaults cleanly forward (+0.16 rad)
      tilt = (-0.2 + p * 0.36) * Math.min(1, blend * 1.25);
      sx = 1 - blend * 0.035;
      sy = 1 + blend * 0.05;
      angles = {
        backLeg: (18 * blend) * DEG,
        frontLeg: (-22 * blend) * DEG,
        backArm: (24 * blend) * DEG,
        // Front arm reaches cleanly up toward the web/tendril line with seamless shoulder
        frontArm: (-46 * blend) * DEG,
        body: (-4 + p * 8) * blend * DEG,
      };
    }
  } else if (inAir) {
    // Heroic mid-air leap pose: legs stride wide & arms reach up enthusiastically!
    tilt = Math.max(-0.18, Math.min(0.14, vy * 0.00022));
    const stretch = Math.min(0.08, Math.abs(vy) * 0.00008);
    sx = 1 - stretch * 0.65;
    sy = 1 + stretch;
    const rise = vy < 0 ? 1 : 0.35;
    angles = {
      backLeg: (-8 * (1 - rise)) * DEG,
      frontLeg: (-6 * rise + 14 * (1 - rise)) * DEG,
      backArm: (-14 * rise) * DEG,
      frontArm: (-10 * rise + 16 * (1 - rise)) * DEG,
      body: -3 * rise * DEG,
    };
  } else {
    // Full animated running cycle: legs scissor-stride & arms pump in opposite phase!
    const s = Math.sin(runCycle * 1.15);
    const t = (1 - s) * 0.5; // 0 at original stride pose, 1 at opposite scissor stride
    bobY = -Math.abs(Math.cos(runCycle * 1.15)) * 7.5;
    const bounceWave = Math.cos(runCycle * 2.3);
    sx = 1 + bounceWave * 0.04;
    sy = 1 - bounceWave * 0.04;
    tilt = 0.025 + s * 0.04;

    angles = {
      backLeg: -t * 54 * DEG,
      frontLeg: t * (isIsaac ? 50 : 52) * DEG,
      backArm: -t * (isIsaac ? 48 : 42) * DEG,
      frontArm: t * (isIsaac ? 42 : 48) * DEG,
      body: s * 3.0 * DEG,
    };
  }

  // Pivot around feet so shoes kiss the rooftop surface cleanly (+2px cancels 2px PNG margin)
  ctx.translate(0, bobY + 2);
  ctx.rotate(tilt);
  ctx.scale(sx, sy);

  if (!drawArticulatedRig(ctx, rigKey, targetH, angles) && fallbackImg) {
    const targetW = targetH * (fallbackImg.naturalWidth / fallbackImg.naturalHeight);
    ctx.drawImage(fallbackImg, -targetW * 0.5, -targetH, targetW, targetH);
  }

  ctx.restore();
}

/**
 * Xavier (4 years old): Shorter sprite, tousled wavy brown hair,
 * red/white/green sporty jersey, big joyful smile!
 */
function drawBoyXavier(ctx, runCycle, inAir, stumbling) {
  const stride = inAir ? 0.85 : Math.sin(runCycle);
  const armSwing = inAir ? -1.0 : Math.sin(runCycle + Math.PI);
  const bob = inAir ? 0 : Math.abs(Math.cos(runCycle)) * -4;

  ctx.save();
  ctx.translate(0, bob);
  ctx.lineWidth = 3.2;
  ctx.strokeStyle = INK;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Back leg
  drawLimb(ctx, -4, -24, -4 - stride * 12, -5, 9, '#f1c29b');
  drawSneaker(ctx, -4 - stride * 12, -4, '#ef4444', '#ffffff');

  // Back arm
  drawLimb(ctx, 2, -46, 2 + armSwing * 13, -31, 7.5, '#f1c29b');

  // Sporty shorts (forest green)
  ctx.fillStyle = '#15803d';
  roundRect(ctx, -13, -29, 26, 13, 5);
  ctx.fill();
  ctx.stroke();

  // Front leg
  drawLimb(ctx, 4, -24, 4 + stride * 13, -5, 9, '#f1c29b');
  drawSneaker(ctx, 4 + stride * 13, -4, '#ef4444', '#ffffff');

  // Red / White / Green sporty jersey!
  ctx.fillStyle = '#ffffff';
  roundRect(ctx, -14, -52, 28, 26, 8);
  ctx.fill();

  // Top red stripe
  ctx.save();
  ctx.beginPath();
  roundRect(ctx, -14, -52, 28, 26, 8);
  ctx.clip();
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(-15, -52, 30, 9);
  // Bottom green stripe
  ctx.fillStyle = '#22c55e';
  ctx.fillRect(-15, -35, 30, 10);
  // Cute number "4" on white center band
  ctx.fillStyle = INK;
  ctx.font = '700 10px Fredoka, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('4', 2, -38.5);
  ctx.restore();

  // Re-stroke torso outline
  roundRect(ctx, -14, -52, 28, 26, 8);
  ctx.stroke();

  // Front arm (with red sporty sleeve)
  drawLimb(ctx, -2, -46, -2 - armSwing * 14, -31, 7.5, '#f1c29b');
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(-2, -46, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cute round 4-year-old head
  ctx.fillStyle = '#f8cfa9';
  ctx.beginPath();
  ctx.arc(1, -64, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Tousled wavy brown hair! (Layered playful curls)
  ctx.fillStyle = '#6b3e26';
  ctx.beginPath();
  ctx.moveTo(-16, -63);
  ctx.quadraticCurveTo(-19, -78, -8, -81);
  ctx.quadraticCurveTo(-2, -88, 6, -81);
  ctx.quadraticCurveTo(16, -86, 18, -73);
  ctx.quadraticCurveTo(22, -68, 15, -64);
  ctx.quadraticCurveTo(10, -72, 2, -71);
  ctx.quadraticCurveTo(-5, -75, -10, -68);
  ctx.quadraticCurveTo(-14, -67, -16, -63);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Extra tousled wave curl highlight
  ctx.strokeStyle = '#9a5b38';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -76, 6, Math.PI * 1.1, Math.PI * 1.85);
  ctx.stroke();

  // Expressive face (facing right)
  ctx.fillStyle = INK;
  if (stumbling) {
    // Goofy dizzy squint
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(4, -65);
    ctx.lineTo(9, -62);
    ctx.lineTo(4, -59);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(7, -64, 2.7, 0, Math.PI * 2);
    ctx.arc(14, -64, 2.4, 0, Math.PI * 2);
    ctx.fill();
    // Eye sparkle
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(7.8, -65, 1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rosy cheek + big birthday grin
  ctx.fillStyle = 'rgba(244, 63, 94, 0.35)';
  ctx.beginPath();
  ctx.ellipse(3, -58, 3.5, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(9, -58, 5, 0.15, Math.PI * 0.85);
  ctx.stroke();

  ctx.restore();
}

/**
 * Powerful Venom-Xavier: Hulking muscular 90s comic/arcade Venom inspired by the
 * user's reference — deep blue-black symbiote with slate-indigo muscle highlights,
 * broad shoulders, huge wrapping white chest spider, white square hand patches,
 * sweeping white eyes, red fang-lined mouth, and 2-segment pumping arms & legs!
 */
function drawVenomXavier(ctx, runCycle, inAir, swinging, time) {
  const phase = runCycle * 1.15;
  const bob = inAir ? -3 : -Math.abs(Math.cos(phase)) * 6.5;
  const lean = inAir ? -0.08 : 0.1 + Math.sin(phase) * 0.04;

  const V_OUTLINE = '#05060a';
  const V_BASE = '#0d0f18';
  const V_MUSCLE = '#252a45';
  const V_HIGHLIGHT = '#3f4770';

  // Helper for a muscular 2-segment Venom leg (thigh -> knee -> calf -> foot)
  const drawVenomLeg = (hipX, hipY, stridePhase, isFront) => {
    let thighAng;
    let kneeBend;
    if (inAir) {
      thighAng = isFront ? -0.78 : 0.55;
      kneeBend = isFront ? 1.15 : 0.65;
    } else {
      const s = Math.sin(stridePhase);
      const c = Math.cos(stridePhase);
      thighAng = s * 0.72;
      // Knee bends naturally during recovery swing and straightens on push-off
      kneeBend = Math.max(0.16, 0.52 - c * 0.45 + (s < 0 ? 0.3 : 0));
    }

    const thighLen = 20;
    const calfLen = 19;
    const kx = hipX + Math.sin(thighAng) * thighLen;
    const ky = hipY + Math.cos(thighAng) * thighLen;
    const calfAng = thighAng - kneeBend;
    const ax = kx + Math.sin(calfAng) * calfLen;
    const ay = ky + Math.cos(calfAng) * calfLen;

    const baseFill = isFront ? V_BASE : '#08090f';
    const muscleFill = isFront ? V_MUSCLE : '#1a1e33';

    // Muscular quad / thigh
    drawArticulatedMuscleSegment(ctx, hipX, hipY, kx, ky, 13.5, baseFill, muscleFill, V_OUTLINE);
    // Muscular calf
    drawArticulatedMuscleSegment(ctx, kx, ky, ax, ay, 10.5, baseFill, muscleFill, V_OUTLINE);

    // Powerful foot
    ctx.save();
    ctx.translate(ax, ay);
    ctx.rotate(-calfAng * 0.35);
    ctx.fillStyle = baseFill;
    ctx.strokeStyle = V_OUTLINE;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(5, 2, 10.5, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = muscleFill;
    ctx.beginPath();
    ctx.ellipse(3, 0, 5.5, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  // Helper for a bulging 2-segment Venom arm (deltoid/bicep -> elbow -> forearm -> fist w/ white patch!)
  const drawVenomArm = (shX, shY, armPhase, isFront, reachSwing = false) => {
    let upperAng;
    let elbowBend;
    if (reachSwing) {
      upperAng = -2.25;
      elbowBend = 0.28;
    } else if (inAir) {
      upperAng = isFront ? -0.95 : 0.72;
      elbowBend = 0.85;
    } else {
      const s = Math.sin(armPhase);
      upperAng = s * 0.78;
      elbowBend = 0.72 + Math.max(0, -s) * 0.45;
    }

    const upperLen = 18;
    const foreLen = 17;
    const ex = shX + Math.sin(upperAng) * upperLen;
    const ey = shY + Math.cos(upperAng) * upperLen;
    const foreAng = upperAng + elbowBend;
    const fx = ex + Math.sin(foreAng) * foreLen;
    const fy = ey + Math.cos(foreAng) * foreLen;

    const baseFill = isFront ? V_BASE : '#08090f';
    const muscleFill = isFront ? V_MUSCLE : '#1a1e33';

    // Bulging deltoid cap
    ctx.fillStyle = baseFill;
    ctx.strokeStyle = V_OUTLINE;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(shX, shY, 10.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isFront ? V_HIGHLIGHT : muscleFill;
    ctx.beginPath();
    ctx.arc(shX - 2.5, shY - 3, 4.8, 0, Math.PI * 2);
    ctx.fill();

    // Thick bicep & forearm
    drawArticulatedMuscleSegment(ctx, shX, shY, ex, ey, 11.5, baseFill, muscleFill, V_OUTLINE);
    drawArticulatedMuscleSegment(ctx, ex, ey, fx, fy, 10.5, baseFill, muscleFill, V_OUTLINE);

    // Powerful clenched Venom fist + iconic WHITE SQUARE hand patch!
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(-foreAng * 0.4);
    ctx.fillStyle = baseFill;
    ctx.strokeStyle = V_OUTLINE;
    ctx.lineWidth = 2.8;
    roundRect(ctx, -7.5, -7, 15, 14, 5);
    ctx.fill();
    ctx.stroke();
    // Iconic white web-shooter square on back of hand (as in reference!)
    ctx.fillStyle = '#ffffff';
    roundRect(ctx, -3.5, -3.5, 7, 6.2, 1.5);
    ctx.fill();
    ctx.restore();
  };

  ctx.save();
  ctx.translate(0, bob);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Wriggling animated symbiote tendrils streaming behind shoulders
  for (let i = 0; i < 3; i++) {
    const wave = Math.sin(time * 13 + i * 2.1) * 9;
    ctx.beginPath();
    ctx.moveTo(-14, -64 + i * 8);
    ctx.quadraticCurveTo(-34, -74 + i * 9 + wave, -50, -62 + i * 11 - wave * 0.6);
    ctx.lineWidth = 5.5 - i * 0.8;
    ctx.strokeStyle = V_BASE;
    ctx.stroke();
    if (i === 0) {
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = V_HIGHLIGHT;
      ctx.stroke();
    }
  }

  // Far (back) arm & far (back) leg behind torso
  drawVenomArm(15, -67, phase + Math.PI, false, swinging);
  drawVenomLeg(-6, -37, phase + Math.PI, false);

  // Near (front) leg
  drawVenomLeg(6, -37, phase, true);

  // Hulking Muscular V-Tapered Venom Torso (slight dynamic running lean)
  ctx.save();
  ctx.translate(0, -37);
  ctx.rotate(lean);
  ctx.translate(0, 37);

  ctx.fillStyle = V_BASE;
  ctx.strokeStyle = V_OUTLINE;
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  // Massive broad traps & shoulders tapering to muscular waist
  ctx.moveTo(-25, -71);
  ctx.quadraticCurveTo(-14, -82, 0, -82);
  ctx.quadraticCurveTo(16, -82, 24, -70);
  ctx.quadraticCurveTo(22, -52, 14, -36);
  ctx.lineTo(-14, -36);
  ctx.quadraticCurveTo(-22, -52, -25, -71);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Slate-indigo muscular chest, traps & ab sculpting (classic 90s arcade shading!)
  ctx.fillStyle = V_MUSCLE;
  ctx.beginPath();
  ctx.ellipse(-12, -66, 9, 8, -0.2, 0, Math.PI * 2);
  ctx.ellipse(10, -66, 9, 8, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = V_HIGHLIGHT;
  ctx.beginPath();
  ctx.ellipse(-15, -69, 5, 3.5, -0.35, 0, Math.PI * 2);
  ctx.ellipse(-11, -46, 3.5, 6, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // CLASSIC HUGE WHITE VENOM SPIDER EMBLEM wrapping across chest & ribs!
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.2;
  // Spider central head + bold diamond-pointed abdomen
  ctx.beginPath();
  ctx.ellipse(2, -61, 6, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(2, -59);
  ctx.lineTo(9, -51);
  ctx.lineTo(2, -39);
  ctx.lineTo(-5, -51);
  ctx.closePath();
  ctx.fill();
  // Four sweeping pairs of white spider legs wrapping over pecs & ribs!
  for (const side of [-1, 1]) {
    ctx.beginPath();
    // Top pair up toward shoulders
    ctx.moveTo(2 + side * 4, -63);
    ctx.lineTo(2 + side * 12, -70);
    ctx.lineTo(2 + side * 19, -66);
    // Upper-mid pair sweeping wide across pecs
    ctx.moveTo(2 + side * 5, -60);
    ctx.lineTo(2 + side * 15, -62);
    ctx.lineTo(2 + side * 21, -55);
    // Lower-mid pair wrapping around ribs
    ctx.moveTo(2 + side * 5, -56);
    ctx.lineTo(2 + side * 14, -55);
    ctx.lineTo(2 + side * 18, -47);
    // Bottom pair down along waist
    ctx.moveTo(2 + side * 4, -52);
    ctx.lineTo(2 + side * 11, -47);
    ctx.lineTo(2 + side * 14, -40);
    ctx.stroke();
  }

  // Sleek Hulking Venom Head nestled into massive traps!
  ctx.fillStyle = V_BASE;
  ctx.strokeStyle = V_OUTLINE;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.ellipse(4, -85, 16.5, 17.5, 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Indigo brow & crown highlight
  ctx.fillStyle = V_HIGHLIGHT;
  ctx.beginPath();
  ctx.ellipse(-2, -94, 7, 3.8, -0.35, 0, Math.PI * 2);
  ctx.fill();

  // Iconic Sweeping Jagged WHITE Venom Eyes (matching reference!)
  ctx.fillStyle = '#ffffff';
  // Left/inner sweeping eye
  ctx.beginPath();
  ctx.moveTo(-4, -93);
  ctx.quadraticCurveTo(4, -97, 9, -86);
  ctx.quadraticCurveTo(1, -85, -4, -93);
  ctx.closePath();
  ctx.fill();
  // Right/outer sweeping eye
  ctx.beginPath();
  ctx.moveTo(20, -93);
  ctx.quadraticCurveTo(15, -96, 12, -86);
  ctx.quadraticCurveTo(18, -86, 20, -93);
  ctx.closePath();
  ctx.fill();

  // Classic Wide RED Venom Mouth lined with crisp WHITE jagged teeth!
  ctx.fillStyle = '#dc2626';
  ctx.strokeStyle = V_OUTLINE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-2, -80);
  ctx.quadraticCurveTo(10, -82, 20, -80);
  ctx.quadraticCurveTo(21, -72, 16, -70);
  ctx.quadraticCurveTo(8, -69, -1, -72);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Upper & lower jagged white Venom teeth!
  ctx.fillStyle = '#ffffff';
  // Upper fangs
  ctx.beginPath();
  ctx.moveTo(-1, -80);
  ctx.lineTo(2, -75);
  ctx.lineTo(5, -80);
  ctx.lineTo(8.5, -74.5);
  ctx.lineTo(12, -80);
  ctx.lineTo(15.5, -75);
  ctx.lineTo(19, -80);
  ctx.closePath();
  ctx.fill();
  // Lower fangs
  ctx.beginPath();
  ctx.moveTo(0, -72);
  ctx.lineTo(3.5, -76);
  ctx.lineTo(7, -71);
  ctx.lineTo(10.5, -75.5);
  ctx.lineTo(14, -71);
  ctx.lineTo(17.5, -75.5);
  ctx.lineTo(19, -71.5);
  ctx.closePath();
  ctx.fill();

  ctx.restore(); // end torso lean

  // Near (front) massive muscular arm pumping in front of torso
  drawVenomArm(-14, -67, phase, true, false);

  ctx.restore();
}

/**
 * Helper to draw a sculpted, shaded comic-book muscular limb segment.
 */
function drawArticulatedMuscleSegment(ctx, x1, y1, x2, y2, thickness, baseColor, muscleColor, outlineColor) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineWidth = thickness + 5.5;
  ctx.strokeStyle = outlineColor;
  ctx.stroke();

  ctx.lineWidth = thickness;
  ctx.strokeStyle = baseColor;
  ctx.stroke();

  // Offset muscle highlight along the leading edge
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * (thickness * 0.22);
  const ny = (dx / len) * (thickness * 0.22);
  ctx.beginPath();
  ctx.moveTo(x1 + nx, y1 + ny);
  ctx.lineTo(x2 + nx, y2 + ny);
  ctx.lineWidth = thickness * 0.36;
  ctx.strokeStyle = muscleColor;
  ctx.stroke();
}

/**
 * Isaac (7 years old): Noticeably taller older brother sprite,
 * cool sporty blue/white/red athletic outfit & energetic hair!
 */
function drawBoyIsaac(ctx, runCycle, inAir, stumbling) {
  const stride = inAir ? 0.9 : Math.sin(runCycle);
  const armSwing = inAir ? -1.0 : Math.sin(runCycle + Math.PI);
  const bob = inAir ? 0 : Math.abs(Math.cos(runCycle)) * -5;

  ctx.save();
  ctx.translate(0, bob);
  ctx.lineWidth = 3.2;
  ctx.strokeStyle = INK;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Taller legs (7-year-old proportions!)
  drawLimb(ctx, -4, -34, -5 - stride * 16, -6, 9.5, '#f1c29b');
  drawSneaker(ctx, -5 - stride * 16, -5, '#2563eb', '#ffffff');

  // Back arm
  drawLimb(ctx, 2, -62, 4 + armSwing * 16, -42, 8, '#f1c29b');

  // Sporty navy shorts
  ctx.fillStyle = '#1e3a8a';
  roundRect(ctx, -14, -40, 28, 16, 5);
  ctx.fill();
  ctx.stroke();

  // Front leg
  drawLimb(ctx, 4, -34, 5 + stride * 16, -6, 9.5, '#f1c29b');
  drawSneaker(ctx, 5 + stride * 16, -5, '#2563eb', '#ffffff');

  // Sporty blue & white jersey with red athletic stripe
  ctx.fillStyle = '#2563eb';
  roundRect(ctx, -15, -68, 30, 31, 8);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  roundRect(ctx, -15, -68, 30, 31, 8);
  ctx.clip();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-16, -57, 32, 11);
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(-16, -46, 32, 5);
  ctx.fillStyle = '#1e3a8a';
  ctx.font = '700 10px Fredoka, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('7', 2, -51.5);
  ctx.restore();

  roundRect(ctx, -15, -68, 30, 31, 8);
  ctx.stroke();

  // Front arm
  drawLimb(ctx, -2, -62, -4 - armSwing * 16, -42, 8, '#f1c29b');
  ctx.fillStyle = '#2563eb';
  ctx.beginPath();
  ctx.arc(-2, -62, 6.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Head (positioned higher for taller 7yo look)
  ctx.fillStyle = '#f8cfa9';
  ctx.beginPath();
  ctx.arc(1, -82, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cool sporty spiky/swept brown hair
  ctx.fillStyle = '#4a2c1d';
  ctx.beginPath();
  ctx.moveTo(-16, -81);
  ctx.quadraticCurveTo(-18, -97, -6, -98);
  ctx.lineTo(1, -104);
  ctx.lineTo(7, -97);
  ctx.lineTo(15, -101);
  ctx.quadraticCurveTo(20, -90, 15, -84);
  ctx.quadraticCurveTo(6, -90, -8, -88);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Confident big-brother eyes & smile
  ctx.fillStyle = INK;
  if (stumbling) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(4, -83);
    ctx.lineTo(9, -80);
    ctx.lineTo(4, -77);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(7, -82, 2.6, 0, Math.PI * 2);
    ctx.arc(14, -82, 2.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(7.8, -83, 1, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(9, -76, 5, 0.1, Math.PI * 0.8);
  ctx.stroke();

  ctx.restore();
}

/**
 * Spider-Isaac: Classic Red & Blue Spider-Man suit with crisp web lines,
 * expressive white lenses, chest spider emblem, and 2-segment pumping legs & arms!
 */
function drawSpiderIsaac(ctx, runCycle, inAir, swinging) {
  const phase = runCycle * 1.15;
  const bob = inAir ? -3 : -Math.abs(Math.cos(phase)) * 6;
  const lean = inAir ? -0.1 : 0.1 + Math.sin(phase) * 0.04;

  const drawSpideyLeg = (hipX, hipY, stridePhase, isFront) => {
    let thighAng;
    let kneeBend;
    if (inAir) {
      thighAng = isFront ? -0.88 : 0.62;
      kneeBend = isFront ? 1.25 : 0.72;
    } else {
      const s = Math.sin(stridePhase);
      const c = Math.cos(stridePhase);
      thighAng = s * 0.74;
      kneeBend = Math.max(0.18, 0.56 - c * 0.45 + (s < 0 ? 0.34 : 0));
    }

    const thighLen = 19;
    const calfLen = 19;
    const kx = hipX + Math.sin(thighAng) * thighLen;
    const ky = hipY + Math.cos(thighAng) * thighLen;
    const calfAng = thighAng - kneeBend;
    const ax = kx + Math.sin(calfAng) * calfLen;
    const ay = ky + Math.cos(calfAng) * calfLen;

    const blueCol = isFront ? '#2563eb' : '#1d4ed8';
    const redCol = isFront ? '#ef4444' : '#dc2626';

    // Blue thigh -> Red Spider-boot shin!
    drawLimb(ctx, hipX, hipY, kx, ky, 10, blueCol);
    drawLimb(ctx, kx, ky, ax, ay, 8.8, redCol);
    drawSneaker(ctx, ax, ay, redCol, redCol);
  };

  const drawSpideyArm = (shX, shY, armPhase, isFront, reachSwing = false) => {
    let upperAng;
    let elbowBend;
    if (reachSwing) {
      upperAng = -2.25;
      elbowBend = 0.25;
    } else if (inAir) {
      upperAng = isFront ? -1.0 : 0.75;
      elbowBend = 0.88;
    } else {
      const s = Math.sin(armPhase);
      upperAng = s * 0.78;
      elbowBend = 0.78 + Math.max(0, -s) * 0.45;
    }

    const upperLen = 15;
    const foreLen = 14;
    const ex = shX + Math.sin(upperAng) * upperLen;
    const ey = shY + Math.cos(upperAng) * upperLen;
    const foreAng = upperAng + elbowBend;
    const fx = ex + Math.sin(foreAng) * foreLen;
    const fy = ey + Math.cos(foreAng) * foreLen;

    const upperCol = isFront ? '#2563eb' : '#1d4ed8';
    const gloveCol = isFront ? '#ef4444' : '#dc2626';

    drawLimb(ctx, shX, shY, ex, ey, 8, upperCol);
    drawLimb(ctx, ex, ey, fx, fy, 7.6, gloveCol);
  };

  ctx.save();
  ctx.translate(0, bob);
  ctx.lineWidth = 3.2;
  ctx.strokeStyle = INK;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Far (back) arm & leg
  drawSpideyArm(10, -64, phase + Math.PI, false, swinging);
  drawSpideyLeg(-5, -37, phase + Math.PI, false);

  // Near (front) leg
  drawSpideyLeg(5, -37, phase, true);

  // Athletic leaning Spider-Man torso + mask
  ctx.save();
  ctx.translate(0, -37);
  ctx.rotate(lean);
  ctx.translate(0, 37);

  // Classic Red & Blue Spider-Man torso
  ctx.fillStyle = '#2563eb';
  roundRect(ctx, -16, -70, 32, 36, 9);
  ctx.fill();

  // Red chest & shoulder panel
  ctx.save();
  ctx.beginPath();
  roundRect(ctx, -16, -70, 32, 36, 9);
  ctx.clip();
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(-16, -70, 32, 16);
  ctx.fillRect(-8, -70, 16, 36);
  // Crisp chest spider emblem
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.ellipse(2, -55, 3.8, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-4, -58);
  ctx.lineTo(8, -52);
  ctx.moveTo(-4, -52);
  ctx.lineTo(8, -58);
  ctx.moveTo(-5, -55);
  ctx.lineTo(9, -55);
  ctx.stroke();
  ctx.restore();

  roundRect(ctx, -16, -70, 32, 36, 9);
  ctx.stroke();

  // Red Spider-Man Mask!
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(1, -86, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Subtle black web lines on mask
  ctx.save();
  ctx.beginPath();
  ctx.arc(1, -86, 17, 0, Math.PI * 2);
  ctx.clip();
  ctx.strokeStyle = 'rgba(26, 26, 46, 0.55)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI * i) / 3;
    ctx.beginPath();
    ctx.moveTo(8, -84);
    ctx.lineTo(8 + Math.cos(a) * 26, -84 + Math.sin(a) * 26);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(8, -84, 11, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Iconic angular WHITE Spider-Man lenses with bold black rims!
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  // Inner lens
  ctx.beginPath();
  ctx.moveTo(-2, -91);
  ctx.quadraticCurveTo(5, -94, 9, -86);
  ctx.quadraticCurveTo(2, -83, -2, -91);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Outer lens
  ctx.beginPath();
  ctx.moveTo(19, -91);
  ctx.quadraticCurveTo(14, -93, 12, -86);
  ctx.quadraticCurveTo(17, -84, 19, -91);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore(); // end torso lean

  // Near (front) arm pumping dynamically in front of torso
  drawSpideyArm(-9, -63, phase, true, false);

  ctx.restore();
}

/**
 * Daisy the Dog: Black Labrador sidekick wearing a superhero cape!
 * Animates all four galloping paws, wagging tail, and fluttering red cape
 * via `assets/sprites/daisy_rig.png` (falling back to `daisy.png` / vector art).
 */
export function drawDaisySprite(ctx, x, y, runCycle, tailPhase, barking, inAir, vy = 0, dogType = 'daisy') {
  const isWinston = dogType === 'winston';
  const rigKey = isWinston ? 'winston' : 'daisy';
  const rigAtlasKey = isWinston ? 'winstonRig' : 'daisyRig';
  const hasRig = Boolean(getReadySprite(rigAtlasKey));
  const spriteImg = getReadySprite(rigKey);
  if (hasRig || spriteImg) {
    const targetH = isWinston ? 64 : 68;
    const aspect = spriteImg
      ? spriteImg.naturalWidth / spriteImg.naturalHeight
      : RIG_META[rigKey].srcW / RIG_META[rigKey].srcH;
    const targetW = targetH * aspect;

    ctx.save();
    ctx.translate(x, y);

    // Grounded metallic-deck contact shadow
    if (!inAir) {
      ctx.fillStyle = 'rgba(4, 7, 16, 0.48)';
      ctx.beginPath();
      ctx.ellipse(0, 1.5, targetW * 0.42, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Soft warm-cyan rim-light halo so Daisy / Winston embed naturally into the neon night world
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const dogAura = ctx.createRadialGradient(0, -targetH * 0.48, 5, 0, -targetH * 0.48, targetH * 0.72);
    dogAura.addColorStop(0, isWinston ? 'rgba(253, 224, 71, 0.28)' : 'rgba(125, 211, 252, 0.30)');
    dogAura.addColorStop(0.6, 'rgba(56, 189, 248, 0.10)');
    dogAura.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = dogAura;
    ctx.beginPath();
    ctx.arc(0, -targetH * 0.48, targetH * 0.72, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const DEG = Math.PI / 180;
    const phase = runCycle * 1.1;
    const s = Math.sin(phase);
    const c = Math.cos(phase);
    const tailWag = Math.sin(tailPhase * 1.1);
    const capeFlutter = Math.cos(tailPhase * 0.85);

    let bobY = 0;
    let sx = 1;
    let sy = 1;
    let tilt = 0;
    let angles;

    if (inAir) {
      tilt = Math.max(-0.22, Math.min(0.18, vy * 0.00026));
      sx = 1.05;
      sy = 0.96;
      angles = {
        backLegNear: 16 * DEG,
        backLegFar: 12 * DEG,
        frontLegNear: -16 * DEG,
        frontLegFar: -12 * DEG,
        tail: tailWag * 14 * DEG,
        cape: (-8 + capeFlutter * 10) * DEG,
        body: 0,
      };
    } else {
      bobY = -Math.abs(c) * 7;
      const bounceWave = Math.cos(phase * 2);
      sx = 1 + bounceWave * 0.045;
      sy = 1 - bounceWave * 0.045;
      tilt = s * 0.065;
      angles = {
        backLegNear: s * 17 * DEG,
        backLegFar: (-s * 16 + 4) * DEG,
        frontLegNear: -s * 17 * DEG,
        frontLegFar: (s * 16 - 4) * DEG,
        tail: tailWag * 18 * DEG,
        cape: capeFlutter * 10 * DEG,
        body: s * 3 * DEG,
      };
    }

    if (barking) {
      const barkPulse = Math.abs(Math.sin(tailPhase * 1.1));
      bobY -= barkPulse * 5;
      sx *= 1 + barkPulse * 0.05;
      sy *= 1 + barkPulse * 0.05;
    }

    // Align paws cleanly to rooftop surface (+2px cancels 2px PNG margin)
    ctx.translate(0, bobY + 2);
    ctx.rotate(tilt);
    ctx.scale(sx, sy);

    if (!drawArticulatedRig(ctx, rigKey, targetH, angles) && spriteImg) {
      ctx.drawImage(spriteImg, -targetW * 0.5, -targetH, targetW, targetH);
    }

    ctx.restore();
    return;
  }

  // Fallback procedural drawing while daisy.png loads
  const stride = inAir ? 0.85 : Math.sin(runCycle);
  const bob = inAir ? -4 : Math.abs(Math.cos(runCycle)) * -5;

  ctx.save();
  ctx.translate(x, y + bob);
  ctx.lineWidth = 3;
  ctx.strokeStyle = INK;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Wagging tail!
  const wag = Math.sin(tailPhase) * 0.45;
  ctx.save();
  ctx.translate(-22, -22);
  ctx.rotate(-0.6 + wag);
  ctx.fillStyle = '#d97706';
  roundRect(ctx, -14, -4, 16, 8, 4);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Back paws
  drawLimb(ctx, -14, -14, -18 - stride * 9, -3, 7, '#f59e0b');
  drawLimb(ctx, 10, -14, 14 + stride * 9, -3, 7, '#f59e0b');

  // Plump happy golden-tan body
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.ellipse(-2, -20, 22, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cream chest patch
  ctx.fillStyle = '#fef3c7';
  ctx.beginPath();
  ctx.ellipse(12, -18, 9, 8, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Fluttering tiny RED superhero cape!
  const capeWave = Math.sin(tailPhase * 0.8) * 6;
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.moveTo(6, -30);
  ctx.quadraticCurveTo(-12, -38 + capeWave, -32, -26 + capeWave);
  ctx.lineTo(-26, -15 + capeWave * 0.6);
  ctx.quadraticCurveTo(-8, -22, 6, -24);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Yellow star clasp on collar
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(8, -26, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Front paws (white tips!)
  drawLimb(ctx, -9, -13, -11 + stride * 10, -3, 7, '#fef3c7');
  drawLimb(ctx, 13, -13, 17 - stride * 10, -3, 7, '#fef3c7');

  // Cute Dog Head
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(18, -32, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Snout
  ctx.fillStyle = '#fef3c7';
  ctx.beginPath();
  ctx.ellipse(29, -29, 8, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cute black button nose
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.ellipse(34, -31, 3.6, 2.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Happy pink tongue (extra open when barking!)
  ctx.fillStyle = '#fb7185';
  ctx.beginPath();
  ctx.ellipse(30, barking ? -22 : -24, 3.5, barking ? 5.5 : 3.5, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Floppy caramel ear
  ctx.fillStyle = '#b45309';
  ctx.beginPath();
  ctx.ellipse(10, -30, 6.5, 11, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Joyful eye
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(22, -35, 2.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(22.8, -36, 1, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/** Draws the Glowing Golden Cartoon Dog Bone icon (activates 30s Super Daisy Flight!) */
export function drawDogBoneIcon(ctx, cx, cy, r) {
  ctx.save();
  ctx.translate(cx, cy);

  const halfLen = r * 0.78;
  const knobR = r * 0.38;
  const shaftH = r * 0.36;

  // Thick comic ink outline silhouette first
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(-halfLen, -knobR * 0.65, knobR + 3, 0, Math.PI * 2);
  ctx.arc(-halfLen, knobR * 0.65, knobR + 3, 0, Math.PI * 2);
  ctx.arc(halfLen, -knobR * 0.65, knobR + 3, 0, Math.PI * 2);
  ctx.arc(halfLen, knobR * 0.65, knobR + 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-halfLen, -shaftH - 3, halfLen * 2, (shaftH + 3) * 2);

  // Creamy golden-white bone fill
  const grad = ctx.createLinearGradient(0, -r, 0, r);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.55, '#fef9c3');
  grad.addColorStop(1, '#facc15');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(-halfLen, -knobR * 0.65, knobR, 0, Math.PI * 2);
  ctx.arc(-halfLen, knobR * 0.65, knobR, 0, Math.PI * 2);
  ctx.arc(halfLen, -knobR * 0.65, knobR, 0, Math.PI * 2);
  ctx.arc(halfLen, knobR * 0.65, knobR, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-halfLen, -shaftH, halfLen * 2, shaftH * 2);

  // Bright comic shine highlight along top shaft
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  roundRect(ctx, -halfLen * 0.72, -shaftH * 0.62, halfLen * 1.44, shaftH * 0.45, 3);
  ctx.fill();

  ctx.restore();
}

/** Draws the Venom symbiote orb icon matching the classic red-fanged Venom sprite */
export function drawVenomIcon(ctx, cx, cy, r, time = 0) {
  ctx.save();
  ctx.translate(cx, cy);

  // Swirling mini symbiote tendrils around orb
  ctx.strokeStyle = '#0d0f18';
  ctx.lineWidth = r * 0.16;
  ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const a = (Math.PI * 2 * i) / 5 + time * 1.4;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8);
    ctx.quadraticCurveTo(
      Math.cos(a + 0.3) * r * 1.25,
      Math.sin(a + 0.3) * r * 1.25,
      Math.cos(a + 0.15) * r * 1.35,
      Math.sin(a + 0.15) * r * 1.35
    );
    ctx.stroke();
  }

  // Deep blue-black symbiote orb matching Venom sprite
  const grad = ctx.createRadialGradient(-r * 0.28, -r * 0.35, r * 0.1, 0, 0, r);
  grad.addColorStop(0, '#3b4368');
  grad.addColorStop(0.55, '#131624');
  grad.addColorStop(1, '#090a10');
  ctx.fillStyle = grad;
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = r * 0.11;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Expressive sweeping jagged white Venom eyes
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(-r * 0.68, -r * 0.36);
  ctx.quadraticCurveTo(-r * 0.16, -r * 0.56, -r * 0.08, r * 0.04);
  ctx.quadraticCurveTo(-r * 0.48, r * 0.1, -r * 0.68, -r * 0.36);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(r * 0.68, -r * 0.36);
  ctx.quadraticCurveTo(r * 0.16, -r * 0.56, r * 0.08, r * 0.04);
  ctx.quadraticCurveTo(r * 0.48, r * 0.1, r * 0.68, -r * 0.36);
  ctx.fill();

  // Classic red Venom mouth lined with white fangs!
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.moveTo(-r * 0.54, r * 0.22);
  ctx.quadraticCurveTo(0, r * 0.12, r * 0.54, r * 0.22);
  ctx.quadraticCurveTo(r * 0.44, r * 0.66, 0, r * 0.68);
  ctx.quadraticCurveTo(-r * 0.44, r * 0.66, -r * 0.54, r * 0.22);
  ctx.closePath();
  ctx.fill();

  // Crisp white jagged fangs
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(-r * 0.48, r * 0.22);
  ctx.lineTo(-r * 0.32, r * 0.46);
  ctx.lineTo(-r * 0.16, r * 0.2);
  ctx.lineTo(0, r * 0.48);
  ctx.lineTo(r * 0.16, r * 0.2);
  ctx.lineTo(r * 0.32, r * 0.46);
  ctx.lineTo(r * 0.48, r * 0.22);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-r * 0.4, r * 0.56);
  ctx.lineTo(-r * 0.24, r * 0.38);
  ctx.lineTo(-r * 0.08, r * 0.62);
  ctx.lineTo(r * 0.08, r * 0.4);
  ctx.lineTo(r * 0.24, r * 0.62);
  ctx.lineTo(r * 0.4, r * 0.42);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

/** Draws the Red & Blue Spider-Man emblem icon (Power-Ups, Start Card badge & HUD) */
export function drawSpiderIcon(ctx, cx, cy, r) {
  ctx.save();
  ctx.translate(cx, cy);

  // Red & blue medallion circle
  const grad = ctx.createLinearGradient(-r, -r, r, r);
  grad.addColorStop(0, '#ef4444');
  grad.addColorStop(0.55, '#dc2626');
  grad.addColorStop(1, '#2563eb');
  ctx.fillStyle = grad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = r * 0.12;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Subtle web lines
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2);
  ctx.clip();
  ctx.strokeStyle = 'rgba(26, 26, 46, 0.45)';
  ctx.lineWidth = Math.max(1.2, r * 0.05);
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI * i) / 4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.56, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Iconic white Spider-Man lenses
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = INK;
  ctx.lineWidth = r * 0.11;

  ctx.beginPath();
  ctx.moveTo(-r * 0.62, -r * 0.14);
  ctx.quadraticCurveTo(-r * 0.2, -r * 0.34, -r * 0.1, r * 0.12);
  ctx.quadraticCurveTo(-r * 0.42, r * 0.28, -r * 0.62, -r * 0.14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(r * 0.62, -r * 0.14);
  ctx.quadraticCurveTo(r * 0.2, -r * 0.34, r * 0.1, r * 0.12);
  ctx.quadraticCurveTo(r * 0.42, r * 0.28, r * 0.62, -r * 0.14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

/** Draws Kaia's K-Pop Demon Hunter Purple Crystal Sword & Star emblem (Power-Ups, Start Card badge & HUD) */
export function drawGhostSpiderIcon(ctx, cx, cy, r) {
  ctx.save();
  ctx.translate(cx, cy);

  // Rich neon-purple K-Pop Hunter medallion circle
  const grad = ctx.createLinearGradient(-r, -r, r, r);
  grad.addColorStop(0, '#c084fc');
  grad.addColorStop(0.55, '#7e22ce');
  grad.addColorStop(1, '#3b0764');
  ctx.fillStyle = grad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = r * 0.12;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Sparkling gold K-Pop 4-point star accents
  ctx.fillStyle = '#fef08a';
  drawStarShape(ctx, -r * 0.44, -r * 0.32, 4, r * 0.22, r * 0.08);
  ctx.fill();
  drawStarShape(ctx, r * 0.46, r * 0.24, 4, r * 0.18, r * 0.06);
  ctx.fill();

  // Glowing diagonal cyan-and-violet K-Pop Demon Hunter Crystal Sword!
  ctx.rotate(0.52);

  // Crystal blade (cyan core + neon purple outline)
  ctx.fillStyle = '#67e8f9';
  ctx.strokeStyle = '#e879f9';
  ctx.lineWidth = Math.max(2, r * 0.1);
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.72);
  ctx.lineTo(r * 0.17, -r * 0.42);
  ctx.lineTo(r * 0.14, r * 0.2);
  ctx.lineTo(-r * 0.14, r * 0.2);
  ctx.lineTo(-r * 0.17, -r * 0.42);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Inner bright crystal highlight ridge
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = Math.max(1.4, r * 0.06);
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.6);
  ctx.lineTo(0, r * 0.14);
  ctx.stroke();

  // Gold & violet crossguard
  ctx.fillStyle = '#facc15';
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(1.8, r * 0.08);
  roundRect(ctx, -r * 0.36, r * 0.16, r * 0.72, r * 0.16, r * 0.06);
  ctx.fill();
  ctx.stroke();

  // Grip & diamond pommel
  ctx.fillStyle = '#581c87';
  roundRect(ctx, -r * 0.09, r * 0.3, r * 0.18, r * 0.34, r * 0.05);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#67e8f9';
  ctx.beginPath();
  ctx.arc(0, r * 0.64, r * 0.11, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

/**
 * Draws the live animated character portrait inside the Start Screen cards!
 * Uses xavier.png, isaac.png & kaia.png so the start screen matches the in-game look:
 * Kaia (1.5yo, 164px) < Xavier (4yo, 192px) < Issac (7yo, 226px).
 */
export function drawCharacterCardPreview(canvas, character, time) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const phaseOffset = character === 'isaac' ? 1.15 : character === 'kaia' ? 2.2 : 0;
  const wave = Math.sin(time * 3.4 + phaseOffset);
  const bounce = Math.abs(wave) * 11;
  const shadowScale = 1 - bounce * 0.015;

  // Soft ground shadow oval
  ctx.fillStyle = 'rgba(26, 26, 46, 0.18)';
  ctx.beginPath();
  ctx.ellipse(w * 0.5, h - 18, 62 * shadowScale, 12 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();

  const rigAtlasKey =
    character === 'isaac' ? 'isaacRig' : character === 'kaia' ? 'kaiaRig' : 'xavierRig';
  const hasRig = Boolean(getReadySprite(rigAtlasKey));
  const spriteImg = getReadySprite(character);
  if (hasRig || spriteImg) {
    // True relative kid heights right on the Start Cards: Kaia < Xavier < Issac!
    const targetH = character === 'isaac' ? 226 : character === 'kaia' ? 164 : 192;
    const sx = 1 + Math.cos((time * 3.4 + phaseOffset) * 2) * 0.03;
    const sy = 1 - Math.cos((time * 3.4 + phaseOffset) * 2) * 0.03;
    const tilt = wave * 0.035;

    const DEG = Math.PI / 180;
    const s = Math.sin(time * 6.5 + phaseOffset);
    const t = (1 - s) * 0.5;
    const isIsaac = character === 'isaac';
    const angles = {
      backLeg: -t * 42 * DEG,
      frontLeg: t * 38 * DEG,
      backArm: -t * (isIsaac ? 38 : 34) * DEG,
      frontArm: t * (isIsaac ? 34 : 38) * DEG,
      body: s * 2.5 * DEG,
    };

    ctx.save();
    ctx.translate(w * 0.5, h - 18 - bounce);
    ctx.rotate(tilt);
    ctx.scale(sx, sy);

    // Bold subtle comic drop-shadow behind sprite portrait
    ctx.shadowColor = 'rgba(26, 26, 46, 0.28)';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 6;
    ctx.shadowOffsetY = 7;

    if (!drawArticulatedRig(ctx, character, targetH, angles) && spriteImg) {
      const targetW = targetH * (spriteImg.naturalWidth / spriteImg.naturalHeight);
      ctx.drawImage(spriteImg, -targetW * 0.5, -targetH, targetW, targetH);
    }
    ctx.restore();
    return;
  }

  // Fallback while PNG loads
  ctx.save();
  ctx.translate(w * 0.5, h - 24 - bounce);
  ctx.scale(1.9, 1.9);
  drawHeroCharacter(ctx, {
    character,
    hasSuit: false,
    runCycle: time * 7,
    inAir: bounce > 5,
    swinging: false,
    time,
    stumbling: false,
  });
  ctx.restore();
}

export function drawBadgeCanvas(canvas, type, time = 0) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const r = Math.min(w, h) * 0.36;
  if (type === 'venom') {
    drawVenomIcon(ctx, w * 0.5, h * 0.5, r, time);
  } else if (type === 'spider') {
    drawSpiderIcon(ctx, w * 0.5, h * 0.5, r);
  } else if (type === 'ghost') {
    drawGhostSpiderIcon(ctx, w * 0.5, h * 0.5, r);
  } else {
    // Sleek neon arcade initial inside circular frosted-glass hero ring!
    const cx = w * 0.5;
    const cy = h * 0.5;
    const initial = type === 'xavier' ? 'X' : type === 'kaia' ? 'K' : 'I';

    // Soft inner radial neon glow
    const glowGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, w * 0.44);
    if (type === 'kaia') {
      glowGrad.addColorStop(0, 'rgba(244, 114, 182, 0.42)');
      glowGrad.addColorStop(0.6, 'rgba(56, 189, 248, 0.16)');
      glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    } else if (type === 'xavier') {
      glowGrad.addColorStop(0, 'rgba(52, 211, 153, 0.42)');
      glowGrad.addColorStop(0.6, 'rgba(56, 189, 248, 0.16)');
      glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    } else {
      glowGrad.addColorStop(0, 'rgba(96, 165, 250, 0.42)');
      glowGrad.addColorStop(0.6, 'rgba(56, 189, 248, 0.16)');
      glowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    }
    ctx.fillStyle = glowGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx.fill();

    // Crisp neon-gradient arcade initial
    ctx.font = '900 25px "Barlow Condensed", Impact, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const textGrad = ctx.createLinearGradient(0, cy - 13, 0, cy + 13);
    if (type === 'kaia') {
      textGrad.addColorStop(0, '#fbcfe8');
      textGrad.addColorStop(0.5, '#f472b6');
      textGrad.addColorStop(1, '#ec4899');
    } else if (type === 'xavier') {
      textGrad.addColorStop(0, '#d1fae5');
      textGrad.addColorStop(0.5, '#34d399');
      textGrad.addColorStop(1, '#10b981');
    } else {
      textGrad.addColorStop(0, '#dbeafe');
      textGrad.addColorStop(0.5, '#60a5fa');
      textGrad.addColorStop(1, '#3b82f6');
    }
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = 'rgba(5, 8, 18, 0.88)';
    ctx.strokeText(initial, cx, cy + 1.2);
    ctx.fillStyle = textGrad;
    ctx.fillText(initial, cx, cy + 1.2);
  }
}

/* ==========================================================================
   Low-Level Vector Primitives
   ========================================================================== */

function drawLimb(ctx, x1, y1, x2, y2, thickness, color) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineWidth = thickness + 5;
  ctx.strokeStyle = INK;
  ctx.stroke();

  ctx.lineWidth = thickness;
  ctx.strokeStyle = color;
  ctx.stroke();
  ctx.lineWidth = 3.2;
  ctx.strokeStyle = INK;
}

function drawSneaker(ctx, x, y, color, soleColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.ellipse(4, 0, 9.5, 5.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = soleColor;
  ctx.fillRect(-3, 2, 14, 2.5);
  ctx.restore();
}

function drawGooglyEye(ctx, x, y, r, px, py) {
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(x + px, y + py, r * 0.45, 0, Math.PI * 2);
  ctx.fill();
}

function drawStarShape(ctx, cx, cy, spikes, outerR, innerR) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.closePath();
}

function roundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}
