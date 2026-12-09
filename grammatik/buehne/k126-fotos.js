// Chapter 37's illustrated photos. Each drawing is 160 × 100 and contains no lettering.
const TAU = Math.PI * 2;
const C = {
  ink: '#233237', cream: '#fff4d9', paper: '#f8e5bd', skin: '#e5a47c',
  wood: '#845036', navy: '#26394a', shirt: '#e5e1c7', teal: '#457b79',
  deep: '#193b47', red: '#b24e3d', grass: '#588453', blue: '#668fa1',
};

function rect(c, x, y, w, h, fill, r = 0) {
  c.fillStyle = fill;
  if (!r) { c.fillRect(x, y, w, h); return; }
  c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
}
function disc(c, x, y, r, fill) {
  c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
}
function line(c, points, color, width = 1, fill = false) {
  c.beginPath(); points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
  if (fill) { c.closePath(); c.fillStyle = color; c.fill(); return; }
  c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = color; c.lineWidth = width; c.stroke();
}
function oval(c, x, y, rx, ry, fill) {
  c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fill();
}
function card(c, paint) {
  c.save();
  rect(c, 4, 5, 152, 90, '#77674f', 5);
  rect(c, 5, 4, 150, 90, '#fff8df', 4);
  c.beginPath(); c.roundRect(10, 9, 140, 76, 2); c.clip();
  paint();
  c.restore();
}

function clock(c, x, y, r, hours, minutes) {
  disc(c, x, y, r + 2, C.wood); disc(c, x, y, r, C.cream);
  const hand = (angle, length, color, width) => {
    line(c, [[x, y], [x + Math.sin(angle) * length, y - Math.cos(angle) * length]], color, width);
  };
  for (let i = 0; i < 12; i++) {
    const a = TAU * i / 12;
    line(c, [[x + Math.sin(a) * (r - 2), y - Math.cos(a) * (r - 2)],
      [x + Math.sin(a) * (r - 0.8), y - Math.cos(a) * (r - 0.8)]], '#766454', i % 3 ? .6 : 1);
  }
  hand((hours + minutes / 60) * TAU / 12, r * 0.56, C.ink, 1.8);
  hand(minutes * TAU / 60, r * 0.78, C.ink, 1.15); disc(c, x, y, 1.4, C.red);
}

function alarm(c, x, y, t, hour, ringing) {
  const shake = ringing ? Math.sin(t * TAU * 8) * 1.45 : 0;
  const xx = x + shake;
  line(c, [[xx - 11, y + 10], [xx - 15, y + 16]], C.red, 2.7);
  line(c, [[xx + 10, y + 10], [xx + 14, y + 16]], C.red, 2.7);
  disc(c, xx - 12, y - 13, 4.6, C.red); disc(c, xx + 12, y - 13, 4.6, C.red);
  clock(c, xx, y, 12, hour, 0);
  if (ringing) {
    line(c, [[xx - 21, y - 13], [xx - 24, y - 19], [xx - 22, y - 24]], '#f8d579', 1.4);
    line(c, [[xx + 21, y - 13], [xx + 24, y - 19], [xx + 22, y - 24]], '#f8d579', 1.4);
  }
}

function actor(c, x, y, s, opts = {}) {
  const { coat = C.teal, hair = '#58392f', dress = false, flip = false, bend = 0, arms = [-10, 3, 10, 3], stride = 0, cap = false } = opts;
  c.save(); c.translate(x, y); c.scale(flip ? -s : s, s);
  oval(c, 0, 0, 12, 2, 'rgba(26,31,36,.2)');
  line(c, [[-3, -12], [-7 - stride, -1]], C.navy, 3.7);
  line(c, [[4, -12], [7 + stride, -1]], C.navy, 3.7);
  line(c, [[-8 - stride, -1], [-4 - stride, -1]], '#211e20', 3);
  line(c, [[7 + stride, -1], [10 + stride, -1]], '#211e20', 3);
  c.translate(bend, 0);
  line(c, [[-6, -28], [arms[0], -22 + arms[1]]], coat, 4.8);
  line(c, [[6, -28], [arms[2], -22 + arms[3]]], coat, 4.8);
  disc(c, arms[0], -22 + arms[1], 1.9, C.skin); disc(c, arms[2], -22 + arms[3], 1.9, C.skin);
  line(c, [[-5, -31], [5, -31], [dress ? 13 : 7, -12], [dress ? -13 : -7, -12]], coat, 1, true);
  if (dress) for (let j = 0; j < 3; j++) for (let i = -1; i <= 1; i++) {
    disc(c, i * (3.4 + j * 1.1) + 1, -26 + j * 5, 1.2, j % 2 ? C.paper : '#f4ad86');
  }
  disc(c, 0, -36, 6.7, C.skin);
  c.beginPath(); c.arc(0, -37.2, 7, Math.PI, TAU); c.fillStyle = hair; c.fill();
  rect(c, -6.3, -37, 1.9, 3.8, hair);
  disc(c, 2.2, -36.5, 0.7, C.ink); line(c, [[2.2, -33.1], [4, -33.3]], '#743e36', .6);
  if (cap) { rect(c, -7.3, -44, 13, 4.8, C.cream, 1.2); rect(c, -8, -40.8, 16, 2.5, C.cream, .8); }
  c.restore();
}

