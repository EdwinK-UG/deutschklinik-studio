window.LivStories[12] = {
  readings: [
    { title:'Ein Schild für Bello', focus:'das Futter · das Hundefutter', tip:'The last part tells you what is for sale. The first part tells you who eats it.',
      shot:'strasse | anton:joy@520,500',
      lines:['Anton schreibt ein Schild.', 'Auf dem Schild steht „Hundefutter“.', 'Hier ist das Futter für Hunde.', 'Bello ist schon da. Er hat Hunger!'],
      right:0, en:true, check:['What is *Katzenfutter*?', 'Food for cats', 'A cat that eats a lot', 'Food made from cats'],
      why:['', 'The last part tells you what it is: *Futter*.', 'Oh no! The first part tells you who it’s for.'] },
    { title:'Essen für zwei', focus:'das Mittagessen · das Abendessen', tip:'Read the start of each meal word to find the time of day.',
      shot:'kitchen | huber:stir@620,500; theke@520,590,95; topf@530,500,130',
      lines:['Es ist zwölf Uhr. Das Mittagessen ist fertig.', 'Anton und Lena essen Suppe.', 'Um sechs gibt es Abendessen.', 'Heute Abend gibt es Brot und Käse.'],
      right:0, check:['It’s seven in the evening. What is on the table?', 'Brot und Käse', 'Suppe', 'Suppe und Brot'],
      why:['', 'That was at twelve: *das Mittagessen*.', 'The soup was at twelve: *das Mittagessen*.'] },
    { title:'Durst im Laden', focus:'das Wasserglas · das Mineralwasser', tip:'Look at the last word to tell a container from a drink.',
      shot:'laden | anton:hold@520,500',
      lines:['Anton hat Durst.', 'Hier ist ein Wasserglas. Es ist leer.', 'Wo ist das Mineralwasser?', 'Ah, da ist es! Jetzt ist das Glas voll.'],
      right:2, en:true, check:['Why can’t Anton drink at first?', 'The water is too warm.', 'The shop is closed.', 'The glass is empty.'],
      why:['Nobody says that. Read line two.', 'He’s inside already. Read line two.', ''] },
    { title:'Zwei Euro', focus:'die Geldtasche · das Taschengeld', tip:'Geld and Tasche swap places. Which word names the money itself?',
      shot:'markt | lena:search@520,480',
      lines:['Lena hat heute zwei Euro Taschengeld.', 'Wo ist die Geldtasche?', 'Da ist sie! Die Geldtasche ist rot.', 'Und das Taschengeld ist schon drin.'],
      right:2, check:['*Die Geldtasche* or *das Taschengeld*: which one can you spend?', 'die Geldtasche', 'Both', 'das Taschengeld'],
      why:['The last part tells you what it is: a *Tasche*, a bag.', 'You can’t pay with a bag!', ''] },
    { title:'Zu viel Sonne', focus:'Sonne + n + Brille', tip:'Find the small letter that joins *Sonne* and *Brille*.',
      shot:'strasse | lena:joy@330,480; sonne@700,170,110',
      lines:['Die Sonne scheint. Anton sieht fast nichts.', 'Lena hat eine Sonnenbrille.', 'Die Sonnenbrille ist viel zu groß.', 'Jetzt trägt Anton die Brille. Sie passt!'],
      right:1, en:true, check:['Why does Lena give the sunglasses away?', 'They’re broken.', 'They’re too big for her.', 'She doesn’t like them.'],
      why:['They’re fine. Look for *zu groß*.', '', 'She doesn’t say that. Look for *zu groß*.'] },
    { title:'Ein langes Schild', focus:'Fahrrad · Helm · Laden', tip:'Work back from *Laden* to find out what this shop sells.',
      shot:'strasse | anton:draw@300,500; staffelei(leer)@640,565,300',
      lines:['Anton schreibt ein Wort. Es ist sehr lang.', 'Da steht „Fahrradhelmladen“.', 'Hier gibt es Helme für Fahrräder.', 'Der Laden ist klein. Das Schild ist groß!'],
      right:1, en:true, check:['Long word, one trick. Where do you start?', 'In the middle: *Helm*', 'At the end: *Laden*', 'At the beginning: *Fahrrad*'],
      why:['The middle only tells you more. What is it, in the end?', '', 'The beginning only tells you more. What is it, in the end?'] },
    { title:'Links und rechts', focus:'der Schuhladen · die Schuhläden', tip:'Compare the vowel in Laden with the vowel in Läden.',
      shot:'strasse | anton:shrug@520,500',
      lines:['Links ist ein Schuhladen.', 'Rechts ist noch ein Schuhladen.', 'Zwei Schuhläden in einer Straße!', 'Anton braucht jetzt zwei Schilder.'],
      right:1, check:['One shop is a *Laden*. How do you say two?', 'zwei Laden', 'zwei Läden', 'zwei Ladens'],
      why:['Nearly! *A* gets two dots.', '', 'There’s no *s*. Listen: *Schuhläden*.'] }
  ],
  listening: [
    { title:'In der Pause', tip:'Listen for the meal and the drink that goes with it.', art:2, clue:[[1,1],[3,3]],
      shot:'laden | lena:idle@330,480; anton:idle@700,500',
      lines:['Es ist Mittag. Lena macht eine Pause.', 'Zum Mittagessen gibt es Reis.', 'Anton bringt zwei Wassergläser.', 'Sie trinken Mineralwasser.'],
      questions:[
        ['Was gibt es zum Mittagessen?', 'Es gibt Reis.', 'Es gibt Suppe.', 'Es gibt Brot.'],
        ['Was trinken Lena und Anton?', 'Sie trinken Mineralwasser.', 'Sie trinken Tee.', 'Sie trinken Milch.']
      ] },
    { title:'Vor dem Laden', tip:'Follow the two words with Geld. Listen for a colour and an amount.', art:4, clue:[[2,2],[3,3]],
      shot:'strasse | mia:idle@520,430',
      lines:['Vor dem Schuhladen steht Mia.', 'Sie hat eine kleine Geldtasche.', 'Die Geldtasche ist blau.', 'Darin sind fünf Euro Taschengeld.'],
      questions:[
        ['Wie ist die Geldtasche?', 'Die Geldtasche ist blau.', 'Die Geldtasche ist rot.', 'Die Geldtasche ist grün.'],
        ['Wie viel Taschengeld hat Mia dabei?', 'Sie hat fünf Euro dabei.', 'Sie hat zwei Euro dabei.', 'Sie hat zehn Euro dabei.']
      ] },
    { title:'Die Schilder sind fertig', tip:'Listen for a word on a sign and count the shops of one kind.', art:7, clue:[[1,1],[3,3]],
      shot:'strasse | anton:hold@520,500',
      lines:['Anton hat drei Schilder.', 'Auf einem Schild steht „Hundefutter“.', 'Die anderen zwei sind für die Schuhläden.', 'Ein Schuhladen ist schon offen. Der andere ist noch zu.'],
      questions:[
        ['Was steht auf dem Schild für Hunde?', 'Auf dem Schild steht „Hundefutter“.', 'Auf dem Schild steht „Hundeschule“.', 'Auf dem Schild steht „Hundebett“.'],
        ['Wie viele Schuhläden sind schon offen?', 'Ein Schuhladen ist offen.', 'Zwei Schuhläden sind offen.', 'Drei Schuhläden sind offen.']
      ] }
  ]
};
