// Twin Windows II: Night Line — three dense, code-drawn scenes.
// Every scene is drawn twice (variant 0 = left picture, variant 1 = right picture)
// from the same code; the only branches on `v` are the 12 semantic differences
// listed in DIFFS, so the pair is near-identical by construction. Animation uses
// the same clock `t` for both sides, so motion never creates a false difference.
// No images, no fonts, no network: pure canvas shapes and seeded pseudo-random filler.

export const PW = 770; // picture width
export const PH = 620; // picture height

export const SCENES = [
  { name: 'Night Train', sub: '· carriage 7, 23:40' },
  { name: 'Rainy Bookshop', sub: '· before closing' },
  { name: 'Greenhouse at Dawn', sub: '· first light' },
];

// x, y, r are in picture coordinates; name is shown in the found-toast.
export const DIFFS = [
  [ // Night Train
    { x: 385, y: 40,  r: 52, name: 'Route sign: NIGHT LINE vs NIGHT LANE' },
    { x: 712, y: 72,  r: 34, name: 'Wall clock shows a different time' },
    { x: 432, y: 208, r: 36, name: 'Full moon vs crescent moon' },
    { x: 86, y: 126, r: 48, name: 'Suitcase on the rack changed colour' },
    { x: 150, y: 408, r: 38, name: 'The passenger lost his hat' },
    { x: 385, y: 462, r: 48, name: 'Newspaper headline: MOON vs NOON' },
    { x: 448, y: 538, r: 34, name: 'An extra cup appeared on the table' },
    { x: 508, y: 178, r: 32, name: 'One more hanging strap' },
    { x: 612, y: 512, r: 46, name: 'Seat cushion: stripes vs spots' },
    { x: 252, y: 522, r: 40, name: 'The carriage cat vanished' },
    { x: 385, y: 92,  r: 32, name: 'Middle lamp went out' },
    { x: 122, y: 202, r: 40, name: 'A shooting star streaked past' },
  ],
  [ // Rainy Bookshop
    { x: 385, y: 62,  r: 62, name: 'Shop sign: BOOKS & TEA vs BOOKS & SEA' },
    { x: 205, y: 150, r: 44, name: 'Awning stripe changed colour' },
    { x: 186, y: 302, r: 36, name: 'A book is missing from the shelf' },
    { x: 424, y: 452, r: 42, name: 'The window cat slipped away' },
    { x: 332, y: 262, r: 42, name: 'Poster: sun vs moon' },
    { x: 112, y: 432, r: 34, name: 'Price tag: 12 vs 21' },
    { x: 458, y: 228, r: 38, name: 'Hanging sign: OPEN vs OPEL' },
    { x: 631, y: 392, r: 66, name: 'Door handle moved to the other side' },
    { x: 528, y: 182, r: 34, name: 'Lantern by the door went dark' },
    { x: 122, y: 556, r: 42, name: 'Extra flowers in the planter' },
    { x: 722, y: 486, r: 40, name: 'Umbrella changed colour' },
    { x: 268, y: 392, r: 38, name: 'A crack appeared in the window pane' },
  ],
  [ // Greenhouse at Dawn
    { x: 385, y: 58,  r: 56, name: 'Hanging sign: FERN HOUSE vs FERN MOUSE' },
    { x: 385, y: 168, r: 52, name: 'The rising sun gained extra rays' },
    { x: 178, y: 336, r: 44, name: 'Plant pot changed colour' },
    { x: 648, y: 146, r: 44, name: 'A hanging basket is missing' },
    { x: 522, y: 262, r: 38, name: 'Butterfly changed colour' },
    { x: 182, y: 202, r: 38, name: 'The dawn bird flew off' },
    { x: 385, y: 542, r: 44, name: 'Watering can changed colour' },
    { x: 706, y: 322, r: 34, name: 'Thermometer reads warmer' },
    { x: 218, y: 562, r: 44, name: 'Extra flowers in the front bed' },
    { x: 618, y: 548, r: 42, name: 'Hose gained another coil' },
    { x: 302, y: 470, r: 40, name: 'Seedling label: BASIL vs BASIN' },
    { x: 130, y: 475, r: 50, name: 'Monstera leaf lost its holes' },
  ],
];

