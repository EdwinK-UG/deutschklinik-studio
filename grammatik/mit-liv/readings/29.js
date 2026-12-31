window.LivStories[29] = {
  readings: [
    { title:'Pizza zum Frühstück?', focus:'ich esse · ich habe gegessen', tip:'Follow Max from yesterday to today. Find the two pieces of his past-tense verb.',
      shot:'kitchen | max:joy@600,430,565; theke@520,590,95; pizza@460,520,150',
      lines:['Gestern habe ich Pizza gegessen.', 'Ein Stück ist noch da.', 'Heute esse ich das letzte Stück.', 'Zum Frühstück? Ja, zum Frühstück!'],
      right:0, check:['Which one happened yesterday?', 'Ich habe Brot gegessen.', 'Ich esse Brot.', 'Ich möchte Brot essen.'],
      why:['', '*Ich esse* is now.', 'That’s a wish. It hasn’t happened yet.'] },
    { title:'In der Küche', focus:'ich habe · sie hat', tip:'Frau Huber and Max each take *hat*. What changes when the speaker says *ich*?',
      shot:'kitchen | huber:joy@640,500; theke@520,590,95; pizza@400,520,170',
      lines:['Frau Huber hat den Teig gemacht.', 'Max hat die Soße gemacht.', 'Und ich? Ich habe den Salat gemacht.', 'Jetzt ist alles fertig!'],
      right:0, en:true, check:['Did one person do all the work?', 'No, everybody made one part.', 'Yes, Frau Huber did.', 'Yes, Max did.'],
      why:['', 'She made the dough. And the sauce?', 'He made the sauce. And the dough?'] },
    { title:'Ein ganzes Blech', focus:'Gestern haben wir … gemacht.', tip:'*Gestern* takes the first position. Look for the verb before *wir*.',
      shot:'kitchen | anton:joy@700,500; pizza@380,510,230; theke@520,590,95',
      lines:['Gestern haben wir zusammen Pizza gemacht.', 'Die Pizza war so groß!', 'Vier Kinder haben davon gegessen.', 'Heute ist nur noch ein Stück da.'],
      right:0, check:['*Heute haben wir ___ .* The word for making, please.', 'gemacht', 'machen', 'macht'],
      why:['', '*Machen* is the plain word. With *haben* it gets *ge-* and *-t*.', '*Macht* is for now. With *haben* it gets *ge-* and *-t*.'] },
    { title:'Wo ist das Salz?', focus:'Habt ihr … gelesen?', tip:'Frau Huber asks the children as a group. Listen for the very first word.',
      shot:'kitchen | huber:ask@700,470; theke@520,590,95; rezept@400,500,150',
      lines:['Habt ihr das Rezept gelesen?', 'Ja, Frau Huber! Wir haben es zweimal gelesen.', 'Und wo ist das Salz?', 'Oh! Das Salz ist noch im Schrank.'],
      right:0, en:true, check:['They read the recipe twice. What did they still forget?', 'The salt', 'The cheese', 'The oven'],
      why:['', 'Nobody talks about cheese here.', 'Nobody talks about the oven here.'] },
    { title:'Zwei Einkäufe', focus:'kaufen → gekauft', tip:'Listen for the same ending even when the person doing the shopping changes.',
      shot:'laden | max:hold@330,430; lena:hold@700,480',
      lines:['Heute gibt es wieder Pizza.', 'Max hat Mehl gekauft.', 'Lena hat Tomaten gekauft.', 'Und beide haben Käse gekauft. So viel Käse!'],
      right:0, check:['*Kaufen* turns into *gekauft*. And *machen*?', 'gemacht', 'gemachen', 'machte'],
      why:['', 'It ends in *-t*, like *gekauft*.', 'It starts with *ge-*, like *gekauft*.'] },
    { title:'Ein Anruf aus der Küche', focus:'telefonieren → telefoniert', tip:'Look for the ending in both phone calls. There is no *ge-* before *telefoniert*.',
      shot:'kitchen | max:ask@620,430; theke@520,590,95; telefon@430,500,110',
      lines:['Gestern habe ich mit Max telefoniert.', 'Er hatte eine Frage zum Rezept.', 'Dann hat er mit Frau Huber telefoniert.', 'Jetzt hat er die Antwort. Ein Löffel Salz!'],
      right:1, check:['*Telefonieren* has no *ge-*. Which other word has none?', 'machen', 'fotografieren', 'kaufen'],
      why:['*Gemacht* has one.', '', '*Gekauft* has one.'] },
    { title:'Der Weg nach Hause', focus:'ist gegangen · hat gegessen', tip:'The dog moves from one place to another. Which helper goes with that trip?',
      shot:'haus | max:walk@200,430,565..420; hund:run@420,560,170..640',
      lines:['Nach dem Essen ist der Hund nach Hause gegangen.', 'Max ist mit ihm gegangen.', 'Zu Hause hat der Hund sein Futter gegessen.', 'Jetzt schläft er.'],
      right:1, check:['*Ist gegangen* but *hat gegessen*. Which one wants *ist* too?', 'ein Buch gelesen', 'nach Berlin gefahren', 'Musik gemacht'],
      why:['You read in one place. Nobody travels, so it’s *hat*.', '', 'You make music in one place. Nobody travels, so it’s *hat*.'] }
  ],
  listening: [
    { title:'Die Einkaufstasche', tip:'Match the shoppers to their ingredients and listen for what they forgot.', art:5, clue:[[1,1],[2,3]],
      shot:'flur | max:idle@330,430; lena:idle@600,480; tasche(braun)@800,560,150',
      lines:['Max hat Mehl und Salz gekauft.', 'Lena hat Tomaten gekauft.', 'Zu Hause fragt Frau Huber nach dem Käse.', 'Oh nein! Niemand hat Käse gekauft.'],
      questions:[
        ['Was hat Lena gekauft?', 'Sie hat Tomaten gekauft.', 'Sie hat Mehl gekauft.', 'Sie hat Salz gekauft.'],
        ['Was fehlt noch?', 'Der Käse fehlt.', 'Das Mehl fehlt.', 'Das Salz fehlt.']
      ] },
    { title:'Ein gemeinsames Essen', tip:'Notice who read the recipe and who made each part of the meal.', art:4, clue:[[0,0],[2,2]],
      shot:'kitchen | lena:idle@640,480; theke@520,590,95',
      lines:['Gestern hat Lena ein Rezept in der Bücherei gelesen.', 'Am Abend hat sie mit Max Pizza gemacht.', 'Max hat den Teig gemacht.', 'Lena hat die Soße gemacht.'],
      questions:[
        ['Wo hat Lena das Rezept gelesen?', 'Sie hat es in der Bücherei gelesen.', 'Sie hat es zu Hause gelesen.', 'Sie hat es im Garten gelesen.'],
        ['Wer hat den Teig gemacht?', 'Max hat den Teig gemacht.', 'Lena hat den Teig gemacht.', 'Frau Huber hat den Teig gemacht.']
      ] },
    { title:'Nach der Pizza', tip:'Follow the walk and the phone call. Two different people get calls.', art:7, clue:[[0,0],[1,1]],
      shot:'wiese | max:joy@330,430,565; hund:happy@700,560,190',
      lines:['Nach dem Essen ist Max mit dem Hund in den Park gegangen.', 'Dort hat er mit Mia telefoniert.', 'Dann ist er nach Hause gegangen.', 'Zu Hause hat er noch mit Opa telefoniert.'],
      questions:[
        ['Wohin ist Max mit dem Hund gegangen?', 'Er ist mit dem Hund in den Park gegangen.', 'Er ist mit dem Hund zur Schule gegangen.', 'Er ist mit dem Hund zum Markt gegangen.'],
        ['Mit wem hat Max im Park telefoniert?', 'Er hat mit Mia telefoniert.', 'Er hat mit Opa telefoniert.', 'Er hat mit Lena telefoniert.']
      ] }
  ]
};
