window.LivStories[25] = {
  readings: [
    { title:'Liebe Grüße, Opa!', focus:'bei meiner Tante', tip:'Find the word that tells Opa whose home Lena is staying in.',
      shot:'wiese | lena:joy@330,480; tisch@700,565,180',
      lines:['Lieber Opa, ich bin bei meiner Tante.', 'Sie hat einen kleinen Garten.', 'Heute essen wir draußen.', 'Liebe Grüße von Lena!'],
      right:0, check:['Now Opa writes. He’s at his friend’s house. „Ich bin ___ meinem Freund.“', 'bei', 'zu', 'von'],
      why:['', '*Zu* means he’s on his way there.', '*Von* means he’s coming back.'] },
    { title:'Eine kleine Reise', focus:'zu · von', tip:'Follow Lena to her aunt’s and back. Who does she visit next?',
      shot:'haus | lena:walk@180,440,570..420',
      lines:['Am Samstag fährt Lena zu ihrer Tante.', 'Am Sonntag kommt sie von ihrer Tante zurück.', 'Dann geht sie zu Opa.', 'Sie hat eine Karte für ihn.'],
      right:2, en:true, check:['What does Lena bring Opa?', 'A cake', 'Her aunt', 'A card'],
      why:['There’s no cake here. Read the last line.', 'Her aunt stays at home. Read the last line.', ''] },
    { title:'Drei kurze Wörter', focus:'zum · beim · vom', tip:'Follow Opa on his way there, during his visit and on his way back.',
      shot:'strasse | opa:walk@200,440,570..460; uhr(9,0)@760,250,130',
      lines:['Um neun geht Opa zum Arzt.', 'Um zehn ist er noch beim Arzt.', 'Um elf kommt er vom Arzt.', 'Zu Hause wartet eine Karte auf ihn.'],
      right:1, en:true, check:['Where is Opa at ten o’clock?', 'On his way to the doctor', 'At the doctor’s', 'At home'],
      why:['That’s at nine: *zum Arzt*.', '', 'He’s home later, after eleven.'] },
    { title:'Ein Bild von Wien', focus:'nach Wien · aus Wien', tip:'The destination of Lena’s trip becomes the place her postcard comes from.',
      shot:'haus | opa:hold@520,490; postkarte@520,480,120',
      lines:['Lena fährt nach Wien.', 'Dort kauft sie eine Postkarte.', 'Eine Woche später bekommt Opa Post.', 'Die Karte kommt aus Wien!'],
      right:0, check:['A letter from Berlin and a trip to Berlin: which one is the trip?', 'nach Berlin', 'aus Berlin', 'von Berlin'],
      why:['', '*Aus* tells you where something comes from.', '*Von* is the way back.'] },
    { title:'Erst essen, dann schreiben', focus:'nach dem Essen · nach Berlin', tip:'Find the two meanings of *nach*. One marks a time and the other a destination.',
      shot:'tischgelb | postkarte@350,480,190; postkarte@690,480,190',
      lines:['Nach dem Essen schreibt Lena zwei Karten.', 'Eine Karte geht nach Berlin.', 'Die andere geht nach Wien.', 'Beide Karten haben eine rote Briefmarke.'],
      right:2, en:true, check:['*Nach dem Essen.* What does she do first?', 'She writes.', 'She goes to Berlin.', 'She eats.'],
      why:['*Nach dem Essen* means the food comes first.', 'Only the card goes there.', ''] },
    { title:'Zur Post', focus:'mit dem Bus · mit dem Rad', tip:'Look for the article that follows *mit* for each kind of transport.',
      shot:'strasse | lena:joy@330,480; adler:idle@700,490',
      lines:['Lena will zur Post.', 'Heute fährt sie mit dem Bus.', 'Ihre Tante kommt mit dem Rad.', 'Beide sind um vier da.'],
      right:1, check:['*Der Zug.* How do you travel? „Ich fahre mit ___ Zug.“', 'den', 'dem', 'der'],
      why:['*Den* is for many things after *mit*.', '', '*Der* changes after *mit*.'] },
    { title:'Noch keine Post', focus:'seit Montag', tip:'Listen for the day when the wait began. It continues today.',
      shot:'haus | opa:tired@520,490',
      lines:['Am Montag schreibt Opa an Lena.', 'Seit Montag wartet er auf eine Antwort.', 'Heute ist Freitag. Der Briefkasten ist leer.', 'Da klingelt das Telefon. Lena ruft an!'],
      right:0, en:true, check:['It’s Friday. How long has Opa been waiting?', 'Since Monday', 'Since yesterday', 'For one week'],
      why:['', 'He wrote on Monday, and he’s been waiting ever since.', 'Monday to Friday: that’s not a whole week yet.'] }
  ],
  listening: [
    { title:'Ein Wochenende in Wien', tip:'Follow the order of the visits and listen for the means of transport.', art:2, clue:[[1,1],[2,2]],
      shot:'gleis | lena:joy@330,480; zug@760,540,200',
      lines:['Am Freitag fährt Lena mit dem Zug nach Wien.', 'Dort wohnt sie bei ihrer Tante.', 'Am Sonntag kommt sie mit dem Bus zurück.', 'Vom Bahnhof geht sie direkt zu Opa.'],
      questions:[
        ['Bei wem wohnt Lena in Wien?', 'Sie wohnt bei ihrer Tante.', 'Sie wohnt bei Opa.', 'Sie wohnt bei ihrer Freundin.'],
        ['Wie kommt Lena am Sonntag zurück?', 'Sie kommt mit dem Bus zurück.', 'Sie kommt mit dem Zug zurück.', 'Sie kommt mit dem Auto zurück.']
      ] },
    { title:'Zwei Karten für Opa', tip:'Match each sender to a city. Notice which day the second card arrives.', art:4, clue:[[0,1],[2,3]],
      shot:'tisch | postkarte@350,480,190; postkarte@690,480,190',
      lines:['Am Montag bekommt Opa eine Karte aus Berlin.', 'Sie ist von Mia.', 'Am Mittwoch kommt die zweite Karte.', 'Sie ist von Lena und kommt aus Wien.'],
      questions:[
        ['Woher kommt die Karte von Mia?', 'Sie kommt aus Berlin.', 'Sie kommt aus Wien.', 'Sie kommt aus Hamburg.'],
        ['Wann kommt die Karte von Lena?', 'Sie kommt am Mittwoch.', 'Sie kommt am Montag.', 'Sie kommt am Freitag.']
      ] },
    { title:'Ein Anruf aus dem Garten', tip:'Listen for the day the visit began and the plan for after lunch.', art:7, clue:[[1,1],[3,3]],
      shot:'wiese | lena:phone@520,480',
      lines:['Hallo Opa, hier ist Lena!', 'Ich bin seit Dienstag bei meiner Tante.', 'Wir essen gerade im Garten.', 'Nach dem Essen fahren wir zur Post.'],
      questions:[
        ['Seit wann ist Lena bei ihrer Tante?', 'Sie ist seit Dienstag bei ihrer Tante.', 'Sie ist seit Montag bei ihrer Tante.', 'Sie ist seit Donnerstag bei ihrer Tante.'],
        ['Wohin fahren die beiden nach dem Essen?', 'Sie fahren zur Post.', 'Sie fahren zum Bahnhof.', 'Sie fahren zum Arzt.']
      ] }
  ]
};
