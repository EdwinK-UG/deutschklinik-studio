// Help for the exercises of Chapter 1: what to do, and made-up examples that never use the learner's own answer.
// Sound: existing recordings, played whole and named by their id. Pictures: see steps-scenes.js.
//   gap    a missing word (*marked*)       pick   what does it mean      order  mixed-up words      speak  say it yourself
//   sort   what the example teaches        same   further answers this example would give away
//   in     who is talking, shown in brackets when the exercise has such a line too
'use strict';
window.LivBank={...window.LivBank,1:{
examples:[
{id:'lampe',form:'gap',sort:'thing',de:'Die Lampe ist neu. *Sie* ist sehr hell.',en:'The lamp is new. It’s very bright.',au:['say6'],shot:'tischgelb | lampe(an)@520,490,300',opts:['Er','Sie','Es'],clue:'Look at the little word in front: *die* Lampe.',why:'*Die* turns into *sie*. They even rhyme!'},
{id:'stuhl',form:'gap',sort:'thing',de:'Der Stuhl. *Er* wackelt.',en:'The chair. It’s wobbling.',au:['d9'],shot:'flur | stuhl(blau)@520,560,300~shake',opts:['Er','Sie','Es'],clue:'Look at the little word in front: *der* Stuhl.',why:'*Der* turns into *er*.'},
{id:'handy',form:'gap',sort:'thing',de:'Wo ist das Handy? *Es* liegt im Auto.',en:'Where’s the phone? It’s in the car.',au:['ex6'],shot:'strasse | auto(blau)@420,530,220; telefon@800,480,190',opts:['Sie','Es','Er'],clue:'Look at the little word in front: *das* Handy.',why:'*Das* turns into *es*. Both end with an s.'},
{id:'bananen',form:'gap',sort:'thing',de:'Die Bananen sind reif. *Sie* sind sehr süß.',en:'The bananas are ripe. They’re very sweet.',au:['ex7'],shot:'tischgruen | banane@300,480,150; banane@520,490,170; banane@740,480,150',opts:['Es','Er','Sie'],clue:'How many bananas are there? More than one.',why:'Several things are always *sie*, with *sind*.'},
{id:'miaspielt',form:'gap',sort:'girl',de:'Mia spielt. *Sie* lacht.',en:'Mia’s playing. She’s laughing.',au:['d17'],shot:'wiese | mia:joy@520,430,565; fussball@700,560,70 | !Mia@mia',opts:['Er','Sie'],clue:'Here you only see her name: *Mia*. There’s no *der*, *die* or *das* in front.',why:'With a girl’s name it’s *sie*. If there is a little word in front, that word decides.'},

{id:'duhier',form:'gap',sort:'person',in:'Liv spricht mit Max.',de:'*Du* bist hier.',en:'You’re here.',au:['d27'],shot:'stube | liv:there@300,410; max:idle@720,430 | !du@max',opts:['Ich','Du','Ihr'],clue:'Liv is talking to Max. He’s one friend.',why:'To one friend you say *du*.'},
{id:'erhier',form:'gap',sort:'person',in:'Mia spricht über Opa.',de:'*Er* ist hier.',en:'He’s here.',au:['d28'],shot:'haus | mia:there@240,430; opa:idle@690,500 | !er@opa',opts:['Sie','Er','Ich'],clue:'Mia is telling you about Opa. He’s one man.',why:'For one man or boy: *er*.'},
{id:'beide',form:'gap',sort:'person',in:'Opa spricht über Lena und Mia.',de:'*Sie* sind da.',en:'They’re here.',au:['d18'],shot:'haus | opa:there@220,490; lena:idle@620,480; mia:idle@830,430 | !sie@lena',opts:['Ihr','Sie','Er'],clue:'Opa is telling you about Lena *und* Mia. He isn’t talking to them.',why:'About several people: *sie*, with *sind*.'},
{id:'wirda',form:'gap',sort:'person',in:'Opa spricht über sich und die Mädchen.',de:'*Wir* sind da.',en:'We’re here.',au:['d20'],shot:'haus | opa:me@330,500; lena:idle@600,480; mia:idle@800,430 | !wir@lena',opts:['Ihr','Ich','Wir'],clue:'Opa is one of the group. He means himself *and* the girls.',why:'Me and others: *wir*.'},
{id:'uganda',form:'gap',sort:'person',in:'Anton spricht über sich.',de:'*Ich* komme aus Uganda.',en:'I come from Uganda.',au:['say4'],shot:'stube | anton:me@440,490; landkarte@800,450,190 | !ich@anton',opts:['Du','Ich','Er'],clue:'Somebody is telling you about himself. He puts his hand on his chest.',why:'About yourself you always say *ich*.'},
{id:'hotel',form:'gap',sort:'person',de:'Das ist Frau Achieng. *Sie* arbeitet im Hotel.',en:'This is Ms Achieng. She works at a hotel.',au:['ex1'],shot:'strasse | haus@640,520,300; tafel(HOTEL,blau)@640,330,90',opts:['Er','Wir','Sie'],clue:'Who is it about? *Frau* Achieng. That’s one woman.',why:'For one woman or girl: *sie*.'},
{id:'taxi',form:'gap',sort:'person',de:'Mein Bruder ist Taxifahrer. *Er* fährt nachts.',en:'My brother is a taxi driver. He drives at night.',au:['ex2'],shot:'abend | taxi@680,540,190; anton:there@240,490 | !mein Bruder@anton',opts:['Sie','Er','Ihr'],clue:'Who is it about? *Mein Bruder*, my brother. That’s one man.',why:'For one man or boy: *er*.'},
{id:'lernen',form:'gap',sort:'person',de:'Lena und ich – *wir* lernen jeden Abend Deutsch.',en:'Lena and I are learning German every evening.',au:['ex3'],shot:'buecherei | lena:read@360,480; anton:read@680,500 | !wir@anton',opts:['sie','ich','wir'],clue:'*Lena und ich* means Lena and I. So the speaker is one of them.',why:'Me and somebody else: *wir*.'},

{id:'freund',form:'gap',sort:'address',de:'*Du* bist hier.',en:'You’re here.',au:['d27'],shot:'stube | liv:there@300,410; max:idle@720,430 | !du@max',opts:['Ihr','Du','Sie'],clue:'Liv is talking to Max. He’s one friend.',why:'To one friend you say *du*.'},
{id:'kinder',form:'gap',sort:'address',de:'Kinder, wo seid *ihr*?',en:'Children, where are you?',au:['ex4'],shot:'wiese | huber:ask@240,480; mia:idle@660,430; max:idle@830,430 | !ihr@mia',opts:['du','ihr','Sie'],clue:'*Kinder*: she’s calling more than one child.',why:'To several friends or children you say *ihr*.'},
{id:'tee',form:'gap',sort:'address',de:'Trinken *Sie* Tee oder Kaffee?',en:'Would you like tea or coffee?',au:['alt7'],shot:'cafe | huber:ask@260,480; adler:idle@740,490 | !Sie@adler',opts:['du','ihr','Sie'],clue:'Frau Huber is talking to a grown-up she doesn’t know well.',why:'To be polite, say *Sie* with a big S.'},

{id:'heissen',form:'gap',sort:'ending',de:'Wie *heißen* sie?',en:'What are their names?',au:['d14'],shot:'stube | liv:ask@230,410; lena:idle@620,480; mia:idle@820,430 | !sie@lena',opts:['heißt','heißen'],clue:'Count the people Liv is asking about: two.',why:'One person: *-t*. More people: *-en*.'},
{id:'heisst',form:'gap',sort:'ending',de:'Wie *heißt* sie?',en:'What’s her name?',au:['d13'],shot:'stube | liv:ask@260,410; lena:idle@740,480 | !sie@lena',opts:['heißen','heißt'],clue:'Count the people Liv is asking about: only one.',why:'One person: *-t*. More people: *-en*.'},

{id:'wer-beide',form:'pick',sort:'who',de:'*Sie* sind da.',en:'They’re here.',au:['d18'],shot:'haus | opa:there@220,490; lena:idle@620,480; mia:idle@830,430',q:'Opa is talking to you. Who is *Sie*?',opts:['only Lena','Lena and Mia','you'],answer:'Lena and Mia',clue:'Look where Opa points. And listen: *sind* is for several people.',why:'So *Sie* means both girls: they.',same:['Both','Their names','mehrere Personen','What are their names?','die Säfte']},
{id:'wer-hotel',form:'pick',sort:'who',de:'Das ist Frau Achieng. *Sie* arbeitet im Hotel.',en:'This is Ms Achieng. She works at a hotel.',au:['ex1'],shot:'strasse | haus@640,520,300; tafel(HOTEL,blau)@640,330,90',q:'Who is *Sie*?',opts:['one woman','several people','you'],answer:'one woman',clue:'Look at the sentence before it: *Frau Achieng*. And *arbeitet* ends in *-t*.',why:'So *Sie* means Frau Achieng, one woman.',same:['Lena','Her name','eine Frau','Efua','Frau Dr. Roth','Mia']},
{id:'wer-lampe',form:'pick',sort:'who',de:'Die Lampe ist neu. *Sie* ist sehr hell.',en:'The lamp is new. It’s very bright.',au:['say6'],shot:'tischgelb | lampe(an)@520,490,300',q:'What is *Sie*?',opts:['a woman','the lamp','you'],answer:'the lamp',clue:'Look at the sentence before it. It’s about *die Lampe*.',why:'So here *Sie* is a thing: the lamp.',same:['die Packung']},
{id:'wer-tee',form:'pick',sort:'who',de:'Trinken *Sie* Tee oder Kaffee?',en:'Would you like tea or coffee?',au:['alt7'],shot:'cafe | huber:ask@260,480; adler:idle@740,490',q:'Who is *Sie*?',opts:['her guest','another woman'],answer:'her guest',clue:'The S is big, right in the middle of the sentence.',why:'So it’s the polite you. Frau Huber is talking to her guest.',same:['Your names','höflich: eine Person','höflich: mehrere Personen','Herr Mensah','Herr Mensah und Efua']},
{id:'wer-taxi',form:'pick',sort:'who',de:'Mein Bruder ist Taxifahrer. *Er* fährt nachts.',en:'My brother is a taxi driver. He drives at night.',au:['ex2'],shot:'abend | taxi@680,540,190; anton:there@240,490',q:'Who is *Er*?',opts:['my brother','the taxi','me'],answer:'my brother',clue:'Look at the sentence before it. It’s about *mein Bruder*.',why:'So *Er* means my brother.',same:['Opa']},

{id:'machen',form:'order',sort:'order',de:'Ich / mache / das Foto.',en:'I’ll take the photo.',au:['d0'],shot:'fest | lena:hold@520,480; kamera@520,480,130',order:[1,2,0],clue:'Who does it? That comes first. The piece with the full stop comes last.',why:'First who, then what: *Ich mache* …'},
{id:'wo',form:'order',sort:'order',de:'Wo / ist / Lena?',en:'Where’s Lena?',au:['d47'],shot:'strasse | opa:look@440,500; fragezeichen@760,330,110~bob',order:[2,0,1],clue:'It’s a question. The question word comes first. The piece with the question mark comes last.',why:'Question word, then the verb: *Wo ist* …'},

{id:'sag-hotel',form:'speak',sort:'speak',task:'Introduce Ms Achieng. She works at a hotel.',de:'Das ist Frau Achieng. Sie arbeitet im Hotel.',en:'This is Ms Achieng. She works at a hotel.',au:['ex1'],shot:'strasse | haus@640,520,300; tafel(HOTEL,blau)@640,330,90',clue:'Start with *Das ist* and the name. For the second sentence, take the small word for a woman.'},
{id:'sag-lernen',form:'speak',sort:'speak',task:'Say that Lena and you learn German every evening.',de:'Lena und ich – wir lernen jeden Abend Deutsch.',en:'Lena and I learn German every evening.',au:['ex3'],shot:'buecherei | lena:read@360,480; anton:read@680,500',clue:'Name both first: *Lena und ich*. Then take the word for me and others.'},
{id:'sag-kinder',form:'speak',sort:'speak',task:'Ask the children where they are.',de:'Kinder, wo seid ihr?',en:'Children, where are you?',au:['ex4'],shot:'wiese | huber:ask@240,480; mia:idle@660,430; max:idle@830,430',clue:'Call them first: *Kinder*. Then ask with *wo*, where.'},
],
// Which kind of gap a line is. It is read from the line itself, so a changed or moved step stays right.
sort(line,right){
  if(!/^(ich|du|er|sie|es|wir|ihr)$/i.test(right))return 'ending';
  if(/\bdas (Mädchen|Kind|Baby)\b/i.test(line))return 'girl';
  if(/(^|[.!?–] |\bist |\bsind )(der|die|das) [A-ZÄÖÜ]/i.test(line)&&!/\b(Mann|Frau|Junge|Opa|Oma|Kinder)\b/.test(line)&&/^(er|sie|es)$/i.test(right))return 'thing';
  return /^(du|ihr)$/i.test(right)||/\b[A-ZÄÖÜ]\w*en ___/.test(line)?'address':'person';
},
how:{
  who:'Look at the picture and listen. Then tap who is meant.',
  names:'Read the question and listen. Is it about one person, about several, or is somebody being asked? Tap the answer that fits.',
  ending:'Count the people in the picture. Then tap the word that fits.',
  thing:'Which thing is it? Look at the little word in front of it: *der*, *die* or *das*. Then tap the word that takes its place.',
  play:{choice:'The English line tells you what’s going on. Read it, then tap the German that fits.',type:'The English line tells you what’s going on. Type the one German word that’s missing. At the start of a sentence it gets a big letter.',order:'The words got mixed up. Tap them in the right order. A tap on a word in your sentence takes it out again.'},
  u1:'The line in brackets tells you who’s talking, and to whom. Then type the small word that’s missing: ich, du, er, sie, es, wir, ihr or Sie.',
  u4:'These are little conversations. Look at the sentence before each gap. Who is it about, or who is being asked? Type the small word for that person.',
  u5:'Look at the sentence before the gap. Is it about somebody, or is somebody being asked? Type the small word that fits.',
  u3:'Find the thing in the first sentence and look at the little word in front of it: *der*, *die* or *das*. Then type *er*, *sie* or *es*.',
  u6:'A conversation at the cinema. The names tell you who’s speaking. Type the small word that’s missing.',
  u2:'Somebody is being asked. Is it one friend, a few friends, or a grown-up they’re polite to? Choose *du*, *ihr* or *Sie*.',
  u7:'*Sie* can mean different people, and even things. Read the sentences before it. Then choose who or what it means here.',
  u8:'Decide what *sie* or *Sie* means. Two clues help you: the end of the verb, and a big S in the middle of a sentence.',
  speak:'Read the task and say it in German, out loud. Take your time. Then open “Show me” and compare. Nothing is recorded.'
},
sets:{u1:'person',u4:'person',u5:'person',u3:'thing',u6:'person',u2:'address',u7:'who',u8:'who'}
}};
