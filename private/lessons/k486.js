/* Kapitel 86 (C1). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 486,
 "level": "C1",
 "group": "Sätze umformen",
 "title": "Bedingung, Zweck, Mittel und Vergleich ausdrücken",
 "kicker": "Bei Regen fällt das Training aus.",
 "intro": "Wie drückt man aus, unter welcher Bedingung, zu welchem Zweck, auf welche Weise oder statt was etwas geschieht? Du lernst die Präpositionen, Konnektoren und Adverbien dazu und formst zwischen Nominalstil und Nebensatz um.",
 "hero": "Indem Tomasz jeden Abend zehn Minuten liest, hat er sein Deutsch stark verbessert.",
 "scene": {
  "kind": "conditional",
  "bubble": "*Bei* Regen … → *Wenn* es regnet, …",
  "label": "Bedingung, Zweck, Methode, Vergleich",
  "alt": "Bei Regen wird zu: Wenn es regnet."
 },
 "understand": [
  {
   "type": "cards",
   "title": "Eine Bedingung, vier Formen",
   "items": [
    {
     "t": "Präposition",
     "icon": "box",
     "s": "nominal",
     "ex": "{e:Bei} Regen fällt das Training aus."
    },
    {
     "t": "Konnektor + Nebensatz",
     "icon": "git-branch",
     "s": "Verb am Ende",
     "ex": "{e:Wenn} es {t:regnet}, fällt das Training aus."
    },
    {
     "t": "Konnektor + Hauptsatz",
     "icon": "plus",
     "s": "vorausgesetzt / es sei denn",
     "ex": "{e:Vorausgesetzt}, es {v:bleibt} trocken, findet das Training statt."
    },
    {
     "t": "Adverb im Hauptsatz",
     "icon": "link",
     "s": "Position 1 oder 3",
     "ex": "Es darf nicht regnen. {e:Sonst} {v:fällt} das Training aus."
    }
   ],
   "foot": "Die Formen sind nicht völlig gleichwertig: Der Nominalstil ist knapp und sachlich und deshalb typisch für Fachtexte, Verwaltung und Wissenschaft; im Gespräch sind Nebensätze üblicher.",
   "scene": {
    "kind": "rain",
    "bubble": "*Bei* Regen fällt das Training aus.",
    "label": "Bedingung",
    "alt": "Regen über einem Sportplatz."
   }
  },
  {
   "type": "grid",
   "title": "Die Wörter nach Bedeutung",
   "head": [
    "Bedeutung",
    "Präposition",
    "Konnektor mit Nebensatz",
    "Adverb im Hauptsatz (Pos. 1 oder 3)",
    "Konnektor mit Hauptsatz (Pos. 0)"
   ],
   "rows": [
    [
     "konditional: Bedingung",
     "bei (+ Dativ), im Falle (+ Genitiv)",
     "wenn, falls, sofern; Nebensatz ohne Konnektor mit dem Verb vorn",
     "sonst, andernfalls (= wenn nicht)",
     "es sei denn (Bedeutung: wenn nicht), vorausgesetzt"
    ],
    [
     "final: Ziel, Zweck",
     "zu (+ Dativ), zwecks (+ Genitiv), für (+ Akkusativ) – nur mit Verbalnomen (von einem Verb abgeleitet)",
     "damit, um … zu",
     "dazu, dafür",
     "–"
    ],
    [
     "modal: Art und Weise, Methode",
     "mit (+ Dativ), mittels, mithilfe (+ Genitiv)",
     "indem",
     "so, auf diese Weise, damit, dadurch",
     "–"
    ],
    [
     "modal: Mittel, Instrument",
     "durch (+ Akkusativ)",
     "dadurch dass, wodurch",
     "dadurch",
     "–"
    ],
    [
     "Alternative",
     "(an)statt (+ Genitiv)",
     "anstatt … zu oder statt … zu; anstatt dass oder statt dass",
     "stattdessen",
     "–"
    ],
    [
     "fehlende Handlung",
     "ohne (+ Akkusativ)",
     "ohne dass, ohne … zu",
     "–",
     "–"
    ],
    [
     "Vergleich",
     "nach, gemäß, entsprechend (+ Dativ)",
     "wie",
     "so, genauso",
     "–"
    ]
   ],
   "foot": "Weitere Nebensatzkonnektoren: Kapitel 65, 66 und 69."
  },
  {
   "type": "grid",
   "title": "Beispiele aus einem Kochkurs",
   "head": [
    "Bedeutung",
    "nominal",
    "Nebensatz oder Hauptsatz"
   ],
   "rows": [
    [
     "Bedingung",
     "{e:Im Falle} einer Allergie bitte Bescheid geben.",
     "{e:Falls} du eine Allergie hast, gib bitte Bescheid. / {e:Hast} du eine Allergie, gib bitte Bescheid."
    ],
    [
     "Bedingung (wenn nicht)",
     "–",
     "Wir fangen pünktlich an, {e:es sei denn}, jemand fehlt noch. / Komm pünktlich, {e:sonst} verpasst du die Einführung."
    ],
    [
     "Zweck",
     "{e:Zum} Schneiden der Zwiebeln nimmt man ein scharfes Messer.",
     "{e:Um} die Zwiebeln {e:zu} schneiden, nimmt man ein scharfes Messer."
    ],
    [
     "Methode",
     "{e:Mit} einem Trick schälst du Knoblauch in Sekunden.",
     "{e:Indem} du die Zehe kurz andrückst, löst sich die Schale."
    ],
    [
     "Mittel",
     "{e:Durch} langsames Rühren wird die Soße cremig.",
     "{e:Dadurch, dass} man langsam rührt, wird die Soße cremig. / Man rührt langsam, {e:wodurch} die Soße cremig wird."
    ],
    [
     "Alternative",
     "{e:Statt} Butter kannst du Öl nehmen.",
     "{e:Anstatt} Butter {e:zu} nehmen, kannst du Öl nehmen. / Nimm keine Butter, {e:stattdessen} Öl."
    ],
    [
     "fehlende Handlung",
     "{e:Ohne} Probieren würze ich nie nach.",
     "Ich würze nie nach, {e:ohne} vorher {e:zu} probieren. / Er würzt, {e:ohne dass} jemand es merkt."
    ],
    [
     "Vergleich",
     "{e:Gemäß} dem Rezept braucht der Teig eine Stunde.",
     "{e:Wie} es im Rezept steht, braucht der Teig eine Stunde. Ich mache es {e:genauso}."
    ]
   ]
  },
  {
   "type": "note",
   "title": "Worauf du achten musst",
   "text": "Die finalen Präpositionen {e:zu}, {e:zwecks} und {e:für} stehen nur mit Nomen, die aus einem Verb abgeleitet sind: zur Erholung (sich erholen), zwecks Überprüfung (überprüfen), für die Anmeldung (sich anmelden). – {e:um … zu} geht nur bei gleichem Subjekt, sonst {e:damit}. – {e:sonst} und {e:andernfalls} bedeuten „wenn nicht“ und stehen im Hauptsatz mit Inversion; {e:es sei denn} bedeutet ebenfalls „wenn nicht“, danach folgt ein Hauptsatz. – Bei {e:dadurch dass} kann zwischen den beiden Teilen ein Komma stehen (dadurch, dass)."
  },
  {
   "type": "merk",
   "text": "Bedingung: {v:bei / wenn / sonst}. Zweck: {v:zu / um … zu / damit}. Methode: {v:mit / indem / so}. Mittel: {v:durch / dadurch dass}. Alternative: {v:statt / anstatt … zu / stattdessen}. Ohne: {v:ohne / ohne dass}. Vergleich: {v:gemäß / wie / genauso}."
  }
 ],
 "examples": [
  "{e:Sofern} das Wetter mitspielt, grillen wir am Samstag.",
  "{e:Zwecks} Überprüfung Ihrer Daten senden wir Ihnen einen Code.",
  "Lena hat den Schrank aufgebaut, {e:ohne} die Anleitung {e:zu} lesen.",
  "{e:Mithilfe} einer Übersetzungs-App verständigte sich Kato auf dem Markt.",
  "Meld dich bis Freitag an, {e:andernfalls} verfällt dein Platz.",
  "{e:Entsprechend} den neuen Regeln darf man im Park nicht mehr grillen."
 ],
 "exercises": [
  {
   "id": "ga86-u1",
   "type": "choice",
   "title": "Smartphone und Apps: der passende Konnektor",
   "instr": "Wähle das Wort, das grammatisch und inhaltlich passt.",
   "source": {
    "chapter": 86,
    "exercise": "1"
   },
   "items": [
    "Bedingung: ((Bei|Falls|Sonst)) einem Akkuausfall ist das Handy nutzlos.",
    "Bedingung: ((Wenn|Bei|Es sei denn)) der Akku leer ist, ist das Handy nutzlos.",
    "Bedingung: Das Handy funktioniert zuverlässig, ((es sei denn|bei|wenn)), der Akku ist leer.",
    "Bedingung: ((Falls|Sonst|Bei)) du kein Netz hast, kannst du die Karte offline speichern.",
    "Bedingung: Speichere die Karte offline, ((sonst|falls|es sei denn)) findest du ohne Netz den Weg nicht.",
    "Bedingung: ((Hast|Wenn|Falls)) du kein Netz, kannst du die gespeicherte Karte nutzen.",
    "Zweck: Man sollte regelmäßig Updates installieren, ((damit|zur|um)) das Gerät sicher bleibt.",
    "Zweck: ((Zum|Damit|Um)) Schutz vor Viren sollte man regelmäßig Updates installieren.",
    "Zweck: ((Um|Damit|Zum)) Speicherplatz zu sparen, lösche ich alte Videos.",
    "Methode: ((Indem|Durch|Dadurch)) man Fotos in die Cloud lädt, schafft man Platz auf dem Handy.",
    "Mittel: Viele laden ihre Fotos in die Cloud. ((Dadurch|Durch|Indem)) schaffen sie Platz auf dem Handy.",
    "Mittel: ((Durch|Dadurch|Indem)) das Hochladen in die Cloud schafft man Platz auf dem Handy.",
    "Methode: ((Mit|So|Indem)) einer Sprachlern-App habe ich jeden Tag zehn Minuten geübt.",
    "Methode: Ich habe jeden Tag zehn Minuten mit der App geübt. ((So|Mit|Indem)) habe ich viele Wörter gelernt.",
    "Mittel: Ich habe jeden Tag geübt, ((wodurch|durch|dadurch)) ich viele Wörter gelernt habe.",
    "Alternative: ((Anstatt dass|Anstatt|Stattdessen)) ich das kaputte Display teuer reparieren lasse, kaufe ich ein gebrauchtes Handy.",
    "Alternative: Ich lasse das Display nicht reparieren. ((Stattdessen|Anstatt|Anstatt dass)) kaufe ich ein gebrauchtes Handy.",
    "Alternative: ((Anstatt|Stattdessen|Anstatt dass)) einer teuren Reparatur kaufe ich ein gebrauchtes Handy.",
    "Fehlende Handlung: ((Ohne|Ohne dass)) die Anleitung meiner Schwester hätte ich das Backup nie geschafft.",
    "Fehlende Handlung: Meine Schwester hat mir geholfen, ((ohne dass|ohne)) ich sie lange bitten musste.",
    "Vergleich: Ich richte die App ein, ((wie|gemäß|genauso)) es im Handbuch steht.",
    "Vergleich: Ich richte die App ((gemäß|wie|genauso)) den Hinweisen im Handbuch ein.",
    "Vergleich: Im Handbuch steht, wie man die App einrichtet. ((Genauso|Gemäß|Wie)) habe ich es gemacht."
   ],
   "perGap": true
  },
  {
   "id": "ga86-u2",
   "type": "type",
   "title": "Fotografieren lernen: Nebensätze bilden",
   "commas": true,
   "instr": "Forme den markierten Ausdruck in einen Nebensatz oder Infinitivsatz um. Die Angabe in Klammern hilft. Schreib nur den neuen Satzteil.",
   "source": {
    "chapter": 86,
    "exercise": "2"
   },
   "items": [
    {
     "q": "[Durch das Ausprobieren verschiedener Einstellungen] lernt man am besten fotografieren. (ausprobieren)",
     "pre": "",
     "end": ", lernt man am besten fotografieren.",
     "ok": [
      "Dadurch, dass man verschiedene Einstellungen ausprobiert",
      "Dadurch dass man verschiedene Einstellungen ausprobiert",
      "Indem man verschiedene Einstellungen ausprobiert"
     ]
    },
    {
     "q": "[Für gute Fotos] braucht man vor allem gutes Licht. (machen)",
     "pre": "",
     "end": ", braucht man vor allem gutes Licht.",
     "ok": [
      "Um gute Fotos zu machen",
      "Um gute Fotos machen zu können",
      "Damit man gute Fotos machen kann"
     ]
    },
    {
     "q": "[Bei schwachem Licht] ist ein Stativ sehr hilfreich. (schwach sein)",
     "pre": "",
     "end": ", ist ein Stativ sehr hilfreich.",
     "ok": [
      "Wenn das Licht schwach ist",
      "Falls das Licht schwach ist",
      "Sofern das Licht schwach ist",
      "Ist das Licht schwach"
     ]
    },
    {
     "q": "[Statt einer teuren Kamera] kann man auch ein gutes Smartphone verwenden. (kaufen)",
     "pre": "",
     "end": ", kann man auch ein gutes Smartphone verwenden.",
     "ok": [
      "Anstatt eine teure Kamera zu kaufen",
      "Statt eine teure Kamera zu kaufen",
      "Anstatt dass man eine teure Kamera kauft",
      "Statt dass man eine teure Kamera kauft"
     ]
    },
    {
     "q": "Ich bearbeite die Bilder [entsprechend den Tipps meiner Fotolehrerin]. (wie · zeigen)",
     "pre": "Ich bearbeite die Bilder,",
     "end": ".",
     "ok": [
      "wie es mir meine Fotolehrerin gezeigt hat",
      "wie meine Fotolehrerin es mir gezeigt hat",
      "wie es meine Fotolehrerin mir gezeigt hat",
      "wie mir meine Fotolehrerin es gezeigt hat",
      "wie mir meine Fotolehrerin gezeigt hat",
      "wie meine Fotolehrerin mir gezeigt hat",
      "wie meine Fotolehrerin es gezeigt hat",
      "wie es meine Fotolehrerin gezeigt hat",
      "wie meine Fotolehrerin es mir zeigt",
      "wie es mir meine Fotolehrerin zeigt",
      "wie meine Fotolehrerin gezeigt hat"
     ]
    }
   ]
  },
  {
   "id": "ga86-u3",
   "type": "type",
   "title": "Schwimmen: markierte Teile als Nebensatz",
   "commas": true,
   "instr": "Forme den markierten Teil in einen Nebensatz oder Infinitivsatz um. Schreib nur den neuen Satzteil.",
   "source": {
    "chapter": 86,
    "exercise": "3"
   },
   "items": [
    {
     "q": "[Mithilfe von Schwimmen] halte ich meinen Rücken gesund.",
     "pre": "",
     "end": ", halte ich meinen Rücken gesund.",
     "ok": [
      "Indem ich schwimme",
      "Dadurch dass ich schwimme",
      "Dadurch, dass ich schwimme",
      "Indem ich schwimmen gehe",
      "Dadurch dass ich schwimmen gehe",
      "Dadurch, dass ich schwimmen gehe"
     ]
    },
    {
     "q": "Ich gehe jeden Mittwoch ins Hallenbad, [es sei denn, das Becken ist gesperrt].",
     "pre": "Ich gehe jeden Mittwoch ins Hallenbad,",
     "end": ".",
     "ok": [
      "wenn das Becken nicht gesperrt ist",
      "falls das Becken nicht gesperrt ist",
      "sofern das Becken nicht gesperrt ist",
      "außer wenn das Becken gesperrt ist"
     ]
    },
    {
     "q": "[Durch mein regelmäßiges Training] kann ich inzwischen 2000 Meter am Stück schwimmen. (Mittel)",
     "pre": "",
     "end": ", kann ich inzwischen 2000 Meter am Stück schwimmen.",
     "ok": [
      "Dadurch dass ich regelmäßig trainiere",
      "Dadurch, dass ich regelmäßig trainiere",
      "Indem ich regelmäßig trainiere"
     ]
    },
    {
     "q": "Meine Freundin geht nicht ins Hallenbad. [Sie schwimmt stattdessen im See.]",
     "pre": "",
     "end": ", schwimmt meine Freundin im See.",
     "ok": [
      "Anstatt ins Hallenbad zu gehen",
      "Statt ins Hallenbad zu gehen",
      "Anstatt dass sie ins Hallenbad geht",
      "Statt dass sie ins Hallenbad geht"
     ]
    },
    {
     "q": "Ich finde, [zum Abschalten] braucht man Bewegung im Wasser.",
     "pre": "Ich finde, man braucht Bewegung im Wasser,",
     "end": ".",
     "ok": [
      "um abzuschalten",
      "um abschalten zu können",
      "damit man abschalten kann"
     ]
    }
   ]
  },
  {
   "id": "ga86-u4",
   "type": "type",
   "title": "Lieferdrohnen: mit der angegebenen Präposition",
   "commas": true,
   "instr": "Forme den markierten Nebensatz mit der Präposition in Klammern um. Schreib nur den neuen Ausdruck.",
   "source": {
    "chapter": 86,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Pakete könnten schneller zugestellt werden, [dadurch dass ferngesteuerte Drohnen eingesetzt werden]. (mithilfe)",
     "pre": "Pakete könnten",
     "end": "schneller zugestellt werden.",
     "ok": [
      "mithilfe ferngesteuerter Drohnen",
      "mit Hilfe ferngesteuerter Drohnen",
      "mithilfe von ferngesteuerten Drohnen",
      "mit Hilfe von ferngesteuerten Drohnen"
     ]
    },
    {
     "q": "[Falls es häufiger zu Abstürzen von Drohnen kommt], werden die Anwohner protestieren. (im Falle)",
     "pre": "",
     "end": "werden die Anwohner protestieren.",
     "ok": [
      "Im Falle häufigerer Abstürze von Drohnen",
      "Im Falle häufigerer Drohnenabstürze",
      "Im Fall häufigerer Abstürze von Drohnen",
      "Im Fall häufigerer Drohnenabstürze"
     ]
    },
    {
     "q": "[Um die Akzeptanz von Lieferdrohnen zu erhöhen], müssen die Firmen leise Modelle entwickeln. (zwecks)",
     "pre": "",
     "end": "müssen die Firmen leise Modelle entwickeln.",
     "ok": [
      "Zwecks Erhöhung der Akzeptanz von Lieferdrohnen",
      "Zwecks der Erhöhung der Akzeptanz von Lieferdrohnen",
      "Zwecks einer Erhöhung der Akzeptanz von Lieferdrohnen"
     ]
    },
    {
     "q": "Drohnen dürfen nicht über Wohngebiete fliegen, [so schreibt es das Luftverkehrsgesetz vor]. (gemäß)",
     "pre": "",
     "end": "dürfen Drohnen nicht über Wohngebiete fliegen.",
     "ok": [
      "Gemäß dem Luftverkehrsgesetz",
      "Gemäß Luftverkehrsgesetz",
      "Dem Luftverkehrsgesetz gemäß"
     ]
    },
    {
     "q": "[Sofern sich die Technik schnell weiterentwickelt], werden Lieferdrohnen bald alltäglich sein. (bei)",
     "pre": "",
     "end": "werden Lieferdrohnen bald alltäglich sein.",
     "ok": [
      "Bei schneller Weiterentwicklung der Technik",
      "Bei einer schnellen Weiterentwicklung der Technik"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Bedingung, Zweck und Methode",
  "intro": "Bilde aus den Kärtchen einen Satz mit dem angegebenen Wort.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "cloud-snow",
      "es schneit"
     ],
     [
      "x",
      "train-front",
      "ich nehme den Zug"
     ],
     [
      "e",
      "",
      "falls"
     ]
    ],
    "say": "{e:Falls} es {t:schneit}, {v:nehme} ich den Zug."
   },
   {
    "cue": [
     [
      "x",
      "alarm-clock",
      "ich stelle zwei Wecker"
     ],
     [
      "x",
      "clock",
      "ich verschlafe nicht"
     ],
     [
      "e",
      "",
      "damit"
     ]
    ],
    "say": "Ich stelle zwei Wecker, {e:damit} ich nicht {t:verschlafe}."
   },
   {
    "cue": [
     [
      "x",
      "languages",
      "ich lerne Vokabeln"
     ],
     [
      "x",
      "music",
      "ich höre Lieder"
     ],
     [
      "e",
      "",
      "indem"
     ]
    ],
    "say": "Ich lerne Vokabeln, {e:indem} ich Lieder {t:höre}."
   },
   {
    "cue": [
     [
      "x",
      "car",
      "Jonas fährt nicht mit dem Auto"
     ],
     [
      "x",
      "bike",
      "er nimmt das Rad"
     ],
     [
      "e",
      "",
      "stattdessen"
     ]
    ],
    "say": "Jonas fährt nicht mit dem Auto, {e:stattdessen} {v:nimmt} er das Rad."
   },
   {
    "cue": [
     [
      "x",
      "door-open",
      "Selin ging hinaus"
     ],
     [
      "x",
      "message-circle",
      "sie sagte nichts"
     ],
     [
      "e",
      "",
      "ohne … zu"
     ]
    ],
    "say": "Selin ging hinaus, {e:ohne} etwas {e:zu} sagen."
   },
   {
    "cue": [
     [
      "x",
      "ticket",
      "beeil dich"
     ],
     [
      "x",
      "x",
      "die Karten sind weg"
     ],
     [
      "e",
      "",
      "sonst"
     ]
    ],
    "say": "Beeil dich, {e:sonst} {v:sind} die Karten weg."
   },
   {
    "cue": [
     [
      "x",
      "dumbbell",
      "zur Erholung"
     ],
     [
      "x",
      "footprints",
      "ich gehe spazieren"
     ],
     [
      "e",
      "",
      "um … zu"
     ]
    ],
    "say": "{e:Um} mich {e:zu} erholen, {v:gehe} ich spazieren."
   }
  ]
 },
 "source": {
  "chapter": 86,
  "partners": []
 },
 "exercisePaging": true
});
