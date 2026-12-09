import fs from 'node:fs';
import { film, readScript, STAGING } from '../k88-long/staging.mjs';
import { compileScene, staging } from '../../../tools/scene-compile.mjs';
import { reuse, record, report } from '../en-audio.mjs';
const here = new URL('.', import.meta.url).pathname;
const md = fs.readFileSync(here + '../../films-b2c1/en/k88.md', 'utf8');
const de = JSON.parse(fs.readFileSync(here + '../k88-long/lines.json', 'utf8'));
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };
const lines = { ...readScript(md, 'narrator'), i01:{who:'anton',text:'Im Leihladen ist heute viel los. Hilfst du mir mit den kurzen Antworten?',gloss:'The lending shop is busy today. Will you help me with the short answers?'},ok1:{who:'anton',text:'Genau.',gloss:'Exactly.'},ok2:{who:'opa',text:'Klick, passt.',gloss:'Click, that works.'},ok3:{who:'anton',text:'Richtig so.',gloss:'That is right.'},fin:{who:'anton',text:'Alles ist verliehen. Danke fürs Mitspielen, Opa bekommt den ersten Tee.',gloss:'Everything is lent out. Thanks for playing along; Opa gets the first tea.'} };
const strips={mitte:[['Am Montag','x'],['bringt','v','verb'],['Opa','n'],['sie','a'],['ihm','d'],['zurück','t','ende']]};
const boards={
 e02:{title:'Dative and accusative',items:[{rows:[{c:['{d:meinem Enkel}','{a:deine Bohrmaschine}'],at:'Opa says'},{c:['{a:sie}','{d:ihm}'],at:'Anton answers'}]}]},
 e03:{title:'Every day',items:[{cards:[{pic:'paket',t:'Ich schicke {d:meiner Schwester} {a:ein Paket}. · I send my sister a parcel.',at:'post office'},{pic:'kuchen',t:'Können Sie {a:es} {d:mir} einpacken? · Could you wrap it for me?',at:'shop'},{pic:'post',t:'Ich schicke {a:ihn} {d:Ihnen} morgen. · I’ll send it to you tomorrow.',at:'office'}]}]},
 e04:{title:'A question',items:[{rows:[{c:['{d:meinem Enkel} {a:deine Bohrmaschine}','{a:sie} {d:ihm}'],at:'Why'}]}]},
 e05:{title:'Two nouns',items:[{rows:[{c:['Nomen + Nomen','{d:Dativ} vor {a:Akkusativ} · dative first'],at:'two nouns'},{c:['example','Anton {v:leiht} {d:dem Enkel} {a:die Bohrmaschine}.'],at:'Anton leiht'}]}]},
 e08:{title:'The pronoun wins',items:[{rows:[{c:['Pronomen + Nomen','Pronomen zuerst · pronoun first'],at:'pronoun'},{c:['example','Anton leiht {d:ihm} {a:die Bohrmaschine}.'],at:'ihm die'}]}]},
 e09:{title:'The pronoun wins',items:[{rows:[{c:['also','Anton leiht {a:sie} {d:dem Enkel}.'],at:'sie dem'}]}]},
 e10:{title:'Two pronouns',items:[{rows:[{c:['Pronomen + Pronomen','{a:Akkusativ} vor {d:Dativ} · accusative first'],at:'both are pronouns'},{c:['example','Anton leiht {a:sie} {d:ihm}.'],at:'sie ihm'}]}]},
 e11:{title:'Order',items:[{chips:[{t:'{n:Nominativ} – {a:Akkusativ} – {d:Dativ}',at:'Nominativ'}]}]},
 e14:{title:'Pronouns go left',items:[{strip:'mitte',steps:[{at:'as far left',mark:'verb',clamp:true}]}]},
 e15:{title:'Also mir, dir, sich',items:[{rows:[{c:['Anton {v:wäscht} {d:sich} kurz die Hände.','Anton quickly washes his hands.'],at:'washes'},{c:['Gestern {v:hat} Opa {d:sich} den Daumen {t:verletzt}.','Yesterday Opa hurt his thumb.'],at:'thumb'}]}]},
 e17:{title:'More in the sentence',items:[{rows:[{c:['example','Morgen {v:erklärt} Anton im Hof {d:dem Jungen} {a:die Bohrmaschine}.'],at:'stays before'}]}]},
 e18:{title:'Particular or any?',items:[{rows:[{c:['particular','das Buch → {a:es}'],at:'particular'},{c:['any','einen Schraubenzieher → {a:einen}'],at:'any screwdriver'},{c:['Ich {v:gebe} {d:dir} {a:einen}.','like a noun'],at:'like nouns'}]}]},
 e19:{title:'A typical mistake',items:[{morph:[{t:'✗ Leihst du {d:ihr} {a:ihn}?',at:'two pronouns',to:'✓ {v:Leihst} du {a:ihn} {d:ihr}?',toAt:'Akkusativ comes first',fx:'flip'}]}]},
 e20:{title:'Two nouns',items:[{morph:[{t:'✗ {a:einen Kuchen} {d:meiner Nachbarin}',at:'two nouns',to:'✓ {d:meiner Nachbarin} {a:einen Kuchen}',toAt:'Dativ comes first',fx:'flip'}]}]},
 e21:{title:'Pronouns go left',items:[{morph:[{t:'✗ Ich will am Sonntag {d:ihr} den Kuchen bringen.',at:'moves left',to:'✓ Ich {v:will} {d:ihr} am Sonntag den Kuchen {t:bringen}.',toAt:'moves left',fx:'flip'}]}]},
 e23:{title:'Memory trick',items:[{rows:[{c:['Pronomen: wie im ABC – {a:A} vor {d:D}','pronouns: like the ABC'],at:'ABC'},{c:['Nomen: erst der Mensch, dann das Ding','nouns: person, then thing'],at:'person'},{c:['Pronomen nach links','pronouns go left'],at:'go left'}]}]},
 e24:{title:'Summary',items:[{rows:[{c:['1','noun + noun: {d:Dativ} before {a:Akkusativ}'],at:'One'},{c:['2','pronoun + noun: pronoun first'],at:'Two'},{c:['3','pronoun + pronoun: {a:Akkusativ} before {d:Dativ}'],at:'Three'},{c:['4','pronouns go left · einen / welche like nouns'],at:'four'}]}]},
 e25:{title:'Bonus tip',items:[{rows:[{c:['gib es ihm','gib\'s ihm'],at:'conversation'},{c:['ich leihe es dir','ich leih\'s dir'],at:"leih's"}]}]},
 e07:{title:'First who, then what',items:[{rows:[{c:['Opa schenkt','{d:seiner Nachbarin} {a:einen Kuchen}'],at:'cake'},{c:['Anton erklärt','{d:dem Jungen} {a:die Bohrmaschine}'],at:'explains'}]}]},
 e12:{title:'Short answers',items:[{chips:[{t:'{v:leihe} {a:sie} {d:dir}',at:'ladder'}]}]},
 e13:{title:'Short answers',items:[{chips:[{t:'{v:kaufe} {a:es} {d:ihnen}',at:'ice cream'},{t:'{v:gebe} {a:ihn} {d:ihr}',at:'key'}]}]},
 e16:{title:'Noun subject',items:[{rows:[{c:['Also possible','Am Montag {v:bringt} {d:dir} {n:Max} {a:die Bohrmaschine} {t:zurück}.'],at:'subject is a noun'}]}]},
 e22:{title:'In the answer',items:[{rows:[{c:['Zeigst du {d:uns} die Fotos?','Ja, ich {v:zeige} {a:sie} {d:euch}.'],at:'answer'}]}]},
 e26:{title:'Keep practising',items:[{chips:[{t:'Üben · Neu',at:'Üben'},{t:'Sprechen',at:'Sprechen'}]}]},
 e27:{items:[{chips:[{t:'▶ Play along',at:'Play along'}]}]}
};
const practice=[
 {kind:'choice',src:'p01',q:'Two nouns: „Anton leiht ___.“',options:['dem Nachbarn den Rasenmäher','den Rasenmäher dem Nachbarn'],right:0,why:{1:'First the Dativ, then the Akkusativ.'},react:['r01','r01b']},
 {kind:'choice',src:'p02',q:'Now a pronoun instead of „dem Nachbarn“: „Anton leiht ___.“',options:['ihm den Rasenmäher','den Rasenmäher ihm'],right:0,why:{1:'Pronouns stand before any noun.'},react:['r02']},
 {kind:'choice',src:'p03',q:'Now „den Rasenmäher“ becomes a pronoun: „Anton leiht ___.“',options:['ihn dem Nachbarn','dem Nachbarn ihn'],right:0,why:{1:'The pronoun wins.'},react:['r03','r03b']},
 {kind:'choice',src:'p04',q:'Frau Huber asks: „Leihst du meiner Tochter die Leiter?“ Anton answers with two pronouns: „Ja, ich leihe ___.“',options:['sie ihr','ihr sie'],right:0,why:{1:'A comes before D: Akkusativ, then Dativ.'},react:['r04','r04b']},
 {kind:'type',src:'p05',cue:'A neighbour asks: „Gibst du dem Hausmeister den Schlüssel?“ Answer with „Ja,“ and two pronouns.',ok:['Ja, ich gebe ihn ihm'],end:'.',react:['r05','r05b']},
 {kind:'type',src:'p06',cue:'Max asks: „Erklärst du mir die Bohrmaschine?“ Answer with „Ja,“ and two pronouns.',ok:['Ja, ich erkläre sie dir'],end:'.',react:['r06','r06b']},
 {kind:'order',src:'p07',cue:'Build the sentence.',tiles:['zurück','sie','Opa','ihm','bringt','Am Montag'],roles:['t','a','n','d','v','x'],ok:['Am Montag bringt Opa sie ihm zurück','Am Montag bringt sie ihm Opa zurück'],end:'.',react:['r07']},
 {kind:'choice',src:'p08',q:'Opa’s plan: „Ich will ___ bringen.“',options:['ihr am Sonntag den Kuchen','am Sonntag ihr den Kuchen'],right:0,why:{1:'The pronoun moves left, right after the verb.'},react:['r08','r08b']},
 {kind:'choice',src:'p09',q:'A child asks: „Hast du einen Hammer für mich?“ Anton: „Ja, ich gebe ___.“',options:['dir einen','einen dir','ihn dir'],right:0,why:{1:'Einen behaves like a noun.',2:'It is any hammer: einen.'},react:['r09','r09b']},
 {kind:'type',src:'p10',cue:'Frau Huber asks: „Reparierst du den Kindern heute das Fahrrad?“ Answer with „Ja, ich“ and two pronouns.',ok:['Ja, ich repariere es ihnen heute','Ja, ich repariere es ihnen'],end:'.',react:['r10']}
];
const acts=[...md.matchAll(/^## (\d+) · (.+)$/gm)].map((m)=>m[2]); const F=film({narrator:'narrator',lines,strips,boards,practice,acts,cue:{e06:'thing',e08:'pronoun',e10:'both are pronouns',e19:'two pronouns',e23:'person'}});
const out={chapter:88,level:'B2',lang:'en',title:'Dative and accusative in the middle of the sentence: nouns and pronouns',start:{title:'The lending shop',text:'Dative and accusative in the middle of the sentence. Help Anton answer quickly in his lending shop.'},lines,strips,boards,signs:{verliehen:'Alles verliehen!'},parts:{choice:'Which answer fits? Tap it.',act:'Tap an answer and watch.',type:'Write the answer.',order:'Tap the pieces in the right order.'},practice:F.practice,acts:F.acts};
const v1=compileScene(out,'k88',staging({...STAGING,practice:F.practiceStage})); reuse(v1.lines,old,de,new URL('../k88-long/',import.meta.url).pathname,here); fs.writeFileSync(here+'lines.json',JSON.stringify(v1,null,1)+'\n'); if(process.argv.includes('--record')) await record(here,v1); report(v1);
