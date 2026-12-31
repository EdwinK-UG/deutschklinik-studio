window.LivStories[4] = {
  readings: [
    { title:'Ein Rad für den Kuchen', focus:'fahre · fährst · fährt', tip:'Lena hears *du fährst* and answers *ich fahre*. What happens to the vowel?',
      shot:'haus | anton:ask@300,500; fahrrad@740,565,220',
      lines:['Lena, wie fährst du zur Hochzeit?', 'Ich fahre mit dem Rad!', 'Und der Kuchen?', 'Der Kuchen fährt mit!'],
      right:2, check:['You ask a friend about his trip. Finish: „Wie ___ du nach Hause?“', 'fahrst', 'fahre', 'fährst'],
      why:['Listen again: with *du*, *a* turns into *ä*.', '*Fahre* goes with *ich*.', ''] },
    { title:'Viele Hände', focus:'helfe · hilfst · hilft', tip:'*Ich helfe*, but *du hilfst* and *Mia hilft*. The *e* turns into *i*.',
      shot:'kitchen | huber:hold@640,480; torte@640,480,130; theke@520,590,95',
      lines:['Ich helfe Lena. Du hilfst auch.', 'Wer hilft Anton mit dem Kuchen?', 'Mia hilft Anton.', 'Jetzt helfen alle!'],
      right:2, check:['Finish the sentence. „Lena ___ Opa.“', 'helft', 'helfe', 'hilft'],
      why:['Nearly! With *er* and *sie*, *e* turns into *i*.', '*Helfe* goes with *ich*.', ''] },
    { title:'Die richtige Nummer', focus:'lese · liest', tip:'Look for ie in the line about Anton.',
      shot:'strasse | anton:read@680,500; lena:read@340,480',
      lines:['Ich lese die Adresse. Gartenstraße vier?', 'Anton liest die Adresse auch.', 'Nein, Lena! Gartenstraße vierzehn!', 'Jetzt sehe ich es auch.'],
      right:2, en:true, check:['Who has the right house number?', 'Lena', 'Both of them', 'Anton'],
      why:['Lena reads *vier*. Anton says: *Nein, Lena!*', 'They read two different numbers.', ''] },
    { title:'Schnell zum Zug', focus:'laufe · läuft · laufen', tip:'Follow the vowel as one runner becomes two.',
      shot:'gleis | zug@820,540,190; anton:run@200,440,570..420',
      lines:['Ich laufe zum Bahnhof.', 'Anton läuft schon zum Zug.', 'Wir laufen zusammen.', 'Und Lena? Sie fährt ganz langsam mit dem Kuchen.'],
      right:2, en:true, check:['Who goes slowly?', 'Anton', 'The speaker', 'Lena'],
      why:['Anton is already running: *er läuft schon*.', 'The speaker runs with Anton: *wir laufen*.', ''] },
    { title:'Eine Einladung', focus:'lädt … ein · fährt … ab', tip:'Listen for the small part of each verb at the end.',
      shot:'post | postkarte@520,480,220',
      lines:['Lena lädt Opa zur Hochzeit ein.', 'Opa fährt mit dem Zug.', 'Wann fährt der Zug ab?', 'Er fährt um zwei Uhr ab.'],
      right:2, en:true, check:['*Lena lädt Opa ein.* What does she do?', 'She drives him there.', 'She helps him with a bag.', 'She asks him to come.'],
      why:['He takes the train: *Opa fährt mit dem Zug*.', 'No bags here. *Einladen* means to invite.', ''] },
    { title:'So schwer!', focus:'hält · wird', tip:'Notice the single *t* in *hält* and the change from *werden* to *wird*.',
      shot:'haus | anton:hold@600,500; torte@600,480,150',
      lines:['Lena hält das Rad.', 'Anton hält den Kuchen.', 'Der Kuchen ist schwer. Anton wird ganz rot.', 'Jetzt hilft Opa!'],
      right:0, en:true, check:['Why does Anton turn red?', 'The cake is heavy.', 'He’s angry.', 'The sun is hot.'],
      why:['', 'Nobody is angry. Look for *schwer*.', 'The sun isn’t in this text. Look for *schwer*.'] },
    { title:'Ganz leise', focus:'essen · isst · schläft', tip:'Compare what the guests do with what the baby does.',
      shot:'party | lena:idle@330,480; tisch@760,570,150; kuchen@760,480,130',
      lines:['Wir essen Kuchen.', 'Anton isst die letzte Kirsche.', 'Lena, warum bist du so leise?', 'Das Baby schläft!'],
      right:0, en:true, check:['Why is Lena so quiet?', 'Someone is asleep.', 'She doesn’t like the cake.', 'She’s eating the cherry.'],
      why:['', 'She doesn’t say that. Read her answer in the last line.', 'That’s Anton: *Anton isst die letzte Kirsche*.'] }
  ],
  listening: [
    { title:'Drei Wege zum Fest', tip:'Match each guest to a way of getting to the party.', art:1, clue:[[1,1],[3,3]],
      shot:'haus | lena:wave@330,480; mia:idle@600,430; opa:idle@820,490',
      lines:['Heute ist die Hochzeit.', 'Lena fährt mit dem Rad.', 'Anton und Mia laufen zum Fest.', 'Opa fährt mit dem Bus.'],
      questions:[
        ['Wer fährt mit dem Rad?', 'Lena fährt mit dem Rad.', 'Mia fährt mit dem Rad.', 'Opa fährt mit dem Rad.'],
        ['Wie kommt Opa zum Fest?', 'Er fährt mit dem Bus.', 'Er fährt mit dem Zug.', 'Er läuft zum Fest.']
      ] },
    { title:'Der nächste Zug', tip:'Listen for the reader and the departure time.', art:5, clue:[[1,1],[2,2]],
      shot:'gleis | anton:idle@520,500; haltestelle@840,560,250',
      lines:['Anton wartet am Bahnhof.', 'Mia liest den Plan.', 'Der Zug nach Graz fährt um drei ab.', 'Anton hat noch Zeit. Er isst ein Brötchen.'],
      questions:[
        ['Wer liest den Plan?', 'Mia liest den Plan.', 'Anton liest den Plan.', 'Lena liest den Plan.'],
        ['Wann fährt der Zug nach Graz ab?', 'Er fährt um drei ab.', 'Er fährt um zwei ab.', 'Er fährt um vier ab.']
      ] },
    { title:'Eine Pause im Garten', tip:'Listen for the food and a very quiet guest.', art:7, clue:[[1,1],[3,3]],
      shot:'wiese | tisch@520,560,170',
      lines:['Lena und Opa sind im Garten.', 'Lena isst ein Stück Kuchen.', 'Opa trinkt Kaffee und liest die Zeitung.', 'Unter dem Tisch schläft der Hund.'],
      questions:[
        ['Was isst Lena?', 'Sie isst ein Stück Kuchen.', 'Sie isst eine Kirsche.', 'Sie isst ein Brötchen.'],
        ['Wer schläft unter dem Tisch?', 'Der Hund schläft dort.', 'Das Baby schläft dort.', 'Die Katze schläft dort.']
      ] }
  ]
};
