// The three gallery paintings. Each painter draws the same scene twice:
// variant 0 is the original, variant 1 is the forger's copy, and the
// differences list names every spot where the copy was touched.

import {
  sky, circle, ellipse, rect, roundRect, poly, line, curve,
  cloud, bird, star, pineTree, lantern, flower, grassTuft, windowGlow, seeded,
} from './paint.js';

/* ------------------------------------------------------------------ */
/* Painting one: a harbour at dusk, lanterns coming on                 */
/* ------------------------------------------------------------------ */

function paintHarbour(ctx, v, t) {
  sky(ctx, [[0, '#3b2d5e'], [0.42, '#9c4a6e'], [0.68, '#e8845c'], [0.78, '#f7b267']]);

  // sun, low over the water
  const sunR = v ? 25 : 34;
  const halo = ctx.createRadialGradient(430, 86, 4, 430, 86, 95);
  halo.addColorStop(0, 'rgba(255,205,110,0.75)');
  halo.addColorStop(1, 'rgba(255,205,110,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(325, 0, 210, 195);
  circle(ctx, 430, 86, sunR, v ? '#f2d8a7' : '#ffd166');
  circle(ctx, 430, 86, sunR * 0.72, v ? '#f7e3ba' : '#ffe29a');

  cloud(ctx, 128, 62, 1.05, 'rgba(255,190,170,0.85)');
  cloud(ctx, 302, 44, 0.8, 'rgba(255,205,185,0.8)');
  cloud(ctx, 512, 150, 0.7, 'rgba(240,170,160,0.75)');
  if (v) cloud(ctx, 205, 108, 0.62, 'rgba(255,205,185,0.9)');

  bird(ctx, 178, 122, 1, '#33244d');
  if (!v) bird(ctx, 226, 100, 0.85, '#33244d');
  bird(ctx, 270, 130, 0.75, '#33244d');
  bird(ctx, 352, 116, 0.65, '#4a3566');

  // distant headland and the hill of houses
  poly(ctx, [[0, 252], [150, 228], [300, 250], [560, 238], [560, 268], [0, 268]], '#5d3a63');
  poly(ctx, [[372, 268], [430, 196], [560, 182], [560, 268]], '#4a2f52');

  const houses = [
    { x: 408, y: 224, w: 44, h: 38, wall: '#e8c39a', roof: '#8e3b46' },
    { x: 458, y: 210, w: 50, h: 48, wall: '#f2ddba', roof: '#6e3a5e' },
    { x: 512, y: 228, w: 42, h: 34, wall: '#dfa97e', roof: '#7c3f3a' },
  ];
  houses.forEach((h, i) => {
    rect(ctx, h.x, h.y, h.w, h.h, h.wall);
    poly(ctx, [[h.x - 5, h.y], [h.x + h.w + 5, h.y], [h.x + h.w / 2, h.y - 20]], h.roof);
    rect(ctx, h.x + h.w / 2 - 6, h.y + h.h - 20, 12, 20, '#5a3d24');
    const darkWindow = v && i === 1;
    windowGlow(ctx, h.x + 7, h.y + 9, 11, 13, !darkWindow);
    windowGlow(ctx, h.x + h.w - 18, h.y + 9, 11, 13, true);
  });

  // sea
  const sea = ctx.createLinearGradient(0, 258, 0, 420);
  sea.addColorStop(0, '#c65d63');
  sea.addColorStop(0.35, '#7c4a72');
  sea.addColorStop(1, '#372b57');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 258, 560, 162);
  const rnd = seeded(41);
  for (let i = 0; i < 46; i++) {
    const y = 268 + rnd() * 132;
    const x = rnd() * 540;
    const w = 14 + rnd() * 34;
    const shimmer = 0.25 + 0.2 * Math.sin(t * 1.6 + i * 1.7);
    rect(ctx, x, y, w, 2.4, `rgba(255,190,130,${shimmer.toFixed(3)})`);
  }
  // sun path on the water
  for (let i = 0; i < 9; i++) {
    const y = 266 + i * 15;
    rect(ctx, 430 - 26 - i * 3 + Math.sin(t * 2 + i) * 4, y, 52 + i * 6, 3, 'rgba(255,205,110,0.4)');
  }

  // lighthouse on its rocks
  poly(ctx, [[18, 300], [52, 262], [104, 262], [132, 300], [120, 322], [30, 322]], '#46355c');
  poly(ctx, [[44, 292], [76, 268], [110, 294], [96, 310], [56, 310]], '#57436e');
  const stripe = v ? '#2a9d8f' : '#d1495b';
  poly(ctx, [[56, 268], [60, 150], [92, 150], [96, 268]], '#f4ead8');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(56, 268); ctx.lineTo(60, 150); ctx.lineTo(92, 150); ctx.lineTo(96, 268);
  ctx.closePath(); ctx.clip();
  rect(ctx, 52, 168, 48, 22, stripe);
  rect(ctx, 52, 212, 48, 22, stripe);
  rect(ctx, 52, 250, 48, 20, stripe);
  ctx.restore();
  rect(ctx, 68, 226, 15, 24, '#3a2c1c');
  windowGlow(ctx, 69, 192, 13, 15, true);
  rect(ctx, 54, 142, 44, 9, '#33244d');
  rect(ctx, 62, 116, 28, 27, '#ffe29a');
  line(ctx, 76, 116, 76, 143, '#33244d', 3);
  poly(ctx, [[56, 116], [96, 116], [76, 94]], '#8e3b46');
  circle(ctx, 76, 90, 5, '#33244d');
  const beam = ctx.createRadialGradient(76, 129, 2, 76, 129, 62);
  beam.addColorStop(0, 'rgba(255,226,154,0.85)');
  beam.addColorStop(1, 'rgba(255,226,154,0)');
  ctx.fillStyle = beam;
  ctx.beginPath(); ctx.arc(76, 129, 62, 0, Math.PI * 2); ctx.fill();

  // string of festival bulbs from the lighthouse toward the houses
  const bulbPts = [];
  for (let i = 0; i <= 10; i++) {
    const u = i / 10;
    const x = 96 + u * 308;
    const y = 150 + u * 44 + Math.sin(u * Math.PI) * 34;
    bulbPts.push([x, y]);
  }
  ctx.strokeStyle = 'rgba(40,26,54,0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  bulbPts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
  bulbPts.forEach(([x, y], i) => {
    if (i === 0 || i === 10) return;
    const colors = ['#ffd166', '#ef6461', '#35c4b5', '#f4ead8'];
    const color = v && i === 6 ? '#9b5de5' : colors[i % 4];
    line(ctx, x, y, x, y + 7, '#33244d', 2);
    circle(ctx, x, y + 12, 5.5, color);
    circle(ctx, x - 1.5, y + 10, 1.8, 'rgba(255,255,255,0.85)');
  });

  // the big sailboat
  const bob = Math.sin(t * 1.3) * 2;
  line(ctx, 250, 222 + bob, 250, 306 + bob, '#4a3220', 4);
  poly(ctx, [[254, 228 + bob], [254, 300 + bob], [306, 300 + bob]], v ? '#ef6461' : '#f7f0dd');
  poly(ctx, [[246, 238 + bob], [246, 300 + bob], [206, 300 + bob]], '#e8c39a');
  if (v) {
    line(ctx, 262, 252 + bob, 288, 252 + bob, '#f7f0dd', 5);
    line(ctx, 262, 276 + bob, 298, 276 + bob, '#f7f0dd', 5);
  }
  poly(ctx, [[250, 222 + bob], [250, 208 + bob], [272, 215 + bob]], '#35c4b5');
  poly(ctx, [[198, 306 + bob], [314, 306 + bob], [292, 330 + bob], [220, 330 + bob]], '#7c3f3a');
  rect(ctx, 198, 302 + bob, 116, 7, '#a85b4a');
  circle(ctx, 232, 318 + bob, 5, '#ffd95e');
  circle(ctx, 256, 318 + bob, 5, '#ffd95e');
  circle(ctx, 280, 318 + bob, 5, '#ffd95e');
  ellipse(ctx, 256, 340 + bob, 62, 6, 'rgba(255,205,140,0.35)');

  // little boat with a flag
  const bob2 = Math.sin(t * 1.3 + 2) * 2;
  line(ctx, 420, 288 + bob2, 420, 342 + bob2, '#4a3220', 3.5);
  poly(ctx, [[424, 294 + bob2], [424, 338 + bob2], [456, 338 + bob2]], '#f2ddba');
  if (!v) poly(ctx, [[420, 288 + bob2], [420, 274 + bob2], [442, 281 + bob2]], '#d1495b');
  poly(ctx, [[384, 342 + bob2], [464, 342 + bob2], [446, 360 + bob2], [400, 360 + bob2]], '#2e6f73');
  rect(ctx, 384, 338 + bob2, 80, 6, '#3f9296');
  ellipse(ctx, 424, 368 + bob2, 44, 5, 'rgba(255,205,140,0.3)');

  // buoy
  poly(ctx, [[138, 352], [162, 352], [156, 330], [144, 330]], '#d1495b');
  rect(ctx, 141, 340, 18, 6, '#f4ead8');
  circle(ctx, 150, 326, 5, '#ffd95e');
  ellipse(ctx, 150, 358, 22, 4, 'rgba(255,205,140,0.3)');

  // pier, crates and the harbour cat
  rect(ctx, 0, 372, 560, 48, '#4a3226');
  for (let x = 0; x < 560; x += 46) line(ctx, x, 372, x, 420, '#3a2718', 3);
  rect(ctx, 0, 372, 560, 7, '#6b4a30');
  for (const px of [40, 180, 330, 480]) rect(ctx, px, 372, 12, 48, '#3a2718');

  const crate = (x, y, s) => {
    rect(ctx, x, y, s, s, '#a9763f');
    rect(ctx, x, y, s, 5, '#c08d4e');
    line(ctx, x, y, x + s, y + s, '#7c5527', 3);
    line(ctx, x + s, y, x, y + s, '#7c5527', 3);
  };
  crate(72, 338, 34);
  crate(108, 338, 34);
  if (!v) crate(90, 306, 32);
  barrel(ctx, 168, 372);
  barrel(ctx, 198, 372);

  if (!v) drawCat(ctx, 332, 372, '#2b2135');
  lantern(ctx, 512, 340, 0.95, 'rgba(255,190,90,0.55)', '#ffb35c');
  rect(ctx, 509, 300, 6, 44, '#33244d');
  line(ctx, 512, 300, 512, 326, '#33244d', 3);
}

