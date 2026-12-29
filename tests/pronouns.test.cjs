const { test } = require('node:test');
const assert = require('node:assert/strict');
const { JSDOM } = require('jsdom');
const { conversation, combine, enhance } = require('../grammatik/pronouns.mjs');

test('every speaker has one listener and talks about the remaining person', () => {
  for (const [i, words] of [['ich','du','er'], ['sie','ich','du'], ['du','sie','ich']].entries()) {
    const people = conversation(i);
    assert.deepEqual(people.map(p => p.word), words);
    assert.deepEqual(people.map(p => p.role).sort(), [0,1,2]);
  }
  assert.deepEqual(conversation(1).map(p => p.line), ['Sie kocht.', 'Ich decke den Tisch.', 'Du holst das Brot.']);
});

test('one person keeps their pronoun, groups follow speaker and listener precedence', () => {
  const words = ['ich','du','er','sie'];
  for (const word of words) assert.equal(combine([word]),word);
  assert.equal(combine(['er','sie']), 'sie');
  assert.equal(combine(['sie','du','er']), 'ihr');
  assert.equal(combine(['du','er','ich']), 'wir');
});

function lesson(lang='de') {
  const panel = body => `<div class="gr-cream"><h3>Title</h3>${body}</div>`;
  const grid = panel(`<div class="gr-tblw"><table><tbody>${['sie','sie','Sie','Sie'].map(w =>
    `<tr><td>${w}</td><td>meaning</td><td>verb</td><td>example</td></tr>`).join('')}</tbody></table></div>`);
  const cards = names => panel(`<div class="gr-cards2">${names.map(name =>
    `<div class="gr-c2"><span class="tt">${name}</span><span class="s">label</span>
    <p>About ${name}</p><p class="ex">Example ${name}.</p></div>`).join('')}</div>`);
  const {window} = new JSDOM(`<article><div class="gr-hero"><p class="gr-intro"></p></div>
    <section id="grs-v"><video></video>
    ${cards(['1','2','3'])}${grid}${cards(['ich','du','Sie','er','sie','es'])}${cards(['wir','ihr','Sie','sie'])}
    ${cards(['du / ihr','Sie'])}${grid}${grid}${grid}<div class="gr-note"></div><div class="gr-note"></div></section>
    <section id="grs-b"><ul class="gr-exs"><li><span class="s"><b class="cs e">Ich</b> und <b class="cs e">du</b>.</span></li></ul></section>
    <section id="grs-u"><input value="untouched"></section></article>`);
  const page = window.document.querySelector('article');
  const q = s => page.querySelector(s);
  const click = (s,i=0) => page.querySelectorAll(s)[i].click();
  const say = s => q(s+' [data-say]').dataset.say;
  const start = () => enhance(page, {
    lang, H:s=>s, fmt:s=>s.replace(/\{e:(\w+)\}/g,'$1'),
    sayBtn:()=>'<button type="button" class="gr-say" data-say></button>'
  });
  return { page, q, click, say, start };
}

test('interactions reuse lesson explanations, audio targets and tables, leaving media and exercises alone', () => {
  const {page, q, click, say, start} = lesson('fr');
  const film = q('video'), field = q('#grs-u input'), grid = q('.gr-tblw');
  start(); start();
  assert.equal(page.querySelectorAll('.pp-scene').length, 1);
  assert.equal(q('.pp-scene .pp-action').textContent, 'Changer de rôle');
  assert.equal(q('.pp-deck details .gr-tblw'), grid);
  click('.pp-actor',2);
  assert.equal(say('.pp-scene'),'Ich hole das Brot. Du kochst. Sie deckt den Tisch.');
  click('.pp-n0 button',5);
  assert.equal(say('.pp-deck'), 'Example es.');
  click('.pp-numbers button',1);
  click('.pp-n1 button',1);
  assert.equal(q('.pp-deck .pp-description p').textContent,'About ihr');
  click('.pp-numbers button',0);
  assert.equal(say('.pp-deck'), 'Example es.');
  click('.pp-register .pp-picker button',2);
  assert.equal(say('.pp-register'),'Herr Berger, kommen Sie auch?');
  click('.pp-group .pp-picker button',0);
  click('.pp-group .pp-picker button',1);
  assert.equal(say('.pp-group'),'Du lernst allein.');
  click('.pp-group .pp-picker button',2);
  assert.equal(say('.pp-group'),'Ihr lernt zusammen.');
  click('.pp-contrast .pp-tabs button',1);
  assert.match(say('.pp-contrast'), /wohnen Sie/);
  click('.pp-contrast .pp-tabs button',0);
  assert.match(say('.pp-contrast'), /wohnt sie/);
  click('.pp-names button',1);
  assert.match(say('.pp-names'), /Mia malt. Sie/);
  assert.equal(q('video'),film);
  assert.equal(q('#grs-u input'),field);
  assert.equal(field.value,'untouched');
});

test('picture practice supports hints, retry, next and wrapping back to the cat', () => {
  const {q, click, say, start} = lesson();
  start();
  click('.pp-fill button',0);
  assert.equal(q('.pp-next').hidden,true);
  assert.match(q('.pp-hint').textContent,/die/);
  for (const i of [1,0,1,2,1,2]) {
    click('.pp-fill button',i);
    assert.equal(q('.pp-next').hidden,false);
    const sentence = say('.pp-things');
    click('.pp-fill button',(i+1)%3);
    assert.equal(say('.pp-things'),sentence);
    assert.match(q('.pp-hint').textContent,/Richtig/);
    click('.pp-next');
    assert.equal(q('.pp-next').hidden,true);
  }
  assert.match(say('.pp-things'),/Katze/);
});

test('revealing a gap restores the original highlighted word and preserves other gaps', () => {
  const {q, click, start} = lesson('en');
  const word = q('#grs-b b');
  start();
  click('.pp-recall button');
  assert.equal(q('#grs-b b'), null);
  click('.pp-blank');
  assert.equal(q('#grs-b b'),word);
  assert.ok(q('.pp-blank'));
  click('.pp-blank');
  assert.equal(q('.pp-recall button').getAttribute('aria-pressed'),'false');
  assert.equal(q('.gr-exs').textContent,'Ich und du.');
});

test('an unfamiliar chapter structure falls back to the published lesson', () => {
  const {page,q,start} = lesson();
  q('.gr-c2 .tt').remove();
  const original = page.innerHTML;
  start();
  assert.equal(page.innerHTML,original);
});
