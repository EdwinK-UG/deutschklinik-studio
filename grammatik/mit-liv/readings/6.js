window.LivStories[6] = {
  readings: [
    { title:'Am See', focus:'du wartest · wartest du?', tip:'Listen for *wartest* moving in front of *du*.',
      shot:'bootshaus | anton:there@280,500; lena:idle@780,480',
      lines:['Lena, du wartest ja noch!', 'Wartest du auf Anton?', 'Ja, ich warte auf Anton.', 'Da kommt er schon!'],
      right:1, check:['Which one needs a question mark?', 'Heute kommt Anton', 'Kommt Anton heute', 'Anton kommt heute'],
      why:['The verb is second here too. In a yes or no question it goes first.', '', 'The verb is second. That’s a statement.'] },
    { title:'Die letzte Fähre', focus:'ist das · habt ihr', tip:'Listen for *ist* with *das* and *habt* with *ihr*.',
      shot:'steg | anton:ask@300,500; faehre@760,420,190',
      lines:['Ist das die letzte Fähre?', 'Ja, sie fährt um sechs.', 'Habt ihr noch Zeit?', 'Ja, wir haben noch fünf Minuten.'],
      right:2, en:true, check:['Do they have to hurry?', 'No, there’s an hour.', 'It’s too late.', 'A little. There are five minutes.'],
      why:['An hour would be *eine Stunde*.', 'Not yet: *wir haben noch fünf Minuten*.', ''] },
    { title:'Ein Ticket, bitte', focus:'kann ich … kaufen · zahlen', tip:'Find the verb at the end that tells you what Lena wants to do.',
      shot:'post | lena:ask@300,480; huber:idle@760,480; theke@520,590,95',
      lines:['Kann ich hier ein Ticket kaufen?', 'Ja, das kostet vier Euro.', 'Kann ich mit Karte zahlen?', 'Ja, natürlich. Hier ist Ihr Ticket!'],
      right:0, check:['Lena wants to pay. What does she ask?', 'Kann ich mit Karte zahlen?', 'Kann ich zahlen mit Karte?', 'Kann zahlen ich mit Karte?'],
      why:['', 'The second verb goes to the very end.', '*Kann* first, then *ich*.'] },
    { title:'Noch zwei Minuten', focus:'fährt … ab', tip:'Keep *ab* at the end, even when the question starts with *fährt*.',
      shot:'steg | anton:there@300,500; faehre@720,430,210; uhr@520,200,110',
      lines:['Die Fähre fährt gleich ab.', 'Fährt sie jetzt schon ab?', 'Nein, sie fährt erst in zwei Minuten ab.', 'Gut! Da kommt auch mein Bruder.'],
      right:1, en:true, check:['How soon does the ferry leave?', 'In two hours', 'In two minutes', 'Right now'],
      why:['*Minuten* are minutes. Hours would be *Stunden*.', '', 'That’s what the friend asks. The answer is *Nein*.'] },
    { title:'Eine leere Tasche', focus:'ja · nein · keine', tip:'Pay attention to who has a ticket and who still needs one.',
      shot:'bootshaus | lena:ask@300,480; anton:shrug@740,500',
      lines:['Lena, hast du eine Fahrkarte?', 'Ja, hier ist sie. Und du, Anton?', 'Nein, ich habe keine Fahrkarte.', 'Dann kaufen wir noch eine!'],
      right:1, en:true, check:['What will the two friends do next?', 'Buy two tickets', 'Buy one more ticket', 'Go home'],
      why:['Lena has one already: *Ja, hier ist sie.*', '', 'Nobody goes home. Read the last line.'] },
    { title:'Ist noch Platz?', focus:'nicht · kein · doch', tip:'*Fast* means nearly. *Doch* says: oh yes, it is!',
      shot:'see | faehre@520,420,260',
      lines:['Ist die Fähre nicht schon voll?', 'Doch, fast!', 'Gibt es keinen Platz mehr?', 'Doch, hier am Fenster ist noch ein Platz!'],
      right:2, en:true, check:['Is there still a seat?', 'No, every seat is taken', 'Yes, but only outside', 'Yes, one by the window'],
      why:['*Doch* turns the *no* into a *yes*.', 'Look for *am Fenster*.', ''] },
    { title:'Ein schweres Rad', focus:'könntet ihr · würden Sie', tip:'Notice how Lena speaks to two friends and then to a stranger.',
      shot:'steg | lena:ask@280,480; fahrrad@620,565,200; mia:idle@850,430',
      lines:['Mia, Anton, könntet ihr mir bitte helfen?', 'Ja, wir nehmen dein Rad.', 'Entschuldigung, würden Sie bitte kurz warten?', 'Ja, gern. Alle an Bord!'],
      right:0, check:['You need help from two friends. What do you say?', 'Könntet ihr mir helfen?', 'Könntest du mir helfen?', 'Würden Sie mir helfen?'],
      why:['', '*Könntest du* is for one friend.', '*Sie* is for people you don’t know well.'] }
  ],
  listening: [
    { title:'Vor der Fahrt', tip:'Listen for the person Lena is waiting for and what happens next.', art:1, clue:[[0,1],[2,3]],
      shot:'bootshaus | lena:idle@520,480',
      lines:['Lena, wartest du auf Mia?', 'Nein, ich warte auf Anton.', 'Kommt er mit dem Bus?', 'Ja, da ist der Bus. Anton ist da!'],
      questions:[
        ['Wartet Lena auf Mia?', 'Nein, sie wartet auf Anton.', 'Ja, sie wartet auf Mia.', 'Nein, sie wartet auf Opa.'],
        ['Kommt Anton mit dem Bus?', 'Ja, er kommt mit dem Bus.', 'Nein, er kommt mit dem Rad.', 'Nein, er kommt mit dem Zug.']
      ] },
    { title:'Am Schalter', tip:'Listen for the price and the answer to the payment question.', art:3, clue:[[1,1],[3,3]],
      shot:'post | huber:idle@760,480; theke@520,590,95',
      lines:['Eine Fahrkarte für Anton, bitte.', 'Das macht drei Euro.', 'Kann ich hier mit Karte zahlen?', 'Nein, heute bitte nur bar.'],
      questions:[
        ['Kostet die Fahrkarte drei Euro?', 'Ja, sie kostet drei Euro.', 'Nein, sie kostet zwei Euro.', 'Nein, sie kostet vier Euro.'],
        ['Kann man heute mit Karte zahlen?', 'Nein, heute geht es nur bar.', 'Ja, heute geht es mit Karte.', 'Ja, aber nur am Abend.']
      ] },
    { title:'Auf der Fähre', tip:'Listen for the difference between a correction and agreement.', art:6, clue:[[1,1],[3,3]],
      shot:'steg | anton:idle@520,500',
      lines:['Anton, bist du nicht müde?', 'Doch, ich bin sehr müde.', 'Hast du auch Hunger?', 'Nein, aber ich habe Durst. Ich möchte Wasser.'],
      questions:[
        ['Ist Anton nicht müde?', 'Doch, er ist sehr müde.', 'Nein, er ist noch wach und fit.', 'Nein, er ist nur hungrig.'],
        ['Hat Anton Hunger?', 'Nein, er hat Durst.', 'Ja, er möchte Brot.', 'Ja, er möchte Kuchen.']
      ] }
  ]
};