function barrel(ctx, x, y) {
  roundRect(ctx, x, y - 40, 28, 40, 7, '#7c5527');
  rect(ctx, x, y - 32, 28, 4, '#4a3220');
  rect(ctx, x, y - 14, 28, 4, '#4a3220');
  ellipse(ctx, x + 14, y - 40, 14, 4.5, '#96683a');
}

function drawCat(ctx, x, y, color) {
  ellipse(ctx, x, y - 12, 15, 13, color);
  circle(ctx, x + 9, y - 28, 10, color);
  poly(ctx, [[x + 1, y - 34], [x + 4, y - 44], [x + 9, y - 36]], color);
  poly(ctx, [[x + 11, y - 36], [x + 17, y - 44], [x + 18, y - 33]], color);
  curve(ctx, x - 13, y - 6, x - 30, y - 4, x - 28, y - 24, color, 5);
  circle(ctx, x + 13, y - 29, 1.9, '#ffd95e');
  circle(ctx, x + 6, y - 29, 1.9, '#ffd95e');
}

/* ------------------------------------------------------------------ */
/* Painting two: the glasshouse at noon                                */
/* ------------------------------------------------------------------ */

function paintGlasshouse(ctx, v, t) {
  sky(ctx, [[0, '#bfe6dd'], [0.55, '#e6f2d8'], [1, '#f7ecc8']]);

  // glass dome: panes and ribs
  ctx.save();
  ctx.beginPath();
  ctx.arc(280, 430, 400, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.clip();
  rect(ctx, 0, 0, 560, 420, 'rgba(190,230,225,0.35)');
  for (let i = -4; i <= 4; i++) {
    ctx.strokeStyle = 'rgba(70,130,120,0.55)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(280, 430);
    ctx.lineTo(280 + i * 150, -30);
    ctx.stroke();
  }
  for (const r of [120, 210, 300, 385]) {
    ctx.strokeStyle = 'rgba(70,130,120,0.5)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(280, 430, r, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  // sunbeams
  poly(ctx, [[90, 0], [210, 0], [330, 420], [190, 420]], 'rgba(255,240,180,0.22)');
  poly(ctx, [[330, 0], [400, 0], [500, 420], [420, 420]], 'rgba(255,240,180,0.16)');
  ctx.restore();

  // back wall of leaves
  const rnd = seeded(7);
  for (let i = 0; i < 42; i++) {
    const x = rnd() * 560;
    const y = 210 + rnd() * 120;
    circle(ctx, x, y, 18 + rnd() * 26, i % 3 ? 'rgba(84,150,96,0.5)' : 'rgba(56,120,78,0.5)');
  }

  // hanging lanterns
  const hang = (x, len, body) => {
    line(ctx, x, 0, x, len, '#4a6b5e', 2.5);
    lantern(ctx, x, len + 16, 1, 'rgba(255,205,110,0.4)', body);
  };
  hang(120, 52, '#ffb35c');
  hang(280, 40, v ? '#35c4b5' : '#ff8c66');
  hang(440, 56, '#ffd166');

  // wall clock
  circle(ctx, 502, 84, 27, '#fdf6e0');
  ctx.strokeStyle = '#6b4a30';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(502, 84, 27, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (Math.PI * 2 * i) / 12;
    circle(ctx, 502 + Math.cos(a) * 21, 84 + Math.sin(a) * 21, 1.8, '#6b4a30');
  }
  line(ctx, 502, 84, 502, 66, '#3a2c1c', 3.5);
  if (v) line(ctx, 502, 84, 518, 92, '#3a2c1c', 3);
  else line(ctx, 502, 84, 490, 96, '#3a2c1c', 3);
  circle(ctx, 502, 84, 3.4, '#d1495b');

  // fountain
  ellipse(ctx, 280, 348, 104, 24, '#7fb5ad');
  ellipse(ctx, 280, 342, 104, 24, '#a8d8cf');
  ellipse(ctx, 280, 342, 88, 18, '#5ea8c4');
  for (let i = 0; i < 7; i++) {
    const x = 216 + i * 21;
    curve(ctx, x, 344, x + 8, 338 + Math.sin(t * 3 + i) * 2, x + 16, 344, 'rgba(255,255,255,0.65)', 2.2);
  }
  rect(ctx, 270, 262, 20, 76, '#8fb8ad');
  ellipse(ctx, 280, 262, 46, 12, '#a8d8cf');
  ellipse(ctx, 280, 260, 38, 9, '#5ea8c4');
  rect(ctx, 274, 222, 12, 36, '#8fb8ad');
  if (v) circle(ctx, 280, 208, 13, '#f2d8a7');
  else star(ctx, 280, 208, 17, '#ffd166');
  for (const dx of [-34, -17, 17, 34]) {
    curve(ctx, 280, 216, 280 + dx * 1.5, 238, 280 + dx * 1.9, 262, 'rgba(120,200,230,0.85)', 3);
  }
  for (const dx of [-58, -30, 30, 58]) {
    curve(ctx, 280 + dx * 0.6, 266, 280 + dx * 1.25, 300, 280 + dx * 1.45, 340, 'rgba(120,200,230,0.7)', 2.6);
  }

  // giant monstera, left
  const leaf = (x, y, s, rot, color) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ellipse(ctx, 0, -34 * s, 26 * s, 40 * s, color);
    line(ctx, 0, 4 * s, 0, -70 * s, 'rgba(20,70,40,0.55)', 2.4 * s);
    for (const dy of [-58, -42, -26]) {
      line(ctx, 0, dy * s, -20 * s, (dy - 8) * s, 'rgba(20,70,40,0.4)', 2 * s);
      line(ctx, 0, dy * s, 20 * s, (dy - 8) * s, 'rgba(20,70,40,0.4)', 2 * s);
    }
    ctx.restore();
  };
  poly(ctx, [[38, 420], [128, 420], [116, 352], [50, 352]], '#b5503c');
  rect(ctx, 42, 340, 84, 16, '#cf6a4a');
  curve(ctx, 84, 348, 70, 290, 58, 250, '#2e7d4f', 5);
  curve(ctx, 84, 348, 96, 280, 112, 238, '#2e7d4f', 5);
  curve(ctx, 84, 348, 84, 300, 84, 262, '#2e7d4f', 5);
  leaf(56, 258, 1.15, -0.5, '#2e9e5b');
  leaf(116, 246, 1.05, 0.55, '#35b06a');
  leaf(86, 268, 1.25, 0.02, '#27854c');
  if (!v) leaf(140, 300, 0.8, 0.95, '#35b06a');
  if (!v) drawSnail(ctx, 104, 300);

  // potting bench, right
  rect(ctx, 372, 300, 168, 12, '#8a6238');
  rect(ctx, 382, 312, 12, 76, '#6b4a30');
  rect(ctx, 518, 312, 12, 76, '#6b4a30');
  rect(ctx, 372, 356, 168, 9, '#7c5527');
  const pot = (x, y, s, color) => {
    poly(ctx, [[x - 15 * s, y], [x + 15 * s, y], [x + 11 * s, y + 24 * s], [x - 11 * s, y + 24 * s]], color);
    rect(ctx, x - 17 * s, y - 6 * s, 34 * s, 8 * s, color);
  };
  pot(404, 276, 1, '#b5503c');
  curve(ctx, 404, 272, 402, 252, 404, 240, '#2e7d4f', 3.5);
  if (!v) {
    flower(ctx, 404, 232, 1.5, '#ef6461');
    flower(ctx, 388, 246, 1.1, '#f2a0b5');
    flower(ctx, 420, 246, 1.1, '#f2a0b5');
  } else {
    ellipse(ctx, 404, 244, 7, 12, '#35b06a', 0.4);
    ellipse(ctx, 392, 254, 6, 10, '#2e9e5b', -0.5);
  }
  pot(458, 282, 0.85, '#2e6f73');
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i - 2.5) * 0.42;
    ellipse(ctx, 458 + Math.cos(a) * 20, 268 + Math.sin(a) * 20, 6, 13, i % 2 ? '#35b06a' : '#27854c', a + Math.PI / 2);
  }
  pot(508, 286, 0.7, '#d9a441');
  flower(ctx, 508, 262, 1.05, '#9b5de5');
  flower(ctx, 494, 274, 0.85, '#c39bd8');
  // seed packets and tools under the bench
  rect(ctx, 396, 330, 22, 28, '#f2ddba');
  flower(ctx, 407, 342, 0.8, '#ef6461');
  rect(ctx, 426, 330, 22, 28, '#dcecc8');
  flower(ctx, 437, 342, 0.8, '#ffd166');

  // watering can
  const canColor = v ? '#3a86c8' : '#d1495b';
  roundRect(ctx, 438, 352, 52, 38, 9, canColor);
  poly(ctx, [[438, 362], [408, 338], [400, 348], [436, 380]], canColor);
  circle(ctx, 404, 342, 8, canColor);
  curve(ctx, 490, 358, 516, 352, 512, 382, canColor, 7);
  curve(ctx, 446, 352, 464, 332, 484, 352, canColor, 6);
  circle(ctx, 452, 370, 4, 'rgba(255,255,255,0.75)');

  // wooden sign
  rect(ctx, 486, 196, 8, 74, '#6b4a30');
  ctx.save();
  ctx.translate(490, 196);
  if (v) ctx.scale(-1, 1);
  poly(ctx, [[-34, -14], [22, -14], [40, 0], [22, 14], [-34, 14]], '#a9763f');
  ctx.restore();
  circle(ctx, 490, 196, 3.5, '#4a3220');

  // butterfly and bee
  drawButterfly(ctx, 168, 138 + Math.sin(t * 2.2) * 5, v ? '#f2994a' : '#9b5de5', v ? '#ffd166' : '#c39bd8');
  if (!v) drawBee(ctx, 352, 122 + Math.sin(t * 3.1) * 4);

  // floor tiles and foreground flowers
  rect(ctx, 0, 388, 560, 32, '#d8c9a3');
  for (let x = 0; x <= 560; x += 56) line(ctx, x, 388, x - 12, 420, '#b8a67e', 2.5);
  line(ctx, 0, 404, 560, 404, '#b8a67e', 2.5);
  const beds = [
    [176, 398, '#ef6461'], [206, 406, '#ffd166'], [238, 398, '#f2a0b5'],
    [322, 404, '#9b5de5'], [352, 396, '#ef6461'], [150, 408, '#ffd166'],
  ];
  for (const [x, y, c] of beds) {
    grassTuft(ctx, x, y + 8, 1, '#3f9e5f');
    flower(ctx, x, y - 6, 1.05, c);
  }
  grassTuft(ctx, 262, 414, 1.1, '#3f9e5f');
  grassTuft(ctx, 300, 410, 1, '#2e7d4f');
}

