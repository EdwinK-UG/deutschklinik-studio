window.LivStories[23] = {
  readings: [
    { title:'Einen Moment, Max!', focus:'Warte! · Komm!', tip:'Listen for the short instructions to just one friend.',
      shot:'wiese | max:run@200,430,565..420; mia:talk@720,430',
      lines:['Max läuft schon los.', 'Warte bitte, Max!', 'Dein Drachen ist noch hier.', 'Komm bitte zurück!'],
      right:1, en:true, check:['Why should Max come back?', 'It’s raining.', 'He forgot his kite.', 'He forgot his shoes.'],
      why:['Nobody talks about rain. Read line three.', '', 'Nobody talks about shoes. Read line three.'] },
    { title:'Der Wind kommt', focus:'wartet · kommt', tip:'The final t tells you the speaker is talking to more than one child.',
      shot:'wiese | lena:wave@330,480; max:idle@640,430; mia:idle@800,430',
      lines:['Mia und Max spielen im Park.', 'Kinder, wartet kurz!', 'Der Wind ist jetzt gut.', 'Kommt alle zu mir!'],
      right:2, check:['Now it’s only Max. What do you say?', 'Kommt zu mir!', 'Kommst zu mir!', 'Komm zu mir!'],
      why:['The *t* at the end is for more than one.', 'No ending at all for one friend.', ''] },
    { title:'Ein Helfer im Park', focus:'Kommen Sie bitte!', tip:'Find the name of the adult. Notice where *Sie* follows the verb.',
      shot:'wiese | berger:idle@700,490; mia:ask@300,430',
      lines:['Der Drachen hängt im Baum.', 'Herr Berger, kommen Sie bitte näher!', 'Sehen Sie die rote Schnur?', 'Helfen Sie uns bitte!'],
      right:1, check:['Next, you ask your best friend.', 'Helft mir bitte!', 'Hilf mir bitte!', 'Helfen Sie mir bitte!'],
      why:['*Helft* is for more than one.', '', '*Sie* is for people you don’t know well.'] },
    { title:'Die rote Schnur', focus:'nehmen → Nimm!', tip:'Find the changed vowel in the instruction to Max.',
      shot:'wiese | mia:talk@330,430; max:idle@700,430',
      lines:['Der Drachen ist wieder frei.', 'Die rote Schnur liegt im Gras.', 'Max, nimm die Schnur!', 'Gut! Jetzt kann der Drachen fliegen.'],
      right:2, check:['*Du nimmst* … What do you say to a friend?', 'Nehm!', 'Nimmst!', 'Nimm!'],
      why:['The *i* stays: *du nimmst*.', 'Take away *-st*.', ''] },
    { title:'Schnell zum Baum!', focus:'du läufst → Lauf!', tip:'Compare the vowel in a statement and a command to one friend.',
      shot:'wiese | baum@800,565,300; max:run@300,430',
      lines:['Du läufst so schnell, Max!', 'Siehst du den großen Baum?', 'Lauf bitte zum Baum!', 'Dort wartet Mia mit dem Drachen.'],
      right:0, check:['*Du fährst langsam.* Now tell your friend to do it.', 'Fahr langsam!', 'Fähr langsam!', 'Fährst langsam!'],
      why:['', 'The two dots disappear, just like *Lauf!*', 'Take away *-st* and the two dots.'] },
    { title:'Am Wasser', focus:'Sei! · Seid!', tip:'The second instruction is for both friends. Listen for the extra sound.',
      shot:'steg | max:idle@330,430; drachen@700,220,150',
      lines:['Der Drachen fliegt zum See.', 'Max, sei vorsichtig!', 'Jetzt kommt auch Mia.', 'Seid bitte vorsichtig, Kinder!'],
      right:2, en:true, check:['Why does the speaker say *Seid* the second time?', 'Now it’s more dangerous.', 'Now it’s an adult.', 'Now there are two children.'],
      why:['It may be, but the word changes with the number of people.', 'An adult would hear *Seien Sie*.', ''] },
    { title:'Achtung, ein Fahrrad!', focus:'Pass auf! · Passt auf!', tip:'Listen to the very end of each warning for the second part of aufpassen.',
      shot:'wiese | mia:scared@300,430; fahrrad@740,565,220',
      lines:['Mia, pass auf! Da kommt ein Fahrrad!', 'Max, komm schnell her!', 'Die Schnur liegt noch auf dem Weg.', 'Passt beide gut auf!'],
      right:0, en:true, check:['Something is still dangerous. What is it?', 'The string on the path', 'The wind in the tree', 'The deep water'],
      why:['', 'There’s no tree here. Read line three.', 'There’s no water here. Read line three.'] }
  ],
  listening: [
    { title:'Ein neuer Platz', tip:'Listen for a name and the place where someone should wait.', art:1, clue:[[0,0],[2,2]],
      shot:'wiese | anton:talk@300,500; max:idle@640,430; mia:idle@820,430',
      lines:['Max, warte bitte am Baum!', 'Ich hole den Drachen.', 'Mia, komm bitte mit!', 'Wir brauchen auch die lange Schnur.'],
      questions:[
        ['Wo soll Max warten?', 'Er soll am Baum warten.', 'Er soll am See warten.', 'Er soll am Haus warten.'],
        ['Wer soll mitkommen?', 'Mia soll mitkommen.', 'Max soll mitkommen.', 'Herr Berger soll mitkommen.']
      ] },
    { title:'Ein bisschen höher', tip:'Notice who hears the polite request and who gets the next job.', art:3, clue:[[0,0],[3,3]],
      shot:'wiese | anton:talk@300,500; berger:idle@700,490',
      lines:['Herr Berger, halten Sie bitte den Drachen!', 'Noch ein bisschen höher, bitte!', 'Max, nimm jetzt die Schnur!', 'Lauf los, Max!'],
      questions:[
        ['Was soll Herr Berger halten?', 'Er soll den Drachen halten.', 'Er soll die Schnur halten.', 'Er soll das Fahrrad halten.'],
        ['Wer soll loslaufen?', 'Max soll loslaufen.', 'Herr Berger soll loslaufen.', 'Mia soll loslaufen.']
      ] },
    { title:'Der Weg ist frei', tip:'Listen for the reason for the warning and the final instruction.', art:7, clue:[[0,0],[3,3]],
      shot:'wiese | mia:idle@330,430; max:idle@600,430',
      lines:['Passt auf, Kinder! Da kommt ein Hund!', 'Bleibt bitte hier!', 'Jetzt ist der Hund weg.', 'Gut, Kinder. Lauft jetzt zum Baum!'],
      questions:[
        ['Wer kommt da?', 'Ein Hund kommt.', 'Ein Mann kommt.', 'Eine Frau kommt.'],
        ['Was sollen die Kinder am Ende tun?', 'Sie sollen zum Baum laufen.', 'Sie sollen hier bleiben.', 'Sie sollen zum Hund laufen.']
      ] }
  ]
};
