const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {JSDOM}=require('jsdom');
const {enhance,imagePath}=require('../grammatik/a1.mjs');
const {createActivity}=require('../grammatik/activities/explore.mjs');
const grammar=fs.readFileSync(path.join(__dirname,'../grammatik/grammatik.js'),'utf8');
const groups=vm.runInNewContext(grammar.match(/const GROUPS = (\[[\s\S]*?\n\]);/)[1]);
const chapters=Array.from(groups.filter(g=>!g.vocab).flatMap(g=>g.ch));
const course={};
for(const level of ['A2','B1','B2','C1','Liste']){
  const moduleName=level==='Liste'?'ref':level.toLowerCase();
  const lessons=require('../grammatik/activities/'+moduleName+'.mjs').default;
  test(level+' has a bespoke activity for every course entry',()=>{
    const expected=chapters.filter(row=>row[3]===level).map(row=>row[0]);
    assert.deepEqual(new Set(Object.keys(lessons).map(Number)),new Set(expected));
  });
  for(const [id,entry] of Object.entries(lessons))course[id]=createActivity(Number(id),entry);
}
const plain=text=>text.replace(/[~\[\]]/g,'');
test('all prompts, audio text, answers and illustrations agree with the examples',()=>{
  const titles=new Set();
  for(const {n,title,items,checks} of Object.values(course)){
    assert.ok(!titles.has(title),title);
    titles.add(title);
    assert.ok(checks.length>=3,String(n));
    assert.equal(items.length,checks.length);
    for(const [index,[pic,label,source,target]] of items.entries()){
      const [,gap,options,clue,context]=checks[index];
      const choices=options.split('|');
      assert.ok(label && clue && context.includes(plain(source)));
      assert.equal(new Set(choices).size,3,n+' '+options);
      assert.equal(gap.split('__').length,2);
      assert.equal(gap.replace('__',choices[0]),plain(target));
      assert.match(target,/^[^\[\]]*\[[^\[\]]+\][^\[\]]*$/);
      assert.equal((source+target).split('~').length%2,1);
      if(pic.startsWith('#')) assert.equal(n,36);
      else for(const key of pic.split(/[>+]/))assert.ok(fs.existsSync(path.join(__dirname,'..',imagePath(key))),key);
    }
  }
});
function setup(n,lang='de'){
  const {window}=new JSDOM(`<article>
    <div class="gr-hero"><div class="gr-intro"></div></div>
    <section id="grs-v">
      <div data-film-host class="gr-cream"><canvas></canvas><video></video></div>
      <div class="gr-concept"><figure></figure><div class="gr-cream"><h3>Original</h3></div></div>
      <div class="gr-cream gr-ref"><input value="finden"><div class="gr-tblw"><table class="gr-grid"><tr><td>Wort</td><td>Form</td></tr></table></div></div>
    </section>
    <section id="grs-b"><ul class="gr-exs"><li><span class="s">Ich lese.</span></li></ul></section>
    <section id="grs-u"><input value="ungraded"></section></article>`);
  const page=window.document.querySelector('article');
  const q=s=>page.querySelector(s),all=s=>[...page.querySelectorAll(s)];
  const originals=all('video,canvas,[data-film-host],figure,.gr-ref,#grs-u');
  const before=originals.map(x=>x.outerHTML);
  const start=()=>enhance(page,{n,lang,fmt:s=>s,H:s=>s,sayBtn:s=>'<button data-say="'+s+'"></button>',activity:course[n]});
  start();start();
  const voice=()=>q('.gx-lines [data-say]').dataset.say;
  const click=(s,i=0)=>all(s)[i].click();
  return {q,all,click,voice,finish(){
    assert.deepEqual(originals.map(x=>x.outerHTML),before);
    assert.ok(originals.every(x=>x.isConnected));
    window.close();
  }};
}