function drawSnail(ctx, x, y) {
  ellipse(ctx, x, y + 8, 20, 7, '#c9a86a');
  circle(ctx, x + 17, y + 2, 6, '#c9a86a');
  line(ctx, x + 20, y - 2, x + 25, y - 12, '#c9a86a', 2.5);
  line(ctx, x + 15, y - 3, x + 16, y - 14, '#c9a86a', 2.5);
  circle(ctx, x + 25, y - 13, 2.6, '#3a2c1c');
  circle(ctx, x + 16, y - 15, 2.6, '#3a2c1c');
  circle(ctx, x - 4, y - 4, 14, '#e8845c');
  ctx.strokeStyle = '#b5503c';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x - 4, y - 4, 9, 0.4, Math.PI * 1.7); ctx.stroke();
  ctx.beginPath(); ctx.arc(x - 4, y - 4, 4.5, 0.4, Math.PI * 1.9); ctx.stroke();
}

function drawButterfly(ctx, x, y, wing, spot) {
  const flap = 0.72 + Math.sin(Date.now() / 130) * 0.2;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flap, 1);
  ellipse(ctx, -15, -9, 16, 11, wing, -0.55);
  ellipse(ctx, 15, -9, 16, 11, wing, 0.55);
  ellipse(ctx, -12, 9, 13, 9, wing, 0.5);
  ellipse(ctx, 12, 9, 13, 9, wing, -0.5);
  circle(ctx, -16, -10, 4, spot);
  circle(ctx, 16, -10, 4, spot);
  ctx.restore();
  ellipse(ctx, x, y, 4, 15, '#3a2c1c');
  curve(ctx, x, y - 13, x - 7, y - 24, x - 13, y - 26, '#3a2c1c', 2);
  curve(ctx, x, y - 13, x + 7, y - 24, x + 13, y - 26, '#3a2c1c', 2);
}

