window.LivStories[10] = {
  readings: [
    { title:'Nach der Vorstellung', focus:'ein Mantel · der Mantel', tip:'Listen for the change in article when Lena mentions each item again.',
      shot:'garderobe | lena:there@520,480',
      lines:['Das Theater ist leer.', 'Hier hängt noch ein Mantel.', 'Der Mantel ist lila.', 'Da liegt ein Schal. Der Schal ist auch lila!'],
      right:0, en:true, check:['*Der Mantel ist lila.* Why not *ein Mantel*?', 'We’ve heard about this coat before.', 'There are many coats.', 'Coats are always *der*.'],
      why:['', 'There’s only one. It hangs there alone.', '*Der* fits, but look at line two: *ein Mantel*.'] },
    { title:'Eine Tasche für wen?', focus:'eine Tasche · die Tasche', tip:'Follow the bag from the first mention to the second.',
      shot:'garderobe | lena:ask@330,480; tasche(lila)@700,560,170',
      lines:['Unter dem Mantel steht eine Tasche.', 'Die Tasche ist lila.', 'In der Tasche liegt eine Karte.', 'Die Karte ist für Herrn Berger.'],
      right:2, check:['Who left the bag behind?', 'Lena', 'Nobody knows', 'Herr Berger'],
      why:['Lena finds it. Look at the card in the bag.', 'The card in the bag tells us.', ''] },
    { title:'Herr Berger sucht etwas', focus:'ein Schal · einen Schal', tip:'Notice the ending of *einen* when the scarf is the object of *suche*.',
      shot:'garderobe | berger:think@330,490; lena:idle@700,480',
      lines:['Guten Abend! Ich suche einen Schal.', 'Hier liegt ein Schal. Er ist lila.', 'Ja, das ist mein Schal!', 'Jetzt suche ich noch einen Hut.'],
      right:1, check:['Now he needs a coat too. „Ich suche ___ Mantel.“', 'eine', 'einen', 'ein'],
      why:['*Eine* goes with *die* words like *Tasche*.', '', 'After *ich suche*, *ein Mantel* turns into *einen Mantel*.'] },
    { title:'Hüte im Regal', focus:'Hüte · die Hüte', tip:'Spot the plural noun that appears without an article the first time.',
      shot:'garderobe | lena:joy@520,480',
      lines:['Lena sieht Hüte im Regal.', 'Die Hüte sind schwarz.', 'Daneben stehen zwei Taschen.', 'Die Taschen sind auch schwarz.'],
      right:0, check:['Lena sees two bags for the first time. What can she say?', 'Da sind Taschen.', 'Da sind eine Taschen.', 'Da sind einen Taschen.'],
      why:['', '*Eine* means one. With many things you say nothing at all.', '*Einen* means one. With many things you say nothing at all.'] },
    { title:'Eine kurze Pause', focus:'Wasser · das Wasser', tip:'Compare a drink in general with the water in one particular glass.',
      shot:'cafe | berger:joy@300,490; lena:idle@740,480; theke@520,590,95',
      lines:['Was trinken Sie gern, Herr Berger?', 'Ich trinke gern Wasser.', 'Hier ist ein Glas Wasser für Sie.', 'Danke! Das Wasser ist schön kalt.'],
      right:2, en:true, check:['*Das Wasser ist schön kalt.* Which water does he mean?', 'All water in the world', 'The water in the sea', 'The water in his glass'],
      why:['That would be *Wasser* without *das*.', 'There’s no sea here. Look at line three.', ''] },
    { title:'Der Beruf', focus:'ich bin Zauberer', tip:'Listen for the job title immediately after bin.',
      shot:'cafe | berger:hat@330,490; lena:ask@700,480',
      lines:['Herr Berger, was sind Sie von Beruf?', 'Ich bin Zauberer.', 'Und meine Schwester ist Sängerin.', 'Wir arbeiten beide im Theater.'],
      right:1, check:['Which one do Germans say?', 'Ich bin der Lehrer.', 'Ich bin Lehrer.', 'Ich bin ein Lehrer.'],
      why:['That means: I’m the one and only teacher here.', '', 'With jobs you leave *ein* out.'] },
    { title:'Zwei schwarze Hüte', focus:'mit dem · mit der', tip:'Use what follows *mit* to tell the hats apart.',
      shot:'garderobe | berger:ask@520,490',
      lines:['Hier sind zwei Hüte, Herr Berger.', 'Möchten Sie den Hut mit der Blume?', 'Nein, den Hut mit dem Kaninchen, bitte!', 'Da ist er! Zwei Ohren schauen heraus.'],
      right:0, en:true, check:['Which hat does Herr Berger not want?', 'The one with the flower', 'The one with the rabbit', 'He wants both.'],
      why:['', 'That’s his: *mit dem Kaninchen, bitte!*', 'He says *Nein* to one of them.'] }
  ],
  listening: [
    { title:'An der Garderobe', tip:'Match each object to its colour and place.', art:2, clue:[[0,0],[3,3]],
      shot:'garderobe | lena:idle@520,480',
      lines:['An der Tür hängt eine Jacke.', 'Die Jacke ist grün.', 'Unter der Jacke liegt ein Schal.', 'Der Schal ist gelb. Er gehört Lena.'],
      questions:[
        ['Wo hängt die Jacke?', 'Die Jacke hängt an der Tür.', 'Die Jacke hängt am Fenster.', 'Die Jacke hängt im Schrank.'],
        ['Welche Farbe hat der Schal?', 'Der Schal ist gelb.', 'Der Schal ist grün.', 'Der Schal ist lila.']
      ] },
    { title:'Zwei Gäste', tip:'Listen for who does which job and who asks for a drink.', art:6, clue:[[1,1],[2,2]],
      shot:'cafe | berger:idle@700,490; theke@520,590,95',
      lines:['Frau Berger ist Sängerin.', 'Ihr Bruder ist Zauberer.', 'Die Sängerin möchte Tee.', 'Der Zauberer trinkt heute nur Wasser.'],
      questions:[
        ['Was ist der Bruder von Beruf?', 'Er ist Zauberer.', 'Er ist Sänger.', 'Er ist Bäcker.'],
        ['Was möchte die Sängerin trinken?', 'Sie möchte Tee trinken.', 'Sie möchte Wasser trinken.', 'Sie möchte Kaffee trinken.']
      ] },
    { title:'Hinter der Bühne', tip:'Remember which hat goes with each person.', art:7, clue:[[2,2],[3,3]],
      shot:'buehne | mia:idle@330,430; anton:idle@700,500',
      lines:['Auf dem Tisch liegen drei Hüte.', 'Mia nimmt den Hut mit der Blume.', 'Anton nimmt den Hut mit dem Stern.', 'Im letzten Hut sitzt das Kaninchen.'],
      questions:[
        ['Welchen Hut nimmt Anton?', 'Er nimmt den Hut mit dem Stern.', 'Er nimmt den Hut mit der Blume.', 'Er nimmt den Hut mit dem Kaninchen.'],
        ['Wo sitzt das Kaninchen?', 'Es sitzt im letzten Hut.', 'Es sitzt unter dem Tisch.', 'Es sitzt in der Tasche.']
      ] }
  ]
};
