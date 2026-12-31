window.LivStories[5] = {
  readings: [
    { title:'Ein Anruf für Opa', focus:'wer · wen', tip:'Listen for the caller first and the person on the other end next.',
      shot:'stube | mia:idle@330,430; denkt(telefon)@650,260,170',
      lines:['Wer ruft an? Mia!', 'Wen ruft Mia an?', 'Sie ruft Opa an.', 'Hallo, Opa! Wo bist du?'],
      right:1, check:['*Mia ruft Opa an.* Which question gets the answer „Opa“?', 'Wo ist Mia?', 'Wen ruft Mia an?', 'Wer ruft an?'],
      why:['*Wo* asks about a place.', '', '*Wer* asks who is calling. That’s Mia.'] },
    { title:'Auf dem Weg nach Wien', focus:'wo · woher · wohin', tip:'Match each place to the start, the current stop or the destination.',
      shot:'gleis | opa:ask@280,490; zug@760,540,200',
      lines:['Woher kommt der Zug? Aus Salzburg.', 'Wo ist er jetzt? In Linz.', 'Und wohin fährt er? Nach Wien.', 'Opa wartet schon in Wien.'],
      right:0, en:true, check:['Opa asks: „Woher kommt der Zug?“ What does he want to know?', 'Where the journey began', 'Where the train is now', 'Where the train is going'],
      why:['', 'Now would be *wo*: *Wo ist er jetzt?*', 'Going there would be *wohin*.'] },
    { title:'Heute ist zu wenig', focus:'wann · um wie viel Uhr', tip:'Opa asks a second question to get a precise time.',
      shot:'wartesaal | opa:phone@520,490',
      lines:['Anton, wann kommt ihr?', 'Heute, Opa!', 'Aber um wie viel Uhr kommt ihr?', 'Um drei Uhr. Bis gleich!'],
      right:2, en:true, check:['Why does Opa ask a second time?', 'He didn’t hear Anton.', 'He wants another day.', 'He wants the exact time.'],
      why:['He heard him. *Heute* is just not enough for Opa.', 'The day is fine. He asks *um wie viel Uhr*.', ''] },
    { title:'Ein Besuch in Wien', focus:'wie lange + Verb', tip:'Treat *wie lange* as a pair and look for the verb immediately after it.',
      shot:'haus | anton:idle@330,500; koffer@700,560,190',
      lines:['Wie lange bleibst du in Wien, Anton?', 'Ich bleibe drei Tage.', 'Und wie lange bleiben deine Eltern?', 'Sie bleiben eine Woche.'],
      right:1, en:true, check:['Who stays longer?', 'They all stay the same time.', 'The parents', 'Anton'],
      why:['Compare *drei Tage* and *eine Woche*.', '', 'Anton stays three days. *Eine Woche* is seven!'] },
    { title:'Am Kiosk', focus:'wie viel · wie viele', tip:'Listen for the difference between counting rolls and asking a price.',
      shot:'brotladen | opa:idle@330,490; huber:ask@700,500',
      lines:['Wie viele Brötchen brauchen wir?', 'Drei Brötchen, bitte.', 'Wie viel kostet ein Brötchen?', 'Ein Euro. Das macht drei Euro.'],
      right:0, check:['You want four apples. What does the seller ask?', 'Wie viele Äpfel?', 'Wie viel Äpfel?', 'Wie lange Äpfel?'],
      why:['', 'You can count apples, so *viele*. *Wie viel* asks for a price or an amount.', '*Wie lange* asks about time.'] },
    { title:'Ein Geschenk für Mia', focus:'was hast du … gekauft?', tip:'*Was hast du … gekauft?* The word *gekauft* waits at the end.',
      shot:'flur | anton:hold@600,500; geschenk@600,480,170; mia:joy@280,430,565',
      lines:['Anton, was hast du gekauft?', 'Ich habe ein Geschenk für Mia gekauft.', 'Was ist es denn?', 'Ein Hund! Er ist ganz klein und er bellt.'],
      right:2, en:true, check:['What do we find out about the present?', 'It’s big and heavy.', 'You can eat it.', 'It’s small and it’s alive.'],
      why:['Look at the last line: *ganz klein*.', 'Oh no, please don’t! *Er bellt.*', ''] },
    { title:'So laut!', focus:'warum · wie heißt', tip:'One question asks for a reason and the other asks for a name.',
      shot:'haus | mia:ask@280,430; hund:idle@720,560,190',
      lines:['Warum bellt der Hund?', 'Er hat Hunger!', 'Und wie heißt er?', 'Er heißt Bello. Hallo, Bello!'],
      right:1, check:['Bello is hungry. Which question does that answer?', 'Wo ist er?', 'Warum bellt er?', 'Wie heißt er?'],
      why:['That one asks for a place.', '', 'That one asks for his name.'] }
  ],
  listening: [
    { title:'Am Gleis', tip:'Listen for the start and end of the journey.', art:2, clue:[[0,0],[2,2]],
      shot:'gleis | mia:idle@330,430; zug@800,540,190',
      lines:['Mia ist am Bahnhof in Linz.', 'Woher kommt der Zug? Aus Wien.', 'Wohin fährt er? Nach Salzburg.', 'Mia fährt mit.'],
      questions:[
        ['Wo ist Mia am Anfang?', 'Sie ist in Linz.', 'Sie ist in Wien.', 'Sie ist in Salzburg.'],
        ['Wohin fährt der Zug?', 'Er fährt nach Salzburg.', 'Er fährt nach Linz.', 'Er fährt nach Wien.']
      ] },
    { title:'Eine Nachricht aus dem Zug', tip:'Catch the arrival time and the length of the visit.', art:4, clue:[[1,1],[2,2]],
      shot:'stube | opa:phone@520,490',
      lines:['Hallo, Opa! Hier ist Anton.', 'Wir kommen heute um fünf Uhr.', 'Ich bleibe zwei Tage bei dir.', 'Meine Eltern bleiben drei Tage.'],
      questions:[
        ['Um wie viel Uhr kommt Anton?', 'Er kommt um fünf Uhr.', 'Er kommt um zwei Uhr.', 'Er kommt um drei Uhr.'],
        ['Wie lange bleibt Anton bei Opa?', 'Er bleibt zwei Tage.', 'Er bleibt drei Tage.', 'Er bleibt fünf Tage.']
      ] },
    { title:'Eine Tüte für die Reise', tip:'Keep track of what Opa buys and who gets a snack.', art:5, clue:[[0,0],[3,3]],
      shot:'strasse | opa:hold@520,490; tasche(braun)@520,500,130',
      lines:['Opa kauft am Kiosk vier Brötchen.', 'Drei sind für die Kinder.', 'Ein Brötchen ist für Opa.', 'Mia hat auch etwas für Bello. Es ist eine Wurst!'],
      questions:[
        ['Wie viele Brötchen kauft Opa?', 'Er kauft vier Brötchen.', 'Er kauft ein Brötchen.', 'Er kauft drei Brötchen.'],
        ['Was hat Mia für Bello?', 'Sie hat eine Wurst für Bello.', 'Sie hat ein Brötchen für Bello.', 'Sie hat einen Apfel für Bello.']
      ] }
  ]
};
