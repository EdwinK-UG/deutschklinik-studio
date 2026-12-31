window.LivStories[20] = {
  readings: [
    { title:'Ein weiches Kissen', focus:'du musst kein … mitbringen', tip:'*Trotzdem* means: even so. The museum says one thing. What does Mia do?',
      shot:'haus | mia:hold@330,430; kissen@330,440,120; rucksack(gruen)@700,560,170',
      lines:['Heute schlafen wir im Museum.', 'Mia, du musst kein Kissen mitbringen.', 'Für jedes Kind gibt es hier ein Kissen.', 'Mia nimmt trotzdem ihr Kissen mit. Es ist so weich!'],
      right:1, en:true, check:['Was it wrong of Mia to bring her pillow?', 'Yes, she took a museum pillow.', 'No, she just didn’t need to.', 'Yes, pillows aren’t allowed.'],
      why:['It’s her own: *ihr Kissen*.', '', '*Du musst kein …* isn’t a ban. She has a choice.'] },
    { title:'Schlafen ohne Zelt', focus:'du darfst kein … aufbauen', tip:'*Dürfen* with *kein* gives a rule. Listen for what the museum forbids.',
      shot:'museum | max:scared@330,430; rucksack(rot)@700,560,170',
      lines:['Max hat ein Zelt dabei.', 'Aber hier darfst du kein Zelt aufbauen, Max!', 'Wir schlafen alle im großen Saal.', 'Das Zelt bleibt in der Tasche.'],
      right:0, en:true, check:['What does the rule about Max’s tent mean?', 'He mustn’t put it up.', 'He doesn’t have to put it up.', 'He must put it up.'],
      why:['', '*Du musst nicht* would mean that. *Du darfst kein* is stronger.', 'It’s the opposite: *kein Zelt*.'] },
    { title:'Wo ist mein Buch?', focus:'darf ich … benutzen', tip:'*Darf* comes first when Max asks the guard for permission.',
      shot:'museum | max:talk@330,430; berger:idle@700,490',
      lines:['Es ist dunkel. Max sucht sein Buch.', 'Herr Berger, darf ich die Taschenlampe benutzen?', 'Ja, Max, aber nur kurz.', 'Da ist das Buch! Es liegt unter dem Kissen.'],
      right:2, en:true, check:['What does the guard think of it?', 'Yes, all night.', 'No, it’s too bright.', 'Yes, but only for a short time.'],
      why:['Read his answer again: *nur kurz*.', 'He says *Ja*.', ''] },
    { title:'Noch eine Seite', focus:'ihr dürft · ihr dürft nicht', tip:'The guard is talking to a group. Which action does he allow?',
      shot:'museum | berger:talk@520,490',
      lines:['Kinder, ihr dürft noch zehn Minuten lesen.', 'Ihr dürft jetzt aber nicht mehr reden.', 'Mia liest eine Geschichte über Tiere.', 'Max liest noch eine Seite. Dann schläft er.'],
      right:1, check:['Two friends talk in the library. What’s the rule?', 'Ihr dürft hier reden.', 'Ihr dürft hier nicht reden.', 'Ihr müsst hier nicht reden.'],
      why:['Shh! It isn’t allowed.', '', 'That means they don’t have to. But they may!'] },
    { title:'Eine Nachricht von Max', focus:'wir sollen … sein', tip:'Max passes on the guard’s instruction. Listen for *wir sollen*.',
      shot:'museum | max:talk@330,430; mia:idle@700,430',
      lines:['Herr Berger spricht mit Max.', 'Dann kommt Max zu uns.', 'Wir sollen jetzt leise sein.', 'Die anderen Kinder schlafen schon.'],
      right:0, en:true, check:['Why should the group be quiet?', 'Others are asleep.', 'The film is starting.', 'They’re playing hide and seek.'],
      why:['', 'There’s no film here. Read the last line.', 'Nobody plays now. Read the last line.'] },
    { title:'Ein Platz für zwei', focus:'sollen wir … schlafen', tip:'A question starting with *Sollen wir* invites the other person to decide together.',
      shot:'museum | max:talk@330,430; schlafsack@700,560,150',
      lines:['Mia, sollen wir hier schlafen?', 'Nein, Max, hier an der Tür ist es kalt.', 'Da hinten ist noch Platz für zwei.', 'Gut, dann schlafen wir dort!'],
      right:2, en:true, check:['*Sollen wir hier schlafen?* What does Max want?', 'Mia’s sleeping bag', 'To go home', 'Mia’s opinion'],
      why:['He doesn’t want her things. He asks a question.', 'He wants to find a good place.', ''] },
    { title:'Zeit zum Packen', focus:'soll ich … helfen', tip:'One person offers help. Compare *Soll ich* with *Sollen wir*.',
      shot:'museum | mia:scared@330,430; schlafsack@700,560,200',
      lines:['Es ist Morgen. Mia packt ihre Tasche.', 'Der Schlafsack ist zu groß.', 'Mia, soll ich dir helfen?', 'Ja, bitte, Max! Zu zweit geht es besser.'],
      right:1, check:['You see an old man with a heavy bag. What do you say?', 'Sollen Sie mir helfen?', 'Soll ich Ihnen helfen?', 'Soll ich dir helfen?'],
      why:['That’s the wrong way round. He needs help!', '', '*Dir* is for a friend.'] }
  ],
  listening: [
    { title:'Die Packliste', tip:'Listen for one thing each child needs and one thing the museum provides.', art:1, clue:[[1,1],[3,3]],
      shot:'museum | mia:idle@330,430; max:idle@700,430',
      lines:['Heute schlafen wir im Museum.', 'Jedes Kind muss einen Schlafsack mitbringen.', 'Ein Kissen müssen die Kinder nicht mitbringen.', 'Im Museum gibt es genug Kissen.'],
      questions:[
        ['Was müssen die Kinder mitbringen?', 'Sie müssen einen Schlafsack mitbringen.', 'Sie müssen ein Kissen mitbringen.', 'Sie müssen ein Zelt mitbringen.'],
        ['Was gibt es schon im Museum?', 'Es gibt schon Kissen.', 'Es gibt schon Schlafsäcke.', 'Es gibt schon Zelte.']
      ] },
    { title:'Um neun im Museum', tip:'Listen for a time limit and an activity the guard forbids.', art:4, clue:[[1,1],[2,2]],
      shot:'museum | berger:idle@700,490; uhr(9,0)@330,280,150',
      lines:['Es ist neun Uhr. Herr Berger kommt zu den Kindern.', 'Ihr dürft noch fünf Minuten lesen.', 'Ihr dürft aber keine Musik hören.', 'Dann macht er die Tür leise zu.'],
      questions:[
        ['Wie lange dürfen die Kinder noch lesen?', 'Sie dürfen noch fünf Minuten lesen.', 'Sie dürfen noch zehn Minuten lesen.', 'Sie dürfen noch eine Stunde lesen.'],
        ['Was dürfen die Kinder nicht machen?', 'Sie dürfen keine Musik hören.', 'Sie dürfen nicht lesen.', 'Sie dürfen nicht schlafen.']
      ] },
    { title:'Vor dem Frühstück', tip:'Separate the task from the offer of help.', art:7, clue:[[1,1],[3,3]],
      shot:'museum | berger:talk@330,490',
      lines:['Herr Berger ruft die Kinder.', 'Wir sollen die Kissen zur Tür bringen.', 'Mia hat vier Kissen. Eins fällt auf den Boden.', 'Da kommt Max. Mia, soll ich dir helfen?'],
      questions:[
        ['Wohin sollen die Kinder die Kissen bringen?', 'Sie sollen die Kissen zur Tür bringen.', 'Sie sollen die Kissen zum Fenster bringen.', 'Sie sollen die Kissen zum Bus bringen.'],
        ['Wem will Max helfen?', 'Er will Mia helfen.', 'Er will Herrn Berger helfen.', 'Er will allen Kindern helfen.']
      ] }
  ]
};
