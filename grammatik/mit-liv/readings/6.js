window.LivStories[6] = {
  readings: [
    { title:'Am See', focus:'du wartest · wartest du?', tip:'Listen for wartest moving in front of du.',
      lines:['Lena, du wartest ja noch!', 'Wartest du auf Anton?', 'Ja, ich warte auf Anton.', 'Da kommt er schon!'],
      right:2, check:['Which line asks for a yes or no?', 'Du wartest ja noch!', 'Ich warte auf Anton.', 'Wartest du auf Anton?'] },
    { title:'Die letzte Fähre', focus:'ist das · habt ihr', tip:'Listen for ist with das and habt with ihr.',
      lines:['Ist das die letzte Fähre?', 'Ja, sie fährt um sechs.', 'Habt ihr noch Zeit?', 'Ja, wir haben noch fünf Minuten.'],
      right:1, check:['How much time do the friends have left?', 'sechs Minuten', 'fünf Minuten', 'eine Stunde'] },
    { title:'Ein Ticket, bitte', focus:'kann ich … kaufen · zahlen', tip:'Find the verb at the end that tells you what Lena wants to do.',
      lines:['Kann ich hier ein Ticket kaufen?', 'Ja, das kostet vier Euro.', 'Kann ich mit Karte zahlen?', 'Ja, natürlich. Hier ist Ihr Ticket!'],
      right:0, check:['Which verb finishes the question about payment?', 'zahlen', 'kaufen', 'fahren'] },
    { title:'Noch zwei Minuten', focus:'fährt … ab', tip:'Keep ab at the end, even when the question starts with fährt.',
      lines:['Die Fähre fährt gleich ab.', 'Fährt sie jetzt schon ab?', 'Nein, sie fährt erst in zwei Minuten ab.', 'Gut! Da kommt auch mein Bruder.'],
      right:1, check:['Which is the question about departure?', 'Wo ist die Fähre?', 'Fährt sie jetzt schon ab?', 'Die Fähre fährt gleich ab.'] },
    { title:'Eine leere Tasche', focus:'ja · nein · keine', tip:'Pay attention to who has a ticket and who still needs one.',
      lines:['Lena, hast du eine Fahrkarte?', 'Ja, hier ist sie. Und du, Anton?', 'Nein, ich habe keine Fahrkarte.', 'Dann kaufen wir noch eine!'],
      right:2, check:['Who still needs a ticket?', 'Lena', 'Both friends', 'Anton'] },
    { title:'Ein Platz ist frei', focus:'nicht · kein · doch', tip:'Listen for doch when Lena corrects a guess.',
      lines:['Ist die Fähre nicht schon voll?', 'Doch, fast!', 'Gibt es keinen Platz mehr?', 'Doch, hier am Fenster ist noch ein Platz!'],
      right:0, check:['What does the last doch tell us?', 'There is still a seat.', 'Every seat is taken.', 'The ferry has left.'] },
    { title:'Ein schweres Rad', focus:'könntet ihr · würden Sie', tip:'Notice how Lena speaks to two friends and then to a stranger.',
      lines:['Mia, Anton, könntet ihr mir bitte helfen?', 'Ja, wir nehmen dein Rad.', 'Entschuldigung, würden Sie bitte kurz warten?', 'Ja, gern. Alle an Bord!'],
      right:1, check:['Which words does Lena use with her two friends?', 'würden Sie', 'könntet ihr', 'könntest du'] }
  ],
  listening: [
    { title:'Vor der Fahrt', tip:'Listen for the person Lena is waiting for and what happens next.', art:1,
      lines:['Lena, wartest du auf Mia?', 'Nein, ich warte auf Anton.', 'Kommt er mit dem Bus?', 'Ja, da ist der Bus. Anton ist da!'],
      questions:[
        ['Wartet Lena auf Mia?', 'Nein, sie wartet auf Anton.', 'Ja, sie wartet auf Mia.', 'Nein, sie wartet auf Opa.'],
        ['Kommt Anton mit dem Bus?', 'Ja, er kommt mit dem Bus.', 'Nein, er kommt mit dem Rad.', 'Nein, er kommt mit dem Zug.']
      ] },
    { title:'Am Schalter', tip:'Listen for the price and the answer to the payment question.', art:3,
      lines:['Eine Fahrkarte für Anton, bitte.', 'Das macht drei Euro.', 'Kann ich hier mit Karte zahlen?', 'Nein, heute bitte nur bar.'],
      questions:[
        ['Kostet die Fahrkarte drei Euro?', 'Ja, sie kostet drei Euro.', 'Nein, sie kostet zwei Euro.', 'Nein, sie kostet vier Euro.'],
        ['Kann man heute mit Karte zahlen?', 'Nein, heute geht es nur bar.', 'Ja, heute geht es mit Karte.', 'Ja, aber nur am Abend.']
      ] },
    { title:'Auf der Fähre', tip:'Listen for the difference between a correction and agreement.', art:6,
      lines:['Anton, bist du nicht müde?', 'Doch, ich bin sehr müde.', 'Hast du auch Hunger?', 'Nein, aber ich habe Durst. Ich möchte Wasser.'],
      questions:[
        ['Ist Anton nicht müde?', 'Doch, er ist sehr müde.', 'Nein, er ist noch wach und fit.', 'Nein, er ist nur hungrig.'],
        ['Hat Anton Hunger?', 'Nein, er hat Durst.', 'Ja, er möchte Brot.', 'Ja, er möchte Kuchen.']
      ] }
  ]
};
