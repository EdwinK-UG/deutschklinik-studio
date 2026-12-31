const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, existsSync } = require('node:fs');
const { join } = require('node:path');
const { JSDOM } = require('jsdom');
const { lessons, imagePath, enhance } = require('../grammatik/a1.mjs');

const grammar = readFileSync(join(__dirname,'../grammatik/grammatik.js'),'utf8');
const ids = [...grammar.matchAll(/\[(\d+), '[^'\n]*', '[^'\n]*', 'A1'\]/g)]
  .map(match=>Number(match[1])).filter(n=>n>1 && n<100);
const text = s=>s.replace(/\{[adevtn]:([^}]+)\}/g,'$1');
const line = (id,...values)=>text(lessons.get(id).render(...values).line);

test('every remaining A1 grammar chapter has its own activity',()=>{
  assert.equal(ids.length,29);
  assert.deepEqual([...lessons.keys()].sort((a,b)=>a-b),[...ids].sort((a,b)=>a-b));
  assert.equal(new Set([...lessons.values()].map(l=>l.prompt[0])).size,ids.length);
});

test('every available combination renders complete text, backed by local images',()=>{
  const pictures=new Set();
  const add=key=>{
    if(typeof key==='string') key.split('+').forEach(k=>pictures.add(imagePath(k)));
    else [key.pic,key.left,key.right,key.repeat].filter(Boolean).forEach(add);
  };
  for(const [id,lesson] of lessons){
    assert.equal(lesson.prompt.length,4);
    assert.ok(lesson.checks.length>=3);
    const variants=lesson.controls.reduce((states,options)=>states.flatMap(state=>
      options.map(({pic},i)=>{if(pic)add(pic);return [...state,i]})),[[]]);
    for(const choice of [lesson.initial,...variants]){
      const {line,rule,art}=lesson.render(...choice);
      assert.ok(line && rule && art);
      assert.doesNotMatch(text(line)+' '+rule,/undefined|NaN|[{}]/,String(id));
      add(art);
    }
    for(const [img,prompt,options,hint] of lesson.checks){
      assert.equal(prompt.split('__').length,2);
      assert.equal(new Set(options.split('|')).size,3);
      assert.ok(hint);
      add(img);
    }
  }
  for(const path of pictures) assert.ok(existsSync(join(__dirname,'..',path)),path);
});

test('person, vowel, word order and question polarity are linked',()=>{
  assert.equal(line(2,1,1),'Du arbeitest heute.');
  assert.equal(line(2,1,2),'Du tanzt gern.');
  assert.equal(line(3,1,3),'Du weißt die Antwort.');
  assert.equal(line(4,1,0),'Du liest ein Buch.');
  assert.equal(line(4,4,0),'Ihr lest ein Buch.');
  assert.equal(line(10,0,1),'Woher kommst du?\nIch komme aus Bonn.');
  assert.match(line(11,1,0),/Doch, ich komme mit/);
  assert.match(line(11,1,1),/Nein, ich bleibe hier/);
  assert.equal(line(12,1,1),'Am Samstag geht Lena zum Markt.');
  assert.equal(line(12,0,2),'Ins Kino gehen wir heute.');
});

test('articles follow the head noun, number and case',()=>{
  assert.equal(line(14,2,0),'Das ist eine Blume.');
  assert.equal(line(14,1,2),'Das sind drei Bücher.');
  assert.equal(line(49,1,1),'die Zeitung');
  assert.equal(line(15,3,1),'Da sind Äpfel.\nDie Äpfel sind rot.');
  assert.equal(line(16,0,1),'Ich habe keinen Apfel.');
  assert.equal(line(47,2,2),'die Zitronenmarmelade');
  assert.equal(line(47,1,1),'das Erdbeereis');
  assert.equal(line(17,0,1,0),'Die Katze sieht den Hund.');
  assert.equal(line(17,0,0,0),'Der Hund sieht die Katze.');
  assert.equal(line(18,3,2),'Ich gebe den Kindern ein Buch.');
  assert.equal(line(19,5,3),'Das sind eure Schuhe.');
  assert.equal(line(20,3,2),'Mit welchen Schuhen läufst du?\nMit diesen hier!');
  assert.equal(line(21,7,1),'Kato hilft Ihnen.');
  assert.equal(line(21,2,0),'Kato sieht ihn.');
});

test('modal scope, separated prefixes, imperatives, prepositions, tenses and conjunctions',()=>{
  assert.equal(line(5,1,3,1),'Du musst heute einkaufen.');
  assert.equal(line(6,2,2,2),'Wir möchten reisen.');
  assert.equal(line(7,1,0,1),'Du musst heute nicht arbeiten.');
  assert.equal(line(7,1,1,1),'Du darfst heute nicht arbeiten.');
  assert.equal(line(8,0,0),'Ich rufe Opa an.');
  assert.equal(line(8,0,2),'Ich will Opa anrufen.');
  assert.equal(line(48,3,1),'Der Laden hat zu.');
  assert.equal(line(9,0,1,1),'Lies bitte den Text!');
  assert.equal(line(32,3,0,1,2),'Wir treffen uns am Mittwoch um 16 Uhr.');
  assert.equal(line(33,6,1),'Lena geht zur Schule.');
  assert.equal(line(34,2,0),'Wir gehen durch den Park.');
  assert.equal(line(35,5),'Die Katze sitzt zwischen den Stühlen.');
  assert.equal(line(25,4,1,1),'Gestern hattet ihr Besuch.');
  assert.equal(line(26,2,1,0),'Ich habe Obst eingekauft.');
  assert.equal(line(44,1,3),'Wir gehen ins Kino, denn es regnet.');
});