// ---- tiny drawing helpers (all in picture-local coordinates) ----
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function rect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
function circ(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function ell(c, x, y, rx, ry, col, rot = 0) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fill(); }
function line(c, x1, y1, x2, y2, col, w = 2) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
function text(c, s, x, y, size, col, align = 'center', weight = 700, font = 'Georgia, serif') {
  c.fillStyle = col; c.font = `${weight} ${size}px ${font}`; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y);
}
function grad(c, x, y, w, h, stops) {
  const g = c.createLinearGradient(x, y, x, y + h);
  for (const [o, col] of stops) g.addColorStop(o, col);
  c.fillStyle = g; c.fillRect(x, y, w, h);
}
function leaf(c, x, y, len, ang, col) {
  c.save(); c.translate(x, y); c.rotate(ang); c.fillStyle = col;
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * 0.5, -len * 0.32, len, 0);
  c.quadraticCurveTo(len * 0.5, len * 0.32, 0, 0); c.fill();
  line(c, 2, 0, len - 3, 0, 'rgba(0,0,0,.18)', 1.4); c.restore();
}
function plant(c, x, y, s, seed, cols = ['#2e7d4f', '#3f9e63', '#57b877', '#256b42']) {
  const R = rng(seed);
  for (let i = 0; i < 11; i++) leaf(c, x, y, s * (0.7 + R() * 0.7), -Math.PI / 2 + (R() - 0.5) * 2.1, cols[i % cols.length]);
}
function bookRow(c, x, y, w, h, seed, skipAt = -1) {
  const R = rng(seed); const cols = ['#a63d40', '#31597f', '#c9862b', '#4a7a52', '#6b4a8a', '#b5a642', '#8a4a2b', '#3a7a7a', '#c4b299', '#7a2e4a'];
  let bx = x; let i = 0;
  while (bx < x + w - 12) {
    const bw = 13 + R() * 12, bh = h * (0.78 + R() * 0.22);
    if (skipAt < 0 || (i !== skipAt && i !== skipAt + 1)) { // a two-book gap reads clearly at screenshot size
      rect(c, bx, y + h - bh, bw - 2, bh, cols[(R() * cols.length) | 0]);
      rect(c, bx + 2, y + h - bh + 6, bw - 6, 3, 'rgba(255,240,200,.55)');
      rect(c, bx + 2, y + h - 12, bw - 6, 3, 'rgba(0,0,0,.25)');
    }
    bx += bw; i++;
  }
}
function cat(c, x, y, s, col = '#3a3f4a', belly = '#e8e2d4') {
  ell(c, x, y, 34 * s, 20 * s, col);                       // body
  circ(c, x - 30 * s, y - 14 * s, 16 * s, col);            // head
  for (const d of [-1, 1]) {                               // ears
    c.fillStyle = col; c.beginPath();
    c.moveTo(x - 30 * s + d * 13 * s, y - 24 * s); c.lineTo(x - 30 * s + d * 6 * s, y - 40 * s);
    c.lineTo(x - 30 * s - d * 2 * s, y - 26 * s); c.fill();
  }
  ell(c, x - 24 * s, y + 4 * s, 16 * s, 11 * s, belly);    // chest
  c.strokeStyle = col; c.lineWidth = 7 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x + 32 * s, y + 6 * s); c.quadraticCurveTo(x + 56 * s, y - 4 * s, x + 50 * s, y - 26 * s); c.stroke();
  circ(c, x - 36 * s, y - 16 * s, 2.6 * s, '#ffd76a'); circ(c, x - 24 * s, y - 16 * s, 2.6 * s, '#ffd76a');
  line(c, x - 46 * s, y - 8 * s, x - 56 * s, y - 10 * s, 'rgba(255,255,255,.7)', 1.2);
  line(c, x - 46 * s, y - 5 * s, x - 56 * s, y - 3 * s, 'rgba(255,255,255,.7)', 1.2);
}
function person(c, x, y, s, skin, coat, hair) {
  ell(c, x, y + 62 * s, 44 * s, 58 * s, coat);             // torso
  circ(c, x, y, 27 * s, skin);                             // head
  c.fillStyle = hair; c.beginPath(); c.arc(x, y - 6 * s, 28 * s, Math.PI * 1.02, Math.PI * 1.98); c.fill();
  circ(c, x - 9 * s, y + 2 * s, 2.6 * s, '#222'); circ(c, x + 9 * s, y + 2 * s, 2.6 * s, '#222');
  c.strokeStyle = '#8a5a44'; c.lineWidth = 2.4 * s; c.beginPath(); c.arc(x, y + 9 * s, 9 * s, 0.25, Math.PI - 0.25); c.stroke();
  ell(c, x - 16 * s, y + 10 * s, 6 * s, 4 * s, 'rgba(230,120,110,.45)');
  ell(c, x + 16 * s, y + 10 * s, 6 * s, 4 * s, 'rgba(230,120,110,.45)');
}

