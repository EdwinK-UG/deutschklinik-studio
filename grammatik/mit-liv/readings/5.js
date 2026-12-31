window.LivStories[5] = {
  readings: [
    { title:'Ein Anruf für Opa', focus:'wer · wen', tip:'Listen for the caller first and the person on the other end next.',
      lines:['Wer ruft an? Mia!', 'Wen ruft Mia an?', 'Sie ruft Opa an.', 'Hallo, Opa! Wo bist du?'],
      right:1, check:['Which word asks who receives the call?', 'wer', 'wen', 'wo'] },
    { title:'Auf dem Weg nach Wien', focus:'wo · woher · wohin', tip:'Match each place to the start, the current stop or the destination.',
      lines:['Woher kommt der Zug? Aus Salzburg.', 'Wo ist er jetzt? In Linz.', 'Und wohin fährt er? Nach Wien.', 'Opa wartet schon in Wien.'],
      right:2, check:['Which place answers Woher kommt der Zug?', 'Wien', 'Linz', 'Salzburg'] },
    { title:'Heute ist zu wenig', focus:'wann · um wie viel Uhr', tip:'Opa asks a second question to get a precise time.',
      lines:['Anton, wann kommt ihr?', 'Heute, Opa!', 'Aber um wie viel Uhr kommt ihr?', 'Um drei Uhr. Bis gleich!'],
      right:0, check:['Which answer gives the exact time?', 'Um drei Uhr.', 'Heute.', 'Bis gleich!'] },
    { title:'Ein Besuch in Wien', focus:'wie lange + Verb', tip:'Treat wie lange as a pair and look for the verb immediately after it.',
      lines:['Wie lange bleibst du in Wien, Anton?', 'Ich bleibe drei Tage.', 'Und wie lange bleiben deine Eltern?', 'Sie bleiben eine Woche.'],
      right:2, check:['How long will Anton stay?', 'eine Woche', 'drei Wochen', 'drei Tage'] },
    { title:'Am Kiosk', focus:'wie viel · wie viele', tip:'Listen for the difference between counting rolls and asking a price.',
      lines:['Wie viele Brötchen brauchen wir?', 'Drei Brötchen, bitte.', 'Wie viel kostet ein Brötchen?', 'Ein Euro. Das macht drei Euro.'],
      right:1, check:['How does Opa ask for the number of rolls?', 'Wie viel?', 'Wie viele?', 'Wie lange?'] },
    { title:'Im Koffer', focus:'was hast du … gekauft?', tip:'Listen for the thing that answers was. Gekauft comes at the end of the question.',
      lines:['Anton, was hast du gekauft?', 'Ich habe ein Geschenk für Mia gekauft.', 'Was ist es denn?', 'Ein Hund! Er ist ganz klein und er bellt.'],
      right:0, check:['What has Anton bought?', 'einen Hund', 'eine Zeitung', 'ein Brötchen'] },
    { title:'So laut!', focus:'warum · wie heißt', tip:'One question asks for a reason and the other asks for a name.',
      lines:['Warum bellt der Hund?', 'Er hat Hunger!', 'Und wie heißt er?', 'Er heißt Bello. Hallo, Bello!'],
      right:2, check:['Which question asks why the dog is barking?', 'Wie heißt er?', 'Wo ist er?', 'Warum bellt der Hund?'] }
  ],
  listening: [
    { title:'Am Gleis', tip:'Listen for the start and end of the journey.', art:2,
      lines:['Mia ist am Bahnhof in Linz.', 'Woher kommt der Zug? Aus Wien.', 'Wohin fährt er? Nach Salzburg.', 'Mia fährt mit.'],
      questions:[
        ['Wo ist Mia am Anfang?', 'Sie ist in Linz.', 'Sie ist in Wien.', 'Sie ist in Salzburg.'],
        ['Wohin fährt der Zug?', 'Er fährt nach Salzburg.', 'Er fährt nach Linz.', 'Er fährt nach Wien.']
      ] },
    { title:'Eine Nachricht aus dem Zug', tip:'Catch the arrival time and the length of the visit.', art:4,
      lines:['Hallo, Opa! Hier ist Anton.', 'Wir kommen heute um fünf Uhr.', 'Ich bleibe zwei Tage bei dir.', 'Meine Eltern bleiben drei Tage.'],
      questions:[
        ['Um wie viel Uhr kommt Anton?', 'Er kommt um fünf Uhr.', 'Er kommt um zwei Uhr.', 'Er kommt um drei Uhr.'],
        ['Wie lange bleibt Anton bei Opa?', 'Er bleibt zwei Tage.', 'Er bleibt drei Tage.', 'Er bleibt fünf Tage.']
      ] },
    { title:'Eine Tüte für die Reise', tip:'Keep track of what Opa buys and who gets a snack.', art:5,
      lines:['Opa kauft am Kiosk vier Brötchen.', 'Drei sind für die Kinder.', 'Ein Brötchen ist für Opa.', 'Mia hat auch etwas für Bello. Es ist eine Wurst!'],
      questions:[
        ['Wie viele Brötchen kauft Opa?', 'Er kauft vier Brötchen.', 'Er kauft ein Brötchen.', 'Er kauft drei Brötchen.'],
        ['Was hat Mia für Bello?', 'Sie hat eine Wurst für Bello.', 'Sie hat ein Brötchen für Bello.', 'Sie hat einen Apfel für Bello.']
      ] }
  ]
};
