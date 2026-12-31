window.LivStories[7] = {
  readings: [
    { title:'Zusammen auf die Bühne', focus:'mein Bruder und ich · wir', tip:'Treat the two people before the verb as one group.',
      shot:'buehne | anton:sing@330,500; note@520,230,90~bob',
      lines:['Mein Bruder und ich machen Musik.', 'Mein Bruder spielt Klavier.', 'Ich singe.', 'Wir üben heute zusammen.'],
      right:1, check:['Two people, one verb. „Mein Bruder und ich ___ Tee.“', 'trinkt', 'trinken', 'trinke'],
      why:['*Trinkt* goes with one other person. You and your brother are *wir*.', '', '*Trinke* is only for *ich*. Here are two people: *wir*.'] },
    { title:'Um fünf geht es los', focus:'um fünf + Verb', tip:'Count *um fünf* as one time phrase. Look for the person after the verb.',
      shot:'halle | mia:idle@330,430; uhr(3,0)@700,300,150',
      lines:['Um drei kommt Mia.', 'Um vier üben wir zusammen.', 'Um fünf beginnt das Konzert.', 'Um sechs essen wir Kuchen!'],
      right:1, en:true, check:['What do they do just before the concert?', 'They go home.', 'They practise together.', 'They eat cake.'],
      why:['Nobody goes home. Look at the line that starts with *um vier*.', '', 'Cake comes at six, after the concert.'] },
    { title:'Auf der anderen Seite', focus:'vor der Schule + Verb', tip:'Read each place as a single phrase and then find the verb.',
      shot:'strasse | lena:there@300,480; mia:think@700,430',
      lines:['Vor der Schule steht Lena.', 'Neben der Schule wartet Mia.', 'Aber wo ist das Klavier?', 'Vor der Bäckerei steht es!'],
      right:0, check:['Where is the school? Finish: „Neben der Bäckerei ___“', 'ist die Schule.', 'die Schule ist.', 'sie ist die Schule.'],
      why:['', 'The place counts as number one. The verb comes next.', 'Only one of them, please: *sie* or *die Schule*.'] },
    { title:'Das Lied von Opa', focus:'dieses Lied + Verb', tip:'The song comes first. Look after the verb to see who knows it.',
      shot:'buehne | mia:talk@330,430; klavier@700,470,220',
      lines:['Mia spielt ein Lied.', 'Dieses Lied kenne ich!', 'Das Lied singt Opa jeden Morgen.', 'Jetzt singe ich auch.'],
      right:0, en:true, check:['*Dieses Lied kenne ich!* What does it mean?', 'I know this song.', 'This song knows me.', 'Do you know this song?'],
      why:['', 'A song can’t know anybody! Look at the ending: *ich kenne*.', 'That would be a question: *Kennst du …?*'] },
    { title:'Ein Gast fragt', focus:'wo · wann · wer + Verb', tip:'Find the verb directly after each question word.',
      shot:'strasse | berger:ask@300,490; lena:idle@740,480',
      lines:['Wo ist das Konzert? Vor der Schule.', 'Wann beginnt es? Um fünf.', 'Wer spielt Klavier? Mein Bruder.', 'Und wer singt? Wir alle!'],
      right:2, check:['The guest hears: „Vor der Schule.“ What did he ask?', 'Wann ist das Konzert?', 'Wer ist im Konzert?', 'Wo ist das Konzert?'],
      why:['*Wann* asks for a time.', '*Wer* asks for a person.', ''] },
    { title:'Platz für das Klavier', focus:'können wir · öffnen Sie', tip:'The question and the polite request both begin with the verb.',
      shot:'halle | klavier@330,520,220; tuer@760,570,380',
      lines:['Können wir hier durch?', 'Ja, die Tür ist groß genug.', 'Öffnen Sie bitte die Tür!', 'Danke! Jetzt steht das Klavier im Saal.'],
      right:2, check:['A guest is cold. What do you say to him?', 'Sie kommen bitte herein!', 'Bitte Sie kommen herein!', 'Kommen Sie bitte herein!'],
      why:['In a request the verb goes first.', 'The verb first, then *Sie*: *Kommen Sie …*', ''] },
    { title:'Musik im Hof', focus:'aber heute + Verb', tip:'Start counting after *aber*. The time word fills the first position.',
      shot:'wiese | lena:joy@330,480; anton:sing@620,500; note@800,230,90~bob',
      lines:['Wir spielen oft im Saal.', 'Aber heute scheint die Sonne.', 'Heute spielen wir im Hof.', 'Sogar der Bäcker hört zu!'],
      right:2, check:['Which one is right?', 'Aber morgen Opa kommt.', 'Aber kommt morgen Opa.', 'Aber morgen kommt Opa.'],
      why:['*Aber* doesn’t count. *Morgen* is number one, then comes the verb.', '*Aber* doesn’t count. Start with *morgen*.', ''] }
  ],
  listening: [
    { title:'Die Probe', tip:'Keep track of three times and what happens at each one.', art:2, clue:[[2,2],[3,3]],
      shot:'buehne | lena:idle@330,480; klavier@700,470,220',
      lines:['Heute üben wir für das Konzert.', 'Um zwei kommt das Klavier.', 'Um drei kommt Mia.', 'Um vier beginnt die Probe.'],
      questions:[
        ['Wann kommt Mia?', 'Um drei kommt Mia.', 'Um zwei kommt Mia.', 'Um vier kommt Mia.'],
        ['Wann beginnt die Probe?', 'Um vier beginnt die Probe.', 'Um zwei beginnt die Probe.', 'Um drei beginnt die Probe.']
      ] },
    { title:'Vor dem Konzert', tip:'Picture the school and the bakery as you listen for the people.', art:3, clue:[[1,1],[3,3]],
      shot:'strasse | bus(5)@520,520,200',
      lines:['Vor der Schule steht der Bus.', 'Neben dem Bus wartet Anton.', 'Vor der Bäckerei steht das Klavier.', 'Am Klavier sitzt Lena.'],
      questions:[
        ['Wo wartet Anton?', 'Neben dem Bus wartet Anton.', 'Am Klavier wartet Anton.', 'In der Bäckerei wartet Anton.'],
        ['Wer sitzt am Klavier?', 'Am Klavier sitzt Lena.', 'Am Klavier sitzt Anton.', 'Am Klavier sitzt Mia.']
      ] },
    { title:'Zwei Lieder', tip:'Listen for who knows the first song and who joins in later.', art:4, clue:[[1,1],[3,3]],
      shot:'buehne | mia:cheer@520,430; note@740,230,90~bob',
      lines:['Mia singt heute zwei Lieder.', 'Das erste Lied kennt nur Opa.', 'Aber das zweite Lied kennen alle.', 'Jetzt singt die ganze Schule!'],
      questions:[
        ['Wer kennt das erste Lied im Publikum?', 'Nur Opa kennt es.', 'Alle kennen es.', 'Nur Lena kennt es.'],
        ['Was macht die ganze Schule am Ende?', 'Am Ende singt die ganze Schule.', 'Am Ende tanzt die ganze Schule.', 'Am Ende geht die ganze Schule nach Hause.']
      ] }
  ]
};
