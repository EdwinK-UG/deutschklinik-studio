/* k125 · Lena's kitchen. Origins are in metres, with the ground line at y = 0. */
export const SPOTS = {
  window: -1.44, windowSill: 1.49, table: -0.48, tabletop: 0.91, tableDepth: -0.56,
  sofa: 2.72, sofaDepth: -0.44, board: 0.77,
};
export const WORLD = [-9, 9];
export const STATE = { night: 0, clues: 0, clock: 1, thread: 0 };
const TAU = 2 * Math.PI;

function rect(c, x, y, w, h, r, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}

export function createLenaKueche(bg, fg) {
  const V = { W: 1, H: 1, dpr: 1, gy: 0, cam: { x: 0, z: 100 }, ...STATE };
  const m = (v) => v * V.cam.z;
  const X = (x) => V.W / 2 + m(x - V.cam.x);
  const Y = (y) => V.gy - m(y);
  const Yd = (d) => V.gy + m(d < 0 ? 1.05 * Math.max(-1, d / 2.6) : 0.55 * d);
  const box = (c, x, top, w, h, color, r = 0) => rect(c, X(x), Y(top), m(w), m(h), m(r), color);
  function size(W, H, dpr) {
    Object.assign(V, { W, H, dpr });
    for (const canvas of [bg, fg]) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); }
  }
  function setCam(x, z, ty = 0) {
    Object.assign(V.cam, { x, z });
    V.gy = V.H * 0.8 + ty * z;
  }
  function room(c) {
    c.fillStyle = '#b9cdc6';
    c.fillRect(0, 0, V.W, Y(0.68) + 1);
    c.fillStyle = '#e8e2d4';
    c.fillRect(0, 0, V.W, Y(1.65));
    c.fillStyle = '#d3ddd3';
    c.fillRect(0, Y(0.81), V.W, m(0.14));
    c.fillStyle = '#f5ede2';
    c.fillRect(0, Y(2.74), V.W, m(0.09));
    c.strokeStyle = '#afc2bb';
    c.lineWidth = 1;
    for (let x = -9; x < 9; x += 0.34) {
      c.beginPath(); c.moveTo(X(x), Y(1.64)); c.lineTo(X(x), Y(0.81)); c.stroke();
    }
    box(c, 2.08, 2.49, 1.92, 1.87, '#d3aa82', 0.21);
    box(c, 2.18, 2.39, 1.72, 1.75, '#9a826e', 0.16);
    box(c, 2.24, 2.32, 1.60, 1.67, '#c6a99a', 0.13);
    box(c, -4.56, 2.36, 1.28, 1.72, '#f0e7d9', 0.09);
    box(c, -4.41, 2.20, 0.98, 1.50, '#99aaa6', 0.06);
  }
  function floor(c) {
    c.fillStyle = '#d8b593';
    c.fillRect(0, Y(0.68), V.W, Math.max(0, V.H - Y(0.68)));
    c.strokeStyle = '#c3a383'; c.lineWidth = 1;
    for (let x = -10; x < 10; x += 0.51) {
      c.beginPath(); c.moveTo(X(x), Y(0.68)); c.lineTo(X(x * 1.45), V.H); c.stroke();
    }
    for (const y of [0.46, 0.18, -0.18, -0.64]) {
      c.beginPath(); c.moveTo(0, Y(y)); c.lineTo(V.W, Y(y)); c.stroke();
    }
  }
  function windowGlass(c, dark = false) {
    const x = SPOTS.window - 0.58;
    box(c, x, 2.60, 1.16, 1.15, dark ? '#263f58' : '#aed9eb');
    box(c, x + 0.05, 1.87, 1.06, 0.39, dark ? '#53667b' : '#c6a48f');
    for (const dx of [0.12, 0.34, 0.69, 0.88]) {
      box(c, x + dx, 1.78, 0.11, 0.15, dark ? '#f4c774' : '#e8ecdf');
    }
    box(c, x + 0.54, 2.60, 0.06, 1.15, '#e9e3cf');
    box(c, x, 2.23, 1.16, 0.05, '#e9e3cf');
  }
  function dayWindow(c) {
    box(c, SPOTS.window - 0.66, 2.68, 1.32, 1.28, '#f7efe0', 0.045);
    windowGlass(c);
    // An angled open casement.
    c.fillStyle = '#e9eee6'; c.strokeStyle = '#fcf5e4'; c.lineWidth = m(0.045);
    c.beginPath(); c.moveTo(X(-1.43), Y(2.58)); c.lineTo(X(-1.12), Y(2.43));
    c.lineTo(X(-1.12), Y(1.56)); c.lineTo(X(-1.43), Y(1.48)); c.closePath(); c.stroke();
    const sill = SPOTS.windowSill;
    box(c, SPOTS.window - 0.75, sill + 0.025, 1.50, 0.10, '#ae9880', 0.022);
    box(c, SPOTS.window - 0.76, sill + 0.035, 1.52, 0.049, '#fff4dc', 0.018);
  }
  function nightWindow(c) { windowGlass(c, true); }
  function curtain(c, t) {
    const flutter = 0.15 + 0.10 * Math.sin(t * Math.PI);
    c.fillStyle = 'rgba(251,248,238,.88)'; c.beginPath();
    c.moveTo(X(-2.14), Y(2.72)); c.lineTo(X(-1.78), Y(2.72));
    c.bezierCurveTo(X(-1.91), Y(2.27), X(-1.70 + flutter), Y(1.20), X(-1.95 + flutter), Y(0.72));
    c.quadraticCurveTo(X(-2.12), Y(0.63), X(-2.37), Y(0.72));
    c.bezierCurveTo(X(-2.13), Y(1.18), X(-2.20), Y(2.25), X(-2.14), Y(2.72)); c.fill();
    c.strokeStyle = 'rgba(151,138,114,.24)'; c.lineWidth = m(0.016);
    c.beginPath(); c.moveTo(X(-2.02), Y(2.68)); c.quadraticCurveTo(X(-2.13 + flutter), Y(1.65), X(-2.26), Y(0.73)); c.stroke();
  }
  function furniture(c) {
    const board = SPOTS.board;
    box(c, board - 1.16, 2.52, 2.32, 1.23, '#7d573d', 0.045);
    box(c, board - 1.10, 2.46, 2.20, 1.11, '#cdab81', 0.025);
    box(c, board - 1.0, 2.36, 2.0, 0.15, '#e8d3ab', 0.02);
    c.font = `600 ${m(0.095)}px system-ui, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#583d30';
    for (const [dx, text] of [[-0.68, 'gestern Abend'], [0, 'Nacht'], [0.68, 'heute Morgen']]) {
      c.fillText(text, X(board + dx), Y(2.285));
    }
    box(c, board - 0.91, 2.214, 1.82, 0.018, '#795b44', 0.008);
    for (const x of [board - 0.89, board, board + 0.89]) box(c, x - 0.025, 2.226, .05, .035, '#775441', .02);
    const surface = foot(SPOTS.table, SPOTS.tableDepth);
    const tableY = (V.gy - surface.y) / V.cam.z + SPOTS.tabletop * surface.k;
    const table = SPOTS.table;
    for (const x of [table - 0.52, table + 0.64]) box(c, x, tableY - 0.02, 0.068, 0.69, '#876144', 0.012);
    for (const x of [table - 0.69, table + 0.53]) {
      box(c, x, tableY - 0.09, 0.09, 0.78, '#785239', 0.012);
      box(c, x + 0.015, tableY - 0.10, 0.022, 0.72, '#996c48', 0.006);
    }
    box(c, table - 0.82, tableY - 0.045, 1.64, 0.109, '#8e6448', 0.022);
    c.fillStyle = '#c49869'; c.beginPath();
    c.moveTo(X(table - 0.69), Y(tableY + 0.10)); c.lineTo(X(table + 0.87), Y(tableY + 0.10));
    c.lineTo(X(table + 0.81), Y(tableY - 0.049)); c.lineTo(X(table - 0.82), Y(tableY - 0.049)); c.closePath(); c.fill();
    c.strokeStyle = '#ab7c52'; c.lineWidth = m(0.007);
    for (const dy of [0.021, 0.064]) {
      c.beginPath(); c.moveTo(X(table - 0.67), Y(tableY + dy));
      c.bezierCurveTo(X(table - 0.11), Y(tableY + dy - 0.013), X(table + 0.3), Y(tableY + dy + 0.024), X(table + 0.79), Y(tableY + dy)); c.stroke();
    }
    // The foreground chair shares Opa's depth when he sits to tell his story.
    const chairX = 1.30, chairY = (V.gy - Yd(0.94)) / V.cam.z;
    box(c, chairX - 0.26, chairY + 0.94, 0.48, 0.29, '#947154', 0.045);
    for (const x of [chairX - 0.24, chairX + 0.15]) box(c, x, chairY + 0.79, 0.052, 0.79, '#846248', 0.016);
    box(c, chairX - 0.29, chairY + 0.53, 0.55, 0.076, '#a27956', 0.025);
    const sofa = SPOTS.sofa, sofaY = (V.gy - Yd(SPOTS.sofaDepth)) / V.cam.z;
    box(c, sofa - 0.50, sofaY + 0.84, 1.36, 0.73, '#856b64', 0.10);
    box(c, sofa - 0.56, sofaY + 0.46, 1.46, 0.38, '#9b7a70', 0.09);
    box(c, sofa - 0.37, sofaY + 0.57, 0.38, 0.21, '#dfbe91', 0.05);
    box(c, -3.22, 2.10, 0.93, 0.075, '#97684c', 0.025);
    for (const [x, color] of [[-3.15, '#e6d8bb'], [-2.89, '#506e83'], [-2.64, '#e7c2ab']]) {
      box(c, x, 2.25, 0.17, 0.16, color, 0.03);
    }
  }
  function clock(c) {
    const x = SPOTS.board + 0.89 * (2 * V.clock - 1);
    c.fillStyle = '#a93636'; c.beginPath(); c.arc(X(x), Y(2.205), m(.036), 0, TAU); c.fill();
  }
  function evidence(c) {
    const count = Math.round(V.clues * 10), center = SPOTS.board;
    const clueAt = (i) => ({ x: center - 0.88 + i % 5 * 0.37, y: i < 5 ? 2.04 : 1.67 });
    if (count) {
      c.strokeStyle = '#a84943'; c.lineWidth = m(0.018);
      for (let i = 1; i < count; i++) {
        const a = clueAt(i);
        c.beginPath(); c.moveTo(X(center - 0.88), Y(2.04)); c.lineTo(X(a.x), Y(a.y)); c.stroke();
      }
    }
    for (let i = 0; i < count; i++) {
      const a = clueAt(i), cream = i % 2 ? '#fff5d9' : '#f5e6bf';
      box(c, a.x - 0.14, a.y + 0.13, 0.28, 0.24, cream, 0.02);
      box(c, a.x - 0.085, a.y + 0.027, 0.16, 0.014, '#887867');
      box(c, a.x - 0.085, a.y - 0.034, 0.11, 0.014, '#a7977f');
      box(c, a.x - 0.02, a.y + 0.146, 0.04, 0.04, '#9c4038', 0.01);
    }
  }
  function brokenThread(c) {
    const x = SPOTS.board + 0.57;
    c.strokeStyle = '#a84943'; c.lineWidth = m(0.022);
    for (const [[x1, y1], [x2, y2]] of [[[-0.85, 2.02], [-0.20, 1.80]], [[0.13, 1.94], [0.34, 2.05]]]) {
      c.beginPath(); c.moveTo(X(x + x1), Y(y1)); c.lineTo(X(x + x2), Y(y2)); c.stroke();
    }
  }
  function draw(t) {
    const c = bg.getContext('2d'), f = fg.getContext('2d');
    c.setTransform(V.dpr, 0, 0, V.dpr, 0, 0);
    f.setTransform(V.dpr, 0, 0, V.dpr, 0, 0);
    c.clearRect(0, 0, V.W, V.H); f.clearRect(0, 0, V.W, V.H);
    room(c); dayWindow(c);
    if (V.night > 0) { c.globalAlpha = V.night; nightWindow(c); c.globalAlpha = 1; }
    curtain(c, t); floor(c); furniture(c);
    if (V.thread > 0) { c.globalAlpha = V.thread; brokenThread(c); c.globalAlpha = 1; }
    evidence(c); clock(c);
  }
  function foot(x, d = 0) {
    return { x: X(x), y: Yd(d), k: 1 + Math.min(0, d) * 0.06 };
  }
  return { V, size, setCam, draw, foot, toWorld: (x) => V.cam.x + (x - V.W / 2) / V.cam.z };
}
