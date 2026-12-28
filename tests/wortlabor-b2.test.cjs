const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const crypto = require('node:crypto');
const root = 'grammatik/wortlabor/b2/';
const page = fs.readFileSync(root+'index.html','utf8');
const engine = fs.readFileSync('grammatik/grammatik.js','utf8');
const get = n => JSON.parse(fs.readFileSync(root+'sets/'+n+'.json','utf8'));
const counts = [80,77,97,98,93,107,91,105,107,109,103,102,97];
const context = vm.createContext({window:{addEventListener(){}, APP_CONFIG:{openAccess:true}},
  document:{addEventListener(){}}, location:{hash:''}});
vm.runInContext(engine,context);
const gram = context.window.GRAM;

test('B2 menus, sections, card keys and graded practice use the same 13 sets',()=>{
  for (const m of page.matchAll(/<script>([\s\S]*?)<\/script>/g)) new vm.Script(m[1]);
  assert.match(page,/choosePlan\(\)/);
  assert.match(page,/lesson\.viewer/);
  const topics = Array.from(gram.chapters()).filter(c=>c.level==='B2' && c.vocab);
  assert.deepEqual(topics.map(c=>c.no),counts.map((_,i)=>i+1));
  const keys=new Set();
  for(const [i,ch] of topics.entries()) {
    const n=281+i;
    assert.equal(ch.n,n);
    const data=get(n), c=gram._test.b2Topic(data);
    assert.equal(c.title,ch.title);
    assert.equal(c.words.length,counts[i]);
    const heads=c.words.map(w=>w.w);
    assert.equal(new Set(heads).size,heads.length);
    assert.deepEqual(Array.from(c.wordlist.flatMap(g=>g.rows.flat())).sort(),[...heads].sort());
    const cards=gram._test.b2Cards(c,heads);
    assert.equal(cards.length,c.words.length);
    for(const card of cards){
      assert.equal(card.b2,true);
      assert.ok(heads.includes(card.display));
      assert.ok(card.examples[0].de && card.examples[0].en);
      keys.add(card.id);
    }
    assert.equal(c.exercises.length,10);
    assert.equal(c.speak.gen().length,8);
    for(const ex of c.exercises) for(let j=0;j<5;j++){
      const items=ex.gen();
      assert.equal(items.length,6);
      if(ex.type==='match'){
        for(const side of ['l','r'])assert.equal(new Set(items.map(x=>x[side])).size,6);
      }
      if(ex.type==='choice')for(const text of items)assert.match(text,/\(\([^()]+\|[^()]+\)\)/);
      if(ex.type==='fill')for(const text of items)assert.match(text,/\[\[[^\]]+\]\]/);
      if(ex.type==='type')for(const entry of items)assert.ok(entry.ok[0] && entry.q);
    }
  }
  assert.equal(keys.size,1266);
});

test('all B2 entries have five activities, distinct photos and matching German clips',()=>{
  const ids=new Set(),images=new Set(), version=crypto.createHash('sha256').update(page);
  let verbs=0;
  for(let n=281;n<=293;n++){
    version.update(fs.readFileSync(root+'sets/'+n+'.json'));
    const {words}=get(n);
    for(const [i,w] of words.entries()){
      if(w.ps==='v')verbs++;
      assert.ok(w.en && w.tip && w.note && w.section && w.h && w.w);
      assert.equal(w.pair.length,3);
      assert.equal(w.story.length,4);
      assert.equal(w.talk.length,4);
      assert.notEqual(w.story[2],w.story[3]);
      for(const sentence of [w.talk[2],w.story[0]])assert.match(sentence,/\[[^\]]+\]/);
      for(const excluded of w.avoid||[])assert.ok(words[excluded].avoid.includes(i));
      const texts=[w.h,w.pair.slice(0,2).join(' '),w.talk[0],w.talk[2].replace(/[\[\]]/g,''),w.note];
      assert.deepEqual(w.clips,texts.map(t=>crypto.createHash('sha256').update(t).digest('hex').slice(0,18)));
      for(const key of w.clips)ids.add(key);
      assert.ok(w.by && w.url.startsWith('https://www.pexels.com/photo/'));
      const img=fs.readFileSync(root+'photos/'+w.photo+'.jpeg');
      assert.equal(img.readUInt16BE(0),0xffd8);
      assert.equal(img.readUInt16BE(img.length-2),0xffd9);
      images.add(w.photo);
    }
  }
  assert.ok(engine.includes("const b2PracticeVersion = '" + version.digest('hex').slice(0,12) + "'"));
  assert.equal(verbs,482);
  assert.equal(images.size,1266);
  assert.equal(ids.size,6271);
  for(const key of ids){
    const clip=fs.readFileSync(root+'audio/'+key[0]+'/'+key+'.mp3');
    assert.ok(clip.length>500);
    assert.equal(clip.readUInt16BE(0)&0xffe0,0xffe0);
  }
});

test('open B2 requests carry no credentials and discard responses across account changes',async()=>{
  const listeners={}, CH={}, config={openAccess:true};
  let reply,request;
  const env=vm.createContext({CH, cur:null,curView:null, acct:()=>null, allowed:()=>true,
    window:{addEventListener:(event,fn)=>listeners[event]??=fn,APP_CONFIG:config},
    fetch:(url,opts)=>new Promise(resolve=>{request={url,opts};reply=resolve}),
    b2Topic:gram._test.b2Topic});
  vm.runInContext(engine.slice(engine.indexOf('let lessonEpoch'),engine.indexOf('function jump(anchor)')),env);
  const load=env.loadChapter(281);
  await new Promise(setImmediate);
  assert.match(request.url,/^grammatik\/wortlabor\/b2\/sets\/281\.json\?v=/);
  assert.equal(request.opts.credentials,'omit');
  assert.equal(request.opts.headers,undefined);
  listeners['acct:out']();
  reply(Response.json(get(281)));
  await assert.rejects(load,/account changed/);
  assert.deepEqual(CH,{});
  const next=env.loadChapter(281);
  await new Promise(setImmediate);
  reply(Response.json(get(281)));
  assert.equal((await next).words.length,80);
  config.openAccess=false;
  await assert.rejects(env.loadChapter(281),/Enrolment required/);
});

test('a B2 game launched from the menu generates complete rounds before a chapter is rendered',async()=>{
  context.fetch=async url=>Response.json(get(Number(url.match(/sets\/(\d+)\.json/)[1])));
  for(let n=281;n<=293;n++){
    const questions=await gram.quiz(n,60);
    assert.equal(questions.length,60);
    for(const q of questions){
      assert.ok(q.p && !/undefined|\[\[|\{p:/.test(q.p));
      if(q.t==='mc')assert.ok(q.o[q.c] && new Set(q.o).size===q.o.length);
      else assert.ok(q.ans.length && q.ans[0]);
    }
  }
});
