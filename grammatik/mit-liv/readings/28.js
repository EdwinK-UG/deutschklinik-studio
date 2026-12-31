window.LivStories[28] = {
  readings: [
    { title:'Zwei Kinder im Schwimmbad', focus:'heute bin ich · damals war ich', tip:'Mia and Opa are the same age in two different pictures.',
      shot:'haus | mia:joy@330,430,565; opa:hold@700,490; foto(alt)@700,490,110',
      lines:['Mia zeigt Opa ein Foto. Das bin ich heute!', 'Ich bin zehn und schwimme schon gut.', 'Opa zeigt Mia ein altes Foto.', 'Das bin ich, Mia! Damals war ich auch zehn.'],
      right:0, en:true, check:['What does Opa’s photo show?', 'Opa as a child', 'Opa today', 'Mia last year'],
      why:['', 'Look for *damals*. That was long ago.', '*Das bin ich, Mia!* says Opa.'] },
    { title:'Gestern am Becken', focus:'Wo warst du?', tip:'Mia asks about yesterday. Listen for the ending that goes with *du*.',
      shot:'pool | mia:ask@330,430; opa:idle@700,490',
      lines:['Opa, wo warst du gestern?', 'Ich war im Schwimmbad, Mia.', 'Warst du auch im Wasser?', 'Nein, ich war nur im Café.'],
      right:1, en:true, check:['Did Opa swim yesterday?', 'Yes, with Mia.', 'No, he only sat in the café.', 'Yes, all day.'],
      why:['Mia asks him where he was. She wasn’t there.', '', '*Nein, ich war nur im Café.*'] },
    { title:'Der kleine Schlüssel', focus:'habe · hatte', tip:'Follow the key from yesterday to today.',
      shot:'spinde | mia:think@330,430; opa:idle@740,490; denkt(schluessel)@540,220,150',
      lines:['Gestern hatte Mia den Schlüssel.', 'Er war in ihrer Tasche.', 'Heute hat Opa den Schlüssel.', 'Er ist in seiner Hand.'],
      right:0, check:['*Hatte* or *hat*: which one is over?', 'hatte', 'hat', 'Both'],
      why:['', '*Hat* is now: *Heute hat Opa …*', '*Heute hat*, *gestern …*'] },
    { title:'Nach dem Schwimmen', focus:'hatte Hunger · hatte Durst', tip:'Listen for the difference between the two things Mia and Opa needed.',
      shot:'pool | mia:joy@330,430,565; opa:joy@700,490',
      lines:['Nach dem Schwimmen hatte Mia Hunger.', 'Opa hatte nur Durst.', 'Für Mia war noch ein Brötchen da.', 'Für Opa war noch Wasser da.'],
      right:1, en:true, check:['Was there enough for both of them?', 'No, nothing at all.', 'Yes, a roll and water.', 'No, only water.'],
      why:['Read the last two lines.', '', 'Read line three: *ein Brötchen*.'] },
    { title:'Ein altes Foto', focus:'Wart ihr …? · Wir waren …', tip:'Listen to Mia asking two people together. Notice how the answer changes.',
      shot:'stube | mia:hold@280,430; foto(alt)@280,440,100; opa:idle@620,490; huber:joy@820,500',
      lines:['Mia zeigt Opa und Frau Huber ein Foto.', 'Wart ihr damals schon Freunde?', 'Ja, wir waren in einer Klasse.', 'Im Sommer waren wir oft hier im Schwimmbad.'],
      right:2, en:true, check:['How do Opa and Frau Huber know each other?', 'From work', 'From the bakery', 'From school'],
      why:['They were children then. *In einer Klasse*: where is that?', 'Nobody talks about bread. *In einer Klasse*: where is that?', ''] },
    { title:'Jeden Freitag', focus:'Hatten Sie …?', tip:'Mia uses the polite form when she asks Frau Huber a question.',
      shot:'pool | mia:ask@330,430; huber:idle@700,500',
      lines:['Frau Huber, hatten Sie hier Unterricht?', 'Ja, jeden Freitag hatten wir Schwimmunterricht.', 'Unsere Lehrerin war sehr nett.', 'Freitag war mein Lieblingstag!'],
      right:1, check:['Now you ask two friends.', 'Hattest du Unterricht?', 'Hattet ihr Unterricht?', 'Hatten Sie Unterricht?'],
      why:['*Du* is only one friend.', '', '*Sie* is for people you don’t know well.'] },
    { title:'Der erste Sprung', focus:'war nervös · hatte Angst', tip:'Compare how Opa describes a feeling with how he talks about fear.',
      shot:'pool | opa:talk@520,490',
      lines:['Vor meinem ersten Sprung war ich nervös.', 'Ich hatte Angst. Das Wasser war so tief!', 'Dann war ich im Wasser.', 'Und plötzlich hatte ich keine Angst mehr.'],
      right:2, en:true, check:['When did Opa stop being afraid?', 'Before he jumped', 'Never', 'When he was in the water'],
      why:['Before the jump he was nervous: *nervös*.', 'It’s over: *keine Angst mehr*.', ''] }
  ],
  listening: [
    { title:'Früher im Sommer', tip:'Look back with Opa. Listen for his age and the place he visited.', art:1, clue:[[1,1],[2,2]],
      shot:'haus | opa:talk@520,490',
      lines:['Im Sommer war ich oft bei meiner Oma.', 'Damals war ich acht Jahre alt.', 'Hinter dem Haus war ein kleiner See.', 'Dort war ich jeden Tag im Wasser.'],
      questions:[
        ['Wie alt war Opa damals?', 'Er war acht Jahre alt.', 'Er war zehn Jahre alt.', 'Er war sieben Jahre alt.'],
        ['Wo war der See?', 'Der See war hinter dem Haus.', 'Der See war vor dem Haus.', 'Der See war neben der Schule.']
      ] },
    { title:'Die Tasche', tip:'Keep yesterday and today separate as the key changes hands.', art:3, clue:[[0,1],[2,2]],
      shot:'spinde | opa:idle@330,490; mia:idle@640,430',
      lines:['Gestern hatte Opa den Schlüssel.', 'Er war in der blauen Tasche.', 'Heute hat Mia den Schlüssel.', 'Er ist in ihrer Jackentasche.'],
      questions:[
        ['Wo war der Schlüssel gestern?', 'Er war in der blauen Tasche.', 'Er war in der roten Tasche.', 'Er war im Wasser.'],
        ['Wer hat den Schlüssel heute?', 'Mia hat den Schlüssel.', 'Opa hat den Schlüssel.', 'Frau Huber hat den Schlüssel.']
      ] },
    { title:'Die erste Stunde', tip:'Compare how the two children felt before and after the lesson.', art:7, clue:[[1,1],[3,3]],
      shot:'pool | mia:idle@330,430; max:idle@640,430',
      lines:['Gestern hatten Mia und Max ihre erste Schwimmstunde.', 'Vor der Stunde war Mia ruhig. Max hatte Angst.', 'Die Lehrerin war sehr nett.', 'Nach der Stunde hatten beide Hunger.'],
      questions:[
        ['Wer hatte vor der Stunde Angst?', 'Max hatte Angst.', 'Mia hatte Angst.', 'Die Lehrerin hatte Angst.'],
        ['Was hatten beide nach der Stunde?', 'Beide hatten Hunger.', 'Beide hatten Durst.', 'Beide hatten Angst.']
      ] }
  ]
};
