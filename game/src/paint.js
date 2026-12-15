// Small canvas painting helpers shared by every scene in the gallery.
// All art is drawn from code: the game ships no image files at all.

export function sky(ctx, stops, w = 560, h = 420) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function curve(ctx, x1, y1, cx, cy, x2, y2, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.stroke();
}

export function cloud(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 34 * s, 15 * s, color);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 12 * s, color);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 12 * s, color);
  ellipse(ctx, x + 2 * s, y - 9 * s, 24 * s, 14 * s, color);
}

export function bird(ctx, x, y, s, color) {
  curve(ctx, x - 11 * s, y, x - 4 * s, y - 7 * s, x, y, color, 2.4 * s);
  curve(ctx, x, y, x + 4 * s, y - 7 * s, x + 11 * s, y, color, 2.4 * s);
}

export function star(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function pineTree(ctx, x, y, s, dark, light, snow = null) {
  rect(ctx, x - 3 * s, y - 12 * s, 6 * s, 14 * s, '#5a3d24');
  for (let i = 0; i < 3; i++) {
    const w = (30 - i * 7) * s;
    const top = y - (58 - i * 17) * s;
    poly(ctx, [[x - w / 2, top + 26 * s], [x + w / 2, top + 26 * s], [x, top]], i % 2 ? light : dark);
    if (snow) poly(ctx, [[x - w * 0.22, top + 12 * s], [x + w * 0.22, top + 12 * s], [x, top]], snow);
  }
}

export function roundTree(ctx, x, y, s, trunk, leaf, leafLight) {
  rect(ctx, x - 4 * s, y - 34 * s, 8 * s, 36 * s, trunk);
  circle(ctx, x, y - 58 * s, 30 * s, leaf);
  circle(ctx, x - 24 * s, y - 42 * s, 21 * s, leaf);
  circle(ctx, x + 24 * s, y - 42 * s, 21 * s, leaf);
  circle(ctx, x - 10 * s, y - 66 * s, 17 * s, leafLight);
  circle(ctx, x + 14 * s, y - 52 * s, 13 * s, leafLight);
}

export function lantern(ctx, x, y, s, glow, body) {
  const halo = ctx.createRadialGradient(x, y, 2, x, y, 30 * s);
  halo.addColorStop(0, glow);
  halo.addColorStop(1, 'rgba(255,190,90,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, 30 * s, 0, Math.PI * 2);
  ctx.fill();
  ellipse(ctx, x, y, 10 * s, 13 * s, body);
  rect(ctx, x - 6 * s, y - 16 * s, 12 * s, 4 * s, '#3a2c1c');
  rect(ctx, x - 6 * s, y + 12 * s, 12 * s, 4 * s, '#3a2c1c');
  line(ctx, x, y + 16 * s, x, y + 24 * s, '#e8b34b', 2 * s);
}

export function flower(ctx, x, y, s, petal, center = '#ffd95e') {
  for (let i = 0; i < 5; i++) {
    const a = (Math.PI * 2 * i) / 5 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * 6 * s, y + Math.sin(a) * 6 * s, 5.2 * s, petal);
  }
  circle(ctx, x, y, 4 * s, center);
}

export function grassTuft(ctx, x, y, s, color) {
  for (const dx of [-7, -3, 0, 3, 7]) {
    curve(ctx, x + dx * s, y, x + dx * 1.4 * s, y - 10 * s, x + dx * 1.9 * s, y - 15 * s, color, 2 * s);
  }
}

export function windowGlow(ctx, x, y, w, h, lit) {
  rect(ctx, x - 2, y - 2, w + 4, h + 4, '#3a2c1c');
  rect(ctx, x, y, w, h, lit ? '#ffd95e' : '#2c3550');
  if (lit) {
    const halo = ctx.createRadialGradient(x + w / 2, y + h / 2, 2, x + w / 2, y + h / 2, 26);
    halo.addColorStop(0, 'rgba(255,205,90,0.5)');
    halo.addColorStop(1, 'rgba(255,205,90,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(x - 24, y - 24, w + 48, h + 48);
  }
  line(ctx, x + w / 2, y, x + w / 2, y + h, '#3a2c1c', 2);
  line(ctx, x, y + h / 2, x + w, y + h / 2, '#3a2c1c', 2);
}

export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
