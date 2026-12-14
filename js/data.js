'use strict';
/* ============================================================
   1945 SKY ASSAULT ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Data, balance & stage generation
   ============================================================ */

const WORLD = { w: 540, h: 960 };

/* ------------------------------------------------------------
   Playable aircraft
   ------------------------------------------------------------ */
const PLANES = [
  {
    id: 'p38', name: 'P-38 Lightning', tier: 'ACE', cost: 0, currency: 'coins',
    // High-powered cannons capable of shredding any enemy plane; hull punishes mistakes.
    dmg: 4.2, rate: 2.15, speed: 1.36, hull: 240,
    desc: 'Ace twin-boom fighter. Armor-piercing cannons, agile response, high-stakes hull.',
    palette: { body: '#d7dde5', wing: '#c2cbd6', dark: '#8792a0', accent: '#3f74b0', glass: '#2d5f96' }
  }
];

function getPlane(id) {
  return PLANES.find((p) => p.id === id) || PLANES[0];
}

/* ------------------------------------------------------------
   Upgrades
   ------------------------------------------------------------ */
const UPGRADES = [
  { key: 'cannon', name: 'Main Cannon', icon: '\u2316', max: 25, base: 120, growth: 1.19,
    desc: 'Increases all forward gun damage.' },
  { key: 'armor', name: 'Hull Armor', icon: '\u2b22', max: 25, base: 110, growth: 1.185,
    desc: 'Raises maximum hull integrity.' },
  { key: 'bomb', name: 'Super Bomb', icon: '\u25c9', max: 8, base: 320, growth: 1.55,
    desc: 'Adds one air-strike charge per run.' },
  { key: 'wingman', name: 'Wingmen', icon: '\u2708', max: 8, base: 500, growth: 1.55,
    desc: 'Adds escort drones that fire alongside you.' }
];

function upgradeCost(key, level) {
  const u = UPGRADES.find((x) => x.key === key);
  if (!u || level >= u.max) return null;
  return Math.round((u.base * Math.pow(u.growth, level - 1)) / 10) * 10;
}

function playerStats(save) {
  const plane = getPlane(save.selectedPlane);
  const up = save.upgrades;
  const vet = 1 + 0.10 * (save.veteran || 0);
  return {
    plane,
    dmg: 15 * plane.dmg * (1 + 0.17 * (up.cannon - 1)) * vet,
    hull: Math.round(plane.hull * (1 + 0.11 * (up.armor - 1)) * (1 + 0.08 * (save.veteran || 0))),
    rate: plane.rate,
    speed: plane.speed,
    bombs: 99,
    drones: up.wingman >= 5 ? 2 : up.wingman >= 1 ? 1 : 0,
    droneDmg: 9 * plane.dmg * (1 + 0.14 * (up.cannon - 1)) * vet * (1 + 0.12 * up.wingman),
    veteran: save.veteran || 0
  };
}

/* ------------------------------------------------------------
   Balance constants
   ------------------------------------------------------------ */
const BALANCE = {
  // Hard from Wave 1, escalating relentlessly with every wave and level.
  enemyHpPerLevel: 1.085,
  bossHpPerLevel: 1.10,
  loopHp: 1.25,
  loopHpCap: 10,
  bulletSpeedBase: 365,
  bulletSpeedPerLevel: 6.0,
  bulletSpeedPerLoop: 22,
  bulletSpeedMax: 680,
  fireMulBase: 1.35,
  fireMulPerLevel: 0.065,
  fireMulPerLoop: 0.14,
  fireMulMax: 6.2,
  speedBase: 1.08,
  speedPerLevel: 0.012,
  speedPerLoop: 0.04,
  speedMax: 2.2,
  enemyCountCap: 28,
  maxEnemyBullets: 1100,
  endlessHp: 1.088,
  maxBulletDamage: 68
};

/* ------------------------------------------------------------
   Theatres
   ------------------------------------------------------------ */
const THEATRES = [
  { id: 'woodland', name: 'EUROPEAN WOODLAND', region: 'Normandy Road', theme: 'woodland',
    blurb: 'Dirt convoys & pine forests', from: 1, to: 10 },
  { id: 'pacific', name: 'PACIFIC ATOLLS', region: 'Coral Run', theme: 'pacific',
    blurb: 'Island chains & turquoise shallows', from: 11, to: 20 },
  { id: 'desert', name: 'DESERT BASIN', region: 'Sahara Convoy', theme: 'desert',
    blurb: 'Dunes, dust roads & rock outcrops', from: 21, to: 30 },
  { id: 'naval', name: 'NAVAL FLEET', region: 'North Atlantic', theme: 'naval',
    blurb: 'Destroyer columns & grey swells', from: 31, to: 40 },
  { id: 'alpine', name: 'ALPINE FORTRESS', region: 'Eagle\'s Nest', theme: 'alpine',
    blurb: 'Snow passes & fortified ridges', from: 41, to: 50 }
];

