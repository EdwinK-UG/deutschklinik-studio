// The animation is one worked example. The original lab retains the full set,
// its own selections, feedback and practice. No global chapter/player state.
const ui = {
  scene: ['Szene', 'Scene', 'Scène', 'Onyesho'],
  more: ['Alle Beispiele', 'All examples', 'Tous les exemples', 'Mifano yote'],
  replay: ['Wiederholen', 'Replay', 'Rejouer', 'Rudia'],
  progress: ['Zeitpunkt', 'Position', 'Position', 'Muda'],
  play: ['Abspielen', 'Play', 'Lire', 'Cheza'],
  pause: ['Pause', 'Pause', 'Pause', 'Sitisha'],
  hear: ['Anhören', 'Listen', 'Écouter', 'Sikiliza'],
  start: ['Anfang', 'Start', 'Début', 'Mwanzo'],
  middle: ['Mitte', 'Middle', 'Milieu', 'Katikati'],
  end: ['Ende', 'End', 'Fin', 'Mwisho'],
  target: ['Hierhin!', 'Here!', 'Ici !', 'Hapa!'],
}
const icon = (path) => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + path + '"/></svg>'
const version = new URL(import.meta.url).search
const resource = (path) => new URL(path + version, import.meta.url).href
const plain = (text) => text.replace(/[~\[\]]/g, '')
async function loadFrames(story, win, signal) {
  const frames = {}
  await Promise.all(
    Object.entries(story.packs).map(async ([name, pack]) => {
      let urls
      if (pack === 'role') urls = [resource('../../../assets/grammar/roles/' + name + '.webp')]
      else {
        const response = await win.fetch(resource('./frames/' + pack + '.json'), { signal })
        if (!response.ok) throw Error('Animation unavailable')
        urls = await response.json()
      }
      frames[name] = await Promise.all(
        urls.map(async (src) => {
          if (!src || signal.aborted) return null
          const image = new win.Image()
          image.src = src
          await image.decode()
          return image
        }),
      )
    }),
  )
  return frames
}

