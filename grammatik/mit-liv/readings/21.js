window.LivStories[21] = {
  readings: [
    { title:'Hallo, Opa!', focus:'rufen · anrufen', tip:'Listen for the extra word that turns a shout into a phone call.',
      shot:'wiese | lena:phone@520,480',
      lines:['Lena steht im Garten.', 'Sie ruft laut. Opa hört sie nicht.', 'Jetzt ruft sie Opa an.', 'Das Telefon klingelt im Garten!'],
      right:1, en:true, check:['Why does Lena use the phone?', 'She has lost her voice.', 'Opa doesn’t hear her.', 'Opa is in town.'],
      why:['She shouts very loudly.', '', 'His phone rings close by: *im Garten*!'] },
    { title:'Der frühe Vogel', focus:'steht … auf · stehe … auf', tip:'Follow the times at the start and find the same prefix at the end.',
      shot:'bedroom | opa:yawn@300,490; uhr(7,0)@740,280,140',
      lines:['Um sechs singt der Vogel.', 'Um sieben steht Opa auf.', 'Um acht stehe ich auf.', 'Der Vogel singt immer noch!'],
      right:2, en:true, check:['Who gets up last?', 'Opa', 'The bird', 'The speaker'],
      why:['Opa gets up at seven. Who comes after him?', 'The bird is up first, at six.', ''] },
    { title:'Morgen ist Sonntag', focus:'Stehst du … auf?', tip:'In the question, listen for the verb first and its partner last.',
      shot:'stube | lena:ask@300,480; opa:yawn@700,490',
      lines:['Opa, stehst du morgen früh auf?', 'Nein, Lena. Morgen ist Sonntag.', 'Stehst du um neun auf?', 'Ja, um neun. Dann frühstücken wir!'],
      right:0, check:['*Wir stehen heute auf.* Now ask your friends.', 'Steht ihr heute auf?', 'Aufsteht ihr heute?', 'Steht auf ihr heute?'],
      why:['', '*Auf* doesn’t stay in front. It goes to the end.', '*Auf* waits until the very end.'] },
    { title:'Die letzte Scheibe', focus:'einkaufen · kaufe ein', tip:'After *muss* the verb stays in one piece. Compare the last two lines.',
      shot:'kitchen | opa:hungry@640,490; theke@520,590,95; brot@520,500,90',
      lines:['Eine Scheibe Brot ist noch da.', 'Opa hat Hunger.', 'Ich muss heute einkaufen.', 'Ich kaufe Brot und Milch ein.'],
      right:1, check:['*Ich kaufe heute ein.* Now with *möchte*.', 'Ich möchte einkaufen heute.', 'Ich möchte heute einkaufen.', 'Ich möchte heute kaufen ein.'],
      why:['The second verb waits at the very end.', '', 'At the end the two parts come back together.'] },
    { title:'Am Markt', focus:'abholen · hole ab', tip:'The two speakers give the same verb different places in the sentence.',
      shot:'markt | lena:phone@520,480',
      lines:['Opa, kannst du mich abholen?', 'Ja, Lena. Wo bist du?', 'Ich bin am Markt.', 'Gut, ich hole dich am Markt ab.'],
      right:1, en:true, check:['What will happen next?', 'Lena comes to Opa.', 'Opa comes to the market.', 'Lena walks home.'],
      why:['It’s the other way round.', '', 'She doesn’t have to. Opa says: *Ich hole dich ab*.'] },
    { title:'Der Wecker', focus:'weil ich … abhole', tip:'*Weil* means because. Look at the end of that sentence: *abhole* stays in one piece.',
      shot:'zimmer | anton:tired@330,500; wecker@700,520,170',
      lines:['Mein Wecker klingelt um sechs.', 'Heute stehe ich früh auf.', 'Warum? Weil ich Opa abhole.', 'Wir fahren zusammen zum Markt.'],
      right:2, en:true, check:['What do we find out about the day?', 'It’s Opa’s birthday.', 'The alarm clock is broken.', 'They’re going to the market.'],
      why:['Nobody says that. Read the last line.', 'It rings at six. Read the last line.', ''] },
    { title:'Wer bezahlt?', focus:'bezahlen · einkaufen', tip:'Compare *be-* in *bezahlen* with *ein* in *einkaufen*.',
      shot:'markt | lena:hold@330,480; opa:hold@700,490',
      lines:['Lena und Opa kaufen zusammen ein.', 'Lena nimmt die Milch. Opa nimmt das Brot.', 'Wer bezahlt heute?', 'Opa bezahlt alles. Danke, Opa!'],
      right:0, check:['Which verb never splits?', 'bezahlen', 'einkaufen', 'anrufen'],
      why:['', '*Sie kaufen ein*: it splits.', '*Sie ruft an*: it splits.'] }
  ],
  listening: [
    { title:'Der erste Anruf', tip:'Lena asks and Opa answers. Listen for the time in his last sentence.', art:1, clue:[[0,0],[3,3]],
      shot:'haus | lena:phone@520,480',
      lines:['Lena ruft Opa an.', 'Guten Morgen, Opa! Stehst du schon auf?', 'Ja, Lena. Es ist schon halb acht!', 'Um acht hole ich dich ab.'],
      questions:[
        ['Wer ruft Opa an?', 'Lena ruft Opa an.', 'Mia ruft Opa an.', 'Max ruft Opa an.'],
        ['Wann holt Opa Lena ab?', 'Er holt sie um acht ab.', 'Er holt sie um halb acht ab.', 'Er holt sie um neun ab.']
      ] },
    { title:'Im Dorf', tip:'Keep track of two separate jobs and who does each one.', art:4, clue:[[1,1],[2,2]],
      shot:'markt | opa:idle@520,490',
      lines:['Heute kauft Opa im Dorf ein.', 'Er braucht Käse und Brot.', 'Lena holt Mia ab.', 'Zusammen gehen die Mädchen zu Opa.'],
      questions:[
        ['Was kauft Opa ein?', 'Er kauft Käse und Brot ein.', 'Er kauft Milch und Brot ein.', 'Er kauft Käse und Milch ein.'],
        ['Wen holt Lena ab?', 'Sie holt Mia ab.', 'Sie holt Opa ab.', 'Sie holt Max ab.']
      ] },
    { title:'Ein langer Tag', tip:'Catch the reason for the early start and listen for a second time.', art:6, clue:[[1,1],[3,3]],
      shot:'zimmer | lena:joy@330,480; wecker@700,520,170',
      lines:['Heute steht Lena um fünf auf.', 'Sie muss früh aufstehen, weil sie im Radio spricht.', 'Um sechs sagt sie im Radio guten Morgen.', 'Am Abend ruft sie Opa an.'],
      questions:[
        ['Warum steht Lena früh auf?', 'Sie spricht im Radio.', 'Sie holt Opa ab.', 'Sie kauft Brot ein.'],
        ['Wann ruft Lena Opa an?', 'Sie ruft ihn am Abend an.', 'Sie ruft ihn um fünf an.', 'Sie ruft ihn um sechs an.']
      ] }
  ]
};
