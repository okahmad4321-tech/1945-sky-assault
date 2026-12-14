'use strict';
/* ============================================================
   1945 SKY ASSAULT ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â‚¬Å¾Ã‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â Main game controller
   ============================================================ */

class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.W = WORLD.w;
    this.H = WORLD.h;
    this.DPR = 2;

    this.save = loadSave();
    this.background = new SkyBackground();
    this.background.setTheme('space');

    this.state = 'menu';
    this.mode = 'campaign';
    this.loop = 1;
    this.level = 1;
    this.stage = makeStage(1, 1);

    this.bullets = [];
    this.ebullets = [];
    this.enemies = [];
    this.powerups = [];
    this.particles = [];
    this.boss = null;

    this.keys = {};
    this.drag = null;
    this.menuTime = 0;
    this.time = 0;
    this.stageTime = 0;
    this.flash = 0;
    this.shakeAmount = 0;
    this.banner = null;
    this.score = 0;
    this.runCoins = 0;
    this.coinsBanked = 0;
    this.kills = 0;
    this.revived = false;
    this.bossSpawned = false;
    this.bossActive = false;
    this.bossDeathT = 0;
    this.bossHandled = false;
    this.bossPending = false;
    this.endlessWave = 0;
    this.nextWaveTime = 0;
    this.lastBoom = -99;

    this.player = new Player(this);

    this.onVictory = null;
    this.onGameOver = null;
    this.onPause = null;

    this.bindInput();
    this.lastFrame = performance.now();
    this.frame = this.frame.bind(this);
    requestAnimationFrame(this.frame);
  }

  /* ============================================================
     Stage lifecycle
     ============================================================ */
  startCampaign(level, loop) {
    this.startStage(level, loop, 'campaign');
  }

  startEndless() {
    this.startStage(1, 1, 'endless');
  }

  startStage(level, loop, mode) {
    sound.ensure();
    this.mode = mode;
    this.loop = loop || 1;
    this.level = level || 1;
    this.stage = mode === 'campaign' ? makeStage(this.level, this.loop) : makeEndlessConfig(1);
    this.background.setTheme(themeForLevel(this.level, this.loop));

    this.stageTime = 0;
    this.bullets.length = 0;
    this.ebullets.length = 0;
    this.enemies.length = 0;
    this.powerups.length = 0;
    this.particles.length = 0;
    this.boss = null;
    this.bossSpawned = false;
    this.bossActive = false;
    this.bossDeathT = 0;
    this.bossHandled = false;
    this.bossPending = false;
    this.waveIndex = 0;
    this.endlessWave = 0;
    this.nextWaveTime = 2.0;

    this.score = 0;
    this.runCoins = 0;
    this.coinsBanked = 0;
    this.kills = 0;
    this.revived = false;
    this.flash = 0;
    this.shakeAmount = 0;
    this.lastBoom = -99;
    this.coinsBanked = 0;
    this.starsEarned = 0;

    this.player.reset();
    this.player.x = this.W / 2;
    this.player.y = this.H - 170;

    this.banner = mode === 'campaign'
      ? { text: 'STAGE ' + this.level, sub: this.stage.theatre.name, t: 2.5, danger: false }
      : { text: 'ENDLESS', sub: 'SURVIVE AS LONG AS YOU CAN', t: 2.5, danger: false };

    this.state = 'playing';
    this.lastFrame = performance.now();
  }

  restart() {
    if (this.mode === 'endless') this.startEndless();
    else this.startCampaign(this.level, this.loop);
  }

  nextStage() {
    if (this.mode === 'endless') { this.startEndless(); return; }
    const d = this.victoryData;
    if (!d) { this.startCampaign(1, 1); return; }
    this.startCampaign(d.nextLevel, d.nextLoop);
  }

  replay() {
    if (this.mode === 'endless') this.startEndless();
    else this.startCampaign(this.level, this.loop);
  }

  pause() {
    if (this.state !== 'playing') return;
    this.state = 'paused';
    if (this.onPause) this.onPause();
  }

  resume() {
    if (this.state !== 'paused') return;
    this.state = 'playing';
    this.lastFrame = performance.now();
  }

  enterMenu() {
    this.state = 'menu';
    this.menuTime = 0;
    this.background.setTheme('space');
    this.boss = null;
  }

  quitToMenu() {
    if (this.state === 'playing' || this.state === 'paused' || this.state === 'dying') {
      this.bankRunCoins();
      persistSave(this.save);
    }
    this.enterMenu();
  }

  /* ============================================================
     Economy / rewards
     ============================================================ */
  bankRunCoins() {
    const award = this.runCoins - this.coinsBanked;
    if (award > 0) {
      this.save.coins += award;
      this.save.totalCoins += award;
      this.coinsBanked = this.runCoins;
    }
  }

  addScore(points) {
    this.score += points;
  }

  addCoins(n) {
    // Wallet is capped at max; do not exceed.
    this.runCoins += n;
    if (this.save) grantUnlimitedMoney(this.save);
  }

  victory() {
    if (this.state === 'victory') return;
    const hpRatio = clamp(this.player.hp / this.player.maxHp, 0, 1);
    const stars = starCount(hpRatio);
    this.starsEarned = stars;
    const key = starKey(this.loop, this.level);
    const firstClear = !this.save.stars[key];
    const bonus = this.mode === 'campaign'
      ? stageReward(this.level, firstClear, this.save.veteran)
      : 0;

    this.bankRunCoins();
    this.save.coins += bonus;
    this.save.totalCoins += bonus;
    this.save.runs = (this.save.runs || 0) + 1;

    let loopUnlocked = false;
    let nextLevel = this.level + 1;
    let nextLoop = this.loop;

    if (this.mode === 'campaign') {
      const prev = this.save.stars[key] || 0;
      if (stars > prev) this.save.stars[key] = stars;

      if (this.loop === this.save.loop) {
        if (this.level >= 50) {
          this.save.loop += 1;
          this.save.maxLevel = 1;
          this.save.veteran = (this.save.veteran || 0) + 1;
          this.save.gems += 25;
          loopUnlocked = true;
          nextLevel = 1;
          nextLoop = this.save.loop;
        } else if (this.level >= this.save.maxLevel) {
          this.save.maxLevel = Math.min(50, this.level + 1);
        }
      }
      if (this.level >= 50 && !loopUnlocked) {
        nextLevel = 1;
        nextLoop = Math.min(this.save.loop, this.loop + 1);
      }
    }

    persistSave(this.save);

    this.victoryData = {
      mode: this.mode,
      level: this.level,
      loop: this.loop,
      stars,
      score: this.score,
      kills: this.kills,
      coins: this.runCoins + bonus,
      bonus,
      firstClear,
      loopUnlocked,
      nextLevel,
      nextLoop,
      doubled: false
    };

    this.state = 'victory';
    if (this.onVictory) this.onVictory(this.victoryData);
  }

  doubleCoins() {
    if (this.state !== 'victory' || !this.victoryData || this.victoryData.doubled) return false;
    const extra = this.victoryData.bonus + this.runCoins;
    this.save.coins += extra;
    this.save.totalCoins += extra;
    this.victoryData.doubled = true;
    this.victoryData.coins += extra;
    persistSave(this.save);
    return true;
  }

  playerDown() {
    if (this.state !== 'playing') return;
    this.state = 'dying';
    this.dyingT = 1.5;
    this.addExplosion(this.player.x, this.player.y, 34, true);
    this.addExplosion(this.player.x + 18, this.player.y + 8, 20, false);
    this.flash = 0.8;
    this.shake(26);
    sound.explosion(true);
  }

  gameOver() {
    if (this.state === 'gameover') return;
    this.state = 'gameover';
    this.bankRunCoins();
    this.save.runs = (this.save.runs || 0) + 1;
    if (this.mode === 'endless') {
      this.save.bestEndless = Math.max(this.save.bestEndless || 0, this.score);
    }
    persistSave(this.save);

    this.gameOverData = {
      mode: this.mode,
      level: this.level,
      wave: this.endlessWave,
      score: this.score,
      coins: this.runCoins,
      canRevive: !this.revived,
      bestEndless: this.save.bestEndless || 0
    };
    if (this.onGameOver) this.onGameOver(this.gameOverData);
  }

  revive() {
    if (this.state !== 'gameover' || this.revived) return false;
    this.revived = true;
    this.player.alive = true;
    this.player.hp = Math.max(1, Math.round(this.player.maxHp * 0.6));
    this.player.invuln = 3.5;
    this.player.weaponLevel = Math.max(1, this.player.weaponLevel);
    this.player.bombs = Math.max(1, this.player.bombs);
    this.ebullets.length = 0;
    this.banner = { text: 'REVIVED', sub: 'FULL SEND', t: 1.6, danger: false };
    this.flash = 0.5;
    this.state = 'playing';
    this.lastFrame = performance.now();
    return true;
  }

  /* ============================================================
     Input
     ============================================================ */
  bindInput() {
    this.onDown = (e) => this.pointerDown(e);
    this.onMove = (e) => this.pointerMove(e);
    this.onUp = (e) => this.pointerUp(e);
    this.onKeyDown = (e) => this.keyDown(e);
    this.onKeyUp = (e) => this.keyUp(e);

    this.canvas.addEventListener('pointerdown', this.onDown, { passive: false });
    window.addEventListener('pointermove', this.onMove, { passive: false });
    window.addEventListener('pointerup', this.onUp);
    window.addEventListener('pointercancel', this.onUp);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', () => { if (this.state === 'playing') this.pause(); });
  }

  toLocal(e) {
    const r = this.canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / Math.max(1, r.width)) * this.W,
      y: ((e.clientY - r.top) / Math.max(1, r.height)) * this.H
    };
  }

  pointerDown(e) {
    sound.ensure();
    if (this.state !== 'playing') return;
    const pt = this.toLocal(e);
    if (e.cancelable) e.preventDefault();

    const bombX = 58, bombY = this.H - 62;
    const shieldX = this.W - 58, shieldY = this.H - 62;
    if (dist2(pt.x, pt.y, bombX, bombY) < 46 * 46) { this.bomb(); return; }
    if (dist2(pt.x, pt.y, shieldX, shieldY) < 46 * 46) { this.overdrive(); return; }

    this.drag = {
      px: this.player.x,
      py: this.player.y,
      sx: pt.x,
      sy: pt.y
    };
  }

  pointerMove(e) {
    if (!this.drag || this.state !== 'playing') return;
    const pt = this.toLocal(e);
    const nx = this.drag.px + (pt.x - this.drag.sx);
    const ny = this.drag.py + (pt.y - this.drag.sy);
    const dx = nx - this.player.x;
    this.player.bank = clamp(this.player.bank + dx * 0.05, -1, 1);
    this.player.x = clamp(nx, 26, this.W - 26);
    this.player.y = clamp(ny, 90, this.H - 34);
    if (e.cancelable) e.preventDefault();
  }

  pointerUp() {
    this.drag = null;
  }

  keyDown(e) {
    this.keys[e.code] = true;
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyS', 'KeyP'].includes(e.code)) {
      e.preventDefault();
    }
    if (e.repeat) return;
    if (e.code === 'Escape' || e.code === 'KeyP') {
      if (this.state === 'playing') this.pause();
      else if (this.state === 'paused') {
        this.resume();
        const ps = document.getElementById('screen-pause');
        if (ps) ps.classList.remove('active');
      }
    }
    if (this.state === 'playing') {
      if (e.code === 'Space' || e.code === 'KeyB') this.bomb();
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyS') this.overdrive();
    }
  }

  keyUp(e) {
    this.keys[e.code] = false;
  }

  /* ============================================================
     Actions
     ============================================================ */
  bomb() {
    if (this.state !== 'playing' || !this.player.alive) return;
    // Unlimited bombs.
    sound.bomb();
    this.flash = 0.95;
    this.shake(24);

    // clear hostile fire
    for (let i = 0; i < this.ebullets.length; i += 2) {
      const b = this.ebullets[i];
      this.addSpark(b.x, b.y, '#ffd166', 3);
    }
    this.ebullets.length = 0;

    // shockwave visuals
    for (let i = 0; i < 3; i++) {
      this.particles.push(new Particle({
        kind: 'ring', x: this.player.x, y: this.player.y,
        size: 40 + i * 34, life: 0.9 + i * 0.15, color: '#ffcf7a'
      }));
    }
    this.particles.push(new Particle({
      kind: 'flash', x: this.player.x, y: this.player.y - 60, size: 120, life: 0.45
    }));

    // damage all enemies
    const dmg = 320 + this.player.dmg * 14;
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      e.hp -= dmg;
      e.flash = 1;
      if (e.hp <= 0) this.killEnemy(e);
    }

    // boss damage
    if (this.boss && this.boss.entered && !this.boss.dying) {
      const parts = this.boss.parts.slice();
      parts.forEach((p) => {
        if (!p.destroyed && this.boss && !this.boss.dying) {
          this.boss.hitPart(p, p.maxHp * 0.18);
        }
      });
    }
  }

  overdrive() {
    if (this.state !== 'playing' || !this.player.alive) return;
    // Unlimited shield: always available, refreshes duration.
    this.player.shieldTime = 5.0;
    this.player.shieldCd = 0;
    sound.powerup();
    this.particles.push(new Particle({
      kind: 'ring', x: this.player.x, y: this.player.y, size: 26, life: 0.7, color: '#5aa9ff'
    }));
    this.addText('OVERDRIVE', this.player.x, this.player.y - 46, '#8fd0ff', 15);
  }

  /* ============================================================
     Spawning
     ============================================================ */
  spawnWaveData(w) {
    const count = w.count;
    const rng = mulberry32(w.seed);
    const stage = this.stage;
    const ws = w.waveScale || 1;
    const waveAi = clamp((stage.aiLevel || 0.6) + (ws - 1) * 0.35, 0.58, 1.0);
    const baseOpts = { hpMul: ws, speedMul: 1 + (ws - 1) * 0.35, fireMul: 1 + (ws - 1) * 0.45, aiLevel: waveAi };
    const mergeOpts = (extra) => Object.assign({}, baseOpts, extra, {
      hpMul: baseOpts.hpMul * (extra.hpMul || 1),
      speedMul: baseOpts.speedMul * (extra.speedMul || 1)
    });

    switch (w.type) {
      case 'v': {
        for (let i = 0; i < count; i++) {
          const off = i - (count - 1) / 2;
          this.enemies.push(new Enemy(this, 'scout',
            this.W / 2 + off * 44, -52 - Math.abs(off) * 26,
            mergeOpts({ path: 'sway', amp: 16 })));
        }
        break;
      }
      case 'line': {
        for (let i = 0; i < count; i++) {
          const x = 62 + (i / Math.max(1, count - 1)) * (this.W - 124);
          this.enemies.push(new Enemy(this, 'scout',
            x, -40 - i * 16, mergeOpts({ path: i % 2 ? 'sway' : 'straight', amp: 24 })));
        }
        break;
      }
      case 'pincer': {
        for (let i = 0; i < count; i++) {
          const left = i % 2 === 0;
          this.enemies.push(new Enemy(this, 'scout',
            left ? -30 : this.W + 30,
            40 + i * 36,
            mergeOpts({ path: 'cross', vx: (left ? 1 : -1) * 145 * stage.speedMul, vy: 82 })));
        }
        break;
      }
      case 'snake': {
        for (let i = 0; i < count; i++) {
          this.enemies.push(new Enemy(this, 'scout',
            this.W / 2 + (rng() - 0.5) * 60, -40 - i * 38,
            mergeOpts({ path: 'snake', amp: 52 })));
        }
        break;
      }
      case 'ace': {
        for (let i = 0; i < count; i++) {
          const x = 82 + ((i + 0.5) / count) * (this.W - 164);
          this.enemies.push(new Enemy(this, 'ace',
            x, -48 - i * 34, mergeOpts({ path: 'sway', amp: 34 })));
        }
        break;
      }
      case 'interceptors': {
        for (let i = 0; i < count; i++) {
          const x = 90 + ((i + 0.5) / count) * (this.W - 180);
          this.enemies.push(new Enemy(this, 'interceptor',
            x, -46 - i * 28, mergeOpts({ path: 'sway', amp: 44, speedMul: 1.05 })));
        }
        break;
      }
      case 'kamikaze': {
        for (let i = 0; i < count; i++) {
          const left = i % 2 === 0;
          this.enemies.push(new Enemy(this, 'kamikaze',
            left ? 60 : this.W - 60,
            -40 - i * 36,
            mergeOpts({ path: 'dive', amp: 60 })));
        }
        break;
      }
      case 'gunships': {
        for (let i = 0; i < count; i++) {
          this.enemies.push(new Enemy(this, 'gunship',
            this.W / 2 + (i - (count - 1) / 2) * 170,
            -110 - i * 40, mergeOpts({ path: 'sway', amp: 18 })));
        }
        break;
      }
      case 'elites': {
        for (let i = 0; i < count; i++) {
          const x = 110 + ((i + 0.5) / count) * (this.W - 220);
          this.enemies.push(new Enemy(this, 'elite',
            x, -70 - i * 42, mergeOpts({ path: 'snake', amp: 36, hpMul: 1.05 })));
        }
        break;
      }
      case 'wraiths': {
        for (let i = 0; i < count; i++) {
          const x = 90 + ((i + 0.5) / count) * (this.W - 180);
          this.enemies.push(new Enemy(this, 'wraith',
            x, -55 - i * 34, mergeOpts({ path: 'snake', amp: 84, speedMul: 1.05 })));
        }
        break;
      }
      case 'juggernaut': {
        for (let i = 0; i < count; i++) {
          this.enemies.push(new Enemy(this, 'juggernaut',
            this.W / 2 + (i - (count - 1) / 2) * 140,
            -130 - i * 55, mergeOpts({ path: 'sway', amp: 18, hpMul: 1.1 })));
        }
        break;
      }
      case 'bombers': {
        for (let i = 0; i < count; i++) {
          this.enemies.push(new Enemy(this, 'bomber',
            this.W / 2 + (i - (count - 1) / 2) * 150,
            -92 - i * 30, mergeOpts({ path: 'straight' })));
        }
        break;
      }
      default: {
        for (let i = 0; i < count; i++) {
          this.enemies.push(new Enemy(this, 'scout',
            this.W / 2 + (i - (count - 1) / 2) * 42, -44 - i * 20,
            mergeOpts({ path: 'sway', amp: 20 })));
        }
      }
    }

    // reliable weapon/power crate supply (power comes from collecting)
    if (this.powerups.length < 4) {
      this.spawnPowerup(60 + Math.random() * (this.W - 120), -24, Math.random() < 0.75 ? 'P' : undefined);
    }
  }

  spawnEndlessWave(wave) {
    // Hard from Wave 1: aggressive mixes immediately, ramping relentlessly per wave.
    const types = ['ace', 'pincer', 'interceptors', 'v', 'snake'];
    if (wave >= 2) types.push('kamikaze', 'ace');
    if (wave >= 3) types.push('bombers', 'interceptors');
    if (wave >= 4) types.push('gunships', 'pincer');
    if (wave >= 6) types.push('elites', 'kamikaze');
    if (wave >= 8) types.push('wraiths', 'elites');
    if (wave >= 10) types.push('juggernaut', 'wraiths', 'gunships');
    if (wave >= 16) types.push('juggernaut', 'elites', 'wraiths', 'gunships');

    const type = types[(wave - 1) % types.length];
    let count = clamp(7 + Math.floor(wave / 1.5), 7, BALANCE.enemyCountCap);
    if (type === 'bombers') count = clamp(2 + Math.floor(wave / 5), 2, 7);
    if (type === 'ace') count = clamp(4 + Math.floor(wave / 3.5), 4, 11);
    if (type === 'interceptors') count = clamp(5 + Math.floor(wave / 3), 5, 12);
    if (type === 'kamikaze') count = clamp(4 + Math.floor(wave / 3.5), 4, 11);
    if (type === 'gunships') count = clamp(2 + Math.floor(wave / 6), 2, 6);
    if (type === 'elites') count = clamp(3 + Math.floor(wave / 5), 3, 8);
    if (type === 'wraiths') count = clamp(3 + Math.floor(wave / 4.5), 3, 9);
    if (type === 'juggernaut') count = clamp(1 + Math.floor(wave / 10), 1, 5);
    if (wave >= 6) count = Math.min(BALANCE.enemyCountCap, count + 1);
    if (wave >= 12) count = Math.min(BALANCE.enemyCountCap, count + 2);
    if (wave >= 20) count = Math.min(BALANCE.enemyCountCap, count + 3);
    if (wave >= 32) count = Math.min(BALANCE.enemyCountCap, count + 4);
    this.spawnWaveData({ type, count, seed: (wave * 7919 + 13) >>> 0 });

    // Flanking secondary wave starts early (Wave 3+) and scales with wave number
    if (wave >= 3 && Math.random() < Math.min(0.92, 0.35 + wave * 0.025)) {
      const type2 = types[(wave + 2) % types.length];
      const count2 = clamp(2 + Math.floor(wave / 3.5), 2, 9);
      this.spawnWaveData({ type: type2, count: count2, seed: (wave * 7919 + 99) >>> 0 });
    }
  }

  spawnBoss() {
    const base = BOSS_TYPES[this.stage.bossType] || BOSS_TYPES[0];
    // New variant each boss: different name tint/stats so it doesn't feel the same.
    const v = ((this.mode === 'endless' ? this.endlessWave : this.level) + this.loop + this.stage.bossType) % 4;
    const names = {
      bomber: ['HEAVY BOMBER', 'IRON EAGLE', 'SKY HAMMER', 'DOOM FREIGHTER'],
      gunship: ['TWIN-BOOM GUNSHIP', 'RAZOR GUNSHIP', 'STORM BRINGER', 'STEEL VIPER'],
      fortress: ['SKY FORTRESS', 'WAR CITADEL', 'GOLIATH CORE', 'APEX DREADNOUGHT']
    };
    const paletteShift = [
      { body:'#7f8757', wing:'#6a7245', trim:'#aab27a' },
      { body:'#6f7f95', wing:'#596a80', trim:'#9fb3cc' },
      { body:'#8a6a5a', wing:'#73574a', trim:'#c49a86' },
      { body:'#6a7a62', wing:'#566654', trim:'#a6c09a' }
    ][v];
    const cfg = Object.assign({}, base, {
      name: (names[base.id] || [base.name])[v] || base.name,
      hpMul: base.hpMul * (1 + v * 0.06),
      radial: base.radial + v * 2,
      fan: base.fan + (v % 2),
      spiral: base.spiral || v >= 2,
      skin: v,
      palette: paletteShift
    });
    this.boss = new Boss(this, cfg, this.stage.bossHp * (1 + v * 0.05), this.stage);
    this.bossActive = true;
    this.bossDeathT = 0;
    this.bossHandled = false;
    this.banner = { text: 'WARNING', sub: cfg.name, t: 2.6, danger: true };
    this.shake(12);
    sound.alarm();
  }

  spawnEnemyBullet(x, y, angle, speed, dmg, r) {
    if (this.ebullets.length >= BALANCE.maxEnemyBullets) return;
    const b = new Bullet(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed,
      dmg, 'enemy', { r: r || 5.5 });
    this.ebullets.push(b);
  }

  spawnPowerup(x, y, type) {
    if (this.powerups.length >= 8) return;
    if (!type) {
      const ratio = this.player.hp / this.player.maxHp;
      const r = Math.random();
      if (ratio < 0.4 && r < 0.34) type = 'H';
      else if (r < 0.5) type = 'P';
      else if (r < 0.7) type = 'H';
      else if (r < 0.82) type = 'B';
      else if (r < 0.94) type = 'W';
      else type = 'C';
    }
    this.powerups.push(new PowerUp(this, type, x, y));
  }

  /* ============================================================
     Feedback helpers
     ============================================================ */
  shake(amount) {
    if (!this.save.settings.shake) return;
    this.shakeAmount = Math.max(this.shakeAmount, amount);
  }

  addExplosion(x, y, size, big) {
    if (this.particles.length > 520) return;
    const n = big ? 12 : 6;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * TAU;
      const sp = rand(30, 150) * (big ? 1.5 : 1);
      this.particles.push(new Particle({
        kind: 'fire', x: x + rand(-size * 0.4, size * 0.4), y: y + rand(-size * 0.4, size * 0.4),
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        size: rand(size * 0.5, size * 1.15), life: rand(0.3, 0.75), drag: 2.4
      }));
    }
    for (let i = 0; i < (big ? 7 : 4); i++) {
      this.particles.push(new Particle({
        kind: 'smoke', x: x + rand(-size * 0.5, size * 0.5), y: y + rand(-size * 0.5, size * 0.5),
        vx: rand(-20, 20), vy: rand(-34, 8),
        size: rand(size * 0.5, size * 1.2), life: rand(0.8, 1.8), drag: 0.9, grow: 8
      }));
    }
    for (let i = 0; i < (big ? 9 : 4); i++) {
      this.particles.push(new Particle({
        kind: 'spark', x, y,
        vx: rand(-260, 260), vy: rand(-300, 60),
        size: rand(1, 2.6), life: rand(0.25, 0.6), color: i % 2 ? '#ffd166' : '#ff8a1f'
      }));
    }
    this.particles.push(new Particle({
      kind: 'ring', x, y, size: size * 0.7, life: big ? 0.7 : 0.42, color: '#ffcf7a'
    }));
    if (big) {
      this.particles.push(new Particle({ kind: 'flash', x, y, size: size * 2, life: 0.32 }));
    }
    this.shake(big ? 16 : 6);
    if (this.time - this.lastBoom > 0.055) {
      sound.explosion(!!big);
      this.lastBoom = this.time;
    }
  }

  addSmoke(x, y, size, life) {
    if (this.particles.length > 520) return;
    this.particles.push(new Particle({
      kind: 'smoke', x, y, vx: rand(-14, 14), vy: rand(-30, -6),
      size, life: life || 1.2, drag: 0.8, grow: 6
    }));
  }

  addFire(x, y, size, life) {
    if (this.particles.length > 520) return;
    this.particles.push(new Particle({
      kind: 'fire', x, y, vx: rand(-16, 16), vy: rand(-30, -6),
      size, life: life || 0.4, drag: 1.5
    }));
  }

  addSpark(x, y, color, size) {
    if (this.particles.length > 520) return;
    this.particles.push(new Particle({
      kind: 'spark', x, y, vx: rand(-170, 170), vy: rand(-170, 170),
      size: size || 2, life: rand(0.15, 0.4), color: color || '#ffd166'
    }));
  }

  addText(text, x, y, color, size) {
    this.particles.push(new Particle({
      kind: 'text', x, y, vx: 0, vy: -46, text,
      color: color || '#ffd166', size: size || 13, life: 0.9, drag: 1.2
    }));
  }

  muzzleFlash(x, y) {
    if (this.particles.length > 480) return;
    this.particles.push(new Particle({
      kind: 'fire', x, y, vx: rand(-16, 16), vy: rand(-40, -10),
      size: rand(2.5, 5), life: 0.1, drag: 4
    }));
  }

  /* ============================================================
     Combat resolution
     ============================================================ */
  killEnemy(e) {
    if (e.dead) return;
    e.dead = true;
    this.kills++;
    const scoreGain = Math.round(e.score * (1 + 0.08 * (this.save.veteran || 0)));
    this.score += scoreGain;
    this.runCoins += e.coins;
    this.addText('+' + scoreGain, e.x, e.y - 12, '#ffd166', 12);
    this.addExplosion(e.x, e.y, e.kind === 'bomber' ? 26 : 15, e.kind === 'bomber');

    if (Math.random() < e.dropChance) {
      this.spawnPowerup(e.x, e.y);
    } else if (Math.random() < 0.5) {
      this.addCoins(1);
      this.particles.push(new Particle({
        kind: 'text', x: e.x + 10, y: e.y, vx: 0, vy: -30,
        text: '+1', color: '#ffd166', size: 9, life: 0.5, drag: 1
      }));
    }
  }

  onBossPartDestroyed(boss, part) {
    const x = boss.x + part.rx;
    const y = boss.y + part.ry;
    this.addExplosion(x, y, 26, true);
    this.score += 400;
    this.runCoins += 30;
    this.addText('+400', x, y - 20, '#ffd166', 13);
    if (Math.random() < 0.55) this.spawnPowerup(x, y);
    sound.explosion(true);
  }

  onBossCoreDestroyed(boss) {
    this.score += 5000;
    this.runCoins += 180;
    this.kills++;
    this.flash = 0.9;
    this.shake(30);
    this.ebullets.length = 0;
    this.bossDeathT = 0;
    this.bossHandled = false;
    this.addText('CORE DESTROYED', this.W / 2, 320, '#ffd166', 22);
    const bossRef = boss;
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        if (this.boss === bossRef && this.state === 'playing') {
          this.addExplosion(
            this.boss.x + rand(-140, 140),
            this.boss.y + rand(-60, 80),
            rand(14, 34), true);
        }
      }, i * 90);
    }
  }

  finishBoss() {
    if (this.mode === 'campaign') {
      this.victory();
    } else {
      this.boss = null;
      this.bossActive = false;
      this.bossPending = false;
      this.nextWaveTime = this.stageTime + 2.4;
      this.banner = { text: 'WAVE CLEAR', sub: 'KEEP GOING', t: 2.0, danger: false };
      this.addCoins(120);
      this.score += 1000;
    }
  }

  applyPowerup(type) {
    const p = this.player;
    switch (type) {
      case 'P':
        if (p.weaponLevel < 5) p.weaponLevel++;
        p.power = Math.min(15, p.power + 1);
        this.addText('POWER +' + (12 * p.power) + '%', p.x, p.y - 44, '#ffb020', 15);
        break;
      case 'H':
        p.heal(p.maxHp * 0.4);
        this.addText('HULL REPAIR', p.x, p.y - 44, '#4ade80', 15);
        break;
      case 'B':
        p.bombs = Math.min(p.maxBombs + 3, p.bombs + 1);
        this.addText('+1 SUPER BOMB', p.x, p.y - 44, '#5aa9ff', 15);
        break;
      case 'W':
        p.drones = Math.min(2, p.drones + 1);
        this.addText('WINGMAN ONLINE', p.x, p.y - 44, '#c46bff', 15);
        break;
      case 'C':
        this.runCoins += 30 + this.level * 3;
        this.addText('+COINS', p.x, p.y - 44, '#ffd166', 15);
        break;
    }
    sound.powerup();
    this.particles.push(new Particle({
      kind: 'ring', x: p.x, y: p.y, size: 18, life: 0.5, color: '#ffd166'
    }));
  }

  /* ============================================================
     Update
     ============================================================ */
  update(dt) {
    this.background.update(dt, this.boss ? 82 : 58);
    if (this.banner) {
      this.banner.t -= dt;
      if (this.banner.t <= 0) this.banner = null;
    }

    if (this.state === 'dying') {
      this.dyingT -= dt;
      this.updateParticles(dt);
      this.updateBullets(dt);
      if (this.dyingT <= 0) this.gameOver();
      return;
    }
    if (this.state !== 'playing') return;

    this.stageTime += dt;
    this.player.update(dt);

    // spawn campaign waves
    if (this.mode === 'campaign') {
      if (this.waveIndex < this.stage.waves.length &&
          this.stageTime >= this.stage.waves[this.waveIndex].t) {
        this.spawnWaveData(this.stage.waves[this.waveIndex]);
        this.waveIndex++;
      }
      if (!this.bossSpawned && this.stageTime >= this.stage.bossTime) {
        this.bossSpawned = true;
        this.spawnBoss();
      }
    } else {
      // endless wave director
      if (!this.boss && !this.bossPending && this.stageTime >= this.nextWaveTime) {
        const next = this.endlessWave + 1;
        this.endlessWave = next;
        this.stage = makeEndlessConfig(next);
        // New background every wave.
        this.background.setTheme(themeForLevel(next, 1 + Math.floor((next - 1) / 50)));
        if (next % 5 === 0) {
          this.bossPending = true;
          this.spawnBoss();
        } else {
          this.spawnEndlessWave(next);
          this.nextWaveTime = this.stageTime + Math.max(0.95, 2.1 - next * 0.02);
        }
      }
    }

    this.updateBullets(dt);
    this.updateEnemies(dt);
    this.updateBoss(dt);
    this.updatePowerups(dt);
    this.updateParticles(dt);
    this.collide();
  }

  updateBullets(dt) {
    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const b = this.bullets[i];
      b.update(dt);
      if (b.dead) this.bullets.splice(i, 1);
    }
    for (let i = this.ebullets.length - 1; i >= 0; i--) {
      const b = this.ebullets[i];
      b.update(dt);
      if (b.dead) this.ebullets.splice(i, 1);
    }
  }

  updateEnemies(dt) {
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      if (e.dead) { this.enemies.splice(i, 1); continue; }
      e.update(dt);
      if (e.dead) this.enemies.splice(i, 1);
    }
  }

  updateBoss(dt) {
    if (!this.boss) return;
    this.boss.update(dt);
    if (this.boss.dying) {
      this.bossDeathT += dt;
      if (this.bossDeathT < 2.7 && Math.random() < dt * 13) {
        this.addExplosion(
          this.boss.x + rand(-150, 150),
          this.boss.y + rand(-70, 90),
          rand(12, 30), Math.random() < 0.4);
      }
      if (this.bossDeathT >= 2.7 && !this.bossHandled) {
        this.bossHandled = true;
        this.finishBoss();
      }
    }
  }

  updatePowerups(dt) {
    for (let i = this.powerups.length - 1; i >= 0; i--) {
      const p = this.powerups[i];
      p.update(dt);
      if (p.dead) this.powerups.splice(i, 1);
    }
  }

  updateParticles(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.update(dt);
      if (p.dead) this.particles.splice(i, 1);
    }
  }

  collide() {
    const p = this.player;

    // Player bullets do NOT cancel enemy fire. Every enemy shell must be dodged
    // or cleared with a bomb; only direct hits damage enemies.

    // player bullets -> enemies / boss
    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const b = this.bullets[i];
      if (b.dead) continue;
      let hit = false;

      for (let j = 0; j < this.enemies.length; j++) {
        const e = this.enemies[j];
        if (e.dead) continue;
        const rr = e.r + b.r;
        if (dist2(b.x, b.y, e.x, e.y) < rr * rr) {
          // Ensure player bullets can reliably destroy any enemy plane (armor-piercing floor)
          const isHeavy = e.kind === 'bomber' || e.kind === 'gunship' || e.kind === 'juggernaut';
          const effectiveDmg = Math.max(b.dmg, e.maxHp * (isHeavy ? 0.08 : 0.2));
          e.hp -= effectiveDmg;
          e.flash = 1;
          b.dead = true;
          hit = true;
          this.addSpark(b.x, b.y, '#ffcf7a', 1.6);
          if (e.hp <= 0) this.killEnemy(e);
          break;
        }
      }
      if (hit) continue;

      if (this.boss && this.boss.entered && !this.boss.dying) {
        const part = this.boss.hitTest(b.x, b.y);
        if (part) {
          const mult = part.type === 'core' ? 1.15 : 1;
          const bossDmg = Math.max(b.dmg * mult, part.maxHp * 0.015);
          this.boss.hitPart(part, bossDmg);
          b.dead = true;
          this.addSpark(b.x, b.y, part.type === 'core' ? '#7fe8ff' : '#ffcf7a', 1.8);
        }
      }
    }

    if (!p.alive) return;

    // enemy bullets -> player
    if (p.invuln <= 0 && p.shieldTime <= 0) {
      for (let i = 0; i < this.ebullets.length; i++) {
        const b = this.ebullets[i];
        if (b.dead) continue;
        const rr = PLAYER_R + b.r;
        if (dist2(b.x, b.y, p.x, p.y) < rr * rr) {
          b.dead = true;
          p.hit(b.dmg);
          break;
        }
      }
    }

    // enemy body -> player
    if (p.invuln <= 0 && p.shieldTime <= 0) {
      for (let i = 0; i < this.enemies.length; i++) {
        const e = this.enemies[i];
        if (e.dead) continue;
        const rr = PLAYER_R + e.r * 0.62;
        if (dist2(e.x, e.y, p.x, p.y) < rr * rr) {
          p.hit(32 + this.level * 0.5);
          e.hp -= 30;
          e.flash = 1;
          if (e.hp <= 0) this.killEnemy(e);
          break;
        }
      }
    }

    // powerups -> player
    for (let i = this.powerups.length - 1; i >= 0; i--) {
      const pu = this.powerups[i];
      if (dist2(pu.x, pu.y, p.x, p.y) < 30 * 30) {
        this.applyPowerup(pu.type);
        pu.dead = true;
        this.powerups.splice(i, 1);
      }
    }
  }

  /* ============================================================
     Frame loop & render
     ============================================================ */
  frame(now) {
    const dt = Math.min(0.05, (now - this.lastFrame) / 1000);
    this.lastFrame = now;
    this.time += dt;

    if (this.state === 'playing' || this.state === 'dying') {
      this.update(dt);
    } else if (this.state === 'menu') {
      this.menuTime += dt;
      this.background.update(dt, 58);
    }

    this.flash = Math.max(0, this.flash - dt * 2.1);
    this.shakeAmount = Math.max(0, this.shakeAmount - dt * 46);
    this.render();
    requestAnimationFrame(this.frame);
  }

  render() {
    const ctx = this.ctx;
    ctx.setTransform(this.DPR, 0, 0, this.DPR, 0, 0);
    ctx.clearRect(0, 0, this.W, this.H);

    ctx.save();
    if (this.shakeAmount > 0.4) {
      ctx.translate(
        (Math.random() - 0.5) * this.shakeAmount * 0.6,
        (Math.random() - 0.5) * this.shakeAmount * 0.6);
    }

    this.background.draw(ctx);

    if (this.state === 'menu') {
      this.renderMenuDemo(ctx);
    } else {
      this.renderWorld(ctx);
    }
    ctx.restore();

    if (this.flash > 0) {
      ctx.fillStyle = 'rgba(255,244,215,' + Math.min(0.65, this.flash * 0.62) + ')';
      ctx.fillRect(0, 0, this.W, this.H);
    }
  }

  renderWorld(ctx) {
    const t = this.time;

    // powerups
    this.powerups.forEach((p) => drawPowerup(ctx, p, t));

    // enemies (hit flash is rendered inside drawEnemy as a full-silhouette white flash)
    this.enemies.forEach((e) => {
      drawEnemy(ctx, e, t);
    });

    // boss
    if (this.boss) drawBoss(ctx, this.boss, t);

    // bullets
    this.ebullets.forEach((b) => drawEnemyBullet(ctx, b, this.save.settings.colorblind));
    this.bullets.forEach((b) => drawPlayerBullet(ctx, b));

    // player
    if (this.player.alive) {
      const blink = this.player.invuln > 0 && Math.floor(t * 14) % 2 === 0;
      ctx.save();
      if (blink) ctx.globalAlpha = 0.42;
      drawPlayerPlane(ctx, this.player.stats.plane, this.player.x, this.player.y, t, this.player.bank);
      ctx.restore();

      if (this.player.shieldTime > 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const pulse = 0.65 + Math.sin(t * 12) * 0.2;
        ctx.strokeStyle = 'rgba(90,169,255,' + pulse + ')';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(this.player.x, this.player.y, 36 + Math.sin(t * 9) * 3, 0, TAU);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(160,220,255,.35)';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(this.player.x, this.player.y, 42, 0, TAU);
        ctx.stroke();
        ctx.restore();
      }
    }

    // particles on top
    this.particles.forEach((p) => drawParticle(ctx, p));

    // low hull warning vignette
    if (this.player.alive && this.player.hp / this.player.maxHp < 0.25) {
      const a = 0.16 + Math.sin(t * 6) * 0.08;
      const g = ctx.createRadialGradient(this.W / 2, this.H / 2, this.H * 0.32,
        this.W / 2, this.H / 2, this.H * 0.7);
      g.addColorStop(0, 'rgba(255,40,40,0)');
      g.addColorStop(1, 'rgba(255,30,30,' + a + ')');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, this.W, this.H);
    }

    this.renderHUD(ctx);
    this.renderBanner(ctx);
  }

  renderMenuDemo(ctx) {
    const t = this.menuTime;
    const plane = getPlane(this.save.selectedPlane);

    // decorative patrol
    for (let i = 0; i < 4; i++) {
      const x = 90 + i * 120 + Math.sin(t * 0.6 + i) * 18;
      const y = ((t * 42 + i * 250) % 1250) - 170;
      drawEnemy(ctx, { kind: i === 2 ? 'ace' : 'scout', x, y, vx: Math.cos(t + i) * 20 }, t);
    }

    // player demonstration
    const px = this.W / 2 + Math.sin(t * 0.7) * 58;
    const py = this.H - 172 + Math.sin(t * 1.1) * 6;
    drawPlayerPlane(ctx, plane, px, py, t, Math.cos(t * 0.7) * 0.45);

    // tracer stream
    ctx.save();
    for (let i = 0; i < 5; i++) {
      const yy = py - 40 - ((t * 420 + i * 90) % 420);
      drawPlayerBullet(ctx, { x: px - 12 + (i % 3) * 12, y: yy });
    }
    ctx.restore();
  }

  renderBanner(ctx) {
    if (!this.banner) return;
    const b = this.banner;
    const life = b.t;
    let alpha = 1;
    if (life > 2.1) alpha = clamp((2.6 - life) / 0.5, 0, 1);
    if (life < 0.6) alpha = clamp(life / 0.6, 0, 1);
    if (alpha <= 0) return;

    ctx.save();
    ctx.globalAlpha = alpha;
    const y = 290;
    ctx.fillStyle = 'rgba(5,9,4,.55)';
    ctx.fillRect(0, y - 46, this.W, 88);
    ctx.strokeStyle = b.danger ? 'rgba(255,77,77,.6)' : 'rgba(255,176,32,.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(30, y - 46); ctx.lineTo(this.W - 30, y - 46);
    ctx.moveTo(30, y + 42); ctx.lineTo(this.W - 30, y + 42);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 38px "Trebuchet MS","Arial Narrow",sans-serif';
    ctx.fillStyle = b.danger ? '#ff6b6b' : '#f5efd9';
    ctx.shadowColor = b.danger ? 'rgba(255,60,60,.7)' : 'rgba(255,176,32,.6)';
    ctx.shadowBlur = 18;
    ctx.fillText(b.text, this.W / 2, y - 8);
    ctx.shadowBlur = 0;
    ctx.font = '700 13px "Trebuchet MS",sans-serif';
    ctx.fillStyle = b.danger ? '#ffb3b3' : '#c9d2b8';
    ctx.fillText(b.sub, this.W / 2, y + 24);
    ctx.restore();
  }

  /* ============================================================
     HUD
     ============================================================ */
  renderHUD(ctx) {
    const t = this.time;
    const p = this.player;
    const W = this.W, H = this.H;

    // top scrim
    const sg = ctx.createLinearGradient(0, 0, 0, 120);
    sg.addColorStop(0, 'rgba(4,8,3,.78)');
    sg.addColorStop(1, 'rgba(4,8,3,0)');
    ctx.fillStyle = sg;
    ctx.fillRect(0, 0, W, 120);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    // score
    ctx.fillStyle = '#93a481';
    ctx.font = '700 9px "Trebuchet MS",sans-serif';
    ctx.fillText('SCORE', 18, 22);
    ctx.fillStyle = '#f5efd9';
    ctx.font = '800 25px "Trebuchet MS","Arial Narrow",sans-serif';
    ctx.fillText(fmt(this.score), 18, 46);

    // coins
    ctx.fillStyle = '#ffd166';
    ctx.font = '700 13px "Trebuchet MS",sans-serif';
    ctx.fillText('\u25CF ' + fmt(this.runCoins), 18, 66);

    // hull bar
    const hbW = 148, hbX = W - hbW - 18, hbY = 18;
    const ratio = clamp(p.hp / p.maxHp, 0, 1);
    ctx.fillStyle = '#93a481';
    ctx.font = '700 9px "Trebuchet MS",sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('HULL', W - 18, 22);
    ctx.fillStyle = 'rgba(5,9,4,.75)';
    ctx.fillRect(hbX, hbY + 8, hbW, 13);
    ctx.strokeStyle = '#3e4c2f';
    ctx.lineWidth = 1;
    ctx.strokeRect(hbX + 0.5, hbY + 8.5, hbW - 1, 12);
    const hc = ratio > 0.5 ? '#7ee787' : ratio > 0.25 ? '#ffb020' : '#ff4d4d';
    ctx.fillStyle = hc;
    ctx.fillRect(hbX + 2, hbY + 10, (hbW - 4) * ratio, 9);
    ctx.fillStyle = 'rgba(255,255,255,.22)';
    ctx.fillRect(hbX + 2, hbY + 10, (hbW - 4) * ratio, 3);

    // weapon pips
    for (let i = 0; i < 5; i++) {
      const px = hbX + i * 18;
      ctx.fillStyle = i < p.weaponLevel ? '#ffb020' : 'rgba(120,140,90,.22)';
      ctx.beginPath();
      ctx.moveTo(px, 52);
      ctx.lineTo(px + 6, 45);
      ctx.lineTo(px + 12, 52);
      ctx.lineTo(px + 12, 57);
      ctx.lineTo(px + 6, 50);
      ctx.lineTo(px, 57);
      ctx.closePath();
      ctx.fill();
    }
    ctx.textAlign = 'left';

    // stage / wave label
    if (this.boss) {
      this.renderBossBar(ctx);
    } else {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#c9d2b8';
      ctx.font = '700 11px "Trebuchet MS",sans-serif';
      const label = this.mode === 'endless'
        ? 'WAVE ' + Math.max(1, this.endlessWave)
        : 'STAGE ' + this.level + (this.loop > 1 ? '  \u00B7  LOOP ' + this.loop : '');
      ctx.fillText(label, W / 2, 24);
      ctx.fillStyle = '#7f8c70';
      ctx.font = '600 9px "Trebuchet MS",sans-serif';
      ctx.fillText(this.stage.theatre.region.toUpperCase(), W / 2, 39);
      ctx.textAlign = 'left';
    }

    // buttons
    this.renderButtons(ctx);

    // weapon level text near player? small
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(255,255,255,.4)';
    ctx.font = '600 9px "Trebuchet MS",sans-serif';
    ctx.fillText('AUTO-FIRE', 18, H - 14);
  }

  renderButtons(ctx) {
    const H = this.H, W = this.W, t = this.time;
    const p = this.player;

    // bomb (unlimited)
    const bx = 58, by = H - 62;
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(8,13,6,.7)';
    ctx.beginPath(); ctx.arc(bx, by, 33, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#ffb020';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(bx, by, 33, 0, TAU); ctx.stroke();
    // bomb icon
    ctx.fillStyle = '#ffb020';
    ctx.beginPath(); ctx.arc(bx, by - 3, 9, 0, TAU); ctx.fill();
    ctx.fillStyle = '#2a1c06';
    ctx.beginPath(); ctx.arc(bx - 3, by - 6, 2.6, 0, TAU); ctx.fill();
    ctx.fillStyle = '#ffb020';
    ctx.fillRect(bx - 1, by - 16, 2, 5);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f5efd9';
    ctx.font = '800 14px "Trebuchet MS",sans-serif';
    ctx.fillText('INF', bx, by + 23);
    ctx.fillStyle = '#93a481';
    ctx.font = '700 7px "Trebuchet MS",sans-serif';
    ctx.fillText('BOMB', bx, by - 25);
    ctx.restore();

    // shield (unlimited)
    const sx = W - 58, sy = H - 62;
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(8,13,6,.7)';
    ctx.beginPath(); ctx.arc(sx, sy, 33, 0, TAU); ctx.fill();
    ctx.strokeStyle = p.shieldTime > 0 ? '#8fd0ff' : '#5aa9ff';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(sx, sy, 33, 0, TAU); ctx.stroke();
    // shield icon
    ctx.strokeStyle = p.shieldTime > 0 ? '#c9ecff' : '#8fb7dd';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(sx, sy - 12);
    ctx.lineTo(sx + 10, sy - 7);
    ctx.lineTo(sx + 8, sy + 6);
    ctx.lineTo(sx, sy + 13);
    ctx.lineTo(sx - 8, sy + 6);
    ctx.lineTo(sx - 10, sy - 7);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = p.shieldTime > 0 ? 'rgba(90,169,255,.35)' : 'rgba(90,169,255,.12)';
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f5efd9';
    ctx.font = '800 14px "Trebuchet MS",sans-serif';
    ctx.fillText('INF', sx, sy + 24);
    ctx.fillStyle = '#93a481';
    ctx.font = '700 7px "Trebuchet MS",sans-serif';
    ctx.fillText('SHIELD', sx, sy - 25);
    ctx.restore();
  }

  renderBossBar(ctx) {
    const boss = this.boss;
    if (!boss) return;
    const W = this.W;
    const x = 86, y = 34, w = W - 172, h = 12;
    const total = boss.parts.reduce((s, p) => s + Math.max(0, p.hp), 0);
    const ratio = clamp(total / boss.maxHp, 0, 1);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffcf7a';
    ctx.font = '700 10px "Trebuchet MS",sans-serif';
    ctx.fillText(boss.cfg.name + ' \u00B7 ' + boss.cfg.subtitle, W / 2, 18);

    ctx.fillStyle = 'rgba(5,9,4,.8)';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#6d4a1c';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    const g = ctx.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, '#ff5a3c');
    g.addColorStop(0.6, '#ffb020');
    g.addColorStop(1, '#ffe08a');
    ctx.fillStyle = g;
    ctx.fillRect(x + 2, y + 2, (w - 4) * ratio, h - 4);
    ctx.fillStyle = 'rgba(255,255,255,.25)';
    ctx.fillRect(x + 2, y + 2, (w - 4) * ratio, 3);

    // part pips
    const parts = boss.parts.filter((p) => p.type !== 'core');
    const pipW = 15, gap = 5;
    const totalW = parts.length * (pipW + gap) + 26;
    let px = W / 2 - totalW / 2 + 2;
    parts.forEach((p) => {
      ctx.fillStyle = p.destroyed ? '#2a2a22' : (p.type === 'engine' ? '#9aa26a' : '#b8a05a');
      ctx.fillRect(px, 50, pipW, 5);
      if (p.flash > 0) {
        ctx.fillStyle = 'rgba(255,255,255,' + p.flash + ')';
        ctx.fillRect(px, 50, pipW, 5);
      }
      px += pipW + gap;
    });
    // core pip
    ctx.beginPath();
    ctx.arc(px + 6, 52, 6, 0, TAU);
    ctx.fillStyle = boss.corePart.destroyed ? '#2a2a22' : '#0fd7f4';
    ctx.fill();
    ctx.strokeStyle = '#c3352f';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.textAlign = 'left';
  }
}

window.Game = Game;


