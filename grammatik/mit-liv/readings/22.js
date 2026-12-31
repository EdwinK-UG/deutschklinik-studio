window.LivStories[22] = {
  readings: [
    { title:'Im dunklen Kino', focus:'an · aus', tip:'The last word tells you whether the light is on. Follow the change as the film starts.',
      shot:'kino | lena:idle@330,480; anton:joy@600,500',
      lines:['Lena und Anton sitzen im Kino.', 'Das Licht ist noch an.', 'Jetzt ist das Licht aus.', 'Der Film beginnt!'],
      right:1, en:true, check:['*Das Licht ist aus.* What can you see now?', 'Nothing at all', 'Only the film', 'All the seats'],
      why:['The film has just started: *Der Film beginnt!*', '', 'It’s dark in there!'] },
    { title:'Bitte leise!', focus:'aufmachen · zumachen', tip:'Anton uses the door twice. Listen for *auf* and *zu*.',
      shot:'kino | anton:there@330,500; tuer@700,570,360',
      lines:['Die Tür ist zu.', 'Anton macht die Tür auf.', 'Draußen spielen Kinder. Es ist laut.', 'Anton macht die Tür schnell wieder zu.'],
      right:1, en:true, check:['Why does he close the door again?', 'Somebody is coming in.', 'It’s too loud outside.', 'It’s too cold.'],
      why:['Nobody comes in. Look for *laut*.', '', 'Nobody says that. Look for *laut*.'] },
    { title:'Wo sind die Karten?', focus:'da · weg', tip:'Follow the tickets from the table to their new home.',
      shot:'kinozu | lena:search@520,480',
      lines:['Zwei Karten liegen auf dem Tisch.', 'Eine Minute später sind die Karten weg.', 'Lena sucht und sucht.', 'Da sind die Karten! Sie sind unter dem Tisch.'],
      right:0, en:true, check:['*Die Karten sind weg.* What does it mean?', 'You can’t find them.', 'They’re on their way.', 'They’re very cheap.'],
      why:['', '*Weg* here isn’t a way. They’re gone!', 'It’s not about money. They’re gone!'] },
    { title:'Alles dabei?', focus:'Hast du … dabei?', tip:'A question about what you brought ends with *dabei*.',
      shot:'kinozu | anton:shrug@330,500; lena:ask@700,480',
      lines:['Anton, hast du die Karten dabei?', 'Ja, hier sind sie. Und du, Lena?', 'Ich habe das Geld dabei.', 'Gut, dann kaufen wir Popcorn!'],
      right:0, check:['You forgot your umbrella. What do you say?', 'Ich habe keinen Schirm dabei.', 'Ich habe keinen dabei Schirm.', 'Ich dabei habe keinen Schirm.'],
      why:['', '*Dabei* waits until the very end.', '*Ich habe* first. *Dabei* waits until the very end.'] },
    { title:'Ein warmer Abend', focus:'anhaben · dabei haben', tip:'Only one of these two people is wearing a coat.',
      shot:'strasse | lena:joy@330,480; anton:idle@700,500',
      lines:['Lena und Anton gehen ins Kino.', 'Lena hat ihren Mantel an.', 'Anton hat seinen Mantel nur dabei.', 'Er trägt ihn über dem Arm.'],
      right:2, check:['Who is probably warmer?', 'Anton', 'Both the same', 'Lena'],
      why:['He only carries his coat: *nur dabei*.', 'One of them has the coat *an*, the other one only *dabei*.', ''] },
    { title:'Vor dem Kino', focus:'Was ist los? · viel los', tip:'Use *los* to ask about the crowd and to describe it.',
      shot:'kinozu | lena:ask@520,480',
      lines:['Auf der Straße ist viel los.', 'Was ist denn heute los?', 'Der neue Film ist da!', 'Alle Kinder wollen ins Kino.'],
      right:2, en:true, check:['*Hier ist viel los!* How is it there?', 'Quiet and empty', 'Something is broken', 'Lots of people and noise'],
      why:['It’s the opposite.', '*Was ist los?* can be about a problem. *Viel los* is something else.', ''] },
    { title:'Noch ein Film?', focus:'dafür · dagegen', tip:'First find the plan. Then decide who supports it.',
      shot:'kino | lena:joy@330,480; anton:tired@700,500',
      lines:['Sehen wir noch einen Film?', 'Lena ist dafür. Sie liebt das Kino.', 'Anton ist dagegen. Er ist müde.', 'Morgen sehen sie den zweiten Film.'],
      right:2, en:true, check:['They can’t agree. What do they do in the end?', 'They watch it now.', 'They never watch it.', 'They watch the second film tomorrow.'],
      why:['Anton is too tired for that.', 'Lena gets her film. Read the last line.', ''] }
  ],
  listening: [
    { title:'Kurz vor dem Film', tip:'Notice the state of the door and what changes inside the cinema.', art:2, clue:[[2,2],[3,3]],
      shot:'kinozu | anton:idle@330,500; lena:idle@600,480',
      lines:['Die Tür zum Kino ist auf.', 'Anton und Lena gehen hinein.', 'Lena macht die Tür zu.', 'Jetzt geht auch das Licht aus.'],
      questions:[
        ['Wer macht die Tür zu?', 'Lena macht die Tür zu.', 'Anton macht die Tür zu.', 'Der Mann macht die Tür zu.'],
        ['Was passiert mit dem Licht?', 'Das Licht geht aus.', 'Das Licht geht an.', 'Das Licht bleibt an.']
      ] },
    { title:'Zwei Taschen', tip:'Listen for who brought each item and where it is.', art:4, clue:[[0,0],[3,3]],
      shot:'kinozu | lena:idle@330,480; anton:idle@600,500',
      lines:['Anton hat das Geld dabei.', 'Es ist in seiner Hosentasche.', 'Lena hat die Karten dabei.', 'Sie hat beide Karten in der Manteltasche.'],
      questions:[
        ['Wer hat das Geld dabei?', 'Anton hat das Geld dabei.', 'Lena hat das Geld dabei.', 'Opa hat das Geld dabei.'],
        ['Wo sind die Karten?', 'Sie sind in der Manteltasche.', 'Sie sind in der Hosentasche.', 'Sie sind im Rucksack.']
      ] },
    { title:'Nach dem Kino', tip:'Track the different opinions and where the friends go in the end.', art:7, clue:[[2,2],[3,3]],
      shot:'kinozu | anton:joy@330,500; lena:idle@600,480; mia:idle@820,430',
      lines:['Vor dem Kino ist noch viel los.', 'Anton will ein Eis essen. Lena ist dafür.', 'Mia ist dagegen. Sie hat keinen Hunger.', 'Anton und Lena gehen essen. Mia fährt nach Hause.'],
      questions:[
        ['Wer ist gegen das Eis?', 'Mia ist dagegen.', 'Anton ist dagegen.', 'Lena ist dagegen.'],
        ['Wohin fährt Mia?', 'Sie fährt nach Hause.', 'Sie fährt zur Schule.', 'Sie fährt zum Markt.']
      ] }
  ]
};
