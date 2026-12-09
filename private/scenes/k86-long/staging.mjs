// k86 · Wäschetag: one staging for both languages, scene format v1 only.
// Props are drawn above the people, so nothing big may stand where a person stands. The words on the line always show
// the sentence that is being said (or nothing); an empty place is null, never an empty card.
import { LINE, BASKET } from '../../../grammatik/buehne/sets/garten.js';
const at=(x,left=false,d=0.75)=>({x,d,left,show:true});
const say=id=>({say:id}), cam=x=>({cam:[x,1,0.8]});
const prop=o=>({prop:o}), move=o=>({move:o}), morph=o=>({morph:o});
const WS=0.8, MID=(LINE.x0+LINE.x1)/2, RIM=0.52, FRONT=0.95;
const paper=(word,x,y=LINE.y,o={})=>({word,x,y,d:LINE.d,s:WS,look:'paper',glow:0,alpha:1,...o});
const sign=(word,x)=>paper(word,x,1.44,{look:'wood',s:0.7});
const thing=(name,x,y=0,o={})=>({thing:name,x,y,d:FRONT,...o});
const carry=(name,x,y,who,o={})=>({thing:name,x,y,on:who,...o});
const inBasket=(word)=>paper(word,BASKET.x,RIM,{d:BASKET.d});
const basket=(name='waeschekorb')=>({basket:thing(name,BASKET.x,0,{d:BASKET.d})});
const hook=(word,o={})=>paper(word,LINE.hook.x+0.45,LINE.hook.y,o);
const C=-0.42, GATE=-5.5, TREE=6.4, BENCH=7.55;       // camera places; the set is drawn from -14.2 to 16.2 m
const LENA=-1.2, HUBER=0.85;
const spots={
 [C]:{lena:at(LENA),huber:at(HUBER,true)},
 [GATE]:{lena:at(-5.6),huber:at(-4.25,true)},
 [TREE]:{lena:at(5.35),huber:at(7.2,true)},
 [BENCH]:{lena:at(7.5,false,0),huber:at(8.8,true,0)}
};
const home=(cx=C,eve=0)=>[{place:spots[cx]},cam(cx),{set:{gate:0,eve,wind:0.3}},prop(basket())];
const flags=()=>prop({left:sign('{v:Position 2}',LINE.x0),tail:sign('{t:Ende}',LINE.x1)});
// [position 1, verb, middle, end]: position 1 lies in the basket, the rest hangs on the line
// The cards must not cover each other. Their text is never under 12 px (times s), so in metres they are widest where the
// picture is smallest. Two such pictures count: a phone held sideways with a second subtitle line (54.9 px a metre), and a
// 320 px phone (74.4 px, where an end word is pushed in to 1.62 m). First the outer cards move out (at most 0.25 m, the
// card stays at its post), then the middle moves over, and only then it shrinks. G: letter widths (em) of Fraunces 600.
const G={a:.596,b:.646,c:.531,d:.663,e:.572,f:.393,g:.577,h:.68,i:.354,j:.346,k:.632,l:.344,m:1.016,n:.69,o:.636,p:.658,q:.648,r:.52,s:.513,t:.397,u:.677,v:.567,w:.863,x:.588,y:.562,z:.525,'ä':.596,'ö':.636,'ü':.677,'ß':.658,
 A:.758,B:.757,C:.715,D:.834,E:.721,F:.671,G:.807,H:.913,I:.446,J:.595,K:.817,L:.686,M:1.023,N:.839,O:.82,P:.701,Q:.82,R:.797,S:.649,T:.684,U:.833,V:.762,W:1.126,X:.809,Y:.732,Z:.689,'Ä':.758,'Ö':.82,'Ü':.833,' ':.254,'.':.328,',':.328,'?':.548,'!':.376,'…':.942};
