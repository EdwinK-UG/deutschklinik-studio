window.LivStories[8] = {
  readings: [
    { title:'Ein Blick in den Korb', focus:'Apfel · Äpfel · Brötchen', tip:'Watch the first vowel in *Apfel* and the ending of *Brötchen*.',
      shot:'haus | opa:hold@520,490; korb(leer)@520,480,170',
      lines:['Ein Apfel ist für Opa.', 'Drei Äpfel sind für den Chor.', 'Und die Brötchen?', 'Ein Brötchen für Opa und drei Brötchen für den Chor!'],
      right:1, check:['Which word stays the same for one and for many?', 'die Tasche', 'das Brötchen', 'der Apfel'],
      why:['*Die Tasche, die Taschen*: an *n* appears.', '', '*Der Apfel, die Äpfel*: two dots appear.'] },
    { title:'Der Chor ist da', focus:'Sängerin · Sängerinnen', tip:'Look for two consecutive n’s in the plural of *Sängerin*.',
      shot:'chor | huber:sing@520,500; note@740,230,90~bob',
      lines:['Eine Sängerin kommt zu Fuß.', 'Zwei Sängerinnen kommen mit dem Bus.', 'Die drei Freundinnen haben Hunger.', 'Opa öffnet die Taschen.'],
      right:2, check:['One is a *Lehrerin*. And three?', 'drei Lehrerinen', 'drei Lehrerins', 'drei Lehrerinnen'],
      why:['Nearly! You need a double *n*: *-innen*.', 'The ending is *-innen*, like *Sängerinnen*.', ''] },
    { title:'Ein Platz für Opa', focus:'Körbe · Stühle', tip:'Listen for an umlaut and a new ending in both plural forms.',
      shot:'wiese | opa:proud@240,490; stuhl(blau)@500,565,170; stuhl(blau)@630,565,170; stuhl(blau)@760,565,170; stuhl(blau)@890,565,170',
      lines:['Im Garten stehen vier Stühle.', 'Drei Stühle sind für die Sängerinnen.', 'Auf dem letzten Stuhl stehen zwei Körbe!', 'Opa stellt die Körbe auf den Tisch.'],
      right:1, en:true, check:['How many chairs does Opa have to clear first?', 'Four', 'One', 'Three'],
      why:['Four chairs are there, but only *auf dem letzten Stuhl* is something.', '', 'Three chairs are free already.'] },
    { title:'Ein Dorf aus Zucker', focus:'Haus · Häuser', tip:'Look for the two dots and the ending -er on the cake.',
      shot:'stube | opa:proud@300,490; torte@700,480,210',
      lines:['Auf dem Kuchen ist ein Dorf.', 'Da ist ein Haus aus Zucker.', 'Daneben stehen noch zwei Häuser.', 'Drei Häuser und vier Kinder aus Zucker!'],
      right:2, check:['One *Kind*, two *Kinder*. One *Haus* and two …?', 'Hause', 'Hauser', 'Häuser'],
      why:['The ending is *-er*, like *Kinder*.', 'Nearly! *A* gets two dots: *Häuser*.', ''] },
    { title:'Ein Parkplatz aus Kuchen', focus:'Auto · Autos', tip:'Listen for the extra s when there is more than one car.',
      shot:'stube | opa:chefdraw@300,490; torte@700,480,210',
      lines:['Das Dorf hat jetzt eine Straße.', 'Auf der Straße steht ein Auto.', 'Opa hat noch zwei Autos aus Zucker.', 'Jetzt stehen drei Autos vor den Häusern.'],
      right:0, en:true, check:['How many sugar cars does Opa add?', 'Two', 'One', 'Three'],
      why:['', 'One car is there already. How many come after that?', 'Three is all of them at the end. One was there before.'] },
    { title:'Ein Plan für morgen', focus:'Museum · Museen', tip:'Watch the end of *Museum* as Opa counts the places to visit.',
      shot:'zimmer | opa:read@520,490',
      lines:['Morgen fahren wir in die Stadt.', 'Dort gibt es zwei Museen.', 'Ein Museum ist für Kinder.', 'Opa möchte beide Museen sehen.'],
      right:2, en:true, check:['What do we learn about one of the museums?', 'It’s closed.', 'It’s very old.', 'It’s for children.'],
      why:['If it were closed, Opa couldn’t go in. Read line three again.', 'It may be old, but the text doesn’t say so. Read line three again.', ''] },
    { title:'Endlich Ferien!', focus:'Eltern · Ferien', tip:'Watch for words used as plurals even when you mean one family or one holiday period.',
      shot:'wiese | mia:joy@330,430,565; tisch@720,565,170',
      lines:['Heute beginnen die Ferien.', 'Mia macht ein Picknick im Garten.', 'Ihre Eltern bringen Brot und Milch.', 'Opa bringt den Kuchen.'],
      right:0, check:['Which word can’t stand for just one?', 'Ferien', 'Kuchen', 'Garten'],
      why:['', '*Der Kuchen* can be one cake.', '*Der Garten* can be one garden.'] }
  ],
  listening: [
    { title:'Auf dem Markt', tip:'Listen for the numbers with each item in the order.', art:1, clue:[[1,1],[2,2]],
      shot:'markt | opa:ask@520,490; korb(leer)@700,540,130',
      lines:['Opa ist auf dem Markt.', 'Er kauft vier Äpfel und zwei Bananen.', 'Dazu nimmt er drei Brötchen.', 'Alles kommt in einen Korb.'],
      questions:[
        ['Wie viele Äpfel kauft Opa?', 'Er kauft vier Äpfel.', 'Er kauft zwei Äpfel.', 'Er kauft drei Äpfel.'],
        ['Wie viele Brötchen nimmt er?', 'Er nimmt drei Brötchen.', 'Er nimmt vier Brötchen.', 'Er nimmt zwei Brötchen.']
      ] },
    { title:'Nach der Probe', tip:'Listen for the number of singers and the things on the table.', art:3, clue:[[0,0],[2,2]],
      shot:'wiese | opa:idle@330,490; tisch@700,565,180',
      lines:['Drei Sängerinnen kommen in den Garten.', 'Opa bringt vier Stühle.', 'Auf dem Tisch stehen vier Teller.', 'Die Äpfel sind noch im Korb.'],
      questions:[
        ['Wie viele Sängerinnen kommen?', 'Drei Sängerinnen kommen.', 'Vier Sängerinnen kommen.', 'Zwei Sängerinnen kommen.'],
        ['Was steht auf dem Tisch?', 'Auf dem Tisch stehen vier Teller.', 'Auf dem Tisch stehen vier Gläser.', 'Auf dem Tisch stehen drei Körbe.']
      ] },
    { title:'Ein Ausflug', tip:'Follow the family into town and count the things they see.', art:6, clue:[[1,1],[3,3]],
      shot:'strasse | mia:joy@330,430,565; huber:walk@600,500',
      lines:['Mia und ihre Eltern besuchen zwei Museen.', 'Im ersten Museum sehen sie viele Autos.', 'Im zweiten Museum sehen sie ein Dorf.', 'Das Dorf hat zehn Häuser.'],
      questions:[
        ['Was sieht Mia im ersten Museum?', 'Sie sieht viele Autos.', 'Sie sieht viele Häuser.', 'Sie sieht viele Fahrräder.'],
        ['Wie viele Häuser hat das Dorf?', 'Das Dorf hat zehn Häuser.', 'Das Dorf hat zwei Häuser.', 'Das Dorf hat vier Häuser.']
      ] }
  ]
};
