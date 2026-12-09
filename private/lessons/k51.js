/* Kapitel 51 (A2). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 51,
 "level": "A2",
 "group": "Neue Wörter bilden",
 "title": "Wortbildung mit Endungen",
 "kicker": "die Maus → das Mäuschen · lesen → das Lesen",
 "intro": "Mit einer Endung baust du aus einem Wort ein neues: etwas Kleines (<b>-chen, -lein</b>), eine Person oder ein Gerät (<b>-er</b>), eine Frau (<b>-in</b>) oder ein Nomen aus einem Verb (<b>-ung</b>, das Lesen). Das Schöne: Die Endung verrät dir den Artikel.",
 "hero": "lehren → {e:der} Lehr{e:er} → {e:die} Lehrer{e:in}",
 "lemmas": {
  "Mäuschen": "Maus",
  "Bäcker": "Bäcker",
  "Bäckerin": "Bäckerin",
  "Drucker": "Drucker",
  "Bestellung": "Bestellung",
  "Wohnung": "Wohnung",
  "Engländerin": "Engländerin",
  "Kätzchen": "Kätzchen"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Sechs Bausteine auf einen Blick",
   "head": [
    "Baustein",
    "Was entsteht?",
    "Artikel",
    "Plural",
    "Beispiele"
   ],
   "rows": [
    [
     "Nomen + -chen / -lein",
     "etwas Kleines (Diminutiv)",
     "{e:das}",
     "ohne Endung",
     "die Maus → das M{e:ä}us{e:chen} · das Buch → das B{e:ü}ch{e:lein}"
    ],
    [
     "Verbstamm + -er",
     "ein Mann, der etwas tut – oder ein Gerät",
     "{e:der}",
     "ohne Endung",
     "backen → der B{e:ä}ck{e:er} · wecken → der Weck{e:er}"
    ],
    [
     "Land / Stadt + -er",
     "ein Mann aus diesem Land / dieser Stadt",
     "{e:der}",
     "ohne Endung",
     "England → der Engl{e:ä}nd{e:er} · Wien → der Wien{e:er}"
    ],
    [
     "männliche Person + -in",
     "eine Frau",
     "{e:die}",
     "{e:-nen}",
     "der Koch → die K{e:ö}ch{e:in} · der Wiener → die Wiener{e:in}"
    ],
    [
     "Verbstamm + -ung",
     "ein Nomen (die Handlung oder ihr Ergebnis)",
     "{e:die}",
     "{e:-en}",
     "bestellen → die Bestell{e:ung} · sich erholen → die Erhol{e:ung}"
    ],
    [
     "Infinitiv als Nomen",
     "die Tätigkeit selbst",
     "{e:das}",
     "kein Plural",
     "kochen → das {e:K}ochen · schwimmen → das {e:S}chwimmen"
    ]
   ],
   "foot": "Die Endung bestimmt den Artikel – nicht das Wort, aus dem das neue Wort kommt: <b>die</b> Maus, aber <b>das</b> Mäuschen."
  },
  {
   "type": "cards",
   "title": "Klein machen: -chen und -lein",
   "min": "14rem",
   "items": [
    {
     "t": "Umlaut",
     "k": "ok",
     "s": "a → ä, o → ö, u → ü, au → äu",
     "ex": "der Ball → das B{e:ä}llchen · der Topf → das T{e:ö}pfchen · die Wurst → das W{e:ü}rstchen"
    },
    {
     "t": "-e fällt weg",
     "k": "ok",
     "s": "Endet das Nomen auf -e, fällt das -e weg.",
     "ex": "die Tasche → das Täsch{e:chen} · die Rose → das Rös{e:chen}"
    },
    {
     "t": "-chen oder -lein?",
     "k": "ok",
     "s": "-chen ist viel häufiger. -lein hörst du in Märchen und Liedern und oft nach -ch und -g.",
     "ex": "das Buch → das Büch{e:lein} · der Vogel → das Vög{e:lein} / Vögel{e:chen}"
    },
    {
     "t": "Plural",
     "k": "ok",
     "s": "Der Plural sieht aus wie der Singular.",
     "ex": "ein Kätzchen – zwei Kätzchen"
    }
   ],
   "foot": "Manche Wörter gibt es fast nur noch in der kleinen Form, zum Beispiel <b>das Mädchen</b> und <b>das Märchen</b> – auch sie haben den Artikel das."
  },
  {
   "type": "cards",
   "title": "Personen und Geräte mit -er, Frauen mit -in",
   "min": "14rem",
   "items": [
    {
     "t": "-er: Person",
     "k": "n",
     "s": "Wer das macht, ist ein …er.",
     "ex": "malen → der Mal{e:er} · Rad fahren → der Radfahr{e:er} · tanzen → der Tänz{e:er}"
    },
    {
     "t": "-er: Gerät",
     "k": "n",
     "s": "Womit man das macht, ist ein …er.",
     "ex": "drucken → der Druck{e:er} · Staub saugen → der Staubsaug{e:er}"
    },
    {
     "t": "-er: Herkunft",
     "k": "n",
     "s": "Wer aus diesem Land oder dieser Stadt kommt.",
     "ex": "Italien → der Italien{e:er} · Hamburg → der Hamburg{e:er}"
    },
    {
     "t": "-in: Frauen",
     "k": "d",
     "s": "Immer die, Plural mit doppeltem n: -innen.",
     "ex": "der Tänzer → die Tänzer{e:in} → die Tänzer{e:innen}"
    },
    {
     "t": "-in mit Umlaut",
     "k": "d",
     "s": "Oft bekommt die weibliche Form einen Umlaut.",
     "ex": "der Arzt → die {e:Ä}rztin · der Koch → die K{e:ö}chin"
    },
    {
     "t": "-in ohne -e",
     "k": "d",
     "s": "Endet die männliche Form auf -e, fällt das -e weg.",
     "ex": "der Kollege → die Kolleg{e:in} · der Russe → die Russ{e:in} · der Franzose → die Franz{e:ö}s{e:in}"
    }
   ]
  },
  {
   "type": "note",
   "title": "Achtung: der Deutsche – die Deutsche",
   "text": "Bei {e:Deutsche} gibt es keine Form mit -in. Mann und Frau heißen gleich, nur der Artikel ist anders: der Deutsche, die Deutsche. Mit ein ändert sich die Endung wie bei einem Adjektiv: {e:ein Deutscher}, {e:eine Deutsche} (mehr dazu in Kapitel 70)."
  },
  {
   "type": "cards",
   "title": "Aus Verben werden Nomen",
   "min": "15rem",
   "items": [
    {
     "t": "Verbstamm + -ung",
     "k": "d",
     "s": "Immer die, Plural immer -en.",
     "ex": "wohnen → die Wohn{e:ung} → die Wohnung{e:en} · anmelden → die Anmeld{e:ung}"
    },
    {
     "t": "auch bei sich-Verben",
     "k": "d",
     "s": "Das sich fällt weg.",
     "ex": "sich bewerben → die Bewerb{e:ung} · sich erholen → die Erhol{e:ung}"
    },
    {
     "t": "Infinitiv als Nomen",
     "k": "ok",
     "s": "Immer das, kein Plural, großgeschrieben.",
     "ex": "lesen → das {e:L}esen · Rad fahren → das {e:R}adfahren"
    },
    {
     "t": "oft ohne Artikel",
     "k": "ok",
     "s": "Bei Vorlieben steht oft kein Artikel.",
     "ex": "Ich finde {e:Kochen} entspannend. {e:Singen} macht glücklich."
    }
   ]
  },
  {
   "type": "grid",
   "title": "beim und zum + Infinitiv als Nomen",
   "head": [
    "",
    "Bedeutung",
    "Beispiel"
   ],
   "rows": [
    [
     "beim = bei dem",
     "während ich das mache",
     "{e:Beim} Kochen höre ich Radio."
    ],
    [
     "zum = zu dem",
     "dafür / für diesen Zweck",
     "{e:Zum} Kochen brauche ich einen großen Topf."
    ]
   ],
   "foot": "Nach <b>beim</b> und <b>zum</b> schreibst du das Nomen groß: beim <b>L</b>aufen, zum <b>S</b>chlafen."
  },
  {
   "type": "merk",
   "text": "{e:-chen, -lein} und der {e:Infinitiv als Nomen} → das · {e:-er} (Person, Gerät, Herkunft) → der · {e:-in} und {e:-ung} → die"
  }
 ],
 "examples": [
  "Im Garten spielt ein kleines {e:Kätzchen}.",
  "Unser {e:Drucker} ist schon wieder kaputt.",
  "Meine Nachbarin ist {e:Engländerin}, ihr Mann ist {e:Italiener}.",
  "Die {e:Bestellung} kommt morgen mit der Post.",
  "{e:Beim Laufen} höre ich immer Musik.",
  "{e:Zum Backen} brauche ich Mehl, Butter und Eier.",
  "Ich finde {e:Kochen} entspannend."
 ],
 "exercises": [
  {
   "id": "u5",
   "type": "fill",
   "title": "Klein machen mit -chen",
   "instr": "Mach die Dinge und Tiere klein. Schreib den Artikel und das Nomen mit -chen – mit Umlaut, wenn es nötig ist.",
   "source": {
    "chapter": 51,
    "exercise": "1"
   },
   "items": [
    "die Katze → [[das]] [[Kätzchen]]",
    "der Ball → [[das]] [[Bällchen]]",
    "die Hand → [[das]] [[Händchen]]",
    "der Topf → [[das]] [[Töpfchen]]",
    "die Maus → [[das]] [[Mäuschen]]",
    "die Tür → [[das]] [[Türchen]]",
    "die Wurst → [[das]] [[Würstchen]]",
    "der Schrank → [[das]] [[Schränkchen]]",
    "die Rose → [[das]] [[Röschen]]",
    "das Bett → [[das]] [[Bettchen]]"
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "choice",
   "title": "Artikel und Plural",
   "instr": "Die Endung verrät den Artikel und den Plural. Wähle die richtige Form.",
   "source": {
    "chapter": 51,
    "exercise": "1"
   },
   "items": [
    "((das|der|die)) Tischlein",
    "((der|die|das)) Wecker",
    "((die|der|das)) Ärztin",
    "((die|der|das)) Bestellung",
    "((das|der|die)) Schwimmen",
    "((der|die|das)) Japaner",
    "((das|der|die)) Häschen",
    "((die|der|das)) Heizung",
    "zwei ((Drucker|Druckers|Druckern))",
    "drei ((Kolleginnen|Kolleginen|Kollegins))",
    "viele ((Rechnungen|Rechnunge|Rechnungs))",
    "vier ((Würstchen|Würstchens|Würstchenen))"
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "fill",
   "title": "Frauen oder Männer?",
   "instr": "Ist es eine Frau oder ein Mann? Schreib den Artikel (die = Frau, der = Mann) und die fehlende Form im Singular oder Plural.",
   "source": {
    "chapter": 51,
    "exercise": "2"
   },
   "items": [
    "Köchinnen → Singular: [[die]] [[Köchin]]",
    "Kollegen → Singular: [[der]] [[Kollege]]",
    "Sängerin → [[die]] Sängerin · Plural: die [[Sängerinnen]]",
    "Polizisten → Singular: [[der]] [[Polizist]]",
    "Maler (Singular) → [[der]] Maler · Plural: die [[Maler]]",
    "Nachbarinnen → Singular: [[die]] [[Nachbarin]]",
    "Italiener (Singular) → [[der]] Italiener · Plural: die [[Italiener]]",
    "Kundin → [[die]] Kundin · Plural: die [[Kundinnen]]",
    "Ärzte → Singular: [[der]] [[Arzt]]",
    "Japanerin → [[die]] Japanerin · Plural: die [[Japanerinnen]]"
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "fill",
   "title": "Wie heißt das Gerät?",
   "instr": "Bilde aus dem Verb ein Nomen mit -er.",
   "source": {
    "chapter": 51,
    "exercise": "3"
   },
   "items": [
    "Mit dem Gerät saugt man Staub: Das ist ein [[Staubsauger]].",
    "Das Gerät weckt dich am Morgen: Das ist ein [[Wecker]].",
    "Mit dem Gerät druckt man Briefe und Fotos: Das ist ein [[Drucker]].",
    "Mit dem Gerät spült man Geschirr: Das ist ein [[Geschirrspüler]].",
    "Mit dem Gerät rasiert man sich: Das ist ein [[Rasierer]].",
    "Mit dem Gerät bohrt man Löcher in die Wand: Das ist ein [[Bohrer]]."
   ],
   "perGap": true
  },
  {
   "id": "u1",
   "type": "fill",
   "title": "Nomen mit -ung",
   "instr": "Bilde das Nomen mit -ung. Schreib es mit Artikel.",
   "source": {
    "chapter": 51,
    "exercise": "4"
   },
   "items": [
    "üben → [[die Übung]]",
    "bestellen → [[die Bestellung]]",
    "sich entschuldigen → [[die Entschuldigung]]",
    "rechnen → [[die Rechnung]]",
    "untersuchen → [[die Untersuchung]]",
    "ändern → [[die Änderung]]",
    "beraten → [[die Beratung]]",
    "heizen → [[die Heizung]]"
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "fill",
   "title": "Verb oder Nomen?",
   "instr": "Setz das Verb oder das Nomen ein. Achte auf Groß- und Kleinschreibung.",
   "strictCase": true,
   "source": {
    "chapter": 51,
    "exercise": "5"
   },
   "items": [
    "(bestellen · die Bestellung) Kann man hier auch online [[bestellen]]? – Ja, und die [[Bestellung]] kommt schon morgen.",
    "(üben · die Übung) Diese [[Übung]] ist für mich noch schwer. Ich muss mehr [[üben]].",
    "(sich entschuldigen · die Entschuldigung) Es tut mir leid, ich möchte mich [[entschuldigen]]. – Schon gut, deine [[Entschuldigung]] ist angekommen.",
    "(untersuchen · die Untersuchung) Die Ärztin will mein Knie [[untersuchen]]. Die [[Untersuchung]] dauert nur zehn Minuten.",
    "(beraten · die Beratung) Die Verkäuferin hat uns sehr gut [[beraten]]. Die [[Beratung]] war kostenlos."
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Das Kochen, das Malen …",
   "instr": "Was macht diese Person gern? Bilde aus dem Verb in Klammern ein Nomen. Mit Artikel oder ohne – beides geht.",
   "strictCase": true,
   "source": {
    "chapter": 51,
    "exercise": "6"
   },
   "items": [
    "(kochen) Ich koche jeden Abend für meine Familie. [[Das Kochen|Kochen]] macht mir Spaß.",
    "(rechnen) Ich habe keine Angst vor Zahlen. [[Das Rechnen|Rechnen]] fällt mir leicht.",
    "(singen) Ich bin seit Jahren in einem Chor. Für mich ist [[das Singen|Singen]] das schönste Hobby.",
    "(malen) Ich habe immer Stifte und Papier dabei. [[Das Malen|Malen]] entspannt mich.",
    "(putzen) Unsere Wohnung ist oft unordentlich, denn [[das Putzen|Putzen]] mag ich gar nicht.",
    "(schwimmen) Im Sommer bin ich jeden Tag am See. [[Das Schwimmen|Schwimmen]] ist mein Lieblingssport."
   ],
   "perGap": true
  },
  {
   "id": "u8",
   "type": "fill",
   "title": "beim und zum",
   "instr": "Ergänze das passende Nomen: Backen · Autofahren · Schlafen · Lernen · Laufen · Aufräumen · Kochen · Zähneputzen",
   "strictCase": true,
   "source": {
    "chapter": 51,
    "exercise": "7"
   },
   "items": [
    "Zum [[Backen]] von Plätzchen brauche ich Mehl, Butter und Zucker.",
    "Beim [[Autofahren]] telefoniere ich nie.",
    "Zum [[Schlafen]] brauche ich ein dunkles Zimmer.",
    "Beim [[Lernen]] für die Prüfung trinke ich viel Tee.",
    "Beim [[Laufen]] im Park höre ich Podcasts.",
    "Zum [[Aufräumen]] habe ich heute wirklich keine Lust.",
    "Beim [[Kochen]] von Suppen probiere ich gern neue Gewürze aus.",
    "Zum [[Zähneputzen]] nehme ich eine weiche Bürste."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Bau neue Wörter",
  "intro": "Bilde das neue Wort mit Artikel. Dann sag einen Satz damit.",
  "altLabel": "Im Satz",
  "items": [
   {
    "cue": [
     [
      "x",
      "rabbit",
      "der Hase + -chen"
     ]
    ],
    "say": "{e:das} Häschen",
    "alt": "Im Garten sitzt ein Häschen."
   },
   {
    "cue": [
     [
      "x",
      "printer",
      "drucken + -er"
     ]
    ],
    "say": "{e:der} Drucker",
    "alt": "Der Drucker hat kein Papier mehr."
   },
   {
    "cue": [
     [
      "x",
      "croissant",
      "backen + -er"
     ]
    ],
    "say": "{e:der} Bäcker",
    "alt": "Der Bäcker steht um vier Uhr auf."
   },
   {
    "cue": [
     [
      "x",
      "user-round",
      "der Bäcker + -in"
     ]
    ],
    "say": "{e:die} Bäckerin",
    "alt": "Zwei Bäckerinnen arbeiten im Laden."
   },
   {
    "cue": [
     [
      "x",
      "flag",
      "Italien + -er"
     ]
    ],
    "say": "{e:der} Italiener",
    "alt": "… und die Italienerin."
   },
   {
    "cue": [
     [
      "x",
      "house",
      "wohnen + -ung"
     ]
    ],
    "say": "{e:die} Wohnung",
    "alt": "Wir suchen eine neue Wohnung."
   },
   {
    "cue": [
     [
      "x",
      "book-open",
      "lesen → Nomen"
     ]
    ],
    "say": "{e:das} Lesen",
    "alt": "Beim Lesen trinke ich Tee."
   },
   {
    "cue": [
     [
      "x",
      "waves",
      "schwimmen → zum …"
     ]
    ],
    "say": "{e:zum} Schwimmen",
    "alt": "Zum Schwimmen fahre ich an den See."
   }
  ]
 },
 "source": {
  "chapter": 51,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => {
    const block = (x, y, t, c, w) => `<g><rect x="${x - w / 2}" y="${y - 22}" width="${w}" height="44" rx="10" fill="var(--${c}-s)" stroke="var(--${c})" stroke-width="2.5"/><text x="${x}" y="${y + 7}" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="21" fill="var(--${c})">${t}</text></g>`;
    const house = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-50" width="80" height="50" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><path d="M-50 -46L0 -86L50 -46Z" fill="var(--die)"/><rect x="-10" y="-30" width="20" height="30" fill="var(--wood)"/></g>`;
    return K.svg(`<rect width="520" height="360" fill="var(--sky1)"/>` + house(90, 160, 1.2) + house(400, 160, .6) +
      block(90, 210, 'das Haus', 'akk', 120) + `<text x="190" y="218" font-family="Inter,sans-serif" font-size="26" font-weight="800" fill="var(--ink)">+</text>` + block(260, 210, '-chen', 'das', 92) +
      `<text x="320" y="218" font-family="Inter,sans-serif" font-size="26" font-weight="800" fill="var(--ink)">=</text>` + block(424, 210, 'das Häuschen', 'das', 150) +
      block(150, 300, 'frei + -heit', 'die', 150) + block(370, 300, 'die Freiheit', 'die', 140),
      'Wort-Bausteine: das Haus + -chen = das Häuschen; frei + -heit = die Freiheit.');
  } }));
