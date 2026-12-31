// Made-up examples for two kinds of exercise in Üben: halves that belong together (match) and marked words (cases).
// They never repeat a question, an answer or a marked group of the open exercise: help.js leaves such an example out.
//   match  de + answer   the two halves, with a wrong half in opts. The *marked* word of the answer is what decides.
//          sort          'word' when the answers of the exercise are single words, otherwise 'line'
//   cases  parts         the *marked* groups in their order: [case, reason]
//   scene  a sentence of the lesson that lends its picture. If it says the same words, it lends its sound too.
'use strict';
{
const more={
2:[
{id:'name',form:'match',sort:'line',de:'Wie *heißt* du?',en:'What’s your name?',opts:['*Ich* heiße Mia.','*Sie* heißt Mia.'],answer:'*Ich* heiße Mia.',means:'My name’s Mia.',scene:'Wie heißt du?',clue:'Somebody asks you. Who do you talk about then?',why:'The question says *du*. You answer with *ich*.'},
{id:'kocht',form:'match',sort:'line',de:'Ihr *kocht?*',en:'You two are cooking?',opts:['Ja, *ich* koche.','Ja, *wir* kochen.'],answer:'Ja, *wir* kochen.',means:'Yes, we’re cooking.',scene:'Ihr kocht?',clue:'*Ihr* asks two people. How do two people talk about themselves?',why:'The question says *ihr*. The two answer with *wir*.'},
],
5:[
{id:'wann',form:'match',sort:'line',de:'*Wann* kommt ihr?',en:'When are you arriving?',opts:['In Linz.','*Heute!*'],answer:'*Heute!*',means:'Today!',scene:'Wann kommt ihr?',clue:'*Wann* asks for a time. Which answer is a time?',why:'*Heute* tells you when. *In Linz* would tell you where.'},
{id:'wo',form:'match',sort:'line',de:'*Wo* ist der Zug jetzt?',en:'Where’s the train now?',opts:['*In Linz.*','Um drei.'],answer:'*In Linz.*',means:'In Linz.',scene:'Wo ist der Zug jetzt?',clue:'*Wo* asks for a place. Which answer is a place?',why:'*In Linz* tells you where. *Um drei* would tell you when.'},
],
6:[
{id:'zeit',form:'match',sort:'line',de:'*Habt* ihr noch Zeit?',en:'Do you two still have time?',opts:['*Doch,* sehr!','*Nein,* leider nicht.'],answer:'*Nein,* leider nicht.',means:'No, unfortunately not.',scene:'Habt ihr noch Zeit?',clue:'Look for *nicht* or *kein* in the question. There’s none. So can *doch* fit?',why:'Without *nicht* or *kein* in the question you answer *ja* or *nein*.'},
{id:'muede',form:'match',sort:'line',de:'Bist du *nicht* müde?',en:'Aren’t you tired?',opts:['*Doch,* sehr!','Ja, gern.'],answer:'*Doch,* sehr!',means:'Yes, very!',scene:'Bist du nicht müde?',clue:'There’s a *nicht* in the question. Which word says “yes, I am” then?',why:'A question with *nicht*, and you mean yes: say *doch*.'},
],
12:[
{id:'futter',form:'match',sort:'line',de:'Das frisst der Hund.',en:'The dog eats this.',opts:['der Hundekorb','das Hunde*futter*'],answer:'das Hunde*futter*',means:'the dog food',scene:'Hier ist das Hundefutter.',clue:'*Frisst* means “eats”. Look at the end of each word: which one can you eat?',why:'*Das Futter* is food. *Hunde* in front tells you who it’s for.'},
{id:'laden',form:'match',sort:'line',de:'Hier kann man Schuhe kaufen.',en:'You can buy shoes here.',opts:['der Schuh*laden*','der Fahrradhelm'],answer:'der Schuh*laden*',means:'the shoe shop',scene:'Das ist der Schuhladen.',clue:'*Kaufen* means “buy”. Which word is a place where you buy things?',why:'*Der Laden* is a shop. *Schuh* in front tells you what it sells.'},
],
13:[
{id:'maler',form:'cases',de:'*Der Maler* zeichnet *den Bäcker.*',en:'The painter is drawing the baker.',parts:[['Nominativ','He does the drawing.'],['Akkusativ','He gets drawn.']],clue:'Who is drawing? That’s the *Nominativ*. Who gets drawn? That’s the *Akkusativ*.'},
{id:'maler2',form:'cases',de:'*Den Maler* zeichnet *der Bäcker.*',en:'It’s the painter the baker is drawing.',parts:[['Akkusativ','He gets drawn, even though he comes first.'],['Nominativ','He does the drawing.']],clue:'Don’t go by who comes first. Ask: who is drawing?'},
],
14:[
{id:'schal',form:'cases',de:'*Lena* gibt *dem Fahrer* *den Schal.*',en:'Lena gives the driver the scarf.',scene:'Ich gebe dem Fahrer den Schal.',parts:[['Nominativ','She gives something.'],['Dativ','He’s the one who gets it.'],['Akkusativ','That’s what she gives.']],clue:'Three questions: who gives? What does she give? Who gets it?'},
{id:'taxi',form:'cases',de:'*Die Frau* fährt mit *dem Taxi.*',en:'The woman goes by taxi.',parts:[['Nominativ','She’s the one travelling.'],['Dativ','The word *mit* always takes the Dativ.']],clue:'Who is travelling? And which little word stands in front of the taxi?'},
],
16:[
{id:'ticket',form:'match',sort:'word',de:'*Welches* Ticket gilt heute?',en:'Which ticket is valid today?',opts:['*Dieser* hier.','*Diese* hier.','*Dieses* hier.'],answer:'*Dieses* hier.',means:'This one here.',scene:'Welches Ticket gilt heute?',clue:'Look at the end of *Welches*.',why:'*Welches* and *dieses* have the same ending.'},
{id:'karte',form:'match',sort:'word',de:'*Welche* Karte brauchst du?',en:'Which map do you need?',opts:['*Dieses* hier.','*Diese* hier.','*Dieser* hier.'],answer:'*Diese* hier.',means:'This one here.',scene:'Welche Karte brauchst du?',clue:'Look at the end of *Welche*.',why:'*Welche* and *diese* have the same ending.'},
{id:'mit',form:'match',sort:'line',de:'*Mit welchem* Bus fahren wir?',en:'Which bus are we travelling on?',opts:['Zum gelben Haus.','*Mit* dem gelben Bus.'],answer:'*Mit* dem gelben Bus.',means:'On the yellow bus.',scene:'Mit welchem Bus fahren wir?',clue:'The question starts with *mit*. How does the answer start?',why:'The little word from the question comes back in the answer: *mit*.'},
{id:'fuer',form:'match',sort:'line',de:'*Für welche* Kinder sind die Karten?',en:'Which children are the maps for?',opts:['*Für* Mia und Max.','Nach Linz.'],answer:'*Für* Mia und Max.',means:'For Mia and Max.',scene:'Und diese Karten für die Kinder.',clue:'The question starts with *für*. How does the answer start?',why:'The little word from the question comes back in the answer: *für*.'},
],
17:[
{id:'hoerst',form:'match',sort:'line',de:'Hörst du *mich?*',en:'Can you hear me?',opts:['Ja, ich höre *ihn.*','Ja, ich höre *dich.*'],answer:'Ja, ich höre *dich.*',means:'Yes, I can hear you.',scene:'Hörst du mich?',clue:'Somebody says *mich* and means themselves. What do you call that person?',why:'They say *mich*. You say *dich*.'},
{id:'opa',form:'match',sort:'line',de:'Rufst du *Opa* an?',en:'Are you calling Grandpa?',opts:['Ja, ich rufe *ihn* an.','Ja, ich rufe *dich* an.'],answer:'Ja, ich rufe *ihn* an.',means:'Yes, I’m calling him.',scene:'Ich rufe ihn an.',clue:'Opa is one man. Which little word can stand for him?',why:'*Opa* is *der Opa*. After *anrufen*, *der* turns into *ihn*.'},
{id:'dich',form:'cases',de:'*Anton* hört *dich.*',en:'Anton can hear you.',scene:'ich höre dich.',parts:[['Nominativ','He does the hearing.'],['Akkusativ','You’re the one he hears.']],clue:'Who hears? And who is heard?'},
{id:'mir',form:'cases',de:'*Anton* dankt *dir.*',en:'Anton thanks you.',scene:'Ich danke dir!',parts:[['Nominativ','He says thank you.'],['Dativ','The verb *danken* always takes the Dativ.']],clue:'Who says thank you? And do you remember which case *danken* takes?'},
],
20:[
{id:'zelt',form:'match',sort:'line',de:'Ein Zelt in einem roten Kreis, durchgestrichen',en:'a tent in a red circle, crossed out',opts:['Hier muss man ein Zelt aufbauen.','Hier darf man kein Zelt aufbauen.'],answer:'Hier darf man kein Zelt aufbauen.',means:'You’re not allowed to put up a tent here.',scene:'Du darfst hier kein Zelt aufbauen.',clue:'The tent is crossed out. Is that “you must” or “you’re not allowed”?',why:'Red and crossed out means it’s forbidden: *darf kein*.'},
{id:'pfeil',form:'match',sort:'line',de:'Ein weißer Pfeil nach rechts auf einem blauen runden Schild',en:'a white arrow to the right on a round blue sign',opts:['Hier muss man nach rechts fahren.','Hier darf man nicht nach rechts fahren.'],answer:'Hier muss man nach rechts fahren.',means:'You have to go right here.',clue:'Nothing is crossed out. A round blue sign tells you what to do.',why:'A round blue sign with an arrow is an order: *muss*.'},
],
};
window.LivBank={...window.LivBank};
for(const n in more)window.LivBank[n]={...window.LivBank[n],examples:[...(window.LivBank[n]?.examples||[]),...more[n]]};
}
