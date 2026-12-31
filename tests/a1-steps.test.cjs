// The step lessons of all 30 A1 chapters: complete, playable and with a hint for every mistake.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const D='grammatik/mit-liv/';
const box={console,matchMedia:()=>({matches:false}),Image:class{}};box.window=box;vm.createContext(box);
for(const f of ['steps-props','steps-scenes'])vm.runInContext(fs.readFileSync(D+f+'.js','utf8'),box);
vm.runInContext('window.LivStage=LivStage',box);
for(let n=1;n<=30;n++)vm.runInContext(fs.readFileSync(D+'schritte/'+n+'.js','utf8'),box);

test('Every chapter has seven scenes that end with something to keep',()=>{
  for(let n=1;n<=30;n++){
    const L=box.LivSteps[n];
    assert.ok(L.title&&L.lead,'chapter '+n);assert.equal(L.clips.length,7,'chapter '+n);
    for(const C of L.clips){
      assert.ok(C.de&&C.en&&C.art,n+' '+C.de);
      assert.equal(C.steps.at(-1).kind,'keep',n+' '+C.de);
      assert.ok(C.steps.length>=5,n+' '+C.de);
    }
  }
});

test('Every picture can be drawn',()=>{
  for(let n=1;n<=30;n++){
    const L=box.LivSteps[n],known=k=>L.shots?.[k]??box.LivShots?.[k];
    const look=k=>{
      const line=typeof k==='string'&&!k.includes('|')?known(k):k;
      assert.ok(line,n+' '+k);
      if(typeof line==='string')box.LivStage.compile(line);
    };
    for(const C of L.clips){
      look(C.art);
      for(const s of C.steps){if(s.shot)look(s.shot);if(s.kind==='ear'&&s.opts)s.opts.forEach(look)}
    }
  }
});

test('Sounds are short cuts and every wrong answer has its own hint',()=>{
  for(let n=1;n<=30;n++)box.LivSteps[n].clips.forEach((C,c)=>C.steps.forEach((s,i)=>{
    const at=`${n}: ${c+1}-${i+1}`;
    if(['say','ear','gap','build'].includes(s.kind))assert.ok(s.au,at);
    for(const cut of [s.au,s.intro,...(s.rows||[]).map(r=>r[3]),...(s.more?.rows||[]).map(r=>r[3])])
      if(cut)assert.ok(cut[2]>cut[1]&&cut[2]-cut[1]<16,at);
    if(s.kind==='gap'){
      assert.ok(s.opts.includes(s.right),at);
      for(const o of s.opts)if(o!==s.right)assert.ok(s.fb[o],at+' '+o);
    }
    if(s.kind==='ear')for(let k=0;k<(s.opts||s.text).length;k++)if(k!==s.right)assert.ok(s.fb[k],at+' choice '+k);
    if(s.kind==='build'){
      assert.ok(s.fb,at);
      assert.deepEqual([...s.order].sort((a,b)=>a-b),[...Array(s.de.split(' / ').length).keys()],at);
    }
  }));
});

test('A listening step accepts the picture of the sentence it plays',()=>{
  let compared=0;
  for(let n=1;n<=30;n++){
    const steps=box.LivSteps[n].clips.flatMap(C=>C.steps),said=steps.filter(s=>s.shot&&s.au&&s.kind!=='ear');
    for(const s of steps){
      if(s.kind!=='ear'||!s.opts)continue;
      const [id,a,b]=s.au;
      const pictures=said.filter(x=>x.au[0]===id&&Math.min(x.au[2],b)-Math.max(x.au[1],a)>.6*(b-a)).map(x=>x.shot);
      if(!pictures.some(p=>s.opts.includes(p)))continue;
      compared++;
      assert.ok(pictures.includes(s.opts[s.right]),`${n}: „${s.say}“ accepts ${s.opts[s.right]}`);
    }
  }
  assert.ok(compared>=118,'only '+compared+' compared');
});
