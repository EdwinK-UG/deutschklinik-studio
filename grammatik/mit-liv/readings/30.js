window.LivStories[30] = {
  readings: [
    { title:'Bitte lächeln!', focus:'und', tip:'Find the two people on either side of *und*. Each one does something different.',
      shot:'fest | opa:look@600,490; fotobox@880,565,200',
      lines:['Opa drückt den Knopf und Mia winkt.', 'Lena lacht und Max macht große Augen.', 'Das Foto ist fertig!', 'Alle schauen und alle lachen.'],
      right:2, en:true, check:['How many different things happen in the first two lines?', 'Two', 'One', 'Four'],
      why:['Opa, Mia, Lena, Max: each one does something.', '*Und* joins two things in each line.', ''] },
    { title:'Nur ein Hut', focus:'aber', tip:'The second part gives a surprise. Listen for the word that introduces it.',
      shot:'fest | lena:ask@600,480; anton:search@860,500',
      lines:['Opa hat einen großen Hut.', 'Er steht ganz vorne, aber man sieht nur seinen Hut.', 'Wir sehen den Hut, aber wo ist Opa?', 'Da! Unter dem Hut!'],
      right:1, check:['*Ich habe Hunger, ___ es gibt kein Brot.*', 'oder', 'aber', 'und'],
      why:['*Oder* gives you a choice. There’s none here.', '', 'That’s no fun! Use the word for a surprise.'] },
    { title:'Heute ganz vorn', focus:'aber heute stehe ich', tip:'Start counting with *heute* after *aber*. The verb takes the next spot.',
      shot:'fest | lena:joy@720,480',
      lines:['Ich bin Lena.', 'Auf Fotos stehe ich immer hinten.', 'Aber heute stehe ich ganz vorn.', 'Jetzt sieht man auch meine roten Schuhe!'],
      right:0, check:['Which one is right?', 'Aber jetzt lache ich.', 'Aber jetzt ich lache.', 'Aber lache jetzt ich.'],
      why:['', '*Jetzt* is number one, then comes the verb.', '*Aber* doesn’t count. Start with *jetzt*.'] },
    { title:'Zwei Fotos', focus:'oder', tip:'Listen for a choice between two different poses.',
      shot:'fest | mia:ask@600,430; max:me@860,430',
      lines:['Sollen wir sitzen oder stehen?', 'Mia möchte sitzen. Max möchte stehen.', 'Dann machen wir zwei Fotos!', 'Auf dem ersten sitzen wir. Auf dem zweiten stehen wir.'],
      right:2, en:true, check:['They can’t agree. What’s the clever answer?', 'No photo', 'Only Mia’s photo', 'Two photos'],
      why:['They find a better way. Read line three.', 'Max gets his too. Read line three.', ''] },
    { title:'Alle auf das Bild!', focus:'denn', tip:'The part after *denn* gives the reason. Notice where the verb goes.',
      shot:'fest | opa:talk@720,490',
      lines:['Die Kinder stehen vorne, denn sie sind klein.', 'Opa sitzt, denn er ist sehr groß.', 'Lena steht neben Opa.', 'Jetzt sind alle auf dem Bild.'],
      right:1, en:true, check:['Why does Opa sit down?', 'He’s small.', 'He’s very tall.', 'He’s tired.'],
      why:['The children are small. What comes after *denn*?', '', 'Nobody says that. What comes after *denn*?'] },
    { title:'Zwei rote Sachen', focus:'den Hut und den Schal', tip:'One verb covers both things Mia takes. Check the article before each one.',
      shot:'garderobe | mia:joy@330,430,565; opa:ask@700,490',
      lines:['Mia nimmt den Hut und den Schal.', 'Der Hut ist rot und der Schal auch.', 'Opa möchte den Hut.', 'Mia gibt ihm den Hut und behält den Schal.'],
      right:0, en:true, check:['*Der Schal ist rot und der Hut auch.* What does *auch* save?', 'The words *ist rot*', 'The word *Hut*', 'The word *und*'],
      why:['', 'It’s still there: *der Hut auch*.', 'It’s still there, in the middle.'] },
    { title:'Das letzte Bild', focus:'nicht … sondern', tip:'First find the detail that is wrong. After *sondern* you hear the correction.',
      shot:'fest | fotobox@720,565,250',
      lines:['Wir sitzen nicht in der Kabine, sondern vor der Kabine.', 'Opa trägt keinen Hut, sondern eine Krone.', 'Mia drückt den Knopf.', 'Das ist unser letztes Foto!'],
      right:2, check:['*Nicht Montag, ___ Dienstag.*', 'aber', 'oder', 'sondern'],
      why:['*Aber* adds a surprise. Here we correct a mistake.', '*Oder* gives a choice. Here we correct a mistake.', ''] }
  ],
  listening: [
    { title:'Ein Foto mit Hund', tip:'Listen for two actions and a surprise at the end.', art:1, clue:[[0,0],[2,2]],
      shot:'fest | lena:idle@620,480; opa:idle@860,490',
      lines:['Lena drückt den Knopf und Opa winkt.', 'Mia hält den Hund.', 'Alle lachen, aber der Hund schläft.', 'Auf dem Foto sieht man seine langen Ohren.'],
      questions:[
        ['Wer drückt den Knopf?', 'Lena drückt den Knopf.', 'Opa drückt den Knopf.', 'Mia drückt den Knopf.'],
        ['Was macht der Hund?', 'Er schläft.', 'Er bellt.', 'Er läuft weg.']
      ] },
    { title:'Die große Frage', tip:'Listen for the choice, the decision and the reason for it.', art:4, clue:[[1,1],[2,2]],
      shot:'haus | max:think@330,430; mia:ask@600,430',
      lines:['Machen wir das Foto drinnen oder draußen?', 'Wir gehen nach draußen, denn die Sonne scheint.', 'Max und Mia sitzen auf der Bank.', 'Opa steht hinter der Bank.'],
      questions:[
        ['Warum gehen alle nach draußen?', 'Sie gehen nach draußen, denn die Sonne scheint.', 'Sie gehen nach draußen, denn es ist dunkel.', 'Sie gehen nach draußen, denn die Tür ist zu.'],
        ['Wer sitzt auf der Bank?', 'Max und Mia sitzen auf der Bank.', 'Opa und Max sitzen auf der Bank.', 'Opa und Mia sitzen auf der Bank.']
      ] },
    { title:'Ein Foto für Opa', tip:'Follow both corrections to find the right picture and its new home.', art:7, clue:[[1,1],[3,3]],
      shot:'flur | mia:hold@330,430; foto@330,440,100; opa:idle@700,490',
      lines:['Mia hat zwei Fotos für Opa.', 'Er nimmt nicht das erste, sondern das zweite Foto.', 'Darauf sind alle Kinder und der Hund.', 'Das Foto hängt jetzt nicht im Flur, sondern in der Küche.'],
      questions:[
        ['Welches Foto nimmt Opa?', 'Er nimmt das zweite Foto.', 'Er nimmt das erste Foto.', 'Er nimmt beide Fotos.'],
        ['Wo hängt das Foto jetzt?', 'Es hängt in der Küche.', 'Es hängt im Flur.', 'Es hängt im Garten.']
      ] }
  ]
};