// ================= Scene 1: Night Train carriage =================
function drawTrain(c, v, t) {
  grad(c, 0, 0, PW, PH, [[0, '#274b5c'], [0.55, '#1d3a49'], [1, '#142a36']]);
  const R = rng(7101);
  for (let i = 0; i < 26; i++) rect(c, i * 31, 0, 2, 430, 'rgba(255,255,255,.045)'); // wall panelling
  rect(c, 0, 428, PW, 192, '#4a3220');                                            // wood lower wall
  for (let i = 0; i < 12; i++) rect(c, 0, 428 + i * 16, PW, 2, 'rgba(0,0,0,.28)');
  rect(c, 0, 420, PW, 10, '#c9862b');                                             // brass rail
  grad(c, 0, 560, PW, 60, [[0, '#2c1d12'], [1, '#1c120a']]);                     // floor
  for (let i = 0; i < 16; i++) line(c, i * 52, 620, i * 52 + 26, 560, 'rgba(255,210,150,.09)', 3);
  // route sign (diff 0)
  rr(c, 245, 16, 280, 48, 10); c.fillStyle = '#10222e'; c.fill(); c.strokeStyle = '#c9862b'; c.lineWidth = 3; c.stroke();
  text(c, v ? '★ NIGHT LANE ★' : '★ NIGHT LINE ★', 385, 41, 27, '#ffd76a');
  // clock (diff 1)
  circ(c, 712, 72, 30, '#f3ead2'); c.strokeStyle = '#c9862b'; c.lineWidth = 5; c.beginPath(); c.arc(712, 72, 30, 0, 7); c.stroke();
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(c, 712 + Math.sin(a) * 23, 72 - Math.cos(a) * 23, 712 + Math.sin(a) * 27, 72 - Math.cos(a) * 27, '#333', 2); }
  const ha = (v ? 1.15 : 11.65) / 12 * Math.PI * 2, ma = (v ? 0.67 : 0.67) * Math.PI * 2;
  line(c, 712, 72, 712 + Math.sin(ha) * 15, 72 - Math.cos(ha) * 15, '#222', 4);
  line(c, 712, 72, 712 + Math.sin(ma) * 22, 72 - Math.cos(ma) * 22, '#222', 3);
  circ(c, 712, 72, 3.5, '#a63d40');
  text(c, 'CAR 7 · 23:40', 96, 84, 16, '#9fd8e8');
  // ceiling lamps (diff 10: middle lamp)
  for (const [i, lx] of [140, 385, 630].entries()) {
    line(c, lx, 0, lx, 74, '#0e1c26', 4);
    const lit = !(v && i === 1);
    if (lit) { const g = c.createRadialGradient(lx, 92, 4, lx, 92, 86); g.addColorStop(0, 'rgba(255,214,120,.5)'); g.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = g; c.fillRect(lx - 86, 6, 172, 172); }
    c.fillStyle = '#17303f'; c.beginPath(); c.moveTo(lx - 30, 96); c.lineTo(lx + 30, 96); c.lineTo(lx + 14, 72); c.lineTo(lx - 14, 72); c.fill();
    circ(c, lx, 100, 11, lit ? '#ffe6a3' : '#5a6672');
  }
  // luggage rack + suitcases (diff 3)
  rect(c, 24, 148, 722, 7, '#8a6a3a');
  for (let i = 0; i < 24; i++) line(c, 34 + i * 30, 148, 34 + i * 30, 162, '#6a4f2a', 3);
  const cases = [[86, '#7a4a8a', 118], [196, '#31597f', 104], [312, '#4a7a52', 122], [446, '#b5a642', 100], [558, '#8a4a2b', 116], [668, '#3a7a7a', 92]];
  cases.forEach(([x, col, w], i) => {
    const cc = (i === 0) ? (v ? '#1f8a8a' : '#b03a3a') : col;
    rr(c, x - w / 2, 104, w, 44, 8); c.fillStyle = cc; c.fill(); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2; c.stroke();
    rect(c, x - w / 2 + 10, 104, 7, 44, 'rgba(0,0,0,.3)'); rect(c, x + w / 2 - 17, 104, 7, 44, 'rgba(0,0,0,.3)');
    rr(c, x - 16, 96, 32, 12, 5); c.strokeStyle = '#3a2a18'; c.lineWidth = 4; c.stroke();
    circ(c, x + w / 2 - 26, 122, 7, 'rgba(255,240,200,.75)');
  });
  // windows with night landscape
  for (const [wi, wx] of [36, 288, 540].entries()) {
    rr(c, wx, 168, 194, 196, 26); c.save(); c.clip();
    grad(c, wx, 168, 194, 196, [[0, '#0a1836'], [0.6, '#16305c'], [1, '#27507a']]);
    const S = rng(400 + wi);
    for (let i = 0; i < 42; i++) circ(c, wx + 8 + S() * 178, 176 + S() * 110, S() * 1.7 + 0.6, `rgba(255,255,240,${0.45 + S() * 0.55})`);
    if (wi === 1) { // moon (diff 2)
      circ(c, 432, 208, 24, '#f7ecc8'); circ(c, 424, 200, 5, 'rgba(190,175,140,.6)'); circ(c, 440, 216, 4, 'rgba(190,175,140,.6)');
      if (v) circ(c, 446, 200, 21, '#122a52');
      const g = c.createRadialGradient(432, 208, 24, 432, 208, 62); g.addColorStop(0, 'rgba(247,236,200,.35)'); g.addColorStop(1, 'rgba(247,236,200,0)'); c.fillStyle = g; c.fillRect(366, 142, 132, 132);
    }
    if (wi === 0 && v) { // shooting star (diff 11)
      const g = c.createLinearGradient(86, 176, 150, 222); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, '#fff');
      c.strokeStyle = g; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(86, 176); c.lineTo(150, 222); c.stroke();
      circ(c, 152, 224, 4, '#ffffff');
    }
    // hills + passing signal lights (same t both sides)
    c.fillStyle = '#0d2138'; c.beginPath(); c.moveTo(wx, 330);
    for (let i = 0; i <= 6; i++) c.lineTo(wx + i * 33, 322 - Math.sin(i * 1.7 + wi * 2) * 16);
    c.lineTo(wx + 194, 364); c.lineTo(wx, 364); c.fill();
    for (let i = 0; i < 5; i++) {
      const lx = wx + ((i * 67 - (t * 90) % 335 + 335) % 335) - 60;
      circ(c, lx, 336 + (i % 2) * 12, 3.4, i % 2 ? '#ffb84d' : '#ffe6a3');
      rect(c, lx - 16, 342 + (i % 2) * 12, 32, 2, 'rgba(255,200,110,.25)');
    }
    c.fillStyle = 'rgba(190,225,255,.10)'; c.beginPath(); // glass sheen
    c.moveTo(wx + 26, 364); c.lineTo(wx + 96, 168); c.lineTo(wx + 132, 168); c.lineTo(wx + 62, 364); c.fill();
    c.restore();
    rr(c, wx, 168, 194, 196, 26); c.strokeStyle = '#c9862b'; c.lineWidth = 7; c.stroke();
    line(c, wx + 97, 170, wx + 97, 362, '#8a6a3a', 5);
  }
  // hanging straps (diff 7: extra strap at x=508 in variant 1)
  const straps = v ? [96, 196, 296, 508, 596, 688] : [96, 196, 296, 596, 688];
  for (const sx of straps) {
    line(c, sx, 364, sx, 392, '#d8c9a3', 4);
    c.strokeStyle = '#a63d40'; c.lineWidth = 6; c.beginPath(); c.arc(sx, 406, 13, 0, 7); c.stroke();
  }
  // bench seats + cushions (diff 8)
  for (const [sx, sw] of [[28, 300], [442, 300]]) {
    rr(c, sx, 486, sw, 66, 14); c.fillStyle = '#5c2e35'; c.fill();
    rr(c, sx, 448, sw, 52, 14); c.fillStyle = '#6e3740'; c.fill();
    for (let i = 0; i < 6; i++) circ(c, sx + 28 + i * (sw - 50) / 5, 474, 4, 'rgba(0,0,0,.35)');
  }
  // right cushion pattern
  c.save(); rr(c, 486, 486, 252, 66, 14); c.clip();
  if (v) { for (let i = 0; i < 30; i++) circ(c, 500 + (i % 10) * 25, 500 + ((i / 10) | 0) * 20, 5, '#e8b4b8'); }
  else { for (let i = 0; i < 9; i++) rect(c, 492 + i * 28, 486, 12, 66, '#e8b4b8'); }
  c.restore();
  c.save(); rr(c, 72, 486, 252, 66, 14); c.clip();
  for (let i = 0; i < 9; i++) rect(c, 78 + i * 28, 486, 12, 66, '#8fb6c9');
  c.restore();
  // passengers
  person(c, 150, 420, 1, '#e8b48f', '#31597f', '#3a2a1a');
  if (!v) { // hat (diff 4)
    ell(c, 150, 396, 42, 10, '#24344d'); rr(c, 124, 362, 52, 36, 9); c.fillStyle = '#2e425f'; c.fill();
    rect(c, 124, 388, 52, 9, '#c9862b');
  }
  person(c, 612, 420, 1, '#c98a5f', '#4a7a52', '#14100c');
  ell(c, 612, 452, 26, 9, '#e8b4b8'); rect(c, 626, 452, 13, 34, '#d89aa2'); // scarf
  // middle reader + newspaper (diff 5)
  person(c, 385, 424, 0.92, '#f0c8a0', '#7a4a8a', '#5a3a22');
  c.save(); c.translate(385, 486); c.rotate(-0.03);
  rect(c, -74, -34, 148, 84, '#efe6d0'); rect(c, -74, -34, 148, 84, 'rgba(0,0,0,0)');
  c.strokeStyle = '#b8a888'; c.lineWidth = 2; c.strokeRect(-74, -34, 148, 84);
  text(c, v ? 'THE NOON POST' : 'THE MOON POST', 0, -20, 17, '#26303a', 'center', 800);
  rect(c, -64, -6, 56, 34, '#9fb6c9'); circ(c, -36, 6, 11, '#f7ecc8');
  for (let i = 0; i < 5; i++) { rect(c, 2, -4 + i * 8, 62, 3.4, '#9a8f78'); rect(c, -64, 34 + i * 0, 128, 0, '#000'); }
  for (let i = 0; i < 2; i++) rect(c, -64, 36 + i * 8, 128, 3.4, '#9a8f78');
  c.restore();
  // cat on left seat (diff 9)
  if (!v) cat(c, 252, 524, 0.92, '#6a7284', '#f3ead2');
  // table + cups (diff 6) with rising steam
  ell(c, 385, 562, 118, 20, '#6a4a2c'); rect(c, 378, 562, 14, 44, '#4a3220'); ell(c, 385, 608, 44, 8, '#3a2818');
  const cups = v ? [322, 385, 448] : [322, 385];
  for (const cx of cups) {
    rr(c, cx - 17, 528, 34, 24, 5); c.fillStyle = '#f3ead2'; c.fill(); c.strokeStyle = '#b8a888'; c.lineWidth = 2; c.stroke();
    rect(c, cx - 17, 528, 34, 7, '#6a3a22');
    c.strokeStyle = '#f3ead2'; c.lineWidth = 4; c.beginPath(); c.arc(cx + 21, 540, 8, -1.2, 1.2); c.stroke();
    ell(c, cx, 556, 24, 5, '#d8c9a3');
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2.6; c.beginPath();
    const wob = Math.sin(t * 2.4 + cx) * 4;
    c.moveTo(cx - 5, 522); c.quadraticCurveTo(cx - 5 + wob, 508, cx - 2, 496); c.stroke();
  }
  // scattered details: tickets, book, bag, plant on sill
  rr(c, 52, 540, 52, 34, 4); c.fillStyle = '#c9862b'; c.fill(); text(c, 'TICKET', 78, 557, 11, '#3a2810');
  rr(c, 656, 536, 62, 40, 6); c.fillStyle = '#31597f'; c.fill(); rect(c, 656, 536, 10, 40, '#223f5c');
  text(c, 'ATLAS', 692, 556, 13, '#e8e2d4');
  plant(c, 716, 440, 34, 991); rr(c, 700, 438, 32, 26, 4); c.fillStyle = '#a65a3a'; c.fill();
  plant(c, 54, 440, 30, 992); rr(c, 40, 438, 28, 24, 4); c.fillStyle = '#7a4a8a'; c.fill();
  void R;
}

