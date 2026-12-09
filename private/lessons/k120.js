/* Kapitel 31 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 120,
 "level": "B2",
 "group": "Ergänzungen",
 "title": "Satzbaupläne: welche Ergänzungen ein Verb verlangt",
 "kicker": "Ich helfe dir und unterstütze dich.",
 "intro": "Das Verb bestimmt, welche Ergänzungen im Satz nötig oder möglich sind: nur ein Subjekt, ein Akkusativobjekt, ein Dativobjekt, beides oder ein Objekt mit Präposition. Besonders die Verben mit Dativ musst du gezielt lernen.",
 "hero": "Jonas leiht seiner Schwester sein Auto, und sie dankt ihm mit einem Kuchen.",
 "scene": {
  "kind": "valency",
  "bubble": "Jonas leiht *seiner Schwester* *sein Auto*.",
  "label": "Wer? Wem? Was?",
  "alt": "Jonas leiht seiner Schwester sein Auto: Nominativ, Dativ und Akkusativ um das Verb leihen."
 },
 "understand": [
  {
   "type": "note",
   "title": "Das Verb gibt den Bauplan vor",
   "text": "Wie ein Bauplan legt das Verb fest, welche Teile ein Satz braucht. {e:schlafen} braucht nur ein Subjekt, {e:besuchen} zusätzlich einen Akkusativ, {e:leihen} einen Akkusativ und einen Dativ. Gezählt werden nur diese Ergänzungen; Angaben zu Ort, Zeit, Grund oder Art und Weise kann man fast immer hinzufügen oder weglassen.",
   "scene": {
    "kind": "valency",
    "bubble": "Das Baby *schläft*.",
    "label": "Nur ein Subjekt",
    "alt": "Das Baby schläft: Das Verb braucht nur einen Nominativ.",
    "verb": "schläft",
    "roles": [
     {
      "case": "N",
      "text": "Das Baby"
     }
    ]
   }
  },
  {
   "type": "scenes",
   "title": "Fünf Baupläne",
   "items": [
    {
     "title": "nur Nominativ",
     "example": "Das Baby schläft.",
     "explain": "Der Nominativ ist das Subjekt, eine Person oder eine Sache.",
     "scene": {
      "kind": "valency",
      "bubble": "",
      "label": "",
      "alt": "Das Baby schläft.",
      "verb": "schläft",
      "roles": [
       {
        "case": "N",
        "text": "Das Baby"
       }
      ]
     }
    },
    {
     "title": "Nominativ + Akkusativ",
     "example": "Amara besucht ihre Oma.",
     "explain": "Die größte Gruppe. Der Akkusativ ist das Objekt, Person oder Sache.",
     "scene": {
      "kind": "valency",
      "bubble": "",
      "label": "",
      "alt": "Amara besucht ihre Oma.",
      "verb": "besucht",
      "roles": [
       {
        "case": "N",
        "text": "Amara"
       },
       {
        "case": "A",
        "text": "ihre Oma"
       }
      ]
     }
    },
    {
     "title": "Nominativ + Dativ + Akkusativ",
     "example": "Jonas leiht seiner Schwester sein Auto.",
     "explain": "Der Akkusativ ist meist eine Sache, der Dativ die zweite Person im Satz: Wer bekommt etwas?",
     "scene": {
      "kind": "valency",
      "bubble": "",
      "label": "",
      "alt": "Jonas leiht seiner Schwester sein Auto.",
      "verb": "leiht",
      "roles": [
       {
        "case": "N",
        "text": "Jonas"
       },
       {
        "case": "D",
        "text": "seiner Schwester"
       },
       {
        "case": "A",
        "text": "sein Auto"
       }
      ]
     }
    },
    {
     "title": "Nominativ + Dativ",
     "example": "Der Hund gehorcht dem Kind.",
     "explain": "Eine kleine Gruppe ohne feste Logik: auswendig lernen.",
     "scene": {
      "kind": "valency",
      "bubble": "",
      "label": "",
      "alt": "Der Hund gehorcht dem Kind.",
      "verb": "gehorcht",
      "roles": [
       {
        "case": "N",
        "text": "Der Hund"
       },
       {
        "case": "D",
        "text": "dem Kind"
       }
      ]
     }
    },
    {
     "title": "Objekt mit Präposition",
     "example": "Kato wartet auf den Bus.",
     "explain": "Die Präposition gehört fest zum Verb; manchmal kommt ein Akkusativ oder Dativ dazu.",
     "scene": {
      "kind": "valency",
      "bubble": "",
      "label": "",
      "alt": "Kato wartet auf den Bus.",
      "verb": "wartet",
      "roles": [
       {
        "case": "N",
        "text": "Kato"
       },
       {
        "case": "A",
        "text": "auf den Bus"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "grid",
   "title": "Akkusativ oder Dativ? Ähnliche Bedeutung, anderer Kasus",
   "head": [
    "Akkusativ",
    "Dativ"
   ],
   "rows": [
    [
     "Ich unterstütze dich.",
     "Ich helfe dir."
    ],
    [
     "Wir treffen die Nachbarin.",
     "Wir begegnen der Nachbarin."
    ],
    [
     "Ich höre das Radio.",
     "Ich höre dem Radiosprecher zu."
    ],
    [
     "Ich frage den Lehrer.",
     "Ich antworte dem Lehrer."
    ],
    [
     "Sie lobt ihn.",
     "Sie gratuliert ihm."
    ]
   ],
   "foot": "Warum unterstützen den Akkusativ und helfen den Dativ verlangt, lässt sich nicht ableiten. Lerne die Dativ-Verben deshalb mit einem Beispielsatz; eine vollständige Liste findest du in der Liste Dativ, Genitiv und zwei Akkusative.",
   "scene": {
    "kind": "conversation",
    "bubble": "Ich *unterstütze dich* und *helfe dir*.",
    "label": "Das Verb bestimmt den Kasus",
    "alt": "Ich unterstütze dich mit Akkusativ, ich helfe dir mit Dativ."
   }
  },
  {
   "type": "cards",
   "title": "Wichtige Hinweise",
   "items": [
    {
     "t": "Wer steht im Dativ?",
     "s": "Meist eine Person oder ein Lebewesen. Es gibt aber auch Sachen im Dativ.",
     "ex": "Lärm schadet {d:der Konzentration}.",
     "icon": "user"
    },
    {
     "t": "Adjektive mit Dativ",
     "s": "Auch manche Adjektive brauchen einen Dativ: treu, dankbar, ähnlich, fremd, egal.",
     "ex": "Das ist {d:mir} egal. Er ist {d:seinem Verein} treu.",
     "icon": "badge-check"
    },
    {
     "t": "Zweiter Nominativ",
     "s": "Nach sein, werden und bleiben steht oft ein zweiter Nominativ. Er sagt, wer oder was jemand ist.",
     "ex": "{n:Selin} wird {n:Ingenieurin}.",
     "icon": "equal"
    },
    {
     "t": "Verben mit Präposition",
     "s": "warten auf, bitten um, sich kümmern um, es fehlt an … Die Präposition gehört zum Verb und bestimmt den Kasus. Siehe die Liste Verben, Adjektive und Nomen alphabetisch.",
     "ex": "Sie bittet {a:ihren Chef} um einen freien Tag.",
     "icon": "link"
    }
   ],
   "scene": {
    "kind": "forms",
    "bubble": "Selin wird *Ingenieurin*.",
    "label": "Zweiter Nominativ",
    "alt": "Selin wird Ingenieurin: Nach werden steht ein zweiter Nominativ."
   }
  }
 ],
 "examples": [
  "{n:Die Katze} {v:schläft}.",
  "{n:Amara} {v:besucht} {a:ihre Oma}.",
  "{n:Jonas} {v:leiht} {d:seiner Schwester} {a:sein Auto}.",
  "{n:Der Hund} {v:gehorcht} {d:dem Kind}.",
  "{n:Die Jacke} {v:gehört} {d:meinem Bruder}.",
  "{n:Kato} {v:wartet} auf {a:den Bus}."
 ],
 "exercises": [
  {
   "id": "ga31-u1a",
   "type": "choice",
   "title": "Satzbaupläne sortieren · Teil 1",
   "instr": "Wie viele Ergänzungen kann das Verb höchstens haben? Wähle den größten möglichen Satzbauplan. Angaben zu Ort, Zeit oder Grund zählen nicht.",
   "source": {
    "chapter": 31,
    "exercise": "1a"
   },
   "items": [
    "begrüßen: ((Nominativ + Akkusativ|nur Nominativ|Nominativ + Akkusativ + Dativ|Nominativ + Dativ))",
    "schweigen: ((nur Nominativ|Nominativ + Akkusativ|Nominativ + Akkusativ + Dativ|Nominativ + Dativ))",
    "zeigen: ((Nominativ + Akkusativ + Dativ|nur Nominativ|Nominativ + Akkusativ|Nominativ + Dativ))",
    "misstrauen: ((Nominativ + Dativ|nur Nominativ|Nominativ + Akkusativ|Nominativ + Akkusativ + Dativ))",
    "gehorchen: ((Nominativ + Dativ|nur Nominativ|Nominativ + Akkusativ|Nominativ + Akkusativ + Dativ))",
    "verlassen: ((Nominativ + Akkusativ|nur Nominativ|Nominativ + Akkusativ + Dativ|Nominativ + Dativ))",
    "verbieten: ((Nominativ + Akkusativ + Dativ|nur Nominativ|Nominativ + Akkusativ|Nominativ + Dativ))",
    "lächeln: ((nur Nominativ|Nominativ + Akkusativ|Nominativ + Akkusativ + Dativ|Nominativ + Dativ))",
    "zuwinken: ((Nominativ + Dativ|nur Nominativ|Nominativ + Akkusativ|Nominativ + Akkusativ + Dativ))",
    "schlafen: ((nur Nominativ|Nominativ + Akkusativ|Nominativ + Akkusativ + Dativ|Nominativ + Dativ))"
   ],
   "perGap": true
  },
  {
   "id": "ga31-u1b",
   "type": "choice",
   "title": "Satzbaupläne sortieren · Teil 2",
   "instr": "Wie viele Ergänzungen kann das Verb höchstens haben? Wähle den größten möglichen Satzbauplan. Angaben zu Ort, Zeit oder Grund zählen nicht.",
   "source": {
    "chapter": 31,
    "exercise": "1b"
   },
   "items": [
    "erklären: ((Nominativ + Akkusativ + Dativ|nur Nominativ|Nominativ + Akkusativ|Nominativ + Dativ))",
    "wünschen: ((Nominativ + Akkusativ + Dativ|nur Nominativ|Nominativ + Akkusativ|Nominativ + Dativ))",
    "ausweichen: ((Nominativ + Dativ|nur Nominativ|Nominativ + Akkusativ|Nominativ + Akkusativ + Dativ))",
    "benutzen: ((Nominativ + Akkusativ|nur Nominativ|Nominativ + Akkusativ + Dativ|Nominativ + Dativ))",
    "lachen: ((nur Nominativ|Nominativ + Akkusativ|Nominativ + Akkusativ + Dativ|Nominativ + Dativ))",
    "unterstützen: ((Nominativ + Akkusativ|nur Nominativ|Nominativ + Akkusativ + Dativ|Nominativ + Dativ))",
    "zittern: ((nur Nominativ|Nominativ + Akkusativ|Nominativ + Akkusativ + Dativ|Nominativ + Dativ))",
    "zögern: ((nur Nominativ|Nominativ + Akkusativ|Nominativ + Akkusativ + Dativ|Nominativ + Dativ))",
    "besuchen: ((Nominativ + Akkusativ|nur Nominativ|Nominativ + Akkusativ + Dativ|Nominativ + Dativ))",
    "gratulieren: ((Nominativ + Dativ|nur Nominativ|Nominativ + Akkusativ|Nominativ + Akkusativ + Dativ))"
   ],
   "perGap": true
  },
  {
   "id": "ga31-u1c",
   "type": "choice",
   "title": "Satzbaupläne sortieren · Teil 3",
   "instr": "Wie viele Ergänzungen kann das Verb höchstens haben? Wähle den größten möglichen Satzbauplan. Angaben zu Ort, Zeit oder Grund zählen nicht.",
   "source": {
    "chapter": 31,
    "exercise": "1c"
   },
   "items": [
    "kennen: ((Nominativ + Akkusativ|nur Nominativ|Nominativ + Akkusativ + Dativ|Nominativ + Dativ))",
    "ähneln: ((Nominativ + Dativ|nur Nominativ|Nominativ + Akkusativ|Nominativ + Akkusativ + Dativ))",
    "einladen: ((Nominativ + Akkusativ|nur Nominativ|Nominativ + Akkusativ + Dativ|Nominativ + Dativ))",
    "schenken: ((Nominativ + Akkusativ + Dativ|nur Nominativ|Nominativ + Akkusativ|Nominativ + Dativ))",
    "gähnen: ((nur Nominativ|Nominativ + Akkusativ|Nominativ + Akkusativ + Dativ|Nominativ + Dativ))",
    "wecken: ((Nominativ + Akkusativ|nur Nominativ|Nominativ + Akkusativ + Dativ|Nominativ + Dativ))",
    "aufwachen: ((nur Nominativ|Nominativ + Akkusativ|Nominativ + Akkusativ + Dativ|Nominativ + Dativ))",
    "leihen: ((Nominativ + Akkusativ + Dativ|nur Nominativ|Nominativ + Akkusativ|Nominativ + Dativ))",
    "beschreiben: ((Nominativ + Akkusativ + Dativ|nur Nominativ|Nominativ + Akkusativ|Nominativ + Dativ))",
    "widersprechen: ((Nominativ + Dativ|nur Nominativ|Nominativ + Akkusativ|Nominativ + Akkusativ + Dativ))"
   ],
   "perGap": true
  },
  {
   "id": "ga31-u1d",
   "type": "choice",
   "title": "Satzbaupläne sortieren · Teil 4",
   "instr": "Wie viele Ergänzungen kann das Verb höchstens haben? Wähle den größten möglichen Satzbauplan. Angaben zu Ort, Zeit oder Grund zählen nicht.",
   "source": {
    "chapter": 31,
    "exercise": "1d"
   },
   "items": [
    "zuschauen: ((Nominativ + Dativ|nur Nominativ|Nominativ + Akkusativ|Nominativ + Akkusativ + Dativ))",
    "schicken: ((Nominativ + Akkusativ + Dativ|nur Nominativ|Nominativ + Akkusativ|Nominativ + Dativ))",
    "niesen: ((nur Nominativ|Nominativ + Akkusativ|Nominativ + Akkusativ + Dativ|Nominativ + Dativ))",
    "übernachten: ((nur Nominativ|Nominativ + Akkusativ|Nominativ + Akkusativ + Dativ|Nominativ + Dativ))",
    "verkaufen: ((Nominativ + Akkusativ + Dativ|nur Nominativ|Nominativ + Akkusativ|Nominativ + Dativ))",
    "helfen: ((Nominativ + Dativ|nur Nominativ|Nominativ + Akkusativ|Nominativ + Akkusativ + Dativ))",
    "vermissen: ((Nominativ + Akkusativ|nur Nominativ|Nominativ + Akkusativ + Dativ|Nominativ + Dativ))",
    "zustimmen: ((Nominativ + Dativ|nur Nominativ|Nominativ + Akkusativ|Nominativ + Akkusativ + Dativ))",
    "überzeugen: ((Nominativ + Akkusativ|nur Nominativ|Nominativ + Akkusativ + Dativ|Nominativ + Dativ))",
    "empfehlen: ((Nominativ + Akkusativ + Dativ|nur Nominativ|Nominativ + Akkusativ|Nominativ + Dativ))"
   ],
   "perGap": true
  },
  {
   "id": "ga31-u2",
   "type": "type",
   "title": "Anders gesagt: mit Dativ-Verb",
   "instr": "Formuliere den Satz mit dem Verb in Klammern neu. Die Person oder Sache im Dativ ist oft das Subjekt des Ausgangssatzes. Behalte die Zeitform, wenn nichts anderes angegeben ist.",
   "source": {
    "chapter": 31,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Mehdi vermisst seine Freunde in Kairo. (fehlen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Seine Freunde in Kairo fehlen Mehdi",
      "Mehdi fehlen seine Freunde in Kairo"
     ]
    },
    {
     "q": "Das ist das Fahrrad von Jonas. (gehören)",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Fahrrad gehört Jonas",
      "Jonas gehört das Fahrrad",
      "Das gehört Jonas"
     ]
    },
    {
     "q": "Amara fühlt sich heute schlecht. (es geht)",
     "pre": "",
     "end": ".",
     "ok": [
      "Amara geht es heute schlecht",
      "Es geht Amara heute schlecht",
      "Heute geht es Amara schlecht"
     ]
    },
    {
     "q": "Ich finde die Suppe zu salzig. (schmecken)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Suppe schmeckt mir zu salzig",
      "Mir schmeckt die Suppe zu salzig"
     ]
    },
    {
     "q": "Tomasz hat Schmerzen im Rücken. (wehtun)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Rücken tut Tomasz weh",
      "Tomasz tut der Rücken weh",
      "Tomasz tut sein Rücken weh",
      "Sein Rücken tut Tomasz weh"
     ]
    },
    {
     "q": "Lena sieht aus wie ihr Vater. (ähneln)",
     "pre": "",
     "end": ".",
     "ok": [
      "Lena ähnelt ihrem Vater",
      "Ihrem Vater ähnelt Lena"
     ]
    },
    {
     "q": "Mit der roten Mütze siehst du toll aus. (stehen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die rote Mütze steht dir toll",
      "Dir steht die rote Mütze toll",
      "Die rote Mütze steht dir",
      "Dir steht die rote Mütze"
     ]
    },
    {
     "q": "Wir fanden das Konzert langweilig. (gefallen, verneint, Präteritum)",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Konzert gefiel uns nicht",
      "Uns gefiel das Konzert nicht"
     ]
    },
    {
     "q": "Zu viel Zucker ist schlecht für die Zähne. (schaden)",
     "pre": "",
     "end": ".",
     "ok": [
      "Zu viel Zucker schadet den Zähnen",
      "Den Zähnen schadet zu viel Zucker"
     ]
    },
    {
     "q": "Der Freitag ist für Wanjiru als Termin ungünstig. (passen, verneint)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Freitag passt Wanjiru nicht",
      "Wanjiru passt der Freitag nicht",
      "Der Freitag passt Wanjiru als Termin nicht",
      "Als Termin passt der Freitag Wanjiru nicht",
      "Wanjiru passt der Freitag als Termin nicht",
      "Der Freitag als Termin passt Wanjiru nicht"
     ]
    },
    {
     "q": "Kato erinnert sich nicht an den Namen der Straße. (einfallen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Kato fällt der Name der Straße nicht ein",
      "Der Name der Straße fällt Kato nicht ein"
     ]
    },
    {
     "q": "Selin hat den Fehler sofort bemerkt. (auffallen, Perfekt)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Fehler ist Selin sofort aufgefallen",
      "Selin ist der Fehler sofort aufgefallen",
      "Sofort ist Selin der Fehler aufgefallen",
      "Sofort ist der Fehler Selin aufgefallen"
     ]
    }
   ]
  },
  {
   "id": "ga31-u3",
   "type": "type",
   "title": "Großvater und Enkelin in der Werkstatt",
   "instr": "Bilde Sätze im Präsens. Beginne mit dem Subjekt und achte auf Akkusativ und Dativ. Bei drei Nomen steht der Dativ vor dem Akkusativ.",
   "source": {
    "chapter": 31,
    "exercise": "3"
   },
   "items": [
    {
     "q": "reparieren: der Großvater • das alte Radio (n)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Großvater repariert das alte Radio"
     ]
    },
    {
     "q": "holen: die Enkelin • ihr Werkzeugkasten (m)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Enkelin holt ihren Werkzeugkasten"
     ]
    },
    {
     "q": "danken: der Großvater • die Enkelin",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Großvater dankt der Enkelin"
     ]
    },
    {
     "q": "loben: der Großvater • seine Enkelin",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Großvater lobt seine Enkelin"
     ]
    },
    {
     "q": "nicht gehorchen: der Hund • der Großvater",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Hund gehorcht dem Großvater nicht"
     ]
    },
    {
     "q": "erklären: der Großvater • die Enkelin • die Schaltung (f) — Dativ vor Akkusativ",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Großvater erklärt der Enkelin die Schaltung"
     ]
    },
    {
     "q": "zuschauen: die Enkelin • der Großvater",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Enkelin schaut dem Großvater zu"
     ]
    },
    {
     "q": "erinnern an: die Musik • der Großvater • seine Jugend (f)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Musik erinnert den Großvater an seine Jugend"
     ]
    },
    {
     "q": "schenken: die Enkelin • ihr Großvater • ein neuer Lautsprecher (m) — Dativ vor Akkusativ",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Enkelin schenkt ihrem Großvater einen neuen Lautsprecher"
     ]
    },
    {
     "q": "begegnen: der Großvater • ein alter Freund (m)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Großvater begegnet einem alten Freund"
     ]
    },
    {
     "q": "vertrauen: der Großvater • seine Enkelin",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Großvater vertraut seiner Enkelin"
     ]
    }
   ]
  },
  {
   "id": "ga31-u4",
   "type": "fill",
   "title": "Ein Umzug mit Hindernissen · Teil 1",
   "instr": "Ergänze die Pronomen und die Endungen. Die Angabe in Klammern nennt die Person oder das Genus.",
   "source": {
    "chapter": 31,
    "exercise": "4"
   },
   "items": [
    "Mein[[e]] Kollegin (f) Wanjiru wollte umziehen.",
    "Sie suchte mit ihr[[em]] Freund (m) Jonas eine größere Wohnung.",
    "Nach drei Monaten fanden [[sie]] (sie, Pl.) endlich eine.",
    "Die Wohnung gefiel [[ihnen]] (sie, Pl.) sofort.",
    "Jonas bat seinen Bruder um Hilfe, aber der sagte [[ihm]] (er) ab.",
    "Also mieteten sie selbst ein[[en]] Transporter (m).",
    "Es war ein ziemlich klein[[er]] Transporter (m).",
    "D[[er]] Vermieter (m) der alten Wohnung war nicht da.",
    "Er gab [[ihnen]] (sie, Pl.) den Kellerschlüssel erst am Morgen.",
    "Im Keller entdeckten sie ein[[en]] alten Schrank (m).",
    "Wanjiru hatte [[ihn]] (er) völlig vergessen.",
    "Jonas wollte d[[en]] Schrank (m) allein tragen.",
    "Doch d[[er]] Schrank (m) war viel zu schwer.",
    "Er rutschte Jonas aus d[[en]] Händen (Pl.).",
    "Dann fiel er [[ihm]] (er) auf den Fuß.",
    "Wanjiru brachte ihm ein[[en]] kalten Waschlappen (m).",
    "Außerdem gab sie [[ihm]] (er) eine Schmerztablette.",
    "Jonas dankte [[ihr]] (sie, Sg.) mit einem schiefen Lächeln.",
    "Im Treppenhaus begegneten sie d[[er]] neuen Nachbarin (f).",
    "Die Nachbarin nickte [[ihnen]] (sie, Pl.) nur kühl zu.",
    "Sie beschwerte sich über d[[en]] Lärm (m).",
    "Dann drohte sie ihnen mit d[[er]] Polizei (f).",
    "Das war [[ihnen]] (sie, Pl.) sehr peinlich.",
    "Zum Glück kamen am Mittag drei gut[[e]] Freunde (Pl.).",
    "Sie brachten ein[[en]] großen Korb (m) mit Brötchen mit.",
    "Wanjiru schenkte [[ihnen]] (sie, Pl.) Kaffee ein.",
    "Danach trugen alle gemeinsam d[[ie]] Kisten (Pl.) nach unten.",
    "Eine Kiste gehörte [[ihr]] (sie, Sg.) gar nicht, sondern dem Vermieter."
   ],
   "perGap": true
  },
  {
   "id": "ga31-u7",
   "type": "fill",
   "title": "Ein Umzug mit Hindernissen · Teil 2",
   "instr": "Ergänze die Pronomen und die Endungen. Die Angabe in Klammern nennt die Person, die Zahl oder das Genus.",
   "source": {
    "chapter": 31,
    "exercise": "4"
   },
   "items": [
    "Am Nachmittag gingen d[[en]] Helfern (Pl.) die Kräfte aus.",
    "Außerdem fehlte [[ihnen]] (sie, Pl.) eine Idee für das Sofa.",
    "Das Sofa passte nicht durch d[[ie]] Tür (f).",
    "Die Tür war einfach zu schmal, das Sofa war zu breit für [[sie]] (sie, Sg.).",
    "Also hoben sie [[es]] (es) über den Balkon.",
    "Jonas hielt d[[as]] Seil (n) fest.",
    "Plötzlich glitt [[es]] (es) ihm aus der Hand.",
    "Das Sofa landete in ein[[em]] Blumenbeet (n).",
    "Es war ein sehr gepflegt[[es]] Blumenbeet (n).",
    "D[[ie]] Besitzerin (f) des Beets stand am Fenster.",
    "Sie rief [[ihnen]] (sie, Pl.) etwas Unfreundliches zu.",
    "Wanjiru entschuldigte sich bei [[ihr]] (sie, Sg.).",
    "Sie versprach [[ihr]] (sie, Sg.) neue Blumen.",
    "Am Abend standen fast alle Möbel in d[[er]] neuen Wohnung (f).",
    "Nur d[[er]] Schrank (m) aus dem Keller fehlte.",
    "Niemand hatte [[ihn]] (er) eingeladen.",
    "Wanjiru hatte kein[[e]] Lust (f) mehr.",
    "Sie bestellte [[ihnen]] (sie, Pl.) allen eine Pizza.",
    "Die Pizza schmeckte d[[en]] Helfern (Pl.) wunderbar.",
    "Jonas zeigte [[ihnen]] (sie, Pl.) seinen blauen Fuß.",
    "Alle lachten über ein[[en]] Witz (m) von ihm.",
    "Kein[[er]] der Helfer war Wanjiru böse.",
    "Der Tag war chaotisch, aber [[er]] (er) war auch lustig.",
    "Er hat [[ihnen]] (sie, Pl.) eine gute Geschichte geschenkt.",
    "Am nächsten Morgen holten sie d[[en]] Schrank (m) doch noch.",
    "Sie stellten [[ihn]] (er) in den Flur.",
    "Dort ärgert er heute jed[[en]] Besucher (m), der sich an ihm stößt.",
    "Wanjiru nennt [[ihn]] (er) nur noch „das Monster“."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Sag, wer wem was tut",
  "intro": "Bilde aus den Karten einen Satz im Präsens.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "n",
      "user",
      "Mehdi"
     ],
     [
      "x",
      "hand-helping",
      "helfen"
     ],
     [
      "d",
      "users",
      "die Nachbarn"
     ]
    ],
    "say": "{n:Mehdi} {v:hilft} {d:den Nachbarn}."
   },
   {
    "cue": [
     [
      "n",
      "user",
      "Lena"
     ],
     [
      "x",
      "send",
      "schicken"
     ],
     [
      "d",
      "user",
      "ihr Opa"
     ],
     [
      "a",
      "image",
      "ein Foto"
     ]
    ],
    "say": "{n:Lena} {v:schickt} {d:ihrem Opa} {a:ein Foto}."
   },
   {
    "cue": [
     [
      "n",
      "shirt",
      "die Jacke"
     ],
     [
      "x",
      "sparkles",
      "stehen"
     ],
     [
      "d",
      "user",
      "du"
     ]
    ],
    "say": "{n:Die Jacke} {v:steht} {d:dir} gut."
   },
   {
    "cue": [
     [
      "n",
      "user",
      "ich"
     ],
     [
      "x",
      "users",
      "unterstützen"
     ],
     [
      "a",
      "user",
      "du"
     ]
    ],
    "say": "{n:Ich} {v:unterstütze} {a:dich}."
   },
   {
    "cue": [
     [
      "n",
      "user",
      "wir"
     ],
     [
      "x",
      "party-popper",
      "gratulieren"
     ],
     [
      "d",
      "user",
      "die Lehrerin"
     ]
    ],
    "say": "{n:Wir} {v:gratulieren} {d:der Lehrerin}."
   },
   {
    "cue": [
     [
      "n",
      "users",
      "die Kinder"
     ],
     [
      "x",
      "eye",
      "zuschauen"
     ],
     [
      "d",
      "user",
      "der Zauberer"
     ]
    ],
    "say": "{n:Die Kinder} {v:schauen} {d:dem Zauberer} {t:zu}."
   },
   {
    "cue": [
     [
      "n",
      "user",
      "Kato"
     ],
     [
      "x",
      "book-open",
      "erklären"
     ],
     [
      "d",
      "user",
      "sein Sohn"
     ],
     [
      "a",
      "calculator",
      "die Aufgabe"
     ]
    ],
    "say": "{n:Kato} {v:erklärt} {d:seinem Sohn} {a:die Aufgabe}."
   },
   {
    "cue": [
     [
      "n",
      "cookie",
      "der Kuchen"
     ],
     [
      "x",
      "utensils",
      "schmecken"
     ],
     [
      "d",
      "users",
      "die Gäste"
     ]
    ],
    "say": "{n:Der Kuchen} {v:schmeckt} {d:den Gästen}."
   }
  ]
 },
 "source": {
  "chapter": 31,
  "partners": []
 },
 "exercisePaging": true
});