function attic(c, t, sunday) {
  const daylight = sunday ? '#e6b879' : '#283a52';
  rect(c, 0, 0, 160, 100, sunday ? '#e5c697' : '#4a5365');
  line(c, [[6, 48], [59, 8], [98, 8], [153, 47]], sunday ? '#b88657' : '#354154', 8);
  rect(c, 95, 13, 38, 33, '#694e43', 2);
  rect(c, 98, 16, 32, 27, daylight);
  if (sunday) disc(c, 121, 25, 6, '#ffe2a0'); else {
    disc(c, 120, 26, 6, '#f7e3a7'); disc(c, 123, 23, 5, daylight);
    for (const [x, y] of [[103, 19], [108, 31], [124, 36]]) disc(c, x, y, .8, C.cream);
  }
  line(c, [[113, 16], [113, 43]], '#694e43', 2); line(c, [[98, 30], [129, 30]], '#694e43', 1.4);
  rect(c, 0, 69, 160, 32, sunday ? '#a77854' : '#3f3540');
  rect(c, 12, 45, 6, 36, '#8e5940', 2); rect(c, 17, 67, 86, 8, '#754935', 2);
  rect(c, 17, 62, 85, 8, C.paper, 2); rect(c, 16, 55, 29, 8, C.cream, 4);
  if (sunday) {
    disc(c, 38, 56, 8, C.skin);
    line(c, [[30, 57], [30, 53], [33, 49], [39, 48], [44, 51]], '#5a392c', 3.5);
    line(c, [[39, 55], [42, 56], [44, 55]], '#5a392c', 1);
    rect(c, 43, 55 + Math.cos(t * TAU / 3) * .8, 57, 13, C.teal, 4);
  } else {
    const lift = 1 - Math.cos(t * TAU / 3);
    actor(c, 62 + lift * 3, 78, 1.0, { coat: '#d7cbb0', bend: -3 + 2 * lift, arms: [-11, 4, 11, 2] });
    rect(c, 16, 60, 25, 7, '#81988e', 3);
  }
  rect(c, 115, 69, 26, 14, '#835e44'); rect(c, 111, 66, 33, 4, '#a27754', 2);
  alarm(c, 126, 50, t, sunday ? 9 : 3, !sunday);
}

function pretzel(c, x, y, s, t = 0, dough = false) {
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(0.04 * Math.sin(t));
  const base = dough ? '#c88d54' : '#8e4724', glaze = dough ? '#ecc496' : '#d88d42';
  const rope = () => {
    c.beginPath(); c.moveTo(-12, -7);
    c.bezierCurveTo(-20, -8, -24, -23, -12, -24);
    c.bezierCurveTo(-2, -25, 13, -7, 7, 0);
    c.bezierCurveTo(0, 8, -14, 5, -15, -3);
    c.bezierCurveTo(-16, -12, 6, -26, 16, -22);
    c.bezierCurveTo(26, -17, 17, -6, 12, -7);
  };
  c.lineCap = 'round'; c.lineJoin = 'round'; rope(); c.lineWidth = 7; c.strokeStyle = base; c.stroke();
  c.translate(0, -1.5); rope(); c.lineWidth = 3; c.strokeStyle = glaze; c.stroke();
  if (!dough) for (const [dx, dy, a] of [[-17, -17, .6], [-10, -20, .4], [10, -19, -.2], [17, -13, .9], [1, 3, -.3], [-9, 0, .3]]) {
    c.save(); c.translate(dx, dy); c.rotate(a); rect(c, -.9, -.5, 1.8, 1, C.cream, .3); c.restore();
  }
  c.restore();
}

