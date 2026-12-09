/* Kapitel Liste 181 (Liste). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 181,
 "level": "Liste",
 "group": "Nachschlagen und trainieren",
 "title": "Satzbau im Überblick: alle Felder auf einen Blick",
 "kicker": "Wir schicken es ihr heute zurück.",
 "intro": "Ein einziges Schema zeigt, wo jeder Satzteil im Aussagesatz neutral steht – vom Subjekt bis zum Verbteil am Ende. Nutze es zum Nachschlagen, wenn dir die Reihenfolge im Mittelfeld unklar ist.",
 "hero": "Lena wird dem Vermieter die Schlüssel am Freitag übergeben.",
 "scene": {
  "kind": "token-path",
  "bubble": "Wir *schicken* es ihr heute *zurück*.",
  "label": "Position 1 · Verb 1 · Mittelfeld · Verb(teil) 2",
  "alt": "Wir schicken es ihr heute zurück: Position 1, Verb 1, Mittelfeld, Verb(teil) 2.",
  "tokens": [
   "Wir",
   "schicken",
   "es ihr heute",
   "zurück"
  ]
 },
 "understand": [
  {
   "type": "note",
   "title": "Wofür das Schema gut ist",
   "text": "Das Schema ist eine Landkarte, keine Regel ohne Ausnahme. Es zeigt die neutrale, unbetonte Stellung – also die Reihenfolge, die du wählst, wenn du nichts besonders hervorheben willst. In einem echten Satz kommen immer nur einige Felder vor, nie alle siebzehn. Fast jedes Satzglied darf auf Position 1 stehen; dann rückt das Subjekt direkt hinter Verb 1 (Position 3). Mehr dazu in den Kapiteln 1, 6, 7 und 8.",
   "scene": {
    "kind": "token-path",
    "bubble": "*Morgen* schicke ich es ihr zurück.",
    "label": "Position 1 besetzt – Subjekt auf Position 3",
    "alt": "Morgen schicke ich es ihr zurück: das Subjekt steht hinter dem Verb.",
    "tokens": [
     "Morgen",
     "schicke",
     "ich es ihr",
     "zurück"
    ]
   }
  },
  {
   "type": "reflist",
   "title": "Die 17 Felder des Aussagesatzes – von links nach rechts",
   "intro": "Die Reihenfolge der Zeilen ist die neutrale Reihenfolge im Satz. Die Spalte „Spielraum“ nennt die anderen neutralen Stellen.",
   "head": [
    "Feld",
    "Was dort steht",
    "Spielraum",
    "Beispiel"
   ],
   "rows": [
    [
     "Subjekt",
     "Nominativ; neutral ganz vorn. Steht etwas anderes auf Position 1, folgt das Subjekt direkt nach Verb 1.",
     "Unbetonte Pronomen dürfen sich vor ein Nomen-Subjekt schieben: Gestern hat {e:ihn} der Chef angerufen.",
     "{n:Amara} lernt Portugiesisch."
    ],
    [
     "Verb 1",
     "das konjugierte Verb (oder das ganze Verb im Präsens/Präteritum)",
     "fest: im Aussagesatz immer Position 2",
     "Amara {v:lernt} Portugiesisch."
    ],
    [
     "Reflexivpronomen",
     "sich, mich, dich …",
     "sehr früh im Mittelfeld, vor allen anderen Ergänzungen",
     "Jonas hat {e:sich} gestern erkältet."
    ],
    [
     "Pronomen im Akkusativ",
     "es, ihn, sie …",
     "vor dem Dativpronomen",
     "Wir schicken {a:es} ihr zurück."
    ],
    [
     "Pronomen im Dativ",
     "ihm, ihr, ihnen …",
     "nach dem Akkusativpronomen, vor allen Nomen",
     "Wir schicken es {d:ihr} zurück."
    ],
    [
     "Nomen im Dativ, definit",
     "bekannte Person/Sache: mit der/dem, Possessivartikel oder Name",
     "kann auch erst nach der temporalen oder kausalen Angabe stehen",
     "Lena gibt {d:dem Vermieter} die Schlüssel."
    ],
    [
     "Nomen im Akkusativ, definit",
     "bekannte Sache: mit Artikel, Possessivartikel oder Name",
     "kann auch erst nach der temporalen oder kausalen Angabe stehen",
     "Lena gibt dem Vermieter {a:die Schlüssel}."
    ],
    [
     "temporal",
     "Wann? Wie lange? Wie oft?",
     "die erste der vier Angaben",
     "{e:am Freitag}, {e:seit Januar}"
    ],
    [
     "kausal",
     "Warum? Weshalb?",
     "nach temporal, vor modal",
     "{e:wegen der Reise}, {e:aus Neugier}"
    ],
    [
     "auch",
     "die Partikel auch",
     "vor nicht und vor modal/lokal",
     "Tomasz kann heute {e:auch} nicht kommen."
    ],
    [
     "nicht",
     "die Negation des ganzen Satzes",
     "nach den bekannten Ergänzungen, vor modal, lokal und Verbgefährte",
     "Ich habe die Rechnung {e:nicht} bezahlt."
    ],
    [
     "modal",
     "Wie? Auf welche Art?",
     "nach kausal, vor lokal",
     "{e:per Kurier}, {e:ungeduldig}"
    ],
    [
     "lokal",
     "Wo? Wohin? Woher?",
     "die letzte der vier Angaben",
     "{e:im Museum}, {e:in den Keller}"
    ],
    [
     "Nomen im Dativ, indefinit",
     "neue Information: ein-, kein- oder ohne Artikel",
     "kann auch schon vor der modalen oder lokalen Angabe stehen",
     "… im Museum {d:einer Besucherin} eine Frage gestellt"
    ],
    [
     "Nomen im Akkusativ, indefinit",
     "neue Information: ein-, kein- oder ohne Artikel",
     "kann auch schon vor der modalen oder lokalen Angabe stehen",
     "… im Museum einer Besucherin {a:eine Frage} gestellt"
    ],
    [
     "Verbgefährte",
     "Information, die direkt zum Verb gehört: Präpositionalobjekt, Teil einer festen Verbindung",
     "ganz hinten, direkt vor Verb(teil) 2",
     "Tomasz kann nicht {e:Fußball} spielen. Wir warten {e:auf den Sommer}."
    ],
    [
     "Verb(teil) 2",
     "Infinitiv, Partizip II, abgetrenntes Präfix, Prädikativ",
     "fest: am Satzende (danach höchstens das Nachfeld)",
     "Jonas hat sich {t:erkältet}. Wir schicken es {t:zurück}."
    ]
   ]
  },
  {
   "type": "grid",
   "title": "Acht Sätze im Schema",
   "head": [
    "Position 1",
    "Verb 1",
    "Mittelfeld",
    "Felder im Mittelfeld",
    "Verbgefährte",
    "Verb(teil) 2"
   ],
   "rows": [
    [
     "Amara",
     "{v:übt}",
     "seit Januar · täglich",
     "temporal · modal",
     "Gitarre",
     "–"
    ],
    [
     "Jonas",
     "{v:hat}",
     "sich · gestern",
     "Reflexivpronomen · temporal",
     "–",
     "{t:erkältet}"
    ],
    [
     "Wir",
     "{v:schicken}",
     "es · ihr · heute · per Kurier",
     "Pron. Akk. · Pron. Dat. · temporal · modal",
     "–",
     "{t:zurück}"
    ],
    [
     "Lena",
     "{v:wird}",
     "dem Vermieter · die Schlüssel · am Freitag · wegen der Reise · früher",
     "Nomen Dat. def. · Nomen Akk. def. · temporal · kausal · modal",
     "–",
     "{t:übergeben}"
    ],
    [
     "Mehdi",
     "{v:hat}",
     "aus Neugier · im Museum · einer Besucherin · eine Frage",
     "kausal · lokal · Nomen Dat. ind. · Nomen Akk. ind.",
     "–",
     "{t:gestellt}"
    ],
    [
     "Tomasz",
     "{v:kann}",
     "heute · auch · nicht",
     "temporal · auch · nicht",
     "Fußball",
     "{t:spielen}"
    ],
    [
     "Die Kinder",
     "{v:warten}",
     "schon lange · ungeduldig",
     "temporal · modal",
     "auf den Sommer",
     "–"
    ],
    [
     "Wanjiru",
     "{v:hat}",
     "den Kollegen · vor dem Meeting · freundlich",
     "Nomen Akk. def. · temporal · modal",
     "an die Frist",
     "{t:erinnert}"
    ]
   ],
   "foot": "Lies jede Zeile von links nach rechts: So entsteht der ganze Satz. Leere Felder (–) kommen im Satz nicht vor."
  },
  {
   "type": "cards",
   "title": "Die beweglichen Teile",
   "items": [
    {
     "t": "Bekanntes darf nach hinten",
     "icon": "arrow-right",
     "p": "Definite Nomen im Dativ und Akkusativ stehen neutral vor den Angaben – sie können aber auch erst nach der temporalen oder kausalen Angabe kommen.",
     "ex": "Lena gibt {d:dem Vermieter} am Freitag die Schlüssel. / Lena gibt am Freitag {d:dem Vermieter} die Schlüssel."
    },
    {
     "t": "Neues darf nach vorn",
     "icon": "arrow-left",
     "p": "Indefinite Nomen stehen neutral spät, nach lokal – sie können aber auch schon vor die modale oder lokale Angabe rücken.",
     "ex": "Mehdi hat im Museum {a:eine Frage} gestellt. / Mehdi hat {a:eine Frage} im Museum gestellt."
    },
    {
     "t": "Pronomen bleiben vorn",
     "icon": "lock",
     "p": "Unbetonte Pronomen wandern nicht: Reflexivpronomen, dann Akkusativ, dann Dativ – immer vor den Nomen.",
     "ex": "Wir schicken {a:es} {d:ihr} zurück."
    },
    {
     "t": "Feste Ränder",
     "icon": "brackets",
     "p": "Verb 1 auf Position 2 und Verb(teil) 2 am Ende bilden den Rahmen. Der Verbgefährte steht direkt davor.",
     "ex": "Tomasz {v:kann} heute nicht {e:Fußball} {t:spielen}."
    }
   ]
  },
  {
   "type": "merk",
   "text": "Merkhilfe für das Mittelfeld: {e:Pronomen} vor {e:Nomen}, {e:bekannt} vor {e:neu}, Angaben in der Folge {e:temporal – kausal – modal – lokal}, ganz am Schluss der {e:Verbgefährte}."
  }
 ],
 "examples": [
  "Wir {v:schicken} es ihr heute per Kurier {t:zurück}.",
  "Heute {v:schicken} wir es ihr {t:zurück}.",
  "Mehdi {v:hat} aus Neugier im Museum einer Besucherin eine Frage {t:gestellt}.",
  "Tomasz {v:kann} heute auch nicht Fußball {t:spielen}.",
  "Die Kinder {v:warten} schon lange ungeduldig auf den Sommer."
 ],
 "exercises": [
  {
   "id": "ga-ref181-8-1",
   "type": "choice",
   "title": "Neutrale Reihenfolge im Mittelfeld",
   "instr": "Wähle jeweils die neutrale, unbetonte Reihenfolge nach dem Gesamtschema.",
   "source": {
    "reference": 181,
    "exercise": "Schema-Zeilen 1–8"
   },
   "items": [
    "Selin leiht ((es ihr|ihr es)) ((morgen in der Bibliothek|in der Bibliothek morgen)) aus.",
    "Kato ärgert ((sich seit Tagen|seit Tagen sich)) ((sehr über den Baulärm|über den Baulärm sehr)).",
    "Lena hat ((ihm den Schlüssel|den Schlüssel ihm)) ((am Freitag persönlich|persönlich am Freitag)) übergeben.",
    "Am Montag hat ((Jonas dem Trainer den Plan|dem Trainer Jonas den Plan)) ((aus Zeitgründen kurz|kurz aus Zeitgründen)) gezeigt.",
    "Tomasz fuhr ((gestern wegen des Glatteises|wegen des Glatteises gestern)) ((vorsichtig über die Brücke|über die Brücke vorsichtig)).",
    "Ich habe ((die Rechnung noch nicht|noch nicht die Rechnung)) bezahlt, weil ich ((sie gestern nicht|gestern sie nicht)) gefunden habe.",
    "Mehdi hat ((einer Nachbarin eine Tüte|eine Tüte einer Nachbarin)) abgenommen, und Kato hat ((ihr gern|gern ihr)) die Tür aufgehalten.",
    "Amara hat ((heute auch nicht|auch nicht heute)) ((gern Klavier|Klavier gern)) geübt."
   ],
   "perGap": true
  },
  {
   "id": "ga-ref181-8-2",
   "type": "select",
   "title": "Welches Feld ist das?",
   "instr": "In welches Feld des Gesamtschemas gehört der Teil in Anführungszeichen?",
   "source": {
    "reference": 181,
    "exercise": "Felder des Schemas"
   },
   "items": [
    {
     "q": "Wegen der Hitze schlief Jonas schlecht. → „Wegen der Hitze“",
     "options": [
      "temporal",
      "kausal",
      "modal",
      "lokal"
     ],
     "ok": [
      "kausal"
     ]
    },
    {
     "q": "Die Ärztin rief mich kurz vor Mittag zurück. → „kurz vor Mittag“",
     "options": [
      "temporal",
      "kausal",
      "modal",
      "lokal"
     ],
     "ok": [
      "temporal"
     ]
    },
    {
     "q": "Wanjiru erklärte die Aufgabe mit großer Geduld. → „mit großer Geduld“",
     "options": [
      "temporal",
      "kausal",
      "modal",
      "lokal"
     ],
     "ok": [
      "modal"
     ]
    },
    {
     "q": "Kato hat uns aus Lissabon eine Karte geschickt. → „aus Lissabon“",
     "options": [
      "temporal",
      "kausal",
      "modal",
      "lokal"
     ],
     "ok": [
      "lokal"
     ]
    },
    {
     "q": "Tomasz denkt oft an seine Großmutter. → „an seine Großmutter“",
     "options": [
      "Verbgefährte",
      "Nomen im Akkusativ, definit",
      "lokal"
     ],
     "ok": [
      "Verbgefährte"
     ]
    },
    {
     "q": "Selin hat sich beim Sport verletzt. → „sich“",
     "options": [
      "Reflexivpronomen",
      "Pronomen im Dativ",
      "Subjekt"
     ],
     "ok": [
      "Reflexivpronomen"
     ]
    },
    {
     "q": "Kato hat ihnen das Rezept verraten. → „ihnen“",
     "options": [
      "Pronomen im Dativ",
      "Pronomen im Akkusativ",
      "Nomen im Dativ, definit"
     ],
     "ok": [
      "Pronomen im Dativ"
     ]
    },
    {
     "q": "Mehdi hat im Hof einen Igel entdeckt. → „einen Igel“",
     "options": [
      "Nomen im Akkusativ, indefinit",
      "Nomen im Akkusativ, definit",
      "Verbgefährte"
     ],
     "ok": [
      "Nomen im Akkusativ, indefinit"
     ]
    },
    {
     "q": "Lena hat ihrem Chef die Zahlen gestern geschickt. → „ihrem Chef“",
     "options": [
      "Nomen im Dativ, definit",
      "Nomen im Dativ, indefinit",
      "Pronomen im Dativ"
     ],
     "ok": [
      "Nomen im Dativ, definit"
     ]
    },
    {
     "q": "Der Bus fährt heute früher ab. → „ab“",
     "options": [
      "Verb(teil) 2",
      "Verb 1",
      "lokal"
     ],
     "ok": [
      "Verb(teil) 2"
     ]
    }
   ]
  },
  {
   "id": "ga-ref181-8-3",
   "type": "order",
   "title": "Ganze Sätze nach dem Schema bauen",
   "instr": "Bilde den Satz. Beginne mit dem Subjekt und wähle die neutrale Reihenfolge.",
   "source": {
    "reference": 181,
    "exercise": "Schema anwenden"
   },
   "items": [
    {
     "tiles": [
      "Wanjiru",
      "hat",
      "es",
      "ihnen",
      "gestern",
      "erklärt"
     ],
     "ok": [
      "Wanjiru hat es ihnen gestern erklärt"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Der Hausmeister",
      "repariert",
      "uns",
      "morgen",
      "die Heizung"
     ],
     "ok": [
      "Der Hausmeister repariert uns morgen die Heizung",
      "Der Hausmeister repariert uns die Heizung morgen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Kato",
      "hat",
      "sich",
      "wegen des Regens",
      "nicht",
      "verabredet"
     ],
     "ok": [
      "Kato hat sich wegen des Regens nicht verabredet"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Ich",
      "muss",
      "dem Kunden",
      "den Vertrag",
      "bis Freitag",
      "schicken"
     ],
     "ok": [
      "Ich muss dem Kunden den Vertrag bis Freitag schicken",
      "Ich muss dem Kunden bis Freitag den Vertrag schicken",
      "Ich muss bis Freitag dem Kunden den Vertrag schicken"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Lena",
      "fährt",
      "jeden Morgen",
      "mit dem Rad",
      "zur Arbeit"
     ],
     "ok": [
      "Lena fährt jeden Morgen mit dem Rad zur Arbeit"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Mehdi",
      "hat",
      "gestern",
      "einem Kind",
      "einen Ball",
      "geschenkt"
     ],
     "ok": [
      "Mehdi hat gestern einem Kind einen Ball geschenkt"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Wir",
      "warten",
      "schon seit einer Stunde",
      "geduldig",
      "auf den Techniker"
     ],
     "ok": [
      "Wir warten schon seit einer Stunde geduldig auf den Techniker"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Selin",
      "kann",
      "heute",
      "auch",
      "nicht",
      "mitkommen"
     ],
     "ok": [
      "Selin kann heute auch nicht mitkommen"
     ],
     "end": "."
    }
   ]
  }
 ],
 "speak": {
  "title": "Sätze nach dem Schema sprechen",
  "intro": "Bilde aus den Teilen einen Satz in neutraler Reihenfolge. Beginne mit dem Subjekt.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "shuffle",
      "Selin · hat · ihr · es · gestern · gezeigt"
     ]
    ],
    "say": "Selin {v:hat} es ihr gestern {t:gezeigt}."
   },
   {
    "cue": [
     [
      "x",
      "shuffle",
      "Jonas · freut · sich · sehr · auf die Ferien"
     ]
    ],
    "say": "Jonas {v:freut} sich sehr auf die Ferien."
   },
   {
    "cue": [
     [
      "x",
      "shuffle",
      "ich · bringe · dir · morgen · den Akkuschrauber · vorbei"
     ]
    ],
    "say": "Ich {v:bringe} dir morgen den Akkuschrauber {t:vorbei}."
   },
   {
    "cue": [
     [
      "x",
      "shuffle",
      "Kato · ist · wegen des Streiks · zu Fuß · ins Büro · gegangen"
     ]
    ],
    "say": "Kato {v:ist} wegen des Streiks zu Fuß ins Büro {t:gegangen}."
   },
   {
    "cue": [
     [
      "x",
      "shuffle",
      "Amara · hat · am Wochenende · auch nicht · Klavier · geübt"
     ]
    ],
    "say": "Amara {v:hat} am Wochenende auch nicht Klavier {t:geübt}."
   },
   {
    "cue": [
     [
      "x",
      "shuffle",
      "Lena · hat · im Zug · einem Kind · ein Buch · vorgelesen"
     ]
    ],
    "say": "Lena {v:hat} im Zug einem Kind ein Buch {t:vorgelesen}."
   },
   {
    "cue": [
     [
      "x",
      "shuffle",
      "morgen · zeigen · wir · ihn · ihnen"
     ],
     [
      "e",
      "",
      "Beginne mit morgen"
     ]
    ],
    "say": "Morgen {v:zeigen} wir ihn ihnen."
   },
   {
    "cue": [
     [
      "x",
      "shuffle",
      "Mehdi · hat · seiner Tochter · das Fahrrad · gestern · repariert"
     ]
    ],
    "say": "Mehdi {v:hat} seiner Tochter das Fahrrad gestern {t:repariert}."
   }
  ]
 },
 "source": {
  "reference": 181,
  "partners": []
 },
 "exercisePaging": true
});