function getTheatre(level) {
  return THEATRES[clamp(Math.floor((level - 1) / 10), 0, 4)];
}

/* ------------------------------------------------------------
   Enemy base stats
   ------------------------------------------------------------ */
const ENEMY_TYPES = {
  // Nightmare roster: much tougher and faster than the P-38's old opposition.
  scout:       { hp: 210,  speed: 145, r: 16, score: 120, coins: 4, drop: 0.18, kind: 'scout' },
  ace:         { hp: 380,  speed: 195, r: 17, score: 200, coins: 5, drop: 0.24, kind: 'ace' },
  diver:       { hp: 270,  speed: 235, r: 15, score: 155, coins: 4, drop: 0.17, kind: 'diver' },
  bomber:      { hp: 1350, speed: 86,  r: 26, score: 380, coins: 11, drop: 0.55, kind: 'bomber' },
  interceptor: { hp: 310,  speed: 260, r: 15, score: 260, coins: 6, drop: 0.20, kind: 'interceptor' },
  kamikaze:    { hp: 180,  speed: 300, r: 16, score: 230, coins: 5, drop: 0.15, kind: 'kamikaze' },
  gunship:     { hp: 1650, speed: 66,  r: 30, score: 620, coins: 18, drop: 0.70, kind: 'gunship' },
  elite:       { hp: 950,  speed: 172, r: 20, score: 520, coins: 13, drop: 0.50, kind: 'elite' },
  wraith:      { hp: 720,  speed: 225, r: 18, score: 420, coins: 10, drop: 0.28, kind: 'wraith' },
  juggernaut:  { hp: 2350, speed: 60,  r: 34, score: 900, coins: 24, drop: 0.80, kind: 'juggernaut' }
};

/* ------------------------------------------------------------
   Boss archetypes
   ------------------------------------------------------------ */
const BOSS_TYPES = [
  {
    id: 'bomber', name: 'HEAVY BOMBER', subtitle: '4-ENGINE STRATEGIC BOMBER',
    hpMul: 1.15, wingSpan: 236, wingY: -6, bodyW: 54, core: [0, 34], coreR: 30,
    engines: [[-176, -30], [-98, -20], [98, -20], [176, -30]],
    turrets: [],
    radial: 16, fan: 6, spiral: false, engineFire: 2.3
  },
  {
    id: 'gunship', name: 'TWIN-BOOM GUNSHIP', subtitle: 'ARMORED ESCORT PLATFORM',
    hpMul: 1.25, wingSpan: 210, wingY: -2, bodyW: 62, core: [0, 42], coreR: 32,
    engines: [[-150, -16], [150, -16]],
    turrets: [[-62, 2], [62, 2]],
    radial: 13, fan: 8, spiral: true, engineFire: 2.0
  },
  {
    id: 'fortress', name: 'SKY FORTRESS', subtitle: 'HEAVY COMMAND BOMBER',
    hpMul: 1.55, wingSpan: 250, wingY: -10, bodyW: 66, core: [0, 38], coreR: 34,
    engines: [[-196, -36], [-112, -24], [112, -24], [196, -36]],
    turrets: [[-46, -12], [46, -12]],
    radial: 20, fan: 9, spiral: true, engineFire: 1.9
  }
];

function bossTypeForLevel(level) {
  // Vary boss per level (no same boss back-to-back). Finale stays fortress.
  if (level >= 50) return 2;
  const pool = [0, 1, 2, 0, 2, 1, 0, 1, 2, 1, 2, 0];
  return pool[(level - 1) % pool.length];
}

/* ------------------------------------------------------------
   Stage generation
   ------------------------------------------------------------ */