function bakery(c, t, mode) {
  rect(c, 0, 0, 160, 100, '#d9b88d');
  for (let row = 0; row < 5; row++) for (let j = 0; j < 7; j++) {
    rect(c, j * 25 + 12 * (row % 2), row * 15, 24, 14, (j + row) % 3 ? '#d5ad83' : '#cea17a');
  }
  rect(c, 99, 22, 47, 48, '#77513f', 6);
  rect(c, 104, 28, 37, 39, '#422e29', 4);
  for (let i = 0; i < 3; i++) {
    const f = Math.sin(t * TAU + i * 2);
    line(c, [[111 + i * 9, 63], [115 + i * 9, 52 + f * 4], [123 + i * 7, 64]], i % 2 ? '#eec464' : '#be6832', 1, true);
  }
  actor(c, 42, 81, 1.30, { coat: '#fbefdc', cap: true, hair: mode === 'recipe' ? '#958674' : '#63442e',
    arms: [-8, 13, 21 + Math.sin(t * TAU) * 4, 14] });
  rect(c, 12, 67, 139, 19, '#75492d', 2); rect(c, 12, 62, 139, 11, '#af7850', 2);
  if (mode === 'recipe') {
    rect(c, 51, 52, 36, 14, '#f3dfb7', 2); line(c, [[69, 52], [69, 65]], '#986a43', 1);
    for (let i = 0; i < 3; i++) {
      line(c, [[54, 55 + i * 3], [65 - i, 55 + i * 3]], '#c09a6f', .7);
      line(c, [[72, 55 + i * 3], [83 - i, 55 + i * 3]], '#c09a6f', .7);
    }
  } else {
    pretzel(c, 64, 68, .49, t, mode === 'bake');
    if (mode === 'customers') actor(c, 112, 78, .94, { coat: '#547272', arms: [-19, 4, 12, 2] });
  }
  pretzel(c, 108, 79, .54); pretzel(c, 134, 77, .47);
}

function pitch(c, t, shot) {
  const step = (t % 3) / 3;
  rect(c, 0, 0, 160, 100, '#b5c6b2');
  line(c, [[0, 27], [28, 12], [53, 26], [90, 13], [160, 26]], '#829a7a', 1, true);
  rect(c, 0, 28, 160, 72, '#739660');
  for (let i = 0; i < 4; i++) rect(c, 10 + i * 37, 31, 21, 69, '#81a068');
  if (shot === 'diagram') {
    rect(c, 21, 20, 118, 56, '#53794d', 1);
    line(c, [[27, 24], [133, 24], [133, 72], [27, 72], [27, 24]], '#f4e9c2', 1.5);
    line(c, [[80, 24], [80, 72]], '#f4e9c2', 1.1);
    c.beginPath(); c.arc(80, 48, 11, 0, TAU); c.strokeStyle = '#f4e9c2'; c.lineWidth = 1.2; c.stroke();
    for (const x of [27, 133]) line(c, [[x, 36], [x < 80 ? 42 : 118, 36], [x < 80 ? 42 : 118, 60], [x, 60]], '#f4e9c2');
    rect(c, 39, 77, 82, 4, '#60412b', 1); rect(c, 47, 81, 3, 5, '#60412b'); rect(c, 111, 81, 3, 5, '#60412b');
    return;
  }
  line(c, [[26, 65], [26, 34], [88, 34], [88, 65]], C.cream, 3.6);
  for (let i = 0; i < 7; i++) line(c, [[29 + i * 9, 36], [29 + i * 9, 63]], '#c7d4b9', .7);
  for (let i = 0; i < 4; i++) line(c, [[29, 39 + i * 7], [86, 39 + i * 7]], '#c7d4b9', .7);
  line(c, [[18, 67], [10, 77], [102, 77], [92, 67]], '#f4e9c2', 1.6);
  const save = shot === 'save' ? Math.sin(step * Math.PI) * 12 : 0;
  actor(c, 54 + save, 71 - save * .3, .93, { coat: '#d4994c', arms: [-17, -1 - save / 4, 17, -1 - save / 4], stride: save / 5 });
  actor(c, 114 + Math.sin(step * TAU) * 4, 76, .73, { coat: C.red, stride: 1.5 });
  if (shot === 'penalty') {
    actor(c, 128, 55, .70, { coat: '#2e3234', arms: [-19, -7, 9, 2] });
    const beat = Math.sin(t * TAU * 2) * 1.4;
    line(c, [[129, 29], [137 + beat, 24]], C.cream, 1.3);
    disc(c, 92, 75, 2.1, C.cream); disc(c, 92, 74.5, .7, C.ink);
  } else {
    const bx = shot === 'save' ? 105 - 42 * step : shot === 'final' ? 93 + 31 * step : 112;
    const by = shot === 'save' ? 68 - 19 * Math.sin(step * Math.PI) : 74;
    disc(c, bx, by, 3, C.cream); disc(c, bx, by - .6, 1, C.ink);
    if (shot === 'final') for (let i = 0; i < 8; i++) disc(c, 94 + i * 7, 33 + 2 * Math.sin(i), 2.8, i % 2 ? C.cream : C.red);
  }
}

