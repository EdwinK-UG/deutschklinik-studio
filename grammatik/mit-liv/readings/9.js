window.LivStories[9] = {
  readings: [
    { title:'Zwei Schlüssel', focus:'der Honda · die Honda', tip:'Look at the number of wheels before you choose the article for the brand.',
      shot:'strasse | anton:hold@520,500; schluessel@520,440,110',
      lines:['Anton findet zwei Schlüssel.', 'Vor der Tür steht der Honda. Das Auto ist rot.', 'Und da steht die Honda. Das Motorrad ist blau.', 'Welcher Schlüssel ist für das Motorrad?'],
      right:1, en:true, check:['*Die Honda* and *der Honda*. How do you know what is what?', 'Both are cars.', '*Die* is the motorbike, *der* is the car.', '*Die* is the car, *der* is the motorbike.'],
      why:['One of them has two wheels: *das Motorrad*.', '', 'It’s the other way round. Look at lines two and three.'] },
    { title:'Papier auf dem Tisch', focus:'die Zeitung · die Einladung', tip:'Look at the ending -ung on both pieces of paper.',
      shot:'tisch | zeitung@520,480,230',
      lines:['Auf dem Tisch liegt eine Zeitung.', 'Die Zeitung ist von gestern.', 'In der Zeitung steckt eine Einladung.', 'Die Einladung ist für Lena!'],
      right:1, check:['Which word also takes *die*?', 'Papier', 'Wohnung', 'Tisch'],
      why:['*Das Papier.* There’s no *-ung* at the end.', '', '*Der Tisch.* There’s no *-ung* at the end.'] },
    { title:'Ein Name am Mantel', focus:'die Ärztin · die Köchin', tip:'Listen for the ending -in on the two job titles.',
      shot:'fundbuero | lena:hold@520,480; mantel(lila)@520,490,190',
      lines:['Lena findet ein Schild am Mantel.', 'Da steht ein Name. Anna Koch.', 'Ist das die Köchin?', 'Nein, Anna Koch ist die Ärztin im Dorf!'],
      right:1, en:true, check:['What did Lena think at first?', 'The coat is hers.', 'Anna Koch is a cook.', 'Anna Koch is a doctor.'],
      why:['No, she’s looking for the owner.', '', 'That’s the truth in the end, but not her first guess.'] },
    { title:'Nur für Puppen?', focus:'das Tässchen · das Büchlein', tip:'The endings -chen and -lein give the small objects the same article.',
      shot:'fundbuero | mia:read@520,430',
      lines:['Die Tasse ist für Opa.', 'Das Tässchen ist für die Puppe.', 'Und das Büchlein?', 'Das Büchlein ist für Mia. Sie liest der Puppe vor.'],
      right:1, check:['A small table is a *Tischchen*. Which little word does it take?', 'die', 'das', 'der'],
      why:['*-chen* and *-lein* always take the same one.', '', '*Der Tisch*, yes. But *-chen* changes it.'] },
    { title:'Ein Foto im Mai', focus:'der Montag · der Mai', tip:'Listen to the article before the day and the month.',
      shot:'wiese | anton:there@300,500; lena:joy@700,480',
      lines:['Der Mai ist da!', 'Heute ist der erste Montag im Mai.', 'Anton macht ein Foto von Lena.', 'Der Montag ist ihr Lieblingstag.'],
      right:1, check:['Which one is right?', 'das Sonntag', 'der Sonntag', 'die Sonntag'],
      why:['*Das* goes with *Foto*. A day is like *der Montag*.', '', '*Die* goes with *Zeitung*. A day is like *der Montag*.'] },
    { title:'Was passt hier?', focus:'die Haustür · der Haustürschlüssel', tip:'Read the final noun first to find the article of the whole word.',
      shot:'flur | anton:shrug@300,500; tuer@740,570,380',
      lines:['Hier ist die Haustür.', 'Wo ist der Haustürschlüssel?', 'Anton hat einen Schlüssel. Er passt nicht!', 'Das ist der Autoschlüssel.'],
      right:2, en:true, check:['Can they open the front door?', 'Yes, with Anton’s key.', 'Yes, the door is open.', 'No, not yet.'],
      why:['Anton’s key doesn’t fit: *Er passt nicht!*', 'It’s locked. They’re still looking for the key.', ''] },
    { title:'Die Bücher sind wieder da', focus:'das Büchlein · die Büchlein', tip:'The small books keep the same ending. Look at the article and the verb.',
      shot:'fundbuero | mia:joy@330,430,565; tasche(gruen)@700,560,160',
      lines:['Wo ist das Büchlein mit den Tieren?', 'Hier ist es. Da ist noch eins!', 'Die Büchlein sind beide für Mia.', 'Mia packt die Bücher in die Tasche.'],
      right:2, en:true, check:['*Die Büchlein sind beide für Mia.* How many are there?', 'One', 'We don’t know', 'Two'],
      why:['One would be *das Büchlein ist*.', 'Look for the word *beide*.', ''] }
  ],
  listening: [
    { title:'Blick aus dem Fenster', tip:'Listen for the colours and the location of each vehicle.', art:1, clue:[[1,1],[2,2]],
      shot:'zimmer | lena:search@520,480',
      lines:['Lena sieht zwei Fahrzeuge.', 'Vor der Schule steht der Honda. Er ist weiß.', 'Neben der Schule steht die Honda. Sie ist schwarz.', 'Anton sucht den Schlüssel für das Auto.'],
      questions:[
        ['Welche Farbe hat das Auto?', 'Das Auto ist weiß.', 'Das Auto ist schwarz.', 'Das Auto ist rot.'],
        ['Wo steht das Motorrad?', 'Das Motorrad steht neben der Schule.', 'Das Motorrad steht vor der Schule.', 'Das Motorrad steht im Garten.']
      ] },
    { title:'Zwei Dinge sind weg', tip:'Match two lost things to the people looking for them.', art:2, clue:[[0,0],[2,2]],
      shot:'fundbuero | huber:ask@330,500; adler:ask@700,490',
      lines:['Die Ärztin sucht die Zeitung.', 'Die Köchin sucht ein Foto.', 'Lena sieht das Foto auf dem Stuhl.', 'Die Zeitung liegt unter dem Stuhl.'],
      questions:[
        ['Wer sucht die Zeitung?', 'Die Ärztin sucht die Zeitung.', 'Die Köchin sucht die Zeitung.', 'Lena sucht die Zeitung.'],
        ['Wo liegt das Foto?', 'Das Foto liegt auf dem Stuhl.', 'Das Foto liegt unter dem Stuhl.', 'Das Foto liegt auf dem Tisch.']
      ] },
    { title:'Nach dem Fest', tip:'Listen for the day of the visit and the last thing Anton finds.', art:6, clue:[[0,0],[3,3]],
      shot:'flur | opa:ask@330,490; anton:shrug@700,500',
      lines:['Am Montag kommt Opa zu Anton.', 'Er sucht den Haustürschlüssel.', 'Anton findet zuerst ein Kärtchen.', 'Unter dem Kärtchen liegt der Haustürschlüssel!'],
      questions:[
        ['Wann kommt Opa zu Anton?', 'Er kommt am Montag.', 'Er kommt am Freitag.', 'Er kommt am Sonntag.'],
        ['Was liegt unter dem Kärtchen?', 'Dort liegt der Haustürschlüssel.', 'Dort liegt der Autoschlüssel.', 'Dort liegt das Foto.']
      ] }
  ]
};