const BG_THEMES = ['space'];
function themeForLevel(level, loop) {
  // Single background: deep space only.
  return 'space';
}
function makeStage(level, loop) {
  loop = loop || 1;
  const theatre = getTheatre(level);
  const seed = (level * 7919 + loop * 104729) >>> 0;
  const rng = mulberry32(seed);

  const hpMul = Math.pow(BALANCE.enemyHpPerLevel, level - 1) *
    Math.min(BALANCE.loopHpCap, Math.pow(BALANCE.loopHp, loop - 1));
  const speedMul = Math.min(BALANCE.speedMax,
    BALANCE.speedBase + BALANCE.speedPerLevel * (level - 1) + BALANCE.speedPerLoop * (loop - 1));
  const fireMul = Math.min(BALANCE.fireMulMax,
    BALANCE.fireMulBase + BALANCE.fireMulPerLevel * (level - 1) + BALANCE.fireMulPerLoop * (loop - 1));
  const bulletSpeed = Math.min(BALANCE.bulletSpeedMax,
    BALANCE.bulletSpeedBase + BALANCE.bulletSpeedPerLevel * (level - 1) +
    BALANCE.bulletSpeedPerLoop * (loop - 1));
  const bulletDamage = Math.min(BALANCE.maxBulletDamage, 22 + (level - 1) * 0.95 + (loop - 1) * 3.0);
  const aiLevel = clamp(0.58 + (level - 1) * 0.02 + (loop - 1) * 0.08, 0.58, 1.0);

  const isFlagship = level % 5 === 0;
  const waveCount = (isFlagship ? 8 : 6) + Math.floor(level / 6) + (loop - 1);
  const interval = Math.max(1.45, 2.75 - level * 0.025 - (loop - 1) * 0.14);

  // Aggressive formations available from Stage 1, with heavier classes unlocking rapidly.
  const typePool = ['v', 'pincer', 'ace', 'interceptors', 'snake', 'bombers'];
  if (level >= 2) typePool.push('kamikaze');
  if (level >= 4) typePool.push('gunships');
  if (level >= 7) typePool.push('elites');
  if (level >= 10) typePool.push('wraiths');
  if (level >= 15) typePool.push('juggernaut');

  const waves = [];
  let t = 1.4;
  for (let i = 0; i < waveCount; i++) {
    let type = typePool[(i + level) % typePool.length];
    if (i === 0) type = level <= 2 ? 'ace' : 'pincer';
    const waveScale = 1 + i * 0.075;
    let count = clamp(5 + Math.floor(level / 5) + Math.floor(i / 2) + (loop - 1), 5, BALANCE.enemyCountCap);
    if (type === 'bombers') count = clamp(2 + Math.floor(level / 12) + (loop - 1), 2, 4);
    if (type === 'ace') count = clamp(3 + Math.floor(level / 10) + (loop - 1), 3, 7);
    if (type === 'interceptors') count = clamp(4 + Math.floor(level / 7) + (loop - 1), 4, 9);
    if (type === 'kamikaze') count = clamp(3 + Math.floor(level / 8) + (loop - 1), 3, 7);
    if (type === 'gunships') count = clamp(1 + Math.floor(level / 14), 1, 4);
    if (type === 'elites') count = clamp(2 + Math.floor(level / 12), 2, 5);
    if (type === 'wraiths') count = clamp(2 + Math.floor(level / 10), 2, 6);
    if (type === 'juggernaut') count = clamp(1 + Math.floor(level / 18), 1, 3);
    waves.push({ t, type, count, waveNum: i + 1, waveScale, seed: (seed + i * 131) >>> 0 });
    t += interval * (0.85 + rng() * 0.22);
  }

  const btype = bossTypeForLevel(level);
  const cfg = BOSS_TYPES[btype];
  const bossHp = 4400 * Math.pow(BALANCE.bossHpPerLevel, level - 1) *
    Math.min(BALANCE.loopHpCap, Math.pow(BALANCE.loopHp, loop - 1)) *
    (isFlagship ? 2.4 : 1.5) * cfg.hpMul;

  return {
    mode: 'campaign',
    level, loop, theatre, theme: themeForLevel(level, loop), seed,
    hpMul, speedMul, fireMul, bulletSpeed, bulletDamage, aiLevel,
    waves, waveCount, interval,
    bossTime: t + 1.4,
    bossType: btype,
    bossHp,
    isFlagship,
    starsAvailable: 3
  };
}

function makeEndlessConfig(wave) {
  // Hard from Wave 1 and scales sharply with every wave number increase.
  const tier = Math.floor((wave - 1) / 3);
  const hpMul = Math.pow(BALANCE.endlessHp, wave - 1) * (1 + tier * 0.22);
  const speedMul = Math.min(2.15, BALANCE.speedBase + (wave - 1) * 0.018);
  const fireMul = Math.min(5.2, BALANCE.fireMulBase + (wave - 1) * 0.065);
  const bulletSpeed = Math.min(BALANCE.bulletSpeedMax, BALANCE.bulletSpeedBase + (wave - 1) * 5.5);
  const bulletDamage = Math.min(BALANCE.maxBulletDamage, 22 + (wave - 1) * 1.1);
  const aiLevel = clamp(0.58 + (wave - 1) * 0.032, 0.58, 1.0);
  const btype = Math.floor(wave / 5) % 3;
  return {
    mode: 'endless',
    level: wave, loop: 1, wave,
    theatre: THEATRES[Math.floor((wave - 1) / 10) % 5],
    theme: themeForLevel(wave, 1 + Math.floor((wave-1)/50)),
    hpMul, speedMul, fireMul, bulletSpeed, bulletDamage, aiLevel,
    bossType: btype,
    bossHp: 4600 * Math.pow(BALANCE.endlessHp, wave) * (1.85 + tier * 0.14) * BOSS_TYPES[btype].hpMul
  };
}

