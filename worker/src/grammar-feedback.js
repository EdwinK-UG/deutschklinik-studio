import {authenticated} from './control.js';

// Stable IDs in course order. A test compares each group with the public catalog.
const course={
  A1:[1,2,3,4,10,11,12,14,49,15,16,47,17,18,19,20,21,5,6,7,8,48,9,32,33,34,35,25,26,44],
  A2:[13,45,46,50,22,23,24,31,27,28,29,30,36,37,38,39,40,41,42,51],
  B1:[54,55,56,57,58,59,66,67,60,61,62,63,64,65,43,68,69,70,71,84,85,72,73,74,75,76,77,78,79,80,81,52,53,82,83],
  B2:[86,87,88,89,90,91,94,95,96,97,98,99,100,105,109,110,111,112,113,114,116,120,122,123,124,125,126,127,128,130,131,133,134,136,137,138,139,140,141,142,143,144,146,147,148,149,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,169,170,176],
  C1:[401,407,408,410,412,413,414,415,417,418,419,426,427,428,429,430,431,432,437,439,440,441,443,445,446,449,453,456,457,461,463,464,465,466,467,468,471,472,473,475,479,482,483,484,485,486,487,488]
};
// A1 vocabulary topics, and the parts of the course a report can come from.
const topics={A1:[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216]};
export const AREAS=['course','page','film','preview3d','explain','examples','practice','exercise','speak','words','cards','lesson','game'];
export const REASONS=['hard','mistake','sound','picture','broken','good'];
const reply=(status,data,h)=>new Response(JSON.stringify(data),{
  status,headers:{...h,'Content-Type':'application/json','Cache-Control':'private, no-store'}
});
async function founder(req,env){
  const base=new URL(env.SUPABASE_URL);
  if(base.protocol!=='https:')return false;
  const r=await fetch(new URL('/rest/v1/rpc/is_founder',base),{
    method:'POST',body:'{}',redirect:'manual',signal:AbortSignal.timeout(7000),
    headers:{apikey:env.SUPABASE_PUBLISHABLE_KEY,Authorization:req.headers.get('Authorization'),'Content-Type':'application/json'}
  });
  return r.ok&&await r.json()===true;
}
export function readContext(b){
  if(!b||!Object.hasOwn(course,b.level)||typeof b.level!=='string'||!course[b.level].includes(b.n))return;
  const {n,level,index,number,view,lang,render}=b;
  if(!Number.isInteger(index)||index<0||index>100||!Number.isInteger(number)||number<1||number>999||
    ![0,1,2].includes(view)||!['de','fr','en','sw'].includes(lang)||!['3d','2d'].includes(render))return;
  const result={n,level,index,number,view,lang,render};
  for(const [key,length] of Object.entries({title:250,chapter:250,label:220,tab:220,part:120,selection:480,caption:1200,opened:24,build:64})){
    const v=b[key];
    if(typeof v!=='string'||v.length>length||(!v.trim()&&key!=='selection'))return;
    result[key]=v;
  }
  if(!Number.isFinite(Date.parse(b.opened))||new Date(b.opened).toISOString()!==b.opened)return;
  return result;
}
// Feedback on any part of the course (grammatik/feedback.mjs). Everything names the place; nothing names the person.
export function readSpot(b){
  if(!b||b.v!==2||typeof b.level!=='string'||!Object.hasOwn(course,b.level))return;
  const {n,level,number,area,lang,time,rating,reasons}=b;
  if(!AREAS.includes(area)||!['de','fr','en','sw'].includes(lang))return;
  if(area==='course'?n!==0||number!==0:!(course[level].includes(n)||topics[level]?.includes(n)))return;
  if(!Number.isInteger(number)||number<0||number>999)return;
  if(time!==null&&!(Number.isInteger(time)&&time>=0&&time<=86400000))return;
  if(rating!==null&&!(Number.isInteger(rating)&&rating>=1&&rating<=5))return;
  if(!Array.isArray(reasons)||reasons.length>REASONS.length||new Set(reasons).size!==reasons.length||!reasons.every(x=>REASONS.includes(x)))return;
  const result={v:2,level,n,number,area,lang,time,rating,reasons};
  for(const [key,length] of Object.entries({chapter:250,section:120,item:120,label:220,text:1200,spot:80,version:64,build:64,device:60,opened:24})){
    const v=b[key];
    if(typeof v!=='string'||v.length>length)return;
    result[key]=v;
  }
  if(!result.section.trim()||!/^[\w.-]*$/.test(result.spot))return;
  if(!Number.isFinite(Date.parse(b.opened))||new Date(b.opened).toISOString()!==b.opened)return;
  return result;
}
export async function grammarFeedback(req,env,h,checks={}){
  const url=new URL(req.url);
  if(url.pathname==='/grammar-feedback/owner'){
    if(req.method!=='GET')return reply(405,{},h);
    const user=await (checks.authenticate||authenticated)(req,env,h);
    if(user instanceof Response)return user;
    if(!await (checks.founder||founder)(req,env))return reply(403,{},h);
    const before=Number(url.searchParams.get('before')||Number.MAX_SAFE_INTEGER);
    if(!Number.isSafeInteger(before)||before<1)return reply(400,{},h);
    const {results}=await env.DB.prepare('SELECT id,created,context,topic,note FROM grammar_feedback WHERE id<?1 ORDER BY id DESC LIMIT 51').bind(before).all();
    return reply(200,{items:results.slice(0,50).map(row=>({...row,context:JSON.parse(row.context)})),more:results.length>50},h);
  }
  if(req.method!=='POST')return reply(405,{},h);
  if(!req.headers.get('content-type')?.startsWith('application/json'))return reply(415,{},h);
  if(Number(req.headers.get('Content-Length'))>16384)return reply(413,{},h);
  let b;
  try{
    const text=await req.text();
    if(text.length>16384)return reply(413,{},h);
    b=JSON.parse(text);
  }catch{return reply(400,{},h);}
  // v 2: a report on any part of the course; without v: on an explanation example (verstehen/feedback.mjs).
  const spot=b?.v===2,context=spot?readSpot(b):readContext(b);
  if(!context||typeof b.note!=='string'||b.note.length>1200)return reply(400,{},h);
  if(spot?!(context.rating||context.reasons.length||b.note.trim()):!(['words','scene','tech'].includes(b.topic)&&b.note.trim()))return reply(400,{},h);
  const topic=spot?context.reasons[0]||'rating':b.topic;
  const created=new Date().toISOString(),day=created.slice(0,10);
  const key=day+'|grammar|'+(req.headers.get('CF-Connecting-IP')||'')+'|'+(env.FEEDBACK_SALT||'grammar-feedback');
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key));
  const visitor=Array.from(new Uint8Array(digest,0,12),x=>x.toString(16).padStart(2,'0')).join('');
  const result=await env.DB.prepare(`INSERT INTO grammar_feedback(created,day,visitor,chapter,context,topic,note)
    SELECT ?1,?2,?3,?4,?5,?6,?7 WHERE (SELECT COUNT(*) FROM grammar_feedback WHERE day=?2 AND visitor=?3)<?8`)
    .bind(created,day,visitor,context.n,JSON.stringify(context),topic,b.note.trim(),spot?100:20).run();
  return result.meta.changes===1?reply(202,{saved:true},h):reply(429,{saved:false},h);
}