test('the complete course supports switching, comparison, practice, correction and reset without replacing media or reference lists',()=>{
  for(const {n,items,mode,task} of Object.values(course)){
    const {all,q,click,voice,finish}=setup(n,'en');
    assert.equal(all('.gx-lab').length,1);
    assert.ok(q('.gx-lab + .gr-concept > figure'));
    for(const [i,[,label,source,target]] of items.entries()){
      click('.gx-choices button',i);
      assert.equal(voice(),plain(target),n+' '+label);
      click('.gx-tabs button',2);
      assert.equal(voice(),plain(source));
      assert.equal(all('.gx-lines [data-say]').length,2);
      click('.gx-tabs button',1);
    }
    click('.gx-toggle');
    assert.ok(q(mode==='punct'?'.gx-commas':'.gx-bank'));
    for(const [index,[,,,target]] of items.entries()){
      click('.gx-choices button',index);
      const text=plain(target),key=target.match(/\[([^\]]+)\]/)[1];
      if(task==='find'||task==='ending'){
        const buttons=all('.gx-bank button');
        const blank=q('.gx-response').textContent;
        // Identical articles and relative pronouns occupy different positions.
        const before=target.split('[')[0].trim().split(/\s+/).filter(Boolean);
        const match=task==='ending'?
          buttons.find(b=>blank.replace('___',b.textContent)===text):buttons[before.length];
        if(task==='find')assert.equal(match.textContent.replace(/[,.;!?]+$/,''),key);
        assert.ok(match,n+' '+text);
        match.click();
      }else if(task==='build'){
        let rest=text;
        while(rest){
          const word=all('.gx-bank button:not(:disabled)').find(b=>rest===b.textContent||rest.startsWith(b.textContent+' '));
          assert.ok(word,n+' '+rest);
          rest=rest.slice(word.textContent.length).trimStart();
          word.click();
          assert.ok(word.disabled);
        }
      }else{
        const words=text.split(' ');
        for(const [i,button] of all('.gx-commas .gx-button').entries())if(words[i].endsWith(','))button.click();
        click('.gx-play .pp-action');
        assert.equal(q('.gx-commas [data-miss="1"]'),null);
      }
      assert.equal(q('.gx-response [data-say]')?.dataset.say,text,n+' '+text);
    }
    click('.a1-reset');
    assert.equal(voice(),plain(items[0][3]));
    const buttons=all('.gx-check .a1-option'),right=items[0][3].match(/\[([^\]]+)\]/)[1];
    buttons.find(b=>b.textContent!==right).click();
    assert.ok(q('.gx-check .pp-action').hidden);
    buttons.find(b=>b.textContent===right).click();
    assert.equal(q('.gx-check [data-say]').dataset.say,plain(items[0][3]));
    click('.gx-check .pp-action');
    assert.match(q('.a1-progress').textContent,/^2 /);
    finish();
  }
});
test('adjective choices vary the ending, and interchangeable connectors never compete',()=>{
  for(const [i,stem] of ['klein','rot','neu'].entries()){
    const choices=course[41].checks[i][2].split('|');
    assert.ok(choices.every(word=>word.startsWith(stem)));
  }
  for(const [n,pair] of [[152,['weil','da']],[412,['selbst wenn','auch wenn']]]){
    for(const [, ,options] of course[n].checks.slice(0,2)){
      const words=options.toLowerCase().split('|');
      assert.equal(words.filter(word=>pair.includes(word)).length,1);
    }
  }
});
test('changing each object adjusts the order, including accusative before dative',()=>{
  const {click,voice,finish}=setup(22);
  assert.equal(voice(),'Ich gebe es ihr.');
  click('.gx-thing');assert.equal(voice(),'Ich gebe ihr das Buch.');
  click('.gx-person');assert.equal(voice(),'Ich gebe Mia das Buch.');
  click('.gx-thing');assert.equal(voice(),'Ich gebe es Mia.');
  finish();
});
test('a completed word bank speaks the selected passive sentence',()=>{
  const {click,voice,all,q,finish}=setup(62);
  const sentence=voice();
  click('.gx-toggle');
  for(const word of sentence.split(' '))all('.gx-bank button').find(b=>b.textContent===word).click();
  assert.equal(q('.gx-response [data-say]').dataset.say,sentence);
  finish();
});
test('the degree of certainty selects the modal verb',()=>{
  const {q,voice,finish}=setup(131);
  const input=q('.gx-rank');
  assert.match(voice(),/könnte/);
  input.value='2';
  input.dispatchEvent(new input.ownerDocument.defaultView.Event('input'));
  assert.match(voice(),/muss/);
  finish();
});
test('the embedded relative clause needs two commas',()=>{
  const {q,all,click,finish}=setup(487);
  click('.gx-toggle');
  click('.gx-play .pp-action');
  const missed=all('.gx-commas [data-miss="1"]');
  assert.equal(missed.length,2);
  missed.forEach(b=>b.click());
  click('.gx-play .pp-action');
  assert.equal(q('.gx-response [data-say]').dataset.say,'Der Plan, den sie vorstellte, überzeugte alle.');
  finish();
});
