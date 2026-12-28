// Reuse the examples in the private cue, keeping the reveal tied to the spoken words.
// These lines otherwise keep the previous explanation on screen.
const comparisons = {
  cinema: { e05: [0, 1, 2], e08: [0], e10: [0], e17: [0, 1] },
  attic: { e06: [0, 1, 2] },
  library: { e08: [0] },
  fair: { e11: [0] },
};

// Actor cues at specific story beats, never while walking or replacing an authored gesture.
const gestures = {
  bicycle: { l02: 'point', h04: 'think' },
  picnic: { o03: 'point', l05: 'cheer' },
  'lost-property': { l05: 'point' },
  cloakroom: { l06: 'point' },
  choir: { a03: 'wave' },
  radio: { o02: 'think', o05: 'point' },
  cinema: { l03: 'point', l08: 'think' },
  kite: { l05: 'wave', b02: 'point' },
  bakery: { h04: 'point', o04: 'wave' },
  post: { l02: 'point', o03: 'point', l07: 'wave' },
  attic: { a01: 'point', a05: 'point' },
  pool: { mi02: 'cheer', o06: 'think' },
  library: { mx07: 'point' },
  fair: { mi01: 'wave', l01: 'point' },
};

export function stageLesson(scene) {
  for (const act of scene.acts) {
    for (const beat of act.beats) {
      const say = beat.find(step => step.say)?.say;
      const id = say?.id || say;
      const gesture = gestures[scene.world]?.[id];
      const who = scene.lines[id]?.who;
      if (gesture && act.cast.includes(who) && !beat.some(step => step.trig || step.walk || step.run)) {
        beat.unshift({ trig: { [who]: gesture } });
      }
    }
  }
  for (const [id, indexes] of Object.entries(comparisons[scene.world] || {})) {
    const text = scene.lines[id]?.text || '';
    const examples = Array.from(text.matchAll(/\{de:([^}]+)\}/g), m => m[1]);
    if (scene.boards[id] || !indexes.every(i => examples[i])) continue;
    const rows = indexes.map(i => ({ c: [examples[i]], at: examples[i] }));
    scene.boards[id] = { items: [{ rows }] };
  }
}

function groundCast(B, set, ctx) {
  const { dpr, cam } = set.V;
  for (const actor of Object.values(B.A)) {
    if (!actor.show || !actor.clean || actor.key === set.V.remote) continue;
    const foot = set.foot(actor.x, actor.d);
    const z = cam.z * foot.k * dpr;
    ctx.save();
    ctx.setTransform(z, 0, 0, z, foot.x * dpr, foot.y * dpr);
    ctx.fillStyle = '#422d372e';
    ctx.beginPath();
    ctx.ellipse(0, 0, actor.C.kid ? .19 : .26, .045, 0, 0, 2 * Math.PI);
    ctx.fill();
    if (actor.sit && ['radio', 'fair'].includes(B.S.lines?.world)) {
      ctx.fillStyle = '#714d3f';
      for (const x of [-.16, .13]) ctx.fillRect(x, -.37, .045, .37);
      ctx.fillStyle = '#bc855a';
      ctx.fillRect(-.22, -.41, .44, .08);
    }
    ctx.restore();
  }
}

export function layoutPlayer({ B, set }) {
  const { $ } = B;
  const board = document.querySelector('.tafel');
  const play = $('play');
  const syncPlay = () => play.toggleAttribute('data-paused', B.S.paused);
  new MutationObserver(syncPlay).observe(play, { childList: true });
  syncPlay();
  const panel = $('panel'), cap = $('cap'), corner = $('corner');
  // Practice has its own layout and needs the retry and completion messages in the dock.
  const dock = () => {
    const practice = panel.classList.contains('pr');
    const parent = practice ? panel.querySelector('.play-copy') : $('stage');
    if (cap.parentNode !== parent) parent.prepend(cap);
    const controls = practice ? $('stage') : panel;
    if (corner.parentNode !== controls) controls.append(corner);
  };
  new MutationObserver(dock).observe(panel, { attributes: true, attributeFilter: ['class'] });
  dock();

  // Keep the board still when actors walk. Fit its full footprint above the cast,
  // including the rows that are about to appear, without panning across faces.
  const background = $('bg').getContext('2d');
  B.onFrame.push(() => {
    groundCast(B, set, background);
    if (!board.classList.contains('on')) return;
    const { W, H } = set.V;
    const top = Math.min(H * .42, ...B.occupied().map(a => a.y));
    const scale = Math.min(1, (W - 16) / Math.max(1, board.offsetWidth),
      Math.max(1, top - board.offsetTop - 7) / Math.max(1, board.offsetHeight));
    board.style.setProperty('--fit', scale.toFixed(3));
  });
}