function hat(c, x, y, s, dusty = false) {
  c.save(); c.translate(x, y); c.scale(s, s);
  rect(c, -9, -3, 18, 7, dusty ? '#766a54' : '#714733', 3);
  rect(c, -9, 2, 18, 2, '#4c3830', 1); oval(c, 0, 5, 14, 3, dusty ? '#8f8065' : '#9a6749');
  if (dusty) for (const [dx, dy] of [[-7, 1], [-4, -2], [6, 2], [9, 5], [-10, 5]]) disc(c, dx, dy, .75, '#c5b697');
  c.restore();
}

function inn(c, t, mode) {
  const now = mode === 'hat';
  rect(c, 0, 0, 160, 100, now ? '#e0c29c' : '#b88d64');
  rect(c, 0, 63, 160, 37, '#85563e');
  for (let i = 0; i < 6; i++) line(c, [[i * 29, 66], [i * 34 - 14, 100]], '#98694b', 1);
  rect(c, 121, 19, 27, 49, '#633f32', 3);
  rect(c, 126, 24, 17, 37, '#825945', 2); disc(c, 139, 49, 1.5, C.paper);
  line(c, [[113, 35], [113, 39], [109, 41]], '#5e5141', 2.4);
  hat(c, 109, 43, .72, now);
  clock(c, 83, 27, 10.5, 22, 0);
  if (now) {
    line(c, [[110, 52], [117, 56], [119, 54]], '#ad946f', .55);
    return;
  }
  rect(c, 8, 52, 61, 8, '#5d453b', 2);
  for (let i = 0; i < 3; i++) {
    actor(c, 20 + i * 18, 52, .64, { coat: '#4a5c56', arms: [-8, 2, 7, 1] });
    if (i === 1) rect(c, 34, 37, 10, 8, '#944c34', 2);
    if (i === 2) oval(c, 58, 45, 6, 4, '#c69453');
  }
  const swing = Math.sin(t * TAU / 1.5);
  if (mode === 'door') {
    actor(c, 136, 74, .98, { coat: C.teal, arms: [-16, 4, 18, -7] });
    hat(c, 40, 32, .60);
  } else if (mode === 'exit' && t % 3 > 1.18) {
    const stride = 3 + swing * 2;
    actor(c, 79 + Math.min(70, (t % 3 - 1.18) * 49), 76, 1.01, { coat: C.teal, stride, arms: [-13, 5, 15, -2] });
  } else {
    actor(c, 77 + swing * 5, 76, .95, { coat: C.teal, arms: [-12, -4, 17, -8], stride: swing * 2 });
    actor(c, 100 + swing * 5, 78, .89, { coat: '#b65358', dress: true, flip: true, arms: [-12, -3, 17, -8], stride: -swing * 2 });
  }
}

