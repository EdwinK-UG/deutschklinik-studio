const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const read=path=>fs.readFileSync('grammatik/'+path,'utf8');
const C1Concepts=require('../grammatik/c1/concepts.js');
const window={C1Concepts};
vm.runInNewContext(read('c1/guide.js'),{window});
const {sequence,forFrame,lessonContext}=window.C1Guide;
const catalog=vm.runInNewContext(read('catalog.js')+'\nLESSON_EXERCISES');

test('C1 chapters cover every graded catalog item once and each concept has a German check with feedback',()=>{
  const ids=Object.keys(catalog).map(Number).filter(n=>n>400&&n<490);
  assert.deepEqual(Object.keys(C1Concepts).map(Number),ids);
  assert.equal(ids.length,48);
  let clips=0,checks=0;
  for(const n of ids){
    const list=Array.from(catalog[n]).map(([id,title,flag])=>({id,title,graded:!(flag&2)}));
    const scenes=sequence(n,list,true);
    const ids=list.filter(x=>x.graded).map(x=>x.id).sort();
    assert.deepEqual(C1Concepts[n].flatMap(x=>x[2]).sort(),ids,'chapter '+n);
    assert.deepEqual(Array.from(scenes.flatMap(s=>s.tasks)).sort(),ids);
    assert.equal(scenes[0].title,'Opening scene');
    assert.equal(scenes.at(-1).title,'Further practice');
    assert.equal(scenes.at(-1).tasks.length,0);
    for(const s of scenes.filter(s=>s.question)){
      const parts=s.question.split(/\[([^/\]]+)\/([^\]]+)\]/);
      assert.equal(parts.length,4,s.question);
      assert.notEqual(parts[1],parts[2]);
      assert.ok(s.hint.length>20);
      checks++;
    }
    clips+=scenes.length;
  }
  assert.equal(clips,485);
  assert.equal(checks,207);
});

test('C1 clips isolate one act without shortening a later replay of the whole film',()=>{
  for(const n of [401,408,414,439,482]){
    const key='k'+n+([439,482].includes(n)?'b':'')+'-en-long|data|-';
    const original={chapter:n,acts:[{name:'Opening'},{name:'A detail'}]};
    const audio={[key]:{say:JSON.stringify(original)},line:{seconds:12}};
    const first=forFrame(audio,n,1);
    assert.deepEqual(JSON.parse(first[key].say).acts,[original.acts[1]]);
    assert.deepEqual(JSON.parse(audio[key].say),original);
    assert.equal(first.line,audio.line);
    assert.throws(()=>forFrame(audio,n,2));
  }
  for(const n of [413,417,418]){
    const key='k'+n+(n===413?'-film':'-en-long')+'|data|-';
    const field=n===413?{film:{sect:[{at:0},{at:80}]}}:n===417?{titleList:['a','b']}:{sections:['a','b']};
    const audio={[key]:{say:JSON.stringify({id:n,...field})}};
    assert.equal(forFrame(audio,n,1),audio);
    assert.throws(()=>forFrame(audio,n,2));
  }
});

test('Liv receives the current C1 rule and teaching examples without exercise solutions or learner data',async()=>{
  const c={n:408,title:'Satzbau',intro:'German word order',examples:['Die Kommission tagt.'],user:'private-name'};
  const scenes=sequence(c.n,[],false);
  const ctx=lessonContext(c,scenes,2,{items:['((hidden-key|choice))'],given:'private-input'});
  const {lessonPack,packed}=await import('../grammatik/mit-liv/live-pack.mjs');
  const {lessonIndex}=await import('../grammatik/mit-liv/live-context.mjs');
  const pack=packed(lessonPack({chapter:c.n,...ctx}));
  const index=lessonIndex({rows:ctx.rows,cards:new Map()},{cards:[],rows:[]},ctx.title);
  assert.match(ctx.focus,/Zwei Objekte/);
  for(const guide of [pack,index]){
    const json=JSON.stringify(guide);
    assert.ok(json.includes(scenes[2].hint));
    assert.ok(json.includes(c.examples[0]));
    assert.doesNotMatch(json,/hidden-key|private-|ihr es|https?:/);
  }
});
