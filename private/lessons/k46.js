/* Kapitel 46 (A2). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 46,
 "level": "A2",
 "group": "Satzbau und Nebensätze",
 "title": "weil, dass, wenn: Nebensätze mit Verb am Ende",
 "kicker": "…, weil ich müde bin.",
 "intro": "Mit <b>weil</b>, <b>dass</b> und <b>wenn</b> hängst du einen <b>Nebensatz</b> an einen Hauptsatz. Im Nebensatz wandert das konjugierte Verb ganz ans <b>Ende</b>, und ein <b>Komma</b> trennt die beiden Sätze.",
 "hero": "Ich bleibe heute zu Hause, {e:weil} ich krank {v:bin}.",
 "lemmas": {
  "weil": "weil",
  "dass": "dass",
  "wenn": "wenn",
  "wann": "wann",
  "dann": "dann",
  "denn": "denn",
  "bin": "sein",
  "habe": "haben"
 },
 "understand": [
  {
   "type": "cards",
   "title": "Ein Satz aus zwei Teilen",
   "min": "12rem",
   "items": [
    {
     "t": "Hauptsatz",
     "k": "n",
     "icon": "train-front",
     "s": "kann allein stehen",
     "p": "Er ist ein vollständiger Satz. Das Verb steht wie immer auf Position 2.",
     "ex": "Ich {v:trinke} einen Tee."
    },
    {
     "t": "weil · wenn · dass",
     "k": "ac",
     "icon": "link",
     "s": "die Kupplung",
     "p": "Die Konjunktion verbindet die beiden Teile. Sie steht direkt nach dem Komma, am Anfang vom Nebensatz."
    },
    {
     "t": "Nebensatz",
     "k": "d",
     "icon": "container",
     "s": "kann nicht allein stehen",
     "p": "Er hängt am Hauptsatz wie ein Waggon an der Lok. Allein ist er kein vollständiger Satz.",
     "ex": "…, {e:weil} mir kalt {v:ist}."
    }
   ],
   "foot": "Hauptsatz + Komma + Konjunktion + Nebensatz: <i>Ich trinke einen Tee, weil mir kalt ist.</i>"
  },
  {
   "type": "q3",
   "title": "Welche Frage beantwortet der Nebensatz?",
   "items": [
    {
     "k": "n",
     "icon": "circle-help",
     "q": "Warum?",
     "c": "weil",
     "t": "Der Nebensatz nennt den Grund.",
     "ex": "Kofi lernt Spanisch, {e:weil} seine Freundin aus Chile {v:kommt}."
    },
    {
     "k": "d",
     "icon": "clock",
     "q": "Wann? Unter welcher Bedingung?",
     "c": "wenn",
     "t": "Der Nebensatz nennt die Zeit oder die Bedingung.",
     "ex": "Ich fahre mit dem Rad, {e:wenn} das Wetter gut {v:ist}."
    },
    {
     "k": "a",
     "icon": "message-circle",
     "q": "Was?",
     "c": "dass",
     "t": "Der Nebensatz nennt den Inhalt: was jemand glaubt, sagt, weiß, hofft, denkt …",
     "ex": "Amara sagt, {e:dass} der Kurs heute später {v:beginnt}."
    }
   ]
  },
  {
   "type": "slots",
   "title": "Das konjugierte Verb geht ans Ende",
   "rows": [
    [
     [
      "Ich bleibe heute drinnen,",
      "x",
      "Hauptsatz"
     ],
     [
      "weil",
      "q",
      "Konjunktion"
     ],
     [
      "es",
      "n",
      "Subjekt"
     ],
     [
      "draußen sehr stark",
      "x",
      "…"
     ],
     [
      "schneit",
      "v",
      "Verb"
     ]
    ],
    [
     [
      "Wir gehen spazieren,",
      "x",
      "Hauptsatz"
     ],
     [
      "wenn",
      "q",
      "Konjunktion"
     ],
     [
      "der Regen",
      "n",
      "Subjekt"
     ],
     [
      "endlich",
      "x",
      "…"
     ],
     [
      "aufhört",
      "v",
      "trennbar: zusammen"
     ]
    ],
    [
     [
      "Jonas erzählt,",
      "x",
      "Hauptsatz"
     ],
     [
      "dass",
      "q",
      "Konjunktion"
     ],
     [
      "er",
      "n",
      "Subjekt"
     ],
     [
      "am Montag zum Zahnarzt gehen",
      "x",
      "… + Infinitiv"
     ],
     [
      "muss",
      "v",
      "Modalverb"
     ]
    ]
   ],
   "note": "Reihenfolge im Nebensatz: <b>Konjunktion – Subjekt – … – konjugiertes Verb</b>. Das Subjekt folgt meistens direkt nach der Konjunktion."
  },
  {
   "type": "grid",
   "title": "Was passiert mit den Verbteilen?",
   "head": [
    "Verbtyp",
    "Hauptsatz",
    "Nebensatz (Verb am Ende)"
   ],
   "rows": [
    [
     "einfaches Verb",
     "Der Laden {v:schließt} um acht.",
     "…, dass der Laden um acht {v:schließt}."
    ],
    [
     "trennbares Verb",
     "Der Film {v:fängt} um acht {t:an}.",
     "…, wenn der Film um acht {v:anfängt}."
    ],
    [
     "Modalverb",
     "Ben {v:muss} heute lange {t:arbeiten}.",
     "…, weil Ben heute lange {t:arbeiten} {v:muss}."
    ],
    [
     "Perfekt",
     "Lea {v:hat} den Bus {t:verpasst}.",
     "…, weil Lea den Bus {t:verpasst} {v:hat}."
    ],
    [
     "reflexives Verb",
     "Er {v:freut} sich auf den Urlaub.",
     "…, dass er sich auf den Urlaub {v:freut}."
    ]
   ],
   "foot": "Trennbare Verben stehen im Nebensatz wieder <b>zusammen</b> in einem Wort am Ende (anfängt, aufhört, einkauft). Bei zwei Verben steht der Infinitiv oder das Partizip vor dem konjugierten Verb – das konjugierte Verb ist immer das allerletzte Wort. Das Reflexivpronomen <i>sich</i> steht nach dem Subjekt."
  },
  {
   "type": "grid",
   "title": "Der Nebensatz steht vorn: Verb, Verb",
   "head": [
    "Position 1 (Nebensatz)",
    "Position 2",
    "Rest"
   ],
   "label": false,
   "rows": [
    [
     "{e:Wenn} ich Kopfschmerzen {v:habe},",
     "{v:nehme}",
     "ich eine Tablette."
    ],
    [
     "{e:Weil} der Bus nicht {v:kommt},",
     "{v:gehen}",
     "wir zu Fuß."
    ],
    [
     "{e:Dass} du mitkommst,",
     "{v:freut}",
     "mich sehr."
    ]
   ],
   "foot": "Der ganze Nebensatz zählt als <b>Position 1</b>. Danach kommt sofort das konjugierte Verb vom Hauptsatz auf <b>Position 2</b> und erst dann das Subjekt. So stehen zwei Verben direkt nebeneinander, nur getrennt durch das Komma: <i>… habe, nehme …</i>"
  },
  {
   "type": "note",
   "title": "Wenn …, dann …",
   "text": "Nach einem wenn-Satz beginnt der Hauptsatz oft mit {e:dann}. {e:dann} steht auf Position 1 im Hauptsatz, das Verb bleibt auf Position 2: {e:Wenn} ich Kopfschmerzen {v:habe}, {e:dann} {v:nehme} ich eine Tablette. Beides ist richtig – mit und ohne dann."
  },
  {
   "type": "note",
   "title": "Was steht gern vorn?",
   "text": "wenn-Sätze stehen sehr oft am Satzanfang ({e:Wenn} es regnet, …). weil-Sätze und dass-Sätze stehen meistens hinter dem Hauptsatz. Am Anfang findest du sie nur selten."
  },
  {
   "type": "note",
   "title": "Komma nicht vergessen",
   "text": "Zwischen Hauptsatz und Nebensatz steht immer ein Komma – egal, welcher Satz zuerst kommt: Ich komme mit{e:,} wenn ich Zeit habe. / Wenn ich Zeit habe{e:,} komme ich mit."
  },
  {
   "type": "grid",
   "title": "wann oder wenn?",
   "head": [
    "",
    "Wortart",
    "Beispiel"
   ],
   "rows": [
    [
     "wann?",
     "Fragewort",
     "{e:Wann} {v:beginnt} das Konzert? – Um acht."
    ],
    [
     "wenn",
     "Konjunktion",
     "Ich rufe dich an, {e:wenn} das Konzert {v:beginnt}."
    ]
   ],
   "foot": "Mit <b>wann</b> fragst du nach der Zeit. <b>wenn</b> stellt keine Frage, sondern verbindet zwei Sätze."
  },
  {
   "type": "grid",
   "title": "Vergleich: weil oder denn?",
   "head": [
    "",
    "Beispiel",
    "Verb"
   ],
   "rows": [
    [
     "denn (Hauptsatz)",
     "Ich bleibe zu Hause, {e:denn} ich {v:bin} krank.",
     "Position 2"
    ],
    [
     "weil (Nebensatz)",
     "Ich bleibe zu Hause, {e:weil} ich krank {v:bin}.",
     "am Ende"
    ]
   ],
   "foot": "Beide nennen einen Grund. Nach <b>denn</b> folgt ein Hauptsatz (Kapitel 44), nach <b>weil</b> ein Nebensatz mit dem Verb am Ende."
  },
  {
   "type": "merk",
   "text": "weil · dass · wenn → Komma → das Verb ans Ende!"
  }
 ],
 "examples": [
  "Ich mache das Fenster auf, {e:weil} es hier so warm {v:ist}.",
  "Wanjiru hofft, {e:dass} sie die Wohnung {v:bekommt}.",
  "{e:Wenn} du Hilfe {v:brauchst}, {v:ruf} mich an.",
  "Ich weiß, {e:dass} du morgen früh {t:aufstehen} {v:musst}.",
  "Er ist sauer, {e:weil} er den Zug {t:verpasst} {v:hat}.",
  "{e:Wenn} der Film {v:anfängt}, {e:dann} {v:mache} ich das Handy aus.",
  "{e:Wann} {v:kommst} du? – {e:Wenn} ich mit der Arbeit fertig {v:bin}."
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "choice",
   "title": "weil, dass oder wenn?",
   "instr": "Wähle die Konjunktion, die passt.",
   "source": {
    "chapter": 46,
    "exercise": "6"
   },
   "items": [
    "Kofi trinkt schon den dritten Kaffee, ((weil|dass|wenn)) er heute sehr müde ist.",
    "Ich hoffe, ((dass|weil|wenn)) der Regen bald aufhört.",
    "Ruf mich bitte an, ((wenn|dass|weil)) dein Zug in Bremen ankommt.",
    "Mira erzählt, ((dass|wenn|weil)) ihre Schwester ein Baby bekommen hat.",
    "Wir können heute nicht picknicken, ((weil|dass|wenn)) es seit dem Morgen regnet.",
    "((Wenn|Dass|Weil)) das Wasser kocht, gibst du die Nudeln hinein.",
    "Weißt du, ((dass|weil|wenn)) der Supermarkt heute geschlossen ist?",
    "Tarek lernt jeden Abend Vokabeln, ((weil|dass|wenn)) er im Mai eine Prüfung hat."
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "order",
   "title": "Nebensätze bauen",
   "instr": "Bau den ganzen Satz. Im Nebensatz kommt das konjugierte Verb ans Ende.",
   "source": {
    "chapter": 46,
    "exercise": "1"
   },
   "items": [
    {
     "tiles": [
      "Ich glaube,",
      "dass",
      "Jonas",
      "gern",
      "kocht"
     ],
     "ok": [
      "Ich glaube, dass Jonas gern kocht"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Er kocht oft für Freunde,",
      "weil",
      "er",
      "nicht",
      "allein essen",
      "will"
     ],
     "ok": [
      "Er kocht oft für Freunde, weil er nicht allein essen will"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Er freut sich sehr,",
      "wenn",
      "seine Gäste",
      "alles",
      "aufessen"
     ],
     "ok": [
      "Er freut sich sehr, wenn seine Gäste alles aufessen"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Amara bleibt im Bett,",
      "weil",
      "sie",
      "Fieber",
      "hat"
     ],
     "ok": [
      "Amara bleibt im Bett, weil sie Fieber hat"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Ihre Mutter meint,",
      "dass",
      "sie",
      "viel Tee",
      "trinken",
      "soll"
     ],
     "ok": [
      "Ihre Mutter meint, dass sie viel Tee trinken soll"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Sie geht morgen zur Ärztin,",
      "wenn",
      "das Fieber",
      "nicht",
      "weggeht"
     ],
     "ok": [
      "Sie geht morgen zur Ärztin, wenn das Fieber nicht weggeht"
     ],
     "end": "."
    },
    {
     "tiles": [
      "Ich weiß,",
      "dass",
      "du",
      "morgen",
      "früh aufstehen",
      "musst"
     ],
     "ok": [
      "Ich weiß, dass du morgen früh aufstehen musst"
     ],
     "end": "."
    }
   ]
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Warum? Antworte mit weil",
   "instr": "Antworte im ganzen Satz: erst der Hauptsatz, dann der weil-Satz. Bei einer du-Frage beginnst du mit ich. Den Grund findest du in Klammern.",
   "commas": true,
   "source": {
    "chapter": 46,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Warum isst du nichts? (Ich habe keinen Hunger.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich esse nichts, weil ich keinen Hunger habe"
     ]
    },
    {
     "q": "Warum bist du so müde? (Ich musste die ganze Nacht lernen.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin so müde, weil ich die ganze Nacht lernen musste"
     ]
    },
    {
     "q": "Warum machst du die Heizung an? (Es ist so kalt.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich mache die Heizung an, weil es so kalt ist"
     ]
    },
    {
     "q": "Warum antwortet Lena nicht? (Sie räumt gerade die Küche auf.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Lena antwortet nicht, weil sie gerade die Küche aufräumt",
      "Sie antwortet nicht, weil sie gerade die Küche aufräumt"
     ]
    },
    {
     "q": "Warum hast du nicht geschrieben? (Ich wollte dich nicht nerven.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe nicht geschrieben, weil ich dich nicht nerven wollte"
     ]
    },
    {
     "q": "Warum nimmst du ein Taxi? (Der letzte Bus ist schon weg.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich nehme ein Taxi, weil der letzte Bus schon weg ist"
     ]
    }
   ]
  },
  {
   "id": "u4",
   "type": "choice",
   "title": "weil oder denn?",
   "instr": "Schau, wo das Verb steht: am Ende → weil, auf Position 2 → denn.",
   "source": {
    "chapter": 46,
    "exercise": "2"
   },
   "items": [
    "Ich koche heute nicht, ((weil|denn)) ich keine Lust habe.",
    "Ich koche heute nicht, ((denn|weil)) ich habe keine Lust.",
    "Sami fehlt heute, ((weil|denn)) er zum Arzt gehen muss.",
    "Sami fehlt heute, ((denn|weil)) er muss zum Arzt gehen.",
    "Wir nehmen die Bahn, ((weil|denn)) das billiger ist.",
    "Wir nehmen die Bahn, ((denn|weil)) das ist billiger."
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "type",
   "title": "Was glaubst du? (dass)",
   "instr": "Kato ist heute nicht zur Arbeit gekommen. Die Kolleginnen raten. Schreib den dass-Satz.",
   "commas": true,
   "source": {
    "chapter": 46,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Er ist erkältet.",
     "pre": "Ich glaube,",
     "end": ".",
     "ok": [
      "dass er erkältet ist"
     ]
    },
    {
     "q": "Er hat verschlafen.",
     "pre": "Ich denke,",
     "end": ".",
     "ok": [
      "dass er verschlafen hat"
     ]
    },
    {
     "q": "Sein Sohn hat Fieber.",
     "pre": "Ich glaube,",
     "end": ".",
     "ok": [
      "dass sein Sohn Fieber hat"
     ]
    },
    {
     "q": "Er muss zum Zahnarzt.",
     "pre": "Ich vermute,",
     "end": ".",
     "ok": [
      "dass er zum Zahnarzt muss"
     ]
    },
    {
     "q": "Er will heute zu Hause arbeiten.",
     "pre": "Ich denke,",
     "end": ".",
     "ok": [
      "dass er heute zu Hause arbeiten will"
     ]
    },
    {
     "q": "Er zieht heute um.",
     "pre": "Ich glaube,",
     "end": ".",
     "ok": [
      "dass er heute umzieht"
     ]
    },
    {
     "q": "Er bringt seine Tochter zur Schule.",
     "pre": "Ich vermute,",
     "end": ".",
     "ok": [
      "dass er seine Tochter zur Schule bringt"
     ]
    },
    {
     "q": "Er holt seine Eltern vom Bahnhof ab.",
     "pre": "Ich denke,",
     "end": ".",
     "ok": [
      "dass er seine Eltern vom Bahnhof abholt"
     ]
    },
    {
     "q": "Er hat den Termin vergessen.",
     "pre": "Ich glaube,",
     "end": ".",
     "ok": [
      "dass er den Termin vergessen hat"
     ]
    },
    {
     "q": "Er erholt sich von einer langen Reise.",
     "pre": "Ich vermute,",
     "end": ".",
     "ok": [
      "dass er sich von einer langen Reise erholt"
     ]
    }
   ]
  },
  {
   "id": "u6",
   "type": "type",
   "title": "Wann? Antworte mit wenn",
   "instr": "Was macht Wanjiru, wenn …? Schreib den wenn-Satz mit der Information in Klammern.",
   "commas": true,
   "source": {
    "chapter": 46,
    "exercise": "4a"
   },
   "items": [
    {
     "q": "Wann fährt sie mit dem Rad zur Arbeit? (Es regnet nicht.)",
     "pre": "Sie fährt mit dem Rad zur Arbeit,",
     "end": ".",
     "ok": [
      "wenn es nicht regnet"
     ]
    },
    {
     "q": "Wann backt sie einen Kuchen? (Ihre Freundinnen kommen zu Besuch.)",
     "pre": "Sie backt einen Kuchen,",
     "end": ".",
     "ok": [
      "wenn ihre Freundinnen zu Besuch kommen"
     ]
    },
    {
     "q": "Wann ruft sie ihre Mutter an? (Sie hat am Abend frei.)",
     "pre": "Sie ruft ihre Mutter an,",
     "end": ".",
     "ok": [
      "wenn sie am Abend frei hat"
     ]
    },
    {
     "q": "Wann freut sie sich besonders? (Sie trifft sich mit ihrem Bruder.)",
     "pre": "Sie freut sich besonders,",
     "end": ".",
     "ok": [
      "wenn sie sich mit ihrem Bruder trifft"
     ]
    },
    {
     "q": "Wann ist sie schlecht gelaunt? (Sie muss am Wochenende arbeiten.)",
     "pre": "Sie ist schlecht gelaunt,",
     "end": ".",
     "ok": [
      "wenn sie am Wochenende arbeiten muss"
     ]
    },
    {
     "q": "Wann macht sie das Handy aus? (Sie schaut einen Film an.)",
     "pre": "Sie macht das Handy aus,",
     "end": ".",
     "ok": [
      "wenn sie einen Film anschaut"
     ]
    }
   ]
  },
  {
   "id": "u7",
   "type": "type",
   "title": "Der wenn-Satz nach vorn",
   "instr": "Schreib den Satz neu und beginne mit dem wenn-Satz. Achtung: Verb, Verb! Du darfst den Hauptsatz auch mit dann beginnen.",
   "commas": true,
   "source": {
    "chapter": 46,
    "exercise": "4b"
   },
   "items": [
    {
     "q": "Sie fährt mit dem Rad zur Arbeit, wenn es nicht regnet.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn es nicht regnet, fährt sie mit dem Rad zur Arbeit",
      "Wenn es nicht regnet, dann fährt sie mit dem Rad zur Arbeit"
     ]
    },
    {
     "q": "Sie backt einen Kuchen, wenn ihre Freundinnen zu Besuch kommen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn ihre Freundinnen zu Besuch kommen, backt sie einen Kuchen",
      "Wenn ihre Freundinnen zu Besuch kommen, dann backt sie einen Kuchen"
     ]
    },
    {
     "q": "Sie ruft ihre Mutter an, wenn sie am Abend frei hat.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn sie am Abend frei hat, ruft sie ihre Mutter an",
      "Wenn sie am Abend frei hat, dann ruft sie ihre Mutter an"
     ]
    },
    {
     "q": "Sie freut sich besonders, wenn sie sich mit ihrem Bruder trifft.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn sie sich mit ihrem Bruder trifft, freut sie sich besonders",
      "Wenn sie sich mit ihrem Bruder trifft, dann freut sie sich besonders"
     ]
    },
    {
     "q": "Sie ist schlecht gelaunt, wenn sie am Wochenende arbeiten muss.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn sie am Wochenende arbeiten muss, ist sie schlecht gelaunt",
      "Wenn sie am Wochenende arbeiten muss, dann ist sie schlecht gelaunt"
     ]
    },
    {
     "q": "Sie macht das Handy aus, wenn sie einen Film anschaut.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn sie einen Film anschaut, macht sie das Handy aus",
      "Wenn sie einen Film anschaut, dann macht sie das Handy aus"
     ]
    }
   ]
  },
  {
   "id": "u8",
   "type": "fill",
   "title": "wann oder wenn?",
   "instr": "Ergänze wann (Fragewort) oder wenn (Konjunktion).",
   "source": {
    "chapter": 46,
    "exercise": "5"
   },
   "items": [
    "[[Wann]] fängt der Film an? – Um halb neun.",
    "[[Wenn]] du Hunger hast, mache ich dir ein Brot.",
    "[[Wann]] besuchst du deine Oma? – Vielleicht am Sonntag, [[wenn]] das Wetter schön ist.",
    "[[Wann]] ist die Prüfung? – Das weiß ich noch nicht. [[Wenn]] ich es weiß, sage ich es dir.",
    "Ich rufe dich an, [[wenn]] ich zu Hause bin."
   ],
   "perGap": true
  },
  {
   "id": "u9",
   "type": "fill",
   "title": "Ein Brief an Oma",
   "instr": "Elif hat eine neue Stelle. Ergänze weil, dass oder wenn.",
   "source": {
    "chapter": 46,
    "exercise": "6"
   },
   "items": [
    "Liebe Oma, ich schreibe dir, [[weil]] ich eine tolle Neuigkeit habe.",
    "Der Bäcker hat gestern gesagt, [[dass]] ich ab Montag bei ihm arbeiten kann.",
    "Ich muss um vier Uhr aufstehen, [[weil]] die Bäckerei schon um sechs öffnet.",
    "[[Wenn]] ich mittags nach Hause komme, schlafe ich erst einmal.",
    "Mama glaubt, [[dass]] die Arbeit zu anstrengend für mich ist.",
    "Ich bringe dir immer ein frisches Brot mit, [[wenn]] ich dich sonntags besuche.",
    "Ich hoffe, [[dass]] es dir gut geht.",
    "Schreib mir bitte, [[wenn]] du Zeit hast. Deine Elif"
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Training: Ja, weil …",
   "instr": "Antworte mit Ja und einem weil-Satz. Das Verb kommt ans Ende.",
   "commas": true,
   "source": {
    "chapter": 46,
    "training": "weil-Antworten"
   },
   "items": [
    {
     "q": "Du bleibst zu Hause? Regnet es?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich bleibe zu Hause, weil es regnet",
      "Ich bleibe zu Hause, weil es regnet",
      "Ja, weil es regnet"
     ]
    },
    {
     "q": "Du kaufst die Schuhe nicht? Sind sie zu teuer?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich kaufe die Schuhe nicht, weil sie zu teuer sind",
      "Ja, ich kaufe sie nicht, weil sie zu teuer sind",
      "Ich kaufe die Schuhe nicht, weil sie zu teuer sind",
      "Ich kaufe sie nicht, weil sie zu teuer sind",
      "Ja, weil sie zu teuer sind"
     ]
    },
    {
     "q": "Du gehst früh ins Bett? Bist du müde?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich gehe früh ins Bett, weil ich müde bin",
      "Ich gehe früh ins Bett, weil ich müde bin",
      "Ja, weil ich müde bin"
     ]
    },
    {
     "q": "Du rufst Ben an? Hast du eine Frage?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich rufe Ben an, weil ich eine Frage habe",
      "Ja, ich rufe ihn an, weil ich eine Frage habe",
      "Ich rufe Ben an, weil ich eine Frage habe",
      "Ich rufe ihn an, weil ich eine Frage habe",
      "Ja, weil ich eine Frage habe"
     ]
    },
    {
     "q": "Du lernst am Wochenende? Schreibst du am Montag einen Test?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich lerne am Wochenende, weil ich am Montag einen Test schreibe",
      "Ich lerne am Wochenende, weil ich am Montag einen Test schreibe",
      "Ja, weil ich am Montag einen Test schreibe"
     ]
    },
    {
     "q": "Du fährst mit dem Rad? Ist das Auto in der Werkstatt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich fahre mit dem Rad, weil das Auto in der Werkstatt ist",
      "Ich fahre mit dem Rad, weil das Auto in der Werkstatt ist",
      "Ja, weil das Auto in der Werkstatt ist"
     ]
    },
    {
     "q": "Du kochst heute nicht? Gehst du essen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich koche heute nicht, weil ich essen gehe",
      "Ich koche heute nicht, weil ich essen gehe",
      "Ja, weil ich essen gehe"
     ]
    },
    {
     "q": "Du ziehst eine Jacke an? Ist es draußen kalt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich ziehe eine Jacke an, weil es draußen kalt ist",
      "Ich ziehe eine Jacke an, weil es draußen kalt ist",
      "Ja, weil es draußen kalt ist"
     ]
    }
   ]
  },
  {
   "id": "t2",
   "type": "type",
   "title": "Training: Gut, dass …",
   "instr": "Reagiere auf die gute Nachricht mit „Gut, dass …“.",
   "commas": true,
   "source": {
    "chapter": 46,
    "training": "Schade, dass …"
   },
   "items": [
    {
     "q": "Der Bus kommt pünktlich.",
     "pre": "Gut,",
     "end": ".",
     "ok": [
      "dass der Bus pünktlich kommt"
     ]
    },
    {
     "q": "Du bist wieder gesund.",
     "pre": "Gut,",
     "end": ".",
     "ok": [
      "dass du wieder gesund bist"
     ]
    },
    {
     "q": "Die Sonne scheint wieder.",
     "pre": "Gut,",
     "end": ".",
     "ok": [
      "dass die Sonne wieder scheint"
     ]
    },
    {
     "q": "Lea ruft gleich zurück.",
     "pre": "Gut,",
     "end": ".",
     "ok": [
      "dass Lea gleich zurückruft"
     ]
    },
    {
     "q": "Wir können morgen ausschlafen.",
     "pre": "Gut,",
     "end": ".",
     "ok": [
      "dass wir morgen ausschlafen können"
     ]
    },
    {
     "q": "Ihr habt den Schlüssel gefunden.",
     "pre": "Gut,",
     "end": ".",
     "ok": [
      "dass ihr den Schlüssel gefunden habt"
     ]
    },
    {
     "q": "Er entschuldigt sich.",
     "pre": "Gut,",
     "end": ".",
     "ok": [
      "dass er sich entschuldigt"
     ]
    },
    {
     "q": "Sie muss heute nicht arbeiten.",
     "pre": "Gut,",
     "end": ".",
     "ok": [
      "dass sie heute nicht arbeiten muss"
     ]
    },
    {
     "q": "Der Laden hat noch offen.",
     "pre": "Gut,",
     "end": ".",
     "ok": [
      "dass der Laden noch offen hat"
     ]
    }
   ]
  },
  {
   "id": "t3",
   "type": "type",
   "title": "Training: Ich freue mich, wenn …",
   "instr": "Vielleicht passiert das. Sag, dass du dich dann freust: „Ich freue mich, wenn …“.",
   "commas": true,
   "source": {
    "chapter": 46,
    "training": "froh, wenn …"
   },
   "items": [
    {
     "q": "Vielleicht ruft Oma heute an.",
     "pre": "Ich freue mich,",
     "end": ".",
     "ok": [
      "wenn Oma heute anruft"
     ]
    },
    {
     "q": "Vielleicht bekommen wir ein Geschenk.",
     "pre": "Ich freue mich,",
     "end": ".",
     "ok": [
      "wenn wir ein Geschenk bekommen"
     ]
    },
    {
     "q": "Vielleicht hat Pia am Freitag Zeit.",
     "pre": "Ich freue mich,",
     "end": ".",
     "ok": [
      "wenn Pia am Freitag Zeit hat"
     ]
    },
    {
     "q": "Vielleicht schneit es morgen.",
     "pre": "Ich freue mich,",
     "end": ".",
     "ok": [
      "wenn es morgen schneit"
     ]
    },
    {
     "q": "Vielleicht kann Ali mitkommen.",
     "pre": "Ich freue mich,",
     "end": ".",
     "ok": [
      "wenn Ali mitkommen kann"
     ]
    },
    {
     "q": "Vielleicht gewinnt unser Team.",
     "pre": "Ich freue mich,",
     "end": ".",
     "ok": [
      "wenn unser Team gewinnt"
     ]
    },
    {
     "q": "Vielleicht muss ich nicht so früh aufstehen.",
     "pre": "Ich freue mich,",
     "end": ".",
     "ok": [
      "wenn ich nicht so früh aufstehen muss"
     ]
    },
    {
     "q": "Vielleicht kommt das Paket heute an.",
     "pre": "Ich freue mich,",
     "end": ".",
     "ok": [
      "wenn das Paket heute ankommt"
     ]
    }
   ]
  },
  {
   "id": "t4",
   "type": "type",
   "title": "Training: Wenn …, … ich auch.",
   "instr": "Du machst mit! Beginne mit dem wenn-Satz. Im Hauptsatz kommt zuerst das Verb, dann „ich auch“ (bei trennbaren Verben steht die Vorsilbe wie mit- oder aus- ganz am Ende). Achtung: Verb, Verb.",
   "commas": true,
   "source": {
    "chapter": 46,
    "training": "Wenn-Satz vorn"
   },
   "items": [
    {
     "q": "Lina tanzt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn Lina tanzt, tanze ich auch",
      "Wenn Lina tanzt, dann tanze ich auch"
     ]
    },
    {
     "q": "Die Kinder schwimmen im See.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn die Kinder im See schwimmen, schwimme ich auch",
      "Wenn die Kinder im See schwimmen, dann schwimme ich auch"
     ]
    },
    {
     "q": "Mein Bruder fährt ans Meer.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn mein Bruder ans Meer fährt, fahre ich auch",
      "Wenn mein Bruder ans Meer fährt, dann fahre ich auch",
      "Wenn mein Bruder ans Meer fährt, fahre ich auch ans Meer",
      "Wenn mein Bruder ans Meer fährt, dann fahre ich auch ans Meer"
     ]
    },
    {
     "q": "Sie lacht.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn sie lacht, lache ich auch",
      "Wenn sie lacht, dann lache ich auch"
     ]
    },
    {
     "q": "Die Nachbarn feiern.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn die Nachbarn feiern, feiere ich auch",
      "Wenn die Nachbarn feiern, dann feiere ich auch"
     ]
    },
    {
     "q": "Er wartet.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn er wartet, warte ich auch",
      "Wenn er wartet, dann warte ich auch"
     ]
    },
    {
     "q": "Ihr kommt mit.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn ihr mitkommt, komme ich auch mit",
      "Wenn ihr mitkommt, dann komme ich auch mit",
      "Wenn ihr mitkommt, komme ich auch",
      "Wenn ihr mitkommt, dann komme ich auch"
     ]
    },
    {
     "q": "Du steigst aus.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn du aussteigst, steige ich auch aus",
      "Wenn du aussteigst, dann steige ich auch aus"
     ]
    },
    {
     "q": "Meine Kollegin geht nach Hause.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn meine Kollegin nach Hause geht, gehe ich auch",
      "Wenn meine Kollegin nach Hause geht, dann gehe ich auch",
      "Wenn meine Kollegin nach Hause geht, gehe ich auch nach Hause",
      "Wenn meine Kollegin nach Hause geht, dann gehe ich auch nach Hause"
     ]
    }
   ]
  },
  {
   "id": "p7-1",
   "type": "type",
   "title": "Wechselspiel: Rolle A",
   "instr": "Du bist Person A. Bau aus den Wörtern die Frage oder die Antwort. Konjugiere die Verben. Im Nebensatz steht das Verb am Ende, nach einem wenn-Satz vorn kommt sofort das Verb.",
   "commas": true,
   "source": {
    "partner": "P7",
    "exercise": "A1–A18"
   },
   "items": [
    {
     "q": "Wanjiru (Gärtnerin) – 1: Bau die Frage: Warum · sie · aufstehen · jeden Morgen um fünf Uhr",
     "pre": "",
     "end": "?",
     "ok": [
      "Warum steht sie jeden Morgen um fünf Uhr auf"
     ]
    },
    {
     "q": "Wanjiru (Gärtnerin) – 2: Frage: Was macht sie, wenn es lange nicht regnet? Bau die Antwort: sie · gießen · zweimal am Tag",
     "pre": "Wenn es lange nicht regnet,",
     "end": ".",
     "ok": [
      "gießt sie zweimal am Tag",
      "dann gießt sie zweimal am Tag"
     ]
    },
    {
     "q": "Wanjiru (Gärtnerin) – 3: Bau die Frage: Was · über Blumen · sie · denken",
     "pre": "",
     "end": "?",
     "ok": [
      "Was denkt sie über Blumen"
     ]
    },
    {
     "q": "Kofi (Koch) – 4: Frage: Warum kommt er erst um Mitternacht nach Hause? Bau die Antwort: Weil · im Restaurant · er · arbeiten",
     "pre": "",
     "end": ".",
     "ok": [
      "Weil er im Restaurant arbeitet"
     ]
    },
    {
     "q": "Kofi (Koch) – 5: Bau die Frage: wenn · frei · er · haben",
     "pre": "Was macht er,",
     "end": "?",
     "ok": [
      "wenn er frei hat"
     ]
    },
    {
     "q": "Kofi (Koch) – 6: Frage: Was denkt er über Fast Food? Bau die Antwort: dass · nicht gesund · Fast Food · sein",
     "pre": "Er denkt,",
     "end": ".",
     "ok": [
      "dass Fast Food nicht gesund ist"
     ]
    },
    {
     "q": "Lotta (5 Jahre alt) – 7: Bau die Frage: Warum · sie · so laut · weinen",
     "pre": "",
     "end": "?",
     "ok": [
      "Warum weint sie so laut"
     ]
    },
    {
     "q": "Lotta (5 Jahre alt) – 8: Frage: Was macht sie, wenn sie Angst hat? Bau die Antwort: sie · laufen · zu ihrem Papa",
     "pre": "Wenn sie Angst hat,",
     "end": ".",
     "ok": [
      "läuft sie zu ihrem Papa",
      "dann läuft sie zu ihrem Papa"
     ]
    },
    {
     "q": "Lotta (5 Jahre alt) – 9: Bau die Frage: Was · über Gemüse · sie · denken",
     "pre": "",
     "end": "?",
     "ok": [
      "Was denkt sie über Gemüse"
     ]
    },
    {
     "q": "Amara und Ben (Reisefans) – 10: Frage: Warum packen sie ihre Koffer? Bau die Antwort: Weil · morgen · sie · nach Kenia · fliegen",
     "pre": "",
     "end": ".",
     "ok": [
      "Weil sie morgen nach Kenia fliegen"
     ]
    },
    {
     "q": "Amara und Ben (Reisefans) – 11: Bau die Frage: wenn · im Urlaub · sie · sein",
     "pre": "Was machen sie,",
     "end": "?",
     "ok": [
      "wenn sie im Urlaub sind"
     ]
    },
    {
     "q": "Amara und Ben (Reisefans) – 12: Frage: Was denken sie über Hotels? Bau die Antwort: dass · oft · zu teuer · Hotels · sein",
     "pre": "Sie denken,",
     "end": ".",
     "ok": [
      "dass Hotels oft zu teuer sind"
     ]
    },
    {
     "q": "Tarek (Student) – 13: Bau die Frage: Warum · er · einschlafen · in der Vorlesung",
     "pre": "",
     "end": "?",
     "ok": [
      "Warum schläft er in der Vorlesung ein"
     ]
    },
    {
     "q": "Tarek (Student) – 14: Frage: Was macht er, wenn er eine Prüfung hat? Bau die Antwort: er · lernen · mit Freunden · in der Bibliothek",
     "pre": "Wenn er eine Prüfung hat,",
     "end": ".",
     "ok": [
      "lernt er mit Freunden in der Bibliothek",
      "lernt er in der Bibliothek mit Freunden",
      "dann lernt er mit Freunden in der Bibliothek",
      "dann lernt er in der Bibliothek mit Freunden"
     ]
    },
    {
     "q": "Tarek (Student) – 15: Bau die Frage: Was · über den Montag · er · denken",
     "pre": "",
     "end": "?",
     "ok": [
      "Was denkt er über den Montag"
     ]
    },
    {
     "q": "Frau Weber (neugierige Nachbarin) – 16: Frage: Warum steht sie immer am Fenster? Bau die Antwort: Weil · alles · sie · wissen · wollen",
     "pre": "",
     "end": ".",
     "ok": [
      "Weil sie alles wissen will"
     ]
    },
    {
     "q": "Frau Weber (neugierige Nachbarin) – 17: Bau die Frage: wenn · ein Paket für die Nachbarn · kommen",
     "pre": "Was macht sie,",
     "end": "?",
     "ok": [
      "wenn ein Paket für die Nachbarn kommt"
     ]
    },
    {
     "q": "Frau Weber (neugierige Nachbarin) – 18: Frage: Was denkt sie über die neuen Nachbarn? Bau die Antwort: dass · zu laut · die neuen Nachbarn · sein",
     "pre": "Sie denkt,",
     "end": ".",
     "ok": [
      "dass die neuen Nachbarn zu laut sind"
     ]
    }
   ]
  },
  {
   "id": "p7-2",
   "type": "type",
   "title": "Wechselspiel: Rolle B",
   "instr": "Jetzt bist du Person B: Du baust die anderen Fragen und Antworten. Konjugiere die Verben und achte auf die Position.",
   "commas": true,
   "source": {
    "partner": "P7",
    "exercise": "B1–B18"
   },
   "items": [
    {
     "q": "Wanjiru (Gärtnerin) – 1: Frage: Warum steht sie jeden Morgen um fünf Uhr auf? Bau die Antwort: Weil · ihre Pflanzen · gießen · sie · müssen",
     "pre": "",
     "end": ".",
     "ok": [
      "Weil sie ihre Pflanzen gießen muss"
     ]
    },
    {
     "q": "Wanjiru (Gärtnerin) – 2: Bau die Frage: wenn · lange · nicht · es · regnen",
     "pre": "Was macht sie,",
     "end": "?",
     "ok": [
      "wenn es lange nicht regnet"
     ]
    },
    {
     "q": "Wanjiru (Gärtnerin) – 3: Frage: Was denkt sie über Blumen? Bau die Antwort: dass · Blumen · glücklich · machen",
     "pre": "Sie denkt,",
     "end": ".",
     "ok": [
      "dass Blumen glücklich machen"
     ]
    },
    {
     "q": "Kofi (Koch) – 4: Bau die Frage: Warum · er · kommen · erst um Mitternacht · nach Hause",
     "pre": "",
     "end": "?",
     "ok": [
      "Warum kommt er erst um Mitternacht nach Hause"
     ]
    },
    {
     "q": "Kofi (Koch) – 5: Frage: Was macht er, wenn er frei hat? Bau die Antwort: er · kochen · für seine Familie",
     "pre": "Wenn er frei hat,",
     "end": ".",
     "ok": [
      "kocht er für seine Familie",
      "dann kocht er für seine Familie"
     ]
    },
    {
     "q": "Kofi (Koch) – 6: Bau die Frage: Was · er · über Fast Food · denken",
     "pre": "",
     "end": "?",
     "ok": [
      "Was denkt er über Fast Food"
     ]
    },
    {
     "q": "Lotta (5 Jahre alt) – 7: Frage: Warum weint sie so laut? Bau die Antwort: Weil · auf den Boden · ihr Eis · fallen (Perfekt)",
     "pre": "",
     "end": ".",
     "ok": [
      "Weil ihr Eis auf den Boden gefallen ist"
     ]
    },
    {
     "q": "Lotta (5 Jahre alt) – 8: Bau die Frage: wenn · Angst · sie · haben",
     "pre": "Was macht sie,",
     "end": "?",
     "ok": [
      "wenn sie Angst hat"
     ]
    },
    {
     "q": "Lotta (5 Jahre alt) – 9: Frage: Was denkt sie über Gemüse? Bau die Antwort: dass · Gemüse · schmecken · komisch",
     "pre": "Sie denkt,",
     "end": ".",
     "ok": [
      "dass Gemüse komisch schmeckt"
     ]
    },
    {
     "q": "Amara und Ben (Reisefans) – 10: Bau die Frage: Warum · ihre Koffer · sie (Plural) · packen",
     "pre": "",
     "end": "?",
     "ok": [
      "Warum packen sie ihre Koffer"
     ]
    },
    {
     "q": "Amara und Ben (Reisefans) – 11: Frage: Was machen sie, wenn sie im Urlaub sind? Bau die Antwort: sie · fotografieren · alles",
     "pre": "Wenn sie im Urlaub sind,",
     "end": ".",
     "ok": [
      "fotografieren sie alles",
      "dann fotografieren sie alles"
     ]
    },
    {
     "q": "Amara und Ben (Reisefans) – 12: Bau die Frage: Was · über Hotels · sie (Plural) · denken",
     "pre": "",
     "end": "?",
     "ok": [
      "Was denken sie über Hotels"
     ]
    },
    {
     "q": "Tarek (Student) – 13: Frage: Warum schläft er in der Vorlesung ein? Bau die Antwort: Weil · die ganze Nacht · er · spielen (Perfekt)",
     "pre": "",
     "end": ".",
     "ok": [
      "Weil er die ganze Nacht gespielt hat"
     ]
    },
    {
     "q": "Tarek (Student) – 14: Bau die Frage: wenn · eine Prüfung · er · haben",
     "pre": "Was macht er,",
     "end": "?",
     "ok": [
      "wenn er eine Prüfung hat"
     ]
    },
    {
     "q": "Tarek (Student) – 15: Frage: Was denkt er über den Montag? Bau die Antwort: dass · zu früh · der Montag · anfangen",
     "pre": "Er denkt,",
     "end": ".",
     "ok": [
      "dass der Montag zu früh anfängt"
     ]
    },
    {
     "q": "Frau Weber (neugierige Nachbarin) – 16: Bau die Frage: Warum · sie · stehen · immer · am Fenster",
     "pre": "",
     "end": "?",
     "ok": [
      "Warum steht sie immer am Fenster"
     ]
    },
    {
     "q": "Frau Weber (neugierige Nachbarin) – 17: Frage: Was macht sie, wenn ein Paket für die Nachbarn kommt? Bau die Antwort: sie · es · annehmen",
     "pre": "Wenn ein Paket für die Nachbarn kommt,",
     "end": ".",
     "ok": [
      "nimmt sie es an",
      "dann nimmt sie es an"
     ]
    },
    {
     "q": "Frau Weber (neugierige Nachbarin) – 18: Bau die Frage: Was · über die neuen Nachbarn · sie · denken",
     "pre": "",
     "end": "?",
     "ok": [
      "Was denkt sie über die neuen Nachbarn"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "weil, dass, wenn – laut gesagt",
  "intro": "Lies den Impuls, sag den ganzen Satz laut und deck dann die Lösung auf. Bei den wenn-Karten zeigt „Mit dann“ die zweite Variante.",
  "altLabel": "Mit dann",
  "items": [
   {
    "cue": [
     [
      "x",
      "umbrella",
      "Du nimmst den Schirm mit?"
     ],
     [
      "x",
      "cloud-rain",
      "Regnet es gleich?"
     ]
    ],
    "say": "Ja, ich nehme den Schirm mit, {e:weil} es gleich {v:regnet}."
   },
   {
    "cue": [
     [
      "x",
      "bed",
      "Du bleibst im Bett?"
     ],
     [
      "x",
      "thermometer",
      "Hast du Fieber?"
     ]
    ],
    "say": "Ja, ich bleibe im Bett, {e:weil} ich Fieber {v:habe}."
   },
   {
    "cue": [
     [
      "x",
      "party-popper",
      "Du kommst nicht zur Party?"
     ],
     [
      "x",
      "briefcase",
      "Musst du arbeiten?"
     ]
    ],
    "say": "Ja, ich komme nicht zur Party, {e:weil} ich {t:arbeiten} {v:muss}."
   },
   {
    "cue": [
     [
      "x",
      "salad",
      "Du isst kein Fleisch?"
     ],
     [
      "x",
      "leaf",
      "Bist du Vegetarier?"
     ]
    ],
    "say": "Ja, ich esse kein Fleisch, {e:weil} ich Vegetarier {v:bin}."
   },
   {
    "cue": [
     [
      "x",
      "footprints",
      "Du gehst zu Fuß?"
     ],
     [
      "x",
      "bike",
      "Ist dein Fahrrad kaputt?"
     ]
    ],
    "say": "Ja, ich gehe zu Fuß, {e:weil} mein Fahrrad kaputt {v:ist}."
   },
   {
    "cue": [
     [
      "x",
      "app-window",
      "Du machst das Fenster zu?"
     ],
     [
      "x",
      "volume-2",
      "Ist es zu laut?"
     ]
    ],
    "say": "Ja, ich mache das Fenster zu, {e:weil} es zu laut {v:ist}."
   },
   {
    "cue": [
     [
      "x",
      "laugh",
      "Du lachst?"
     ],
     [
      "x",
      "clapperboard",
      "Ist der Film lustig?"
     ]
    ],
    "say": "Ja, ich lache, {e:weil} der Film lustig {v:ist}."
   },
   {
    "cue": [
     [
      "x",
      "flower",
      "Du kaufst Blumen?"
     ],
     [
      "x",
      "cake",
      "Hat deine Mutter Geburtstag?"
     ]
    ],
    "say": "Ja, ich kaufe Blumen, {e:weil} meine Mutter Geburtstag {v:hat}."
   },
   {
    "cue": [
     [
      "x",
      "coffee",
      "Das Café ist heute zu."
     ],
     [
      "b",
      "",
      "Schade, dass …"
     ]
    ],
    "say": "Schade, {e:dass} das Café heute zu {v:ist}."
   },
   {
    "cue": [
     [
      "x",
      "user-round",
      "Tom kann nicht kommen."
     ],
     [
      "b",
      "",
      "Schade, dass …"
     ]
    ],
    "say": "Schade, {e:dass} Tom nicht {t:kommen} {v:kann}."
   },
   {
    "cue": [
     [
      "x",
      "palmtree",
      "Der Urlaub ist vorbei."
     ],
     [
      "b",
      "",
      "Schade, dass …"
     ]
    ],
    "say": "Schade, {e:dass} der Urlaub vorbei {v:ist}."
   },
   {
    "cue": [
     [
      "x",
      "ticket",
      "Es gibt keine Karten mehr."
     ],
     [
      "b",
      "",
      "Schade, dass …"
     ]
    ],
    "say": "Schade, {e:dass} es keine Karten mehr {v:gibt}."
   },
   {
    "cue": [
     [
      "x",
      "train-front",
      "Der Zug fällt aus."
     ],
     [
      "b",
      "",
      "Schade, dass …"
     ]
    ],
    "say": "Schade, {e:dass} der Zug {v:ausfällt}."
   },
   {
    "cue": [
     [
      "x",
      "truck",
      "Mia zieht nach Hamburg."
     ],
     [
      "b",
      "",
      "Schade, dass …"
     ]
    ],
    "say": "Schade, {e:dass} Mia nach Hamburg {v:zieht}."
   },
   {
    "cue": [
     [
      "x",
      "clock",
      "Du hast keine Zeit."
     ],
     [
      "b",
      "",
      "Schade, dass …"
     ]
    ],
    "say": "Schade, {e:dass} du keine Zeit {v:hast}."
   },
   {
    "cue": [
     [
      "x",
      "door-open",
      "Wir müssen schon gehen."
     ],
     [
      "b",
      "",
      "Schade, dass …"
     ]
    ],
    "say": "Schade, {e:dass} wir schon {t:gehen} {v:müssen}."
   },
   {
    "cue": [
     [
      "x",
      "music",
      "Sie hat das Konzert verpasst."
     ],
     [
      "b",
      "",
      "Schade, dass …"
     ]
    ],
    "say": "Schade, {e:dass} sie das Konzert {t:verpasst} {v:hat}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Kommt Lisa heute?"
     ],
     [
      "ok",
      "",
      "Ich bin glücklich, wenn …"
     ]
    ],
    "say": "Ich bin glücklich, {e:wenn} Lisa heute {v:kommt}."
   },
   {
    "cue": [
     [
      "x",
      "graduation-cap",
      "Bestehe ich die Prüfung?"
     ],
     [
      "ok",
      "",
      "Ich bin glücklich, wenn …"
     ]
    ],
    "say": "Ich bin glücklich, {e:wenn} ich die Prüfung {v:bestehe}."
   },
   {
    "cue": [
     [
      "x",
      "cake-slice",
      "Ist der Kuchen lecker?"
     ],
     [
      "ok",
      "",
      "Ich bin glücklich, wenn …"
     ]
    ],
    "say": "Ich bin glücklich, {e:wenn} der Kuchen lecker {v:ist}."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Haben wir am Freitag frei?"
     ],
     [
      "ok",
      "",
      "Ich bin glücklich, wenn …"
     ]
    ],
    "say": "Ich bin glücklich, {e:wenn} wir am Freitag frei {v:haben}."
   },
   {
    "cue": [
     [
      "x",
      "phone",
      "Ruft er zurück?"
     ],
     [
      "ok",
      "",
      "Ich bin glücklich, wenn …"
     ]
    ],
    "say": "Ich bin glücklich, {e:wenn} er {v:zurückruft}."
   },
   {
    "cue": [
     [
      "x",
      "log-out",
      "Kann ich heute früher gehen?"
     ],
     [
      "ok",
      "",
      "Ich bin glücklich, wenn …"
     ]
    ],
    "say": "Ich bin glücklich, {e:wenn} ich heute früher {t:gehen} {v:kann}."
   },
   {
    "cue": [
     [
      "x",
      "sun",
      "Scheint morgen die Sonne?"
     ],
     [
      "ok",
      "",
      "Ich bin glücklich, wenn …"
     ]
    ],
    "say": "Ich bin glücklich, {e:wenn} morgen die Sonne {v:scheint}."
   },
   {
    "cue": [
     [
      "x",
      "house",
      "Wird die Wohnung bald fertig?"
     ],
     [
      "ok",
      "",
      "Ich bin glücklich, wenn …"
     ]
    ],
    "say": "Ich bin glücklich, {e:wenn} die Wohnung bald fertig {v:wird}."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Zeit haben"
     ],
     [
      "x",
      "house",
      "dich besuchen"
     ]
    ],
    "say": "{e:Wenn} ich Zeit {v:habe}, {v:besuche} ich dich.",
    "alt": "{e:Wenn} ich Zeit {v:habe}, {e:dann} {v:besuche} ich dich."
   },
   {
    "cue": [
     [
      "x",
      "moon",
      "müde sein"
     ],
     [
      "x",
      "coffee",
      "Kaffee trinken"
     ]
    ],
    "say": "{e:Wenn} ich müde {v:bin}, {v:trinke} ich Kaffee.",
    "alt": "{e:Wenn} ich müde {v:bin}, {e:dann} {v:trinke} ich Kaffee."
   },
   {
    "cue": [
     [
      "x",
      "cloud-rain",
      "es regnet"
     ],
     [
      "x",
      "house",
      "zu Hause bleiben"
     ]
    ],
    "say": "{e:Wenn} es {v:regnet}, {v:bleibe} ich zu Hause.",
    "alt": "{e:Wenn} es {v:regnet}, {e:dann} {v:bleibe} ich zu Hause."
   },
   {
    "cue": [
     [
      "x",
      "utensils",
      "Hunger haben"
     ],
     [
      "x",
      "cooking-pot",
      "etwas kochen"
     ]
    ],
    "say": "{e:Wenn} ich Hunger {v:habe}, {v:koche} ich etwas.",
    "alt": "{e:Wenn} ich Hunger {v:habe}, {e:dann} {v:koche} ich etwas."
   },
   {
    "cue": [
     [
      "x",
      "clapperboard",
      "der Film · langweilig sein"
     ],
     [
      "x",
      "bed",
      "einschlafen"
     ]
    ],
    "say": "{e:Wenn} der Film langweilig {v:ist}, {v:schlafe} ich {t:ein}.",
    "alt": "{e:Wenn} der Film langweilig {v:ist}, {e:dann} {v:schlafe} ich {t:ein}."
   },
   {
    "cue": [
     [
      "x",
      "wallet",
      "Geld haben"
     ],
     [
      "x",
      "plane",
      "nach Japan fliegen"
     ]
    ],
    "say": "{e:Wenn} ich Geld {v:habe}, {v:fliege} ich nach Japan.",
    "alt": "{e:Wenn} ich Geld {v:habe}, {e:dann} {v:fliege} ich nach Japan."
   },
   {
    "cue": [
     [
      "x",
      "thermometer",
      "krank sein"
     ],
     [
      "x",
      "stethoscope",
      "zum Arzt gehen"
     ]
    ],
    "say": "{e:Wenn} ich krank {v:bin}, {v:gehe} ich zum Arzt.",
    "alt": "{e:Wenn} ich krank {v:bin}, {e:dann} {v:gehe} ich zum Arzt."
   },
   {
    "cue": [
     [
      "x",
      "alarm-clock",
      "der Wecker · klingeln"
     ],
     [
      "x",
      "sunrise",
      "sofort aufstehen"
     ]
    ],
    "say": "{e:Wenn} der Wecker {v:klingelt}, {v:stehe} ich sofort {t:auf}.",
    "alt": "{e:Wenn} der Wecker {v:klingelt}, {e:dann} {v:stehe} ich sofort {t:auf}."
   },
   {
    "cue": [
     [
      "x",
      "users",
      "meine Freunde · kommen"
     ],
     [
      "x",
      "guitar",
      "wir · Musik machen"
     ]
    ],
    "say": "{e:Wenn} meine Freunde {v:kommen}, {v:machen} wir Musik.",
    "alt": "{e:Wenn} meine Freunde {v:kommen}, {e:dann} {v:machen} wir Musik."
   }
  ]
 },
 "source": {
  "chapter": 46,
  "partners": [
   "P7"
  ]
 },
 "exercisePaging": true
}, { art: K => K.svg(K.room() +
    `<rect x="120" y="226" width="290" height="58" rx="18" fill="var(--der)"/><rect x="108" y="196" width="40" height="100" rx="14" fill="var(--der)"/><rect x="382" y="196" width="40" height="100" rx="14" fill="var(--der)"/><rect x="130" y="284" width="12" height="14" fill="var(--wood)"/><rect x="390" y="284" width="12" height="14" fill="var(--wood)"/>
<g transform="translate(220 0)"><circle cx="0" cy="190" r="22" fill="var(--skin3)"/><path d="M-22 188Q-23 164 0 164Q23 164 22 188Q14 174 0 176Q-14 174-22 188Z" fill="var(--hair3)"/><path d="M-11 190q3 3 6 0M5 190q3 3 6 0" stroke="var(--ink)" stroke-width="2" fill="none"/><path d="M-5 201h10" stroke="var(--ink)" stroke-width="2"/><rect x="10" y="198" width="22" height="4" rx="2" fill="var(--card)" transform="rotate(-18 10 198)"/></g>
<path d="M190 214Q300 196 380 222V250Q300 236 190 248Z" fill="var(--die)"/>` + K.cup(450, 296) +
    K.bubble(260, 120, '… *weil* ich krank *bin*.', { tail: 'l' }),
    'Eine kranke Frau liegt mit Decke und Thermometer auf dem Sofa: … weil ich krank bin.') }));