function television(c, t) {
  rect(c, 0, 0, 160, 100, '#98765f'); rect(c, 0, 67, 160, 25, '#694f40');
  rect(c, 39, 25, 90, 49, '#573f35', 8); rect(c, 45, 30, 62, 35, '#332e32', 6);
  line(c, [[74, 25], [61, 12]], '#4c4040'); line(c, [[74, 25], [89, 12]], '#4c4040');
  rect(c, 49, 34, 54, 27, '#adbaaa', 5); rect(c, 50, 43, 52, 16, '#708476', 2);
  line(c, [[53, 56], [67, 48], [91, 48], [101, 57]], '#e5e6cf', 1);
  const dx = Math.sin(t * TAU / 3) * 7;
  disc(c, 76 + dx, 48, 2.6, '#393d3f'); disc(c, 76 + dx, 53, 1.5, '#454749');
  disc(c, 83 + dx * 1.5, 54, 1.7, '#edeedc');
  disc(c, 118, 38, 3, '#d0a574'); disc(c, 118, 47, 3, '#c29568');
  for (let i = 0; i < 4; i++) rect(c, 113, 54 + i * 2, 9, .8, '#2f2727');
  disc(c, 23, 66, 8, '#573c33'); rect(c, 16, 72, 19, 15, C.teal, 5);
  disc(c, 141, 67, 8, '#663f2a'); rect(c, 133, 72, 20, 15, C.red, 5);
}

function band(c, t) {
  rect(c, 0, 0, 160, 100, '#aa815f');
  rect(c, 15, 56, 130, 29, '#885545', 2);
  for (let i = 0; i < 5; i++) disc(c, 29 + i * 24, 19 + (i % 2) * 3, 2.8, '#ffe1a0');
  for (let i = 0; i < 3; i++) actor(c, 40 + i * 40, 69, 1.02, { coat: '#4b635d', arms: [-9, 4, 11 + Math.sin(t * TAU) * 3, 3] });
  oval(c, 47, 51, 9, 7, '#a26036'); line(c, [[50, 52], [62, 45]], '#674534', 3.5);
  rect(c, 70, 46, 21, 12, '#9d4633', 2); for (let i = 0; i < 5; i++) rect(c, 77 + i * 1.8, 48, .7, 8, '#e6c39b');
  oval(c, 123, 60, 12, 9, '#d5ba88'); line(c, [[113, 56], [121, 48]], C.wood, 1.6);
}

function map(c) {
  rect(c, 0, 0, 160, 100, '#dde1bd');
  line(c, [[47, 13], [72, 15], [81, 23], [97, 31], [91, 46], [99, 53], [89, 69], [72, 64], [59, 69], [45, 59], [50, 49], [37, 39], [44, 32]], '#8eaa80', 1, true);
  line(c, [[71, 39], [86, 45], [95, 55], [87, 68], [72, 62], [64, 53]], '#bc7141', 1, true);
  line(c, [[61, 69], [86, 64], [101, 62], [117, 55], [132, 61], [126, 74], [101, 76], [90, 79], [71, 76]], '#bc7141', 1, true);
  line(c, [[64, 68], [84, 64], [93, 62], [105, 61]], '#f5dfb7', 2);
  for (const [x, y] of [[76, 53], [104, 70]]) { disc(c, x, y, 3, C.red); disc(c, x, y, 1.1, C.cream); }
}

function journey(c, t, bus) {
  rect(c, 0, 0, 160, 100, '#abc1ba');
  line(c, [[0, 61], [38, 27], [59, 49], [83, 22], [115, 54], [153, 33], [160, 52], [160, 100], [0, 100]], '#7d9b82', 1, true);
  rect(c, 0, 69, 160, 26, '#7b6354');
  for (let i = 0; i < 7; i++) rect(c, i * 25, 79, 15, 1.5, '#e4d0a3');
  if (bus) {
    const x = 38 + (t % 3) * 24;
    rect(c, x, 47, 47, 26, '#b7643f', 5); rect(c, x + 3, 52, 41, 11, '#e9d7b4', 2);
    for (let i = 0; i < 3; i++) rect(c, x + 7 + i * 12, 53, 8, 8, '#5e7c7c');
    disc(c, x + 10, 73, 4.5, C.ink); disc(c, x + 37, 73, 4.5, C.ink);
  } else {
    actor(c, 62 + t % 3 * 6, 77, .96, { coat: C.teal, stride: Math.sin(t * TAU * 2) * 2 });
    rect(c, 73 + t % 3 * 6, 59, 13, 11, C.wood, 2);
    line(c, [[78 + t % 3 * 6, 58], [78 + t % 3 * 6, 56], [83 + t % 3 * 6, 56]], C.wood, 1.5);
  }
}

