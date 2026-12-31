window.LivStories[18] = {
  readings: [
    { title:'Der Mond wackelt', focus:'muss … halten', tip:'Look at the two ends of *muss den Mond halten*. The object sits between the verbs.',
      shot:'buehne | mond@700,220,130; mia:scared@520,430',
      lines:['Das Puppentheater beginnt.', 'Max spielt den Drachen.', 'Ich muss den Mond halten.', 'Der Mond wackelt. Meine Hand ist schon müde!'],
      right:2, en:true, check:['Mia is tired. Can she put the moon down?', 'Yes, she can stop.', 'Yes, Max holds it now.', 'No, she has to hold it.'],
      why:['*Ich muss* means she has no choice.', 'Max plays the dragon.', ''] },
    { title:'Heute Abend', focus:'heute Abend muss ich', tip:'Today’s time phrase takes the first position. Listen for the verb just after it.',
      shot:'buehne | mia:joy@520,430,565',
      lines:['Heute Abend muss ich auf die Bühne.', 'Zuerst muss ich den Mond halten.', 'Dann muss ich die Sonne zeigen.', 'Schon ist es wieder hell!'],
      right:0, check:['*Morgen ___ ich früh aufstehen.*', 'muss', 'ich muss', 'müssen'],
      why:['', 'One *ich* is enough. The verb comes right after *morgen*.', '*Müssen* is for *wir*.'] },
    { title:'Eine kleine Stimme', focus:'ich kann · du kannst', tip:'Listen for the st when Mia asks Max to try his dragon voice.',
      shot:'buehne | max:talk@520,430',
      lines:['Max, kannst du brüllen?', 'Ja, Mia, ich kann brüllen!', 'Aber der Drache ist noch ein Baby.', 'Er kann nur ganz leise brüllen.'],
      right:2, en:true, check:['Why is the dragon so quiet?', 'It’s asleep.', 'It’s angry.', 'It’s still very small.'],
      why:['It’s awake. Read line three.', 'Nobody says that. Read line three.', ''] },
    { title:'Lachen erlaubt', focus:'man darf … lachen', tip:'Man means anyone here. Find the action at the end of each rule.',
      shot:'kino | berger:talk@520,490',
      lines:['Heute ist die erste Vorstellung.', 'Darf man hier lachen?', 'Ja, hier darf man laut lachen.', 'Am Ende darf man auch klatschen.'],
      right:0, en:true, check:['What’s true here?', 'Laughing is fine.', 'Laughing isn’t allowed.', 'You have to laugh.'],
      why:['', '*Ja, hier darf man laut lachen.*', '*Dürfen* means you’re allowed to. You don’t have to.'] },
    { title:'Wer spielt wen?', focus:'du sollst · ich soll', tip:'Mia tells Max which part he has been asked to play.',
      shot:'buehne | mia:royal@330,430; max:idle@700,430',
      lines:['Max, du sollst heute den Drachen spielen.', 'Und ich soll die Königin spielen.', 'Wo ist denn meine Krone?', 'Max! Der Drache hat meine Krone!'],
      right:1, en:true, check:['*Du sollst den Drachen spielen.* Whose idea is it?', 'Nobody’s', 'Somebody else’s', 'Max’s own'],
      why:['*Sollen* means somebody asked for it.', '', 'His own idea would be *ich will*.'] },
    { title:'Opa auf der Bühne', focus:'ich will · wir wollen', tip:'Compare Opa’s own wish with the plan he shares with Mia.',
      shot:'buehne | opa:proud@520,490',
      lines:['Ich bin heute der König.', 'Ich will auch tanzen!', 'Mia ist die Königin.', 'Wir wollen zusammen tanzen.'],
      right:0, check:['*Ich will.* And both of you?', 'Wir wollen.', 'Wir willen.', 'Wir will.'],
      why:['', 'The *i* turns into an *o*.', 'Two people need *-en* at the end.'] },
    { title:'Noch eine Einladung', focus:'wir rufen an · wir müssen anrufen', tip:'*An* and *rufen* come back together when *müssen* takes the second position.',
      shot:'flur | max:idle@330,430; mia:hold@700,430; telefon@700,430,90',
      lines:['Max ruft Opa an. Opa kommt.', 'Und Lena? Wir müssen Lena anrufen!', 'Mia hat schon das Telefon in der Hand.', 'Eine Minute später ruft Mia laut. Lena kommt auch!'],
      right:1, check:['*Wir rufen Opa an.* Now with *müssen*.', 'Wir müssen anrufen Opa.', 'Wir müssen Opa anrufen.', 'Wir müssen Opa rufen an.'],
      why:['The second verb waits at the very end.', '', 'At the end the two parts come back together.'] }
  ],
  listening: [
    { title:'Hinter dem Vorhang', tip:'Listen for two jobs and the person who does each one.', art:1, clue:[[0,0],[2,2]],
      shot:'buehne | max:idle@330,430; mia:idle@700,430',
      lines:['Mia muss den Mond halten.', 'Max muss die Musik machen.', 'Er kann gut Gitarre spielen.', 'Jetzt tanzt die Königin im Mondlicht.'],
      questions:[
        ['Wer muss den Mond halten?', 'Mia muss den Mond halten.', 'Max muss den Mond halten.', 'Die Königin muss den Mond halten.'],
        ['Was kann Max gut spielen?', 'Er kann gut Gitarre spielen.', 'Er kann gut Klavier spielen.', 'Er kann gut den König spielen.']
      ] },
    { title:'Ein neuer Plan', tip:'The part someone is given and the part they want are different.', art:5, clue:[[0,0],[1,1]],
      shot:'buehne | max:think@520,430',
      lines:['Max soll heute den König spielen.', 'Aber Max will lieber den Drachen spielen.', 'Er kann so gut brüllen!', 'Jetzt spielt Opa den König und Max ist der Drache.'],
      questions:[
        ['Wen soll Max zuerst spielen?', 'Er soll den König spielen.', 'Er soll den Drachen spielen.', 'Er soll die Königin spielen.'],
        ['Wen will Max lieber spielen?', 'Er will den Drachen spielen.', 'Er will den König spielen.', 'Er will die Königin spielen.']
      ] },
    { title:'Noch fünf Minuten', tip:'Listen for who is missing and when the show starts.', art:7, clue:[[1,1],[2,3]],
      shot:'buehne | mia:scared@520,430',
      lines:['Es ist fünf vor sechs.', 'Um sechs soll das Puppentheater beginnen.', 'Lena ist noch nicht da.', 'Mia muss sie schnell anrufen.'],
      questions:[
        ['Wann soll das Puppentheater beginnen?', 'Es soll um sechs beginnen.', 'Es soll um fünf beginnen.', 'Es soll um fünf vor sechs beginnen.'],
        ['Wen muss Mia anrufen?', 'Sie muss Lena anrufen.', 'Sie muss Max anrufen.', 'Sie muss Opa anrufen.']
      ] }
  ]
};
