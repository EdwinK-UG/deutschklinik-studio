window.LivStories[19] = {
  readings: [
    { title:'Ist hier noch frei?', focus:'kann ich … sitzen', tip:'Opa asks about a seat. Notice the first word of the yes or no question.',
      shot:'cafe | opa:ask@520,490',
      lines:['Opa ist früh im Café.', 'Vorne ist noch ein Platz frei.', 'Entschuldigung, kann ich hier sitzen?', 'Ja, bitte! Von hier sehen Sie das Klavier gut.'],
      right:2, check:['You want to pay. Which one is right?', 'Kann ich zahlen hier?', 'Ich kann hier zahlen?', 'Kann ich hier zahlen?'],
      why:['The second verb goes to the very end.', 'In a question *kann* goes first.', ''] },
    { title:'Vier Hände', focus:'ich kann · wir können', tip:'*Können* tells you about a skill. Who shares Lena’s skill?',
      shot:'cafe | klavier@700,470,230; lena:me@300,480',
      lines:['Ich heiße Lena und ich kann Klavier spielen.', 'Mein Bruder kann auch Klavier spielen.', 'Heute sitzen wir beide am Klavier.', 'Wir können ein Lied zusammen spielen!'],
      right:2, en:true, check:['What does Lena tell us about her brother?', 'He plays the guitar.', 'He’s learning the piano now.', 'He plays the piano too.'],
      why:['Look for *auch*.', 'He can do it already: *er kann … spielen*.', ''] },
    { title:'Der Weg zum Konzert', focus:'heute kann ich', tip:'*Heute* takes one place before *kann*. Listen for the earliest possible time.',
      shot:'haus | anton:phone@520,500',
      lines:['Opa, um sieben bin ich noch zu Hause.', 'Heute kann ich erst um acht spielen.', 'Um halb acht kommt der Bus.', 'Um acht sitze ich am Klavier!'],
      right:2, en:true, check:['Why can’t the speaker start earlier?', 'The café is closed.', 'There’s no piano.', 'The bus only comes at half past seven.'],
      why:['Nobody says that. What happens *um halb acht*?', 'There is one! What happens *um halb acht*?', ''] },
    { title:'Die erste Reihe', focus:'wir wollen … sitzen', tip:'The two listeners share a plan. Look for *wollen* and the action at the end.',
      shot:'cafe | opa:talk@330,490; max:joy@600,430',
      lines:['Opa und ich sind schon im Café.', 'Wir wollen ganz vorne sitzen.', 'Von hier sehen wir Lenas Hände.', 'Sie spielt so schnell!'],
      right:2, en:true, check:['Why do they want to sit at the front?', 'To talk to Lena', 'To be close to the door', 'To see Lena’s hands'],
      why:['She’s busy playing! Read line three.', 'Nobody talks about the door. Read line three.', ''] },
    { title:'Die Rechnung', focus:'ich möchte … zahlen', tip:'Opa uses *möchte* to make a polite request. What does he ask to do?',
      shot:'cafe | opa:talk@520,490',
      lines:['Die Tasse ist leer. Das Konzert ist vorbei.', 'Entschuldigung, ich möchte bitte zahlen.', 'Ein Tee und ein Stück Kuchen, richtig?', 'Ja, genau. Hier sind fünf Euro.'],
      right:2, en:true, check:['*Ich möchte bitte zahlen.* Where would you say this?', 'At a bus stop', 'In bed', 'In a café'],
      why:['There’s nothing to pay for there.', 'Sleep well! But you don’t pay there.', ''] },
    { title:'Eine kurze Pause', focus:'möchtest du · ich möchte', tip:'Listen for the st in the offer and the shorter form in the reply.',
      shot:'cafe | lena:no@330,480; opa:ask@700,490; theke@520,590,95',
      lines:['Lena, möchtest du einen Tee?', 'Nein danke, Opa. Mir ist so warm.', 'Ich möchte lieber ein Glas Wasser.', 'Gern! Hier ist dein Wasser.'],
      right:0, en:true, check:['Why doesn’t Lena want tea?', 'She’s too warm.', 'She doesn’t like tea.', 'She’s too tired.'],
      why:['', 'She doesn’t say anything about the taste. Look for *warm*.', 'She isn’t tired from playing. Look for *warm*.'] },
    { title:'Ein Bild für Oma', focus:'ich will … machen', tip:'Find the action that closes the sentence after will.',
      shot:'cafe | klavier@700,470,230; opa:stand@300,490',
      lines:['Oma ist heute nicht im Café.', 'Ich will ein Foto für sie machen.', 'Lena sitzt am Klavier. Opa steht daneben.', 'Beide lachen. Das Foto ist schön!'],
      right:0, check:['*Ich will ein Lied …*', 'singen', 'singe', 'singt'],
      why:['', '*Singe* goes with *ich* alone. After *ich will* you need the full form.', '*Singt* goes with *er* or *ihr*. After *ich will* you need the full form.'] }
  ],
  listening: [
    { title:'Im Café', tip:'Compare the seating plan with the seats that are actually free.', art:4, clue:[[0,0],[2,3]],
      shot:'cafe | opa:idle@330,490; max:idle@600,430',
      lines:['Opa und Max wollen vorne sitzen.', 'Aber vorne ist kein Platz mehr frei.', 'Sie können noch hinten am Fenster sitzen.', 'Dort sitzen sie jetzt und hören Lena zu.'],
      questions:[
        ['Wo wollen Opa und Max zuerst sitzen?', 'Sie wollen vorne sitzen.', 'Sie wollen hinten sitzen.', 'Sie wollen draußen sitzen.'],
        ['Wo sitzen Opa und Max jetzt?', 'Sie sitzen hinten am Fenster.', 'Sie sitzen vorne am Klavier.', 'Sie sitzen draußen vor dem Café.']
      ] },
    { title:'Das Programm', tip:'Match each performer to an instrument and listen for the start time.', art:2, clue:[[1,1],[3,3]],
      shot:'cafe | klavier@700,470,230; max:joy@330,430',
      lines:['Heute spielt Lena im Café.', 'Sie kann sehr gut Klavier spielen.', 'Max spielt Gitarre.', 'Um sieben wollen die beiden zusammen spielen.'],
      questions:[
        ['Was kann Lena sehr gut spielen?', 'Sie kann sehr gut Klavier spielen.', 'Sie kann sehr gut Gitarre spielen.', 'Sie kann sehr gut Flöte spielen.'],
        ['Wann wollen die beiden zusammen spielen?', 'Sie wollen um sieben spielen.', 'Sie wollen um sechs spielen.', 'Sie wollen um acht spielen.']
      ] },
    { title:'Nach der Musik', tip:'Listen for two polite orders. Keep each drink with the right person.', art:6, clue:[[1,1],[2,2]],
      shot:'cafe | opa:idle@330,490; lena:idle@600,480',
      lines:['Lena und Opa haben Durst.', 'Lena möchte einen Tee mit Milch.', 'Opa möchte einen Kaffee ohne Milch.', 'Dazu nehmen beide ein Stück Kuchen.'],
      questions:[
        ['Was möchte Lena trinken?', 'Sie möchte einen Tee mit Milch.', 'Sie möchte einen Tee ohne Milch.', 'Sie möchte einen Kaffee mit Milch.'],
        ['Wie möchte Opa seinen Kaffee?', 'Er möchte ihn ohne Milch.', 'Er möchte ihn mit Milch.', 'Er möchte lieber Tee.']
      ] }
  ]
};
