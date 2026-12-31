window.LivStories[17] = {
  readings: [
    { title:'Wo ist Anton?', focus:'ihn · ihm', tip:'Anton is the same person in both lines. The verb decides between *ihn* and *ihm*.',
      shot:'haus | huber:talk@330,500; anton:shrug@700,500',
      lines:['Der Chor wartet. Anton ist noch nicht da.', 'Ich rufe ihn an.', 'Er findet den Eingang nicht.', 'Ich helfe ihm und zeige ihm den Weg.'],
      right:2, check:['*Ich rufe ihn an*, but *ich helfe* …', 'ihn', 'er', 'ihm'],
      why:['*Ihn* fits *anrufen* and *sehen*. *Helfen* wants the other one.', '*Er* is the one who does something.', ''] },
    { title:'In der ersten Reihe', focus:'sie · ihr', tip:'Follow Lena through sehen and winken. Which pronoun changes?',
      shot:'buehne | anton:idle@300,500; lena:idle@700,480',
      lines:['Lena sitzt in der ersten Reihe.', 'Anton sieht sie.', 'Er winkt ihr.', 'Lena lacht und winkt zurück.'],
      right:2, en:true, check:['Do Lena and Anton know each other?', 'No, they’ve never met.', 'We can’t tell.', 'Yes, they wave to each other.'],
      why:['He waves and she waves back.', 'Look at the last line: *winkt zurück*.', ''] },
    { title:'Ein Mikrofon fehlt', focus:'das Mikrofon · es', tip:'Match *es* to a noun with *das*. Look back to the first line.',
      shot:'buehne | lena:ask@330,480; klavier@700,470,220',
      lines:['Wo ist das Mikrofon?', 'Ich brauche es für mein Lied.', 'Lena findet es auf dem Klavier.', 'Sie gibt es mir. Jetzt geht es los!'],
      right:1, check:['You need the chair. What do you say?', 'Ich brauche er.', 'Ich brauche ihn.', 'Ich brauche es.'],
      why:['*Er* turns into *ihn* after *ich brauche*.', '', '*Es* is for *das* words. It’s *der Stuhl*.'] },
    { title:'Die Probe', focus:'mich · dich · mir · dir', tip:'The speaker changes after the question. Listen for the pair that goes with hören.',
      shot:'buehne | anton:talk@300,500; lena:idle@740,480',
      lines:['Hörst du mich, Lena?', 'Ja, Anton, ich höre dich gut!', 'Hilfst du mir mit dem Mikrofon?', 'Klar, ich helfe dir!'],
      right:1, check:['Your friend calls you on the phone. What do you ask?', 'Hörst du ich?', 'Hörst du mich?', 'Hörst du mir?'],
      why:['*Ich* is the one who does something.', '', '*Mir* goes with *helfen*. *Hören* wants *mich*.'] },
    { title:'Ganz hinten', focus:'ich sehe euch · ich helfe euch', tip:'Compare *Ich sehe euch* with *Ich helfe euch*. Who is being addressed?',
      shot:'halle | anton:wave@520,500',
      lines:['Hallo, ihr zwei! Ich sehe euch!', 'Warum steht ihr ganz hinten?', 'Sucht ihr noch zwei Plätze?', 'Ich helfe euch. Hier vorne ist noch Platz.'],
      right:0, en:true, check:['*Euch*: how many people does Anton talk to?', 'More than one', 'Just one', 'Nobody'],
      why:['', 'One person would be *dich* or *dir*.', 'Look at line one: *ihr zwei*.'] },
    { title:'Das Lied für zwei', focus:'mit dir · ohne dich', tip:'Listen for the pronoun change when the singers go from apart to together.',
      shot:'buehne | anton:sing@520,500; note@740,230,90~bob',
      lines:['Lena, wo bist du?', 'Ohne dich singe ich nicht.', 'Da bist du ja! Jetzt sind wir zwei.', 'Mit dir singe ich gern!'],
      right:0, check:['*Mit* wants *dir*. What does *ohne* want?', 'dich', 'dir', 'du'],
      why:['', '*Dir* goes with *mit*.', '*Du* is the one who does something.'] },
    { title:'Besuch beim Chor', focus:'Sie · Ihnen', tip:'Look at *Sie* and *Ihnen*. Why do they start with a big letter?',
      shot:'halle | anton:talk@300,500; huber:joy@700,500',
      lines:['Guten Abend, Frau Huber!', 'Schön, Sie zu sehen.', 'Wie geht es Ihnen?', 'Hier ist Ihr Platz. Ich zeige Ihnen auch das Programm.'],
      right:0, en:true, check:['*Sie* and *Ihnen* have a big first letter. Why?', 'It’s the polite *you*.', 'It’s a name.', 'It’s the first word of the sentence.'],
      why:['', 'The name is *Frau Huber*.', 'Look at line three: *Ihnen* comes at the end.'] }
  ],
  listening: [
    { title:'Vor dem Konzert', tip:'Separate the caller from the person who shows the way.', art:1, clue:[[0,1],[3,3]],
      shot:'haus | anton:idle@520,500',
      lines:['Anton steht vor der Schule.', 'Lena ruft ihn an.', 'Er sucht den Eingang zum Konzert.', 'Frau Huber sieht ihn und hilft ihm.'],
      questions:[
        ['Wer ruft Anton an?', 'Lena ruft ihn an.', 'Frau Huber ruft ihn an.', 'Max ruft ihn an.'],
        ['Wer hilft Anton?', 'Frau Huber hilft ihm.', 'Lena hilft ihm.', 'Max hilft ihm.']
      ] },
    { title:'Auf der Bühne', tip:'Follow es from its hiding place to the singer.', art:3, clue:[[0,1],[2,2]],
      shot:'buehne | max:idle@330,430; klavier@700,470,220',
      lines:['Das Mikrofon liegt unter dem Stuhl.', 'Max findet es.', 'Er gibt es Lena.', 'Sie singt das erste Lied. Alle hören sie gut.'],
      questions:[
        ['Wo findet Max das Mikrofon?', 'Er findet es unter dem Stuhl.', 'Er findet es auf dem Klavier.', 'Er findet es im Flur.'],
        ['Wem gibt Max das Mikrofon?', 'Er gibt es Lena.', 'Er gibt es Anton.', 'Er gibt es Frau Huber.']
      ] },
    { title:'Das letzte Lied', tip:'Listen for who joins Anton and what happens after the song.', art:6, clue:[[0,0],[2,3]],
      shot:'buehne | anton:sing@520,500; note@740,230,90~bob',
      lines:['Anton singt das letzte Lied mit Mia.', 'Lena sitzt im Publikum.', 'Nach dem Lied sieht Anton sie.', 'Er winkt ihr. Mia winkt ihr auch.'],
      questions:[
        ['Mit wem singt Anton?', 'Er singt mit Mia.', 'Er singt mit Lena.', 'Er singt mit Max.'],
        ['Wem winken Anton und Mia?', 'Sie winken Lena.', 'Sie winken Max.', 'Sie winken Frau Huber.']
      ] }
  ]
};