// ================= Scene 2: Rainy Bookshop window =================
function drawBookshop(c, v, t) {
  grad(c, 0, 0, PW, PH, [[0, '#2c3a52'], [0.7, '#243248'], [1, '#1a2638']]);
  // brick facade
  const R = rng(7202);
  for (let row = 0; row < 22; row++) for (let col = 0; col < 13; col++) {
    const bx = col * 62 + (row % 2) * 31 - 20, by = 96 + row * 22;
    rect(c, bx, by, 58, 18, ['#5c4038', '#66463c', '#543a34', '#6e4c40'][(R() * 4) | 0]);
  }
  rect(c, 0, 0, PW, 96, '#1c2a40');
  // shop sign (diff 0)
  rr(c, 120, 18, 530, 84, 12); c.fillStyle = '#17303f'; c.fill(); c.strokeStyle = '#c9862b'; c.lineWidth = 4; c.stroke();
  text(c, 'MARLOWE', 385, 44, 34, '#ffd76a', 'center', 800);
  text(c, v ? 'BOOKS & SEA · EST. 1962' : 'BOOKS & TEA · EST. 1962', 385, 80, 21, '#bfe3ee');
  for (const lx of [150, 620]) { circ(c, lx, 60, 7, '#ffd76a'); }
  // awning (diff 1: one stripe)
  for (let i = 0; i < 14; i++) {
    const ax = 36 + i * 50;
    c.fillStyle = (i === 3 && v) ? '#3a7a7a' : (i % 2 ? '#e8e2d4' : '#a63d40');
    c.beginPath(); c.moveTo(ax, 118); c.lineTo(ax + 50, 118); c.lineTo(ax + 58, 168); c.lineTo(ax - 8, 168); c.fill();
    circ(c, ax + 25, 168, 25, c.fillStyle);
  }
  rect(c, 28, 112, 714, 10, '#3a2a18');
  // big window with warm interior
  rr(c, 46, 192, 466, 322, 8); c.save(); c.clip();
  grad(c, 46, 192, 466, 322, [[0, '#f7d9a0'], [0.6, '#eebd7e'], [1, '#d99e58']]);
  // bookshelves
  for (const [sy, seed] of [[216, 11], [288, 12], [360, 13]]) {
    bookRow(c, 62, sy, 300, 62, seed, (sy === 288 && v) ? 6 : -1); // diff 2: missing book
    rect(c, 56, sy + 62, 316, 9, '#6a4a2c');
  }
  // ladder, globe, teapot shelf
  line(c, 392, 514, 428, 226, '#8a6a3a', 7); line(c, 436, 514, 462, 226, '#8a6a3a', 7);
  for (let i = 0; i < 7; i++) line(c, 398 + i * 5, 480 - i * 40, 440 + i * 3.4, 480 - i * 40, '#a67c44', 5);
  circ(c, 96, 470, 30, '#7ab5c9'); ell(c, 86, 458, 14, 9, '#4a7a52', 0.6); ell(c, 108, 482, 12, 8, '#4a7a52', -0.5);
  line(c, 96, 500, 96, 514, '#6a4a2c', 6);
  // poster (diff 4)
  rr(c, 292, 216, 80, 92, 4); c.fillStyle = '#26355c'; c.fill(); c.strokeStyle = '#e8e2d4'; c.lineWidth = 3; c.stroke();
  if (v) { circ(c, 332, 252, 19, '#f3ead2'); circ(c, 342, 244, 16, '#26355c'); }
  else { circ(c, 332, 252, 17, '#ffd76a'); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; line(c, 332 + Math.cos(a) * 22, 252 + Math.sin(a) * 22, 332 + Math.cos(a) * 29, 252 + Math.sin(a) * 29, '#ffd76a', 3.4); } }
  text(c, 'READ', 332, 292, 17, '#e8e2d4', 'center', 800);
  // price tag (diff 5)
  c.save(); c.translate(112, 432); c.rotate(-0.16);
  rr(c, -34, -22, 68, 44, 6); c.fillStyle = '#fff6dd'; c.fill(); c.strokeStyle = '#c9862b'; c.lineWidth = 3; c.stroke();
  text(c, v ? '21' : '12', 0, -4, 26, '#a63d40', 'center', 800); text(c, 'signed', 0, 14, 11, '#6a5a44');
  c.restore();
  // hanging OPEN sign (diff 6)
  line(c, 436, 192, 446, 208, '#6a5a44', 3); line(c, 480, 192, 470, 208, '#6a5a44', 3);
  rr(c, 414, 208, 88, 40, 8); c.fillStyle = '#17303f'; c.fill(); c.strokeStyle = '#ffd76a'; c.lineWidth = 3; c.stroke();
  text(c, v ? 'OPEL' : 'OPEN', 458, 229, 22, '#ffd76a', 'center', 800);
  // window cat (diff 3) on a cushion, tail flicks with t
  ell(c, 424, 488, 62, 16, '#7a4a8a'); ell(c, 424, 482, 62, 14, '#8a5a9e');
  if (!v) cat(c, 424, 456, 1.05, '#8a5a34', '#f3e2c8');
  else { rr(c, 392, 452, 64, 26, 5); c.fillStyle = '#31597f'; c.fill(); text(c, 'POEMS', 424, 466, 13, '#e8e2d4'); }
  // string lights across window top (twinkle, same both sides)
  for (let i = 0; i < 12; i++) {
    const lx = 70 + i * 38, ly = 206 + Math.sin(i * 1.1) * 7;
    circ(c, lx, ly, 5, (i + ((t * 2) | 0)) % 3 ? '#ffd76a' : '#ff9e6a');
  }
  // crack in pane (diff 11)
  if (v) {
    c.strokeStyle = 'rgba(240,250,255,.85)'; c.lineWidth = 2;
    for (const [dx, dy] of [[-34, -22], [30, -28], [38, 16], [-26, 30], [4, -40], [-6, 42]]) line(c, 268, 392, 268 + dx, 392 + dy, 'rgba(240,250,255,.85)', 2);
    circ(c, 268, 392, 4, 'rgba(240,250,255,.9)');
  }
  // rain streaks on glass
  const D = rng(555);
  for (let i = 0; i < 34; i++) { const dx = 56 + D() * 446, dy = 200 + D() * 300; line(c, dx, dy, dx - 3, dy + 12 + D() * 16, 'rgba(200,230,255,.4)', 2); }
  c.restore();
  rr(c, 46, 192, 466, 322, 8); c.strokeStyle = '#17303f'; c.lineWidth = 10; c.stroke();
  line(c, 279, 192, 279, 514, '#17303f', 8); line(c, 46, 353, 512, 353, '#17303f', 7);
  // door (diff 7: handle side) + lantern (diff 8)
  rr(c, 556, 196, 150, 352, 8); c.fillStyle = '#1f4a44'; c.fill(); c.strokeStyle = '#122e2a'; c.lineWidth = 6; c.stroke();
  rr(c, 576, 218, 110, 150, 6); c.fillStyle = '#f7d9a0'; c.fill();
  bookRow(c, 584, 250, 94, 52, 21); rect(c, 580, 302, 102, 7, '#6a4a2c');
  bookRow(c, 584, 312, 94, 48, 22);
  line(c, 631, 218, 631, 368, '#1f4a44', 7);
  rr(c, 576, 396, 110, 58, 6); c.strokeStyle = '#2c635b'; c.lineWidth = 5; c.stroke();
  rr(c, 576, 470, 110, 58, 6); c.stroke();
  circ(c, 631, 392, 17, '#2e7d4f'); // wreath
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; circ(c, 631 + Math.cos(a) * 15, 392 + Math.sin(a) * 15, 4.4, i % 2 ? '#c94a4a' : '#57b877'); }
  const hx = v ? 686 : 576 + 0; // handle: left edge vs right edge (marker centred on door)
  circ(c, v ? 688 : 574, 392, 0.1, '#000'); void hx;
  circ(c, v ? 686 : 576, 392, 9, '#ffd76a'); circ(c, v ? 686 : 576, 392, 4, '#c9862b');
  text(c, 'No. 9', 631, 208, 15, '#ffd76a');
  // lantern
  line(c, 528, 150, 528, 166, '#12202c', 4);
  if (!v) { const g = c.createRadialGradient(528, 188, 4, 528, 188, 58); g.addColorStop(0, 'rgba(255,200,110,.55)'); g.addColorStop(1, 'rgba(255,200,110,0)'); c.fillStyle = g; c.fillRect(470, 130, 116, 116); }
  rr(c, 512, 166, 32, 44, 6); c.fillStyle = v ? '#3a4656' : '#ffdf9e'; c.fill(); c.strokeStyle = '#12202c'; c.lineWidth = 4; c.stroke();
  line(c, 528, 166, 528, 210, '#12202c', 3);
  // pavement, puddles, planters (diff 9), umbrella stand (diff 10)
  rect(c, 0, 548, PW, 72, '#263248');
  for (let i = 0; i < 10; i++) line(c, i * 84, 548, i * 84 - 18, 620, 'rgba(255,255,255,.08)', 3);
  for (const [px, pw] of [[180, 150], [470, 190], [660, 120]]) {
    ell(c, px, 588, pw / 2, 13, 'rgba(140,190,230,.34)');
    ell(c, px - pw / 5, 584, pw / 5, 5, 'rgba(255,215,130,.4)');
  }
  rr(c, 56, 552, 132, 40, 8); c.fillStyle = '#4a3220'; c.fill();
  const fl = v ? 9 : 5;
  for (let i = 0; i < fl; i++) {
    const fx = 74 + i * (96 / Math.max(1, fl - 1)), fy = 540 - (i % 3) * 7;
    line(c, fx, 556, fx, fy + 8, '#2e7d4f', 3);
    for (let p = 0; p < 5; p++) { const a = p * Math.PI * 2 / 5; circ(c, fx + Math.cos(a) * 7, fy + Math.sin(a) * 7, 6, ['#e86a8a', '#ffd76a', '#b48ae0'][i % 3]); }
    circ(c, fx, fy, 4.4, '#fff3c8');
  }
  plant(c, 300, 556, 40, 881); rr(c, 282, 552, 36, 34, 5); c.fillStyle = '#a65a3a'; c.fill();
  // umbrella stand
  rr(c, 700, 512, 44, 62, 6); c.fillStyle = '#31597f'; c.fill(); c.strokeStyle = '#1d3852'; c.lineWidth = 3; c.stroke();
  c.fillStyle = v ? '#c9862b' : '#a63d40';
  c.beginPath(); c.moveTo(722, 402); c.quadraticCurveTo(752, 452, 740, 512); c.lineTo(704, 512); c.quadraticCurveTo(694, 452, 722, 402); c.fill();
  line(c, 722, 402, 722, 386, '#d8c9a3', 4);
  c.strokeStyle = '#d8c9a3'; c.lineWidth = 4; c.beginPath(); c.arc(714, 386, 8, Math.PI, 0); c.stroke();
  // falling rain (animated, identical both sides)
  c.strokeStyle = 'rgba(190,220,255,.5)'; c.lineWidth = 2; c.beginPath();
  const RR = rng(999);
  for (let i = 0; i < 90; i++) {
    const rx = (RR() * 820 + t * 60) % 820 - 25, ry = (RR() * 660 + t * 430) % 660 - 20;
    c.moveTo(rx, ry); c.lineTo(rx - 5, ry + 17);
  }
  c.stroke();
}

