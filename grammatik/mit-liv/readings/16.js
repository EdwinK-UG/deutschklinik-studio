window.LivStories[16] = {
  readings: [
    { title:'Regen an der Haltestelle', focus:'der Bus · welcher Bus', tip:'The bus does the driving. Match the end of *welcher* to *der*.',
      shot:'stop+regen | opa:shrug@330,490; lena:there@700,480',
      lines:['Opa und Lena stehen im Regen.', 'Zwei Busse kommen.', 'Welcher Bus fährt zum Zoo?', 'Der Bus mit dem Löwen fährt zum Zoo!'],
      right:2, check:['*Der Bus* → *welcher Bus*. And *das Auto*?', 'welcher Auto', 'welche Auto', 'welches Auto'],
      why:['Look at the last letter of *das*.', '*Welche* goes with *die*.', ''] },
    { title:'Hier oder da?', focus:'welcher · dieser', tip:'Listen for the same ending in the question and the pointing word.',
      shot:'stop | bus(4)@330,520,170; bus(7)@840,520,90; lena:ask@600,480',
      lines:['Welcher Bus hält am Park?', 'Dieser hier hält am Park.', 'Und der Bus da hinten?', 'Der fährt direkt zum Zoo!'],
      right:0, en:true, check:['*Dieser hier.* Which bus is that?', 'The one that’s close to you', 'The one that’s far away', 'Any bus'],
      why:['', 'That one is *der da hinten*.', '*Dieser* points at one bus, right here.'] },
    { title:'Zwei Tickets', focus:'welches Ticket · dieses Ticket', tip:'*Ticket* goes with *das*. Listen for the *s* at the end of both pointing words.',
      shot:'haus | lena:joy@520,480',
      lines:['Lena hat zwei Tickets in der Hand.', 'Welches Ticket gilt heute?', 'Dieses Ticket hier ist von gestern.', 'Das andere gilt heute. Zum Glück!'],
      right:1, en:true, check:['Why is Lena happy at the end?', 'The zoo is free today.', 'One ticket is still good today.', 'She got a new ticket.'],
      why:['Nobody says that. Read the last line.', '', 'She has had both all the time.'] },
    { title:'Karten für den Zoo', focus:'welche Karte · welche Karten', tip:'The question word stays the same. Let *Karte* or *Karten* tell you how many.',
      shot:'haus | opa:talk@330,490; lena:idle@600,480; max:idle@800,430',
      lines:['Welche Karte brauchst du, Opa?', 'Diese Karte hier ist für mich.', 'Und welche Karten sind für die Kinder?', 'Diese beiden Karten sind für Lena und Max.'],
      right:2, en:true, check:['How many tickets does the group have?', 'Two', 'One', 'Three'],
      why:['Two are for the children. And Opa?', 'That’s only Opa’s ticket.', ''] },
    { title:'Die Wahl', focus:'welchen Bus · diesen Bus', tip:'The bus is now what the travellers take. Think of *den Bus*.',
      shot:'stop | opa:no@330,490; bus(7)@700,520,180',
      lines:['Welchen Bus nehmen wir, Opa?', 'Diesen Bus hier nehmen wir nicht.', 'Er fährt zum Bahnhof.', 'Wir nehmen den Bus da vorne. Der fährt zum Zoo.'],
      right:2, check:['You want a cake. The baker asks: „___ Kuchen möchten Sie?“', 'Welcher', 'Welches', 'Welchen'],
      why:['*Der Kuchen* turns into *den Kuchen* after *möchten*.', '*Kuchen* is a *der* word.', ''] },
    { title:'Bis zum Eingang', focus:'mit welchem · mit diesem', tip:'Listen for the *m* in both the question and the reply after *mit*.',
      shot:'stop+regen | opa:there@300,490; lena:joy@600,480',
      lines:['Mit welchem Bus fahren wir zum Zoo?', 'Mit diesem Bus hier.', 'Er hält direkt vor dem Eingang.', 'Gut! Dann bleiben wir trocken.'],
      right:0, en:true, check:['Why won’t they get wet?', 'The bus stops at the entrance.', 'They have an umbrella.', 'The sun is shining.'],
      why:['', 'Nobody has one here. Read line three.', 'Then nobody would talk about getting wet!'] },
    { title:'Alle da?', focus:'mit welchen Kindern · mit diesen Kindern', tip:'After *mit*, listen for the *n* at the end of *Kindern* as well as *diesen*.',
      shot:'stop | bus(4,Zoo)@680,520,200; opa:idle@280,490',
      lines:['Viele Kinder warten am Bus.', 'Mit welchen Kindern fährst du, Opa?', 'Mit diesen beiden Kindern hier.', 'Lena und Max sitzen schon ganz vorne.'],
      right:1, en:true, check:['How many children go with Opa?', 'One', 'Two', 'Many'],
      why:['*Beiden* means both.', '', 'Many children are waiting, but Opa points at *diese beiden*.'] }
  ],
  listening: [
    { title:'Unter dem Schirm', tip:'Match two bus numbers to two places.', art:1, clue:[[2,2],[3,3]],
      shot:'stop+regen | opa:idle@330,490; lena:idle@600,480',
      lines:['Lena und Opa stehen unter einem Schirm.', 'Welcher Bus fährt zum Zoo?', 'Der Bus Nummer vier fährt zum Zoo.', 'Und dieser hier, die Nummer fünf, fährt zum Bahnhof.'],
      questions:[
        ['Welcher Bus fährt zum Zoo?', 'Der Bus Nummer vier fährt zum Zoo.', 'Der Bus Nummer fünf fährt zum Zoo.', 'Der Bus Nummer sechs fährt zum Zoo.'],
        ['Wohin fährt der Bus Nummer fünf?', 'Er fährt zum Bahnhof.', 'Er fährt zum Zoo.', 'Er fährt zum Park.']
      ] },
    { title:'Zwei Tickets für Max', tip:'Listen for two tickets and remember where each one is.', art:3, clue:[[3,3],[1,1]],
      shot:'flur | max:think@520,430',
      lines:['Max sucht sein Ticket.', 'Dieses Ticket in der Tasche ist für morgen.', 'Und welches Ticket gilt heute?', 'Das Ticket in der Jacke gilt heute.'],
      questions:[
        ['Welches Ticket gilt heute?', 'Das Ticket in der Jacke gilt heute.', 'Das Ticket in der Tasche gilt heute.', 'Beide Tickets gelten heute.'],
        ['Wann gilt das Ticket in der Tasche?', 'Es gilt morgen.', 'Es gilt heute.', 'Es gilt nächste Woche.']
      ] },
    { title:'Nach dem Besuch', tip:'Keep track of the two groups on the way home.', art:7, clue:[[1,2],[3,3]],
      shot:'strasse | opa:idle@330,490; mia:idle@700,430',
      lines:['Der Zoo ist jetzt zu.', 'Mit welchen Kindern fährt Opa nach Hause?', 'Mit Lena und Max. Sie nehmen den Bus.', 'Mia und ihre Mutter nehmen die Bahn.'],
      questions:[
        ['Mit wem fährt Opa nach Hause?', 'Er fährt mit Lena und Max.', 'Er fährt mit Lena und Mia.', 'Er fährt mit Max und Mia.'],
        ['Wie fährt Mia nach Hause?', 'Sie fährt mit der Bahn.', 'Sie fährt mit dem Bus.', 'Sie fährt mit dem Taxi.']
      ] }
  ]
};
