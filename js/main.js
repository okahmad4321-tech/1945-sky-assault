'use strict';
/* ============================================================
   1945 SKY ASSAULT â€” UI shell / screen controller
   ============================================================ */
(function () {
  const canvas = document.getElementById('game');
  const game = new Game(canvas);
  window.game = game;

  const $ = (id) => document.getElementById(id);
  const ui = $('ui');
  const screens = {
    title: $('screen-title'),
    hangar: $('screen-hangar'),
    campaign: $('screen-campaign'),
    settings: $('screen-settings'),
    pause: $('screen-pause'),
    victory: $('screen-victory'),
    gameover: $('screen-gameover'),
    ad: $('screen-ad')
  };

  let uiLoop = game.save.loop;
  let currentVictory = null;
  let currentGameOver = null;
  let adBusy = false;

  /* ---------------- scaling ---------------- */
  function resize() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const s = Math.min(vw / 540, vh / 960);
    $('stage').style.transform = 'translate(-50%,-50%) scale(' + s + ')';
  }
  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', () => setTimeout(resize, 120));
  resize();

  /* ---------------- audio wake ---------------- */
  let audioAwake = false;
  function wakeAudio() {
    sound.ensure();
    if (!audioAwake) {
      audioAwake = true;
      sound.applySettings(game.save.settings);
    }
  }
  window.addEventListener('pointerdown', wakeAudio);
  window.addEventListener('keydown', wakeAudio);

  /* ---------------- screen helpers ---------------- */
  function hideAll() {
    Object.values(screens).forEach((s) => s.classList.remove('active'));
  }
  function showScreen(name) {
    hideAll();
    if (screens[name]) screens[name].classList.add('active');
  }

  function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 1700);
  }

  function updateMoney() {
    const s = game.save;
    const map = {
      't-coins': s.coins, 't-gems': s.gems,
      'h-coins': s.coins, 'h-gems': s.gems,
      'c-coins': s.coins
    };
    Object.keys(map).forEach((id) => {
      const el = $(id);
      if (el) el.textContent = fmt(map[id]);
    });
    const rec = $('t-record');
    if (rec) {
      rec.textContent = 'LOOP ' + s.loop + '  \u00B7  ENDLESS BEST ' + fmt(s.bestEndless || 0);
    }
  }

  /* ============================================================
     Title
     ============================================================ */
  function goTitle() {
    game.enterMenu();
    updateMoney();
    showScreen('title');
  }

  /* ============================================================
     Hangar
     ============================================================ */
  function statBar(label, ratio) {
    const pct = clamp(ratio, 0.05, 1) * 100;
    return '<div class="sp-stat"><span>' + label + '</span>' +
      '<span class="track"><span class="fill" style="width:' + pct.toFixed(0) + '%"></span></span></div>';
  }

  function renderHangar() {
    updateMoney();
    const s = game.save;
    const sel = getPlane(s.selectedPlane);
    const body = $('hangar-body');

    const cards = PLANES.map((p) => {
      const owned = s.ownedPlanes.includes(p.id);
      const selected = s.selectedPlane === p.id;
      const tag = selected ? '<span class="ptag owned">EQUIPPED</span>'
        : owned ? '<span class="ptag owned">OWNED</span>' : '';
      const costLine = owned
        ? (selected ? '<div class="pcost">ACTIVE</div>' : '<div class="pcost">SELECT</div>')
        : '<div class="pcost">\u25CF ' + fmt(p.cost) + '</div>';
      return '<div class="plane-card ' + (selected ? 'selected' : '') + (owned ? '' : ' locked') +
        '" data-action="select-plane" data-plane="' + p.id + '">' +
        tag +
        '<div class="thumb">' + planeSVG(p, false) + '</div>' +
        '<div class="pname">' + p.name + '</div>' +
        costLine +
        '</div>';
    }).join('');

    const upgradeRows = UPGRADES.map((u) => {
      const lvl = s.upgrades[u.key];
      const cost = upgradeCost(u.key, lvl);
      const maxed = cost == null;
      let effect = '';
      if (u.key === 'cannon') effect = 'Damage x' + (1 + 0.16 * (lvl - 1)).toFixed(2);
      else if (u.key === 'armor') effect = 'Hull x' + (1 + 0.10 * (lvl - 1)).toFixed(2);
      else if (u.key === 'bomb') effect = (2 + lvl - 1) + ' air-strike charges';
      else effect = (lvl >= 5 ? 2 : lvl >= 1 ? 1 : 0) + ' escort drone' + (lvl >= 5 ? 's' : '');
      const btn = maxed
        ? '<button class="upgrade-buy maxed" disabled>MAX</button>'
        : '<button class="upgrade-buy" data-action="upgrade" data-key="' + u.key + '"' +
          (s.coins < cost ? ' disabled' : '') + '>\u25CF ' + fmt(cost) + '</button>';
      return '<div class="upgrade-row">' +
        '<div class="upgrade-icon">' + u.icon + '</div>' +
        '<div class="upgrade-main"><div class="uname">' + u.name + '</div>' +
        '<div class="udesc">' + u.desc + '</div>' +
        '<div class="ulevel">LV ' + lvl + ' / ' + u.max + '  \u00B7  ' + effect + '</div></div>' +
        btn + '</div>';
    }).join('');

    body.innerHTML =
      '<div class="selected-plane-panel">' +
      '<div class="big-thumb">' + planeSVG(sel, true) + '</div>' +
      '<div class="sp-info"><h3>' + sel.name + ' <span class="badge-loop">' + sel.tier + '</span></h3>' +
      '<p>' + sel.desc + '</p>' +
      '<div class="sp-stats">' +
      statBar('DMG', sel.dmg / 1.5) +
      statBar('RATE', sel.rate / 1.35) +
      statBar('SPEED', sel.speed / 1.25) +
      statBar('HULL', sel.hull / 140) +
      '</div></div></div>' +
      '<div class="section-label">AIRCRAFT ROSTER</div>' +
      '<div class="plane-grid">' + cards + '</div>' +
      '<div class="section-label">UPGRADES</div>' +
      upgradeRows +
      '<div class="exchange"><span>Convert <b>10 Gems</b> into <b>500 Gold Coins</b> for faster upgrades.</span>' +
      '<button data-action="exchange"' + (s.gems < 10 ? ' disabled' : '') + '>EXCHANGE</button></div>' +
      '<div class="credit">VETERAN RANK ' + (s.veteran || 0) + '  \u00B7  ' + (10 * (s.veteran || 0)) + '% DAMAGE BONUS</div>';
  }

  /* ============================================================
     Campaign map
     ============================================================ */
  function starHtml(n) {
    let out = '';
    for (let i = 0; i < 3; i++) {
      out += '<span class="' + (i < n ? 'on' : '') + '">\u2605</span>';
    }
    return out;
  }

  function renderCampaign() {
    updateMoney();
    const s = game.save;
    uiLoop = clamp(uiLoop, 1, s.loop);
    $('loop-label').textContent = 'LOOP ' + uiLoop;

    const prev = document.querySelector('[data-action="loop-prev"]');
    const next = document.querySelector('[data-action="loop-next"]');
    if (prev) prev.disabled = uiLoop <= 1;
    if (next) next.disabled = uiLoop >= s.loop;

    const note = $('loop-note');
    if (uiLoop === s.loop) {
      if (s.maxLevel >= 50) note.textContent = 'Clear Stage 50 to unlock Loop ' + (s.loop + 1);
      else note.textContent = 'Progress: stage ' + s.maxLevel + ' of 50  \u00B7  Boss every 5 stages';
    } else {
      note.textContent = 'Replay loop \u2014 full stars, reduced coin rewards';
    }

    let html = '';
    THEATRES.forEach((th) => {
      html += '<div class="theatre-block"><div class="theatre-head"><h3>' + th.name +
        '</h3><span>' + th.blurb + '</span></div><div class="stage-grid">';
      for (let lvl = th.from; lvl <= th.to; lvl++) {
        const unlocked = uiLoop < s.loop || lvl <= s.maxLevel;
        const stars = s.stars[starKey(uiLoop, lvl)] || 0;
        const isBoss = lvl % 5 === 0;
        const cleared = stars > 0;
        const isCurrent = unlocked && !cleared && uiLoop === s.loop && lvl === s.maxLevel;
        let cls = 'stage-btn';
        if (isBoss) cls += ' boss';
        if (cleared) cls += ' cleared';
        if (isCurrent) cls += ' current';
        if (!unlocked) cls += ' locked';

        if (unlocked) {
          html += '<button class="' + cls + '" data-action="stage-select" data-level="' + lvl + '">' +
            '<span class="num">' + lvl + '</span>' +
            '<span class="stars">' + starHtml(stars) + '</span></button>';
        } else {
          html += '<button class="' + cls + '" data-action="locked">' +
            '<span class="lockicon">\u{1F512}</span></button>';
        }
      }
      html += '</div></div>';
    });
    $('campaign-body').innerHTML = html;
  }

  /* ============================================================
     Settings
     ============================================================ */
  function renderSettings() {
    const s = game.save.settings;
    const rows = [
      { key: 'music', name: 'Music', desc: 'Synth-orchestral battle score' },
      { key: 'sfx', name: 'Sound Effects', desc: 'Guns, explosions and alerts' },
      { key: 'shake', name: 'Screen Shake', desc: 'Impact camera movement' },
      { key: 'colorblind', name: 'Colorblind Bullets', desc: 'Diamond-shaped enemy projectiles' }
    ];
    $('settings-body').innerHTML =
      rows.map((r) =>
        '<div class="set-row"><div class="sname">' + r.name +
        '<span class="sdesc">' + r.desc + '</span></div>' +
        '<div class="toggle ' + (s[r.key] ? 'on' : '') + '" data-action="toggle" data-key="' + r.key + '"></div></div>'
      ).join('') +
      '<div class="danger-zone"><button class="danger-btn" data-action="reset-save">RESET ALL PROGRESS</button></div>' +
      '<div class="credit">1945 SKY ASSAULT \u00B7 ARCADE EDITION<br>' +
      'Drag to fly \u00B7 Auto-fire \u00B7 B/SPACE = Bomb (\u221E) \u00B7 S/SHIFT = Shield (\u221E) \u00B7 P = Pause<br>' +
      'Campaign: 50 stages \u00B7 Infinite loops \u00B7 Endless survival</div>';
  }

  /* ============================================================
     Victory / Game Over / Pause
     ============================================================ */
  function renderVictory(d) {
    const title = $('victory-title');
    if (d.loopUnlocked) {
      title.textContent = 'LOOP ' + game.save.loop + ' UNLOCKED';
    } else if (d.mode === 'campaign' && d.level === 50) {
      title.textContent = 'CAMPAIGN COMPLETE';
    } else {
      title.textContent = 'STAGE CLEAR';
    }

    const starEls = $('victory-stars').children;
    for (let i = 0; i < 3; i++) {
      starEls[i].classList.toggle('on', i < d.stars);
    }

    let stats = '';
    stats += '<div class="mstat"><span>STAGE</span><b>' + d.level + ' \u00B7 LOOP ' + d.loop + '</b></div>';
    stats += '<div class="mstat"><span>SCORE</span><b>' + fmt(d.score) + '</b></div>';
    stats += '<div class="mstat"><span>KILLS</span><b>' + fmt(d.kills) + '</b></div>';
    stats += '<div class="mstat"><span>COINS EARNED</span><b class="gold">' + fmt(d.coins) + '</b></div>';
    if (d.loopUnlocked) {
      stats += '<div class="mstat"><span>VETERAN RANK</span><b class="green">+' + game.save.veteran + '</b></div>';
      stats += '<div class="mstat"><span>BONUS GEMS</span><b class="green">+25</b></div>';
    }
    $('victory-stats').innerHTML = stats;

    const btnNext = $('btn-next');
    if (d.loopUnlocked) btnNext.textContent = 'START LOOP ' + game.save.loop;
    else if (d.level >= 50) btnNext.textContent = 'NEXT LOOP';
    else btnNext.textContent = 'NEXT STAGE';

    const btnDouble = $('btn-double');
    btnDouble.disabled = !!d.doubled;
    btnDouble.textContent = d.doubled ? '2X CLAIMED' : 'WATCH AD \u00B7 2X COINS';

    showScreen('victory');
    updateMoney();
  }

  function renderGameOver(d) {
    const title = $('gameover-title');
    const sub = $('gameover-sub');
    if (title) title.textContent = (d.mode === 'endless') ? 'GAME OVER' : 'MISSION FAILED';
    if (sub) sub.textContent = (d.mode === 'endless') ? 'Your run is over. Push further next time.' : 'Your fighter was shot down.';

    let stats = '';
    if (d.mode === 'endless') {
      stats += '<div class="mstat"><span>MODE</span><b>ENDLESS</b></div>';
      stats += '<div class="mstat"><span>WAVE REACHED</span><b>' + d.wave + '</b></div>';
      stats += '<div class="mstat"><span>BEST WAVE SCORE</span><b class="gold">' + fmt(d.bestEndless) + '</b></div>';
    } else {
      stats += '<div class="mstat"><span>MODE</span><b>CAMPAIGN</b></div>';
      stats += '<div class="mstat"><span>STAGE</span><b>' + d.level + ' · LOOP ' + game.save.loop + '</b></div>';
    }
    stats += '<div class="mstat"><span>SCORE</span><b>' + fmt(d.score) + '</b></div>';
    stats += '<div class="mstat"><span>COINS EARNED</span><b class="gold">' + fmt(d.coins) + '</b></div>';
    stats += '<div class="mstat"><span>HULL</span><b class="red">DESTROYED</b></div>';
    $('gameover-stats').innerHTML = stats;

    const reviveBtn = $('btn-revive');
    reviveBtn.style.display = d.canRevive ? '' : 'none';

    showScreen('gameover');
    updateMoney();
  }

  function renderPause() {
    const g = game;
    let stats = '';
    if (g.mode === 'endless') {
      stats += '<div class="mstat"><span>MODE</span><b>ENDLESS</b></div>';
      stats += '<div class="mstat"><span>WAVE</span><b>' + Math.max(1, g.endlessWave) + '</b></div>';
    } else {
      stats += '<div class="mstat"><span>STAGE</span><b>' + g.level + ' \u00B7 LOOP ' + g.loop + '</b></div>';
    }
    stats += '<div class="mstat"><span>SCORE</span><b>' + fmt(g.score) + '</b></div>';
    stats += '<div class="mstat"><span>COINS</span><b class="gold">' + fmt(g.runCoins) + '</b></div>';
    stats += '<div class="mstat"><span>HULL</span><b>' + Math.ceil(g.player.hp) + ' / ' + g.player.maxHp + '</b></div>';
    $('pause-stats').innerHTML = stats;
    showScreen('pause');
  }

  /* ============================================================
     Rewarded ad (simulated, offline friendly)
     ============================================================ */
  function rewardedAd(onDone) {
    if (adBusy) return;
    adBusy = true;
    showScreen('ad');
    const count = $('ad-count');
    const copy = $('ad-copy');
    let n = 3;
    count.textContent = n;
    copy.textContent = 'SUPPORTING THE WAR EFFORT...';
    const iv = setInterval(() => {
      n--;
      if (n > 0) {
        count.textContent = n;
      } else {
        clearInterval(iv);
        count.textContent = '\u2713';
        copy.textContent = 'REWARD GRANTED';
        setTimeout(() => {
          adBusy = false;
          hideAll();
          onDone();
        }, 450);
      }
    }, 700);
  }

  /* ============================================================
     Game callbacks
     ============================================================ */
  game.onVictory = (data) => {
    currentVictory = data;
    renderVictory(data);
  };
  game.onGameOver = (data) => {
    currentGameOver = data;
    renderGameOver(data);
  };
  game.onPause = () => {
    renderPause();
  };

  /* ============================================================
     Actions
     ============================================================ */
  function startCampaign(level, loop) {
    hideAll();
    game.startCampaign(level, loop);
  }
  function startEndless() {
    hideAll();
    game.startEndless();
  }

  ui.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;
    sound.click();

    switch (action) {
      case 'campaign':
        uiLoop = game.save.loop;
        renderCampaign();
        showScreen('campaign');
        break;
      case 'endless':
        startEndless();
        break;
      case 'hangar':
        renderHangar();
        showScreen('hangar');
        break;
      case 'settings':
        renderSettings();
        showScreen('settings');
        break;
      case 'back-title':
        goTitle();
        break;
      case 'loop-prev':
        uiLoop = clamp(uiLoop - 1, 1, game.save.loop);
        renderCampaign();
        break;
      case 'loop-next':
        uiLoop = clamp(uiLoop + 1, 1, game.save.loop);
        renderCampaign();
        break;
      case 'stage-select':
        startCampaign(parseInt(el.dataset.level, 10), uiLoop);
        break;
      case 'locked':
        toast('CLEAR THE PREVIOUS STAGE FIRST');
        break;
      case 'select-plane': {
        const id = el.dataset.plane;
        const plane = getPlane(id);
        if (game.save.ownedPlanes.includes(id)) {
          game.save.selectedPlane = id;
          persistSave(game.save);
          toast(plane.name.toUpperCase() + ' EQUIPPED');
        } else if (game.save.coins >= plane.cost) {
          game.save.coins -= plane.cost;
          game.save.ownedPlanes.push(id);
          game.save.selectedPlane = id;
          persistSave(game.save);
          sound.powerup();
          toast(plane.name.toUpperCase() + ' UNLOCKED');
        } else {
          toast('NOT ENOUGH COINS');
        }
        renderHangar();
        break;
      }
      case 'upgrade': {
        const key = el.dataset.key;
        const lvl = game.save.upgrades[key];
        const cost = upgradeCost(key, lvl);
        if (cost == null) break;
        if (game.save.coins < cost) {
          toast('NOT ENOUGH COINS');
          break;
        }
        game.save.coins -= cost;
        game.save.upgrades[key] += 1;
        persistSave(game.save);
        sound.powerup();
        toast('UPGRADE INSTALLED');
        renderHangar();
        break;
      }
      case 'exchange':
        if (game.save.gems >= 10) {
          game.save.gems -= 10;
          game.save.coins += 500;
          persistSave(game.save);
          sound.powerup();
          toast('+500 COINS');
          renderHangar();
        }
        break;
      case 'toggle': {
        const key = el.dataset.key;
        game.save.settings[key] = !game.save.settings[key];
        persistSave(game.save);
        sound.applySettings(game.save.settings);
        renderSettings();
        break;
      }
      case 'reset-save':
        if (confirm('Erase all progress, upgrades and records?')) {
          resetSave();
          window.location.reload();
        }
        break;
      case 'resume':
        game.resume();
        hideAll();
        break;
      case 'restart':
        hideAll();
        game.restart();
        break;
      case 'quit-mission':
        game.quitToMenu();
        goTitle();
        break;
      case 'retry':
        hideAll();
        game.restart();
        break;
      case 'next-stage':
        hideAll();
        game.nextStage();
        break;
      case 'replay':
        hideAll();
        game.replay();
        break;
      case 'revive':
        rewardedAd(() => {
          if (game.revive()) {
            hideAll();
            toast('REVIVED \u00B7 GOOD LUCK');
          } else {
            renderGameOver(currentGameOver);
          }
        });
        break;
      case 'double-coins':
        rewardedAd(() => {
          const before = currentVictory ? currentVictory.coins : 0;
          if (game.doubleCoins() && currentVictory) {
            const extra = currentVictory.coins - before;
            renderVictory(currentVictory);
            toast('+' + fmt(extra) + ' BONUS COINS');
          } else if (currentVictory) {
            renderVictory(currentVictory);
          }
        });
        break;
    }
  });

  /* ---------------- visibility ---------------- */
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && game.state === 'playing') game.pause();
  });

  /* ---------------- boot ---------------- */
  updateMoney();
  showScreen('title');
  sound.applySettings(game.save.settings);
})();

