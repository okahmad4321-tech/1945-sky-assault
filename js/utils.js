'use strict';
/* ============================================================
   1945 SKY ASSAULT — Utilities
   ============================================================ */

const TAU = Math.PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a = 1, b = 0) => b + Math.random() * (a - b);
const randInt = (a, b) => Math.floor(a + Math.random() * (b - a + 1));
const pick = (arr) => arr[(Math.random() * arr.length) | 0];
const dist2 = (ax, ay, bx, by) => {
  const dx = ax - bx, dy = ay - by;
  return dx * dx + dy * dy;
};
const angleTo = (ax, ay, bx, by) => Math.atan2(by - ay, bx - ax);
const fmt = (n) => Math.floor(n).toLocaleString('en-US');
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const approach = (v, target, step) =>
  v < target ? Math.min(v + step, target) : Math.max(v - step, target);

/* Deterministic seeded RNG (mulberry32) */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ============================================================
   Save data
   ============================================================ */
const SAVE_KEY = 'sky1945.save.v2';

/* Funds mode: fixed max wallet. No more coins/gems can be collected beyond cap. */
const UNLIMITED_MONEY = true;
const MONEY_CAP = 9999999;
const GEM_CAP = 99999;

function grantUnlimitedMoney(save) {
  if (!UNLIMITED_MONEY || !save) return save;
  // Lock wallet at max (no exceeding, no earning beyond).
  save.coins = MONEY_CAP;
  save.gems = GEM_CAP;
  // Only the P-38 fighter remains.
  save.selectedPlane = 'p38';
  save.ownedPlanes = ['p38'];
  return save;
}

function defaultSave() {
  return {
    version: 2,
    coins: MONEY_CAP,
    gems: GEM_CAP,
    selectedPlane: 'p38',
    ownedPlanes: ['p38'],
    upgrades: { cannon: 1, armor: 1, bomb: 1, wingman: 0 },
    loop: 1,
    maxLevel: 1,
    stars: {},
    bestEndless: 0,
    veteran: 0,
    totalCoins: 0,
    runs: 0,
    settings: { music: true, sfx: true, shake: true, colorblind: false }
  };
}

function loadSave() {
  const d = defaultSave();
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return grantUnlimitedMoney(d);
    const s = JSON.parse(raw);
    const merged = Object.assign({}, d, s);
    merged.upgrades = Object.assign({}, d.upgrades, s.upgrades || {});
    merged.settings = Object.assign({}, d.settings, s.settings || {});
    merged.stars = s.stars || {};
    merged.ownedPlanes = Array.isArray(s.ownedPlanes) && s.ownedPlanes.length ? s.ownedPlanes : ['p38'];
    return grantUnlimitedMoney(merged);
  } catch (e) {
    return grantUnlimitedMoney(d);
  }
}

function persistSave(save) {
  try {
    grantUnlimitedMoney(save);
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch (e) {
    /* storage may be unavailable — game still works in-memory */
  }
}

function resetSave() {
  try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
}

const starKey = (loop, level) => loop + '-' + level;

/* Small helpers used across UI and game */
function esc(str) {
  return String(str).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
