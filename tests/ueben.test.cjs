const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {JSDOM}=require('jsdom');
const {enhance}=require('../grammatik/ueben/practice.mjs');
const {examplesFor,illustrate}=require('../grammatik/ueben/art.mjs');
const {lessons,imagePath}=require('../grammatik/a1.mjs');
const source=fs.readFileSync('grammatik/grammatik.js','utf8');

function fixture(t,exercises,n=1){
  const w=new JSDOM('<main id="view"></main>',{url:'https://example.test',runScripts:'outside-only',pretendToBeVisual:true}).window;
  t.after(()=>w.close());
  w.HTMLElement.prototype.scrollIntoView=()=>{};
  w.V=()=>w.document.getElementById('view');
  w.matchMedia=()=>({matches:true});
  w.ResizeObserver=class {observe(){} disconnect(){}};
  w.eval(fs.readFileSync('grammatik/illustrations.js','utf8'));
  w.eval(source);
  const chapter={n,title:'Probe',level:'A1',group:'Test',kicker:'',intro:'',hero:'',understand:[],examples:[],exercisePaging:true,
    exercises:exercises.map((ex,i)=>({title:'Beispiel',instr:'Ergänze.',id:'test'+i,...ex}))};
  w.GRAM._test.render(chapter);
  const section=w.document.getElementById('grs-u');
  const nodes=[...section.querySelectorAll('.gr-it')];
  const inspect=(row,i)=>w.GRAM._test.inspectItem(chapter.exercises.find(x=>x.id===row.closest('.gr-ue').dataset.ex),row,i);
  const mount=()=>enhance(section,{n,lang:'de',inspect,examples:examplesFor(n,lessons),illustrate,imagePath});
  mount();mount();
  assert.equal(section.querySelectorAll('.up-track').length,1);
  assert.deepEqual([...section.querySelectorAll('.gr-it')],nodes);
  const q=s=>section.querySelector('.gr-ue:not([hidden]) '+s);
  const click=s=>q(s).click();
  return {w,section,q,click,api:w.GRAM._test,chapter};
}
test('each chapter has illustrated, ungraded hints independent of its exercises',()=>{
  const levels=['a2','b1','b2','c1','ref'];
  const course=Object.assign({},...levels.map(x=>require('../grammatik/activities/'+x+'.mjs').default));
  const ids=new Set([1,...lessons.keys(),...Object.keys(course).map(Number)]);
  assert.equal(ids.size,212);
  for(const n of ids){
    const examples=examplesFor(n,lessons,course);
    assert.ok(examples.length>1,String(n));
    for(const [image,from,to] of examples){
      assert.ok(from&&/\[[^\]]+\]/.test(to)&&!to.includes('__'),n+' '+to);
      for(const id of image.split('+'))assert.ok(fs.existsSync(imagePath(id)),id);
    }
  }
  assert.equal(illustrate('Lena und ihr Bruder.','','fill'),'lena+brother');
  assert.equal(illustrate('Wohin springt Minka?','','type'),'tabby');
});
test('partial work is reviewed before grading and stays in the original round',async t=>{
  const {q,click,section,api}=fixture(t,[
    {type:'fill',items:['(Lena spricht.) [[Ich]] lese.','Und [[du]]?'],strictCase:true},
    {type:'choice',items:['((Wer|Wann)) liest?']}
  ]);
  assert.equal(q('.up-cover img').getAttribute('src'),imagePath('lena'));
  click('.up-cover button');click('.up-hint button');
  assert.equal(q('.up-phrase strong').textContent,'Ich');
  assert.equal(q('.gr-fill').value,'');
  click('.up-tray button');
  assert.equal(q('.gr-fill').value,'Ich');
  click('.up-primary');
  const nav=section.querySelector('[data-round-select]');
  nav.value='1';nav.onchange();await Promise.resolve();
  assert.ok(q('.up-track'));
  nav.value='0';nav.onchange();await Promise.resolve();
  assert.equal(q('.gr-it:not([hidden])').dataset.i,'1');
  click('[data-act=check]');
  assert.equal(api.attempts().length,0);
  assert.equal(q('.gr-it[hidden]'),null);
  assert.ok(q('[data-act=show]').disabled);
  click('[data-act=check]');
  const [attempt]=api.attempts();
  assert.equal(attempt.score,1);
  assert.equal(attempt.total,2);
  assert.deepEqual([...attempt.ans],['Ich','']);
  click('[data-act=show]');
  assert.ok(q('.gr-fill').readOnly);
  click('[data-act=check]');
  assert.equal(api.attempts().length,1);
  click('[data-act=reset]');
  assert.equal(q('.gr-fill').value,'');
  assert.ok(q('[data-act=show]').disabled);
  assert.equal(q('.gr-it:not([hidden])').dataset.i,'0');
});
test('new controls use native answers and Neu can rebuild randomized fields',async t=>{
  const {q,click,api,chapter,section,w}=fixture(t,[
    {type:'match',items:[{l:'Hallo',r:'Guten Tag'},{l:'Tschüss',r:'Bis bald'},{l:'Guten Morgen',r:'Guten Tag'}]},
    {type:'cases',items:['{n:Ich} sehe {a:ihn}.']},
    {type:'order',items:[{tiles:['Ich','lese'],ok:['Ich lese'],end:'.'}]},
    {type:'choice',items:['Es ((ist|sind)) spät.']},
    {type:'type',items:[{q:'Mia kommt.',pre:'',end:'.',ok:['Mia kommt']}]},
    {type:'select',items:[{q:'Wer?',options:['Mia','heute'],ok:['Mia']}]},
    {type:'fill',bank:['sehe','sieht'],gen:()=>['Ich [[sehe]] Mia.']}
  ]);
  const nav=section.querySelector('[data-round-select]');
  const byText=(sel,text)=>[...q(sel).querySelectorAll('button')].find(b=>b.textContent===text).click();
  const frame=()=>new Promise(resolve=>w.requestAnimationFrame(resolve));
  for(const [i,x] of chapter.exercises.entries()){
    nav.value=String(i);nav.onchange();await Promise.resolve();
    const solve=()=>{
      if(x.type==='match'){assert.equal(q('.up-pairs').children.length,2);byText('.up-pairs','Guten Tag');}
      if(x.type==='cases'){click('[data-color=n]');click('.gr-tag');click('[data-color=a]');click('.gr-tag:last-of-type');}
      if(x.type==='order'){byText('.gr-pool','Ich');byText('.gr-pool','lese');}
      if(x.type==='choice')byText('.gr-gap','ist');
      if(x.type==='type'){byText('.up-tray','Mia');byText('.up-tray','kommt');}
      if(x.type==='select')click('.gr-select label');
      if(x.type==='fill')click('.gr-bank button');
    };
    for(let k=0;k<2;k++){
      solve();await frame();
      assert.ok(api.answers(x,q('.gr-items').closest('.gr-ue'))[0].ok,x.type);
      assert.ok(q('.up-track .is-done'),x.type);
      click('[data-act=reset]');
      assert.equal(q('.is-done'),null);
    }
  }
});
test('a connected passage retains every gap and the original continuous layout',t=>{
  const {q}=fixture(t,[{type:'fill',flow:true,items:['Heute [[ist]]','[[es]] kalt.']}]);
  assert.equal(q('.gr-it[hidden]'),null);
  assert.ok(q('.flow .gr-fill'));
  assert.equal(q('.up-nav').hidden,true);
});
test('a learner sees feedback and one solution without submitting or filling the rest',t=>{
  const {w,q,click,api,section}=fixture(t,[{type:'fill',strictCase:true,items:['[[Ich]] bin hier.','[[Du]] bist da.']}]);
  const input=q('.gr-fill');
  assert.equal(q('.up-current .up-response').hidden,true);
  input.value='ich';
  input.dispatchEvent(new w.Event('input',{bubbles:true}));
  assert.equal(q('.up-current .up-response').dataset.correct,'false');
  assert.equal(q('.up-current .up-answer').textContent,'');
  assert.equal(api.attempts().length,0);
  click('.up-current .up-solution');
  assert.match(q('.up-current .up-answer').textContent,/Ich bin hier/);
  assert.equal(input.value,'ich');
  assert.ok(input.readOnly);
  assert.ok(q('.up-tray button').disabled);
  assert.ok(q('[data-act=show]').disabled);
  click('.up-primary');
  assert.equal(q('.up-current .up-answer').textContent,'');
  assert.equal(q('.gr-it:not([hidden]) input').readOnly,false);
  assert.equal(q('.gr-it:not([hidden]) input').value,'');
  click('.up-tray button:nth-child(2)');
  assert.equal(q('.up-current .up-response').dataset.correct,'true');
  assert.equal(api.attempts().length,0);
  click('[data-act=check]');
  const [attempt]=api.attempts();
  assert.equal(attempt.score,1);
  assert.deepEqual([...attempt.ans],['ich','Du']);
  assert.equal(section.querySelectorAll('.up-answer:not([hidden])').length,1);
  click('[data-act=reset]');
  assert.ok(!q('.gr-fill').readOnly);
  assert.equal(q('.up-current .up-response').hidden,true);
  assert.equal(section.querySelectorAll('.up-answer:not([hidden])').length,0);
});
test('selecting an option gives a retry immediately and checking one part never exposes a sibling',async t=>{
  const {q,click,api,w}=fixture(t,[{type:'choice',items:['((Ja|Nein))!','((Hallo|Hi))!']}]);
  const tap=async text=>{
    [...q('.gr-gap').children].find(b=>b.textContent===text).click();
    await new Promise(r=>w.requestAnimationFrame(r));
  };
  await tap('Nein');
  assert.equal(q('.up-current .up-response').dataset.correct,'false');
  await tap('Ja');
  assert.equal(q('.up-current .up-response').dataset.correct,'true');
  click('.up-bar button:last-child');
  click('.gr-it .up-solution');
  assert.equal(q('.gr-it .up-answer span').textContent,'Richtig: Ja!');
  assert.equal(q('.gr-it:nth-child(2) .up-answer').textContent,'');
  assert.equal(q('.gr-it:nth-child(2) .gr-gap button').disabled,false);
  assert.equal(api.attempts().length,0);
});
test('checking a typed answer is local and the learner can revise before revealing',t=>{
  const {q,click,w,api}=fixture(t,[{type:'type',items:[{q:'Mia',pre:'',ok:['Mia liest'],end:'.'}]}]);
  const field=q('.gr-tl input');
  field.value='Mia';
  field.dispatchEvent(new w.Event('input',{bubbles:true}));
  assert.equal(q('.up-check-one').hidden,false);
  click('.up-check-one');
  assert.equal(q('.up-response').dataset.correct,'false');
  field.value='Mia liest';
  field.dispatchEvent(new w.Event('input',{bubbles:true}));
  assert.equal(q('.up-response').dataset.correct,'true');
  assert.equal(api.attempts().length,0);
});
test('3D pronouns follow the same player from a new point of view',()=>{
  const {line,changeSpeaker}=require('../grammatik/verstehen/roles.mjs');
  for(const speaker of [0,1]){
    const cue=line(speaker,'ich'),other=changeSpeaker(cue,1-speaker);
    assert.equal(other.player,cue.player);
    assert.equal(other.text,'Du spielst mit dem Ball.');
    assert.equal(line(other.speaker,'sie').text,'Sie spielt mit dem Ball.');
    assert.equal(changeSpeaker(line(speaker,'wir'),1-speaker).text,'Wir spielen mit dem Ball.');
  }
});