const em=t=>t?[...t.replace(/\{[a-z]:([^{}]*)\}/g,'$1')].reduce((n,c)=>n+(G[c]??1),1.2)+0.36*(t.match(/\{[a-z]:/g)||[]).length:0;
const VIEWS=[[54.9,9],[74.4,1.62]], GAP=3, r3=v=>Math.round(v*1000)/1000;
const room=(texts,out)=>{                        // the free place between verb and end card, and the widest scale that fits it, in every view
 const v=LINE.x0-out, e=LINE.x1+out, half=(t,z)=>em(t)*12*WS/z/2;
 const at=VIEWS.map(([z,edge])=>[texts[1]?v+half(texts[1],z)+GAP/z:v,texts[3]?Math.min(e,edge-half(texts[3],z))-half(texts[3],z)-GAP/z:1.6,half(texts[2],z)]);
 for(let k=1;k>0.5;k-=0.01){const lo=Math.max(...at.map(([L,,h])=>L+h*k)),hi=Math.min(...at.map(([,R,h])=>R-h*k));if(lo<=hi)return {k,v,e,mid:Math.max(lo,Math.min(hi,MID))};}
 throw Error('no room on the line: '+texts.join(' | '));
};
const wash=texts=>{
 let fit=null;for(let out=0;out<=0.2501;out+=0.05){const f=room(texts,out);if(!fit||f.k>fit.k+0.005)fit=f;if(fit.k>0.999)break;}
 const low=fit.k<0.85;if(low)fit={k:1,v:LINE.x0,e:LINE.x1,mid:MID};                 // too long to stay readable: it sags below the line, full size
 const xs=[BASKET.x,fit.v,fit.mid,fit.e];
 return prop(Object.fromEntries(xs.map((x,i)=>['w'+i,texts[i]?(i===0?inBasket(texts[0]):i===2?paper(texts[2],r3(x),low?LINE.y-0.37:LINE.y,{s:r3(WS*fit.k)}):paper(texts[i],r3(x))):null])));
};
const X=[BASKET.x,LINE.x0,MID,LINE.x1];
const bare=prop({w0:null,w1:null,w2:null,w3:null});
const before=word=>prop({ja:paper(word,BASKET.x,1.12,{d:BASKET.d})});          // "Ja," stays outside: above, not in, the basket
const clean=prop({hen0:null,hen1:null,hen2:null,one:null,ja:null,nein:null,phone:null,old:null,duvet:null,peg:null,today:null,eaten:null,subject:null,peg0:null,peg1:null,peg2:null,peg3:null,w0:null,w1:null,w2:null,w3:null,extra:null,sun:null,drop:null,wrong:null,cloth:null,sheet:null,sock:null,cake:null});
const hens=(x0,step,o={})=>prop(Object.fromEntries([0,1,2].map(i=>['hen'+i,thing('huhn',x0+i*step,0,{alpha:1,...o})])));
const hensTo=(x0,step,o={})=>move(Object.fromEntries([0,1,2].map(i=>['hen'+i,{x:x0+i*step,...o}])));
export function film(T){
 const cue=(id,key,step)=>({cues:[[T.cue[id][key],step]]});
 const actions={
 e01:[prop({sock:thing('socke',1,LINE.y-0.05,{d:LINE.d}),sheet:paper('Wäsche',MID,1.6,{s:1.1})})],
 l01:[{trig:{lena:'point'}},prop({phone:carry('handy',0.25,1.0,'lena',{s:1.3})}),{bubble:{who:'lena',pic:'anrufen'}}],
 h01:[{face:{huber:'surprised'}},{cues:[['weggeweht',move({sock:{x:-8,y:2.1,alpha:0,arc:0.6,dur:1.5}})]]}],
 e02:[prop({sheet:null,phone:null}),cue('e02',0,wash(['Nachher','{v:rufe}','ich dich','{t:zurück}'])),cue('e02',1,move({w1:{glow:1}})),cue('e02',2,move({w3:{glow:1}}))],
 e03:[wash(['Der Wind','{v:hat}','meine Socke','{t:weggeweht}'])],
 e04:[wash(['Nachher','{v:rufe}','ich dich','{t:zurück}']),{trig:{lena:'think'}}],
 e05:[flags(),cue('e05',0,move({left:{glow:1}}))],
 e06:[cue('e06',0,move({tail:{glow:1}}))],
 e07:[move({left:{glow:0},tail:{glow:0}}),prop({can:carry('giesskanne',0.3,0.62,'huber')}),wash(['Frau Huber','{v:gießt}','morgens die Tomaten',null])],
 h02:[prop({can:null}),wash(['Ich','{v:hänge}','noch schnell die Handtücher','{t:auf}']),{trig:{huber:'pull'}}],
 e08:[bare,prop({cut:paper('aufhängen',MID,1.75,{s:1}),scissors:thing('schere',MID-0.19,2.35,{d:LINE.d,s:1.2,rot:Math.PI/2})}),cue('e08',0,move({scissors:{y:1.94,dur:0.8}})),
  cue('e08',1,prop({scissors:null,w3:paper('{t:auf}',MID+0.3,1.75)})),cue('e08',1,morph({cut:{to:'{v:hänge}',fx:'flip'}})),
  cue('e08',1,move({cut:{x:LINE.x0,y:LINE.y,s:WS,dur:0.8,arc:0.4},w3:{x:LINE.x1,dur:0.8,arc:0.4}}))],
 l02:[prop({cut:null,scissors:null}),wash(['Ich','{v:will}','danach noch die Hecke','{t:schneiden}']),{trig:{lena:'point'}}],
 e09:[wash(['Frau Huber','{v:geht}','nachher noch','{t:einkaufen}'])],
 e10:[wash(['Der Wind','{v:hat}','meine Socke','{t:weggeweht}'])],
 e11:[wash(['Lena','{v:fährt}','jeden Tag','{t:Rad}'])],
 h03:[wash(['Ich','{v:bin}','nach der Gartenarbeit immer','{t:müde}']),{face:{huber:'smile'}}],
 e12:[clean,prop({left:null,tail:null}),cam(3.45),{place:{huber:at(1.85),lena:at(2.85)}},prop({pumpkin:thing('kuerbis',4.4,0,{d:0})}),cue('e12',0,move({pumpkin:{s:1.6,dur:6}})),cue('e12',1,prop({wish:{pic:'gewaechshaus',x:5.12,y:0.72,d:0.75,s:0.6,tone:'wish'}}))],
 // the basket: Lena goes off to the hedge after the sock
 e13:[wash(['Lena','{v:schneidet}','heute die Hecke',null]),{walk:{lena:-3.45}},cue('e13',0,wash(['Wann','{v:erntest}','du die Kartoffeln?',null]))],
 e14:[wash(['Lena','{v:schneidet}',null,null]),prop({today:paper('heute',-0.75),w2:paper('die Hecke',0.6)}),
  cue('e14',0,move({today:{x:BASKET.x,y:RIM,d:BASKET.d,arc:0.5,dur:0.9},w0:{x:-0.68,y:LINE.y,d:LINE.d,arc:0.7,dur:1.1}})),cue('e14',1,morph({today:{to:'Heute',fx:'flip'}})),cue('e14',1,move({w0:{glow:1}}))],
 e15:[prop({today:null}),wash(['Nachher','{v:rufe}','ich dich','{t:zurück}'])],
 h04:[wash([null,'{v:will}','ich heute einen Pflaumenkuchen','{t:backen}']),prop({duvet:thing('bettdecke',0.35,0.62,{s:0.72})}),
  {cues:[['Wie fast jeden Samstag',move({duvet:{x:BASKET.x,y:0.31,d:BASKET.d+0.02,arc:0.45,dur:0.9}})]]},{cues:[['will',prop({w0:paper('Wie fast jeden Samstag',BASKET.x,0.86,{d:BASKET.d+0.03})})]]}],
 e16:[],
 l03:[prop({duvet:null}),wash(['Wenn die Hecke fertig ist,','{v:helfe}','ich dir beim Kuchen',null]),{walk:{lena:LENA}},{wait:1.4}],
 e17:[cue('e17',0,{sfx:'click'}),cue('e17',0,move({w0:{glow:1},w1:{glow:1}})),{walk:{lena:-3.45}}],
 l04:[wash(['Diese Socke','{v:hast}','du bestimmt schon lange','{t:gesucht}']),prop({old:carry('sockealt',0.32,0.95,'lena',{s:1.5})}),{walk:{lena:LENA}},{wait:1.4}],
 e18:[{trig:{huber:'point'}},cue('e18',0,move({w0:{glow:1}}))],
 e19:[prop({old:null}),wash(['Nach dem Mittagessen','{v:backen}','wir den Kuchen',null]),prop({worm:thing('regenwurm',-1.72,0.12,{s:1.8})}),cue('e19',0,move({worm:{x:0.45,y:0.7,arc:0.1,dur:1.1}})),cue('e19',1,move({worm:{x:3,y:0.1,dur:1.2,arc:0.15}}))],
 // the garden gate: "Ja," and "Nein," stay outside, the sentence starts inside
 l05:[prop({basket:null}),{set:{gate:1}},{sfx:'creak'},prop({ja:paper('Ja,',-6.95,1.75),nein:paper('Nein,',-6.95,1.42),phone:carry('handy',0.25,1.0,'lena'),
  w0:paper('am Montag',-5.88),w1:paper('{v:bringe}',-4.78),w2:paper('…',-4.11),w3:paper('{t:mit}',-3.62)})],
 e20:[{set:{gate:0}},cue('e20',0,move({ja:{glow:1},nein:{glow:1}})),cue('e20',1,prop({one:sign('Position 1',-5.88)})),cue('e20',1,move({w0:{glow:1}}))],
 l06:[prop({phone:carry('handy',0.25,1.0,'lena')}),{trig:{lena:'point'}}],
 e21:[prop({phone:null}),wash(['Gestern','{v:hat}',null,'{t:verspätet}']),prop({w2:paper('{n:der Bus}',-0.1,LINE.y,{s:1.05}),peg:paper('{e:sich}',-0.95,1.4,{look:'wood'})}),
  cue('e21',0,move({peg:{y:LINE.y,dur:0.5}})),
  cue('e21',1,morph({w2:{to:'{n:er}',fx:'flip'}})),cue('e21',1,move({w2:{x:-1.08,s:WS,dur:0.7,arc:0.25},peg:{x:-0.5,dur:0.7}}))],
 // Lena picked more: the full basket stands by her, the half-full one by Frau Huber
 h05:[prop({basket:null,more:thing('apfelkorbvoll',4.75),apples:thing('apfelkorb',7.9)})],
 l07:[prop({more:null,apples:null,...basket()}),cam(C),{place:spots[C]},wash(['Dein Kürbis','{v:ist}','größer','{t:geworden}']),prop({cloth:paper('als der Kürbis von Herrn Berger beim Dorffest im letzten Herbst',MID,1.5,{s:0.7})}),
  {cues:[['als der Kürbis',move({cloth:{y:1.32,dur:1},w2:{y:1.6,dur:1}})]]}],
 e22:[cue('e22',0,morph({cloth:{to:'als der Kürbis …',fx:'fold'}})),cue('e22',0,move({cloth:{x:LINE.hook.x+0.45,y:LINE.hook.y,s:WS,dur:0.9,arc:0.2},w2:{y:LINE.y,dur:0.6}}))],
 e23:[{trig:{huber:'point'}}],
 e23b:[wash([null,null,'… dass Lena mehr Äpfel','{t:gepflückt} {v:hat}']),prop({cloth:hook('als sie')})],
 e24:[wash(['Ich','{v:habe}','so lange','{t:gewartet}']),prop({cloth:null,extra:hook('auf deinen Anruf')})],
 // the verb first: the basket is pushed aside, position 1 is gone
 l08:[move({basket:{x:-4.2,dur:0.8}}),wash([null,'{v:Hast}','du die Wäscheklammern','{t:mitgebracht}']),move({w1:{glow:1}})],
 h06:[{trig:{huber:'point'}},wash([null,'{v:Mach}','bitte das Tor','{t:zu}']),hens(0.9,0.5,{flip:true}),hensTo(-4.4,0.5,{dur:5,ease:'linear'})],
 e25:[wash([null,'{v:Rufen}','Sie mich bitte morgen','{t:an}'])],
 l09:[cam(BENCH),{place:spots[BENCH]},{sit:{lena:true}},prop({phone:carry('handy',0.25,0.8,'lena')})],
 e26:[cam(C),{place:spots[C]},{sit:{lena:false}},prop({phone:carry('handy',0.25,1.0,'lena')}),wash([null,null,'komme etwas später ins Büro',null]),prop({w0:paper('Morgen',BASKET.x,RIM,{d:BASKET.d}),w1:paper('ich',BASKET.x+0.1,RIM+0.26,{d:BASKET.d}),...basket('waeschekorbkipp')}),{sfx:'slip'},
  cue('e26',0,prop(basket())),cue('e26',0,wash(['Morgen','{v:komme}','ich etwas später ins Büro',null]))],
 l10:[wash(['Ich','{v:habe}',null,null]),prop({w2:paper('schon drei Äpfel',0.76),eaten:paper('gegessen',-0.67)})],
 e27:[cue('e27',0,move({eaten:{x:LINE.x1,dur:1.0,arc:0.3},w2:{x:MID,dur:0.8}})),cue('e27',0,morph({eaten:{to:'{t:gegessen}',fx:'flip'}})),cue('e27',0,{sfx:'click'})],
 e28:[prop({eaten:null}),move({basket:{x:-4.2,dur:0.8}}),wash([null,'{v:Schicken}','Sie bitte einen Techniker','{t:vorbei}'])],
 e29:[...['Eins','Verb','Mitte','Ende'].flatMap((word,i)=>[cue('e29',i,prop({['peg'+i]:paper(word,X[i],i?LINE.y:RIM,{look:'wood',d:i?LINE.d:BASKET.d})})),cue('e29',i,{sfx:'click'})]),prop({subject:paper('{n:Subjekt}',0.1,1.44)}),cue('e29',4,move({subject:{x:-1.0,dur:0.5}}))],
 e30:[prop({basket:null}),{sit:{huber:true,lena:true}},prop({cake:thing('kuchen',8.2,0.6,{d:0,s:1.1})})],
 e31:[prop({basket:null}),{sit:{huber:true,lena:true}},prop({phone:carry('handy',0.25,0.8,'lena')})],
 e32:[wash(['am Dienstag','{v:gehe}','ich zum Zahnarzt',null]),before('Ja,')],
 e33:[{set:{wind:1}},...['ja','w0','w1','w2'].map((id,i)=>cue('e33',0,move({[id]:{x:-1.6+i*0.8,y:2.1+(i%2)*0.45,d:LINE.d,arc:0.4,dur:0.9}}))),cue('e33',1,{pop:['ja','w0','w1','w2']}),cue('e33',1,prop({basket:carry('waeschekorb',0.34,0.8,'huber')}))]
 };
 const groups=[['e01','l01','h01','e02','e03','e04'],['e05','e06','e07','h02','e08','l02','e09','e10','e11','h03','e12'],['e13','e14','e15','h04','e16','l03','e17','l04','e18','e19'],['l05','e20'],['l06','e21'],['h05','l07','e22','e23','e23b','e24'],['l08','h06','e25'],['l09','e26','l10','e27','e28'],['e29'],['e30'],['e31'],['e32','e33']];
 const camOf={3:GATE,5:TREE,9:BENCH,10:BENCH};
 const acts=groups.map((ids,i)=>({name:T.acts[i],cast:['huber','lena'],beats:ids.map((id,j)=>[...(j===0?home(camOf[i]??C,i>=9?1:0):[]),...(actions[id]||[]),say(id)])}));

 /* Practice. Before the answer only what the task itself already shows may hang there (GIVEN); the whole sentence (T.hang)
    goes up after a right answer. The neutral sock is what sags after a miss. "Ja," stands outside position 1; a sentence
    with the verb first has no basket and no "Position 2" sign. */
 const GIVEN={p03:['Weil es gleich regnet,'],p04:['Leider',null,'wieder','{t:verspätet}']};
 const VERB1=['p06','p08'], JA=['p05','p10'];
 const reset=[clean,...home(),flags(),{rain:0},{dim:0},{sit:{huber:false,lena:false}},prop({laundry:thing('socke',0.75,LINE.y-0.05,{d:LINE.d})})];
 const sag=[{sfx:'slip'},move({laundry:{y:LINE.y-0.4,dur:0.25}}),{wait:0.35},move({laundry:{y:LINE.y-0.05,dur:0.3}}),{wait:0.3}];
 const glow=ids=>move(Object.fromEntries(ids.map(id=>[id,{glow:1}])));
 const sun=(x=0.5)=>prop({sun:{pic:'sonne',x,y:2.3,d:-0.6,s:0.5}});
 const practice=T.practice.map((p,i)=>{
  const st={start:[...reset,...(GIVEN[p.src]?[wash(GIVEN[p.src])]:[])],
   right:[prop({laundry:null,wrong:null,drop:null}),wash(T.hang[i]),...(JA.includes(p.src)?[before('Ja,')]:[]),{sfx:'click'},glow(['w0','w1','w2','w3']),sun(),{wait:0.8}],miss:{'*':[...sag]}};
  if(VERB1.includes(p.src))st.start.push(prop({left:null,basket:null}));
  if(p.src==='p06')st.right.unshift(prop({tail:null}));      // the long middle hangs where the sign is; the end card is marked itself
  if(p.src==='p09')st.right.splice(2,0,prop({tail:null,extra:hook('als im letzten Sommer')}));   // the hook's card needs the sign's place
  if(p.src==='p03'){
   st.start.push({rain:{to:1}},{dim:0.3},prop({laundry:null,sheet:paper('Wäsche',0.2,1.6,{s:1})}));
   st.right.unshift(prop(basket()));
   st.right.push({trig:{huber:'pull',lena:'pull'}},move({sheet:{x:-0.2,y:0.7,d:FRONT,dur:0.8}}),{wait:0.8},{rain:0},{dim:0});
   st.miss['1']=[prop({wrong:paper('wir',-1.85,1.08),...basket('waeschekorbkipp'),drop:thing('tropfen',0.2,2.5,{d:LINE.d,s:3})}),move({drop:{y:1.75,dur:0.6}}),{sfx:'slip'},{wait:0.8}];
  }
  if(p.src==='p08'){
   const hx=-7, hs=0.36, at0={d:-0.5,flip:true};
   st.start.push(cam(GATE),{place:{huber:at(-4.2,true),lena:at(-5.3,true)}},{set:{gate:1}},prop({laundry:null,tail:null}),hens(hx,hs,at0));
   st.right=[prop({w1:paper('{v:Mach}',-6.6),w2:paper('bitte das Tor',-5.5),w3:paper('{t:zu}',-4.4)}),{sfx:'click'},glow(['w1','w2','w3']),sun(-5.5),{set:{gate:0}},{sfx:'creak'},hens(hx,hs,{d:-0.5,flip:false}),hensTo(hx+0.3,hs,{dur:0.8}),{wait:0.9}];
   const escape=[{face:{lena:'surprised'}},{sfx:'slip'},hensTo(hx-1.4,hs,{alpha:0,dur:1.3}),{wait:1.5},hens(hx,hs,at0)];
   st.miss['*']=escape;st.miss['1']=escape;st.miss['2']=escape;
  }
  return {...p,stage:st};
 });
 const practiceStage={cast:['huber','lena'],start:[...home(),flags(),say('i01')],ask:{who:'huber'},right:{'*':{laugh:['huber','lena'],say:['ok1','ok2','ok3'],hold:0.8}},miss:{'*':{who:'huber',say:[]}},afterMiss:1.8,
  end:[clean,prop({laundry:null,left:null,tail:null}),...home(C,1),{rain:0},{dim:0},{set:{wind:0}},wash(['Alles','{v:hängt}','wieder','{t:fest}']),prop({sock:thing('socke',0.75,LINE.y-0.05,{d:LINE.d,bob:0.04})}),{wait:2.4},
   clean,prop({basket:null}),cam(BENCH),{place:spots[BENCH]},{sit:{huber:true,lena:true}},prop({cake:thing('kuchen',8.2,0.6,{d:0,s:1.1})}),say('fin')]};
 return {acts,practice,practiceStage};
}
export const STAGING={set:'garten',cast:['huber','lena'],cases:false,camStart:C,setStart:{gate:0,eve:0,wind:0.3},filmStart:home()};
const WHO={'ERZÄHLER':null,LENA:'lena',HUBER:'huber'};
export function readScript(md,narrator='elisa'){
 const lines={};const add=(id,sp,text)=>{if(!(sp in WHO))throw Error('unknown speaker '+sp);const [t,gloss]=text.replace(/\s*✗\s*$/,'').split(/\s*‖\s*[a-z]{2}:\s*/);lines[id]={who:WHO[sp]||narrator,text:t.trim(),...(gloss?{gloss:gloss.trim()}: {})};};
 for(const l of md.split('\n')){const m=/^([a-z]\d\d[a-z]?) ([A-ZÄÖÜ]+): (.+)$/.exec(l.trim());if(m){add(m[1],m[2],m[3]);continue;}for(const r of l.matchAll(/→ (r\d\d[a-z]?) ([A-ZÄÖÜ]+): ([^|→]+?)(?=\s*(?:\||→ r\d|$))/g))add(r[1],r[2],r[3]);}return lines;
}
