window.LivStories[26] = {
  readings: [
    { title:'Zwei Flaschen', focus:'für den Hund', tip:'In the first line, look for *der*. Then follow *Hund* after *für*.',
      shot:'wiese | max:idle@330,430; hund:happy@640,560,190',
      lines:['Der Hund hat Durst.', 'Max hat zwei Flaschen Wasser.', 'Eine ist für Lena.', 'Die andere ist für den Hund.'],
      right:0, check:['*Die Katze* is thirsty too. „Das ist für ___ Katze.“', 'die', 'der', 'den'],
      why:['', '*Für* doesn’t change *die*.', '*Den* comes from *der*, like *der Hund*.'] },
    { title:'Eine ganze Runde', focus:'um den See', tip:'Trace the route back to its starting point.',
      shot:'bank | max:run@180,430,565..400; hund:run@420,560,170..680',
      lines:['Max und sein Hund starten am See.', 'Sie laufen zusammen um den See.', 'Der Hund ist schneller als Max.', 'Jetzt sind beide wieder am Start.'],
      right:1, en:true, check:['Where do they end up?', 'In the lake', 'Where they began', 'On the other side of the lake'],
      why:['*In* would be very wet! Read the last line.', '', '*Um den See* is a full circle.'] },
    { title:'Wo ist der Ball?', focus:'durch den Tunnel', tip:'Picture the ball going in at one end and coming out at the other.',
      shot:'wiese | tunnellang@620,560,200; hund:run@200,560,150..360',
      lines:['Der Ball rollt durch den Tunnel.', 'Der Hund läuft schnell hinterher.', 'Max wartet am anderen Ende.', 'Da ist der Hund mit dem Ball!'],
      right:2, en:true, check:['What does Max do while the ball rolls?', 'He runs after it.', 'He sits in the tunnel.', 'He waits at the other end.'],
      why:['That’s the dog: *Der Hund läuft hinterher*.', 'Nobody sits in there. Read line three.', ''] },
    { title:'Die Brille fehlt', focus:'mit meinem · ohne meinen', tip:'Follow the change in the ending of *mein* after *ohne*.',
      shot:'haus | anton:search@330,500; hund:idle@700,560,200',
      lines:['Ich laufe immer mit meinem Hund.', 'Heute finde ich meine Brille nicht.', 'Ohne meine Brille sehe ich fast nichts.', 'Und ohne meinen Hund laufe ich nicht!'],
      right:0, check:['*Ohne* wants *meinen Hund*. What does *mit* want?', 'meinem Hund', 'meinen Hund', 'mein Hund'],
      why:['', '*Meinen* goes with *ohne*.', 'After *mit*, *mein* gets an ending.'] },
    { title:'Ein lauter Knall', focus:'gegen den Zaun', tip:'Listen for the word that tells you what the ball hits.',
      shot:'wiese | zaun@700,565,240; hund:idle@400,560,190',
      lines:['Lena spielt mit dem Hund.', 'Sie wirft den Ball zu weit.', 'Der Ball fliegt gegen den Zaun.', 'Jetzt bellt der Hund den Zaun an!'],
      right:0, en:true, check:['Why does the dog bark at the fence?', 'The ball hit it loudly.', 'A cat sits on it.', 'It wants to eat.'],
      why:['', 'There’s no cat here. Read line three.', 'Nobody says that. Read line three.'] },
    { title:'Für wen?', focus:'für mich · für dich', tip:'Max speaks first. Listen for the change when Lena answers him.',
      shot:'wiese | max:ask@330,430; flasche@560,560,110; lena:idle@760,480',
      lines:['Lena, ist das Wasser für mich?', 'Ja, Max, das Wasser ist für dich.', 'Und der Apfel?', 'Der ist für mich!'],
      right:1, check:['Max gives you something. What does he say?', 'Das ist für du.', 'Das ist für dich.', 'Das ist für dir.'],
      why:['*Du* is the one who does something.', '', '*Dir* goes with *mit*. *Für* wants *dich*.'] },
    { title:'Am Start', focus:'gegen acht · um acht', tip:'One time is approximate. The other is the exact start of the race.',
      shot:'wiese | start@640,565,280; hund:happy@330,560,190',
      lines:['Gegen acht Uhr kommt Max zum See.', 'Sein Hund will schon loslaufen.', 'Um acht Uhr startet das Rennen.', 'Wer ist zuerst am Ziel?'],
      right:2, en:true, check:['*Gegen acht.* When could that be?', 'At exactly eight', 'At eleven', 'At five past eight'],
      why:['Exactly would be *um acht*.', 'That’s too late. *Gegen* means around that time.', ''] }
  ],
  listening: [
    { title:'Am Tunnel', tip:'Follow two parts of the route and listen for the colour of the toy.', art:3, clue:[[0,0],[2,2]],
      shot:'bank | lena:run@200,440,570..380; hund:run@420,560,170..640',
      lines:['Lena läuft mit dem Hund um den See.', 'Am Tunnel bleibt Lena stehen.', 'Ein blauer Ball rollt durch den Tunnel.', 'Der Hund läuft hinterher.'],
      questions:[
        ['Wo läuft Lena mit dem Hund?', 'Sie läuft mit ihm um den See.', 'Sie läuft mit ihm um das Haus.', 'Sie läuft mit ihm durch den Park.'],
        ['Was rollt durch den Tunnel?', 'Ein blauer Ball rollt durch den Tunnel.', 'Ein roter Ball rollt durch den Tunnel.', 'Eine Flasche rollt durch den Tunnel.']
      ] },
    { title:'Eine kleine Pause', tip:'Match each item to the person or animal it is for.', art:6, clue:[[1,1],[3,3]],
      shot:'bank | max:joy@330,430,565; tasche(blau)@640,560,150',
      lines:['Max hat eine Tasche dabei.', 'Das Brot ist für Lena.', 'Der Apfel ist für Anton.', 'Und das Wasser ist für den Hund.'],
      questions:[
        ['Für wen ist das Brot?', 'Das Brot ist für Lena.', 'Das Brot ist für Anton.', 'Das Brot ist für Max.'],
        ['Was ist für den Hund?', 'Das Wasser ist für den Hund.', 'Der Apfel ist für den Hund.', 'Das Brot ist für den Hund.']
      ] },
    { title:'Der zweite Start', tip:'Distinguish the arrival time from the start and notice who is missing.', art:7, clue:[[2,2],[3,3]],
      shot:'bank | anton:idle@520,500',
      lines:['Gegen neun Uhr kommt Anton zum See.', 'Heute kommt er ohne seinen Hund.', 'Der Hund schläft noch zu Hause.', 'Um zehn Uhr läuft Anton los.'],
      questions:[
        ['Wo ist der Hund?', 'Der Hund ist zu Hause.', 'Der Hund ist am See.', 'Der Hund ist im Tunnel.'],
        ['Wann läuft Anton los?', 'Er läuft um zehn Uhr los.', 'Er läuft gegen neun Uhr los.', 'Er läuft um elf Uhr los.']
      ] }
  ]
};
