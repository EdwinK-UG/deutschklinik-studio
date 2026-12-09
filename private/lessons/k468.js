/* Kapitel 68 (C1). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 468,
 "level": "C1",
 "group": "Nebensätze",
 "title": "Wer handelt in der Infinitivgruppe?",
 "kicker": "Sie bat ihn, sie abzuholen.",
 "intro": "Bei vielen Verben ist nicht das Subjekt, sondern das Objekt des Hauptsatzes das mitgedachte Subjekt der Infinitivgruppe. Das Subjekt des Hauptsatzes kann dann als Objekt wiederkommen.",
 "hero": "Lena bat ihren Bruder, sie am Bahnhof abzuholen – und er versprach ihr, pünktlich zu sein.",
 "scene": {
  "kind": "token-path",
  "bubble": "Lena bat Kato, *sie* abzuholen.",
  "label": "Kato holt ab, Lena wird abgeholt.",
  "alt": "Lena bat Kato, sie abzuholen. Kato holt ab, Lena wird abgeholt.",
  "tokens": [
   "Lena",
   "bat Kato,",
   "sie",
   "abzuholen"
  ]
 },
 "understand": [
  {
   "type": "grid",
   "title": "Wer ist das mitgedachte Subjekt?",
   "head": [
    "Bezug",
    "typische Verben",
    "Beispiel"
   ],
   "rows": [
    [
     "Subjekt des Hauptsatzes",
     "versprechen, beschließen, behaupten, gestehen, zugeben, drohen, sich weigern",
     "{n:Kato} versprach seiner Schwester, sie anzurufen. (Kato ruft an.)"
    ],
    [
     "Objekt des Hauptsatzes",
     "bitten, auffordern, erinnern an, raten, empfehlen, erlauben, verbieten, warnen vor, zurufen",
     "Kato bat {a:seine Schwester}, ihn anzurufen. (Die Schwester ruft an.)"
    ]
   ],
   "foot": "Bei Objektbezug kommt das Subjekt des Hauptsatzes oft als Objekt in der Infinitivgruppe wieder: Kato bat sie, {a:ihn} anzurufen (ihn = Kato). Achtung bei versprechen: Trotz Dativobjekt handelt das Subjekt.",
   "scene": {
    "kind": "token-path",
    "bubble": "Lena bat Kato, *sie* abzuholen.",
    "label": "Kato holt ab, Lena wird abgeholt.",
    "alt": "Lena bat Kato, sie abzuholen. Kato holt ab, Lena wird abgeholt.",
    "tokens": [
     "Lena",
     "bat Kato,",
     "sie",
     "abzuholen"
    ]
   }
  },
  {
   "type": "note",
   "title": "Personalpronomen oder sich?",
   "text": "Das Pronomen in der Infinitivgruppe zeigt, wer gemeint ist. Selin bat ihren Chef, {a:sie} früher gehen zu lassen (sie = Selin). Selin bat ihren Chef, {a:sich} zu beeilen (sich = der Chef, also das mitgedachte Subjekt). Reflexivpronomen beziehen sich immer auf das mitgedachte Subjekt, Personalpronomen auf eine andere Person."
  },
  {
   "type": "note",
   "title": "Wann bleibt nur der dass-Satz?",
   "text": "Eine Infinitivgruppe geht nur, wenn das Subjekt des dass-Satzes im Hauptsatz schon als Subjekt oder als Objekt vorkommt. Tritt eine dritte Person auf, bleibt der dass-Satz: Selin bat ihren Chef, dass ihre Kollegin sie vertritt. Auch Verben wie mitteilen oder informieren schließen normalerweise einen dass-Satz an: Sie teilte uns mit, dass sie umzieht."
  },
  {
   "type": "merk",
   "text": "Zur Wiederholung: gleiches Subjekt → Infinitiv mit zu möglich; Vorzeitigkeit → Infinitiv Perfekt: Sie gab zu, den Termin vergessen zu haben. Im dass-Satz steht das konjugierte Verb am Ende, in der Infinitivgruppe kommt zu unmittelbar vor das letzte Verb (trennbar: zwischen Präfix und Stamm)."
  }
 ],
 "examples": [
  "Der Trainer forderte {a:uns} auf, langsamer {e:zu laufen}.",
  "{n:Wir} versprachen dem Trainer, langsamer {e:zu laufen}.",
  "Sie erinnerte {a:ihn} daran, {a:sie} vom Training {e:abzuholen}.",
  "Er gestand ihr, die Karten {e:vergessen zu haben}."
 ],
 "exercises": [
  {
   "id": "ga68-u7",
   "type": "select",
   "title": "Wer tut es?",
   "instr": "Lies den Satz und beantworte die Frage: Wer führt die Handlung in der Infinitivgruppe aus?",
   "source": {
    "chapter": 68,
    "exercise": "6"
   },
   "items": [
    {
     "q": "Mehdi versprach Lena, pünktlich zu sein. Wer soll pünktlich sein?",
     "options": [
      "Mehdi",
      "Lena"
     ],
     "ok": [
      "Mehdi"
     ]
    },
    {
     "q": "Mehdi bat Lena, pünktlich zu sein. Wer soll pünktlich sein?",
     "options": [
      "Mehdi",
      "Lena"
     ],
     "ok": [
      "Lena"
     ]
    },
    {
     "q": "Die Ärztin riet Kato, mehr zu schlafen. Wer soll mehr schlafen?",
     "options": [
      "die Ärztin",
      "Kato"
     ],
     "ok": [
      "Kato"
     ]
    },
    {
     "q": "Kato drohte seinem Bruder, das Geheimnis zu verraten. Wer verrät vielleicht das Geheimnis?",
     "options": [
      "Kato",
      "sein Bruder"
     ],
     "ok": [
      "Kato"
     ]
    },
    {
     "q": "Selin bat ihren Chef, sie früher gehen zu lassen. Wer lässt jemanden gehen?",
     "options": [
      "Selin",
      "ihr Chef"
     ],
     "ok": [
      "ihr Chef"
     ]
    },
    {
     "q": "Selin bat ihren Chef, sich zu beeilen. Wer soll sich beeilen?",
     "options": [
      "Selin",
      "ihr Chef"
     ],
     "ok": [
      "ihr Chef"
     ]
    },
    {
     "q": "Jonas gestand seiner Mutter, die Vase zerbrochen zu haben. Wer hat die Vase zerbrochen?",
     "options": [
      "Jonas",
      "seine Mutter"
     ],
     "ok": [
      "Jonas"
     ]
    },
    {
     "q": "Amara erlaubte ihrer Nachbarin, ihren Parkplatz zu nutzen. Wer darf den Parkplatz nutzen?",
     "options": [
      "Amara",
      "ihre Nachbarin"
     ],
     "ok": [
      "ihre Nachbarin"
     ]
    }
   ]
  },
  {
   "id": "ga68-u6",
   "type": "type",
   "title": "WG-Leben: wer macht was?",
   "instr": "Forme den dass-Satz in eine Infinitivgruppe mit zu um. Achte darauf, wer handelt, und wähle das richtige Pronomen.",
   "commas": true,
   "source": {
    "chapter": 68,
    "exercise": "6"
   },
   "items": [
    {
     "q": "Kato gab zu, dass er den letzten Joghurt gegessen hat.",
     "pre": "",
     "end": ".",
     "ok": [
      "Kato gab zu, den letzten Joghurt gegessen zu haben.",
      "Kato gab zu den letzten Joghurt gegessen zu haben."
     ]
    },
    {
     "q": "Lena erinnerte Tomasz daran, dass er sie zum Bahnhof fährt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Lena erinnerte Tomasz daran, sie zum Bahnhof zu fahren."
     ]
    },
    {
     "q": "Mehdi versprach seinen Mitbewohnern, dass er am Samstag das Bad putzt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Mehdi versprach seinen Mitbewohnern, am Samstag das Bad zu putzen.",
      "Mehdi versprach seinen Mitbewohnern, das Bad am Samstag zu putzen.",
      "Mehdi versprach seinen Mitbewohnern am Samstag das Bad zu putzen.",
      "Mehdi versprach seinen Mitbewohnern das Bad am Samstag zu putzen."
     ]
    },
    {
     "q": "Selin bat Jonas, dass er ihr beim Umzug hilft.",
     "pre": "",
     "end": ".",
     "ok": [
      "Selin bat Jonas, ihr beim Umzug zu helfen.",
      "Selin bat Jonas ihr beim Umzug zu helfen."
     ]
    },
    {
     "q": "Amara forderte ihre Mitbewohner auf, dass sie sie nachts nicht wecken.",
     "pre": "",
     "end": ".",
     "ok": [
      "Amara forderte ihre Mitbewohner auf, sie nachts nicht zu wecken.",
      "Amara forderte ihre Mitbewohner auf sie nachts nicht zu wecken."
     ]
    },
    {
     "q": "Die WG beschloss nach langer Diskussion, dass sie einen Putzplan einführt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die WG beschloss nach langer Diskussion, einen Putzplan einzuführen.",
      "Die WG beschloss nach langer Diskussion einen Putzplan einzuführen."
     ]
    },
    {
     "q": "Tomasz rief Lena aus dem Flur zu, dass sie ihm die Tür aufhält.",
     "pre": "",
     "end": ".",
     "ok": [
      "Tomasz rief Lena aus dem Flur zu, ihm die Tür aufzuhalten.",
      "Tomasz rief Lena aus dem Flur zu ihm die Tür aufzuhalten."
     ]
    },
    {
     "q": "Jonas behauptete später, dass er den Putzplan nie gesehen hat.",
     "pre": "",
     "end": ".",
     "ok": [
      "Jonas behauptete später, den Putzplan nie gesehen zu haben.",
      "Jonas behauptete später den Putzplan nie gesehen zu haben."
     ]
    },
    {
     "q": "Wanjiru erlaubte Kato, dass er ihr Fahrrad benutzt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wanjiru erlaubte Kato, ihr Fahrrad zu benutzen.",
      "Wanjiru erlaubte Kato ihr Fahrrad zu benutzen."
     ]
    },
    {
     "q": "Die Vermieterin warnte die Mieter davor, dass sie die Heizung ganz abdrehen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Vermieterin warnte die Mieter davor, die Heizung ganz abzudrehen."
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Bitten, versprechen, erinnern",
  "intro": "Forme den Satz mündlich um. Achte auf das Pronomen.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "phone",
      "Amara bat Tomasz:"
     ],
     [
      "e",
      "",
      "Er soll sie anrufen."
     ]
    ],
    "say": "Amara bat Tomasz, {a:sie} {e:anzurufen}."
   },
   {
    "cue": [
     [
      "x",
      "handshake",
      "Tomasz versprach Amara:"
     ],
     [
      "e",
      "",
      "Er ruft sie an."
     ]
    ],
    "say": "Tomasz versprach Amara, {a:sie} {e:anzurufen}."
   },
   {
    "cue": [
     [
      "x",
      "bell",
      "Lena erinnerte Kato daran:"
     ],
     [
      "e",
      "",
      "Er soll ihr die Schlüssel geben."
     ]
    ],
    "say": "Lena erinnerte Kato daran, {d:ihr} die Schlüssel {e:zu geben}."
   },
   {
    "cue": [
     [
      "x",
      "stethoscope",
      "Der Arzt riet Mehdi:"
     ],
     [
      "e",
      "",
      "Er soll sich mehr bewegen."
     ]
    ],
    "say": "Der Arzt riet Mehdi, {a:sich} mehr {e:zu bewegen}."
   },
   {
    "cue": [
     [
      "x",
      "message-square",
      "Selin gab zu:"
     ],
     [
      "e",
      "",
      "Sie hat die Nachricht gelöscht."
     ]
    ],
    "say": "Selin gab zu, die Nachricht {e:gelöscht zu haben}."
   },
   {
    "cue": [
     [
      "x",
      "ban",
      "Die Lehrerin verbot den Kindern:"
     ],
     [
      "e",
      "",
      "Sie sollen sie nicht stören."
     ]
    ],
    "say": "Die Lehrerin verbot den Kindern, {a:sie} {e:zu stören}."
   },
   {
    "cue": [
     [
      "x",
      "users",
      "Jonas bat seine Chefin:"
     ],
     [
      "e",
      "",
      "Ein Kollege soll ihn vertreten."
     ]
    ],
    "say": "Jonas bat seine Chefin, {e:dass} ein Kollege ihn {v:vertritt}."
   }
  ]
 },
 "source": {
  "chapter": 68,
  "partners": []
 },
 "exercisePaging": true
});
