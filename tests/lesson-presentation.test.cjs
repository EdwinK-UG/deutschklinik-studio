'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { JSDOM } = require('jsdom');
const source = file => fs.readFileSync('grammatik/' + file, 'utf8');

test('every still illustration family renders with local assets and the supplied lesson text', t => {
  const dom = new JSDOM('<main id="view"></main>', { url:'https://native.test/', runScripts:'outside-only' });
  t.after(() => dom.window.close());
  const w = dom.window;
  w.V = () => w.document.querySelector('#view');
  w.matchMedia = () => ({ matches:true });
  w.ACCT = { user: () => null };
  w.eval(source('illustrations.js'));
  w.eval(source('grammatik.js'));
  const scenes = w.GRAM_ART.kinds.map(kind => ({
    kind, bubble:'Ein *Beispiel*.', label:'<b>Test</b>', alt:kind, object:'clock'
  }));
  scenes.find(scene => scene.kind==='token-path').tokens = ['Sie', 'hat', 'es', 'verstanden'];
  scenes.push({kind:'gift', bubble:'*Essen*', label:'<b>Test</b>', alt:'A & B'});
  const before = JSON.stringify(scenes);
  w.GRAM._test.render({
    n:437, level:'B2', group:'Test', title:'Test', intro:'', hero:'', kicker:'',
    scene:scenes[0], examples:[], exercises:[], speak:{items:[],intro:''},
    understand:[{type:'scenes', title:'Test', items:scenes.map(scene=>({title:'', example:'', scene}))}]
  });
  assert.equal(JSON.stringify(scenes), before);
  const cards = [...w.document.querySelectorAll('.gr-scene-grid .gr-still')];
  assert.equal(cards.length, scenes.length);
  for (const [i, card] of cards.entries()) {
    assert.equal(card.querySelector('.gr-key').textContent, scenes[i].label);
    assert.equal(card.querySelector('.gr-example strong').textContent, i===cards.length-1?'Essen':'Beispiel');
    const body = card.querySelector('img, svg image, .gr-terms, .gr-roles, .gr-phrase, .gr-scale, .gr-time');
    assert.ok(body, scenes[i].kind);
    assert.ok(body.matches('img, image') || body.textContent.trim(), scenes[i].kind);
    assert.equal(card.querySelector('svg g, svg circle, svg ellipse'), null, scenes[i].kind);
    for (const el of card.querySelectorAll('img, image')) {
      const file = el.getAttribute('src') || el.getAttribute('href');
      assert.match(file, /^assets\/grammar\/[a-z]+\.webp$/);
      assert.ok(fs.existsSync(file), file);
    }
  }
  assert.equal(cards.at(-1).querySelector('img').getAttribute('src'), 'assets/grammar/meal.webp');
  assert.equal(cards.at(-1).querySelector('img').alt, 'A & B');
  // A shared scene type can have several meanings. Pick artwork from the
  // example, but always preserve an explicitly authored noun diagram.
  const still = scene => w.GRAM_ART.lesson({}, scene);
  for (const [kind, bubble, name] of [
    ['reflexive', 'Schuhe', 'shoes'], ['reflexive', 'Bus', 'bus'],
    ['passive', 'Regel *zur Anwendung*', 'rule'], ['attribute-orbit', 'Anträge', 'applications'],
    ['information', 'Plan und Kritik', 'plan'], ['command', 'Licht', 'light'],
    ['comparison', 'Kuchen', 'cake'], ['article', 'Lieferwagen', 'van'],
    ['focus', 'Hund', 'dog'], ['cat-kitchen', 'Katze', 'flour'],
    ['reported-speech', 'Polizei', 'police'], ['construction', 'Radweg', 'path'],
    ['cause', 'Kälte', 'snow'], ['sign', 'Feuer', 'fire'], ['repair', 'Pumpe', 'pump']
  ]) {
    assert.ok(still({kind, bubble}).includes('assets/grammar/'+name+'.webp'), name);
    assert.ok(fs.existsSync('assets/grammar/'+name+'.webp'), name);
  }
  const kit = {sky:()=>'', grad:()=>'', svg:x=>x};
  const diagram = w.GRAM_ART.lesson(kit, {kind:'attribute-orbit', bubble:'Anträge', noun:'Anträge', left:'die beiden'});
  assert.match(diagram, /die beiden/);
  assert.doesNotMatch(diagram, /applications\.webp/);
  const block = cards[scenes.findIndex(scene => scene.kind==='token-path')];
  assert.equal(block.querySelectorAll('.gr-terms > span').length, 4);
  const original = w.GRAM_ART.draw({sky:()=>'',room:()=>'',person:()=>'',gift:()=>'',bubble:()=>'',svg:x=>x}, scenes.at(-1));
  assert.doesNotMatch(original,/gr-still|\.webp/, 'the independent animation renderer keeps its scene');
});

test('custom grammar reference cards keep their teaching labels and contain no drawn characters', t => {
  const dom = new JSDOM('<main></main>', {runScripts:'outside-only'});
  t.after(() => dom.window.close());
  const w = dom.window, main = w.document.querySelector('main');
  w.eval(source('illustrations.js'));
  for (const [n, label] of [[101,'gesungen'],[102,'Wem?'],[103,'das Buch'],[104,'Akkusativ'],[106,'am dritten März']]) {
    main.innerHTML = w.GRAM_ART.reference(n);
    assert.ok(main.textContent.includes(label));
    assert.equal(main.querySelector('svg, iframe, video'), null);
    for (const img of main.querySelectorAll('img')) assert.ok(fs.existsSync(img.getAttribute('src')));
  }
  assert.equal(w.GRAM_ART.reference(417), '');
});

test('caption docking retains one live region, CC state, gloss and practice feedback', async t => {
  const js = source('buehne/stage.js');
  const start = js.indexOf('function dockSubtitles(');
  const fn = js.slice(start, js.indexOf('\n}', start)+2);
  for (const initial of ['stage','panel']) {
    const dom = new JSDOM('<div id="stage"></div><div id="panel"><div class="play-copy"></div></div>', {runScripts:'outside-only'});
    t.after(()=>dom.window.close());
    const w = dom.window, doc = w.document;
    let resize;
    w.ResizeObserver = class {constructor(cb){ resize=cb; } observe(){}};
    const region = doc.createElement('div');
    region.id='cap'; region.setAttribute('aria-live','polite');
    region.innerHTML='<span class="tx">Text</span><span class="gl">Gloss</span>';
    doc.getElementById(initial).append(region);
    const stage=doc.querySelector('#stage'), panel=doc.querySelector('#panel'), copy=doc.querySelector('.play-copy');
    w.eval('('+fn+')')(stage,panel,copy,region);
    assert.equal(region.parentElement,stage);
    Object.defineProperty(region,'offsetHeight',{ get:()=>region.hidden ? 0 : 48 });
    resize();
    assert.equal(stage.style.getPropertyValue('--sub-height'),'56px');
    region.hidden=true;
    resize();
    assert.equal(stage.style.getPropertyValue('--sub-height'),'0px');
    panel.classList.add('pr');
    await Promise.resolve();
    assert.equal(region.parentElement,copy);
    panel.classList.remove('pr');
    await Promise.resolve();
    assert.equal(doc.querySelectorAll('#cap').length,1);
    assert.equal(stage.querySelector('[aria-live="polite"]'),region);
    assert.equal(region.querySelector('.gl').textContent,'Gloss');
    assert.equal(region.hidden,true);
  }
});