// ================= Scene 3: Greenhouse at Dawn =================
function drawGreenhouse(c, v, t) {
  grad(c, 0, 0, PW, PH, [[0, '#f9c784'], [0.35, '#f7e3b0'], [0.62, '#cfe8c0'], [1, '#8fbf8a']]);
  // distant hills + trees through glass
  c.fillStyle = 'rgba(90,140,90,.5)'; c.beginPath(); c.moveTo(0, 360);
  for (let i = 0; i <= 8; i++) c.lineTo(i * 97, 330 - Math.sin(i * 1.4) * 42);
  c.lineTo(PW, 420); c.lineTo(0, 420); c.fill();
  const R = rng(7303);
  for (let i = 0; i < 14; i++) { const tx = 20 + R() * 730, ty = 300 + R() * 60; circ(c, tx, ty, 22 + R() * 20, 'rgba(70,125,75,.55)'); rect(c, tx - 3, ty + 16, 6, 34, 'rgba(90,65,40,.6)'); }
  // sun with rays (diff 1)
  const rays = v ? 12 : 8;
  for (let i = 0; i < rays; i++) {
    const a = i * Math.PI * 2 / rays + t * 0.03;
    line(c, 385 + Math.cos(a) * 48, 168 + Math.sin(a) * 48, 385 + Math.cos(a) * 70, 168 + Math.sin(a) * 70, 'rgba(255,170,60,.85)', 6);
  }
  circ(c, 385, 168, 42, '#ffd76a'); circ(c, 385, 168, 34, '#ffe9a8');
  circ(c, 372, 160, 4, '#c9862b'); circ(c, 398, 160, 4, '#c9862b');
  c.strokeStyle = '#c9862b'; c.lineWidth = 3.4; c.beginPath(); c.arc(385, 172, 15, 0.3, Math.PI - 0.3); c.stroke();
  // glass arch panes
  c.strokeStyle = 'rgba(70,110,105,.75)'; c.lineWidth = 5;
  for (let i = 0; i <= 6; i++) { c.beginPath(); c.moveTo(i * 128.3, 620); c.lineTo(i * 128.3, 120); c.quadraticCurveTo(385, -60, 770 - i * 128.3, 120); c.stroke(); }
  for (const py of [128, 238, 348, 458]) line(c, 0, py, PW, py, 'rgba(70,110,105,.55)', 4);
  c.fillStyle = 'rgba(255,255,255,.10)'; c.beginPath();
  c.moveTo(90, 620); c.lineTo(300, 0); c.lineTo(380, 0); c.lineTo(190, 620); c.fill();
  // hanging sign (diff 0)
  line(c, 300, 0, 318, 34, '#5a4632', 4); line(c, 470, 0, 452, 34, '#5a4632', 4);
  rr(c, 262, 34, 246, 50, 10); c.fillStyle = '#2e5c46'; c.fill(); c.strokeStyle = '#e8d9a8'; c.lineWidth = 3.4; c.stroke();
  text(c, v ? '🌿 FERN MOUSE' : '🌿 FERN HOUSE', 385, 60, 26, '#f7ecc8', 'center', 800);
  // hanging baskets (diff 3: right basket missing in variant 1)
  for (const [bx, seed] of [[122, 41], [648, 42]]) {
    if (v && bx === 648) { line(c, bx, 84, bx, 118, '#5a4632', 4); circ(c, bx, 124, 6, '#5a4632'); continue; }
    line(c, bx - 34, 84, bx, 128, '#5a4632', 3.4); line(c, bx + 34, 84, bx, 128, '#5a4632', 3.4);
    plant(c, bx, 138, 52, seed, ['#3f9e63', '#57b877', '#e86a8a', '#2e7d4f']);
    c.fillStyle = '#8a5a34'; c.beginPath(); c.moveTo(bx - 46, 136); c.lineTo(bx + 46, 136); c.lineTo(bx + 30, 172); c.lineTo(bx - 30, 172); c.fill();
    for (let i = 0; i < 6; i++) circ(c, bx - 34 + i * 14, 128 - (i % 2) * 9, 6, ['#e86a8a', '#ffd76a', '#ff9e6a'][i % 3]);
  }
  // bird on a branch (diff 5)
  line(c, 96, 232, 268, 196, '#6a4a2c', 8);
  for (let i = 0; i < 7; i++) leaf(c, 120 + i * 22, 224 - i * 4.4, 30, -0.7 + (i % 3) * 0.5, '#3f9e63');
  if (!v) {
    ell(c, 182, 196, 26, 19, '#4a90c9', -0.25); circ(c, 204, 180, 14, '#5aa5dd');
    ell(c, 178, 202, 15, 10, '#eaf4fb', -0.25);
    c.fillStyle = '#f2a03d'; c.beginPath(); c.moveTo(216, 178); c.lineTo(232, 183); c.lineTo(216, 189); c.fill();
    circ(c, 208, 177, 3, '#16202c');
    c.fillStyle = '#31597f'; c.beginPath(); c.moveTo(158, 204); c.lineTo(128, 226); c.lineTo(164, 216); c.fill();
    line(c, 184, 214, 184, 226, '#8a6a3a', 3); line(c, 194, 213, 194, 224, '#8a6a3a', 3);
  }
  // butterfly (diff 4), wings flap with t
  const flap = 0.55 + Math.abs(Math.sin(t * 7)) * 0.45;
  c.save(); c.translate(522, 262 + Math.sin(t * 1.7) * 7);
  const bc = v ? '#3a9ad9' : '#e86a8a';
  ell(c, -17 * flap, -10, 19 * flap, 13, bc, -0.5); ell(c, 17 * flap, -10, 19 * flap, 13, bc, 0.5);
  ell(c, -14 * flap, 10, 15 * flap, 10, bc, 0.5); ell(c, 14 * flap, 10, 15 * flap, 10, bc, -0.5);
  circ(c, -15 * flap, -11, 4.4, '#fff3c8'); circ(c, 15 * flap, -11, 4.4, '#fff3c8');
  ell(c, 0, 0, 4.6, 17, '#3a2a3a'); circ(c, 0, -18, 6, '#3a2a3a');
  line(c, 0, -22, -11, -34, '#3a2a3a', 2.2); line(c, 0, -22, 11, -34, '#3a2a3a', 2.2);
  c.restore();
  // shelves with pots (diff 2: one pot colour)
  for (const side of [0, 1]) {
    const sx = side ? 516 : 36;
    for (const sy of [352, 452]) {
      rect(c, sx, sy, 218, 11, '#7a5a38'); rect(c, sx + 8, sy + 11, 10, 44, '#5f452a'); rect(c, sx + 200, sy + 11, 10, 44, '#5f452a');
      for (let i = 0; i < 4; i++) {
        const px = sx + 34 + i * 54;
        plant(c, px, sy - 26, 40, 100 + side * 40 + sy + i);
        const potCol = (!side && sy === 352 && i === 2) ? (v ? '#7a4a8a' : '#c95f38') : ['#b56545', '#8a7a4a', '#5f7a6a', '#a65a3a'][i];
        c.fillStyle = potCol; c.beginPath(); c.moveTo(px - 20, sy - 28); c.lineTo(px + 20, sy - 28); c.lineTo(px + 14, sy); c.lineTo(px - 14, sy); c.fill();
        rect(c, px - 22, sy - 34, 44, 9, potCol);
      }
    }
  }
  // monstera (diff 11: leaf holes)
  for (let i = 0; i < 6; i++) {
    const a = -2.4 + i * 0.52, lx = 96 + Math.cos(a) * 8, ly = 512;
    line(c, 96, 540, 96 + Math.sin(a + 1.57) * 56, 512 - Math.cos(i) * 18 - i * 4, '#2e6b42', 5);
    c.save(); c.translate(96 + Math.sin(a + 1.57) * 62, 500 - i * 7); c.rotate(a + 1.2);
    ell(c, 0, 0, 44, 30, i % 2 ? '#2e8a52' : '#35995c');
    if (!v && i === 3) for (const [hx2, hy2] of [[-16, -8], [8, -13], [20, 6], [-4, 12]]) ell(c, hx2, hy2, 7, 4.4, '#cfe8c0', 0.5);
    c.restore(); void lx; void ly;
  }
  rr(c, 62, 536, 68, 52, 7); c.fillStyle = '#31597f'; c.fill(); rect(c, 62, 536, 68, 12, '#e8b4b8');
  // seedling tray + label (diff 10)
  rr(c, 238, 486, 150, 34, 6); c.fillStyle = '#5f452a'; c.fill();
  for (let i = 0; i < 6; i++) { plant(c, 258 + i * 22, 492, 21, 300 + i, ['#57b877', '#7ed492', '#3f9e63']); rect(c, 248 + i * 22, 492, 20, 22, '#3a2c1c'); }
  c.save(); c.translate(302, 462); c.rotate(-0.05);
  rr(c, -46, -17, 92, 34, 5); c.fillStyle = '#fff6dd'; c.fill(); c.strokeStyle = '#b8a888'; c.lineWidth = 2.4; c.stroke();
  text(c, v ? 'BASIN 🌱' : 'BASIL 🌱', 0, 1, 19, '#2e5c46', 'center', 800);
  c.restore(); line(c, 302, 479, 302, 492, '#8a6a3a', 4);
  // thermometer on post (diff 7)
  rect(c, 700, 252, 12, 210, '#7a5a38');
  rr(c, 690, 262, 32, 122, 15); c.fillStyle = '#fffaf0'; c.fill(); c.strokeStyle = '#8a6a3a'; c.lineWidth = 3; c.stroke();
  const lvl = v ? 86 : 46;
  rect(c, 702, 384 - lvl, 8, lvl, '#d64545'); circ(c, 706, 386, 11, '#d64545');
  for (let i = 0; i < 6; i++) line(c, 694, 282 + i * 18, 702, 282 + i * 18, '#8a7a5a', 2.2);
  text(c, '°C', 706, 274, 13, '#6a5a44');
  // watering can (diff 6)
  c.save(); c.translate(385, 542);
  const canCol = v ? '#c9862b' : '#3a9a7a';
  rr(c, -42, -30, 84, 62, 12); c.fillStyle = canCol; c.fill();
  c.strokeStyle = canCol; c.lineWidth = 11; c.beginPath(); c.arc(0, -34, 30, Math.PI, 0); c.stroke();
  line(c, -40, 6, -84, -26, canCol, 13); ell(c, -88, -30, 13, 9, canCol, -0.6);
  line(c, 42, -12, 70, 16, canCol, 10);
  circ(c, 0, 2, 15, 'rgba(255,255,255,.3)'); text(c, '💧', 0, 3, 19, '#fff');
  for (let i = 0; i < 5; i++) circ(c, -96 - (i % 3) * 7, -12 + i * 13 + (t * 40 + i * 9) % 13, 2.8, 'rgba(120,190,240,.85)');
  c.restore();
  // hose coils (diff 9)
  const coils = v ? 4 : 3;
  for (let i = 0; i < coils; i++) {
    c.strokeStyle = i % 2 ? '#2e8a6a' : '#35a07c'; c.lineWidth = 10;
    c.beginPath(); c.ellipse(618, 566 - i * 15, 52 - i * 5, 17, 0, 0, 7); c.stroke();
  }
  line(c, 664, 540, 700, 512, '#35a07c', 9); circ(c, 704, 508, 8, '#c9862b');
  // front flower bed (diff 8)
  rect(c, 0, 584, PW, 36, '#4a3826');
  const fl = v ? 11 : 7;
  for (let i = 0; i < 26; i++) leaf(c, 14 + i * 30, 606, 26, -1.2 + (i % 5) * 0.3, i % 2 ? '#2e7d4f' : '#3f9e63');
  for (let i = 0; i < fl; i++) {
    const fx = 150 + i * (140 / Math.max(1, fl - 1)), fy = 566 - (i % 3) * 8;
    line(c, fx, 592, fx, fy + 8, '#2e7d4f', 3.2);
    for (let p = 0; p < 6; p++) { const a = p * Math.PI / 3; circ(c, fx + Math.cos(a) * 8, fy + Math.sin(a) * 8, 6.6, ['#e86a8a', '#ff9e6a', '#b48ae0', '#ffd76a'][i % 4]); }
    circ(c, fx, fy, 4.6, '#fff3c8');
  }
  // mist drifting (animated, same both sides) + dew sparkles
  for (let i = 0; i < 5; i++) {
    const mx = ((i * 190 + t * 22) % 900) - 70;
    ell(c, mx, 430 + (i % 3) * 52, 96, 17, 'rgba(255,255,255,.16)');
  }
  const S2 = rng(4242);
  for (let i = 0; i < 26; i++) circ(c, S2() * PW, 120 + S2() * 460, 1.8, `rgba(255,255,255,${0.35 + 0.4 * Math.abs(Math.sin(t * 2 + i))})`);
}

const DRAW = [drawTrain, drawBookshop, drawGreenhouse];

export function drawPicture(c, scene, variant, t) {
  c.save();
  rr(c, 0, 0, PW, PH, 18); c.clip();
  DRAW[scene](c, variant, t);
  c.restore();
  rr(c, 0, 0, PW, PH, 18); c.strokeStyle = 'rgba(255,225,170,.85)'; c.lineWidth = 4; c.stroke();
}
