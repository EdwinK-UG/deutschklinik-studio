// k87 German: reviewed script, boards and shared station staging.
import fs from 'node:fs';
import { film, textPack, STAGING } from './staging.mjs';
import { compileScene, staging } from '../../../tools/scene-compile.mjs';
const here=new URL('.',import.meta.url).pathname;
const old=fs.existsSync(here+'lines.json')?JSON.parse(fs.readFileSync(here+'lines.json','utf8')):{lines:{}};
const md=fs.readFileSync(here+'../../films-b2c1/de/k87.md','utf8');
const T=textPack(md,'de');
for(const [id,l] of Object.entries(T.lines)) {const p=old.lines[id];if(p&&p.who===l.who&&p.text===l.text&&p.audio)Object.assign(l,{audio:p.audio,hash:p.hash});}
const F=film(T), title=md.match(/^# (.*?) —/m)[1];
const out={chapter:87,level:'B2',lang:'de',title,start:{title:'Sturm am Bahnhof',text:'Verbinde Sätze und stelle die Weichen für die Wortstellung.'},lines:T.lines,strips:T.strips,boards:T.boards,parts:{choice:'Tippe die passende Antwort an.',act:'Tippe an und schau, was passiert.',order:'Tippe die Teile in der richtigen Reihenfolge an.',type:'Schreib den Satz.'},why:{first:'Schau auf den Anfang.',mid:'Schau auf die Wortstellung.',form:'Schau auf die Wortstellung.',type:'Schau dir die Aufgabe und deinen Satz noch einmal an.',t_end:'Schau auf das Satzende.',v_1:'Schau auf das Verb.',v_2:'Schau auf das Verb.',caps:'Fast! Schau auf die großen und kleinen Buchstaben.'},practice:F.practice,acts:F.acts};
const v1=compileScene(out,'k87-shoulder',staging({...STAGING,practice:F.practiceStage}));
fs.writeFileSync(here+'lines.json',JSON.stringify(v1,null,1)+'\n');
console.log(Object.keys(v1.lines).length,'lines,',v1.acts.length,'acts');
