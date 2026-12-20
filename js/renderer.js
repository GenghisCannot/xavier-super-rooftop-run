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
  kaijuMechaGodzilla: 'assets/sprites/kaiju_mechagodzilla.png?v=26',
  kaijuKong: 'assets/sprites/kaiju_kong.png?v=26',
  kaijuHydra: 'assets/sprites/kaiju_hydra.png?v=26',
  daniel: 'assets/sprites/daniel.png?v=27',
  krystina: 'assets/sprites/krystina.png?v=27',
  santa: 'assets/sprites/santa.png?v=28',
  rudolph: 'assets/sprites/rudolph.png?v=28',
  reindeer: 'assets/sprites/reindeer.png?v=28',
  xavierElf: 'assets/sprites/xavier_elf.png?v=29',
  isaacElf: 'assets/sprites/isaac_elf.png?v=29',
  kaiaElf: 'assets/sprites/kaia_elf.png?v=29',
  buddyElf: 'assets/sprites/buddy_elf.png?v=29',
  kaiaTroll: 'assets/sprites/kaia_troll.png?v=29',
  xavierElfRig: 'assets/sprites/xavier_elf_rig.png?v=30',
  isaacElfRig: 'assets/sprites/isaac_elf_rig.png?v=30',
  kaiaElfRig: 'assets/sprites/kaia_elf_rig.png?v=30',
  buddyElfRig: 'assets/sprites/buddy_elf_rig.png?v=30',
  kaiaTrollRig: 'assets/sprites/kaia_troll_rig.png?v=30',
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
  kaijuMechaGodzilla: { img: null, loaded: false, failed: false },
  kaijuKong: { img: null, loaded: false, failed: false },
  kaijuHydra: { img: null, loaded: false, failed: false },
  daniel: { img: null, loaded: false, failed: false },
  krystina: { img: null, loaded: false, failed: false },
  santa: { img: null, loaded: false, failed: false },
  rudolph: { img: null, loaded: false, failed: false },
  reindeer: { img: null, loaded: false, failed: false },
  xavierElf: { img: null, loaded: false, failed: false },
  isaacElf: { img: null, loaded: false, failed: false },
  kaiaElf: { img: null, loaded: false, failed: false },
  buddyElf: { img: null, loaded: false, failed: false },
  kaiaTroll: { img: null, loaded: false, failed: false },
  xavierElfRig: { img: null, loaded: false, failed: false },
  isaacElfRig: { img: null, loaded: false, failed: false },
  kaiaElfRig: { img: null, loaded: false, failed: false },
  buddyElfRig: { img: null, loaded: false, failed: false },
  kaiaTrollRig: { img: null, loaded: false, failed: false },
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
  xavierElf: {
    atlasKey: 'xavierElfRig',
    srcW: 299,
    srcH: 424,
    order: ['frontArm', 'backLeg', 'frontLeg', 'backArm', 'body'],
    parts: {
      backArm:  { sx: 4,   sy: 4, sw: 93,  sh: 106, ox: 1,   oy: 191, px: 75,  py: 214 },
      frontArm: { sx: 101, sy: 4, sw: 116, sh: 95,  ox: 182, oy: 132, px: 196, py: 204 },
      backLeg:  { sx: 221, sy: 4, sw: 98,  sh: 86,  ox: 15,  oy: 337, px: 94,  py: 352 },
      frontLeg: { sx: 323, sy: 4, sw: 89,  sh: 105, ox: 138, oy: 269, px: 154, py: 298 },
      body:     { sx: 416, sy: 4, sw: 210, sh: 368, ox: 25,  oy: 1,   px: 145, py: 235 },
    },
  },
  isaacElf: {
    atlasKey: 'isaacElfRig',
    srcW: 343,
    srcH: 444,
    order: ['frontArm', 'backLeg', 'frontLeg', 'backArm', 'body'],
    parts: {
      backArm:  { sx: 4,   sy: 4, sw: 125, sh: 111, ox: 43,  oy: 161, px: 150, py: 190 },
      frontArm: { sx: 133, sy: 4, sw: 133, sh: 94,  ox: 209, oy: 162, px: 226, py: 218 },
      backLeg:  { sx: 270, sy: 4, sw: 138, sh: 82,  ox: 1,   oy: 321, px: 122, py: 346 },
      frontLeg: { sx: 412, sy: 4, sw: 89,  sh: 150, ox: 194, oy: 293, px: 218, py: 320 },
      body:     { sx: 505, sy: 4, sw: 210, sh: 361, ox: 98,  oy: 1,   px: 195, py: 245 },
    },
  },
  kaiaElf: {
    atlasKey: 'kaiaElfRig',
    srcW: 289,
    srcH: 404,
    order: ['frontArm', 'backLeg', 'frontLeg', 'backArm', 'body'],
    parts: {
      backArm:  { sx: 4,   sy: 4, sw: 120, sh: 109, ox: 1,   oy: 171, px: 104, py: 198 },
      frontArm: { sx: 128, sy: 4, sw: 121, sh: 96,  ox: 167, oy: 125, px: 182, py: 204 },
      backLeg:  { sx: 253, sy: 4, sw: 115, sh: 123, ox: 16,  oy: 280, px: 110, py: 296 },
      frontLeg: { sx: 372, sy: 4, sw: 95,  sh: 90,  ox: 124, oy: 266, px: 144, py: 286 },
      body:     { sx: 471, sy: 4, sw: 191, sh: 290, ox: 29,  oy: 1,   px: 142, py: 225 },
    },
  },
  buddyElf: {
    atlasKey: 'buddyElfRig',
    srcW: 323,
    srcH: 444,
    order: ['frontArm', 'backLeg', 'frontLeg', 'backArm', 'body'],
    parts: {
      backArm:  { sx: 4,   sy: 4, sw: 129, sh: 122, ox: 27,  oy: 155, px: 138, py: 188 },
      frontArm: { sx: 137, sy: 4, sw: 123, sh: 100, ox: 199, oy: 149, px: 216, py: 208 },
      backLeg:  { sx: 264, sy: 4, sw: 153, sh: 85,  ox: 1,   oy: 305, px: 136, py: 322 },
      frontLeg: { sx: 421, sy: 4, sw: 149, sh: 151, ox: 152, oy: 292, px: 176, py: 310 },
      body:     { sx: 574, sy: 4, sw: 195, sh: 324, ox: 69,  oy: 1,   px: 180, py: 235 },
    },
  },
  kaiaTroll: {
    atlasKey: 'kaiaTrollRig',
    srcW: 237,
    srcH: 444,
    order: ['frontArm', 'backLeg', 'frontLeg', 'backArm', 'body'],
    parts: {
      backArm:  { sx: 4,   sy: 4, sw: 81,  sh: 73,  ox: 17,  oy: 235, px: 84,  py: 258 },
      frontArm: { sx: 89,  sy: 4, sw: 85,  sh: 63,  ox: 151, oy: 235, px: 164, py: 270 },
      backLeg:  { sx: 178, sy: 4, sw: 110, sh: 55,  ox: 1,   oy: 337, px: 96,  py: 358 },
      frontLeg: { sx: 292, sy: 4, sw: 105, sh: 108, ox: 123, oy: 335, px: 142, py: 350 },
      body:     { sx: 401, sy: 4, sw: 210, sh: 362, ox: 9,   oy: 1,   px: 126, py: 280 },
    },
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
    this._xmas = false;
    this._xmasBanner = 'MERRY CHRISTMAS!';

    // Precomputed 2-layer falling snowflakes for Christmas Mode (zero per-frame allocations!)
    this.snowflakes = Array.from({ length: 54 }, (_, i) => ({
      xFrac: (i * 0.6180339887) % 1,
      yFrac: (i * 0.3819660113) % 1,
      r: i % 3 === 0 ? 3.0 : i % 3 === 1 ? 2.1 : 1.4,
      speedY: 28 + (i % 6) * 11,
      driftX: -14 - (i % 4) * 7,
      swayAmp: 8 + (i % 4) * 4,
      phase: i * 1.37,
      fg: i % 3 === 0,
    }));
  }

  render(ctx, state) {
    const {
      worldWidth,
      worldHeight,
      time,
      scrollDistance,
      partyActive,
      levelTheme = 'sunny',
      christmasMode = false,
      christmasBannerText = 'MERRY CHRISTMAS!',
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

    this._xmas = Boolean(christmasMode);
    this._xmasBanner = christmasBannerText || 'MERRY CHRISTMAS!';

    ctx.save();

    // 1. Deep Midnight-to-Indigo Neon Night Sky & Twinkling Stars (or Frosty Aurora Winter Sky in Christmas Mode!)
    this._drawSky(ctx, worldWidth, worldHeight, time, partyActive, levelTheme);

    // 2. Glowing Crescent Moon, Layered Night Clouds, 3-Layer Parallax Skyline & Blimp / Santa's Sleigh
    const isXavierBirthday = Boolean(player && player.character === 'xavier');
    this._drawSunAndClouds(ctx, worldWidth, worldHeight, time, scrollDistance);
    this._drawParallaxSkyline(ctx, worldWidth, worldHeight, scrollDistance, time, partyActive);
    this._drawBirthdayBlimp(ctx, worldWidth, worldHeight, time, isXavierBirthday);

    // Gentle mid-layer snowfall behind rooftops in Christmas Mode
    if (this._xmas) {
      this._drawSnowfall(ctx, worldWidth, worldHeight, time, scrollDistance, false);
    }

    // 3. Industrial Metallic Rooftops (with Snow, Icicles & Christmas Fairy Lights in Christmas Mode!)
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

    // 5. Hazards (family enemies / Santa, Rudolph & Reindeer in Christmas Mode!)
    for (const hz of hazards) {
      if (hz.x < -120 || hz.x > worldWidth + 160) continue;
      this._drawHazard(ctx, hz, time);
    }

    // 6. Collectibles (AFL Footies/Pizza/Basketball OR Candy Canes/Gingerbread/Ornaments/Gifts in Christmas Mode!)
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

    // 10. Player Character (Xavier / Venom-Xavier / Isaac / Spider-Isaac / Kaia)
    if (player) {
      this._drawPlayer(ctx, player, time, partyActive);
    }

    // 11. Particles (symbiote goo, spider webs, confetti, fireworks, rainbow stars)
    for (const p of particles) {
      this._drawParticle(ctx, p);
    }

    // 12. Foreground gentle drifting snow in Christmas Mode
    if (this._xmas) {
      this._drawSnowfall(ctx, worldWidth, worldHeight, time, scrollDistance, true);
    }

    // 13. Animated Touch / Tap Ripples
    for (const r of tapRipples) {
      this._drawTapRipple(ctx, r);
    }

    // 14. Floating Comic Action Popups
    for (const pop of popups) {
      this._drawComicPopup(ctx, pop);
    }

    ctx.restore();
  }

  _drawSnowfall(ctx, w, h, time, scrollDistance, foreground) {
    ctx.save();
    ctx.fillStyle = foreground ? 'rgba(255, 255, 255, 0.84)' : 'rgba(224, 242, 254, 0.56)';
    const spanX = w + 120;
    const spanY = h + 40;
    const parallax = foreground ? 0.34 : 0.14;
    for (const f of this.snowflakes) {
      if (f.fg !== foreground) continue;
      const sx =
        (((f.xFrac * spanX - scrollDistance * parallax + time * f.driftX + Math.sin(time * 1.7 + f.phase) * f.swayAmp) %
          spanX) +
          spanX) %
          spanX -
        60;
      const sy = (((f.yFrac * spanY + time * f.speedY) % spanY) + spanY) % spanY - 20;
      const d = f.r * 2;
      ctx.fillRect(sx - f.r, sy - f.r, d, d);
    }
    ctx.restore();
  }

  _drawSky(ctx, w, h, time, partyActive, levelTheme = 'sunny') {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    if (this._xmas) {
      if (partyActive) {
        // CHRISTMAS BLAST — magical festive crimson, emerald & aurora gold winter sky!
        grad.addColorStop(0, '#041224');
        grad.addColorStop(0.36, '#0d2e3d');
        grad.addColorStop(0.72, '#1f4e5c');
        grad.addColorStop(1, '#7a2644');
      } else {
        // NORTH POLE WINTER NIGHT — crisp frosty arctic midnight & aurora teal horizon!
        grad.addColorStop(0, '#030b1d');
        grad.addColorStop(0.36, '#0b1e3f');
        grad.addColorStop(0.72, '#163864');
        grad.addColorStop(1, '#2a5a8c');
      }
    } else if (partyActive) {
      grad.addColorStop(0, '#070a1c');
      grad.addColorStop(0.38, '#231342');
      grad.addColorStop(0.75, '#6a2064');
      grad.addColorStop(1, '#b54652');
    } else if (levelTheme === 'sunset') {
      // CRIMSON DUSK — rich neon twilight plum & indigo
      grad.addColorStop(0, '#060918');
      grad.addColorStop(0.38, '#1a153a');
      grad.addColorStop(0.74, '#50234d');
      grad.addColorStop(1, '#7c3252');
    } else if (levelTheme === 'twilight') {
      // STORM SKYLINE — deep electric cobalt & midnight cyan
      grad.addColorStop(0, '#040817');
      grad.addColorStop(0.42, '#0c1c3e');
      grad.addColorStop(0.78, '#1f4273');
      grad.addColorStop(1, '#2b5e91');
    } else if (levelTheme === 'starlight') {
      // APEX NIGHTFALL — ultra-deep indigo cosmos
      grad.addColorStop(0, '#030612');
      grad.addColorStop(0.44, '#0c1534');
      grad.addColorStop(0.8, '#213469');
      grad.addColorStop(1, '#304e8d');
    } else {
      // MIDNIGHT METRO — signature neon-arcade midnight-blue to indigo night sky + soft horizon mist
      grad.addColorStop(0, '#050a1a');
      grad.addColorStop(0.38, '#0f1b3d');
      grad.addColorStop(0.74, '#243870');
      grad.addColorStop(1, '#3a5490');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle shimmering Northern Lights (Aurora Borealis) curtains in Christmas Mode!
    if (this._xmas) {
      ctx.save();
      const wave1 = Math.sin(time * 0.65) * 26;
      const wave2 = Math.cos(time * 0.5) * 22;
      const auroraGrad = ctx.createLinearGradient(0, 30, w, h * 0.42);
      auroraGrad.addColorStop(0, 'rgba(16, 185, 129, 0.04)');
      auroraGrad.addColorStop(0.32, 'rgba(52, 211, 153, 0.22)');
      auroraGrad.addColorStop(0.62, 'rgba(56, 189, 248, 0.18)');
      auroraGrad.addColorStop(0.85, 'rgba(244, 114, 182, 0.14)');
      auroraGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = auroraGrad;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.24 + wave1);
      ctx.bezierCurveTo(w * 0.28, h * 0.09 - wave2, w * 0.68, h * 0.30 + wave1, w, h * 0.14 - wave2);
      ctx.lineTo(w, h * 0.36 - wave2);
      ctx.bezierCurveTo(w * 0.65, h * 0.46 + wave1, w * 0.30, h * 0.25 - wave2, 0, h * 0.40 + wave1);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Subtle crisp twinkling stars + tiny 4-point arcade star glints across the upper sky
    ctx.save();
    const starCount = levelTheme === 'starlight' || this._xmas ? 48 : 34;
    const spanW = Math.max(640, w);
    const maxY = Math.min(280, h * 0.44);
    for (let i = 0; i < starCount; i++) {
      const hx = Math.abs(Math.sin(i * 127.1 + 311.7) * 43758.5453) % 1;
      const sx = hx * spanW;
      if (sx > w + 6) continue;
      const hy = Math.abs(Math.sin(i * 269.5 + 183.3) * 43758.5453) % 1;
      const sy = 16 + hy * maxY;
      const tw = 0.22 + 0.72 * Math.abs(Math.sin(time * (1.5 + (i % 4) * 0.4) + i * 1.7));
      ctx.globalAlpha = tw;
      ctx.fillStyle = i % 5 === 0 ? '#bae6fd' : i % 7 === 0 ? '#fef08a' : '#f1f5f9';

      if (i % 9 === 0) {
        // Delicate 4-point star sparkle
        drawStarShape(ctx, sx, sy, 4, 4.2, 1.1);
        ctx.fill();
      } else {
        const d = i % 4 === 0 ? 3.2 : 2.1;
        ctx.fillRect(sx - d * 0.5, sy - d * 0.5, d, d);
      }
    }
    ctx.restore();
  }

  _drawFinishGate(ctx, gate, time) {
    const x = gate.x;
    const y = gate.y;
    const archH = 225;
    const halfSpan = 58;

    ctx.save();
    ctx.strokeStyle = '#060912';
    ctx.lineWidth = 3.5;

    // Two sleek metallic-gold beacon towers (or Candy-Cane North Pole pillars in Christmas Mode!)
    for (const side of [-1, 1]) {
      const px = x + side * halfSpan;
      if (this._xmas) {
        ctx.fillStyle = '#ffffff';
        roundRect(ctx, px - 9, y - archH, 18, archH, 6);
        ctx.fill();
        ctx.fillStyle = '#dc2626';
        for (let sy = y - archH + 10; sy < y - 10; sy += 22) {
          ctx.fillRect(px - 8, sy, 16, 10);
        }
        ctx.strokeStyle = '#060912';
        roundRect(ctx, px - 9, y - archH, 18, archH, 6);
        ctx.stroke();
      } else {
        ctx.fillStyle = '#1e293b';
        roundRect(ctx, px - 8, y - archH, 16, archH, 5);
        ctx.fill();
        ctx.stroke();

        // Gold vertical light strip
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(px - 2.5, y - archH + 14, 5, archH - 22);
      }

      // Sharp crimson/amber pennant (or holly-green & crimson in Christmas Mode)
      const wave = Math.sin(time * 10 + side) * 5;
      ctx.fillStyle = this._xmas ? (side < 0 ? '#dc2626' : '#16a34a') : (side < 0 ? '#e11d48' : '#f59e0b');
      ctx.beginPath();
      ctx.moveTo(px + side * 6, y - archH + 4);
      ctx.lineTo(px + side * 44, y - archH + 13 + wave);
      ctx.lineTo(px + side * 6, y - archH + 26);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Modern Obsidian & Gold Finish Banner (or Festive North Pole Merry Christmas Banner!)
    const bx = x - halfSpan - 14;
    const by = y - archH + 8;
    const bw = (halfSpan + 14) * 2;
    const bh = 46;
    ctx.fillStyle = this._xmas ? '#7f1d1d' : '#0b1120';
    roundRect(ctx, bx, by, bw, bh, 8);
    ctx.fill();

    // Checkered tactical accent bars top & bottom
    ctx.save();
    ctx.beginPath();
    roundRect(ctx, bx, by, bw, bh, 8);
    ctx.clip();
    const sq = 12;
    for (let col = 0; col < Math.ceil(bw / sq); col++) {
      ctx.fillStyle = this._xmas
        ? (col % 2 === 0 ? '#16a34a' : '#f8fafc')
        : (col % 2 === 0 ? '#f59e0b' : '#1e293b');
      ctx.fillRect(bx + col * sq, by, sq, 7);
      ctx.fillStyle = this._xmas
        ? (col % 2 === 1 ? '#16a34a' : '#f8fafc')
        : (col % 2 === 1 ? '#f59e0b' : '#1e293b');
      ctx.fillRect(bx + col * sq, by + bh - 7, sq, 7);
    }
    ctx.restore();

    ctx.strokeStyle = this._xmas ? '#fde047' : '#fbbf24';
    ctx.lineWidth = 2.5;
    roundRect(ctx, bx, by, bw, bh, 8);
    ctx.stroke();

    if (this._xmas) {
      // Fluffy snow cap resting along the top of the North Pole arch
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.roundRect(bx + 2, by - 5, bw - 4, 9, 5);
      ctx.fill();
    }

    // Bold modern italic FINISH callout
    ctx.fillStyle = this._xmas ? '#fef08a' : '#f8fafc';
    ctx.font = 'italic 900 22px "Barlow Condensed", Impact, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this._xmas ? `★ NORTH POLE ${gate.level} ★` : `LVL ${gate.level} FINISH`, x, by + bh * 0.52);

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
    if (this._xmas) {
      // Magical Santa's Sleigh & Reindeer Team gliding across the snowy sky pulling a live Christmas Countdown Banner!
      const isPortrait = h > w * 1.1;
      const span = w + 560;
      const bx = ((this.blimpX - time * 32) % span + span) % span - 160;
      const by = (isPortrait ? 204 : 138) + Math.sin(time * 2.1) * 9;

      ctx.save();
      ctx.translate(bx, by);

      // Soft golden stardust wake streaming behind sleigh
      for (let i = 0; i < 6; i++) {
        const sx = 54 + i * 26 + Math.sin(time * 5 + i) * 4;
        const sy = 4 + Math.sin(time * 4 + i * 1.3) * 7;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(253, 224, 71, 0.72)' : 'rgba(186, 230, 253, 0.65)';
        ctx.fillRect(sx - 2, sy - 2, 4, 4);
      }

      // Glowing lead Rudolph nose beacon at front of reindeer team!
      const noseGlow = ctx.createRadialGradient(-72, -10, 1, -72, -10, 16);
      noseGlow.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      noseGlow.addColorStop(0.4, 'rgba(239, 68, 68, 0.8)');
      noseGlow.addColorStop(1, 'rgba(239, 68, 68, 0)');
      ctx.fillStyle = noseGlow;
      ctx.beginPath();
      ctx.arc(-72, -10, 16, 0, Math.PI * 2);
      ctx.fill();

      // Twin prancing reindeer silhouettes pulling the sleigh (heading left!)
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.8)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-64, -5);
      ctx.lineTo(-10, 2);
      ctx.stroke();

      for (const [rx, ry, phase] of [[-58, -4, 0], [-34, -1, 1.8]]) {
        const gallop = Math.sin(time * 8 + phase) * 3;
        ctx.save();
        ctx.translate(rx, ry + gallop * 0.4);
        ctx.fillStyle = '#3b2416';
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(0, 0, 11, 5.5, -0.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Neck & head
        ctx.beginPath();
        ctx.ellipse(-10, -6, 5.5, 4, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Cute antlers
        ctx.strokeStyle = '#fcd34d';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-9, -10);
        ctx.lineTo(-7, -17);
        ctx.moveTo(-8, -13);
        ctx.lineTo(-4, -15);
        ctx.stroke();
        ctx.restore();
      }
      // Bright Rudolph red nose dot
      ctx.fillStyle = '#ff2a3c';
      ctx.beginPath();
      ctx.arc(-72, -10, 3.0, 0, Math.PI * 2);
      ctx.fill();

      // Festive Crimson & Gold Sleigh + Santa silhouette
      ctx.fillStyle = '#dc2626';
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-14, 0);
      ctx.quadraticCurveTo(-18, 13, 6, 13);
      ctx.lineTo(30, 13);
      ctx.quadraticCurveTo(38, 13, 36, -6);
      ctx.lineTo(24, -6);
      ctx.lineTo(18, 2);
      ctx.lineTo(-8, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Curved gold sleigh runner
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-20, 14);
      ctx.quadraticCurveTo(-15, 19, 34, 18);
      ctx.stroke();

      // Tiny Santa hat & gift sack inside sleigh
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(8, -4, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(2, -6);
      ctx.lineTo(10, -16);
      ctx.lineTo(15, -6);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(18, -11, 10, 11);

      // Trailing Glowing Christmas Countdown Banner!
      const wave = Math.sin(time * 3.8) * 3.5;
      const bannerX = 56;
      const bannerText = this._xmasBanner || 'MERRY CHRISTMAS!';
      ctx.font = 'italic 900 17px "Barlow Condensed", Impact, sans-serif';
      const bannerW = Math.max(188, ctx.measureText(bannerText).width + 38);
      const bannerH = 30;
      const bannerY = -bannerH * 0.5 + wave * 0.5;

      ctx.strokeStyle = 'rgba(253, 224, 71, 0.82)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(35, -2);
      ctx.lineTo(bannerX, bannerY + 5);
      ctx.moveTo(35, 8);
      ctx.lineTo(bannerX, bannerY + bannerH - 5);
      ctx.stroke();

      ctx.fillStyle = 'rgba(127, 29, 29, 0.94)';
      ctx.strokeStyle = '#fde047';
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

      ctx.fillStyle = '#16a34a';
      ctx.fillRect(bannerX + 2, bannerY + 2, bannerW - 18, 3.5);

      ctx.fillStyle = '#fef9c3';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bannerText, bannerX + bannerW * 0.47, bannerY + bannerH * 0.56 + wave * 0.45);

      ctx.restore();
      return;
    }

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

    // Soft outer neon halo (direct translucent rects — zero lighter pipeline flush!)
    ctx.globalAlpha = 0.24 * pulse;
    ctx.fillStyle = pal.glow;
    ctx.fillRect(x - 7, y - 7, w + 14, h + 14);
    ctx.globalAlpha = 0.36 * pulse;
    ctx.fillRect(x - 3, y - 3, w + 6, h + 6);
    ctx.globalAlpha = 1;

    // Dark glass billboard frame
    ctx.fillStyle = '#090e20';
    ctx.fillRect(x, y, w, h);
    ctx.globalAlpha = 0.42;
    ctx.fillStyle = pal.glow;
    ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
    ctx.globalAlpha = 1;

    // Crisp glowing neon tube frame
    ctx.strokeStyle = pal.core;
    ctx.lineWidth = 2.2;
    ctx.strokeRect(x, y, w, h);

    // Inner bright neon core highlight + arcade geometric emblem inside billboard
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 1.1;
    ctx.globalAlpha = 0.85 * pulse;
    if (vertical && h > 44) {
      ctx.beginPath();
      ctx.arc(x + w * 0.5, y + h * 0.34, Math.min(w * 0.32, 12), 0, Math.PI * 2);
      for (let ly = y + h * 0.58; ly < y + h - 8; ly += 8) {
        ctx.moveTo(x + 5, ly);
        ctx.lineTo(x + w - 5, ly);
      }
      ctx.stroke();
    } else {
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
          ctx.fillRect(cx - 2, topY - b.spireH - 2, 4, 4);
        }
      }
    }

    // Soft fast atmospheric mist band separating distant skyscrapers from midground
    ctx.fillStyle = partyActive ? 'rgba(131, 44, 118, 0.14)' : 'rgba(54, 78, 146, 0.16)';
    ctx.fillRect(0, h * 0.52, w, h * 0.48);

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

        // Cool moonlight top roof rim (or crisp white snow cap in Christmas Mode!)
        if (this._xmas) {
          ctx.fillStyle = 'rgba(224, 242, 254, 0.85)';
          ctx.fillRect(bx - 1, by - 2, b.w + 2, 5);
        } else {
          ctx.fillStyle = 'rgba(147, 197, 253, 0.18)';
          ctx.fillRect(bx, by, b.w, 2);
        }

        // Optional antenna + beacon
        if (b.hasAntenna) {
          const ax = bx + b.w * 0.72;
          ctx.fillStyle = '#1e294e';
          ctx.fillRect(ax - 1.2, by - 32, 2.4, 32);
          const blink = 0.4 + 0.6 * Math.abs(Math.sin(time * 3.1 + idx));
          ctx.fillStyle = `rgba(251, 113, 133, ${blink.toFixed(2)})`;
          ctx.fillRect(ax - 2, by - 34, 4, 4);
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
    mist2.addColorStop(0.55, partyActive ? 'rgba(157, 44, 116, 0.18)' : this._xmas ? 'rgba(125, 211, 252, 0.18)' : 'rgba(62, 88, 158, 0.22)');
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
          if (this._xmas) {
            ctx.strokeStyle = 'rgba(240, 249, 255, 0.9)';
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(bx, by + 18);
            ctx.lineTo(bx + b.w, by);
            ctx.stroke();
          }
        } else {
          ctx.fillRect(bx, by, b.w, b.h + 20);
          if (this._xmas) {
            ctx.fillStyle = 'rgba(240, 249, 255, 0.9)';
            ctx.fillRect(bx - 1, by - 3, b.w + 2, 6);
          }
        }

        // Subtle dark side shadow plane & crisp cyan rim along building corner
        ctx.fillStyle = 'rgba(4, 7, 16, 0.48)';
        ctx.fillRect(bx + b.w - 18, by, 18, b.h + 20);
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
      if (sx < -4 || sx > w + 4) continue;
      const sy = sp.yFrac * h + Math.sin(time * 1.8 + sp.seed) * 14;
      const alpha = 0.22 + 0.42 * Math.abs(Math.sin(time * 2.4 + sp.seed));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = sp.color;
      const d = sp.size * 2;
      ctx.fillRect(sx - sp.size, sy - sp.size, d, d);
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

    // Gentle calm pause between appearances (Mecha-Godzilla rises early on cycle 0!)
    const riseStart = cycleIdx === 0 ? 1.4 : 2.2;
    const riseEnd = riseStart + 1.9;
    const holdEnd = riseEnd + 5.8;
    const sinkEnd = holdEnd + 1.9;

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
    if (localT > riseEnd + 0.55 && localT < holdEnd - 0.55) {
      const u = (localT - (riseEnd + 0.55)) / (holdEnd - riseEnd - 1.1);
      roarPhase = Math.sin(u * Math.PI);
    }

    const roster = ['mechagodzilla', 'kong', 'hydra', 'mechagodzilla'];
    const kind = roster[cycleIdx % roster.length];
    const spriteEntry =
      kind === 'mechagodzilla'
        ? SPRITES.kaijuMechaGodzilla
        : kind === 'kong'
        ? SPRITES.kaijuKong
        : SPRITES.kaijuHydra;
    if (!spriteEntry || !spriteEntry.loaded || !spriteEntry.img) return;

    const img = spriteEntry.img;
    const isPortrait = h > w * 1.1;

    // Varied skyline anchor X (clamped cleanly inside viewport so full beast reads clearly)
    const xFracs = [0.60, 0.38, 0.54, 0.36];
    const baseFrac = xFracs[cycleIdx % xFracs.length];
    const drift = (localT - riseStart) * -3.6;
    const drawW = isPortrait
      ? (kind === 'hydra' ? 278 : 268)
      : (kind === 'hydra' ? 355 : 340);
    const drawH = drawW * (img.naturalHeight / Math.max(1, img.naturalWidth));

    const marginX = isPortrait ? drawW * 0.44 : drawW * 0.48;
    const kx = Math.max(marginX, Math.min(w - marginX, w * baseFrac + drift));

    // Anchor bottom cleanly behind Layer 2 midground skyscrapers so lower torso hides behind buildings
    const peakBottomY = isPortrait ? h - 228 : h - 108;
    const hideDropY = drawH * 0.88;
    const breathBob = Math.sin(time * 2.0 + cycleIdx) * 4.0 * emerge;
    const ky = peakBottomY + (1 - emerge) * hideDropY + breathBob;

    // Face inward toward the center of the skyline
    const flipX = baseFrac < 0.45 ? -1 : 1;
    const sway = Math.sin(time * 1.35 + cycleIdx) * 0.018 - roarPhase * 0.022;
    const roarScale = 1 + roarPhase * 0.024;
    const pulse = 0.55 + 0.45 * Math.sin(time * 10.5);

    ctx.save();
    ctx.translate(kx, ky);
    ctx.scale(flipX * roarScale, roarScale);
    ctx.rotate(sway);

    // 1. Soft Atmospheric Silhouette Backlight Halo (single smooth radial gradient, zero lighter flush!)
    const haloY = -drawH * 0.56;
    const haloR = drawW * 0.66;
    const halo = ctx.createRadialGradient(0, haloY, haloR * 0.1, 0, haloY, haloR);
    if (kind === 'mechagodzilla') {
      halo.addColorStop(0, `rgba(34, 211, 238, ${(0.24 + roarPhase * 0.14).toFixed(2)})`);
      halo.addColorStop(0.5, `rgba(236, 72, 153, ${(0.10 + roarPhase * 0.08).toFixed(2)})`);
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    } else if (kind === 'kong') {
      halo.addColorStop(0, `rgba(251, 191, 36, ${(0.20 + roarPhase * 0.12).toFixed(2)})`);
      halo.addColorStop(0.52, 'rgba(56, 189, 248, 0.09)');
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    } else {
      halo.addColorStop(0, `rgba(250, 204, 21, ${(0.24 + roarPhase * 0.14).toFixed(2)})`);
      halo.addColorStop(0.52, 'rgba(249, 115, 22, 0.10)');
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    }
    ctx.globalAlpha = emerge;
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, haloY, haloR, 0, Math.PI * 2);
    ctx.fill();

    // 2. Modern Illustrated Kaiju Sprite (blended subtly into night atmosphere so gameplay stays ultra-readable)
    const x0 = -drawW * 0.5;
    const y0 = -drawH;
    ctx.globalAlpha = 0.85 * emerge;
    ctx.drawImage(img, x0, y0, drawW, drawH);

    // 3. Live Animated Emissive Eye / Reactor / Atomic Surge Pulses (subtle, zero GPU pipeline flushes!)
    if (emerge > 0.35) {
      const fxStrength = emerge * (0.35 + roarPhase * 0.65 * pulse);
      if (kind === 'mechagodzilla') {
        // Pulsing crimson cybernetic eye flare
        const eyeX = x0 + drawW * 0.305;
        const eyeY = y0 + drawH * 0.148;
        const eyeR = drawW * (0.048 + roarPhase * 0.025);
        const eg = ctx.createRadialGradient(eyeX, eyeY, 1, eyeX, eyeY, eyeR);
        eg.addColorStop(0, `rgba(255, 240, 245, ${(0.82 * fxStrength).toFixed(2)})`);
        eg.addColorStop(0.45, `rgba(244, 63, 94, ${(0.62 * fxStrength).toFixed(2)})`);
        eg.addColorStop(1, 'rgba(244, 63, 94, 0)');
        ctx.globalAlpha = 1;
        ctx.fillStyle = eg;
        ctx.beginPath();
        ctx.arc(eyeX, eyeY, eyeR, 0, Math.PI * 2);
        ctx.fill();

        // Surging electric-cyan chest turbine core glow
        const coreX = x0 + drawW * 0.37;
        const coreY = y0 + drawH * 0.745;
        const coreR = drawW * (0.09 + roarPhase * 0.055 * pulse);
        const cg = ctx.createRadialGradient(coreX, coreY, 2, coreX, coreY, coreR);
        cg.addColorStop(0, `rgba(224, 242, 254, ${(0.70 * fxStrength).toFixed(2)})`);
        cg.addColorStop(0.48, `rgba(34, 211, 238, ${(0.44 * fxStrength).toFixed(2)})`);
        cg.addColorStop(1, 'rgba(34, 211, 238, 0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(coreX, coreY, coreR, 0, Math.PI * 2);
        ctx.fill();

        // Charging crimson-plasma throat glow during roar peak
        if (roarPhase > 0.12) {
          const mX = x0 + drawW * 0.245;
          const mY = y0 + drawH * 0.275;
          const mR = drawW * (0.065 + roarPhase * 0.045);
          const mg = ctx.createRadialGradient(mX, mY, 2, mX, mY, mR);
          mg.addColorStop(0, `rgba(255, 241, 242, ${(0.72 * roarPhase).toFixed(2)})`);
          mg.addColorStop(0.45, `rgba(244, 63, 94, ${(0.48 * roarPhase).toFixed(2)})`);
          mg.addColorStop(1, 'rgba(244, 63, 94, 0)');
          ctx.fillStyle = mg;
          ctx.beginPath();
          ctx.arc(mX, mY, mR, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (kind === 'kong') {
        // Soft warm amber-gold gaze aura over Kong's brow when roaring
        const gazeX = x0 + drawW * 0.50;
        const gazeY = y0 + drawH * 0.285;
        const gazeR = drawW * (0.09 + roarPhase * 0.035);
        const kg = ctx.createRadialGradient(gazeX, gazeY, 2, gazeX, gazeY, gazeR);
        kg.addColorStop(0, `rgba(254, 240, 138, ${(0.36 * fxStrength).toFixed(2)})`);
        kg.addColorStop(0.55, `rgba(251, 191, 36, ${(0.18 * fxStrength).toFixed(2)})`);
        kg.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.globalAlpha = 1;
        ctx.fillStyle = kg;
        ctx.beginPath();
        ctx.arc(gazeX, gazeY, gazeR, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Soft golden lightning aura pulsing around the 3 dragon heads during roar
        if (roarPhase > 0.1) {
          const heads = [
            [0.21, 0.365],
            [0.46, 0.21],
            [0.725, 0.32],
          ];
          ctx.globalAlpha = 1;
          for (const [hx, hy] of heads) {
            const cx = x0 + drawW * hx;
            const cy = y0 + drawH * hy;
            const r = drawW * (0.055 + roarPhase * 0.025);
            const hg = ctx.createRadialGradient(cx, cy, 1, cx, cy, r);
            hg.addColorStop(0, `rgba(254, 249, 195, ${(0.45 * roarPhase * pulse).toFixed(2)})`);
            hg.addColorStop(0.5, `rgba(250, 204, 21, ${(0.22 * roarPhase * pulse).toFixed(2)})`);
            hg.addColorStop(1, 'rgba(250, 204, 21, 0)');
            ctx.fillStyle = hg;
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }

    ctx.restore();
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

    // Christmas Mode Rooftop Seasonal Decor: Decorated Christmas Tree & Cheerful Snowman!
    if (this._xmas) {
      if (roof.decorSeed % 2 === 0 && roof.w >= 340) {
        // Twinkling decorated evergreen Christmas Tree
        const tx = roof.x + 56;
        const ty = roof.y;
        ctx.save();
        ctx.fillStyle = '#78350f';
        ctx.fillRect(tx - 6, ty - 14, 12, 14);
        ctx.strokeStyle = '#060912';
        ctx.lineWidth = 2.2;
        const tiers = [
          [ty - 12, 30, 26],
          [ty - 32, 24, 24],
          [ty - 50, 17, 22],
        ];
        for (const [baseY, halfW, tierH] of tiers) {
          ctx.fillStyle = '#15803d';
          ctx.beginPath();
          ctx.moveTo(tx - halfW, baseY);
          ctx.lineTo(tx, baseY - tierH);
          ctx.lineTo(tx + halfW, baseY);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          // Light snow dusting on bough tips
          ctx.fillStyle = '#f0f9ff';
          ctx.fillRect(tx - halfW + 4, baseY - 4, 8, 3);
          ctx.fillRect(tx + halfW - 12, baseY - 4, 8, 3);
        }
        // Twinkling tree baubles
        const treeOrns = [
          [-12, -20, '#ef4444'], [10, -18, '#facc15'], [0, -32, '#38bdf8'],
          [-9, -40, '#facc15'], [9, -42, '#ef4444'], [0, -54, '#f472b6'],
        ];
        for (let oi = 0; oi < treeOrns.length; oi++) {
          const [ox, oy, oc] = treeOrns[oi];
          ctx.fillStyle = oc;
          ctx.beginPath();
          ctx.arc(tx + ox, ty + oy, 3.1, 0, Math.PI * 2);
          ctx.fill();
        }
        // Shining golden star topper
        ctx.fillStyle = '#fde047';
        drawStarShape(ctx, tx, ty - 75, 5, 9, 4);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      } else if (roof.w >= 320) {
        // Cheerful Rooftop Snowman with carrot nose, scarf & top hat!
        const sx = roof.x + 52;
        const sy = roof.y;
        ctx.save();
        ctx.strokeStyle = '#060912';
        ctx.lineWidth = 2.2;
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(sx, sy - 16, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(sx, sy - 38, 12.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(sx, sy - 56, 9.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Festive crimson scarf
        ctx.fillStyle = '#dc2626';
        roundRect(ctx, sx - 10, sy - 48, 20, 5, 2);
        ctx.fill();
        ctx.fillRect(sx + 5, sy - 44, 5, 11);
        // Coal buttons & eyes
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(sx - 4, sy - 59, 2.5, 2.5);
        ctx.fillRect(sx + 1.5, sy - 59, 2.5, 2.5);
        ctx.fillRect(sx - 1.5, sy - 40, 3, 3);
        ctx.fillRect(sx - 1.5, sy - 33, 3, 3);
        // Carrot nose
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.moveTo(sx, sy - 56);
        ctx.lineTo(sx - 10, sy - 54);
        ctx.lineTo(sx, sy - 52);
        ctx.closePath();
        ctx.fill();
        // Little black top hat with red ribbon
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(sx - 11, sy - 66, 22, 3.5);
        ctx.fillRect(sx - 7, sy - 78, 14, 12);
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(sx - 7, sy - 69, 14, 3);
        ctx.restore();
      }
    }

    // Xavier-Exclusive Sleek Dark-Modern Illuminated Rooftop Birthday Billboard! (Classic Mode only)
    if (!this._xmas && roof.hasBirthdaySign) {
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

    if (!this._xmas && roof.hasBalloons) {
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

    // Main industrial midnight-steel building facade (zero per-rooftop gradient allocation)
    ctx.save();
    ctx.fillStyle = '#0d162d';
    ctx.fillRect(roof.x, roof.y, roof.w, buildingHeight);
    ctx.fillStyle = '#14203d';
    ctx.fillRect(roof.x, roof.y, roof.w, Math.min(buildingHeight, 95));
    ctx.fillStyle = '#070c1b';
    ctx.fillRect(roof.x, roof.y + buildingHeight * 0.65, roof.w, buildingHeight * 0.35);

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

    // Warm Glowing Architectural Building Windows (zero per-window gradient allocations for 60 FPS!)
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
        const winState = hash < 4 ? 0 : hash < 7 ? 1 : 2;

        // Recessed dark architectural window well
        ctx.fillStyle = '#050812';
        ctx.fillRect(wx - 2, wy - 2, winW + 4, winH + 4);

        if (winState === 2) {
          // Soft warm amber light spill directly around bright window
          ctx.fillStyle = 'rgba(251, 191, 36, 0.14)';
          ctx.fillRect(wx - 4, wy - 3, winW + 8, winH + 6);

          // Layered warm gold/amber glass (looks like a gradient at 10x speed!)
          ctx.fillStyle = '#d97706';
          ctx.fillRect(wx, wy, winW, winH);
          ctx.fillStyle = '#fde047';
          ctx.fillRect(wx, wy, winW, 18);
          ctx.fillStyle = '#fef9c3';
          ctx.fillRect(wx + 1, wy + 1, winW - 2, 7);
        } else if (winState === 1) {
          // Warm low-intensity dim interior room glow
          ctx.fillStyle = '#3b2914';
          ctx.fillRect(wx, wy, winW, winH);
          ctx.fillStyle = '#785422';
          ctx.fillRect(wx, wy, winW, 14);
        } else {
          // Unlit midnight reflective glass
          ctx.fillStyle = '#0b1329';
          ctx.fillRect(wx, wy, winW, winH);
          ctx.fillStyle = '#152344';
          ctx.fillRect(wx, wy, winW, 10);
        }

        // Subtle bottom window sill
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
    const pipeY = roof.y + 20;
    ctx.fillStyle = '#334155';
    ctx.fillRect(roof.x + 2, pipeY - 2, roof.w - 4, 6);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(roof.x + 2, pipeY - 2, roof.w - 4, 2);
    ctx.strokeStyle = '#050812';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(roof.x + 2, pipeY - 2, roof.w - 4, 6);

    const vPipeX = roof.x + 16;
    const vPipeH = Math.min(buildingHeight - 22, 165);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(vPipeX, pipeY, 8, vPipeH);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(vPipeX + 2, pipeY, 2.5, vPipeH);
    ctx.strokeRect(vPipeX, pipeY, 8, vPipeH);

    // Pipe mounting collars / brackets
    ctx.fillStyle = '#0b1120';
    for (let bx = roof.x + 48; bx < roof.x + roof.w - 28; bx += 76) {
      ctx.fillRect(bx, pipeY - 3.5, 5, 9);
    }
    ctx.fillRect(vPipeX - 1.5, pipeY + 34, 11, 4.5);
    ctx.fillRect(vPipeX - 1.5, pipeY + 86, 11, 4.5);

    // Subtle draped cables hanging underneath the steel ledge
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

    // =========================================================================
    // Industrial Metallic Grate Deck Running Surface (Preserves Exact roof.y!)
    // =========================================================================
    const deckX = roof.x - 5;
    const deckY = roof.y - 3;
    const deckW = roof.w + 10;
    const deckH = 20;

    // Layered metallic steel beam (zero gradient allocation per rooftop!)
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(deckX, deckY, deckW, deckH);
    ctx.fillStyle = '#475569';
    ctx.fillRect(deckX, deckY, deckW, 5);
    ctx.fillStyle = '#0b1120';
    ctx.fillRect(deckX, deckY + deckH - 4, deckW, 4);

    // Recessed industrial metal mesh grate panels batched into a SINGLE stroke call!
    const bayW = 92;
    const bayGap = 10;
    const bayStep = bayW + bayGap;
    const gy = roof.y + 1;
    const gh = 11.5;
    ctx.fillStyle = '#090f1e';
    for (let gx = roof.x + 8; gx < roof.x + roof.w - 28; gx += bayStep) {
      const bw = Math.min(bayW, roof.x + roof.w - 8 - gx);
      if (bw < 22) break;
      ctx.fillRect(gx, gy, bw, gh);
    }

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.34)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let gx = roof.x + 8; gx < roof.x + roof.w - 28; gx += bayStep) {
      const bw = Math.min(bayW, roof.x + roof.w - 8 - gx);
      if (bw < 22) break;
      ctx.moveTo(gx, gy + 4);
      ctx.lineTo(gx + bw, gy + 4);
      ctx.moveTo(gx, gy + 8);
      ctx.lineTo(gx + bw, gy + 8);
      for (let mx = gx + 7; mx < gx + bw; mx += 7) {
        ctx.moveTo(mx, gy);
        ctx.lineTo(mx, gy + gh);
      }
    }
    ctx.stroke();

    // Crisp outer steel beam border
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = '#050812';
    ctx.strokeRect(deckX, deckY, deckW, deckH);

    // Subtle industrial bolt rivets along lower steel flange
    ctx.fillStyle = 'rgba(148, 163, 184, 0.45)';
    for (let rx = roof.x + 6; rx < roof.x + roof.w - 6; rx += 34) {
      ctx.fillRect(rx, roof.y + 13.5, 2.5, 2.2);
    }

    // Xavier-Exclusive Superhero Birthday Party Bunting (Classic Mode) OR Twinkling Christmas Lights + Icicles (Christmas Mode!)
    if (!this._xmas && roof.hasPartyBunting) {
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

    if (this._xmas) {
      // Fluffy white snow blanket sitting right along the running deck edge (preserves exact roof.y!)
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(deckX, roof.y - 4, deckW, 9);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(deckX + 2, roof.y - 4.5, deckW - 4, 5.5);

      // Soft billowy snow scallops & glistening ice-blue icicles hanging beneath ledge!
      ctx.fillStyle = 'rgba(186, 230, 253, 0.88)';
      ctx.beginPath();
      let icIdx = 0;
      for (let ix = deckX + 10; ix < deckX + deckW - 14; ix += 24) {
        const len = 10 + ((icIdx * 7 + roof.decorSeed * 3) % 13);
        ctx.moveTo(ix, roof.y + 4);
        ctx.lineTo(ix + 5.5, roof.y + 4 + len);
        ctx.lineTo(ix + 11, roof.y + 4);
        icIdx++;
      }
      ctx.fill();

      // Twinkling multi-colored Christmas Fairy String Lights draped below the snowy deck!
      const bulbColors = ['#ef4444', '#facc15', '#22c55e', '#38bdf8'];
      const bTick = Math.floor(time * 4);
      let bi = 0;
      for (let bx = roof.x + 14; bx < roof.x + roof.w - 14; bx += 26) {
        const bc = bulbColors[(bi + roof.decorSeed) % bulbColors.length];
        const bright = (bi + bTick) % 2 === 0;
        const by = roof.y + 21 + ((bi % 2) * 2.5);
        ctx.fillStyle = bc;
        ctx.globalAlpha = bright ? 0.34 : 0.14;
        ctx.beginPath();
        ctx.arc(bx, by, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = bright ? 1 : 0.65;
        ctx.beginPath();
        ctx.arc(bx, by, 3.1, 0, Math.PI * 2);
        ctx.fill();
        bi++;
      }
      ctx.globalAlpha = 1;
    } else {
      // Crisp Luminous Cyan-Tinted Highlight along the Running Edge (zero lighter pipeline flush!)
      ctx.fillStyle = 'rgba(56, 189, 248, 0.44)';
      ctx.fillRect(deckX + 2, roof.y - 3.5, deckW - 4, 4.5);
      ctx.fillStyle = '#bae6fd';
      ctx.fillRect(deckX + 3, roof.y - 2, deckW - 6, 2.4);
    }

    ctx.restore();
  }

  _drawRooftopCables(ctx, rooftops, worldWidth, time) {
    if (!rooftops || rooftops.length < 2) return;
    ctx.save();
    ctx.lineCap = 'round';
    const xmasBulbs = ['#ef4444', '#facc15', '#22c55e', '#38bdf8'];
    const blinkTick = Math.floor(time * 4);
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
      const topSag = Math.min(54, gap * 0.24 + 16);
      const cables = [
        { yOff1: 24, yOff2: 26, sag: topSag, width: 2.6, color: '#060a14' },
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

      if (this._xmas) {
        // Glowing twinkling Christmas Fairy Lights strung right across the rooftop gap!
        const y0 = r1.y + 24;
        const cy = baseMidY + 24 + topSag + sway;
        const y2 = r2.y + 26;
        const steps = Math.max(4, Math.min(9, Math.floor(gap / 24)));
        for (let s = 1; s < steps; s++) {
          const u = s / steps;
          const bx = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
          const by = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy + u * u * y2;
          const bc = xmasBulbs[(s + i) % xmasBulbs.length];
          const lit = (s + blinkTick) % 2 === 0;
          ctx.fillStyle = bc;
          ctx.globalAlpha = lit ? 0.35 : 0.14;
          ctx.beginPath();
          ctx.arc(bx, by + 3, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = lit ? 1 : 0.7;
          ctx.beginPath();
          ctx.arc(bx, by + 3, 3.0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      } else {
        // Subtle cool cyan moonlight sheen along the top cable
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.22)';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(x1, r1.y + 23.2);
        ctx.quadraticCurveTo(midX, baseMidY + 23.2 + topSag + sway, x2, r2.y + 25.2);
        ctx.stroke();
      }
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

      // 1. Soft vertical neon glow aura behind each post (direct translucent fills, zero lighter flush!)
      for (const post of posts) {
        const px = x + post.dx;
        ctx.fillStyle = post.glow;
        ctx.globalAlpha = 0.24;
        ctx.fillRect(px - 14, y - post.h - 6, 28, post.h + 6);
        ctx.globalAlpha = 0.36;
        ctx.fillRect(px - 8, y - post.h - 2, 16, post.h + 2);
      }
      ctx.globalAlpha = 1;

      // 2. Glossy neon-striped posts + metallic steel base collars (zero ctx.clip(), batched stripes!)
      for (let i = 0; i < posts.length; i++) {
        const post = posts[i];
        const px = x + post.dx - post.w * 0.5;
        const topY = y - post.h;

        // Luminous crisp white-silver core
        ctx.fillStyle = '#e2e8f0';
        roundRect(ctx, px, topY, post.w, post.h, 4);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(px + 2, topY + 2, post.w * 0.42, post.h - 34);

        // Batched glossy diagonal red / cyan-blue neon accent stripes (exact post bounds, zero clip!)
        ctx.fillStyle = post.stripe;
        ctx.beginPath();
        const stripeStep = 18;
        const leftX = px + 0.8;
        const rightX = px + post.w - 0.8;
        for (let sy = topY + 8; sy < y - 36; sy += stripeStep) {
          ctx.moveTo(leftX, sy + 5);
          ctx.lineTo(rightX, sy - 1);
          ctx.lineTo(rightX, sy + 6.5);
          ctx.lineTo(leftX, sy + 12.5);
          ctx.closePath();
        }
        ctx.fill();

        // Crisp vertical glossy specular sheen ridge
        ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
        ctx.fillRect(px + post.w * 0.22, topY + 2, post.w * 0.24, post.h - 34);

        // Crisp dark outline around post tube
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = INK;
        roundRect(ctx, px, topY, post.w, post.h, 4);
        ctx.stroke();

        // Industrial cylindrical metallic steel base + color-coded neon collar band
        const baseW = post.w + 6;
        const baseX = x + post.dx - baseW * 0.5;
        ctx.fillStyle = '#334155';
        roundRect(ctx, baseX, y - 34, baseW, 34, 3.5);
        ctx.fill();
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(baseX + 3, y - 33, baseW * 0.34, 32);
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = INK;
        roundRect(ctx, baseX, y - 34, baseW, 34, 3.5);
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

      // 3. Subtle Animated Crackling Electric Arcs & Sparks around outer & inner posts (zero lighter flush!)
      const arcTick = Math.floor(time * 13);
      ctx.save();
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

        ctx.strokeStyle = a.color;
        ctx.lineWidth = 4.2;
        ctx.globalAlpha = 0.65;
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let s = 1; s < pts.length; s++) ctx.lineTo(pts[s][0], pts[s][1]);
        ctx.stroke();

        ctx.strokeStyle = a.core;
        ctx.lineWidth = 1.6;
        ctx.globalAlpha = 0.96;
        ctx.stroke();

        const midPt = pts[2];
        ctx.fillStyle = a.core;
        ctx.fillRect(midPt[0] + a.dir * 5 - 1.8, midPt[1] - 5.8, 3.6, 3.6);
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

    if (hz.type === 'daniel' || hz.type === 'krystina') {
      const isDaniel = hz.type === 'daniel';
      const stride = Math.sin(hz.phase * (isDaniel ? 1.6 : 1.45));
      const bobY = hz.knockedAway ? 0 : -Math.abs(stride) * (isDaniel ? 7.2 : 6.4);
      const tilt = hz.knockedAway ? 0 : stride * (isDaniel ? 0.062 : 0.052);
      const sx = hz.knockedAway ? 1 : 1 + Math.cos(hz.phase * 3.0) * 0.032;
      const sy = hz.knockedAway ? 1 : 1 - Math.cos(hz.phase * 3.0) * 0.032;

      // Grounded metallic-deck contact shadow + soft colored rim-light halo (zero lighter flush!)
      if (!hz.knockedAway) {
        ctx.fillStyle = 'rgba(4, 7, 16, 0.56)';
        ctx.beginPath();
        ctx.ellipse(0, 1.5, 32, 7.0, 0, 0, Math.PI * 2);
        ctx.fill();

        const rim = ctx.createRadialGradient(0, -64, 10, 0, -64, 68);
        if (isDaniel) {
          rim.addColorStop(0, 'rgba(250, 204, 21, 0.30)');
          rim.addColorStop(0.55, 'rgba(234, 179, 8, 0.12)');
          rim.addColorStop(1, 'rgba(250, 204, 21, 0)');
        } else {
          rim.addColorStop(0, 'rgba(244, 114, 182, 0.28)');
          rim.addColorStop(0.55, 'rgba(225, 29, 72, 0.11)');
          rim.addColorStop(1, 'rgba(244, 114, 182, 0)');
        }
        ctx.fillStyle = rim;
        ctx.beginPath();
        ctx.arc(0, -64, 68, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw Daniel or Krystina illustrated sprite
      const spriteImg = getReadySprite(isDaniel ? 'daniel' : 'krystina');
      const targetH = isDaniel ? 128 : 122;
      ctx.save();
      ctx.translate(0, bobY + 2);
      ctx.rotate(tilt);
      ctx.scale(sx, sy);
      if (spriteImg) {
        const targetW = targetH * (spriteImg.naturalWidth / spriteImg.naturalHeight);
        ctx.drawImage(spriteImg, -targetW * 0.5, -targetH, targetW, targetH);
      } else {
        ctx.fillStyle = isDaniel ? '#facc15' : '#f472b6';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 3;
        roundRect(ctx, -20, -104, 40, 104, 14);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();

      // Upgraded Arcade Speech Bubble above head
      const bubbleY = -targetH - 26 + bobY * 0.5 + Math.sin(time * 5 + hz.phase) * 2.5;
      const bubbleText = isDaniel
        ? (hz.knockedAway ? 'CARN THE TIGES!' : 'GO THE TIGERS!')
        : (hz.knockedAway ? 'OH YOU BOYS!' : 'STOP THAT BOYS!');

      ctx.save();
      ctx.translate(0, bubbleY);

      ctx.font = 'italic 900 18px "Barlow Condensed", Impact, sans-serif';
      const labelW = ctx.measureText(bubbleText).width;
      const bw = Math.max(122, labelW + 34);
      const bh = 30;

      // Crisp drop shadow
      ctx.fillStyle = 'rgba(4, 7, 14, 0.65)';
      roundRect(ctx, -bw * 0.5 + 3, -bh * 0.5 + 3, bw, bh, 11);
      ctx.fill();

      // Speech bubble body (Richmond Tigers gold/black for Daniel, crisp warm white/rose for Krystina)
      if (isDaniel) {
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 2.6;
        roundRect(ctx, -bw * 0.5, -bh * 0.5, bw, bh, 11);
        ctx.fill();
        ctx.stroke();

        // Diagonal yellow Tigers sash stripe on left accent edge
        ctx.fillStyle = '#facc15';
        ctx.fillRect(-bw * 0.5 + 6, -bh * 0.5 + 4, 5, bh - 8);

        // Pointer tail
        ctx.fillStyle = '#0f172a';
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

        ctx.fillStyle = '#fde047';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(bubbleText, 4, 1);
      } else {
        ctx.fillStyle = '#fff1f2';
        ctx.strokeStyle = '#050812';
        ctx.lineWidth = 2.6;
        roundRect(ctx, -bw * 0.5, -bh * 0.5, bw, bh, 11);
        ctx.fill();
        ctx.stroke();

        // Pointer tail
        ctx.fillStyle = '#fff1f2';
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

        ctx.fillStyle = '#be123c';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(bubbleText, 0, 1);
      }

      // Sleek dark-glass nameplate pill tucked neatly above the speech bubble
      const tagText = isDaniel ? 'DANIEL' : 'KRYSTINA';
      ctx.font = '800 11px "Space Grotesk", system-ui, sans-serif';
      const tw = ctx.measureText(tagText).width + 18;
      const th = 18;
      const ty = -bh * 0.5 - th - 5;
      ctx.fillStyle = 'rgba(9, 14, 28, 0.92)';
      ctx.strokeStyle = isDaniel ? 'rgba(250, 204, 21, 0.90)' : 'rgba(244, 114, 182, 0.90)';
      ctx.lineWidth = 1.6;
      roundRect(ctx, -tw * 0.5, ty, tw, th, 9);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isDaniel ? '#fef08a' : '#fbcfe8';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tagText, 0, ty + th * 0.53);

      ctx.restore();

      ctx.restore();
      return;
    }

    if (hz.type === 'santa' || hz.type === 'rudolph' || hz.type === 'reindeer') {
      const isSanta = hz.type === 'santa';
      const isRudolph = hz.type === 'rudolph';
      const stride = Math.sin(hz.phase * (isSanta ? 1.55 : 2.15));
      const bobY = hz.knockedAway ? 0 : -Math.abs(stride) * (isSanta ? 7.0 : 10.5);
      const tilt = hz.knockedAway ? 0 : stride * (isSanta ? 0.055 : 0.085);
      const sx = hz.knockedAway ? 1 : 1 + Math.cos(hz.phase * 3.1) * 0.032;
      const sy = hz.knockedAway ? 1 : 1 - Math.cos(hz.phase * 3.1) * 0.032;

      // Grounded snowy-deck contact shadow + festive halo (zero lighter pipeline flush!)
      if (!hz.knockedAway) {
        ctx.fillStyle = 'rgba(4, 10, 24, 0.56)';
        ctx.beginPath();
        ctx.ellipse(0, 1.5, isSanta ? 35 : 34, 7.2, 0, 0, Math.PI * 2);
        ctx.fill();

        const rim = ctx.createRadialGradient(0, -64, 10, 0, -64, 72);
        if (isSanta) {
          rim.addColorStop(0, 'rgba(239, 68, 68, 0.30)');
          rim.addColorStop(0.55, 'rgba(250, 204, 21, 0.14)');
          rim.addColorStop(1, 'rgba(239, 68, 68, 0)');
        } else if (isRudolph) {
          rim.addColorStop(0, 'rgba(244, 63, 94, 0.30)');
          rim.addColorStop(0.55, 'rgba(34, 197, 94, 0.12)');
          rim.addColorStop(1, 'rgba(244, 63, 94, 0)');
        } else {
          rim.addColorStop(0, 'rgba(56, 189, 248, 0.28)');
          rim.addColorStop(0.55, 'rgba(250, 204, 21, 0.12)');
          rim.addColorStop(1, 'rgba(56, 189, 248, 0)');
        }
        ctx.fillStyle = rim;
        ctx.beginPath();
        ctx.arc(0, -64, 72, 0, Math.PI * 2);
        ctx.fill();
      }

      const spriteImg = getReadySprite(isSanta ? 'santa' : isRudolph ? 'rudolph' : 'reindeer');
      const targetH = isSanta ? 128 : 114;
      ctx.save();
      ctx.translate(0, bobY + 2);
      ctx.rotate(tilt);
      ctx.scale(sx, sy);
      if (spriteImg) {
        const targetW = targetH * (spriteImg.naturalWidth / spriteImg.naturalHeight);
        ctx.drawImage(spriteImg, -targetW * 0.5, -targetH, targetW, targetH);

        // Live pulsing shiny red nose beacon right on Rudolph's nose!
        if (isRudolph && !hz.knockedAway) {
          const nosePulse = 0.65 + 0.35 * Math.sin(time * 9 + hz.phase);
          const nx = -targetW * 0.42;
          const ny = -targetH * 0.65;
          const nr = 16 + nosePulse * 7;
          const ng = ctx.createRadialGradient(nx, ny, 2, nx, ny, nr);
          ng.addColorStop(0, `rgba(255, 240, 240, ${(0.88 * nosePulse).toFixed(2)})`);
          ng.addColorStop(0.4, `rgba(239, 68, 68, ${(0.72 * nosePulse).toFixed(2)})`);
          ng.addColorStop(1, 'rgba(239, 68, 68, 0)');
          ctx.fillStyle = ng;
          ctx.beginPath();
          ctx.arc(nx, ny, nr, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        ctx.fillStyle = isSanta ? '#dc2626' : '#b45309';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 3;
        roundRect(ctx, -20, -100, 40, 100, 14);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();

      // Festive Christmas Speech Bubble above Santa / Rudolph / Reindeer!
      const bubbleY = -targetH - 26 + bobY * 0.5 + Math.sin(time * 5 + hz.phase) * 2.5;
      const bubbleText = isSanta
        ? (hz.knockedAway ? 'NICE LIST!' : 'HO HO HO!')
        : isRudolph
        ? (hz.knockedAway ? 'SO BRIGHT!' : 'MERRY CHRISTMAS!')
        : (hz.knockedAway ? 'JINGLE BELLS!' : 'JINGLE ALL THE WAY!');

      ctx.save();
      ctx.translate(0, bubbleY);

      ctx.font = 'italic 900 18px "Barlow Condensed", Impact, sans-serif';
      const labelW = ctx.measureText(bubbleText).width;
      const bw = Math.max(114, labelW + 34);
      const bh = 30;

      ctx.fillStyle = 'rgba(4, 7, 14, 0.65)';
      roundRect(ctx, -bw * 0.5 + 3, -bh * 0.5 + 3, bw, bh, 11);
      ctx.fill();

      // Festive red/gold/snow-white speech bubble
      ctx.fillStyle = isSanta ? '#991b1b' : '#f0fdf4';
      ctx.strokeStyle = isSanta ? '#fde047' : isRudolph ? '#dc2626' : '#16a34a';
      ctx.lineWidth = 2.6;
      roundRect(ctx, -bw * 0.5, -bh * 0.5, bw, bh, 11);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isSanta ? '#991b1b' : '#f0fdf4';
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

      ctx.fillStyle = isSanta ? '#fef08a' : isRudolph ? '#b91c1c' : '#15803d';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bubbleText, 0, 1);

      // Sleek festive nameplate pill tucked above speech bubble!
      const tagText = isSanta ? 'SANTA' : isRudolph ? 'RUDOLPH' : (hz.variant && hz.variant !== 'default' ? hz.variant : 'DASHER');
      ctx.font = '800 11px "Space Grotesk", system-ui, sans-serif';
      const tw = ctx.measureText(tagText).width + 18;
      const th = 18;
      const ty = -bh * 0.5 - th - 5;
      ctx.fillStyle = 'rgba(9, 14, 28, 0.92)';
      ctx.strokeStyle = isSanta ? 'rgba(253, 224, 71, 0.92)' : isRudolph ? 'rgba(248, 113, 113, 0.92)' : 'rgba(52, 211, 153, 0.92)';
      ctx.lineWidth = 1.6;
      roundRect(ctx, -tw * 0.5, ty, tw, th, 9);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isSanta ? '#fef08a' : isRudolph ? '#fecaca' : '#a7f3d0';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tagText, 0, ty + th * 0.53);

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

    // 1. Soft Layered Warm Outer Glow (feathered & compact for fast mobile fill rate)
    const glowR = (item.radius + 11) * pulse;
    if (item.type === 'cupcake') {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.beginPath();
      ctx.arc(0, 0, glowR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(244, 114, 182, 0.16)';
      ctx.beginPath();
      ctx.arc(0, 0, glowR * 0.62, 0, Math.PI * 2);
      ctx.fill();
    } else if (item.type === 'gift') {
      ctx.fillStyle = 'rgba(244, 63, 94, 0.09)';
      ctx.beginPath();
      ctx.arc(0, 0, glowR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(251, 191, 36, 0.17)';
      ctx.beginPath();
      ctx.arc(0, 0, glowR * 0.62, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = 'rgba(249, 115, 22, 0.08)';
      ctx.beginPath();
      ctx.arc(0, 0, glowR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(253, 224, 71, 0.16)';
      ctx.beginPath();
      ctx.arc(0, 0, glowR * 0.62, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Angled Golden-Orange Flame / Motion Trail + Trailing Sparks (fast straight segments & rects!)
    ctx.save();
    const trailAngle = item.type === 'basketball' ? -0.32 : -0.52;
    ctx.rotate(trailAngle);

    const tailLen = 42 + Math.sin(time * 12 + item.phase) * 4;
    ctx.fillStyle = 'rgba(249, 115, 22, 0.30)';
    ctx.beginPath();
    ctx.moveTo(4, -9);
    ctx.lineTo(-tailLen, 0);
    ctx.lineTo(4, 9);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(253, 224, 71, 0.56)';
    ctx.beginPath();
    ctx.moveTo(2, -5);
    ctx.lineTo(-tailLen * 0.68, 0);
    ctx.lineTo(2, 5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(254, 240, 138, 0.72)';
    ctx.fillRect(-26, -6.5, 20, 1.8);
    ctx.fillRect(-22, 4.7, 16, 1.8);

    for (let k = 0; k < 2; k++) {
      const tSpark = (time * 1.9 + item.phase * 0.4 + k * 0.45) % 1;
      const spX = -14 - tSpark * 32;
      const spY = Math.sin(k * 2.4 + item.phase) * 9 * (0.4 + tSpark);
      const sz = (1 - tSpark) * 3.6 + 1.2;
      ctx.fillStyle = k === 0 ? 'rgba(255, 255, 255, 0.88)' : 'rgba(253, 224, 71, 0.84)';
      ctx.fillRect(spX - sz * 0.5, spY - sz * 0.5, sz, sz);
    }
    ctx.restore();

    // 3. Crisp Glossy Silhouette Render (zero per-item gradient objects!)
    ctx.strokeStyle = '#050812';
    ctx.lineWidth = 3;

    if (this._xmas) {
      if (item.type === 'footy') {
        // Festive Red & White Peppermint Candy Cane!
        ctx.rotate(-0.28 + Math.sin(time * 4 + item.phase) * 0.14);
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#050812';
        ctx.lineWidth = 11.5;
        ctx.beginPath();
        ctx.moveTo(4, 17);
        ctx.lineTo(4, -7);
        ctx.arc(-4, -7, 8, 0, Math.PI, true);
        ctx.stroke();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 7.2;
        ctx.stroke();

        ctx.strokeStyle = '#dc2626';
        ctx.setLineDash([5, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
      } else if (item.type === 'basketball') {
        // Glossy Red & Gold Christmas Bauble Ornament!
        ctx.rotate(Math.sin(time * 3.5 + item.phase) * 0.18);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(-5, -21, 10, 6);
        ctx.strokeRect(-5, -21, 10, 6);

        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.arc(0, 1, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Gold zig-zag festive band across bauble
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-14, 1);
        ctx.lineTo(-7, -4);
        ctx.lineTo(0, 4);
        ctx.lineTo(7, -4);
        ctx.lineTo(14, 1);
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.beginPath();
        ctx.arc(-5, -5, 4, 0, Math.PI * 2);
        ctx.fill();
      } else if (item.type === 'gift') {
        // Festive Emerald & Crimson Wrapped Christmas Present!
        ctx.rotate(Math.sin(time * 4.2 + item.phase) * 0.14);
        ctx.fillStyle = '#16a34a';
        roundRect(ctx, -16, -11, 32, 26, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#22c55e';
        roundRect(ctx, -18, -16, 36, 9, 3);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#dc2626';
        ctx.fillRect(-4, -15, 8, 29);
        ctx.strokeRect(-4, -15, 8, 29);
        ctx.fillRect(-15, -1, 30, 6.5);

        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.ellipse(-7, -20, 7.5, 4.8, -0.35, 0, Math.PI * 2);
        ctx.ellipse(7, -20, 7.5, 4.8, 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (item.type === 'cupcake') {
        // Shining Frosted Christmas Star Cookie!
        ctx.rotate(Math.sin(time * 3.8 + item.phase) * 0.18);
        ctx.fillStyle = '#fde047';
        drawStarShape(ctx, 0, 0, 5, 19, 9);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(0, 0, 4.2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Cute Iced Gingerbread Man Cookie!
        ctx.rotate(Math.sin(time * 4 + item.phase) * 0.16);
        ctx.fillStyle = '#b45309';
        // Arms & legs
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#050812';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(-13, -1); ctx.lineTo(13, -1);
        ctx.moveTo(0, 2); ctx.lineTo(-8, 15);
        ctx.moveTo(0, 2); ctx.lineTo(8, 15);
        ctx.stroke();
        ctx.strokeStyle = '#b45309';
        ctx.lineWidth = 6;
        ctx.stroke();
        // Body & head
        ctx.strokeStyle = '#050812';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.ellipse(0, 2, 8.5, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, -11, 8.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Icing eyes & red/green gumdrop buttons
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(-4, -13, 2.4, 2.4);
        ctx.fillRect(1.6, -13, 2.4, 2.4);
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.arc(0, -1, 2.3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#22c55e';
        ctx.beginPath(); ctx.arc(0, 5, 2.3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      return;
    }

    if (item.type === 'footy') {
      // Classic Red Sherrin AFL Footy!
      ctx.rotate(-0.35 + Math.sin(time * 4 + item.phase) * 0.14);
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.ellipse(0, 0, 21, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Glossy top leather specular highlight
      ctx.fillStyle = 'rgba(255, 255, 255, 0.40)';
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
      ctx.fillStyle = '#f97316';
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
      ctx.fillStyle = 'rgba(255, 255, 255, 0.48)';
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
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(0, 20);
      ctx.lineTo(-18, -14);
      ctx.lineTo(18, -14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Golden toasted crust
      ctx.fillStyle = '#d97706';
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
    if (this._xmas) {
      ctx.fillStyle =
        pu.character === 'kaia'
          ? 'rgba(244, 114, 182, 0.52)'
          : 'rgba(52, 211, 153, 0.48)';
    } else {
      ctx.fillStyle =
        pu.character === 'xavier'
          ? 'rgba(56, 189, 248, 0.35)'
          : pu.character === 'kaia'
            ? 'rgba(192, 132, 252, 0.52)'
            : 'rgba(250, 204, 21, 0.42)';
    }
    drawStarShape(ctx, 0, 0, 8, 42 * pulse, 28 * pulse);
    ctx.fill();
    ctx.restore();

    ctx.scale(pulse, pulse);
    if (this._xmas) {
      if (pu.character === 'kaia') {
        drawPinkTrollBadgeIcon(ctx, 0, 0, 26);
      } else {
        drawBuddyElfBadgeIcon(ctx, 0, 0, 26);
      }
    } else if (pu.character === 'xavier') {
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

    if (this._xmas) {
      if (player.character === 'kaia') {
        // Pink-Haired Troll sparkling hot-pink & rainbow musical glitter arc!
        const slashEase = 1 - Math.pow(1 - Math.min(1, p / 0.72), 3);
        const slashAlpha = p < 0.12 ? p / 0.12 : Math.max(0, (1 - p) / 0.88);
        ctx.globalAlpha = Math.min(1, slashAlpha * 1.15);
        ctx.translate(player.x + 18, player.y - player.height * 0.56);
        ctx.rotate(-0.65 + slashEase * 1.55);

        ctx.strokeStyle = 'rgba(244, 114, 182, 0.42)';
        ctx.lineWidth = 22;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(0, 0, 48, -Math.PI * 0.52, Math.PI * 0.26);
        ctx.stroke();

        ctx.strokeStyle = '#ec4899';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(0, 0, 48, -Math.PI * 0.48, Math.PI * 0.24);
        ctx.stroke();

        ctx.strokeStyle = '#67e8f9';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, 48, -Math.PI * 0.44, Math.PI * 0.2);
        ctx.stroke();

        const tipAng = Math.PI * 0.22;
        ctx.fillStyle = '#fef08a';
        drawStarShape(ctx, Math.cos(tipAng) * 48, Math.sin(tipAng) * 48, 5, 13, 5);
        ctx.fill();
      } else {
        // Buddy the Elf festive red-and-white candy-cane garland swing rope!
        const midX = (handX + tipX) * 0.5;
        const midY = (handY + tipY) * 0.5;
        const sag = (1 - swingBlend) * 12;

        ctx.beginPath();
        ctx.moveTo(handX, handY);
        ctx.quadraticCurveTo(midX, midY + sag, tipX, tipY);
        ctx.lineCap = 'round';
        ctx.lineWidth = 8.5;
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.30)';
        ctx.stroke();

        ctx.lineWidth = 5.4;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();

        ctx.save();
        ctx.setLineDash([8, 8]);
        ctx.lineDashOffset = -time * 48;
        ctx.lineWidth = 4.6;
        ctx.strokeStyle = '#dc2626';
        ctx.stroke();
        ctx.restore();

        if (p < 0.28) {
          ctx.fillStyle = '#fef08a';
          drawStarShape(ctx, handX, handY, 5, 10 + p * 18, 4 + p * 8);
          ctx.fill();
        }
      }
      ctx.restore();
      return;
    }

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

    // 2. Non-destructive colored rim-light / glow halo (direct layered fills — zero sync stalls!)
    const auraY = -player.height * 0.52;
    const auraR = Math.max(52, player.height * 0.62);
    const outerHeroCol = partyActive
      ? 'rgba(244, 114, 182, 0.16)'
      : this._xmas && player.hasSuit
      ? player.character === 'kaia'
        ? 'rgba(244, 114, 182, 0.22)'
        : 'rgba(52, 211, 153, 0.22)'
      : player.hasSuit
      ? player.character === 'kaia'
        ? 'rgba(192, 132, 252, 0.18)'
        : player.character === 'xavier'
        ? 'rgba(56, 189, 248, 0.18)'
        : 'rgba(244, 63, 94, 0.16)'
      : 'rgba(56, 189, 248, 0.12)';
    const innerHeroCol = partyActive
      ? 'rgba(56, 189, 248, 0.22)'
      : this._xmas && player.hasSuit
      ? player.character === 'kaia'
        ? 'rgba(251, 207, 232, 0.24)'
        : 'rgba(254, 240, 138, 0.22)'
      : player.hasSuit
      ? player.character === 'kaia'
        ? 'rgba(56, 189, 248, 0.22)'
        : 'rgba(186, 230, 253, 0.22)'
      : 'rgba(186, 230, 253, 0.18)';
    ctx.fillStyle = outerHeroCol;
    ctx.beginPath();
    ctx.arc(0, auraY, auraR, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = innerHeroCol;
    ctx.beginPath();
    ctx.arc(0, auraY, auraR * 0.64, 0, Math.PI * 2);
    ctx.fill();

    // 3. Kinetic speed lines / airborne boost sparks (batched, zero gradient allocations!)
    ctx.lineCap = 'round';
    if (!player.grounded || player.swingTimer > 0) {
      ctx.strokeStyle = player.vy < 0 ? 'rgba(253, 224, 71, 0.58)' : 'rgba(125, 211, 252, 0.50)';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const sy = -player.height * (0.24 + i * 0.22);
        const len = 22 + ((i * 9 + Math.floor(time * 24)) % 16);
        ctx.moveTo(-12, sy);
        ctx.lineTo(-12 - len, sy + (player.vy < 0 ? 10 : 4));
      }
      ctx.stroke();

      if (player.vy < 40) {
        for (let k = 0; k < 2; k++) {
          const tSp = (time * 3.4 + k * 0.45) % 1;
          const spX = -14 - tSp * 24 + Math.sin(k * 2.5) * 4;
          const spY = -10 + tSp * 22;
          ctx.fillStyle = k === 0 ? 'rgba(254, 240, 138, 0.85)' : 'rgba(251, 146, 60, 0.78)';
          ctx.beginPath();
          ctx.arc(spX, spY, (1 - tSp) * 2.6 + 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else {
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.30)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let i = 0; i < 2; i++) {
        const ly = -12 - i * 16;
        const offset = (time * 160 + i * 18) % 18;
        ctx.moveTo(-18 - offset * 0.3, ly);
        ctx.lineTo(-34 - offset, ly);
      }
      ctx.stroke();
    }

    // Transform glow pop!
    if (player.transformTimer > 0) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, player.transformTimer * 1.4);
      ctx.fillStyle = this._xmas
        ? player.character === 'kaia'
          ? '#f472b6'
          : '#22c55e'
        : player.character === 'xavier'
          ? '#38bdf8'
          : player.character === 'kaia'
            ? '#c084fc'
            : '#facc15';
      drawStarShape(ctx, 0, -player.height * 0.5, 10, 78, 48);
      ctx.fill();
      ctx.restore();
    }

    // Party rainbow aura ring
    if (partyActive) {
      ctx.save();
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
      christmasMode: this._xmas,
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

    // Radiant golden-cyan flight aura (single smooth radial gradient for the lone rider — zero hard edge!)
    const aura = ctx.createRadialGradient(0, -48, 12, 0, -48, 78);
    aura.addColorStop(0, partyActive ? 'rgba(253, 224, 71, 0.34)' : 'rgba(253, 224, 71, 0.28)');
    aura.addColorStop(0.55, partyActive ? 'rgba(244, 114, 182, 0.16)' : 'rgba(56, 189, 248, 0.14)');
    aura.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -48, 78, 0, Math.PI * 2);
    ctx.fill();

    // Crisp luminous air-stream wind lines (batched single stroke, zero gradient allocations!)
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.68)';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i < 3; i++) {
      const ly = -22 - i * 24;
      const lx = -54 - ((time * 180 + i * 26) % 32);
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx - 32, ly);
    }
    ctx.stroke();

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

    const riderRigKey = this._xmas
      ? player.hasSuit
        ? player.character === 'kaia'
          ? 'kaiaTroll'
          : 'buddyElf'
        : player.character === 'isaac'
          ? 'isaacElf'
          : player.character === 'kaia'
            ? 'kaiaElf'
            : 'xavierElf'
      : player.hasSuit
        ? player.character === 'isaac'
          ? 'isaacSpider'
          : player.character === 'kaia'
            ? 'kaiaHero'
            : 'xavierVenom'
        : player.character;
    const riderAtlasKey = RIG_META[riderRigKey] ? RIG_META[riderRigKey].atlasKey : null;
    const hasRiderRig = Boolean(riderAtlasKey && getReadySprite(riderAtlasKey));

    const baseHeroH = this._xmas
      ? player.hasSuit
        ? player.character === 'kaia'
          ? 106
          : player.character === 'isaac'
            ? 124
            : 114
        : player.character === 'isaac'
          ? 124
          : player.character === 'kaia'
            ? 92
            : 106
      : player.character === 'isaac'
        ? 114
        : player.character === 'kaia'
          ? 82
          : 96;
    const riderH = baseHeroH * 0.8;
    const isHunterSword = !this._xmas && player.character === 'kaia' && player.hasSuit;
    const cheerWave = Math.sin(time * 10.5);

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
    ctx.fillStyle = player.character === 'kaia' ? '#a855f7' : '#facc15';
    ctx.beginPath();
    ctx.ellipse(seatX + 4, dogKey === 'winston' ? -40 : -44, 15, 7, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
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
      drawArticulatedRig(ctx, riderRigKey, riderH, seatedAngles, ['frontArm', 'backArm', 'body', 'frontLeg']);
    } else {
      ctx.scale(0.8, 0.8);
      drawHeroCharacter(ctx, {
        character: player.character,
        hasSuit: player.hasSuit,
        christmasMode: this._xmas,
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
    if (alpha <= 0.02) return;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(p.x, p.y);

    if (p.shape === 'star') {
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      drawStarShape(ctx, 0, 0, 5, p.size, p.size * 0.48);
      ctx.fill();
    } else if (p.shape === 'confetti') {
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size * 0.65, -p.size * 0.35, p.size * 1.3, p.size * 0.7);
    } else if (p.shape === 'goo') {
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.65, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.shape === 'web') {
      ctx.rotate(p.rot);
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-p.size, 0);
      ctx.lineTo(p.size, 0);
      ctx.moveTo(0, -p.size);
      ctx.lineTo(0, p.size);
      ctx.stroke();
    } else {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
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
    christmasMode = false,
    runCycle,
    inAir,
    swinging,
    swingProgress = 0,
    time = 0,
    stumbling = false,
    vy = 0,
    riding = false,
  } = opts;

  // Christmas Mode exclusive costumes & power-ups (Classic Mode remains 100% untouched!)
  if (christmasMode) {
    const xmasKey = hasSuit
      ? character === 'kaia'
        ? 'kaiaTroll'
        : 'buddyElf'
      : character === 'isaac'
        ? 'isaacElf'
        : character === 'kaia'
          ? 'kaiaElf'
          : 'xavierElf';
    const xmasRigAtlasKey = RIG_META[xmasKey] ? RIG_META[xmasKey].atlasKey : null;
    const hasXmasRig = Boolean(xmasRigAtlasKey && getReadySprite(xmasRigAtlasKey));
    const xmasImg = getReadySprite(xmasKey);
    if (hasXmasRig || xmasImg) {
      // Scale thoughtfully so elf hats / tall pink troll hair sit naturally above true kid proportions!
      const xmasH = hasSuit
        ? character === 'kaia'
          ? 106
          : character === 'isaac'
            ? 124
            : 114
        : character === 'isaac'
          ? 124
          : character === 'kaia'
            ? 92
            : 106;
      drawAnimatedBoySprite(
        ctx,
        xmasKey,
        xmasImg,
        xmasH,
        runCycle,
        inAir,
        vy,
        stumbling,
        time,
        {
          isIsaac: character === 'isaac',
          swinging,
          swingProgress,
          isKaiaHunter: character === 'kaia' && hasSuit,
          venomTendrils: false,
        }
      );
      return;
    }
  }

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
 * Iconic Buddy the Elf pointed green hat with yellow band & red feather medallion!
 */
export function drawBuddyElfBadgeIcon(ctx, cx, cy, r) {
  ctx.save();
  ctx.translate(cx, cy);

  // Festive deep emerald coin backdrop with gold rim
  const bg = ctx.createRadialGradient(-r * 0.2, -r * 0.25, r * 0.1, 0, 0, r);
  bg.addColorStop(0, '#16a34a');
  bg.addColorStop(0.7, '#14532d');
  bg.addColorStop(1, '#052e16');
  ctx.fillStyle = bg;
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = Math.max(2.2, r * 0.12);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.96, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Iconic red feather tucked on the left side of Buddy's hat
  ctx.fillStyle = '#ef4444';
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(1.8, r * 0.08);
  ctx.beginPath();
  ctx.moveTo(-r * 0.28, r * 0.08);
  ctx.quadraticCurveTo(-r * 0.72, -r * 0.18, -r * 0.62, -r * 0.56);
  ctx.quadraticCurveTo(-r * 0.25, -r * 0.34, -r * 0.18, r * 0.04);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Tall pointed bright-green Buddy Elf hat
  ctx.fillStyle = '#22c55e';
  ctx.beginPath();
  ctx.moveTo(-r * 0.54, r * 0.42);
  ctx.quadraticCurveTo(-r * 0.26, -r * 0.35, -r * 0.04, -r * 0.68);
  ctx.quadraticCurveTo(r * 0.34, -r * 0.24, r * 0.56, r * 0.42);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Bright yellow folded hat band!
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.moveTo(-r * 0.58, r * 0.46);
  ctx.quadraticCurveTo(0, r * 0.18, r * 0.58, r * 0.46);
  ctx.lineTo(r * 0.52, r * 0.18);
  ctx.quadraticCurveTo(0, -r * 0.04, -r * 0.52, r * 0.18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cute gold sparkle accent
  ctx.fillStyle = '#fef08a';
  drawStarShape(ctx, r * 0.44, -r * 0.42, 4, r * 0.2, r * 0.08);
  ctx.fill();

  ctx.restore();
}

/**
 * Iconic Pink-Haired Troll towering magenta hair plume + daisy flower headband medallion!
 */
export function drawPinkTrollBadgeIcon(ctx, cx, cy, r) {
  ctx.save();
  ctx.translate(cx, cy);

  // Sparkling teal-magenta backdrop
  const bg = ctx.createRadialGradient(-r * 0.2, -r * 0.25, r * 0.1, 0, 0, r);
  bg.addColorStop(0, '#38bdf8');
  bg.addColorStop(0.65, '#0284c7');
  bg.addColorStop(1, '#312e81');
  ctx.fillStyle = bg;
  ctx.strokeStyle = '#f472b6';
  ctx.lineWidth = Math.max(2.2, r * 0.12);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.96, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Towering fluffy bubblegum-pink troll hair plume!
  ctx.fillStyle = '#f472b6';
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(1.8, r * 0.08);
  ctx.beginPath();
  ctx.moveTo(-r * 0.44, r * 0.48);
  ctx.quadraticCurveTo(-r * 0.58, -r * 0.12, -r * 0.16, -r * 0.68);
  ctx.quadraticCurveTo(0, -r * 0.52, r * 0.14, -r * 0.64);
  ctx.quadraticCurveTo(r * 0.54, -r * 0.12, r * 0.44, r * 0.48);
  ctx.quadraticCurveTo(0, r * 0.62, -r * 0.44, r * 0.48);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Bright pink highlight swoosh
  ctx.fillStyle = '#fbcfe8';
  ctx.beginPath();
  ctx.ellipse(-r * 0.08, -r * 0.2, r * 0.14, r * 0.26, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Teal headband with 3 cute yellow/white daisies!
  ctx.strokeStyle = '#14b8a6';
  ctx.lineWidth = Math.max(3, r * 0.16);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, r * 0.48, r * 0.46, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();

  const flowers = [
    [-r * 0.28, r * 0.14, '#fef08a'],
    [0, r * 0.06, '#ffffff'],
    [r * 0.28, r * 0.14, '#fef08a'],
  ];
  for (const [fx, fy, fcol] of flowers) {
    ctx.fillStyle = fcol;
    ctx.strokeStyle = INK;
    ctx.lineWidth = Math.max(1.2, r * 0.05);
    ctx.beginPath();
    ctx.arc(fx, fy, r * 0.13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(fx, fy, r * 0.05, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Draws the live animated character portrait inside the Start Screen cards!
 * Uses xavier.png, isaac.png & kaia.png (or Christmas Elf sprites in Christmas Mode!)
 * so the start screen matches the in-game look:
 * Kaia (1.5yo, 164px) < Xavier (4yo, 192px) < Issac (7yo, 226px).
 */
export function drawCharacterCardPreview(canvas, character, time, christmasMode = false) {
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

  const xmasElfKey =
    character === 'isaac' ? 'isaacElf' : character === 'kaia' ? 'kaiaElf' : 'xavierElf';
  const activeRigKey = christmasMode ? xmasElfKey : character;
  const activeAtlasKey = RIG_META[activeRigKey] ? RIG_META[activeRigKey].atlasKey : null;
  const hasRig = Boolean(activeAtlasKey && getReadySprite(activeAtlasKey));
  const xmasSpriteImg = christmasMode ? getReadySprite(xmasElfKey) : null;
  const spriteImg = xmasSpriteImg || getReadySprite(character);
  if (hasRig || spriteImg) {
    // True relative kid heights right on the Start Cards: Kaia < Xavier < Issac!
    const baseH = character === 'isaac' ? 226 : character === 'kaia' ? 164 : 192;
    const targetH = christmasMode ? Math.round(baseH * 1.07) : baseH;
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

    if ((!hasRig || !drawArticulatedRig(ctx, activeRigKey, targetH, angles)) && spriteImg) {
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
    christmasMode,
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
  } else if (type === 'buddy') {
    drawBuddyElfBadgeIcon(ctx, w * 0.5, h * 0.5, r);
  } else if (type === 'troll') {
    drawPinkTrollBadgeIcon(ctx, w * 0.5, h * 0.5, r);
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
