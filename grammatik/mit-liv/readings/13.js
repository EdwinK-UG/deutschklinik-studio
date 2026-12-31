window.LivStories[13] = {
  readings: [
    { title:'Wer hat den Stift?', focus:'wer · der Maler', tip:'Ask *Wer zeichnet?* Find the person with the pencil.',
      shot:'atelier | opa:chef@300,490; anton:beret@700,500; staffelei@500,565,280',
      lines:['Der Bäcker sitzt ganz still.', 'Der Maler hat Papier und einen Stift.', 'Der Maler zeichnet den Bäcker.', 'Jetzt lacht der Bäcker. Das Bild ist fertig!'],
      right:0, check:['*Wer zeichnet?* Which words answer it?', 'der Bäcker, der Maler', 'den Bäcker, den Maler', 'dem Bäcker, dem Maler'],
      why:['', '*Den* is for the person in the picture. *Wer* asks who does it.', '*Dem* is for the person who gets something.'] },
    { title:'Ein Hut fehlt', focus:'wen · den Bäcker', tip:'Ask *Wen zeichnet Mia?* Look for the little *n* that points to the person in the picture.',
      shot:'atelier | mia:joy@330,430,565; staffelei@700,565,280',
      lines:['Mia zeichnet den Bäcker.', 'Sie zeichnet auch den Tisch und das Brot.', 'Was fehlt noch?', 'Ach ja, der Hut! Mia zeichnet den Hut.'],
      right:1, check:['Wen zeichnet Mia?', 'dem Bäcker', 'den Bäcker', 'der Bäcker'],
      why:['*Dem* is for someone who gets something.', '', '*Der* is the one who does something. The baker only sits there.'] },
    { title:'Zu klein!', focus:'ein Rahmen · einen Rahmen', tip:'Read the first two lines together. The same frame has two different jobs.',
      shot:'atelier | anton:shrug@330,500; staffelei(maler)@700,565,280',
      lines:['Hier ist ein Rahmen.', 'Ich brauche einen Rahmen für das Bild.', 'Aber der Rahmen ist zu klein.', 'Das Bild ist groß. Es passt nicht!'],
      right:0, check:['You need a table. „Ich brauche ___ Tisch.“', 'einen', 'ein', 'der'],
      why:['', '*Ein Tisch* is there. But you need *einen Tisch*.', 'After *ich brauche*, *der* turns into *den* and *ein* into *einen*.'] },
    { title:'Die Ausstellung', focus:'mein Bild · meinen Rahmen', tip:'Check which noun follows *mein*. *Rahmen* is masculine and *Bild* is neuter.',
      shot:'atelier | anton:search@520,500',
      lines:['Morgen ist die Ausstellung.', 'Ich suche mein Bild und meinen Rahmen.', 'Mein Bild ist hier. Und mein Rahmen?', 'Ah, da ist er! Jetzt habe ich alles.'],
      right:1, en:true, check:['What does the speaker find first?', 'Both together', 'The picture', 'The frame'],
      why:['*Mein Bild ist hier. Und mein Rahmen?*', '', 'The frame comes last: *Ah, da ist er!*'] },
    { title:'Jetzt bist du dran', focus:'den Maler · der Bäcker', tip:'The person at the start can be the one on paper. Check *der* and *den*.',
      shot:'atelier | staffelei(leer)@520,565,280; anton:idle@800,500',
      lines:['Der Bäcker nimmt den Stift.', 'Jetzt sitzt der Maler still.', 'Den Maler zeichnet der Bäcker.', 'Auf dem Bild hat der Maler eine große Nase!'],
      right:2, en:true, check:['*Den Maler zeichnet der Bäcker.* Who is sitting still?', 'The baker', 'Nobody', 'The painter'],
      why:['*Der Bäcker* has the pencil. *Den Maler* is on paper.', 'Look at line two.', ''] },
    { title:'Der rote Rahmen', focus:'den nehme ich', tip:'*Den* can stand alone when both people can see the frame.',
      shot:'laden | anton:shrug@520,500',
      lines:['Zwei Rahmen sind noch da.', 'Der erste ist schwarz. Der zweite ist rot.', 'Der rote Rahmen ist perfekt für mein Bild.', 'Den nehme ich!'],
      right:1, check:['*Den nehme ich!* You say it about a …', 'Buch', 'Hut', 'Tasche'],
      why:['*Das Buch*: you’d say *Das nehme ich!*', '', '*Die Tasche*: you’d say *Die nehme ich!*'] },
    { title:'Für meinen Bruder', focus:'was · das Bild', tip:'Ask *Was gebe ich?* to find the gift. The person receiving it has a different ending.',
      shot:'stube | anton:draw@300,500; staffelei(leer)@640,565,300',
      lines:['Mein Bruder hat heute Geburtstag.', 'Er liebt Bilder von Tieren.', 'Ich zeichne einen Hund.', 'Dann gebe ich meinem Bruder das Bild.'],
      right:2, en:true, check:['Who can you find in the picture?', 'The brother', 'The speaker', 'A dog'],
      why:['He gets the picture.', 'The speaker makes the picture.', ''] }
  ],
  listening: [
    { title:'Zwei Bilder', tip:'Two people take turns. Listen for who draws whom each time.', art:1, clue:[[1,1],[2,2]],
      shot:'atelier | anton:beret@300,500; opa:chef@700,490; bleistift@500,300,130',
      lines:['Der Maler und der Bäcker haben zwei Stifte.', 'Der Maler zeichnet den Bäcker.', 'Der Bäcker zeichnet den Hund.', 'Der Hund schläft die ganze Zeit!'],
      questions:[
        ['Wen zeichnet der Maler?', 'Er zeichnet den Bäcker.', 'Er zeichnet den Hund.', 'Er zeichnet den Bruder.'],
        ['Wer zeichnet den Hund?', 'Der Bäcker zeichnet den Hund.', 'Der Maler zeichnet den Hund.', 'Der Bruder zeichnet den Hund.']
      ] },
    { title:'Im Laden', tip:'Listen for the colour of the chosen frame and its price.', art:6, clue:[[3,3],[1,1]],
      shot:'laden | lena:ask@520,480',
      lines:['Lena sucht einen Rahmen für ein Foto.', 'Der Rahmen hier ist blau. Er kostet vier Euro.', 'Der da ist grün. Er kostet sechs Euro.', 'Lena nimmt den blauen Rahmen.'],
      questions:[
        ['Was nimmt Lena?', 'Sie nimmt den blauen Rahmen.', 'Sie nimmt den grünen Rahmen.', 'Sie nimmt beide Rahmen.'],
        ['Wie viel zahlt Lena?', 'Sie zahlt vier Euro.', 'Sie zahlt sechs Euro.', 'Sie zahlt zehn Euro.']
      ] },
    { title:'Nach der Ausstellung', tip:'One person gets a picture. Someone else gets a pencil.', art:7, clue:[[0,0],[2,2]],
      shot:'atelier | staffelei(leer)@520,565,300',
      lines:['Den Vater zeichnet der Sohn.', 'Das Bild ist jetzt fertig.', 'Der Sohn gibt der Mutter das Bild.', 'Dem Vater gibt er den Stift.'],
      questions:[
        ['Wen zeichnet der Sohn?', 'Er zeichnet den Vater.', 'Er zeichnet die Mutter.', 'Er zeichnet den Maler.'],
        ['Was bekommt die Mutter?', 'Sie bekommt das Bild.', 'Sie bekommt den Stift.', 'Sie bekommt den Rahmen.']
      ] }
  ]
};
