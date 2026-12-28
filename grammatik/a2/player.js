// Keep the shared player's buttons, shortcuts, feedback and seek behaviour.
export function setupPlayer({ B, S }, film) {
  const { $ } = B;
  B.sayHooks.push((who, id) => {
    const board = S.lines.boards?.[id];
    if (board !== undefined || who !== 'narrator') B.set.V.boardOn = !!board;
  });
  B.resetHooks.push(() => { B.set.V.boardOn = false; });
  const start = $('start');
  $('goWatch').textContent = $('goWatch').textContent.replace(/^▶\s*/, '');
  const panel = $('panel'), corner = $('corner');
  const syncStart = () => { panel.hidden = start.style.display !== 'none'; };
  new MutationObserver(syncStart).observe(start, { attributes:true, attributeFilter:['style'] });
  syncStart();
  const scene = document.createElement('span');
  scene.id = 'scene-name';
  $('next').after(scene);
  const series = document.createElement('div');
  series.className = 'series';
  series.textContent = 'A2  /  Grammar     ·     ' + film.chapter;
  document.querySelector('#start h2').before(series);
  // In practice the transport becomes the answer dock. Return the utility
  // buttons to the stage so they don't compete with the learner's input.
  const dock = () => {
    if (panel.classList.contains('pr')) $('stage').append(corner);
    else $('try').before(corner);
  };
  dock();
  new MutationObserver(dock).observe(panel, { attributes: true, attributeFilter: ['class'] });
  let segment, line, fill = -1;
  const update = () => {
    const current = document.querySelector('#dots .on');
    scene.textContent = current ? current.title : film.title;
    segment = current;
    $('play').classList.toggle('resume', S.paused || S.mode === 'idle');
  };
  const observer = new MutationObserver(update);
  observer.observe($('dots'), { subtree: true, attributes: true, attributeFilter: ['aria-current'] });
  observer.observe($('play'), { childList: true });
  update();

  // Each act is a seek target. Fill its bar using recorded durations
  // so the long explanations and short replies advance at the same rate.
  B.sayHooks.push((_, id) => {
    line = null;
    if (S.mode !== 'watch') return;
    const ids = S.lines.acts[S.scene].beats.flat().map(s => s.say).filter(Boolean);
    const index = ids.indexOf(id);
    if (index < 0) return;
    const lengths = ids.map(k => S.lines.lines[k]?.seconds || 1);
    const sum = values => values.reduce((a, b) => a + b, 0);
    line = { id, before:sum(lengths.slice(0, index)), length:lengths[index], total:sum(lengths) };
    fill = -1;
  });
  B.resetHooks.push(() => { line = null; });
  B.onFrame.push(() => {
    if (!segment || !line || S.line?.id !== line.id || S.mode !== 'watch') return;
    const audio = S.line.au;
    const elapsed = audio?.duration ? audio.currentTime / audio.duration : B.progress();
    const next = Math.round(100 * (line.before + line.length * elapsed) / line.total);
    if (next === fill) return;
    fill = next;
    segment.style.setProperty('--progress', fill + '%');
  });

  // All A2 boards consist of text rows. Keep them centred above the cast,
  // including after a rotation or when a long German line wraps.
  const board = document.querySelector('.tafel');
  const fitBoard = () => {
    if (!board.offsetHeight) return;
    const { H, W, gy, cam } = B.set.V;
    const headroom = Math.max(H * .25, gy - 2.04 * cam.z) - board.offsetTop - 8;
    const scale = Math.min(1, headroom / board.offsetHeight, (W - 20) / board.scrollWidth);
    board.style.setProperty('--fit', String(Math.max(.1, scale)));
  };
  const sizes = new ResizeObserver(fitBoard);
  sizes.observe(board);
  sizes.observe($('stage'));
}
