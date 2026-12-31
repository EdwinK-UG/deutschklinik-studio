window.LivStories[14] = {
  readings: [
    { title:'Im Bus', focus:'wem · dem Fahrer', tip:'Follow the scarf from one person to the next. *Dem* marks the new holder.',
      shot:'stop | bus(5)@640,520,200; lena:hold@230,480; schal(rot)@230,480,130',
      lines:['Auf dem Sitz liegt ein Schal.', 'Lena findet den Schal.', 'Sie gibt dem Fahrer den Schal.', 'Jetzt hat der Fahrer den Schal.'],
      right:0, check:['Lena gives it to the driver. And if it’s a woman? „Sie gibt ___ Frau den Schal.“', 'der', 'dem', 'die'],
      why:['', '*Dem* is for *der* and *das* words. *Die Frau* changes in another way.', '*Die Frau* changes when she gets something.'] },
    { title:'Wer hilft?', focus:'den Fahrer · dem Fahrer', tip:'Compare the ending after sehen with the ending after helfen.',
      shot:'gleis | berger:think@330,490; lena:ask@700,480',
      lines:['Ich sehe den Fahrer.', 'Er sucht die Frau mit dem Kind.', 'Ich helfe dem Fahrer.', 'Da ist die Frau! Sie steht an der Tür.'],
      right:0, check:['Which word wants *dem*?', 'helfen', 'sehen', 'suchen'],
      why:['', '*Ich sehe den Fahrer*.', '*Ich suche den Fahrer*.'] },
    { title:'Weiter zum See', focus:'mit dem Bus · mit der Bahn', tip:'The two vehicles have different articles. Look at the word after *mit* each time.',
      shot:'bootshaus | lena:joy@300,480; anton:joy@700,500',
      lines:['Wir fahren heute zum See.', 'Zuerst fahren wir mit dem Bus.', 'Dann fahren wir mit der Bahn.', 'Vom Zug aus sehen wir schon das Wasser.'],
      right:0, check:['You go by bike. „Ich fahre mit ___ Fahrrad.“', 'dem', 'das', 'den'],
      why:['', '*Das Fahrrad* changes after *mit*.', '*Den* is for many things after *mit*.'] },
    { title:'Da ist er wieder!', focus:'die Kinder · den Kindern', tip:'Look for an extra *n* at the end of *Kinder* after *danken*.',
      shot:'gleis | anton:shrug@520,500',
      lines:['Mein Schal ist weg!', 'Zwei Kinder finden ihn im Zug.', 'Die Kinder bringen mir den Schal.', 'Ich danke den Kindern.'],
      right:0, check:['You thank your friends. „Ich danke meinen ___.“', 'Freunden', 'Freunde', 'Freund'],
      why:['', 'One letter is missing at the end, like in *den Kindern*.', '*Meinen* tells us there are more.'] },
    { title:'Zwei Taxis', focus:'die Taxis · den Taxis', tip:'Taxis already ends in s. Only the article changes here.',
      shot:'strasse | berger:hold@520,490; schal(rot)@520,480,150',
      lines:['Vor dem Bahnhof stehen zwei Taxis.', 'Zwischen den Taxis liegt ein Schal.', 'Ein Mann sieht den Schal.', 'Er ruft laut. Wem gehört der Schal?'],
      right:0, en:true, check:['What does the man want to know?', 'Whose scarf it is', 'Where the taxis are', 'How much a taxi costs'],
      why:['', 'The taxis are right there. Read the last line.', 'He doesn’t need a taxi. Read the last line.'] },
    { title:'Zu zweit', focus:'mein Vater · mit meinem Vater', tip:'Find the ending on *mein* after *mit*. It sounds like the end of *dem*.',
      shot:'gleis | anton:me@330,500; zug@760,540,200',
      lines:['Mein Vater wartet am Bahnhof.', 'Ich fahre heute mit meinem Vater nach Berlin.', 'Im Zug spiele ich mit meinem Vater Karten.', 'Papa gewinnt schon wieder!'],
      right:1, en:true, check:['*Papa gewinnt schon wieder!* What do we learn?', 'He lost his ticket.', 'He often wins.', 'He never wins.'],
      why:['It’s about the card game.', '', '*Schon wieder* means: again!'] },
    { title:'Der letzte Bus', focus:'zu dem · zum', tip:'*Zum* combines two words. Read the destination right after it.',
      shot:'strasse+nacht | lena:ask@330,480; bus(5)@700,520,200',
      lines:['Es ist spät. Der letzte Bus kommt.', 'Fährt der Bus zum Bahnhof?', 'Ja, er fährt direkt zum Bahnhof.', 'Wir haben noch zehn Minuten bis zum Zug.'],
      right:1, en:true, check:['Do they still catch their train?', 'Yes, but it leaves in one minute.', 'Yes, they have ten minutes.', 'No, it’s gone.'],
      why:['Look at the number in the last line.', '', 'It’s late, but look at the last line.'] }
  ],
  listening: [
    { title:'Fund im Bus', tip:'Follow the scarf through two handovers.', art:1, clue:[[1,1],[3,3]],
      shot:'stop | lena:idle@280,480; bus(5)@680,520,200',
      lines:['Lena findet einen Schal im Bus.', 'Sie gibt dem Fahrer den Schal.', 'An der Tür wartet ein Junge. Der Schal gehört ihm.', 'Der Fahrer gibt dem Jungen den Schal.'],
      questions:[
        ['Wem gibt Lena den Schal?', 'Sie gibt dem Fahrer den Schal.', 'Sie gibt dem Jungen den Schal.', 'Sie gibt dem Vater den Schal.'],
        ['Wer hat den Schal am Ende?', 'Der Junge hat den Schal.', 'Der Fahrer hat den Schal.', 'Lena hat den Schal.']
      ] },
    { title:'Ein Ausflug', tip:'Listen for a travel companion and the ride home.', art:3, clue:[[0,0],[3,3]],
      shot:'haus | anton:joy@330,500; rucksack(gruen)@700,560,150',
      lines:['Anton fährt mit seinem Vater zum See.', 'Sie fahren mit der Bahn.', 'Am Abend kommt kein Zug mehr.', 'Die beiden fahren mit dem Bus nach Hause.'],
      questions:[
        ['Mit wem fährt Anton zum See?', 'Er fährt mit seinem Vater.', 'Er fährt mit seiner Mutter.', 'Er fährt mit seinem Bruder.'],
        ['Wie fahren die beiden nach Hause?', 'Sie fahren mit dem Bus.', 'Sie fahren mit der Bahn.', 'Sie fahren mit dem Taxi.']
      ] },
    { title:'Hilfe am Bahnhof', tip:'Listen for who helps the woman and what she is looking for.', art:4, clue:[[3,3],[2,2]],
      shot:'gleis | adler:ask@520,490',
      lines:['Eine Frau sucht den Weg zu den Taxis.', 'Zwei Kinder helfen der Frau.', 'Die Taxis stehen links vor dem Bahnhof.', 'Die Frau dankt den Kindern.'],
      questions:[
        ['Wem dankt die Frau?', 'Sie dankt den Kindern.', 'Sie dankt dem Fahrer.', 'Sie dankt dem Mann.'],
        ['Wo stehen die Taxis?', 'Sie stehen links vor dem Bahnhof.', 'Sie stehen rechts vor dem Bahnhof.', 'Sie stehen hinter dem Bahnhof.']
      ] }
  ]
};