function drawBee(ctx, x, y) {
  ellipse(ctx, x - 4, y - 11, 10, 6, 'rgba(220,240,255,0.85)', -0.5);
  ellipse(ctx, x + 7, y - 11, 10, 6, 'rgba(220,240,255,0.85)', 0.5);
  ellipse(ctx, x, y, 15, 11, '#ffd166');
  rect(ctx, x - 7, y - 10, 5, 20, '#3a2c1c');
  rect(ctx, x + 3, y - 10, 5, 20, '#3a2c1c');
  circle(ctx, x - 14, y - 2, 2.4, '#3a2c1c');
  curve(ctx, x - 26, y + 16, x - 12, y + 8, x - 4, y + 15, 'rgba(90,80,60,0.6)', 2);
}

/* ------------------------------------------------------------------ */
/* Painting three: a mountain village under snow                       */
/* ------------------------------------------------------------------ */

function paintVillage(ctx, v, t) {
  sky(ctx, [[0, '#101a3a'], [0.5, '#24365e'], [0.78, '#3d5a80'], [1, '#5b7fa6']]);

  const rnd = seeded(99);
  for (let i = 0; i < 90; i++) {
    const x = rnd() * 560;
    const y = rnd() * 210;
    const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * 1.4 + i * 2.3));
    circle(ctx, x, y, rnd() * 1.7 + 0.6, `rgba(255,250,225,${tw.toFixed(3)})`);
  }
  if (!v) star(ctx, 118, 58, 13, '#ffe9a8');
  star(ctx, 250, 42, 7, '#fff3c9');
  star(ctx, 356, 84, 6, '#fff3c9');

  // moon: full in the original, bitten in the copy
  const halo = ctx.createRadialGradient(470, 70, 4, 470, 70, 78);
  halo.addColorStop(0, 'rgba(255,240,200,0.55)');
  halo.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(385, 0, 175, 155);
  circle(ctx, 470, 70, 30, '#f7ecc8');
  circle(ctx, 458, 60, 6, '#e3d3a8');
  circle(ctx, 480, 82, 4.5, '#e3d3a8');
  circle(ctx, 484, 56, 3.5, '#e3d3a8');
  if (v) circle(ctx, 488, 58, 25, '#1a2a4e');

  // aurora ribbons
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = `rgba(${90 + i * 30},230,190,${0.16 - i * 0.035})`;
    ctx.lineWidth = 17 - i * 4;
    ctx.beginPath();
    ctx.moveTo(-10, 108 + i * 20);
    ctx.bezierCurveTo(150, 52 + i * 18, 330, 132 + i * 14, 570, 66 + i * 20);
    ctx.stroke();
  }

  // peaks
  const peak = (x, base, w, h, color) => {
    poly(ctx, [[x - w / 2, base], [x + w / 2, base], [x, base - h]], color);
    poly(ctx, [[x - w * 0.17, base - h * 0.66], [x + w * 0.17, base - h * 0.66], [x, base - h]], '#eef4fb');
    poly(ctx, [[x - w * 0.17, base - h * 0.66], [x - w * 0.05, base - h * 0.74], [x + w * 0.02, base - h * 0.64], [x + w * 0.1, base - h * 0.72], [x + w * 0.17, base - h * 0.66]], '#dbe8f5');
  };
  peak(96, 268, 250, 178, '#33497a');
  peak(292, 272, 300, 214, '#2a3f6e');
  peak(486, 268, 240, 164, '#38507f');
  poly(ctx, [[0, 268], [560, 258], [560, 300], [0, 304]], '#46608c');

  // snowfield
  const snow = ctx.createLinearGradient(0, 292, 0, 420);
  snow.addColorStop(0, '#dfeaf6');
  snow.addColorStop(1, '#b9cfe6');
  ctx.fillStyle = snow;
  ctx.beginPath();
  ctx.moveTo(0, 306);
  ctx.bezierCurveTo(150, 288, 380, 300, 560, 292);
  ctx.lineTo(560, 420);
  ctx.lineTo(0, 420);
  ctx.closePath();
  ctx.fill();

  // frozen pond with a fish asleep under the ice
  ellipse(ctx, 238, 382, 112, 27, '#8fc3dd');
  ellipse(ctx, 238, 379, 104, 23, '#a9d4ea');
  curve(ctx, 168, 376, 210, 368, 252, 378, 'rgba(255,255,255,0.75)', 2.2);
  curve(ctx, 238, 392, 278, 384, 316, 390, 'rgba(255,255,255,0.6)', 2.2);
  if (!v) {
    ellipse(ctx, 252, 382, 17, 7, 'rgba(70,110,160,0.8)');
    poly(ctx, [[267, 382], [280, 374], [280, 390]], 'rgba(70,110,160,0.8)');
    circle(ctx, 242, 380, 2, '#eaf6ff');
  }

  // cabins
  const cabin = (x, y, w, h, wall, roof, litWindows) => {
    rect(ctx, x, y, w, h, wall);
    for (let i = 1; i < 4; i++) line(ctx, x, y + (h / 4) * i, x + w, y + (h / 4) * i, 'rgba(0,0,0,0.18)', 2);
    poly(ctx, [[x - 10, y], [x + w + 10, y], [x + w / 2, y - 34]], roof);
    poly(ctx, [[x - 10, y], [x + w + 10, y], [x + w / 2, y - 34]], 'rgba(238,244,251,0.0)');
    line(ctx, x - 8, y - 2, x + w / 2, y - 32, '#eef4fb', 6);
    line(ctx, x + w + 8, y - 2, x + w / 2, y - 32, '#eef4fb', 6);
    rect(ctx, x + w / 2 - 9, y + h - 34, 18, 34, '#4a3220');
    circle(ctx, x + w / 2 + 5, y + h - 17, 2.2, '#ffd95e');
    litWindows.forEach((lit, i) => {
      windowGlow(ctx, x + 12 + i * (w - 40), y + 14, 16, 18, lit);
    });
    ellipse(ctx, x + w / 2, y + h + 3, w * 0.62, 7, 'rgba(255,255,255,0.65)');
  };
  cabin(96, 252, 118, 72, '#8a5a3a', '#5e3a4a', [!(v), true]);
  cabin(404, 244, 108, 66, '#7c4f36', '#46355c', [true, true]);

  // chimney and its smoke rings on the left cabin
  rect(ctx, 186, 214, 16, 30, '#6e4a3a');
  rect(ctx, 183, 208, 22, 8, '#eef4fb');
  const rings = v ? 2 : 3;
  for (let i = 0; i < rings; i++) {
    const y = 196 - i * 24 + Math.sin(t * 1.2 + i) * 1.5;
    const x = 196 + i * 13;
    ctx.strokeStyle = `rgba(235,242,250,${0.85 - i * 0.18})`;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.ellipse(x, y, 10 + i * 4, 7 + i * 2.5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  rect(ctx, 468, 208, 14, 26, '#6e4a3a');
  rect(ctx, 465, 202, 20, 7, '#eef4fb');

  // pines, one of them dressed for the festival
  pineTree(ctx, 52, 330, 1.5, '#1e4d3a', '#2a6b4a', '#eef4fb');
  pineTree(ctx, 268, 318, 1.15, '#1e4d3a', '#2a6b4a', '#eef4fb');
  pineTree(ctx, 540, 336, 1.35, '#1e4d3a', '#2a6b4a', '#eef4fb');
  pineTree(ctx, 348, 306, 0.9, '#1e4d3a', '#2a6b4a', '#eef4fb');
  const treeX = 480;
  const treeY = 356;
  pineTree(ctx, treeX, treeY, 1.65, '#1e5c40', '#2f7d55', '#eef4fb');
  const baubles = ['#ef6461', '#ffd166', '#35c4b5', '#f2a0b5', '#ffd166', '#ef6461', '#35c4b5'];
  baubles.forEach((c, i) => {
    const a = i * 2.4;
    const y = treeY - 26 - i * 9;
    circle(ctx, treeX + Math.sin(a) * (20 - i * 1.6), y, 4.2, c);
  });
  if (!v) star(ctx, treeX, treeY - 102, 11, '#ffd166');

  // owl keeping watch from the left pine
  if (!v) {
    ellipse(ctx, 52, 252, 12, 15, '#8a6238');
    circle(ctx, 52, 240, 10, '#a9763f');
    circle(ctx, 48, 240, 4.6, '#f7ecc8');
    circle(ctx, 56, 240, 4.6, '#f7ecc8');
    circle(ctx, 48, 240, 2.1, '#241a10');
    circle(ctx, 56, 240, 2.1, '#241a10');
    poly(ctx, [[49, 245], [55, 245], [52, 250]], '#e8a33d');
    poly(ctx, [[43, 233], [46, 226], [49, 233]], '#8a6238');
    poly(ctx, [[55, 233], [58, 226], [61, 233]], '#8a6238');
  }

  // path lanterns between the cabins
  const pathLantern = (x, y, body) => {
    rect(ctx, x - 2.5, y, 5, 34, '#3a2c1c');
    lantern(ctx, x, y - 8, 0.8, 'rgba(255,205,110,0.5)', body);
  };
  pathLantern(300, 344, '#ffb35c');
  if (!v) pathLantern(356, 330, '#ffb35c');
  else rect(ctx, 353.5, 330, 5, 34, '#3a2c1c');

  // snowman with a scarf
  ellipse(ctx, 402, 392, 30, 10, 'rgba(140,170,205,0.5)');
  circle(ctx, 402, 368, 25, '#f4f9fd');
  circle(ctx, 402, 332, 18, '#f4f9fd');
  circle(ctx, 402, 306, 13, '#f4f9fd');
  circle(ctx, 397, 303, 2, '#241a10');
  circle(ctx, 407, 303, 2, '#241a10');
  poly(ctx, [[402, 306], [402, 310], [420, 308]], '#e8843d');
  curve(ctx, 396, 313, 402, 317, 408, 313, '#8a9bb5', 2);
  rect(ctx, 388, 316, 28, 8, v ? '#2e9e5b' : '#d1495b');
  rect(ctx, 410, 322, 9, 24, v ? '#27854c' : '#b53a4a');
  line(ctx, 386, 336, 362, 320, '#6b4a30', 4);
  line(ctx, 418, 336, 442, 322, '#6b4a30', 4);
  circle(ctx, 402, 336, 2.6, '#33415e');
  circle(ctx, 402, 348, 2.6, '#33415e');
  rect(ctx, 390, 288, 24, 6, '#33415e');
  rect(ctx, 394, 272, 16, 17, '#33415e');
  rect(ctx, 394, 283, 16, 5, '#d1495b');

  // sled leaning by the pond
  ctx.save();
  ctx.translate(128, 392);
  ctx.rotate(-0.06);
  roundRect(ctx, -38, -14, 76, 10, 5, v ? '#3a86c8' : '#d1495b');
  for (let i = 0; i < 4; i++) rect(ctx, -32 + i * 18, -22, 9, 9, '#a9763f');
  curve(ctx, -38, 2, -46, 8, -34, 10, '#6b4a30', 4);
  line(ctx, -36, 8, 38, 8, '#6b4a30', 4);
  line(ctx, -24, -4, -24, 8, '#6b4a30', 4);
  line(ctx, 24, -4, 24, 8, '#6b4a30', 4);
  ctx.restore();

  // falling snow, identical in both copies
  const flakes = seeded(1234);
  for (let i = 0; i < 70; i++) {
    const x = (flakes() * 560 + t * 9 * (0.4 + flakes())) % 560;
    const y = (flakes() * 420 + t * 26 * (0.5 + flakes() * 0.7)) % 420;
    circle(ctx, x, y, 1.4 + flakes() * 1.8, 'rgba(255,255,255,0.85)');
  }
}

/* ------------------------------------------------------------------ */

export const LEVELS = [
  {
    id: 'harbour',
    title: 'I · Harbour at Dusk',
    short: 'Harbour',
    seconds: 180,
    paint: paintHarbour,
    differences: [
      { x: 430, y: 86, r: 46, label: 'the sun shrank' },
      { x: 205, y: 108, r: 40, label: 'an extra cloud drifted in' },
      { x: 226, y: 100, r: 30, label: 'a gull went missing' },
      { x: 76, y: 190, r: 44, label: 'the lighthouse stripes changed colour' },
      { x: 281, y: 221, r: 30, label: 'one festival bulb turned violet' },
      { x: 470, y: 226, r: 32, label: 'a cottage window went dark' },
      { x: 272, y: 264, r: 46, label: 'the big sail turned coral' },
      { x: 430, y: 282, r: 34, label: 'the little boat lost its flag' },
      { x: 106, y: 322, r: 42, label: 'a crate vanished from the stack' },
      { x: 328, y: 352, r: 40, label: 'the harbour cat slipped away' },
    ],
  },
  {
    id: 'glasshouse',
    title: 'II · The Glasshouse',
    short: 'Glasshouse',
    seconds: 180,
    paint: paintGlasshouse,
    differences: [
      { x: 280, y: 58, r: 38, label: 'the middle lantern changed colour' },
      { x: 502, y: 84, r: 36, label: 'the clock tells a different time' },
      { x: 168, y: 138, r: 42, label: 'the butterfly changed its wings' },
      { x: 352, y: 122, r: 34, label: 'the bee flew off' },
      { x: 280, y: 208, r: 38, label: 'the fountain star became a moon' },
      { x: 490, y: 196, r: 44, label: 'the signpost points the other way' },
      { x: 146, y: 280, r: 42, label: 'a monstera leaf was pruned' },
      { x: 104, y: 298, r: 38, label: 'the snail crawled away' },
      { x: 404, y: 240, r: 40, label: 'the red blooms were picked' },
      { x: 464, y: 368, r: 46, label: 'the watering can was repainted' },
    ],
  },
  {
    id: 'village',
    title: 'III · Village Under Snow',
    short: 'Village',
    seconds: 180,
    paint: paintVillage,
    differences: [
      { x: 118, y: 58, r: 34, label: 'the brightest star went out' },
      { x: 470, y: 70, r: 44, label: 'the moon was bitten' },
      { x: 52, y: 246, r: 40, label: 'the owl left its pine' },
      { x: 222, y: 148, r: 40, label: 'a smoke ring never rose' },
      { x: 116, y: 275, r: 36, label: 'a cabin window went dark' },
      { x: 480, y: 254, r: 38, label: 'the festival tree lost its star' },
      { x: 356, y: 322, r: 38, label: 'a path lantern was snuffed' },
      { x: 402, y: 322, r: 42, label: 'the snowman changed his scarf' },
      { x: 128, y: 384, r: 48, label: 'the sled was repainted' },
      { x: 258, y: 382, r: 44, label: 'the fish under the ice swam off' },
    ],
  },
];
