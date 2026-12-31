window.LivStories[3] = {
  readings: [
    { title:'Schon wach?', focus:'bin · bist · sind', tip:'*Ich bin*, *du bist*, *wir sind*. Who is tired?',
      shot:'bedroom | opa:yawn@520,490',
      lines:['Guten Morgen, Opa! Bist du schon wach?', 'Ich bin wach, aber ich bin müde.', 'Mia ist auch müde.', 'Wir sind heute sehr still.'],
      right:2, en:true, check:['Who is tired?', 'Only Opa', 'Only Mia', 'Opa and Mia'],
      why:['Line three: Mia is *auch müde*, too.', 'Opa is tired as well: *ich bin müde*.', ''] },
    { title:'Sepp aus Graz', focus:'ich bin · er ist', tip:'Sein can introduce a name, a place of origin or a job.',
      shot:'graz | opa:me@640,490',
      lines:['Hallo, ich bin Sepp.', 'Ich bin aus Graz. Ich bin Bäcker.', 'Das ist Paul. Er ist auch aus Graz.', 'Er ist Koch. Wir arbeiten zusammen.'],
      right:0, en:true, check:['What do Sepp and Paul both share?', 'They’re from Graz.', 'They’re both bakers.', 'They’re brothers.'],
      why:['', 'Sepp is a baker. Paul is a cook: *Koch*.', 'Nobody says that. Look for the little word *auch*.'] },
    { title:'Zeit für Brot', focus:'habe · hast · hat', tip:'Listen for the short forms of *haben* with *du* and *er*.',
      shot:'kitchen | huber:hold@640,480; brot@640,490,110; theke@520,590,95',
      lines:['Sepp, hast du Zeit?', 'Ja, ich habe Zeit. Und ich habe Hunger!', 'Frau Huber hat Brot und Butter.', 'Wir haben heute Zeit für ein Frühstück.'],
      right:2, check:['Now you. Which one is right?', 'Du habe Zeit.', 'Du habst Zeit.', 'Du hast Zeit.'],
      why:['*Habe* goes with *ich*.', 'Nearly! The *b* disappears: *du hast*.', ''] },
    { title:'An der Tür', focus:'das ist · das sind', tip:'Count the people in each introduction.',
      shot:'door | opa:there@330,490',
      lines:['Wer ist da?', 'Das ist Paul, mein Bruder.', 'Und das sind Lena und Anton.', 'Das sind meine Freunde. Alle kommen zum Frühstück!'],
      right:0, check:['Two friends come in. How do you introduce them?', 'Das sind meine Freunde.', 'Das ist meine Freunde.', 'Das bin meine Freunde.'],
      why:['', '*Ist* is for one person. Here come two.', '*Bin* only goes with *ich*.'] },
    { title:'Sepp bestellt', focus:'mag · möchte', tip:'Compare what Sepp usually likes with his order today.',
      shot:'cafe | opa:order@700,490; huber:ask@260,470; theke@520,590,95',
      lines:['Sepp, du magst doch Kaffee!', 'Ja, ich mag Kaffee.', 'Heute möchte ich aber Tee.', 'Einen Tee mit Milch, bitte!'],
      right:1, en:true, check:['Is Sepp having his usual drink today?', 'He doesn’t want a drink.', 'No, he wants something else.', 'Yes, the same as always.'],
      why:['He does order: *Einen Tee mit Milch, bitte!*', '', 'He likes coffee: *ich mag Kaffee*. But listen to *heute*.'] },
    { title:'Was ist heute?', focus:'weißt · weiß · wissen', tip:'Notice how *wissen* changes when a whole group knows something.',
      shot:'calendar | opa:shrug@520,490',
      lines:['Sepp, weißt du das? Was ist heute?', 'Ja, ich weiß es. Heute ist Montag!', 'Die Kinder lachen. Sie wissen mehr.', 'Sepp hat heute Geburtstag!'],
      right:0, en:true, check:['What do the children know that Sepp forgot?', 'It’s his birthday.', 'It’s Monday.', 'It’s Sunday.'],
      why:['', 'Sepp knows that one himself: *Heute ist Montag!*', 'It’s Monday. Look at the last line.'] },
    { title:'Was tut ihr da?', focus:'tust · tut', tip:'Sepp first asks one child, then two.',
      shot:'party | opa:ask@280,490; lena:idle@660,480; anton:idle@850,500',
      lines:['Mia, was tust du da?', 'Ich mache Musik, Opa!', 'Und Lena und Anton, was tut ihr da?', 'Wir singen für dich. Alles Gute zum Geburtstag!'],
      right:1, check:['Your two friends are hiding something. What do you ask?', 'Was tun wir da?', 'Was tut ihr da?', 'Was tust du da?'],
      why:['*Wir* means you’re doing it too.', '', '*Tust du* is for one friend.'] }
  ],
  listening: [
    { title:'Die Gäste', tip:'Listen for a family member and a visitor’s job.', art:2, clue:[[1,1],[2,2]],
      shot:'door | opa:idle@520,490',
      lines:['Ich bin Sepp. Heute habe ich Besuch.', 'Das ist meine Schwester Anna.', 'Sie ist Lehrerin in Graz.', 'Und das sind ihre Kinder, Max und Lisa.'],
      questions:[
        ['Wer ist Anna?', 'Sie ist Sepps Schwester.', 'Sie ist Sepps Mutter.', 'Sie ist Sepps Tochter.'],
        ['Was ist Anna von Beruf?', 'Sie ist Lehrerin.', 'Sie ist Bäckerin.', 'Sie ist Köchin.']
      ] },
    { title:'Zwei Tassen', tip:'Listen to the orders for two different people.', art:5, clue:[[1,1],[2,2]],
      shot:'kitchen | huber:ask@640,480; theke@520,590,95',
      lines:['Mia und Opa haben Durst.', 'Mia mag Milch, aber heute möchte sie Wasser.', 'Opa möchte Kaffee mit Milch.', 'Frau Huber hat schon alles da.'],
      questions:[
        ['Was möchte Mia heute trinken?', 'Sie möchte Wasser trinken.', 'Sie möchte Milch trinken.', 'Sie möchte Tee trinken.'],
        ['Was möchte Opa?', 'Er möchte Kaffee mit Milch.', 'Er möchte Tee mit Milch.', 'Er möchte Wasser.']
      ] },
    { title:'Ein Lied am Morgen', tip:'Listen for the birthday guest and the people making music.', art:7, clue:[[0,0],[1,2]],
      shot:'party | opa:me@520,490',
      lines:['Sepp ist heute siebzig.', 'Lena und Mia wissen das.', 'Sie singen ein Lied für Sepp.', 'Anton spielt Gitarre und Sepp tanzt.'],
      questions:[
        ['Wie alt ist Sepp heute?', 'Sepp ist siebzig.', 'Sepp ist sechzig.', 'Sepp ist achtzig.'],
        ['Wer singt für Sepp?', 'Lena und Mia singen für Sepp.', 'Anton und Mia singen für Sepp.', 'Anton und Lena singen für Sepp.']
      ] }
  ]
};
