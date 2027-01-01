// Chapter 3 in small steps. One idea per step: see it, hear it, say it, use it.
// au = [recording, from, to] in seconds, cut from the recordings the chapter already has.
'use strict';
(()=>{
const {seg,sin,floor}={seg:(t,a,b)=>{const x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*(3-2*x)},sin:Math.sin,floor:Math.floor};
// ---- pictures
const bed=(cast,tag)=>({place:'bedroom',cast,tag});
const opaR=(name,o)=>[name,716,500,o], livL=(name,o)=>[name,300,430,o];
const bread=(k,t)=>k.bubble(300,150,104,t,()=>{k.plate(0,26,.72);k.roll(-26,8,.86);k.roll(27,10,.86)},-1);
const lunch=(cast,tag,think)=>({place:'kitchen',cast,tag,back:(k,t)=>{if(think)bread(k,t)},front:(k,t)=>{k.table(486,false);k.plate(think?470:520,520,1);k.line((think?470:520)-150,508,(think?470:520)-150,548,'#8c9bb3',7);k.line((think?470:520)+150,508,(think?470:520)+150,548,'#8c9bb3',7)}});
const bar=(cast,o={})=>({place:'cafe',cast,...o,front:(k,t,p)=>{k.table(492,false);o.over?.(k,t,p)}});
const day=(cast,o={})=>({place:'calendar',cast,...o,back:(k,t,p)=>{
  ['Mo','Di','Mi','Do','Fr','Sa','So'].forEach((d,i)=>k.text(d,341+i*56,142,22,i?'#7b88a8':'#d8432f',i?750:900));
  for(let i=0;i<28;i++){const x=341+(i%7)*56,y=186+floor(i/7)*46;if(i===7){k.oval(x,y,24+(o.ask?0:2*sin(t*4)),24+(o.ask?0:2*sin(t*4)),o.ask?'#ffe9b0':'#e5533d')}k.text(i===7&&o.ask?'?':String(i+1),x,y+1,24,i===7?o.ask?'#b3570f':'#fff':'#3d4c74',i===7?850:600)}}});
const party=(cast,o={})=>({place:'party',cast,...o});
const guests=[['berger-hat',940,452],['lena-clap',806,430],['ben-wave',664,380]];
const S={
  ichMuede:bed([['opa-yawn',700,520]],['ich',700,48]),
  duMuede:bed([livL('liv-you'),opaR('opa-tired')],['du',716,62]),
  erMuede:bed([['liv-aside',300,450],opaR('opa-tired')],['er',716,62]),
  sepp:{place:'door',cast:[['opa-me',760,520]],plain:true,back:(k,t)=>k.plaque('Sepp',300,196,t)},
  graz:{place:'graz',cast:[['opa-there',800,520,{flip:true}]]},
  baecker:{place:'bakery',cast:[['opa-knead',516,500]]},
  ichHunger:lunch([['opa-belly',690,510]],['ich',690,58],true),
  duHunger:lunch([livL('liv-you'),opaR('opa-hungry')],['du',716,62]),
  erHunger:lunch([['liv-aside',300,450],opaR('opa-hungry')],['er',716,62]),
  bruder:{place:'door',cast:[['anton-wave',838,470,{wait:.7}],['opa-there',262,500]]},
  freunde:{place:'door',cast:[...guests.map(([n,x,h],i)=>[n,x,h,{wait:.5+i*.25,off:i*.7}]),['opa-there',214,500]]},
  magst:bar([['huber-ask',300,450],['opa-idle',738,500]],{over:(k,t)=>k.cup(520,520,1.25,t)}),
  mag:bar([['opa-sip',780,520]],{over:(k,t)=>{k.heart(232,300+5*sin(t*2),1.3+.06*sin(t*4));k.heart(318,226+5*sin(t*2+1),.7);}}),
  moechte:bar([['huber-idle',286,440],['opa-order',748,510]],{over:(k,t,p)=>k.cup(400+190*(p==null?0:seg(p,1.5,2.5)),520,1.15,t)}),
  weisst:day([['huber-ask',150,450],['opa-idle',886,500]],{ask:true}),
  weiss:day([['huber-idle',146,440],['opa-proud',912,500]]),
  tust:{place:'party',cast:[['opa-look',322,500],['mia-psst',770,410]],tag:['du',770,120]},
  tut:{place:'party',cast:[['opa-look',250,500],['huber-hide',932,450],['lena-hide',770,430,{off:.6}],['mia-psst',604,380]],tag:['ihr',770,92]},
  alles:party([['lena-clap',880,430],['mia-cheer',736,420,{y:590}],['opa-wow',222,510,{wait:.5}],['huber-cake',548,440]],{front:(k,t)=>{k.cake(548,452,.92,t);k.confetti(t)}}),
};
const quiet=(shot,on=true)=>({...shot,quiet:on});
const N={ichM:['e03',6.68,7.62],duM:['e03',10.68,11.62],erM:['e03',14.66,15.58],ichH:['e06',9.96,10.86],duH:['e06',14.24,15.28],erH:['e06',16.08,17.0]};

// ---- the seven clips
window.LivSteps={...window.LivSteps,3:{title:'Ich bin müde',lead:'Seven small scenes with Opa Sepp. Take your time. Every step waits for you.',
reading:['duMuede','graz','ichHunger','freunde','magst','weiss','alles'],clips:[
{de:'Ich bin müde.',en:'Say how you feel',art:'ichMuede',steps:[
  {kind:'say',shot:S.ichMuede,who:'Opa',de:'Ich *bin* müde.',en:'I’m tired.',au:['o02',.2,1.08],with:'Say it with Opa. A yawn helps!'},
  {kind:'say',shot:S.duMuede,who:'Liv',de:'Du *bist* müde.',en:'You’re tired.',intro:['e03',9.05,9.9],au:N.duM,with:'Now you talk to Opa. Say it to him.'},
  {kind:'say',shot:S.erMuede,who:'Liv',de:'Er *ist* müde.',en:'He’s tired.',intro:['e03',13.03,14.12],au:N.erM,with:'Now Opa can’t hear you. Tell me about him.'},
  {kind:'ear',q:'Listen. Which picture is it?',au:N.duM,opts:[S.ichMuede,S.duMuede,S.erMuede],right:1,say:'Du bist müde.',fb:{0:'Here Opa talks about himself. That’s *ich*.',2:'Here Liv talks about Opa. That’s *er*.'}},
  {kind:'ear',q:'And now?',au:N.erM,opts:[S.duMuede,S.erMuede,S.ichMuede],right:1,say:'Er ist müde.',fb:{0:'Here Liv talks to Opa. That’s *du*.',2:'Here Opa talks about himself. That’s *ich*.'}},
  {kind:'gap',shot:S.ichMuede,who:'Opa',de:'Ich ___ müde.',opts:['bist','bin','ist'],right:'bin',en:'I’m tired.',au:['o02',.2,1.08],fb:{bist:'*Bist* goes with *du*. Opa is talking about himself: *ich*.',ist:'*Ist* goes with *er*. Opa is talking about himself: *ich*.'}},
  {kind:'gap',shot:S.erMuede,who:'Liv',de:'Er ___ müde.',opts:['ist','bin','bist'],right:'ist',en:'He’s tired.',au:N.erM,fb:{bin:'*Bin* goes with *ich*. Here we talk about Opa: *er*.',bist:'*Bist* goes with *du*. Here we talk about Opa: *er*.'}},
  {kind:'keep',rows:[['ich','bin','müde.',N.ichM],['du','bist','müde.',N.duM],['er','ist','müde.',N.erM]],rule:'One man, three words. It depends on who is talking.',
    more:{t:'What about more than one person?',p:'The word is called *sein*, to be. It’s one of the verbs you’ll use most, and it has its own forms.',rows:[['wir','sind','hier.',['e04',3.58,4.45]],['ihr','seid','hier.',['e04',5.24,6.12]],['sie','sind','hier.',['e04',6.72,7.66]]]}},
]},
{de:'Ich bin Sepp.',en:'Say who you are',art:'sepp',steps:[
  {kind:'say',shot:S.sepp,who:'Opa',de:'Ich *bin* Sepp.',en:'I’m Sepp.',au:['o03',.08,.92],with:'Say it like Opa, with your hand on your chest.'},
  {kind:'say',shot:S.graz,who:'Opa',de:'Ich *bin* aus Graz.',en:'I’m from Graz.',au:['o03',1.4,2.68],with:'Graz is a city in Austria. *Aus* means from.'},
  {kind:'say',shot:S.baecker,who:'Opa',de:'Ich *bin* Bäcker.',en:'I’m a baker.',au:['o03',2.99,3.86],with:'For a job, German needs no word for “a”.'},
  {kind:'ear',q:'Listen. Which picture is it?',au:['o03',2.99,3.86],opts:[S.graz,S.sepp,S.baecker],right:2,say:'Ich bin Bäcker.',fb:{0:'That’s his city: *Ich bin aus Graz*.',1:'That’s his name: *Ich bin Sepp*.'}},
  {kind:'you',shot:S.sepp,de:'Ich *bin*',ask:'And who are you?',en:'Write your name. Then say the whole sentence out loud.'},
  {kind:'gap',shot:S.graz,who:'Opa',de:'Ich ___ aus Graz.',opts:['ist','bist','bin'],right:'bin',en:'I’m from Graz.',au:['o03',1.4,2.68],fb:{bist:'*Bist* goes with *du*. Opa says *ich*.',ist:'*Ist* goes with *er*. Opa says *ich*.'}},
  {kind:'keep',rows:[['ich','bin','Sepp.',['o03',.08,.92]],['ich','bin','aus Graz.',['o03',1.4,2.68]],['ich','bin','Bäcker.',['o03',2.99,3.86]]],rule:'Your name, your city, your job: *ich bin* works for all three.',
    more:{t:'Can I say more about myself?',p:'You can give your age and your family status with the same two words. Opa is seventy and married.',rows:[['ich','bin','siebzig.',['e05',1.93,2.98]],['ich','bin','verheiratet.',['e05',3.4,4.56]]]}},
]},
{de:'Ich habe Hunger.',en:'Say you’re hungry',art:'ichHunger',steps:[
  {kind:'say',shot:S.ichHunger,who:'Opa',de:'Und ich *habe* Hunger.',en:'And I’m hungry.',intro:['e06',7.28,9.42],au:['o02',1.78,2.96],with:'In German you *have* hunger. Say it and rub your tummy.'},
  {kind:'say',shot:S.duHunger,who:'Liv',de:'Du *hast* Hunger.',en:'You’re hungry.',au:N.duH,with:'Say it to Opa.'},
  {kind:'say',shot:S.erHunger,who:'Liv',de:'Er *hat* Hunger.',en:'He’s hungry.',au:N.erH,with:'Tell me about Opa.'},
  {kind:'ear',q:'Listen. Tired or hungry?',au:N.ichH,opts:[quiet(S.ichMuede),quiet(S.ichHunger)],right:1,say:'Ich habe Hunger.',fb:{0:'That’s *Ich bin müde*. Listen for *Hunger*.'}},
  {kind:'gap',shot:S.ichHunger,who:'Opa',de:'Ich ___ Hunger.',opts:['bin','habe'],right:'habe',en:'I’m hungry.',au:N.ichH,fb:{bin:'English says “I am hungry”. German says “I have hunger”.'}},
  {kind:'gap',shot:S.ichMuede,who:'Opa',de:'Ich ___ müde.',opts:['bin','habe'],right:'bin',en:'I’m tired.',au:['o02',.2,1.08],fb:{habe:'*Habe* goes with *Hunger*. For *müde* you need *bin*.'}},
  {kind:'gap',shot:S.erHunger,who:'Liv',de:'Er ___ Hunger.',opts:['hast','hat','habe'],right:'hat',en:'He’s hungry.',au:N.erH,fb:{hast:'*Hast* goes with *du*. Liv talks about Opa: *er*.',habe:'*Habe* goes with *ich*. Liv talks about Opa: *er*.'}},
  {kind:'keep',rows:[['ich','habe','Hunger.',N.ichH],['du','hast','Hunger.',N.duH],['er','hat','Hunger.',N.erH]],rule:'You *are* tired: *ich bin müde*. You *have* hunger: *ich habe Hunger*.',
    more:{t:'What else can I have?',p:'Thirst works the same way: *Durst*. With a group, the b comes back: *haben*, *habt*.',rows:[['wir','haben','Durst.',['e07',2.08,3.32]],['ihr','habt','Habt ihr Durst?',['e07',4.54,5.72]],['sie','haben','Durst.',['e07',9.28,10.35]]]}},
]},
{de:'Das ist mein Bruder.',en:'Introduce someone',art:'bruder',steps:[
  {kind:'say',one:1,shot:S.bruder,who:'Opa',de:'Das *ist* mein Bruder.',en:'This is my brother.',au:['o04',0,1.24],with:'One person: *das ist*. Point and say it.'},
  {kind:'say',shot:S.freunde,who:'Opa',de:'Und das *sind* meine Freunde!',en:'And these are my friends!',au:['o04',1.82,3.55],with:'More than one: *das sind*. Point to all of them.'},
  {kind:'ear',q:'Listen. One person or more?',au:['e09',8.02,9.1],opts:[quiet(S.freunde),quiet(S.bruder)],right:0,say:'Das sind meine Freunde.',fb:{1:'Here you see one person: *das ist*.'}},
  {kind:'gap',shot:S.bruder,who:'Opa',de:'Das ___ mein Bruder.',opts:['sind','ist'],right:'ist',en:'This is my brother.',au:['o04',0,1.24],fb:{sind:'Count the people at the door. One person: *das ist*.'}},
  {kind:'gap',shot:S.freunde,who:'Opa',de:'Das ___ meine Freunde.',opts:['sind','ist'],right:'sind',en:'These are my friends.',au:['e09',8.02,9.1],fb:{ist:'Count the people at the door. More than one: *das sind*.'}},
  {kind:'keep',rows:[['das','ist','mein Bruder.',['e09',5.18,6.18]],['das','sind','meine Freunde.',['e09',8.02,9.1]]],rule:'*Das* never changes. Count the people, then choose *ist* or *sind*.'},
]},
{de:'Ich mag Kaffee.',en:'Say what you like',art:'mag',steps:[
  {kind:'say',shot:S.magst,who:'Frau Huber',de:'Du *magst* Kaffee, oder?',en:'You like coffee, don’t you?',au:['h02',.15,1.42],with:'Ask Opa. *Oder?* at the end means “right?”'},
  {kind:'say',shot:S.mag,who:'Opa',de:'Ja, ich *mag* Kaffee.',en:'Yes, I like coffee.',au:['o05',.64,1.86],with:'He likes it. Say it like Opa.'},
  {kind:'say',one:1,shot:S.moechte,who:'Opa',de:'Ich *möchte* einen Kaffee, bitte.',en:'I’d like a coffee, please.',au:['o06',0,1.9],with:'Now he orders one. *Bitte* means please.'},
  {kind:'ear',q:'Listen. Does Opa like coffee, or is he ordering one?',au:['o06',0,1.9],opts:[S.mag,S.moechte],right:1,say:'Ich möchte einen Kaffee, bitte.',fb:{0:'Here he just likes it: *Ich mag Kaffee*. Listen for *bitte*.'}},
  {kind:'gap',shot:S.moechte,who:'Opa',de:'Ich ___ einen Kaffee, bitte.',opts:['mag','möchte'],right:'möchte',en:'I’d like a coffee, please.',au:['o06',0,1.9],fb:{mag:'*Mag* says what you like. To order something, say *möchte*.'}},
  {kind:'gap',shot:S.magst,who:'Frau Huber',de:'Du ___ Kaffee, oder?',opts:['magst','mag'],right:'magst',en:'You like coffee, don’t you?',au:['h02',.15,1.42],fb:{mag:'*Mag* goes with *ich*. Frau Huber says *du*.'}},
  {kind:'keep',rows:[['ich','mag','Kaffee.',['o05',.64,1.86]],['du','magst','Kaffee, oder?',['h02',.15,1.42]],['ich','möchte','einen Kaffee, bitte.',['o06',0,1.9]]],rule:'*Mag* is what you like. *Möchte* is what you’d like now.',
    more:{t:'Does this work for people too?',p:'Yes. You can like a person with the same word.',rows:[['ich','mag','Sepp.',['e10',17.57,18.42]]]}},
]},
{de:'Ja, das weiß ich.',en:'Say you know it',art:'weiss',steps:[
  {kind:'say',shot:S.weisst,who:'Frau Huber',de:'*Weißt* du, welcher Tag heute ist?',en:'Do you know what day it is today?',au:['h03',.12,1.98],with:'A long question! Listen again if you like. *Heute* means today.'},
  {kind:'say',shot:S.weiss,who:'Opa',de:'Ja, das *weiß* ich. Montag.',en:'Yes, I know. Monday.',au:['o07',.06,2.42],with:'You know the answer too. Say it proudly.'},
  {kind:'ear',q:'Listen to Opa. What does he say?',au:['o07',1.62,2.42],text:['Montag','Dienstag','Sonntag'],shot:S.weiss,right:0,say:'Montag.',fb:{1:'*Dienstag* is the day after. Listen to the first sound.',2:'*Sonntag* is the day before. Listen to the first sound.'}},
  {kind:'gap',shot:S.weiss,who:'Opa',de:'Ja, das ___ ich.',opts:['weißt','weiß'],right:'weiß',en:'Yes, I know.',au:['o07',.06,1.08],fb:{weißt:'*Weißt* goes with *du*. Opa says *ich*.'}},
  {kind:'keep',rows:[['ich','weiß','es.',null],['du','weißt','es.',null]],rule:'With *du* you hear a t at the end: *weißt*.',
    more:{t:'And a group?',p:'With a group the vowel changes: *wissen*. Liv says all three in a row.',rows:[['wir','wissen','· ihr wisst · sie wissen',['e13',8.44,10.1]]]}},
]},
{de:'Was tust du da?',en:'Ask what’s going on',art:'alles',steps:[
  {kind:'say',one:1,shot:S.tust,who:'Opa',de:'Was *tust* du da?',en:'What are you doing there?',au:['o08',0,1.06],with:'Mia is up to something. Ask her.'},
  {kind:'say',one:1,shot:S.tut,who:'Opa',de:'Was *tut* ihr da?',en:'What are you all doing there?',au:['o09',1.8,3.0],with:'Now there are three of them. *Ihr* means all of you.'},
  {kind:'ear',q:'Listen. Is Opa asking one person or more?',au:['o09',1.8,3.0],opts:[quiet(S.tust),quiet(S.tut)],right:1,say:'Was tut ihr da?',fb:{0:'Here he asks only Mia: *Was tust du da?*'}},
  {kind:'gap',shot:S.tust,who:'Opa',de:'Was ___ du da?',opts:['tut','tust'],right:'tust',en:'What are you doing there?',au:['o08',0,1.06],fb:{tut:'*Tut* goes with *ihr*. Mia is alone: *du*.'}},
  {kind:'gap',shot:S.tut,who:'Opa',de:'Was ___ ihr da?',opts:['tut','tust'],right:'tut',en:'What are you all doing there?',au:['o09',1.8,3.0],fb:{tust:'*Tust* goes with *du*. There are three of them: *ihr*.'}},
  {kind:'say',one:1,shot:S.alles,who:'Frau Huber',de:'Alles Gute zum Geburtstag, Sepp!',en:'Happy birthday, Sepp!',au:['h04',0,1.95],with:'So that was the secret. Say it for Sepp!'},
  {kind:'keep',rows:[['du','tust','Was tust du da?',['o08',0,1.06]],['ihr','tut','Was tut ihr da?',['o09',1.8,3.0]]],rule:'*Tust* for one friend, *tut* for the whole group.'},
]},
]}};
window.LivShots=S;
})();