export async function mount(page, { n, level, lang = 'de', openLab, feedback }) {
  const doc = page.ownerDocument,
    win = doc.defaultView
  const section = page.querySelector('#grs-v')
  const lab = section?.querySelector(n === 1 ? '.pp-scene' : '.a1-lab[data-lesson="' + n + '"]')
  if (!lab || !page.isConnected || section.querySelector('.vs-shell')) return openLab()
  const { stories } = await import(resource('./catalog.mjs'))
  const story = stories.get(n)
  if (!page.isConnected) return
  if (!story || story.level !== level) return openLab()

  const language = Math.max(0, ['de', 'en', 'fr', 'sw'].indexOf(lang))
  const tr = (key) => ui[key][language]
  const shell = doc.createElement('div')
  shell.className = 'vs-shell'
  shell.id = 'grs-story'
  shell.dataset.story = String(n)
  shell.lang = lang
  shell.innerHTML = `
  <div class="vs-tabs">
   <button type="button" aria-pressed="true">${tr('scene')}</button>
   <button type="button" aria-pressed="false">${tr('more')}</button>
  </div>
  <div class="vs-content">
   <div class="vs-stage">
    <canvas role="img" width="1200" height="600" lang="de"></canvas>
    <button type="button" class="vs-target" hidden>${tr('target')}</button>
   </div>
   <div class="vs-sentence"><span lang="de" aria-live="polite" aria-atomic="true"></span>
    <button type="button" class="gr-say" data-say="" aria-label="${tr('hear')}">${icon('M3 9h4l6-6v18l-6-6H3z M16 8q4 4 0 8 M19 5q7 7 0 14')}</button>
   </div>
   <div class="vs-tools">
    <button type="button" class="vs-play"></button>
    <input type="range" min="0" max="1000" value="0" aria-label="${tr('progress')}">
    <button type="button" class="vs-repeat">${icon('M4 4v6h6 M4 10a8 8 0 1 1 1 7')}${tr('replay')}</button>
   </div>
   <div class="vs-steps">${['start', 'middle', 'end'].map((key) => '<button type="button">' + tr(key) + '</button>').join('')}</div>
   <div class="vs-options" lang="de"></div><p class="vs-tip" lang="de"></p>
  </div>`
  const find = (s) => shell.querySelector(s)
  const canvas = find('canvas'),
    ctx = canvas.getContext('2d', { alpha: false })
  if (!ctx) return openLab()
  const [sceneButton, moreButton] = shell.querySelectorAll('.vs-tabs button')
  const content = find('.vs-content'),
    bar = find('input'),
    play = find('.vs-play'),
    target = find('.vs-target')
  const phrase = find('.vs-sentence span'),
    tip = find('.vs-tip'),
    listen = find('[data-say]'),
    choices = find('.vs-options')
  const intro = page.querySelector('.pp-start[href="#grs-x"]')
  const motion = win.matchMedia('(prefers-reduced-motion: reduce)')
  const abort = new win.AbortController(),
    { signal } = abort
  let active = false,
    loaded = false,
    visible = false,
    playing = false,
    waiting = n === 36
  let draw,
    frame,
    observer,
    time = 0,
    last = 0,
    mode = story.initial,
    lastText = null
  const variant = () => story.modes[mode]
  const life = new win.MutationObserver(() => {
    if (!page.isConnected || !lab.isConnected || (loaded && !shell.isConnected)) dispose()
  })
  life.observe(doc.body, { childList: true, subtree: true })
  function dispose() {
    if (signal.aborted) return
    life.disconnect()
    observer?.disconnect()
    abort.abort()
    win.cancelAnimationFrame(frame)
    draw = null
    canvas.width = 0
    if (loaded) {
      lab.hidden = false
      lab.classList.remove('vs-away')
      shell.remove()
      if (intro) intro.href = '#grs-x'
    }
  }
  function fail() {
    dispose()
    if (page.isConnected) openLab()
  }
  function running(go) {
    win.cancelAnimationFrame(frame)
    playing = go && active && visible && !doc.hidden && !waiting && !signal.aborted
    play.innerHTML = icon(playing ? 'M9 5v14 M15 5v14' : 'M7 4l12 8-12 8z')
    play.setAttribute('aria-label', tr(playing ? 'pause' : 'play'))
    if (playing) {
      last = win.performance.now()
      frame = win.requestAnimationFrame(tick)
    }
  }
  function sentence(text) {
    if (text === lastText) return
    lastText = text
    phrase.replaceChildren()
    for (const part of text.split(/(\[[^\]]+\]|~[^~]+~)/g)) {
      if (!part) continue
      if (part[0] !== '[' && part[0] !== '~') {
        phrase.append(part)
        continue
      }
      const when = n === 401 && part === '[Wenn]'
      const node = doc.createElement(when ? 'button' : part[0] === '[' ? 'mark' : 'b')
      node.textContent = plain(part)
      if (when) {
        node.type = 'button'
        node.className = 'vs-when'
        node.onclick = () => {
          choose(1)
          choices.children[0].focus({ preventScroll: true })
        }
      }
      phrase.append(node)
    }
    listen.dataset.say = plain(text)
    canvas.setAttribute('aria-label', variant().alt + ' ' + plain(text))
  }
  function paint() {
    if (signal.aborted) return
    try {
      draw(story, time, mode)
    } catch {
      fail()
      return
    }
    const v = variant()
    let text = time >= v.at ? v.to : v.from,
      help = v.hint
    if (waiting) {
      text = 'Wohin springt Minka?'
      help = 'Tippe auf „' + tr('target') + '“. Beobachte, wo Minka landet.'
    }
    if (n === 45 && time < 2.44) text = time < 1.12 ? 'Geht Liv nach draußen?' : 'Es regnet.'
    if (n === 401) {
      const ready = time >= 8
      if (time < 4.35) text = time < 2.8 ? 'Schafft Liv es noch?' : 'Liv hat den Zug verpasst.'
      if (!ready) help = 'Sieh zu, was passiert und was Liv sich wünscht.'
      for (const [i, b] of [...choices.children].entries()) {
        b.hidden = mode === i
        b.disabled = !ready
      }
    }
    sentence(text)
    const when = phrase.querySelector('.vs-when')
    if (when) when.disabled = time < 8
    if (tip.textContent !== help) tip.textContent = help
    target.hidden = !waiting
    bar.value = Math.round((time / v.duration) * 1000)
    bar.setAttribute('aria-valuetext', time.toFixed(1) + ' / ' + v.duration.toFixed(1) + ' s')
  }
  function tick(now) {
    if (!playing || signal.aborted) return
    const delta = now - last
    if (delta >= 21) {
      last = now
      time = Math.min(variant().duration, time + Math.min(0.1, delta / 1000))
      paint()
    }
    if (time >= variant().duration) running(false)
    else if (playing && !signal.aborted) frame = win.requestAnimationFrame(tick)
  }
  function seek(to, go = false) {
    waiting = false
    time = to
    paint()
    running(go)
  }
  function choose(i) {
    const transform = n === 401 && time >= 8
    const old = transform && phrase.querySelector('b')?.getBoundingClientRect()
    mode = i
    lastText = null
    ;[...choices.children].forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)))
    seek(transform || motion.matches ? variant().duration : 0, !transform && !motion.matches)
    if (transform) {
      const aux = phrase.querySelector('b'),
        pos = aux?.getBoundingClientRect()
      if (old && pos && !motion.matches)
        aux.animate?.(
          [
            { transform: 'translate(' + (old.x - pos.x) + 'px,' + (old.y - pos.y) + 'px)' },
            { transform: 'translate(0,-12px)', offset: 0.82 },
            { transform: 'none' },
          ],
          { duration: 820, easing: 'ease-in-out' },
        )
      choices.children[1 - mode].focus({ preventScroll: true })
    }
  }
  function showScene(on) {
    active = on
    sceneButton.setAttribute('aria-pressed', String(on))
    moreButton.setAttribute('aria-pressed', String(!on))
    content.hidden = !on
    lab.hidden = on
    lab.classList.toggle('vs-away', on)
    if (!on) {
      running(false)
      openLab()
    } else if (!waiting) seek(motion.matches ? variant().duration : 0, !motion.matches)
  }
  function start() {
    if (!visible || !active || signal.aborted || waiting || motion.matches || time !== 0 || doc.hidden) return
    if (![...page.querySelectorAll('audio,video')].some((media) => !media.paused && !media.ended)) running(true)
  }
  story.modes.forEach(({ tab }, i) => {
    const b = doc.createElement('button')
    b.type = 'button'
    b.textContent = tab
    b.setAttribute('aria-pressed', String(i === mode))
    b.onclick = () => choose(i)
    choices.append(b)
  })
  play.onclick = () => {
    if (playing) running(false)
    else seek(time >= variant().duration ? 0 : time, true)
  }
  find('.vs-repeat').onclick = () => seek(0, true)
  target.onclick = () => {
    seek(0, true)
    choices.children[0].focus({ preventScroll: true })
  }
  sceneButton.onclick = () => showScene(true)
  moreButton.onclick = () => showScene(false)
  bar.oninput = () => seek((Number(bar.value) / 1000) * variant().duration)
  ;[...find('.vs-steps').children].forEach((b, i) => (b.onclick = () => seek((i * variant().duration) / 2)))
  content.explanationContext = () => ({
    n,
    level,
    title: story.title,
    index: mode,
    label: variant().tab,
    view: 0,
    first: variant().tab,
    part: 'story.' + n,
    selection: variant().tab,
    caption: listen.dataset.say,
    render: '2d',
  })
  let touched = false
  lab.addEventListener(
    'focusin',
    () => {
      touched = true
    },
    { signal },
  )
  lab.addEventListener(
    'click',
    () => {
      touched = true
    },
    { signal },
  )
  try {
    const [art, frames] = await Promise.all([
      import(resource(story.classic ? './originals.mjs' : './illustrations.mjs')),
      loadFrames(story, win, signal),
    ])
    if (signal.aborted || !lab.isConnected) return
    draw = art.illustrator(ctx, frames, stories)
    if (motion.matches && !waiting) time = variant().duration
    paint()
    if (signal.aborted) return
    loaded = true
    active = true
    lab.before(shell)
    if (intro) intro.href = '#grs-story'
    if (touched || lab.contains(doc.activeElement)) showScene(false)
    else {
      lab.hidden = true
      lab.classList.add('vs-away')
    }
    page.addEventListener('play', () => running(false), { capture: true, signal })
    doc.addEventListener('visibilitychange', () => (doc.hidden ? running(false) : start()), { signal })
    motion.addEventListener(
      'change',
      () => {
        if (motion.matches && !waiting) seek(variant().duration)
      },
      { signal },
    )
    if (win.IntersectionObserver) {
      observer = new win.IntersectionObserver(
        (entries) => {
          visible = entries.at(-1).isIntersecting
          if (!visible) running(false)
          else start()
        },
        { threshold: 0.15 },
      )
      observer.observe(canvas)
    } else {
      visible = true
      start()
    }
    feedback?.(content)
    return { dispose }
  } catch {
    if (!signal.aborted) fail()
  }
}
