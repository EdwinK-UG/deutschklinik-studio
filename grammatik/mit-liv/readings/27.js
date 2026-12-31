window.LivStories[27] = {
  readings: [
    { title:'Das erste Foto', focus:'auf dem Stuhl · über dem Stuhl', tip:'One thing touches the seat and one hangs higher up.',
      shot:'atelier | adler:hold@300,490; kamera@300,450,90; stuhl(blau)@700,565,230',
      lines:['Frau Adler sucht ihre Katze.', 'Die Katze sitzt auf dem Stuhl.', 'Über dem Stuhl hängt eine Lampe.', 'Das Licht ist gut. Schnell ein Foto!'],
      right:0, check:['The cat jumps up to the lamp! Now it’s …', 'über dem Stuhl', 'unter dem Stuhl', 'auf dem Stuhl'],
      why:['', '*Unter* is below. The lamp hangs higher up.', '*Auf* touches the seat. The lamp hangs higher up.'] },
    { title:'Zwei Augen im Dunkeln', focus:'unter dem Bett', tip:'Look for the article before *Bett* in the answer to *Wo?*',
      shot:'bedroom | adler:ask@760,490',
      lines:['Die Katze ist weg.', 'Frau Adler sieht zwei grüne Augen.', 'Sie sind unter dem Bett.', 'Da liegt die Katze und spielt!'],
      right:0, en:true, check:['*Zwei grüne Augen.* What does Frau Adler see first?', 'Only the eyes', 'The whole cat', 'A green ball'],
      why:['', 'It’s dark under there. The cat comes last.', 'Two of them, and they look at her!'] },
    { title:'Ein weiches Bett', focus:'in der Kiste', tip:'Read the first and last lines together. Notice how *die Kiste* changes.',
      shot:'flur | kiste@560,565,190',
      lines:['Die Kiste ist alt.', 'In der Kiste liegt ein Pullover.', 'Er ist schön weich.', 'Jetzt schläft die Katze in der Kiste.'],
      right:2, en:true, check:['Why does the cat like that place?', 'The box is new.', 'It’s warm by the window.', 'The pullover is soft.'],
      why:['The box is old: *Die Kiste ist alt*.', 'There’s no window here. Look for *weich*.', ''] },
    { title:'Zwei Katzen?', focus:'an der Wand', tip:'Find the word that places a picture against the wall.',
      shot:'stube | adler:ask@330,490; fragezeichen@680,280,120~bob',
      lines:['An der Wand hängt ein Bild.', 'Auf dem Bild ist eine schwarze Katze.', 'Unter dem Bild sitzt noch eine schwarze Katze.', 'Nur eine Katze macht Miau!'],
      right:2, en:true, check:['How many real cats are there?', 'Two', 'Three', 'One'],
      why:['One of the two is only a picture on the wall.', 'There are two cats to see, and one of them is only a picture.', ''] },
    { title:'Ein Platz für dich', focus:'neben mir · neben dir', tip:'The speaker says *neben mir* and *neben dir*. Who is *dir* here?',
      shot:'zimmer | adler:talk@520,490; stuhl(blau)@740,565,200',
      lines:['Ich sitze am Fenster.', 'Neben mir ist noch ein Platz.', 'Komm, kleine Katze, setz dich zu mir!', 'Jetzt sitzt du neben mir. Ich sitze neben dir.'],
      right:1, en:true, check:['Where does the cat go?', 'Under the chair', 'Right next to the speaker', 'Onto the window'],
      why:['Read line four: *Jetzt sitzt du …*', '', 'The speaker sits there: *am Fenster*.'] },
    { title:'Ein kleines Ohr', focus:'zwischen den Büchern', tip:'Listen for the extra *n* in *Büchern* after *den*.',
      shot:'buecherei | adler:ask@330,490',
      lines:['Die Bücher stehen im Regal.', 'Zwischen den Büchern sehe ich ein Ohr.', 'Dann sehe ich zwei Augen.', 'Die Katze sitzt zwischen den Büchern!'],
      right:1, check:['One *Kind*, many *Kinder*. „Zwischen den ___“', 'Kind', 'Kindern', 'Kinder'],
      why:['*Zwischen* needs more than one.', '', 'One letter is missing at the end, like in *Büchern*.'] },
    { title:'Endlich ein Foto', focus:'auf dem Sofa', tip:'Look for the resting place and what lies next to the cat.',
      shot:'stube | adler:hold@280,490; kamera@280,450,90; sofa@720,565,220',
      lines:['Die Katze liegt auf dem Sofa.', 'Neben ihr liegt ein rotes Kissen.', 'Frau Adler macht ein Foto.', 'Auf dem Foto schläft die Katze schon.'],
      right:1, en:true, check:['Is the cat awake in the photo?', 'Yes, it’s jumping.', 'No, it’s asleep.', 'Yes, it’s playing.'],
      why:['It lies on the sofa. Read the last line.', '', 'It played before. Read the last line.'] }
  ],
  listening: [
    { title:'Das zweite Foto', tip:'Match each object to a different position around the chair.', art:1, clue:[[1,1],[3,3]],
      shot:'atelier | adler:hold@300,490; kamera@300,450,90; stuhl(blau)@700,565,230',
      lines:['Frau Adler hält die Kamera.', 'Auf dem Stuhl liegt ein Buch.', 'Über dem Stuhl hängt ein Bild.', 'Die Katze schläft unter dem Stuhl.'],
      questions:[
        ['Was liegt auf dem Stuhl?', 'Ein Buch liegt auf dem Stuhl.', 'Eine Kamera liegt auf dem Stuhl.', 'Ein Kissen liegt auf dem Stuhl.'],
        ['Wo schläft die Katze?', 'Sie schläft unter dem Stuhl.', 'Sie schläft auf dem Stuhl.', 'Sie schläft neben dem Stuhl.']
      ] },
    { title:'Im kleinen Zimmer', tip:'Listen carefully for what is inside and what is beside the box.', art:3, clue:[[1,1],[2,2]],
      shot:'zimmer | kiste@520,565,190',
      lines:['Im Zimmer steht eine Kiste.', 'In der Kiste liegt ein roter Ball.', 'Neben der Kiste sitzt die Katze.', 'Sie möchte mit dem Ball spielen.'],
      questions:[
        ['Was ist in der Kiste?', 'Ein roter Ball ist in der Kiste.', 'Ein blaues Buch ist in der Kiste.', 'Eine Katze ist in der Kiste.'],
        ['Wo sitzt die Katze?', 'Sie sitzt neben der Kiste.', 'Sie sitzt in der Kiste.', 'Sie sitzt auf der Kiste.']
      ] },
    { title:'Wo ist die Kamera?', tip:'Find the device and the animal in different parts of the room.', art:6, clue:[[0,1],[3,3]],
      shot:'buecherei | adler:ask@520,490',
      lines:['Frau Adler sucht ihre Kamera.', 'Sie steht im Regal zwischen den Büchern.', 'Die Katze liegt auf dem Sofa.', 'Neben ihr schläft der Hund.'],
      questions:[
        ['Wo steht die Kamera?', 'Sie steht zwischen den Büchern.', 'Sie steht auf dem Sofa.', 'Sie steht unter dem Regal.'],
        ['Wer schläft neben der Katze?', 'Der Hund schläft neben ihr.', 'Frau Adler schläft neben ihr.', 'Anton schläft neben ihr.']
      ] }
  ]
};
