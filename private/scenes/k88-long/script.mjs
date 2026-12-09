import fs from 'node:fs';
import { film, readScript, STAGING } from './staging.mjs';
import { compileScene, staging } from '../../../tools/scene-compile.mjs';
const here = new URL('.', import.meta.url).pathname;
const md = fs.readFileSync(here + '../../films-b2c1/de/k88.md', 'utf8');
const old = fs.existsSync(here + 'lines.json') ? JSON.parse(fs.readFileSync(here + 'lines.json', 'utf8')) : { lines: {} };
const lines = { ...readScript(md, 'elisa'), i01: { who: 'anton', text: 'Im Leihladen ist heute viel los. Hilfst du mir mit den kurzen Antworten?' }, ok1: { who: 'anton', text: 'Genau.' }, ok2: { who: 'opa', text: 'Klick, passt.' }, ok3: { who: 'anton', text: 'Richtig so.' }, fin: { who: 'anton', text: 'Alles ist verliehen. Danke fürs Mitspielen, Opa bekommt den ersten Tee.' } };
for (const [id, l] of Object.entries(lines)) { const p = old.lines[id]; if (p && p.text === l.text && p.who === l.who && p.audio) Object.assign(l, { audio: p.audio, hash: p.hash }); }
const strips = { mitte: [['Am Montag','x'],['bringt','v','verb'],['Opa','n'],['sie','a'],['ihm','d'],['zurück','t','ende']] };
const boards = {
 e02:{title:'Dativ und Akkusativ',items:[{rows:[{c:['{d:meinem Enkel}','{a:deine Bohrmaschine}'],at:'Opa sagt'},{c:['{a:sie}','{d:ihm}'],at:'Anton antwortet'}]}]},
 e03:{title:'Im Alltag',items:[{cards:[{pic:'paket',t:'Ich schicke {d:meiner Schwester} {a:ein Paket}.',at:'Post'},{pic:'kuchen',t:'Können Sie {a:es} {d:mir} einpacken?',at:'Laden'},{pic:'post',t:'Ich schicke {a:ihn} {d:Ihnen} morgen.',at:'Büro'}]}]},
 e04:{title:'Eine Frage',items:[{chips:[{t:'{d:meinem Enkel} {a:deine Bohrmaschine}',at:'Warum'},{t:'{a:sie} {d:ihm}',at:'Pronomen'}]}]},
 e05:{title:'Zwei Nomen',items:[{rows:[{c:['Nomen + Nomen','{d:Dativ} vor {a:Akkusativ}'],at:'zwei Nomen'},{c:['Beispiel','Anton {v:leiht} {d:dem Enkel} {a:die Bohrmaschine}.'],at:'Anton leiht'}]}]},
 e08:{title:'Pronomen gewinnt',items:[{rows:[{c:['Pronomen + Nomen','Pronomen zuerst'],at:'Pronomen'},{c:['Beispiel','Anton leiht {d:ihm} {a:die Bohrmaschine}.'],at:'ihm die'}]}]},
 e09:{title:'Pronomen gewinnt',items:[{rows:[{c:['Auch umgekehrt','Anton leiht {a:sie} {d:dem Enkel}.'],at:'sie dem'}]}]},
 e10:{title:'Zwei Pronomen',items:[{rows:[{c:['Pronomen + Pronomen','{a:Akkusativ} vor {d:Dativ}'],at:'beide Pronomen'},{c:['Beispiel','Anton leiht {a:sie} {d:ihm}.'],at:'sie ihm'}]}]},
 e11:{title:'Reihenfolge',items:[{chips:[{t:'{n:Nominativ} – {a:Akkusativ} – {d:Dativ}',at:'Nominativ'}]}]},
 e14:{title:'Pronomen nach links',items:[{strip:'mitte',steps:[{at:'so weit nach links',mark:'verb',clamp:true}]}]},
 e15:{title:'Auch sich',items:[{rows:[{c:['Anton','Anton {v:wäscht} {d:sich} kurz die Hände.'],at:'wäscht'},{c:['Opa','Gestern {v:hat} Opa {d:sich} den Daumen {t:verletzt}.'],at:'Daumen'}]}]},
 e17:{title:'Mehr im Satz',items:[{rows:[{c:['Beispiel','Morgen {v:erklärt} Anton im Hof {d:dem Jungen} {a:die Bohrmaschine}.'],at:'bleibt'}]}]},
 e18:{title:'Bestimmt oder unbestimmt?',items:[{rows:[{c:['bestimmt','das Buch → {a:es}'],at:'bestimmtes'},{c:['unbestimmt','einen Schraubenzieher → {a:einen}'],at:'unbestimmt'},{c:['Ich {v:gebe} {d:dir} {a:einen}.','wie ein Nomen'],at:'wie Nomen'}]}]},
 e19:{title:'Fehler',items:[{morph:[{t:'✗ Leihst du {d:ihr} {a:ihn}?',at:'zwei Pronomen',to:'✓ {v:Leihst} du {a:ihn} {d:ihr}?',toAt:'Akkusativ zuerst',fx:'flip'}]}]},
 e20:{title:'Zwei Nomen',items:[{morph:[{t:'✗ {a:einen Kuchen} {d:meiner Nachbarin}',at:'zwei Nomen',to:'✓ {d:meiner Nachbarin} {a:einen Kuchen}',toAt:'Dativ zuerst',fx:'flip'}]}]},
 e21:{title:'Pronomen nach links',items:[{morph:[{t:'✗ Ich will am Sonntag {d:ihr} den Kuchen bringen.',at:'nach links',to:'✓ Ich {v:will} {d:ihr} am Sonntag den Kuchen {t:bringen}.',toAt:'rückt nach links',fx:'flip'}]}]},
 e23:{title:'Eselsbrücke',items:[{rows:[{c:['Pronomen','wie im ABC – {a:A} vor {d:D}'],at:'ABC'},{c:['Nomen','erst der Mensch, dann das Ding'],at:'Mensch'},{c:['Pronomen','nach links'],at:'links'}]}]},
 e24:{title:'Zusammenfassung',items:[{rows:[{c:['1','Nomen + Nomen: {d:Dativ} vor {a:Akkusativ}'],at:'Erstens'},{c:['2','Pronomen + Nomen: Pronomen zuerst'],at:'Zweitens'},{c:['3','Pronomen + Pronomen: {a:Akkusativ} vor {d:Dativ}'],at:'Drittens'},{c:['4','Pronomen nach links · einen / welche wie Nomen'],at:'viertens'}]}]},
 e25:{title:'Bonus-Tipp',items:[{rows:[{c:['gib es ihm','gib{e:\'s} ihm'],at:'Gespräch'},{c:['ich leihe es dir','ich leih{e:\'s} dir'],at:"leih's"}]}]},
 e07:{title:'Erst wer, dann was',items:[{rows:[{c:['Opa schenkt','{d:seiner Nachbarin} {a:einen Kuchen}']},{c:['Anton erklärt','{d:dem Jungen} {a:die Bohrmaschine}'],at:'erklärt'}]}]},
 e12:{title:'Kurze Antworten',items:[{chips:[{t:'{v:leihe} {a:sie} {d:dir}',at:'Leiter'}]}]},
 e13:{title:'Kurze Antworten',items:[{chips:[{t:'{v:kaufe} {a:es} {d:ihnen}',at:'Eis'},{t:'{v:gebe} {a:ihn} {d:ihr}',at:'Schlüssel'}]}]},
 e16:{title:'Subjekt als Nomen',items:[{rows:[{c:['Auch möglich','Am Montag {v:bringt} {d:dir} {n:Max} {a:die Bohrmaschine} {t:zurück}.'],at:'Subjekt ein Nomen'}]}]},
 e22:{title:'In der Antwort',items:[{rows:[{c:['Zeigst du {d:uns} die Fotos?','Ja, ich {v:zeige} {a:sie} {d:euch}.'],at:'Antwort'}]}]},
 e26:{title:'So übst du weiter',items:[{chips:[{t:'Üben · Neu',at:'Üben'},{t:'Sprechen',at:'Sprechen'}]}]},
 e27:{items:[{chips:[{t:'▶ Mitspielen',at:'Mitspielen'}]}]}
};
const practice=[
 {kind:'choice',src:'p01',q:'„Anton leiht ___.“',options:['dem Nachbarn den Rasenmäher','den Rasenmäher dem Nachbarn'],right:0,why:{1:'Zuerst der Dativ, dann der Akkusativ.'},react:['r01']},
 {kind:'choice',src:'p02',q:'Statt „dem Nachbarn“ ein Pronomen: „Anton leiht ___.“',options:['ihm den Rasenmäher','den Rasenmäher ihm'],right:0,why:{1:'Pronomen stehen vor jedem Nomen.'},react:['r02']},
 {kind:'choice',src:'p03',q:'Jetzt wird „den Rasenmäher“ zum Pronomen: „Anton leiht ___.“',options:['ihn dem Nachbarn','dem Nachbarn ihn'],right:0,why:{1:'Das Pronomen gewinnt.'},react:['r03']},
 {kind:'choice',src:'p04',q:'Frau Huber fragt: „Leihst du meiner Tochter die Leiter?“ Anton: „Ja, ich leihe ___.“',options:['sie ihr','ihr sie'],right:0,why:{1:'Erst Akkusativ sie, dann Dativ ihr.'},react:['r04']},
 {kind:'type',src:'p05',cue:'Ein Nachbar fragt: „Gibst du dem Hausmeister den Schlüssel?“ Antworte mit „Ja,“ und zwei Pronomen.',ok:['Ja, ich gebe ihn ihm'],end:'.',react:['r05']},
 {kind:'type',src:'p06',cue:'Max fragt: „Erklärst du mir die Bohrmaschine?“ Antworte mit „Ja,“ und zwei Pronomen.',ok:['Ja, ich erkläre sie dir'],end:'.',react:['r06']},
 {kind:'order',src:'p07',cue:'Bau den Satz.',tiles:['zurück','sie','Opa','ihm','bringt','Am Montag'],roles:['t','a','n','d','v','x'],ok:['Am Montag bringt Opa sie ihm zurück','Am Montag bringt sie ihm Opa zurück'],end:'.',react:['r07']},
 {kind:'choice',src:'p08',q:'Opa plant: „Ich will ___ bringen.“',options:['ihr am Sonntag den Kuchen','am Sonntag ihr den Kuchen'],right:0,why:{1:'Ihr rückt nach links, direkt hinter will.'},react:['r08']},
 {kind:'choice',src:'p09',q:'Ein Kind fragt: „Hast du einen Hammer für mich?“ Anton: „Ja, ich gebe ___.“',options:['dir einen','einen dir','ihn dir'],right:0,why:{1:'Einen verhält sich wie ein Nomen.',2:'Es geht um irgendeinen Hammer: einen.'},react:['r09']},
 {kind:'type',src:'p10',cue:'Frau Huber fragt: „Reparierst du den Kindern heute das Fahrrad?“ Antworte mit „Ja, ich“ und zwei Pronomen.',ok:['Ja, ich repariere es ihnen heute','Ja, ich repariere es ihnen'],end:'.',react:['r10']}
];
const acts=[...md.matchAll(/^## (\d+) · (.+)$/gm)].map((m)=>m[2]);
const F=film({narrator:'elisa',lines,strips,boards,practice,acts});
const out={chapter:88,level:'B2',lang:'de',title:'Dativ und Akkusativ in der Satzmitte: Nomen und Pronomen',start:{title:'Der Leihladen',text:'Dativ und Akkusativ in der Satzmitte: Nomen und Pronomen. Hilf Anton im Leihladen mit den richtigen kurzen Antworten.'},lines,strips,boards,signs:{verliehen:'Alles verliehen!'},parts:{choice:'Welche Antwort passt? Tippe an.',act:'Tippe an und schau, was passiert.',type:'Schreib die Antwort.',order:'Tippe die Teile in der richtigen Reihenfolge an.'},practice:F.practice,acts:F.acts};
const v1=compileScene(out,'k88',staging({...STAGING,practice:F.practiceStage})); fs.writeFileSync(here+'lines.json',JSON.stringify(v1,null,1)+'\n'); console.log(Object.keys(lines).length,'lines,',F.acts.length,'acts');
