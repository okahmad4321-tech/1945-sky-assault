'use strict';
/* ============================================================
   1945 SKY ASSAULT ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚Â Procedural sprite & terrain renderer
   ============================================================ */

function roundRectPath(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawShadow(ctx, x, y, rx, ry, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha == null ? 0.22 : alpha;
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.ellipse(x + 5, y + 8, rx, ry, 0, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawProp(ctx, x, y, t, r, tint) {
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = 0.24;
  ctx.fillStyle = tint || '#e8eef5';
  ctx.beginPath();
  ctx.ellipse(0, 0, r, r * 0.36, 0, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 0.5;
  ctx.strokeStyle = tint || '#c3ccd6';
  ctx.lineWidth = 1.6;
  const a = t * 26;
  for (let i = 0; i < 3; i++) {
    const ang = a + i * (TAU / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(ang) * r * 0.94, Math.sin(ang) * r * 0.3);
    ctx.stroke();
  }
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = '#38414c';
  ctx.beginPath();
  ctx.arc(0, 0, 2.4, 0, TAU);
  ctx.fill();
  ctx.restore();
}

/* ============================================================
   PLAYER AIRCRAFT
   ============================================================ */
function drawPlayerPlane(ctx, plane, x, y, t, bank) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1.2, 1.2);
  drawShadow(ctx, 0, 0, 30, 12, 0.25);
  ctx.rotate((bank || 0) * 0.16);
  const p = plane.palette;

  if (plane.id === 'p38') {
    // twin tail booms
    ctx.fillStyle = p.body;
    ctx.strokeStyle = p.dark;
    ctx.lineWidth = 1.4;
    roundRectPath(ctx, -28, -30, 11, 60, 4); ctx.fill(); ctx.stroke();
    roundRectPath(ctx, 17, -30, 11, 60, 4); ctx.fill(); ctx.stroke();

    // tail plane
    ctx.fillStyle = p.wing;
    ctx.beginPath();
    ctx.moveTo(-34, 20); ctx.lineTo(34, 20); ctx.lineTo(28, 29); ctx.lineTo(-28, 29);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // main wing
    const wg = ctx.createLinearGradient(0, -8, 0, 14);
    wg.addColorStop(0, p.wing);
    wg.addColorStop(0.55, p.body);
    wg.addColorStop(1, p.dark);
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.moveTo(-42, -4); ctx.lineTo(42, -4); ctx.lineTo(35, 10); ctx.lineTo(15, 13);
    ctx.lineTo(-15, 13); ctx.lineTo(-35, 10);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // central gondola
    const gg = ctx.createLinearGradient(-8, 0, 8, 0);
    gg.addColorStop(0, p.dark); gg.addColorStop(0.35, p.body); gg.addColorStop(1, p.wing);
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.moveTo(0, -34);
    ctx.quadraticCurveTo(9, -30, 8, -12);
    ctx.lineTo(7, 14);
    ctx.quadraticCurveTo(0, 20, -7, 14);
    ctx.lineTo(-8, -12);
    ctx.quadraticCurveTo(-9, -30, 0, -34);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // canopy
    ctx.fillStyle = p.glass;
    ctx.beginPath();
    ctx.ellipse(0, -15, 5, 9, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.5)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // engine nacelle fronts
    ctx.fillStyle = p.dark;
    roundRectPath(ctx, -28, -31, 11, 9, 3); ctx.fill();
    roundRectPath(ctx, 17, -31, 11, 9, 3); ctx.fill();
    drawProp(ctx, -22.5, -31, t, 11, p.wing);
    drawProp(ctx, 22.5, -31, t, 11, p.wing);

    // nose guns
    ctx.strokeStyle = '#2c333c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-3, -33); ctx.lineTo(-3, -42);
    ctx.moveTo(3, -33); ctx.lineTo(3, -42);
    ctx.stroke();

    // insignia
    ctx.fillStyle = p.accent;
    [-20, 20].forEach((sx) => {
      ctx.beginPath(); ctx.arc(sx, 2, 6.5, 0, TAU); ctx.fill();
      ctx.fillStyle = '#eef3f8';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const r = i % 2 === 0 ? 5 : 2.2;
        const px = sx + Math.cos(a) * r, py = 2 + Math.sin(a) * r;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = p.accent;
    });

    // tail fins
    ctx.fillStyle = p.wing;
    roundRectPath(ctx, -31, 24, 8, 10, 2); ctx.fill();
    roundRectPath(ctx, 23, 24, 8, 10, 2); ctx.fill();

    // rivet lines
    ctx.strokeStyle = 'rgba(40,50,62,.35)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(-27, -20); ctx.lineTo(-17, -20);
    ctx.moveTo(17, -20); ctx.lineTo(27, -20);
    ctx.moveTo(-30, 5); ctx.lineTo(-12, 5);
    ctx.moveTo(12, 5); ctx.lineTo(30, 5);
    ctx.stroke();
  } else {
    // single-engine fighter
    const wg = ctx.createLinearGradient(0, -6, 0, 14);
    wg.addColorStop(0, p.wing);
    wg.addColorStop(0.6, p.body);
    wg.addColorStop(1, p.dark);
    ctx.fillStyle = wg;
    ctx.strokeStyle = p.dark;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.bezierCurveTo(-18, -6, -36, 2, -40, 8);
    ctx.bezierCurveTo(-26, 14, -12, 12, 0, 12);
    ctx.bezierCurveTo(12, 12, 26, 14, 40, 8);
    ctx.bezierCurveTo(36, 2, 18, -6, 0, -4);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // fuselage
    const fg = ctx.createLinearGradient(-9, 0, 9, 0);
    fg.addColorStop(0, p.dark); fg.addColorStop(0.4, p.body); fg.addColorStop(1, p.wing);
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(0, -36);
    ctx.quadraticCurveTo(9, -30, 8, -8);
    ctx.lineTo(6, 18);
    ctx.quadraticCurveTo(0, 24, -6, 18);
    ctx.lineTo(-8, -8);
    ctx.quadraticCurveTo(-9, -30, 0, -36);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // tail
    ctx.fillStyle = p.wing;
    ctx.beginPath();
    ctx.moveTo(-14, 18); ctx.lineTo(14, 18); ctx.lineTo(10, 27); ctx.lineTo(-10, 27);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // canopy
    ctx.fillStyle = p.glass;
    ctx.beginPath();
    ctx.ellipse(0, -13, 5, 9, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.45)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // nose ring / spinner
    ctx.fillStyle = p.accent;
    ctx.beginPath();
    ctx.arc(0, -32, 5.5, 0, TAU);
    ctx.fill();
    drawProp(ctx, 0, -32, t, 12, p.wing);

    // roundels
    [-22, 22].forEach((sx) => {
      ctx.fillStyle = p.accent;
      ctx.beginPath(); ctx.arc(sx, 3, 6, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      ctx.beginPath(); ctx.arc(sx, 3, 2.6, 0, TAU); ctx.fill();
    });

    // wing guns
    ctx.strokeStyle = '#2b3138';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-11, -2); ctx.lineTo(-11, 8);
    ctx.moveTo(11, -2); ctx.lineTo(11, 8);
    ctx.stroke();
  }
  ctx.restore();
}

/* ============================================================
   ENEMY AIRCRAFT
   ============================================================ */
function drawEnemyShape(ctx, e, t) {

  if (e.kind === 'bomber') {
    // twin-engine olive bomber (faces down)
    ctx.strokeStyle = '#3f452e';
    ctx.lineWidth = 1.3;
    ctx.fillStyle = '#7f8757';
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(-40, -4); ctx.lineTo(-34, 8); ctx.lineTo(-12, 6);
    ctx.lineTo(12, 6); ctx.lineTo(34, 8); ctx.lineTo(40, -4);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    const bg = ctx.createLinearGradient(-10, 0, 10, 0);
    bg.addColorStop(0, '#5b6339'); bg.addColorStop(0.5, '#8d9563'); bg.addColorStop(1, '#5b6339');
    ctx.fillStyle = bg;
    roundRectPath(ctx, -10, -26, 20, 50, 8);
    ctx.fill(); ctx.stroke();

    // glass nose (facing player)
    ctx.fillStyle = '#4e7180';
    ctx.beginPath();
    ctx.ellipse(0, 18, 7, 9, 0, 0, TAU);
    ctx.fill();

    // engines + props
    [-24, 24].forEach((sx) => {
      ctx.fillStyle = '#6a7245';
      roundRectPath(ctx, sx - 6, -14, 12, 34, 5); ctx.fill(); ctx.stroke();
      drawProp(ctx, sx, 22, t, 10, '#c9d2c0');
    });

    // tail
    ctx.fillStyle = '#6a7245';
    ctx.beginPath();
    ctx.moveTo(-16, -26); ctx.lineTo(16, -26); ctx.lineTo(11, -34); ctx.lineTo(-11, -34);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // red roundel
    ctx.fillStyle = '#c0392b';
    ctx.beginPath(); ctx.arc(0, -2, 5, 0, TAU); ctx.fill();
  } else if (e.kind === 'interceptor') {
    // fast dark interceptor
    ctx.strokeStyle = '#4b4f57';
    ctx.lineWidth = 1.2;
    ctx.fillStyle = '#7f8794';
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.lineTo(-34, -16); ctx.lineTo(-20, 6); ctx.lineTo(20, 6); ctx.lineTo(34, -16);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    const ig = ctx.createLinearGradient(-8,0,8,0);
    ig.addColorStop(0,'#4f5661'); ig.addColorStop(0.5,'#cfd5de'); ig.addColorStop(1,'#4f5661');
    ctx.fillStyle = ig;
    roundRectPath(ctx, -7, -24, 14, 48, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff7b3a';
    ctx.fillRect(-4, 8, 8, 4);
    ctx.fillStyle = '#1f2937';
    ctx.beginPath(); ctx.ellipse(0,-8,3.5,6,0,0,TAU); ctx.fill();
    drawProp(ctx, 0, 24, t, 10, '#d6dbe2');
  } else if (e.kind === 'kamikaze') {
    // red-nose kamikaze
    ctx.strokeStyle = '#6b3a2a';
    ctx.lineWidth = 1.2;
    ctx.fillStyle = '#d8d2c8';
    ctx.beginPath();
    ctx.moveTo(0,-4);
    ctx.lineTo(-26,-12); ctx.lineTo(-18,4); ctx.lineTo(18,4); ctx.lineTo(26,-12);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ece8df';
    roundRectPath(ctx,-6,-22,12,44,5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#d94a3a';
    ctx.beginPath(); ctx.ellipse(0,18,6,7,0,0,TAU); ctx.fill();
    ctx.fillStyle = '#3b2d2a';
    ctx.beginPath(); ctx.ellipse(0,-6,3.5,6,0,0,TAU); ctx.fill();
    // warning mark
    ctx.strokeStyle = '#d94a3a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-6,0); ctx.lineTo(6,0); ctx.stroke();
    drawProp(ctx, 0, 22, t, 11, '#eadfca');
  } else if (e.kind === 'gunship') {
    // heavy quad-gunship (big)
    ctx.strokeStyle = '#3f452e'; ctx.lineWidth = 1.3;
    ctx.fillStyle = '#6f784a';
    ctx.beginPath();
    ctx.moveTo(0,-12); ctx.lineTo(-46,-6); ctx.lineTo(-40,10); ctx.lineTo(-14,8);
    ctx.lineTo(14,8); ctx.lineTo(40,10); ctx.lineTo(46,-6); ctx.closePath(); ctx.fill(); ctx.stroke();
    const gg = ctx.createLinearGradient(-12,0,12,0);
    gg.addColorStop(0,'#59613a'); gg.addColorStop(0.5,'#9aa36a'); gg.addColorStop(1,'#59613a');
    ctx.fillStyle = gg; roundRectPath(ctx,-12,-28,24,56,9); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#4e7180'; ctx.beginPath(); ctx.ellipse(0,20,8,10,0,0,TAU); ctx.fill();
    [-28,-14,14,28].forEach(sx => { ctx.fillStyle='#626a43'; roundRectPath(ctx,sx-5,-14,10,30,4); ctx.fill(); ctx.stroke(); drawProp(ctx,sx,18,t,8,'#c9d2c0'); });
    // gun turrets
    ctx.fillStyle = '#3f4730';
    [-18,18].forEach(sx => { roundRectPath(ctx,sx-4,-2,8,14,2); ctx.fill(); });
  } else if (e.kind === 'elite') {
    // elite purple ace
    ctx.strokeStyle = '#5a4a78'; ctx.lineWidth = 1.3;
    ctx.fillStyle = '#d7d2e6';
    ctx.beginPath();
    ctx.moveTo(0,-6); ctx.lineTo(-34,-18); ctx.lineTo(-26,2); ctx.lineTo(-10,6);
    ctx.lineTo(10,6); ctx.lineTo(26,2); ctx.lineTo(34,-18); ctx.closePath(); ctx.fill(); ctx.stroke();
    const eg = ctx.createLinearGradient(-9,0,9,0);
    eg.addColorStop(0,'#8a7aa8'); eg.addColorStop(0.5,'#f2eff8'); eg.addColorStop(1,'#8a7aa8');
    ctx.fillStyle = eg; ctx.beginPath();
    ctx.moveTo(0,-26); ctx.quadraticCurveTo(9,-18,8,0); ctx.lineTo(6,26); ctx.quadraticCurveTo(0,32,-6,26);
    ctx.lineTo(-8,0); ctx.quadraticCurveTo(-9,-18,0,-26); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7b4dff'; ctx.fillRect(-5,4,10,5); ctx.fillRect(-3,14,6,3);
    ctx.fillStyle = '#2f2940'; ctx.beginPath(); ctx.ellipse(0,-7,4,7,0,0,TAU); ctx.fill();
    drawProp(ctx, 0, 27, t, 11, '#ddd6ea');
    ctx.fillStyle = '#b7a8d6'; ctx.beginPath(); ctx.moveTo(-13,-26); ctx.lineTo(13,-26); ctx.lineTo(9,-33); ctx.lineTo(-9,-33); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (e.kind === 'wraith') {
    // fast stealth striker (new enemy)
    ctx.strokeStyle = '#3f5566'; ctx.lineWidth = 1.2;
    ctx.fillStyle = '#9fb2c2';
    ctx.beginPath();
    ctx.moveTo(0, 26); ctx.lineTo(-30, -6); ctx.lineTo(-14, -18); ctx.lineTo(0, -10); ctx.lineTo(14, -18); ctx.lineTo(30, -6); ctx.closePath();
    ctx.fill(); ctx.stroke();
    const wg = ctx.createLinearGradient(-10,0,10,0);
    wg.addColorStop(0,'#6d8496'); wg.addColorStop(0.5,'#dce8f0'); wg.addColorStop(1,'#6d8496');
    ctx.fillStyle = wg; roundRectPath(ctx,-7,-24,14,44,5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#2b3a45'; ctx.beginPath(); ctx.ellipse(0,-6,3.8,7,0,0,TAU); ctx.fill();
    ctx.fillStyle = '#d96b4a'; ctx.fillRect(-4,8,8,4);
    drawProp(ctx, 0, 24, t, 10, '#d6e2ea');
  } else if (e.kind === 'juggernaut') {
    // heavy armored gun platform (new enemy)
    ctx.strokeStyle = '#5a5a52'; ctx.lineWidth = 1.6;
    ctx.fillStyle = '#9a9a8a';
    // big wings
    roundRectPath(ctx,-58,-12,116,24,6); ctx.fill(); ctx.stroke();
    roundRectPath(ctx,-34,2,68,14,4); ctx.fill(); ctx.stroke();
    const jg = ctx.createLinearGradient(-16,0,16,0);
    jg.addColorStop(0,'#6f7468'); jg.addColorStop(0.5,'#d8dccf'); jg.addColorStop(1,'#6f7468');
    ctx.fillStyle = jg; roundRectPath(ctx,-16,-34,32,72,8); ctx.fill(); ctx.stroke();
    // armor plates
    ctx.fillStyle = '#7f8678'; ctx.fillRect(-18,-6,36,10); ctx.fillRect(-14,12,28,8);
    ctx.fillStyle = '#3b3f3a'; ctx.beginPath(); ctx.ellipse(0,-10,5,8,0,0,TAU); ctx.fill();
    // gun barrels
    ctx.fillStyle = '#6a6f66';
    [-26,-10,10,26].forEach((gx)=>{ roundRectPath(ctx,gx-3,10,6,24,2); ctx.fill(); ctx.stroke(); });
    drawProp(ctx, -26, -10, t, 10, '#d8dccf');
    drawProp(ctx, 26, -10, t + 0.4, 10, '#d8dccf');
    ctx.fillStyle = '#b44a3a'; ctx.fillRect(-6,-28,12,5);
  } else if (e.kind === 'ace') {
    // swept grey-red interceptor
    ctx.strokeStyle = '#5c5f68';
    ctx.lineWidth = 1.3;
    ctx.fillStyle = '#d8dbe2';
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(-30, -18); ctx.lineTo(-24, -2); ctx.lineTo(-9, 4);
    ctx.lineTo(9, 4); ctx.lineTo(24, -2); ctx.lineTo(30, -18);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    const ag = ctx.createLinearGradient(-8, 0, 8, 0);
    ag.addColorStop(0, '#8a8e99'); ag.addColorStop(0.5, '#eef0f4'); ag.addColorStop(1, '#8a8e99');
    ctx.fillStyle = ag;
    ctx.beginPath();
    ctx.moveTo(0, -24); ctx.quadraticCurveTo(8, -18, 7, 0);
    ctx.lineTo(5, 24); ctx.quadraticCurveTo(0, 30, -5, 24);
    ctx.lineTo(-7, 0); ctx.quadraticCurveTo(-8, -18, 0, -24);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // red stripes
    ctx.fillStyle = '#b8323b';
    ctx.fillRect(-5, 4, 10, 5);
    ctx.fillRect(-3, 14, 6, 3);

    ctx.fillStyle = '#394049';
    ctx.beginPath(); ctx.ellipse(0, -6, 4, 7, 0, 0, TAU); ctx.fill();

    drawProp(ctx, 0, 25, t, 11, '#d6d9df');
    // tail
    ctx.fillStyle = '#c3c7cf';
    ctx.beginPath();
    ctx.moveTo(-12, -24); ctx.lineTo(12, -24); ctx.lineTo(8, -31); ctx.lineTo(-8, -31);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (e.kind === 'diver') {
    // small fast yellow-nosed interceptor
    ctx.strokeStyle = '#6d6f74';
    ctx.lineWidth = 1.2;
    ctx.fillStyle = '#e6e8ec';
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.lineTo(-24, -12); ctx.lineTo(-20, 2); ctx.lineTo(20, 2); ctx.lineTo(24, -12);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f0f1f4';
    roundRectPath(ctx, -6, -22, 12, 44, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#d8a52c';
    ctx.beginPath(); ctx.ellipse(0, 18, 5, 6, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#333a44';
    ctx.beginPath(); ctx.ellipse(0, -6, 3.4, 6, 0, 0, TAU); ctx.fill();
    drawProp(ctx, 0, 22, t, 9, '#d6d9df');
    ctx.fillStyle = '#c7cbd2';
    ctx.beginPath();
    ctx.moveTo(-10, -22); ctx.lineTo(10, -22); ctx.lineTo(7, -28); ctx.lineTo(-7, -28);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else {
    // classic white twin-prop interceptor (faces down)
    ctx.strokeStyle = '#8f95a0';
    ctx.lineWidth = 1.3;
    ctx.fillStyle = '#eef0f4';
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.bezierCurveTo(-14, -10, -30, -4, -33, 4);
    ctx.bezierCurveTo(-24, 10, -10, 8, 0, 8);
    ctx.bezierCurveTo(10, 8, 24, 10, 33, 4);
    ctx.bezierCurveTo(30, -4, 14, -10, 0, -6);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    const sg = ctx.createLinearGradient(-8, 0, 8, 0);
    sg.addColorStop(0, '#b7bcc5'); sg.addColorStop(0.45, '#fbfcfe'); sg.addColorStop(1, '#b7bcc5');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(0, -24); ctx.quadraticCurveTo(7, -18, 6, -2);
    ctx.lineTo(5, 22); ctx.quadraticCurveTo(0, 28, -5, 22);
    ctx.lineTo(-6, -2); ctx.quadraticCurveTo(-7, -18, 0, -24);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // red roundels
    ctx.fillStyle = '#cf2f3a';
    [-19, 19].forEach((sx) => {
      ctx.beginPath(); ctx.arc(sx, 2, 5, 0, TAU); ctx.fill();
    });

    // canopy
    ctx.fillStyle = '#3c4652';
    ctx.beginPath(); ctx.ellipse(0, -7, 4, 7, 0, 0, TAU); ctx.fill();

    // tail
    ctx.fillStyle = '#d4d8de';
    ctx.beginPath();
    ctx.moveTo(-13, -24); ctx.lineTo(13, -24); ctx.lineTo(9, -31); ctx.lineTo(-9, -31);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    drawProp(ctx, 0, 23, t, 10.5, '#e2e6ec');

    // nose cannon
    ctx.strokeStyle = '#5b626d';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-2, 24); ctx.lineTo(-2, 30);
    ctx.moveTo(2, 24); ctx.lineTo(2, 30);
    ctx.stroke();
  }

}

function drawEnemy(ctx, e, t) {
  ctx.save();
  ctx.translate(e.x, e.y);
  ctx.scale(2.1, 2.1);
  drawShadow(ctx, 0, 0, 22, 9, 0.2);
  ctx.rotate(clamp((e.vx || 0) * 0.0012, -0.22, 0.22));

  if (e.flash > 0.02) {
    // Hit flash: render the full enemy silhouette as white (whole-body flash).
    const sz = 180;
    const oc = drawEnemy._oc || (drawEnemy._oc = document.createElement('canvas'));
    if (oc.width !== sz) { oc.width = sz; oc.height = sz; }
    const o = oc.getContext('2d');
    o.setTransform(1, 0, 0, 1, 0, 0);
    o.clearRect(0, 0, sz, sz);
    o.save();
    o.translate(sz / 2, sz / 2);
    drawEnemyShape(o, e, t);
    o.globalCompositeOperation = 'source-atop';
    o.fillStyle = 'rgba(255,255,255,' + (0.92 * Math.min(1, e.flash * 1.5)).toFixed(3) + ')';
    o.fillRect(-sz / 2, -sz / 2, sz, sz);
    o.restore();
    ctx.drawImage(oc, -sz / 2, -sz / 2);
  } else {
    drawEnemyShape(ctx, e, t);
  }
  ctx.restore();
}

/* ============================================================
   BOSS BOMBER
   ============================================================ */
function drawBoss(ctx, boss, t) {
  const cfg = boss.cfg;
  ctx.save();
  ctx.translate(boss.x, boss.y);
  ctx.rotate(boss.tilt || 0);

  drawShadow(ctx, 0, 12, cfg.wingSpan * 0.82, 54, 0.24);

  const span = cfg.wingSpan;
  const wy = cfg.wingY;

  // --- main wings ---
  const wingGrad = ctx.createLinearGradient(0, wy - 60, 0, wy + 50);
  wingGrad.addColorStop(0, '#8b9360');
  wingGrad.addColorStop(0.45, '#737b4a');
  wingGrad.addColorStop(1, '#4c5330');
  ctx.fillStyle = wingGrad;
  ctx.strokeStyle = '#3a4026';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, wy - 48);
  ctx.lineTo(span, wy - 18);
  ctx.lineTo(span * 0.97, wy + 16);
  ctx.lineTo(span * 0.5, wy + 32);
  ctx.lineTo(span * 0.14, wy + 20);
  ctx.lineTo(-span * 0.14, wy + 20);
  ctx.lineTo(-span * 0.5, wy + 32);
  ctx.lineTo(-span * 0.97, wy + 16);
  ctx.lineTo(-span, wy - 18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // wing panel lines
  ctx.strokeStyle = 'rgba(30,36,18,.45)';
  ctx.lineWidth = 1.2;
  for (let i = -3; i <= 3; i++) {
    if (i === 0) continue;
    const x = i * span * 0.18;
    ctx.beginPath();
    ctx.moveTo(x, wy - 30);
    ctx.lineTo(x * 1.04, wy + 20);
    ctx.stroke();
  }
  // wing insignia
  [-span * 0.55, span * 0.55].forEach((ix) => {
    ctx.fillStyle = '#2f3a1d';
    ctx.beginPath(); ctx.arc(ix, wy + 2, 17, 0, TAU); ctx.fill();
    ctx.fillStyle = '#e9eadb';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? 12 : 5;
      const px = ix + Math.cos(a) * r, py = wy + 2 + Math.sin(a) * r;
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#b33a35';
    ctx.beginPath(); ctx.arc(ix, wy + 2, 3.4, 0, TAU); ctx.fill();
  });

  // --- tail section ---
  ctx.fillStyle = '#6b7345';
  ctx.strokeStyle = '#3a4026';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-62, -96); ctx.lineTo(62, -96); ctx.lineTo(40, -66); ctx.lineTo(-40, -66);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  [-42, 42].forEach((fx) => {
    ctx.fillStyle = '#5d653c';
    ctx.beginPath();
    ctx.moveTo(fx - 8, -66); ctx.lineTo(fx + 8, -66); ctx.lineTo(fx + 4, -112); ctx.lineTo(fx - 4, -112);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  });

  // --- fuselage ---
  const pal = cfg.palette || { body:'#8a935f', wing:'#5f6741', trim:'#aab27a' };
  const fg = ctx.createLinearGradient(-cfg.bodyW / 2, 0, cfg.bodyW / 2, 0);
  fg.addColorStop(0, pal.wing);
  fg.addColorStop(0.28, pal.body);
  fg.addColorStop(0.55, pal.trim);
  fg.addColorStop(0.78, pal.body);
  fg.addColorStop(1, pal.wing);
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.moveTo(0, -108);
  ctx.quadraticCurveTo(cfg.bodyW * 0.52, -100, cfg.bodyW * 0.5, -40);
  ctx.lineTo(cfg.bodyW * 0.46, 62);
  ctx.quadraticCurveTo(cfg.bodyW * 0.3, 102, 0, 112);
  ctx.quadraticCurveTo(-cfg.bodyW * 0.3, 102, -cfg.bodyW * 0.46, 62);
  ctx.lineTo(-cfg.bodyW * 0.5, -40);
  ctx.quadraticCurveTo(-cfg.bodyW * 0.52, -100, 0, -108);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // fuselage panel seams
  ctx.strokeStyle = 'rgba(32,38,18,.4)';
  ctx.lineWidth = 1;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * cfg.bodyW * 0.16, -70);
    ctx.lineTo(i * cfg.bodyW * 0.2, 60);
    ctx.stroke();
  }

  // glass nose
  const glass = ctx.createLinearGradient(0, 40, 0, 110);
  glass.addColorStop(0, '#7fa3a6');
  glass.addColorStop(0.5, '#355a60');
  glass.addColorStop(1, '#1d353a');
  ctx.fillStyle = glass;
  ctx.beginPath();
  ctx.ellipse(0, 70, cfg.bodyW * 0.33, 30, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = '#2c3a2a';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(190,230,230,.35)';
  ctx.beginPath();
  ctx.ellipse(-6, 64, cfg.bodyW * 0.16, 15, -0.3, 0, TAU);
  ctx.stroke();

  // fuselage cockpit blister
  ctx.fillStyle = '#2f4a50';
  ctx.beginPath();
  ctx.ellipse(0, -38, cfg.bodyW * 0.22, 16, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = 'rgba(200,230,230,.25)';
  ctx.stroke();

  // --- engines (parts) ---
  boss.parts.forEach((part) => {
    if (part.type !== 'engine') return;
    const ex = part.rx, ey = part.ry;
    if (part.destroyed) {
      // charred nacelle
      ctx.fillStyle = '#26241b';
      ctx.strokeStyle = '#121008';
      ctx.lineWidth = 2;
      roundRectPath(ctx, ex - 16, ey - 30, 32, 72, 9);
      ctx.fill(); ctx.stroke();
      // jagged break
      ctx.fillStyle = '#171610';
      ctx.beginPath();
      ctx.moveTo(ex - 16, ey + 34);
      ctx.lineTo(ex - 6, ey + 44);
      ctx.lineTo(ex + 2, ey + 34);
      ctx.lineTo(ex + 12, ey + 46);
      ctx.lineTo(ex + 16, ey + 30);
      ctx.closePath(); ctx.fill();
      // licking flame
      const fl = 0.7 + Math.sin(t * 19 + ex) * 0.3;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = 'rgba(255,120,20,.75)';
      ctx.beginPath();
      ctx.ellipse(ex, ey + 38 + Math.sin(t * 13 + ex) * 3, 9 * fl, 16 * fl, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,230,140,.85)';
      ctx.beginPath();
      ctx.ellipse(ex, ey + 36, 4 * fl, 9 * fl, 0, 0, TAU);
      ctx.fill();
      ctx.restore();
    } else {
      const eg = ctx.createLinearGradient(ex - 16, 0, ex + 16, 0);
      eg.addColorStop(0, '#565e35'); eg.addColorStop(0.5, '#8d9561'); eg.addColorStop(1, '#4c5330');
      ctx.fillStyle = eg;
      ctx.strokeStyle = '#343a22';
      ctx.lineWidth = 2;
      roundRectPath(ctx, ex - 16, ey - 30, 32, 72, 9);
      ctx.fill(); ctx.stroke();
      // cowling ring
      ctx.fillStyle = '#3f462a';
      roundRectPath(ctx, ex - 15, ey + 30, 30, 12, 5);
      ctx.fill();
      drawProp(ctx, ex, ey + 44, t, 21, '#d5dcc9');
      // exhaust
      ctx.fillStyle = 'rgba(20,20,12,.5)';
      ctx.fillRect(ex - 4, ey - 26, 8, 4);
    }
  });

  // --- turrets ---
  boss.parts.forEach((part) => {
    if (part.type !== 'turret') return;
    const ex = part.rx, ey = part.ry;
    if (part.destroyed) {
      ctx.fillStyle = '#25231a';
      ctx.beginPath(); ctx.arc(ex, ey, 14, 0, TAU); ctx.fill();
      ctx.strokeStyle = '#121008'; ctx.stroke();
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const fl = 0.6 + Math.sin(t * 17 + ex) * 0.4;
      ctx.fillStyle = 'rgba(255,130,30,.7)';
      ctx.beginPath(); ctx.ellipse(ex, ey, 8 * fl, 8 * fl, 0, 0, TAU); ctx.fill();
      ctx.restore();
    } else {
      ctx.fillStyle = '#6f7746';
      ctx.strokeStyle = '#343a22';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(ex, ey, 15, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#454c2c';
      ctx.beginPath(); ctx.arc(ex, ey, 8, 0, TAU); ctx.fill();
      // twin barrels
      ctx.strokeStyle = '#2a2f1a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(ex - 4, ey + 4); ctx.lineTo(ex - 6, ey + 18);
      ctx.moveTo(ex + 4, ey + 4); ctx.lineTo(ex + 6, ey + 18);
      ctx.stroke();
    }
  });

  // --- central target core ---
  const core = boss.corePart;
  const cx = core.rx, cy = core.ry;
  const pulse = 0.85 + Math.sin(t * 4) * 0.15;
  ctx.save();
  ctx.translate(cx, cy);
  // mount
  ctx.fillStyle = '#3c4327';
  ctx.beginPath(); ctx.arc(0, 0, cfg.coreR + 9, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#242a16';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = `rgba(0,212,255,${0.18 * pulse})`;
  ctx.beginPath(); ctx.arc(0, 0, cfg.coreR + 20 * pulse, 0, TAU); ctx.fill();
  ctx.globalCompositeOperation = 'source-over';

  // red rings
  ctx.strokeStyle = '#c3352f';
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(0, 0, cfg.coreR * 0.92, 0, TAU); ctx.stroke();
  ctx.strokeStyle = '#f2efe2';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, 0, cfg.coreR * 0.68, 0, TAU); ctx.stroke();
  ctx.fillStyle = '#b52e2b';
  ctx.beginPath(); ctx.arc(0, 0, cfg.coreR * 0.46, 0, TAU); ctx.fill();
  // cyan eye
  ctx.fillStyle = '#0fd7f4';
  ctx.beginPath(); ctx.arc(0, 0, cfg.coreR * 0.28, 0, TAU); ctx.fill();
  ctx.fillStyle = '#eaffff';
  ctx.beginPath(); ctx.arc(-2, -2, cfg.coreR * 0.12, 0, TAU); ctx.fill();

  // rotating targeting arcs
  ctx.strokeStyle = 'rgba(255,220,120,.75)';
  ctx.lineWidth = 2;
  const a0 = t * 1.6;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(0, 0, cfg.coreR + 4, a0 + i * (TAU / 4), a0 + i * (TAU / 4) + 0.5);
    ctx.stroke();
  }
  ctx.restore();

  // damage flash ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚Â subtle edge glow only (no full-body wash)
  if (boss.flash > 0) {
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = Math.min(0.22, boss.flash * 0.5);
    ctx.strokeStyle = '#fff3d6';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -108);
    ctx.lineTo(cfg.bodyW * 0.5, 40);
    ctx.lineTo(0, 112);
    ctx.lineTo(-cfg.bodyW * 0.5, 40);
    ctx.closePath();
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  ctx.restore();
}

/* ============================================================
   PROJECTILES / PICKUPS / PARTICLES
   ============================================================ */
function drawPlayerBullet(ctx, b) {
  ctx.save();
  ctx.translate(b.x, b.y);
  ctx.globalCompositeOperation = 'lighter';
  // trail
  const g = ctx.createLinearGradient(0, 6, 0, 26);
  g.addColorStop(0, 'rgba(255,158,44,.55)');
  g.addColorStop(1, 'rgba(255,120,20,0)');
  ctx.fillStyle = g;
  ctx.fillRect(-2.2, 4, 4.4, 22);
  // shell
  ctx.fillStyle = '#ff9e2c';
  roundRectPath(ctx, -3.2, -10, 6.4, 15, 3);
  ctx.fill();
  ctx.fillStyle = '#fff3d6';
  roundRectPath(ctx, -1.4, -8, 2.8, 10, 1.4);
  ctx.fill();
  ctx.restore();
}

function drawEnemyBullet(ctx, b, colorblind) {
  // Enemy gunfire: shell/tracer shots (like the player's), not orbs.
  ctx.save();
  ctx.translate(b.x, b.y);
  const ang = Math.atan2(b.vy || 1, b.vx || 0) + Math.PI / 2;
  ctx.rotate(ang);
  const col = colorblind ? '#ff5fa2' : '#ff3b4f';
  const tip = '#ffd7de';
  ctx.globalCompositeOperation = 'lighter';
  // tracer trail
  const g = ctx.createLinearGradient(0, -4, 0, 18);
  g.addColorStop(0, colorblind ? 'rgba(255,120,190,.7)' : 'rgba(255,80,100,.7)');
  g.addColorStop(1, 'rgba(255,60,80,0)');
  ctx.fillStyle = g;
  ctx.fillRect(-2.0, -2, 4.0, 20);
  // shell body
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = col;
  roundRectPath(ctx, -2.8, -10, 5.6, 14, 2.6);
  ctx.fill();
  // hot core
  ctx.fillStyle = tip;
  roundRectPath(ctx, -1.1, -8, 2.2, 8, 1.1);
  ctx.fill();
  // nose
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(0, -13); ctx.lineTo(2.4, -8); ctx.lineTo(-2.4, -8);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

const POWERUP_COLORS = {
  P: { main: '#ffb020', glow: 'rgba(255,176,32,.5)', label: 'P' },
  H: { main: '#4ade80', glow: 'rgba(74,222,128,.5)', label: 'H' },
  B: { main: '#5aa9ff', glow: 'rgba(90,169,255,.5)', label: 'B' },
  W: { main: '#c46bff', glow: 'rgba(196,107,255,.5)', label: 'W' },
  C: { main: '#ffd166', glow: 'rgba(255,209,102,.5)', label: 'C' }
};

function drawPowerup(ctx, p, t) {
  const cfg = POWERUP_COLORS[p.type] || POWERUP_COLORS.P;
  const bob = Math.sin(t * 3 + p.seed) * 2;
  ctx.save();
  ctx.translate(p.x, p.y + bob);
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = cfg.glow;
  ctx.beginPath();
  ctx.arc(0, 0, 20 + Math.sin(t * 5 + p.seed) * 3, 0, TAU);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#1a2211';
  ctx.strokeStyle = cfg.main;
  ctx.lineWidth = 2;
  roundRectPath(ctx, -12, -12, 24, 24, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = cfg.main;
  ctx.font = '800 15px "Rajdhani","Trebuchet MS",sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(cfg.label, 0, 1);
  ctx.restore();
}

function drawParticle(ctx, p) {
  const lifeT = clamp(p.life / p.maxLife, 0, 1);
  ctx.save();
  ctx.translate(p.x, p.y);
  if (p.kind === 'fire') {
    ctx.globalCompositeOperation = 'lighter';
    const r = p.size * (0.5 + (1 - lifeT) * 0.9);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    g.addColorStop(0, 'rgba(255,246,200,' + (0.9 * lifeT) + ')');
    g.addColorStop(0.4, 'rgba(255,180,40,' + (0.75 * lifeT) + ')');
    g.addColorStop(1, 'rgba(210,50,10,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.fill();
  } else if (p.kind === 'smoke') {
    const r = p.size * (1.2 - lifeT * 0.5);
    ctx.globalAlpha = lifeT * 0.42;
    ctx.fillStyle = p.color || '#2b2b28';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = lifeT * 0.2;
    ctx.fillStyle = '#6b6a63';
    ctx.beginPath();
    ctx.arc(-r * 0.3, -r * 0.3, r * 0.6, 0, TAU);
    ctx.fill();
  } else if (p.kind === 'spark') {
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = lifeT;
    ctx.strokeStyle = p.color || '#ffd166';
    ctx.lineWidth = p.size;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-p.vx * 0.02, -p.vy * 0.02);
    ctx.stroke();
  } else if (p.kind === 'debris') {
    ctx.globalAlpha = lifeT;
    ctx.fillStyle = p.color || '#4a4a42';
    ctx.rotate(p.rot || 0);
    ctx.fillRect(-p.size, -p.size * 0.6, p.size * 2, p.size * 1.2);
  } else if (p.kind === 'ring') {
    ctx.globalCompositeOperation = 'lighter';
    const r = p.size * (1 + (1 - lifeT) * 5);
    ctx.globalAlpha = lifeT * 0.8;
    ctx.strokeStyle = p.color || '#ffcf7a';
    ctx.lineWidth = 2.5 * lifeT + 0.5;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.stroke();
  } else if (p.kind === 'text') {
    ctx.globalAlpha = clamp(lifeT * 1.6, 0, 1);
    ctx.fillStyle = p.color || '#ffd166';
    ctx.font = '800 ' + (p.size || 13) + 'px "Rajdhani","Trebuchet MS",sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(p.text, 0, 0);
  } else if (p.kind === 'flash') {
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = lifeT * 0.6;
    ctx.fillStyle = '#fff6d8';
    ctx.beginPath();
    ctx.arc(0, 0, p.size * (1.6 - lifeT), 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

/* ============================================================
   PARALLAX TERRAIN
   ============================================================ */
const THEME_PALETTES = {
  woodland: {
    base: '#454b2e', base2: '#373d24',
    patches: ['#4f5536', '#3c4229', '#575c3e', '#343a22', '#4a5032'],
    road: '#6c5b45', roadEdge: '#7e6c52', roadLine: '#5a4a37',
    tree: '#25301b', tree2: '#303d23', treeLight: '#3d4d2c',
    detail: '#8a876c', rock: '#6f6d57', cloud: 0.18
  },
  pacific: {
    base: '#2f6d78', base2: '#255a66',
    patches: ['#357782', '#2a626e', '#3d818b'],
    road: null, roadEdge: null, roadLine: null,
    tree: '#2f5b34', tree2: '#3c6b3b', treeLight: '#4d7f45',
    detail: '#c8b98c', rock: '#8f8465', cloud: 0.3,
    sand: '#cdbd90', jungle: '#3f6b3c', water: '#2f6d78'
  },
  desert: {
    base: '#b3945f', base2: '#a5854f',
    patches: ['#bd9f68', '#aa8a54', '#c4a873', '#a0804c'],
    road: '#8a7350', roadEdge: '#9c8460', roadLine: '#7a6445',
    tree: '#6f7a45', tree2: '#7f8a50', treeLight: '#8f9a5c',
    detail: '#8f7a55', rock: '#8a7a58', cloud: 0.14,
    sand: '#c2a56c'
  },
  naval: {
    base: '#2b4a60', base2: '#213b4e',
    patches: ['#315469', '#264458', '#365c70'],
    road: null, roadEdge: null, roadLine: null,
    tree: '#3b4f42', tree2: '#465c4b', treeLight: '#566e58',
    detail: '#9aa6ac', rock: '#556571', cloud: 0.26,
    water: '#2b4a60'
  },
  alpine: {
    base: '#8d959b', base2: '#7c858c',
    patches: ['#9aa2a7', '#848d94', '#a6adb2', '#778087'],
    road: '#6e7378', roadEdge: '#82878c', roadLine: '#5f6469',
    tree: '#2f4436', tree2: '#3a5241', treeLight: '#48634d',
    detail: '#c7ced2', rock: '#6b7379', cloud: 0.2,
    snow: '#b9c1c6'
  },
  space: {
    base: '#0b1020', base2: '#050812',
    patches: ['#121a33', '#0e1630', '#182042', '#0a1226'],
    road: null, roadEdge: null, roadLine: null,
    tree: '#5aa2ff', tree2: '#8fd0ff', treeLight: '#c8ecff',
    detail: '#9fb3ff', rock: '#39486b', cloud: 0.06
  },
  night: {
    base: '#1e2a2f', base2: '#141d22',
    patches: ['#243338', '#1a262b', '#2a3a40'],
    road: '#4a4a46', roadEdge: '#5a5a55', roadLine: '#3f3f3b',
    tree: '#16221a', tree2: '#203129', treeLight: '#2f463a',
    detail: '#7f8b86', rock: '#5a6463', cloud: 0.12
  },
  sunset: {
    base: '#6a4a3a', base2: '#4a332a',
    patches: ['#7a5744', '#5a3e33', '#8a6550'],
    road: '#7a5e4b', roadEdge: '#8d6f59', roadLine: '#5f493a',
    tree: '#3a2f26', tree2: '#4a3a2f', treeLight: '#5e4a3a',
    detail: '#d0a07a', rock: '#7a6454', cloud: 0.2
  },
  volcanic: {
    base: '#3a2f2c', base2: '#241c1a',
    patches: ['#4a3a36', '#2f2624', '#5a4540'],
    road: '#5a4a44', roadEdge: '#6b5851', roadLine: '#3d3330',
    tree: '#2a2524', tree2: '#3a3331', treeLight: '#4a403d',
    detail: '#d46a3a', rock: '#5a4f4c', cloud: 0.16
  }
};

class SkyBackground {
  constructor() {
    this.themeId = null;
    this.tile = null;
    this.offset = 0;
    this.cloudOffset = 0;
    this.clouds = [];
    this.cache = {};
    this.cacheOrder = [];
    this.makeClouds();
  }

  makeClouds() {
    const rng = mulberry32(4242);
    this.clouds = [];
    for (let i = 0; i < 9; i++) {
      this.clouds.push({
        x: rng() * 640 - 50,
        y: rng() * 1200,
        s: 0.7 + rng() * 1.2,
        a: 0.05 + rng() * 0.08,
        sp: 0.7 + rng() * 0.9
      });
    }
  }

  setTheme(themeId) {
    if (this.themeId === themeId) return;
    this.themeId = themeId;
    if (this.cache[themeId]) {
      this.tile = this.cache[themeId];
      return;
    }
    this.tile = this.generate(themeId);
    this.cache[themeId] = this.tile;
    this.cacheOrder.push(themeId);
    if (this.cacheOrder.length > 2) {
      const old = this.cacheOrder.shift();
      delete this.cache[old];
    }
  }

  update(dt, speed) {
    this.offset = (this.offset + speed * dt) % WORLD.h;
    this.cloudOffset = (this.cloudOffset + speed * 1.5 * dt) % 1300;
  }

  generate(themeId) {
    const W = WORLD.w, H = WORLD.h;
    const pal = THEME_PALETTES[themeId] || THEME_PALETTES.woodland;
    const c = document.createElement('canvas');
    c.width = W * 2; c.height = H * 2;
    const g = c.getContext('2d');
    g.scale(2, 2);
    const rng = mulberry32(themeId.length * 7919 + 1337);

    // base gradient
    const bg = g.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, pal.base);
    bg.addColorStop(1, pal.base2);
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    // large tonal patches
    for (let i = 0; i < 26; i++) {
      g.globalAlpha = 0.22 + rng() * 0.2;
      g.fillStyle = pal.patches[(rng() * pal.patches.length) | 0];
      const px = rng() * W, py = rng() * H;
      const rx = 40 + rng() * 130, ry = 30 + rng() * 90;
      g.beginPath();
      g.ellipse(px, py, rx, ry, rng() * TAU, 0, TAU);
      g.fill();
      if (py < 120) { g.beginPath(); g.ellipse(px, py + H, rx, ry, 0, 0, TAU); g.fill(); }
      if (py > H - 120) { g.beginPath(); g.ellipse(px, py - H, rx, ry, 0, 0, TAU); g.fill(); }
    }
    g.globalAlpha = 1;

    if (themeId === 'woodland') this.paintWoodland(g, pal, rng);
    else if (themeId === 'pacific') this.paintPacific(g, pal, rng);
    else if (themeId === 'desert') this.paintDesert(g, pal, rng);
    else if (themeId === 'naval') this.paintNaval(g, pal, rng);
    else if (themeId === 'space') this.paintSpace(g, pal, rng);
    else if (themeId === 'night') this.paintNight(g, pal, rng);
    else if (themeId === 'sunset') this.paintSunset(g, pal, rng);
    else if (themeId === 'volcanic') this.paintVolcanic(g, pal, rng);
    else this.paintAlpine(g, pal, rng);

    // dark edge vignette inside tile
    const vg = g.createLinearGradient(0, 0, W, 0);
    vg.addColorStop(0, 'rgba(0,0,0,.25)');
    vg.addColorStop(0.2, 'rgba(0,0,0,0)');
    vg.addColorStop(0.8, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(0,0,0,.25)');
    g.fillStyle = vg;
    g.fillRect(0, 0, W, H);

    return c;
  }

  roadX(y, phase) {
    const H = WORLD.h;
    return 270 + Math.sin((TAU * y) / H + phase) * 74 +
      Math.sin((TAU * 2 * y) / H + phase * 1.7) * 24;
  }


  paintSpace(g, pal, rng) {
    // starfield
    for (let i = 0; i < 260; i++) {
      const x = rng() * WORLD.w, y = rng() * WORLD.h;
      const r = rng() * 1.8 + 0.2;
      g.globalAlpha = 0.25 + rng() * 0.75;
      g.fillStyle = (rng() > 0.9) ? '#9fd7ff' : (rng() > 0.8 ? '#ffe6a6' : '#ffffff');
      g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    }
    g.globalAlpha = 1;
    // nebula clouds
    for (let i = 0; i < 8; i++) {
      const x = rng() * WORLD.w, y = rng() * WORLD.h;
      const rg = g.createRadialGradient(x, y, 10, x, y, 120 + rng()*120);
      const hue = rng() > 0.5 ? '120,80,255' : '60,180,255';
      rg.addColorStop(0, 'rgba(' + hue + ',' + (0.16 + rng()*0.12).toFixed(3) + ')');
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = rg;
      g.beginPath(); g.arc(x, y, 220, 0, TAU); g.fill();
    }
    // distant planet
    const px = 380 + rng()*60, py = 180 + rng()*80;
    const pg = g.createRadialGradient(px-20,py-20,10,px,py,90);
    pg.addColorStop(0,'#8fb7ff'); pg.addColorStop(1,'#2b3f7a');
    g.fillStyle = pg; g.beginPath(); g.arc(px,py,80,0,TAU); g.fill();
    g.strokeStyle = 'rgba(180,210,255,.25)'; g.lineWidth = 6;
    g.beginPath(); g.ellipse(px,py,120,28,-0.4,0,TAU); g.stroke();
  }

  paintNight(g, pal, rng) {
    // dark ground with lit road
    this.paintRoad(g, pal, rng, 1.2);
    // city lights / camps
    for (let i = 0; i < 90; i++) {
      const x = rng()*WORLD.w, y = rng()*WORLD.h;
      g.globalAlpha = 0.2 + rng()*0.5;
      g.fillStyle = rng() > 0.5 ? '#ffd88a' : '#9fd7ff';
      g.fillRect(x, y, 2, 2);
    }
    g.globalAlpha = 1;
    // moon glow
    const mx = 420, my = 160;
    const mg = g.createRadialGradient(mx,my,10,mx,my,90);
    mg.addColorStop(0,'rgba(220,235,255,.35)'); mg.addColorStop(1,'rgba(220,235,255,0)');
    g.fillStyle = mg; g.beginPath(); g.arc(mx,my,90,0,TAU); g.fill();
  }

  paintSunset(g, pal, rng) {
    // warm haze bands
    for (let i=0;i<8;i++){
      g.globalAlpha = 0.06;
      g.fillStyle = i%2? '#ffb36b' : '#ff7a6b';
      g.fillRect(0, i*120, WORLD.w, 70);
    }
    g.globalAlpha = 1;
    this.paintRoad(g, pal, rng, 2.1);
    for (let i=0;i<40;i++) {
      const x=rng()*WORLD.w, y=rng()*WORLD.h;
      g.fillStyle='rgba(60,35,25,.35)'; g.beginPath(); g.ellipse(x,y,30+rng()*50,10+rng()*20,0,0,TAU); g.fill();
    }
  }

  paintVolcanic(g, pal, rng) {
    // lava cracks
    for (let i=0;i<60;i++){
      const x=rng()*WORLD.w, y=rng()*WORLD.h;
      g.strokeStyle = 'rgba(255,120,60,'+(0.25+rng()*0.4)+')';
      g.lineWidth = 2 + rng()*3;
      g.beginPath(); g.moveTo(x,y);
      for(let k=0;k<4;k++){ x2=x+(rng()-0.5)*120; y2=y+(rng()-0.5)*120; g.lineTo(x2,y2); }
      g.stroke();
      g.fillStyle='rgba(255,160,80,'+(0.08+rng()*0.12)+')';
      g.beginPath(); g.arc(x,y,20+rng()*30,0,TAU); g.fill();
    }
    // ash rocks
    for (let i=0;i<80;i++){
      const x=rng()*WORLD.w, y=rng()*WORLD.h;
      g.fillStyle='rgba(20,16,16,'+(0.2+rng()*0.3)+')';
      g.beginPath(); g.ellipse(x,y,8+rng()*18,5+rng()*10,rng()*TAU,0,TAU); g.fill();
    }
  }
  paintRoad(g, pal, rng, phase) {
    const H = WORLD.h;
    // wide dirt shoulder
    g.strokeStyle = pal.roadEdge;
    g.lineWidth = 118;
    g.lineCap = 'round';
    g.beginPath();
    for (let y = -30; y <= H + 30; y += 12) {
      const x = this.roadX(y, phase);
      y === -30 ? g.moveTo(x, y) : g.lineTo(x, y);
    }
    g.stroke();
    // road surface
    g.strokeStyle = pal.road;
    g.lineWidth = 96;
    g.beginPath();
    for (let y = -30; y <= H + 30; y += 12) {
      const x = this.roadX(y, phase);
      y === -30 ? g.moveTo(x, y) : g.lineTo(x, y);
    }
    g.stroke();
    // ruts
    g.strokeStyle = pal.roadLine;
    g.lineWidth = 3;
    g.setLineDash([16, 22]);
    [-26, 26].forEach((off) => {
      g.beginPath();
      for (let y = -30; y <= H + 30; y += 12) {
        const x = this.roadX(y, phase) + off;
        y === -30 ? g.moveTo(x, y) : g.lineTo(x, y);
      }
      g.stroke();
    });
    g.setLineDash([]);
    // gravel speckles
    for (let i = 0; i < 110; i++) {
      const y = rng() * H;
      const x = this.roadX(y, phase) + (rng() - 0.5) * 90;
      g.globalAlpha = 0.16 + rng() * 0.18;
      g.fillStyle = rng() > 0.5 ? '#d9c7a2' : '#3c3225';
      g.fillRect(x, y, 1 + rng() * 2.5, 1 + rng() * 2);
    }
    g.globalAlpha = 1;
  }

  paintTree(g, x, y, s, pal, rng) {
    const H = WORLD.h;
    const draw = (yy) => {
      g.globalAlpha = 0.9;
      g.fillStyle = '#1c2415';
      g.beginPath();
      g.ellipse(x + 2, yy + 4, s * 0.9, s * 0.55, 0, 0, TAU);
      g.fill();
      const tones = [pal.tree, pal.tree2, pal.treeLight];
      for (let i = 0; i < 4; i++) {
        g.fillStyle = tones[i % tones.length];
        g.beginPath();
        g.arc(x + (rng() - 0.5) * s * 0.9, yy + (rng() - 0.5) * s * 0.7,
          s * (0.38 + rng() * 0.25), 0, TAU);
        g.fill();
      }
      g.globalAlpha = 1;
    };
    draw(y);
    if (y < 90) draw(y + H);
    if (y > H - 90) draw(y - H);
  }

  paintWoodland(g, pal, rng) {
    const W = WORLD.w, H = WORLD.h;
    // field blocks
    for (let i = 0; i < 7; i++) {
      const x = rng() * W, y = rng() * H, w = 70 + rng() * 130, h = 80 + rng() * 150;
      g.save();
      g.globalAlpha = 0.3;
      g.fillStyle = pal.patches[(rng() * pal.patches.length) | 0];
      g.fillRect(x, y, w, h);
      g.globalAlpha = 0.22;
      g.strokeStyle = '#2c3220';
      g.lineWidth = 2;
      for (let fx = 8; fx < w; fx += 13) {
        g.beginPath(); g.moveTo(x + fx, y + 3); g.lineTo(x + fx, y + h - 3); g.stroke();
      }
      g.restore();
    }
    this.paintRoad(g, pal, rng, 1.2);

    // trees (skip road)
    for (let i = 0; i < 140; i++) {
      const y = rng() * H;
      const x = rng() * W;
      const rx = this.roadX(y, 1.2);
      if (Math.abs(x - rx) < 76) continue;
      this.paintTree(g, x, y, 7 + rng() * 9, pal, rng);
    }
    // bunkers
    for (let i = 0; i < 4; i++) {
      const y = rng() * H;
      const rx = this.roadX(y, 1.2);
      const side = rng() > 0.5 ? 1 : -1;
      const x = rx + side * (90 + rng() * 60);
      const draw = (yy) => {
        g.fillStyle = '#4b4b3c';
        g.fillRect(x - 15, yy - 10, 30, 22);
        g.fillStyle = '#63634f';
        g.fillRect(x - 17, yy - 13, 34, 7);
        g.fillStyle = '#2c2c22';
        g.fillRect(x - 4, yy + 2, 8, 8);
        g.strokeStyle = '#2e2e24'; g.lineWidth = 1.5;
        g.strokeRect(x - 15, yy - 10, 30, 22);
      };
      draw(y);
      if (y < 60) draw(y + H);
      if (y > H - 60) draw(y - H);
    }
    // craters
    for (let i = 0; i < 12; i++) {
      const x = rng() * W, y = rng() * H, r = 7 + rng() * 14;
      g.globalAlpha = 0.4;
      g.fillStyle = '#2c2a1f';
      g.beginPath(); g.ellipse(x, y, r, r * 0.8, 0, 0, TAU); g.fill();
      g.globalAlpha = 0.25;
      g.strokeStyle = '#7c765c';
      g.lineWidth = 2;
      g.beginPath(); g.ellipse(x, y, r + 2, r * 0.8 + 2, 0, 0, TAU); g.stroke();
      g.globalAlpha = 1;
    }
  }

  paintPacific(g, pal, rng) {
    const W = WORLD.w, H = WORLD.h;
    // waves
    for (let i = 0; i < 90; i++) {
      const x = rng() * W, y = rng() * H;
      g.globalAlpha = 0.1 + rng() * 0.12;
      g.strokeStyle = '#bfe8ea';
      g.lineWidth = 1 + rng() * 1.4;
      g.beginPath();
      g.arc(x, y, 8 + rng() * 18, 0.2, Math.PI - 0.2);
      g.stroke();
    }
    g.globalAlpha = 1;

    // islands
    for (let i = 0; i < 7; i++) {
      const x = 50 + rng() * (W - 100);
      const y = rng() * H;
      const s = 34 + rng() * 52;
      const draw = (yy) => {
        // reef
        g.globalAlpha = 0.35;
        g.fillStyle = '#6fc3c0';
        g.beginPath(); g.ellipse(x, yy, s * 1.5, s * 1.05, 0.3, 0, TAU); g.fill();
        g.globalAlpha = 1;
        // sand
        g.fillStyle = pal.sand;
        g.beginPath(); g.ellipse(x, yy, s, s * 0.72, 0.3, 0, TAU); g.fill();
        // jungle
        g.fillStyle = pal.jungle;
        g.beginPath(); g.ellipse(x - s * 0.1, yy - s * 0.1, s * 0.66, s * 0.48, 0.3, 0, TAU); g.fill();
        // palms
        for (let k = 0; k < 5; k++) {
          const px = x + (rng() - 0.5) * s * 1.1;
          const py = yy + (rng() - 0.5) * s * 0.7;
          g.strokeStyle = '#4a3d25';
          g.lineWidth = 1.6;
          g.beginPath(); g.moveTo(px, py); g.lineTo(px + 1, py - 7); g.stroke();
          g.strokeStyle = pal.treeLight;
          g.lineWidth = 1.2;
          for (let a = 0; a < 4; a++) {
            const ang = (a / 4) * TAU + rng();
            g.beginPath();
            g.moveTo(px + 1, py - 7);
            g.lineTo(px + 1 + Math.cos(ang) * 5, py - 7 + Math.sin(ang) * 4);
            g.stroke();
          }
        }
      };
      draw(y);
      if (y < 130) draw(y + H);
      if (y > H - 130) draw(y - H);
    }
  }

  paintDesert(g, pal, rng) {
    const W = WORLD.w, H = WORLD.h;
    // dunes
    for (let i = 0; i < 16; i++) {
      const y = rng() * H;
      const x = rng() * W;
      g.globalAlpha = 0.2 + rng() * 0.15;
      g.strokeStyle = rng() > 0.5 ? '#d8bd86' : '#8c7447';
      g.lineWidth = 4 + rng() * 9;
      g.beginPath();
      g.arc(x, y, 60 + rng() * 90, Math.PI * 0.9, Math.PI * 1.9);
      g.stroke();
    }
    g.globalAlpha = 1;
    this.paintRoad(g, pal, rng, 4.1);

    // rocks
    for (let i = 0; i < 30; i++) {
      const x = rng() * W, y = rng() * H, s = 4 + rng() * 12;
      g.fillStyle = pal.rock;
      g.globalAlpha = 0.8;
      g.beginPath();
      g.moveTo(x - s, y + s * 0.5);
      g.lineTo(x - s * 0.4, y - s * 0.7);
      g.lineTo(x + s * 0.6, y - s * 0.5);
      g.lineTo(x + s, y + s * 0.5);
      g.closePath();
      g.fill();
      g.globalAlpha = 1;
    }
    // shrubs
    for (let i = 0; i < 26; i++) {
      const x = rng() * W, y = rng() * H;
      const rx = this.roadX(y, 4.1);
      if (Math.abs(x - rx) < 70) continue;
      g.fillStyle = '#7c7f47';
      g.globalAlpha = 0.65;
      g.beginPath(); g.arc(x, y, 3 + rng() * 4, 0, TAU); g.fill();
      g.globalAlpha = 1;
    }
    // craters
    for (let i = 0; i < 8; i++) {
      const x = rng() * W, y = rng() * H, r = 6 + rng() * 11;
      g.globalAlpha = 0.3;
      g.fillStyle = '#6f5c3a';
      g.beginPath(); g.ellipse(x, y, r, r * 0.7, 0, 0, TAU); g.fill();
      g.globalAlpha = 1;
    }
  }

  paintNaval(g, pal, rng) {
    const W = WORLD.w, H = WORLD.h;
    // swells
    for (let i = 0; i < 110; i++) {
      const x = rng() * W, y = rng() * H;
      g.globalAlpha = 0.09 + rng() * 0.1;
      g.strokeStyle = '#a9d0dd';
      g.lineWidth = 1 + rng() * 1.6;
      g.beginPath();
      g.arc(x, y, 10 + rng() * 22, 0.15, Math.PI - 0.15);
      g.stroke();
    }
    g.globalAlpha = 1;

    // ships
    for (let i = 0; i < 3; i++) {
      const x = 60 + rng() * (W - 120);
      const y = rng() * H;
      const len = 110 + rng() * 70;
      const draw = (yy) => {
        // wake
        g.globalAlpha = 0.28;
        g.fillStyle = '#d6e8ec';
        g.beginPath();
        g.moveTo(x - 16, yy - len * 0.4);
        g.lineTo(x - 30, yy + len * 0.7);
        g.lineTo(x - 8, yy + len * 0.7);
        g.closePath();
        g.fill();
        g.beginPath();
        g.moveTo(x + 16, yy - len * 0.4);
        g.lineTo(x + 8, yy + len * 0.7);
        g.lineTo(x + 30, yy + len * 0.7);
        g.closePath();
        g.fill();
        g.globalAlpha = 1;
        // hull
        g.fillStyle = '#5d6b73';
        roundRectPath(g, x - 17, yy - len / 2, 34, len, 12);
        g.fill();
        g.strokeStyle = '#38444b';
        g.lineWidth = 1.5;
        g.stroke();
        g.fillStyle = '#7d8a91';
        roundRectPath(g, x - 11, yy - len / 2 + 12, 22, len - 30, 7);
        g.fill();
        // deck structures
        g.fillStyle = '#4c5a62';
        g.fillRect(x - 7, yy - 14, 14, 30);
        g.fillStyle = '#3b474e';
        g.fillRect(x - 5, yy - len / 2 + 16, 10, 8);
        // turrets
        g.fillStyle = '#39454c';
        g.beginPath(); g.arc(x, yy - len / 2 + 9, 5, 0, TAU); g.fill();
        g.beginPath(); g.arc(x, yy + len / 2 - 14, 5, 0, TAU); g.fill();
      };
      draw(y);
      if (y < 160) draw(y + H);
      if (y > H - 160) draw(y - H);
    }
  }

  paintAlpine(g, pal, rng) {
    const W = WORLD.w, H = WORLD.h;
    // rock ridges
    for (let i = 0; i < 10; i++) {
      const x = rng() * W, y = rng() * H, s = 40 + rng() * 100;
      g.globalAlpha = 0.4;
      g.fillStyle = pal.rock;
      g.beginPath();
      g.moveTo(x - s, y + s * 0.6);
      g.lineTo(x - s * 0.4, y - s * 0.8);
      g.lineTo(x + s * 0.2, y - s * 0.4);
      g.lineTo(x + s, y + s * 0.6);
      g.closePath();
      g.fill();
      g.globalAlpha = 0.5;
      g.fillStyle = pal.snow;
      g.beginPath();
      g.moveTo(x - s * 0.4, y - s * 0.8);
      g.lineTo(x + s * 0.2, y - s * 0.4);
      g.lineTo(x - s * 0.1, y - s * 0.2);
      g.closePath();
      g.fill();
      g.globalAlpha = 1;
    }
    this.paintRoad(g, pal, rng, 2.6);
    // pines
    for (let i = 0; i < 70; i++) {
      const y = rng() * H, x = rng() * W;
      const rx = this.roadX(y, 2.6);
      if (Math.abs(x - rx) < 72) continue;
      this.paintTree(g, x, y, 6 + rng() * 8, pal, rng);
    }
    // frozen ponds
    for (let i = 0; i < 3; i++) {
      const x = rng() * W, y = rng() * H, r = 24 + rng() * 36;
      g.globalAlpha = 0.45;
      g.fillStyle = '#b9d3d8';
      g.beginPath(); g.ellipse(x, y, r, r * 0.6, 0.4, 0, TAU); g.fill();
      g.globalAlpha = 0.4;
      g.strokeStyle = '#e7f2f4';
      g.lineWidth = 1.5;
      g.stroke();
      g.globalAlpha = 1;
    }
  }

  drawClouds(ctx) {
    const pal = THEME_PALETTES[this.themeId] || THEME_PALETTES.woodland;
    const alpha = pal.cloud == null ? 0.3 : pal.cloud;
    ctx.save();
    this.clouds.forEach((c) => {
      const y = ((c.y + this.cloudOffset * c.sp) % 1300) - 120;
      const x = c.x + Math.sin((this.offset + c.y) * 0.002) * 18;
      ctx.globalAlpha = c.a * (alpha / 0.3);
      ctx.fillStyle = '#e9eee2';
      const s = c.s;
      ctx.beginPath();
      ctx.ellipse(x, y, 46 * s, 16 * s, 0, 0, TAU);
      ctx.ellipse(x - 26 * s, y + 3 * s, 28 * s, 11 * s, 0, 0, TAU);
      ctx.ellipse(x + 30 * s, y + 2 * s, 24 * s, 10 * s, 0, 0, TAU);
      ctx.fill();
      ctx.globalAlpha = c.a * 0.5 * (alpha / 0.3);
      ctx.fillStyle = '#b9c3b1';
      ctx.beginPath();
      ctx.ellipse(x + 4 * s, y + 7 * s, 40 * s, 7 * s, 0, 0, TAU);
      ctx.fill();
    });
    ctx.restore();
  }

  draw(ctx) {
    if (!this.tile) return;
    const H = WORLD.h;
    const o = this.offset;
    ctx.drawImage(this.tile, 0, o - H, WORLD.w, H);
    ctx.drawImage(this.tile, 0, o, WORLD.w, H);
    this.drawClouds(ctx);
  }
}



