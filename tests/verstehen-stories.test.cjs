const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, existsSync } = require('node:fs');
const { fileURLToPath } = require('node:url');
const { JSDOM } = require('jsdom');
const { stories } = require('../grammatik/verstehen/stories/catalog.mjs');
const { mount } = require('../grammatik/verstehen/stories/player.mjs');
const { capture } = require('../grammatik/verstehen/feedback.mjs');
const { readContext } = require('../worker/src/grammar-feedback.js');

function context() {
  const gradient = {addColorStop(){}};
  return new Proxy({
    measureText: text => ({width:text.length*14}),
    drawImage(image){assert.ok(image,'A required frame was not loaded');},
    createLinearGradient:()=>gradient,
    createRadialGradient:()=>gradient
  },{get:(o,k)=>o[k]||(()=>{})});
}

test('each public grammar chapter has a story, with loadable art in every variant',()=>{
  const course = new Map([[1,'A1']]);
  for (const n of require('../grammatik/a1.mjs').lessons.keys())course.set(n,'A1');
  for (const level of ['A2','B1','B2','C1']) {
    const rows=require('../grammatik/activities/'+level.toLowerCase()+'.mjs').default;
    for (const id of Object.keys(rows))course.set(+id,level);
  }
  assert.equal(course.size,199);
  assert.deepEqual(new Map([...stories].map(([id,s])=>[id,s.level])),course);
  let variants=0;
  for (const [n,story] of stories) {
    assert.ok(story.modes[story.initial],String(n));
    const sprites={};
    for(const [name,pack] of Object.entries(story.packs)){
      if(pack==='role'){
        assert.ok(existsSync('assets/grammar/roles/'+name+'.webp'));
        sprites[name]=[name];
      } else {
        const frames=require('../grammatik/verstehen/stories/frames/'+pack+'.json');
        assert.ok(frames.some(Boolean));
        assert.ok(frames.every(s=>s===null||s.startsWith('data:image/webp;base64,')));
        sprites[name]=frames;
      }
    }
    const art=story.classic?require('../grammatik/verstehen/stories/originals.mjs'):require('../grammatik/verstehen/stories/illustrations.mjs');
    const draw=art.illustrator(context(),sprites,stories);
    for(const [mode,v] of story.modes.entries()){
      assert.ok(v.tab&&v.hint&&v.alt&&v.to&&v.from&&v.duration>0,n+' / '+mode);
      assert.ok(!/undefined|<script/i.test(v.from+v.to));
      for(const p of [0,.18,.33,.51,.66,.82,1])draw(story,p*v.duration,mode);
      variants++;
    }
  }
  assert.equal(variants,407);
});

test('the nine original routes follow stable IDs, independent of gallery order',()=>{
  const ids={27:'bus',36:'cat',45:'rain',62:'flowers',109:'gate',131:'train',401:'wish',446:'road',473:'traffic'};
  for(const [id,classic] of Object.entries(ids))assert.equal(stories.get(+id).classic,classic);
  assert.deepEqual(stories.get(109).modes.map(v=>v.to),['Wir laufen [im Park].','Wir laufen [in den Park].']);
  assert.match(stories.get(446).modes[1].to,/Baustelle/);
  assert.match(stories.get(401).modes[1].to,/^~Hätte~ ich den Zug doch erreicht!/);
  assert.deepEqual(stories.get(37).modes.map(v=>v.tab),['Ans Meer','Nach Hamburg']);
});

function fixture(n) {
  const {window:w}=new JSDOM(`<article>
    <a class="pp-start" href="#grs-x"></a>
    <section id="grs-v"><div data-film-host><video></video></div>
      <div class="a1-lab" data-lesson="${n}"><button>Native</button></div>
    </section>
    <section id="grs-u"><input value="preserved"></section>
  </article>`,{pretendToBeVisual:true});
  const q=selector=>w.document.querySelector(selector);
  w.matchMedia=()=>Object.assign(new w.EventTarget(),{matches:true});
  w.HTMLCanvasElement.prototype.getContext=context;
  w.Image=class { async decode(){} };
  w.fetch=async url=>({ok:true,json:async()=>JSON.parse(readFileSync(fileURLToPath(url),'utf8'))});
  return {w,q,page:q('article')};
}

test('switching views, replay, feedback and teardown preserve original lesson state',async()=>{
  const {w,q,page}=fixture(401);
  const media=q('video'),exercise=q('input'),lab=q('.a1-lab');
  let opened=false,host;
  try{
    const view=await mount(page,{n:401,level:'C1',lang:'fr',openLab(){opened=true},feedback:h=>{host=h}});
    assert.ok(view);
    assert.ok(lab.hidden&&!opened);
    assert.equal(q('.vs-steps button').textContent,'Début');
    q('.vs-when').click();
    assert.equal(q('.vs-sentence [data-say]').dataset.say,'Hätte ich den Zug doch erreicht!');
    const source=capture(host,{number:1,chapter:'Wünsche',lang:'fr',build:'test'});
    assert.ok(readContext(source));
    assert.equal(source.caption,'Hätte ich den Zug doch erreicht!');
    q('.vs-tabs button:last-child').click();
    assert.ok(!lab.hidden&&opened);
    q('.vs-tabs button').click();
    q('.vs-repeat').click();
    assert.equal(q('.vs-tools input').value,'0');
    assert.equal(q('video'),media);
    assert.equal(q('#grs-u input'),exercise);
    assert.equal(exercise.value,'preserved');
    page.remove();
    await new Promise(resolve=>setImmediate(resolve));
    assert.ok(!lab.hidden);
    assert.equal(page.querySelector('.vs-shell'),null);
  }finally{w.close()}
});

test('a missing frame pack leaves all native controls usable',async()=>{
  const {w,q,page}=fixture(22);
  try{
    let opened=false;
    w.fetch=async()=>({ok:false});
    await mount(page,{n:22,level:'A2',openLab(){opened=true}});
    assert.ok(opened&&!q('.a1-lab').hidden);
    assert.equal(q('.vs-shell'),null);
    assert.equal(q('.pp-start').getAttribute('href'),'#grs-x');
  }finally{w.close()}
});