/* ------------------------------------------------------------
   Stage reward helpers
   ------------------------------------------------------------ */
function stageReward(level, firstClear, veteran) {
  const base = 110 + level * 28;
  const mult = firstClear ? 1 : 0.4;
  return Math.round(base * mult * (1 + 0.18 * (veteran || 0)));
}

function starCount(hpRatio) {
  if (hpRatio >= 0.8) return 3;
  if (hpRatio >= 0.4) return 2;
  return 1;
}

/* ------------------------------------------------------------
   Hangar SVG silhouettes (top-down)
   ------------------------------------------------------------ */
function planeSVG(plane, large) {
  const p = plane.palette;
  const w = large ? 86 : 46;
  const h = large ? 96 : 54;
  const body = p.body, wing = p.wing, dark = p.dark, accent = p.accent, glass = p.glass;

  if (plane.id === 'p38') {
    return `<svg viewBox="0 0 100 120" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
      <g stroke="${dark}" stroke-width="2" stroke-linejoin="round">
        <path d="M14 94 L86 94 L78 106 L22 106 Z" fill="${wing}"/>
        <rect x="19" y="26" width="13" height="72" rx="5" fill="${body}"/>
        <rect x="68" y="26" width="13" height="72" rx="5" fill="${body}"/>
        <path d="M19 86 L32 86 L32 102 L19 102 Z" fill="${wing}"/>
        <path d="M68 86 L81 86 L81 102 L68 102 Z" fill="${wing}"/>
        <path d="M4 50 L30 42 L70 42 L96 50 L82 65 L60 60 L40 60 L18 65 Z" fill="${wing}"/>
        <path d="M50 10 Q61 15 59 40 L58 84 Q50 95 42 84 L41 40 Q39 15 50 10 Z" fill="${body}"/>
        <path d="M44 32 Q50 26 56 32 L56 51 Q50 58 44 51 Z" fill="${glass}"/>
        <path d="M45 9 L55 9 L53 20 L47 20 Z" fill="${accent}"/>
        <ellipse cx="25.5" cy="24" rx="14" ry="4.5" fill="${wing}" opacity="0.55"/>
        <ellipse cx="74.5" cy="24" rx="14" ry="4.5" fill="${wing}" opacity="0.55"/>
        <circle cx="28" cy="53" r="7.5" fill="${accent}"/>
        <circle cx="72" cy="53" r="7.5" fill="${accent}"/>
        <circle cx="28" cy="53" r="3" fill="#eef3f8" stroke="none"/>
        <circle cx="72" cy="53" r="3" fill="#eef3f8" stroke="none"/>
        <path d="M47 8 L47 2 M53 8 L53 2" stroke="#333a44" stroke-width="2.4"/>
        <path d="M44 66 L56 66 M43 72 L57 72" stroke="${dark}" stroke-width="1.4" opacity="0.6"/>
      </g>
    </svg>`;
  }

  return `<svg viewBox="0 0 100 112" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
    <g stroke="${dark}" stroke-width="2" stroke-linejoin="round">
      <path d="M4 48 Q30 30 44 40 L56 40 Q70 30 96 48 Q72 62 58 58 L42 58 Q28 62 4 48 Z" fill="${wing}"/>
      <path d="M40 12 Q50 4 60 12 L63 74 Q50 92 37 74 Z" fill="${body}"/>
      <path d="M42 28 Q50 21 58 28 L58 46 Q50 52 42 46 Z" fill="${glass}"/>
      <path d="M26 34 L74 34" stroke="${dark}" stroke-width="2"/>
      <path d="M38 84 L62 84 L58 98 L42 98 Z" fill="${wing}"/>
      <path d="M20 46 L20 56 M80 46 L80 56" stroke="${accent}" stroke-width="5"/>
      <circle cx="50" cy="18" r="5" fill="${accent}"/>
    </g>
  </svg>`;
}



