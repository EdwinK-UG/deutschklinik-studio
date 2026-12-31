window.LivStories[11] = {
  readings: [
    { title:'Noch ganz wach', focus:'nicht müde · nicht spät', tip:'Look for *nicht* right before the description it changes.',
      shot:'wartesaal | opa:me@520,490',
      lines:['Opa wartet im Hotel.', 'Es ist noch nicht spät.', 'Bist du müde, Opa?', 'Nein, ich bin nicht müde. Ich bin ganz wach!'],
      right:0, check:['*Ich bin wach.* Now say the opposite.', 'Ich bin nicht wach.', 'Ich bin kein wach.', 'Ich nicht bin wach.'],
      why:['', '*Kein* goes with things. *Wach* isn’t a thing.', '*Nicht* comes after *bin*, right before *wach*.'] },
    { title:'Das falsche Schild', focus:'kein Koffer · keine Tasche', tip:'Follow the change from *ein* to *kein* and from *eine* to *keine*.',
      shot:'wartesaal | opa:scared@520,490',
      lines:['Hier steht eine Tasche mit einem Schild.', 'Auf dem Schild steht „Koffer“.', 'Das ist doch kein Koffer!', 'Und das hier ist keine Tasche. Das ist mein Koffer!'],
      right:1, en:true, check:['What’s funny here?', 'Both are suitcases.', 'The sign is on the wrong bag.', 'Opa can’t read.'],
      why:['One of them is a *Tasche*.', '', 'He can read very well! The sign is wrong.'] },
    { title:'Eine Pause für Opa', focus:'keinen Hunger · keinen Durst', tip:'Listen for the ending *-en* after *haben* with *Hunger* and *Durst*.',
      shot:'cafe | huber:ask@280,470; opa:no@700,490; theke@520,590,95',
      lines:['Opa, möchtest du ein Brötchen?', 'Nein, danke. Ich habe keinen Hunger.', 'Und ein Glas Wasser?', 'Danke, ich habe auch keinen Durst.'],
      right:2, check:['You’re not thirsty. What do you say?', 'Ich habe nicht Durst.', 'Ich habe kein Durst.', 'Ich habe keinen Durst.'],
      why:['With things you say *kein*, not *nicht*.', 'Nearly! *Der Durst* turns into *keinen Durst*.', ''] },
    { title:'In der Jacke', focus:'Geld · kein Geld', tip:'Notice how *kein Geld* repeats as Opa checks each place.',
      shot:'wartesaal | opa:search@520,490',
      lines:['Opa sucht in seiner Jacke.', 'Er findet kein Geld.', 'Im Koffer ist auch kein Geld.', 'Aber unter dem Hut liegt die Geldtasche!'],
      right:0, en:true, check:['How many places does Opa look in?', 'Three', 'One', 'Two'],
      why:['', 'He looks in his jacket first and then he goes on.', 'Jacket, suitcase … and one more.'] },
    { title:'Wo ist Bello?', focus:'nicht im · nicht auf', tip:'Look for *nicht* just before a place that Opa rules out.',
      shot:'stube | opa:search@300,490; koffer@740,560,180',
      lines:['Sitzt Bello im Koffer?', 'Nein, er sitzt nicht im Koffer.', 'Er sitzt auch nicht auf dem Stuhl.', 'Da ist er! Er schläft unter dem Tisch.'],
      right:0, en:true, check:['*Er sitzt nicht im Koffer.* Where does *nicht* stand?', 'Right before the place', 'At the very end', 'At the beginning'],
      why:['', 'At the end comes the place: *im Koffer*.', 'At the beginning is *er*.'] },
    { title:'Die Suche geht weiter', focus:'ich finde ihn nicht', tip:'Watch where *nicht* goes when *ihn* stands for the key.',
      shot:'wartesaal | opa:shrug@330,490; huber:ask@700,500',
      lines:['Opa sucht den Schlüssel.', 'Ich finde ihn nicht!', 'Frau Huber sucht auch. Sie sieht ihn nicht.', 'Da kommt Bello mit dem Schlüssel!'],
      right:1, en:true, check:['Who had the key all the time?', 'Opa', 'The dog', 'Frau Huber'],
      why:['He’s looking for it: *Ich finde ihn nicht!*', '', 'She’s looking for it too.'] },
    { title:'Doch, er ist da!', focus:'kein · nicht · doch', tip:'Listen for the answer that corrects each mistaken guess.',
      shot:'haus | mia:ask@300,430; opa:hold@700,490',
      lines:['Hast du keinen Schlüssel, Opa?', 'Doch, hier ist er!', 'Ist dein Koffer nicht da?', 'Doch, er steht neben mir. Jetzt gehen wir!'],
      right:2, check:['*Hast du keinen Hunger?* But you are hungry! What do you say?', 'Ja!', 'Nein!', 'Doch!'],
      why:['After a *not* question, *ja* isn’t clear. Use the special word.', '*Nein* means you’re really not hungry.', ''] }
  ],
  listening: [
    { title:'Im Hotel', tip:'Listen for how Opa feels and what he orders.', art:3, clue:[[1,1],[3,3]],
      shot:'wartesaal | opa:idle@520,490',
      lines:['Opa ist nicht müde.', 'Er hat auch keinen Hunger.', 'Aber er hat Durst.', 'Er bestellt ein Glas Wasser.'],
      questions:[
        ['Hat Opa Hunger?', 'Nein, er hat keinen Hunger.', 'Ja, er hat großen Hunger.', 'Ja, er möchte ein Brötchen.'],
        ['Was bestellt Opa?', 'Er bestellt ein Glas Wasser.', 'Er bestellt einen Kaffee.', 'Er bestellt eine Suppe.']
      ] },
    { title:'Das Gepäck', tip:'Listen closely to the two places the speaker rules out.', art:5, clue:[[0,1],[3,3]],
      shot:'wartesaal | opa:shrug@330,490; stuhl(blau)@700,565,210',
      lines:['Der Koffer steht nicht an der Tür.', 'Er steht neben dem Tisch.', 'Die Tasche liegt nicht auf dem Tisch.', 'Sie liegt auf dem Stuhl.'],
      questions:[
        ['Steht der Koffer an der Tür?', 'Nein, er steht neben dem Tisch.', 'Ja, er steht an der Tür.', 'Nein, er steht am Fenster.'],
        ['Wo liegt die Tasche?', 'Sie liegt auf dem Stuhl.', 'Sie liegt auf dem Tisch.', 'Sie liegt neben der Tür.']
      ] },
    { title:'Vor dem Aufzug', tip:'Decide which guess Opa corrects and which one he confirms.', art:7, clue:[[1,1],[3,3]],
      shot:'flur | huber:ask@300,470; opa:idle@700,490',
      lines:['Opa, hast du kein Geld?', 'Doch, ich habe noch zehn Euro.', 'Und hast du keinen Schlüssel?', 'Nein, ich habe keinen. Der Schlüssel ist bei Frau Huber.'],
      questions:[
        ['Hat Opa kein Geld?', 'Doch, er hat noch zehn Euro.', 'Nein, er hat kein Geld.', 'Doch, er hat noch zwei Euro.'],
        ['Wer hat den Schlüssel?', 'Frau Huber hat den Schlüssel.', 'Opa hat den Schlüssel.', 'Mia hat den Schlüssel.']
      ] }
  ]
};
