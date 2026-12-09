// Which word cards on the line cover each other once each beat has run? Checks every act and practice state in the built
// lines.json (not staging.mjs), for the two tightest pictures. Cues and moves count with their end places.
import fs from 'node:fs';
const src=fs.readFileSync('.local/scenes/k86-long/staging.mjs','utf8');
const G=Function('return '+src.match(/const G=(\{[\s\S]*?\});/)[1])();
const em=t=>[...t.replace(/\{[a-z]:([^{}]*)\}/g,'$1')].reduce((n,c)=>n+(G[c]??1),1.2)+0.36*(t.match(/\{[a-z]:/g)||[]).length;
let bad=0;
for(const tag of ['k86-long','k86-en-long']){
 const L=JSON.parse(fs.readFileSync(`.local/scenes/${tag}/lines.json`));
 const run=(S,st)=>{if(Array.isArray(st))return st.forEach(x=>run(S,x));if(!st||typeof st!=='object')return;
  if(st.prop)for(const[k,v]of Object.entries(st.prop)){if(v===null)delete S[k];else S[k]={...(S[k]||{}),...v};}
  if(st.move)for(const[k,v]of Object.entries(st.move))if(S[k])S[k]={...S[k],...v};
  if(st.morph)for(const[k,v]of Object.entries(st.morph))if(S[k])S[k]={...S[k],word:v.to};
  if(st.cues)for(const c of st.cues)run(S,c[1]);};
 const look=(S,where)=>{for(const[z,edge]of[[54.9,9],[74.4,1.62]]){
   const c=Object.entries(S).filter(([,p])=>p.word&&p.alpha!==0&&(p.d??0)<0).map(([id,p])=>{const s=p.s??1,w=em(p.word)*12*s/z,h=22.8*s/z;let x=p.x;if(x>-3&&x<3)x=Math.min(x,edge-w/2);return{id,word:p.word,x,y:p.y,w,h};});
   for(let i=0;i<c.length;i++)for(let j=i+1;j<c.length;j++){const a=c[i],b=c[j],ox=(a.w+b.w)/2-Math.abs(a.x-b.x),oy=(a.h+b.h)/2-Math.abs(a.y-b.y);
    if(ox*z>1&&oy*z>3){bad++;console.log(`${tag} ${where} ${z}px/m: "${a.word}" × "${b.word}" ${(ox*z).toFixed(1)} px wide, ${(oy*z).toFixed(1)} px high`);}}}};
 L.acts.forEach(a=>{const S={};a.beats.forEach(b=>{run(S,b);const s=b.map(x=>x.say||x.line).find(Boolean);look(S,typeof s==='string'?s:s?.id);});});
 for(const p of L.practice){const S={};run(S,p.stage.start);look(S,p.src+' start');const R={...S};run(R,p.stage.right);look(R,p.src+' right');for(const[k,m]of Object.entries(p.stage.miss||{})){const M={...S};run(M,m);look(M,p.src+' miss '+k);}}
}
// The ground must reach past both edges of the widest picture (844 px at 54.9 px/m, plus 0.6 m to spare) at every camera place.
const world=JSON.parse(fs.readFileSync('assets/scene/sets/garten.json')).world,half=844/54.9/2+0.6;
for(const m of new Set(fs.readFileSync('.local/scenes/k86-long/lines.json','utf8').match(/"cam": ?\[\s*-?[\d.]+/g))){const x=+m.split('[')[1];
 if(x-half<world[0]||x+half>world[1]){bad++;console.log(`camera ${x}: the garden ends inside the picture (${world})`);}}
console.log(bad?bad+' problems':'no word card covers another; the garden fills every picture');