function desk(c, t, language) {
  rect(c, 0, 0, 160, 100, language ? '#a0b699' : '#c3af8f');
  actor(c, 48, 77, 1.30, { coat: language ? '#887194' : C.teal, arms: [-6, 9, 15, 9] });
  rect(c, 13, 64, 136, 22, '#9c6e49', 2);
  if (language) {
    rect(c, 77, 36, 49, 31, '#594533', 2);
    c.save(); c.beginPath(); c.rect(81, 39, 41, 25); c.clip();
    rect(c, 81, 39, 41, 25, '#284b73');
    line(c, [[81, 39], [122, 64]], '#f0e0c7', 5);
    line(c, [[122, 39], [81, 64]], '#f0e0c7', 5);
    line(c, [[81, 39], [122, 64]], '#a84d42', 1.4);
    line(c, [[122, 39], [81, 64]], '#a84d42', 1.4);
    rect(c, 97, 39, 9, 25, '#f0e0c7'); rect(c, 81, 47, 41, 9, '#f0e0c7');
    rect(c, 99, 39, 5, 25, '#a84d42'); rect(c, 81, 49, 41, 5, '#a84d42');
    c.restore();
  } else {
    rect(c, 75, 43, 38, 22, '#3b5257', 3); rect(c, 79, 46, 30, 15, '#9fc2bd', 2);
    for (let i = 0; i < 3; i++) rect(c, 81, 49 + 4 * i, 20 + Math.sin(t * TAU / 3 + i) * 4, 1, '#4f7780');
    line(c, [[76, 64], [112, 64], [118, 69], [69, 69]], '#5e737a', 1, true);
    rect(c, 123, 56, 12, 13, C.cream, 2);
  }
}

function stack(c) {
  rect(c, 0, 0, 160, 100, '#99a282');
  line(c, [[37, 50], [118, 44], [137, 59], [55, 68]], '#765840', 1, true);
  for (const [x, y, a] of [[47, 29, -.17], [63, 26, .07], [79, 29, .21]]) {
    c.save(); c.translate(x, y); c.rotate(a);
    rect(c, 0, 0, 36, 30, C.cream, 2); rect(c, 3, 3, 30, 21, '#a1a18e', 1); c.restore();
  }
  line(c, [[37, 50], [56, 64], [56, 82], [37, 67]], '#8d6949', 1, true);
  line(c, [[56, 64], [137, 54], [137, 72], [56, 82]], '#ae895e', 1, true);
}

export const FOTOS = {
  werktag: (c, t) => card(c, () => attic(c, t, false)),
  sonntag: (c, t) => card(c, () => attic(c, t, true)),
  backstube: (c, t) => card(c, () => bakery(c, t, 'bake')),
  rezept: (c, t) => card(c, () => bakery(c, t, 'recipe')),
  kunden: (c, t) => card(c, () => bakery(c, t, 'customers')),
  spielfeld: (c, t) => card(c, () => pitch(c, t, 'diagram')),
  torwart: (c, t) => card(c, () => pitch(c, t, 'keeper')),
  parade: (c, t) => card(c, () => pitch(c, t, 'save')),
  endspiel: (c, t) => card(c, () => pitch(c, t, 'final')),
  elfmeter: (c, t) => card(c, () => pitch(c, t, 'penalty')),
  tanz: (c, t) => card(c, () => inn(c, t, 'dance')),
  tanzschluss: (c, t) => card(c, () => inn(c, t, 'exit')),
  tuer: (c, t) => card(c, () => inn(c, t, 'door')),
  hut: (c, t) => card(c, () => inn(c, t, 'hat')),
  band: (c, t) => card(c, () => band(c, t)),
  fernsehen: (c, t) => card(c, () => television(c, t)),
  reise: (c, t) => card(c, () => journey(c, t, false)),
  bus: (c, t) => card(c, () => journey(c, t, true)),
  sueden: (c) => card(c, () => map(c)),
  buero: (c, t) => card(c, () => desk(c, t, false)),
  englisch: (c, t) => card(c, () => desk(c, t, true)),
  vorrat: (c) => card(c, () => stack(c)),
};