function fixture(n,lang='de'){
  const {window}=new JSDOM(`<article><div class="gr-hero"><div class="gr-intro"></div></div>
    <section id="grs-v"><div data-film-host><canvas></canvas><video></video></div>
    <div class="gr-cream"><div class="gr-tblw"><table class="gr-grid"><tr><td>du</td><td><span>lernst</span></td></tr></table></div></div>
    <div class="gr-cream"><div class="gr-cards2"><div class="gr-c2"><div class="tt">A</div></div><div class="gr-c2"><div class="tt">B</div></div></div></div>
    <div class="gr-cream"><div class="gr-slots"><div class="gr-slot"><span>Du</span></div><div class="gr-slot"><span>lernst</span></div></div></div></section>
    <section id="grs-b"><ul class="gr-exs"><li><span class="s"><span class="gw">lern<span class="cs e">st</span></span></span></li></ul></section>
    <section id="grs-u"><input value="ungraded"></section></article>`);
  const page=window.document.querySelector('article');
  const q=s=>page.querySelector(s);
  const click=(s,i=0)=>page.querySelectorAll(s)[i].click();
  const start=()=>enhance(page,{n,lang,fmt:text,H:x=>x,sayBtn:()=>'<button class="gr-say" data-say></button>'});
  return {page,q,click,start};
}

test('all chapters mount once, update German audio and support a hint, retry and next',()=>{
  for(const n of ids){
    const {page,q,click,start}=fixture(n,'fr');
    const video=q('video'), canvas=q('canvas'), field=q('input');
    start();start();
    assert.equal(page.querySelectorAll('.a1-lab').length,1);
    assert.equal(q('.a1-head h3').lang,'fr');
    click('.a1-option');
    click('.a1-reset');
    const entry=lessons.get(n);
    assert.equal(q('.a1-lab [data-say]').dataset.say,text(entry.render(...entry.initial).line).replaceAll('\n',' '));
    const answer=entry.checks[0][2].split('|')[0];
    const buttons=[...page.querySelectorAll('.a1-practice .a1-option')];
    buttons.find(b=>b.textContent!==answer).click();
    assert.equal(q('.a1-feedback button').hidden,true);
    buttons.find(b=>b.textContent===answer).click();
    assert.equal(q('.a1-feedback button').hidden,false);
    assert.ok(q('.a1-practice [data-say]'));
    click('.a1-feedback button');
    assert.match(q('.a1-progress').textContent,/^2 /);
    assert.equal(q('video'),video);
    assert.equal(q('canvas'),canvas);
    assert.equal(q('input'),field);
    assert.equal(field.value,'ungraded');
  }
});

test('reference cards, table cells, examples and sentence parts restore original content',()=>{
  const {q,start,click}=fixture(12);
  const ending=q('.cs'), cell=q('td span');
  start();
  click('.a1-browse .a1-option',1);
  assert.equal(q('.gr-c2').hidden,true);
  click('.a1-all');
  assert.equal(q('.gr-c2').hidden,false);
  click('#grs-b .a1-recall button');
  click('#grs-b .a1-gap');
  assert.equal(q('.cs'),ending);
  click('#grs-v .a1-recall button');
  click('td .a1-gap');
  assert.equal(q('td .a1-cell span'),cell);
  click('.a1-sort button');
  click('.a1-sort .a1-option',1);
  click('.a1-sort .a1-option',0);
  assert.equal(q('.a1-made').textContent,'Du lernst');
  click('.a1-sort button');
  assert.equal(q('.gr-slots').hidden,false);
});

test('the A1 module leaves the pilot, vocabulary, and other levels untouched',()=>{
  for(const n of [1,13,201,482]){
    const {page,start}=fixture(n);
    const html=page.innerHTML;
    start();
    assert.equal(page.innerHTML,html);
  }
});

test('each cat picture gives an accessible clue without naming the missing preposition',()=>{
  const {page,q,start,click}=fixture(35);
  start();
  for(const [pic,prompt,options] of lessons.get(35).checks){
    const art=q('.a1-practice .a1-art');
    assert.equal(art.getAttribute('role'),'img');
    assert.equal(art.getAttribute('aria-hidden'),null);
    assert.ok(pic.description);
    assert.equal(art.getAttribute('aria-label'),pic.description);
    const solution=options.split('|')[0];
    if(!prompt.includes('zwischen'))assert.ok(!pic.description.toLowerCase().split(' ').includes(solution));
    [...page.querySelectorAll('.a1-practice .a1-option')].find(el=>el.textContent===solution).click();
    click('.a1-feedback button');
  }
});
