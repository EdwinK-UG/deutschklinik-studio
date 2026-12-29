import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {grammarFeedback,readContext} from '../src/grammar-feedback.js';

const note={level:'A1',n:1,number:1,chapter:'Personalpronomen',title:'Drei Rollen im Gespräch',part:'roles.sie',index:2,
  label:'sie',tab:'sie',view:1,render:'3d',caption:'Sie spielt mit dem Ball.',selection:'Liv → Minka · sie = Luna',
  lang:'de',build:'preview',topic:'scene',note:'Test',opened:new Date().toISOString()};
function env(){
  const db=new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../migrations/0013_grammar_feedback.sql',import.meta.url),'utf8'));
  return {DB:{prepare(sql){return {bind(...args){
    const stmt=db.prepare(sql);
    const named=Object.fromEntries(args.map((a,i)=>[String(i+1),a]));
    return {run:()=>({meta:stmt.run(named)}),all:()=>({results:stmt.all(named)})};
  }};}}};
}
const request=b=>new Request('https://example.org/grammar-feedback',{method:'POST',headers:{
  'Content-Type':'application/json','CF-Connecting-IP':'192.0.2.1'},body:JSON.stringify(b)});
test('all 199 stable grammar IDs are accepted at exactly their published level',()=>{
  const src=readFileSync(new URL('../../grammatik/grammatik.js',import.meta.url),'utf8');
  const groups=runInNewContext(src.match(/const GROUPS = (\[[\s\S]*?\n\]);/)[1]);
  let count=0;
  for(const g of groups.filter(g=>!g.vocab))for(const [n,,,level] of g.ch){
    if(!['A1','A2','B1','B2','C1'].includes(level))continue;
    assert.ok(readContext({...note,n,level}),String(n));count++;
    assert.equal(readContext({...note,n,level:level==='B2'?'A2':'B2'}),undefined);
  }
  assert.equal(count,199);
});
test('owner-only inbox retains selected context and excludes address, account and arbitrary fields',async()=>{
  const e=env(),owner=new Request('https://example.org/grammar-feedback/owner');
  const auth={authenticate:async()=>({id:'founder'}),founder:async()=>true};
  for(const bad of [{n:0},{note:' '},{note:'x'.repeat(1201)},{lang:'xx'},{index:-1},{part:null},{topic:'spam'},{view:3},{render:'film'}]){
    assert.equal((await grammarFeedback(request({...note,...bad}),e,{})).status,400);
  }
  const r=await grammarFeedback(request({...note,email:'private@example.org'}),e,{});
  assert.equal(r.status,202);
  assert.equal((await grammarFeedback(owner,e,{})).status,401);
  assert.equal((await grammarFeedback(owner,e,{}, {...auth,founder:async()=>false})).status,403);
  const {items}=await (await grammarFeedback(owner,e,{},auth)).json();
  assert.equal(items.length,1);
  assert.deepEqual(items[0].context,readContext(note));
  assert.ok(!/192\.0\.2|private@example|visitor/.test(JSON.stringify(items)));
  for(let i=1;i<=20;i++)assert.equal((await grammarFeedback(request(note),e,{})).status,i===20?429:202);
});
