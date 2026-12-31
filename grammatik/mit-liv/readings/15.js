window.LivStories[15] = {
  readings: [
    { title:'Nur eine Socke', focus:'mein Schuh · meine Socke', tip:'Match the ending to *Schuh* or *Socke*. The owner stays the same.',
      shot:'camp | mia:hold@330,430; socke(rot)@330,440,110; max:idle@700,430',
      lines:['Ich bin Mia. Hier ist mein Schuh.', 'Im Schuh ist eine Socke.', 'Max, ist das deine Socke?', 'Ach nein, das ist ja meine Socke!'],
      right:2, check:['Max has a sock too. What does he say?', 'Das ist mein Socke.', 'Das ist deine Socke.', 'Das ist meine Socke.'],
      why:['*Die Socke* wants an *e*: *meine*.', '*Deine* means yours. It’s his own sock.', ''] },
    { title:'Alles nass', focus:'dein Schuh · deine Schuhe', tip:'Mia asks about two shoes. Look for the ending that marks the pair.',
      shot:'camp | mia:ask@330,430; max:think@700,430',
      lines:['Max, wo sind deine Schuhe?', 'Ein Schuh steht vor dem Zelt.', 'Der andere ist noch im Gras.', 'Oh, deine Schuhe sind ganz nass!'],
      right:1, en:true, check:['Why are the shoes wet?', 'Max washed them.', 'They were outside.', 'They fell in the lake.'],
      why:['No! Where are the shoes?', '', 'There’s no lake in this text. Where are the shoes?'] },
    { title:'Zwei Jacken', focus:'seine Jacke · ihre Jacke', tip:'Look for the owner first. Both words end in *e* because both go with *Jacke*.',
      shot:'camp | mia:joy@330,430,565; max:think@700,430',
      lines:['Max und Mia packen.', 'Max sucht seine Jacke. Sie ist rot.', 'Mia trägt ihre Jacke schon. Sie ist blau.', 'Da ist die rote Jacke! Sie hängt am Baum.'],
      right:0, check:['Lena has a jacket. Which one is right?', 'ihre Jacke', 'seine Jacke', 'ihr Jacke'],
      why:['', '*Seine* means it’s a boy’s jacket.', 'Nearly! *Die Jacke* wants an *e*: *ihre*.'] },
    { title:'Unter der Wäsche', focus:'unser Hammer · unseren Hammer', tip:'Look at *brauchen* in line two. *Unseren Hammer* sounds like *den Hammer*.',
      shot:'camp | max:think@520,430',
      lines:['Unser Zelt steht noch nicht.', 'Wir brauchen unseren Hammer.', 'Max sucht unter der Wäsche.', 'Da ist unser Hammer! Er liegt unter einer Hose.'],
      right:2, en:true, check:['What’s missing before the tent can stand?', 'The washing', 'The trousers', 'The hammer'],
      why:['The washing is only on top of what they need.', 'The trousers are only on top of what they need.', ''] },
    { title:'Am Zelt', focus:'euer Zelt · eure Tasche', tip:'Liv speaks to two campers. Notice how *euer* gets shorter before the *e* in *eure*.',
      shot:'camp | mia:idle@330,430; max:idle@700,430',
      lines:['Mia und Max, ist das euer Zelt?', 'Es ist ja schon fertig!', 'Und wo ist eure Tasche?', 'Da ist sie! Eure Tasche steht vor dem Zelt.'],
      right:1, check:['You see two campers with a dog. What do you ask?', 'Ist das dein Hund?', 'Ist das euer Hund?', 'Ist das eure Hund?'],
      why:['*Dein* is for one person. There are two.', '', '*Der Hund* doesn’t want an *e*.'] },
    { title:'Ein Rucksack bleibt', focus:'Ihr Rucksack · Ihre Schuhe', tip:'When Mia speaks politely to Herr Berger, the first letter of *Ihr* is capitalised.',
      shot:'camp | mia:ask@330,430; berger:idle@700,490',
      lines:['Herr Berger, ist das Ihr Rucksack?', 'Und sind das auch Ihre Schuhe?', 'Hier ist noch eine Jacke.', 'Ach, das ist meine Jacke!'],
      right:0, en:true, check:['*Ihr* with a big *I* is for …', 'someone you greet with *Sie*', 'your best friend', 'two children'],
      why:['', 'A friend hears *dein*.', 'Two children hear *euer*.'] },
    { title:'Ab nach Hause', focus:'mit meiner Tasche · mit seinem Rucksack', tip:'After *mit*, compare the endings for *die Tasche* and *der Rucksack*.',
      shot:'stop | bus(5)@640,520,200; mia:joy@230,430',
      lines:['Heute fahren wir nach Hause.', 'Ich komme mit meiner Tasche zum Bus.', 'Max kommt mit seinem Rucksack.', 'Und meine Schuhe? Die sind noch im Zelt!'],
      right:2, en:true, check:['Does the speaker have everything?', 'Yes, everything is on the bus.', 'No, the bag is missing.', 'No, the shoes are missing.'],
      why:['Read the last line again.', 'The bag comes along: *mit meiner Tasche*.', ''] }
  ],
  listening: [
    { title:'Auf der Leine', tip:'Match each camper to an item on the washing line.', art:3, clue:[[1,1],[2,2]],
      shot:'camp | mia:joy@330,430,565; max:joy@700,430,565',
      lines:['Die Sonne scheint. Die Wäsche ist trocken.', 'Max holt seine Jacke von der Leine.', 'Mia holt ihre Socken.', 'Nur ein Handtuch hängt noch da.'],
      questions:[
        ['Was holt Max von der Leine?', 'Er holt seine Jacke.', 'Er holt seine Socken.', 'Er holt sein Handtuch.'],
        ['Was holt Mia von der Leine?', 'Sie holt ihre Socken.', 'Sie holt ihre Jacke.', 'Sie holt ihr Handtuch.']
      ] },
    { title:'Vor dem Regen', tip:'Listen for the missing tool and the person who finds it.', art:4, clue:[[2,2],[2,2]],
      shot:'camp | mia:ask@520,430',
      lines:['Es regnet bald. Wir brauchen unser Zelt.', 'Mia und ich suchen unseren Hammer.', 'Max findet den Hammer in seiner Tasche.', 'Jetzt steht unser Zelt. Da kommt der Regen!'],
      questions:[
        ['Wer findet den Hammer?', 'Max findet den Hammer.', 'Mia findet den Hammer.', 'Herr Berger findet den Hammer.'],
        ['Wo findet Max den Hammer?', 'Er findet ihn in seiner Tasche.', 'Er findet ihn in seinem Schuh.', 'Er findet ihn unter dem Zelt.']
      ] },
    { title:'Am Bus', tip:'Listen for the change from one adult to two children.', art:6, clue:[[0,0],[3,3]],
      shot:'stop | bus(5)@680,520,200; berger:idle@280,490',
      lines:['Guten Morgen, Herr Berger! Hier ist Ihr Rucksack.', 'Mia und Max, hier ist eure Tasche.', 'Wo sind eure Schuhe?', 'Ah, eure Schuhe sind schon im Bus!'],
      questions:[
        ['Wem gehört der Rucksack?', 'Der Rucksack gehört Herrn Berger.', 'Der Rucksack gehört Max.', 'Der Rucksack gehört Mia.'],
        ['Wo sind die Schuhe von Mia und Max?', 'Ihre Schuhe sind im Bus.', 'Ihre Schuhe sind im Zelt.', 'Ihre Schuhe sind auf der Wiese.']
      ] }
  ]
};
