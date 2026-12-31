// Short texts and listening stories, one reading for each guided scene. Chapters 3 to 30: readings/N.js
//   check + why: the question, three choices and one hint for each wrong choice (empty for the right one).
//   en: the choices are English. clue: for each spoken question the first and last line that hold the answer.
//   shot: the picture, see steps-scenes.js. It must never give an answer away.
window.LivStories = {
  1: {
    readings: [
      { title:'Opa und ich', focus:'ich · wir', tip:'Mia speaks for herself, then for both of them.',
        shot:'haus | mia:me@330,430; kamera@700,500,170',
        lines:['Hallo! Ich bin Mia.', 'Ich bin hier. Opa ist auch hier.', 'Opa und ich, wir machen ein Foto.', 'Wir lachen!'],
        right:2, en:true, check:['Who does *wir* mean here?', 'Just Mia', 'Mia and Liv', 'Mia and Opa'],
        why:['Just Mia would be *ich*.', 'Liv isn’t in this story. Look at line three.', ''] },
      { title:'Noch ein Foto', focus:'du · ihr', tip:'Listen for one friend, then two.',
        shot:'wiese | mia:ask@280,430; fragezeichen@640,260,110~bob',
        lines:['Lena, wo bist du?', 'Ah, da bist du!', 'Lena und Anton, wo seid ihr?', 'Da seid ihr ja! Wir machen noch ein Foto.'],
        right:0, en:true, check:['Who is Mia calling with *ihr*?', 'Lena and Anton', 'Only Lena', 'Opa'],
        why:['', 'One friend is *du*. *Ihr* is for more than one.', 'Opa isn’t in this story.'] },
      { title:'Guten Tag!', focus:'du · Sie', tip:'Notice how the greeting changes with the person.',
        shot:'markt | mia:wave@280,430; berger:idle@740,490',
        lines:['Hallo, Lena! Kommst du auch?', 'Ah, Herr Berger! Guten Tag!', 'Kommen Sie auch?', 'Schön! Wir machen ein Foto.'],
        right:1, en:true, check:['Who hears the polite *Sie*?', 'Mia', 'Herr Berger', 'Lena'],
        why:['Mia is the one who’s talking.', '', 'Lena is a friend. She hears *du*.'] },
      { title:'Alle sind da', focus:'er · sie · sie', tip:'*Kommt* tells you one person is coming. *Kommen* can tell you there are several.',
        shot:'strasse | opa:walk@60,440,570..360; lena:walk@300,440,570..700',
        lines:['Wo ist Opa? Da kommt er!', 'Und Lena? Da kommt sie!', 'Wo sind Mia und Anton?', 'Da kommen sie. Alle sind da!'],
        right:2, en:true, check:['Who arrives in the last line?', 'Opa', 'Lena', 'Mia and Anton'],
        why:['Opa came alone: *er kommt*.', 'Lena came alone: *sie kommt*.', ''] },
      { title:'Das Foto', focus:'der · die · das', tip:'Match each object with its pronoun.',
        shot:'stube | stuhl(blau)@240,560,260; kamera@540,520,180; foto@800,520,170',
        lines:['Der Stuhl ist hier. Er ist alt.', 'Die Kamera ist da. Sie ist klein.', 'Und das Foto?', 'Es ist schön. Wir lachen alle!'],
        right:2, check:['Which thing does *es* mean?', 'die Kamera', 'der Stuhl', 'das Foto'],
        why:['*Die Kamera* is *sie*.', '*Der Stuhl* is *er*.', ''] },
      { title:'Zwei Namen', focus:'heißt · heißen', tip:'Pay attention to the word used to ask an adult’s name.',
        shot:'bank | mia:ask@290,430; berger:me@730,490',
        lines:['Wie heißt du? Ich heiße Mia.', 'Und wie heißen Sie?', 'Ich heiße Paul Berger.', 'Guten Tag, Herr Berger! Ich bin Mia.'],
        right:0, check:['You meet a grown-up for the first time. What do you ask?', 'Wie heißen Sie?', 'Wie heißt du?', 'Wie heißt er?'],
        why:['', '*Du* is for friends and children.', 'That asks about another man, not the one in front of you.'] },
      { title:'Wer ist das?', focus:'es · sie', tip:'Follow the same person as the speaker switches from *das Mädchen* to Mia.',
        shot:'zimmer | opa:hold@300,490; foto@300,500,120; mia:laugh@730,430',
        lines:['Wer ist das Mädchen auf dem Foto?', 'Es ist noch klein. Es lacht.', 'Das ist Mia!', 'Sie ist hier. Sie lacht auch heute viel.'],
        right:1, check:['Who is *es* in the second line?', 'das Foto', 'das Mädchen', 'Opa'],
        why:['A photo can’t laugh!', '', '*Opa* would be *er*.'] }
    ],
    listening: [
      { title:'Eine Nachricht', tip:'Listen for the speaker and one other person.', art:1, clue:[[1,1],[2,3]],
        shot:'flur | lena:phone@520,480',
        lines:['Hallo, Lena! Ich bin Mia.', 'Opa ist hier. Er macht ein Foto.', 'Ich lache. Opa lacht auch.', 'Wir lachen zusammen!'],
        questions:[
          ['Wer macht ein Foto?', 'Opa macht ein Foto.', 'Mia macht ein Foto.', 'Lena macht ein Foto.'],
          ['Wer lacht zusammen?', 'Mia und Opa lachen zusammen.', 'Lena und Opa lachen zusammen.', 'Mia und Lena lachen zusammen.']
        ] },
      { title:'Auf dem Fest', tip:'Listen for two different ways of saying “you”.', art:3, clue:[[0,0],[2,3]],
        shot:'fest | mia:wave@680,430',
        lines:['Guten Tag, Frau Berger! Kommen Sie auch?', 'Und du, Anton? Kommst du?', 'Ah, da sind Lena und Mia.', 'Kommt ihr auch?'],
        questions:[
          ['Wer hört „Kommen Sie auch“?', 'Frau Berger hört das.', 'Mia hört das.', 'Anton hört das.'],
          ['Wer ist „ihr“?', 'Lena und Mia.', 'Lena und Anton.', 'Mia und Frau Berger.']
        ] },
      { title:'Stuhl, Kamera, Foto', tip:'Follow each object. The little words *er*, *sie* and *es* are clues.', art:5, clue:[[0,0],[2,3]],
        shot:'tischgelb | kamera@520,480,240',
        lines:['Wo ist der Stuhl? Er ist im Garten.', 'Und die Kamera? Sie ist hier.', 'Das Foto ist klein.', 'Es ist schön. Lena und Opa lachen.'],
        questions:[
          ['Wo ist der Stuhl?', 'Er ist im Garten.', 'Er ist im Auto.', 'Er ist in der Küche.'],
          ['Wie ist das Foto?', 'Es ist klein und schön.', 'Es ist groß und schön.', 'Es ist alt und groß.']
        ] }
    ]
  },
  2: {
    readings: [
      { title:'Tee und Suppe', focus:'ich koche · du kochst', tip:'The ending changes from -e to -st when I turn to you.',
        shot:'kitchen | lena:talk@620,480; theke@520,590,95; topf@520,500,130',
        lines:['Ich bin in der Küche.', 'Ich koche Suppe. Du kochst Tee.', 'Ich trinke Tee. Du trinkst auch Tee.', 'Die Suppe ist für uns!'],
        right:2, en:true, check:['Who makes the tea?', 'The person who’s talking', 'Both together', 'The friend'],
        why:['*Ich koche Suppe*: the speaker makes the soup.', 'They both drink it, but only one makes it: *du kochst*.', ''] },
      { title:'In der Küche', focus:'er kocht · wir kochen · ihr kocht', tip:'Who is in each group? Listen for -t and -en.',
        shot:'kitchen | anton:stir@700,500; lena:idle@300,480; theke@520,590,95; topf@600,500,130',
        lines:['Anton kocht heute. Er kocht Suppe.', 'Lena und ich, wir kochen auch.', 'Wir kochen Reis.', 'Und ihr? Ihr macht Musik!'],
        right:2, check:['What do Lena and her friend cook?', 'Suppe', 'Tee', 'Reis'],
        why:['The soup is Anton’s: *er kocht Suppe*.', 'Nobody makes tea here.', ''] },
      { title:'An der Tür', focus:'Du kommst. · Kommst du?', tip:'The verb goes first in a yes/no question. Its ending stays the same.',
        shot:'flur | huber:ask@300,480; tuer(offen)@740,570,380',
        lines:['Lena, du kommst heute.', 'Kommst du mit Anton?', 'Ihr macht Musik. Spielt ihr auch hier?', 'Ja, wir spielen in der Küche!'],
        right:1, check:['Which one needs a question mark?', 'Ihr tanzt hier', 'Tanzt ihr auch', 'Ihr tanzt auch'],
        why:['The verb is second here too. In a question it goes first.', '', 'The verb is second here. That tells us something.'] },
      { title:'Die Tür ist zu', focus:'wartest · arbeitet · öffnet', tip:'Listen for the extra e before the ending.',
        shot:'flur | lena:idle@300,480; tuer@740,570,380',
        lines:['Die Tür ist zu. Ich warte.', 'Du wartest auch. Wo ist Anton?', 'Er arbeitet in der Küche.', 'Jetzt öffnet er die Tür. Die Suppe ist da!'],
        right:1, en:true, check:['Why can they go in at the end?', 'Someone breaks the door.', 'Anton opens the door.', 'The door was open all the time.'],
        why:['Nobody breaks anything! Look for *öffnet*.', '', 'Look at the first line: *Die Tür ist zu.*'] },
      { title:'Der erste Tanz', focus:'heißt · tanzt', tip:'After *ß* or *z*, *du* takes just *-t*.',
        shot:'halle | mia:joy@330,430,565; lena:joy@700,470,565; note@520,220,90~bob',
        lines:['Ich heiße Lena. Wie heißt du?', 'Du heißt Mia und du tanzt gern.', 'Ich tanze auch gern.', 'Die Musik ist schön. Wir tanzen zusammen!'],
        right:0, check:['Now with another friend. „Du ___ Anton.“', 'heißt', 'heiße', 'heißst'],
        why:['', '*Heiße* goes with *ich*.', 'The *ß* already ends in an s sound, so no extra *s*.'] },
      { title:'Musik für alle', focus:'spiele · spielst · spielt · spielen', tip:'Change the person and keep the verb stem.',
        shot:'halle | lena:clap@300,480; klavier@720,560,300; note@520,220,90~bob',
        lines:['Ich spiele Gitarre. Du spielst Klavier.', 'Anton spielt auch Gitarre.', 'Wir spielen zusammen.', 'Lena und Mia tanzen. Dann tanzen wir alle!'],
        right:0, en:true, check:['How many people play the guitar?', 'Two', 'One', 'Three'],
        why:['', 'Read line two again: Anton plays *auch*, too.', 'One of them plays the piano.'] }
    ],
    listening: [
      { title:'Heute Abend', tip:'Listen for two people and what each one makes.', art:1, clue:[[1,1],[2,2]],
        shot:'kitchen | lena:idle@640,480; theke@520,590,95; topf@420,500,130',
        lines:['Heute Abend kochen wir zusammen.', 'Anton kocht Reis. Ich koche Suppe.', 'Lena macht Tee.', 'Wir trinken Tee und hören Musik.'],
        questions:[
          ['Was kocht Anton?', 'Er kocht Reis.', 'Er kocht Suppe.', 'Er kocht Tee.'],
          ['Was macht Lena?', 'Sie macht Tee.', 'Sie macht Musik.', 'Sie kocht Reis.']
        ] },
      { title:'Besuch', tip:'Listen for someone waiting and someone opening the door.', art:4, clue:[[1,1],[3,3]],
        shot:'flur | mia:idle@330,430; tuer@740,570,380',
        lines:['Mia und ich warten an der Tür.', 'Wir warten auf Anton.', 'Er arbeitet heute.', 'Lena öffnet die Tür. Jetzt kommt auch Anton.'],
        questions:[
          ['Auf wen warten wir?', 'Wir warten auf Anton.', 'Wir warten auf Lena.', 'Wir warten auf Mia.'],
          ['Wer öffnet die Tür?', 'Lena öffnet die Tür.', 'Mia öffnet die Tür.', 'Anton öffnet die Tür.']
        ] },
      { title:'Das Fest', tip:'Listen for the name of the musician and the people dancing.', art:5, clue:[[0,1],[3,3]],
        shot:'party | mia:wave@520,430; note@800,230,90~bob',
        lines:['Hallo, ich heiße Mia.', 'Heute spielen wir Musik. Ich spiele Klavier.', 'Lena spielt Gitarre.', 'Anton und Opa tanzen. Tanzt du auch?'],
        questions:[
          ['Was spielt Mia?', 'Sie spielt Klavier.', 'Sie spielt Gitarre.', 'Sie spielt heute nicht.'],
          ['Wer tanzt?', 'Anton und Opa tanzen.', 'Mia und Lena tanzen.', 'Lena und Opa tanzen.']
        ] }
    ]
  }
};
