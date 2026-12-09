/* Kapitel 32 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 32,
 "level": "A1",
 "group": "Zeit und Ort: Präpositionen",
 "title": "Wann? Präpositionen der Zeit",
 "kicker": "am Freitag um halb acht",
 "intro": "Für <b>Wann?</b> brauchst du kleine Wörter: <b>im</b> Mai, <b>am</b> Montag, <b>um</b> acht Uhr. Für einen Zeitraum gibt es <b>von … bis</b>, <b>seit</b>, <b>ab</b>, <b>vor</b> und <b>nach</b>.",
 "hero": "{e:Am} Montag {e:um} acht beginnt der Kurs – {e:im} Mai ist er fertig.",
 "lemmas": {
  "um": "um",
  "am": "an",
  "im": "in",
  "vom": "von",
  "zum": "zu",
  "seit": "seit",
  "vor": "vor",
  "nach": "nach",
  "ab": "ab",
  "bis": "bis",
  "zwischen": "zwischen"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Vom großen zum kleinen Zeitraum",
   "head": [
    "Zeitangabe",
    "Präposition",
    "Beispiele"
   ],
   "rows": [
    [
     "Jahr",
     "– (keine)",
     "Lena ist 2009 geboren. · 2031 bin ich fertig."
    ],
    [
     "Jahreszeit, Monat",
     "{e:im}",
     "{e:im} Herbst, {e:im} Frühling · {e:im} März, {e:im} Oktober"
    ],
    [
     "Tag, Tageszeit",
     "{e:am}",
     "{e:am} Dienstag, {e:am} Wochenende · {e:am} Vormittag, {e:am} Nachmittag"
    ],
    [
     "Datum",
     "{e:am}",
     "{e:am} 3. Juni, {e:am} 24.12."
    ],
    [
     "Uhrzeit",
     "{e:um}",
     "{e:um} 7.15 Uhr, {e:um} halb neun, {e:um} Mitternacht"
    ]
   ],
   "foot": "Je kleiner der Zeitraum, desto weiter unten in der Tabelle: Jahr → Monat → Tag → Uhrzeit. <b>im</b> = in dem, <b>am</b> = an dem. Vor einer Jahreszahl steht keine Präposition – oder man sagt <b>im Jahr</b> 2031. Falsch ist: <s>in 2031</s>."
  },
  {
   "type": "note",
   "title": "Achtung: die Nacht",
   "text": "Bei allen Tageszeiten heißt es am – {e:am} Morgen, {e:am} Mittag, {e:am} Abend. Nur die Nacht ist anders: {e:in der} Nacht. Und für 12 Uhr nachts sagt man {e:um} Mitternacht."
  },
  {
   "type": "merk",
   "text": "Mehrere Zeitangaben? Vom Großen zum Kleinen: 2027, {e:im} Juni, fliegen wir {e:am} 4. {e:um} sieben Uhr nach Kampala."
  },
  {
   "type": "cards",
   "title": "Anfang, Ende, vorher, nachher",
   "min": "14rem",
   "items": [
    {
     "t": "bis",
     "k": "ac",
     "icon": "arrow-right-to-line",
     "s": "das Ende",
     "p": "Bis hierhin und nicht weiter.",
     "ex": "Der Laden ist {e:bis} 20 Uhr offen."
    },
    {
     "t": "ab · von … an",
     "k": "ok",
     "icon": "arrow-right-from-line",
     "s": "der Anfang (jetzt oder in der Zukunft)",
     "p": "Etwas beginnt und geht dann weiter.",
     "ex": "{e:Ab} Montag fahre ich mit dem Rad. {e:Von} jetzt {e:an} esse ich weniger Zucker."
    },
    {
     "t": "zwischen … und",
     "k": "d",
     "icon": "move-horizontal",
     "s": "in der Zeit zwischen zwei Punkten",
     "p": "Irgendwann in diesem Zeitraum.",
     "ex": "Ruf mich {e:zwischen} 12 {e:und} 13 Uhr an."
    },
    {
     "t": "vor · nach",
     "k": "n",
     "icon": "milestone",
     "s": "vor oder nach einem Ereignis",
     "p": "Ein Ereignis ist der Mittelpunkt: Was passiert vorher, was nachher?",
     "ex": "{e:Vor} dem Konzert esse ich etwas. {e:Nach} dem Konzert bin ich müde."
    },
    {
     "t": "seit",
     "k": "f",
     "icon": "history",
     "s": "Anfang in der Vergangenheit – es dauert noch an",
     "p": "Es hat früher begonnen und ist heute noch so.",
     "ex": "Kato wohnt {e:seit} vier Jahren in Nairobi."
    }
   ]
  },
  {
   "type": "grid",
   "title": "von … bis oder vom … bis zum?",
   "head": [
    "",
    "Beispiel"
   ],
   "rows": [
    [
     "ohne Artikel: Tage, Monate, Jahre, Uhrzeiten",
     "{e:Von} Montag {e:bis} Freitag arbeite ich {e:von} 8 {e:bis} 16 Uhr. · {e:von} Mai {e:bis} August · {e:von} 2019 {e:bis} 2023"
    ],
    [
     "mit Artikel: Daten, Tageszeiten",
     "Wir haben {e:vom} 2.7. {e:bis zum} 16.7. Ferien. · {e:vom} Morgen {e:bis zum} Abend"
    ]
   ],
   "foot": "Vor einem Datum steht ein Artikel (der 2. Juli), darum: <b>vom</b> = von dem, <b>bis zum</b> = bis zu dem."
  },
  {
   "type": "grid",
   "title": "seit oder vor?",
   "head": [
    "",
    "Bedeutung",
    "Beispiel"
   ],
   "rows": [
    [
     "seit",
     "Es hat in der Vergangenheit begonnen und dauert bis jetzt. Meistens steht das Verb im Präsens.",
     "Ich lerne {e:seit} drei Monaten Deutsch. (Ich lerne heute noch.)"
    ],
    [
     "vor",
     "Ein Punkt in der Vergangenheit. Die Sache ist vorbei. Das Verb steht in der Vergangenheit.",
     "Ich habe {e:vor} drei Monaten mit Deutsch angefangen. (Das war im Januar.)"
    ]
   ],
   "foot": "Frage dich: Ist es <b>heute noch so</b>? → seit. Ist es <b>vorbei</b>, ein Zeitpunkt in der Vergangenheit? → vor."
  },
  {
   "type": "note",
   "title": "ab oder seit?",
   "text": "Beide zeigen einen Anfang. Liegt der Anfang in der Vergangenheit → {e:seit} 2022. Liegt er jetzt oder in der Zukunft → {e:ab} morgen, {e:ab} nächster Woche."
  },
  {
   "type": "note",
   "title": "Welcher Fall?",
   "text": "seit, vor, nach, ab und zwischen haben den Dativ: seit {d:einem Jahr}, vor {d:dem Essen}, nach {d:der Schule}, zwischen {d:den Kursen}. Mehr dazu in Kapitel 33 und 35."
  }
 ],
 "examples": [
  "{e:Im} Juli fahren wir ans Meer.",
  "Der Film beginnt {e:um} 20.15 Uhr.",
  "{e:Am} Samstag schlafe ich lange.",
  "{e:In der} Nacht ist es hier sehr still.",
  "Die Praxis ist {e:vom} 4. {e:bis zum} 18. August zu.",
  "{e:Seit} Januar spielt Amara Gitarre.",
  "{e:Vor} zwei Wochen war ich in Mombasa.",
  "{e:Nach} dem Training trinken wir einen Saft."
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "choice",
   "title": "im, am, um oder nichts?",
   "instr": "Wähle die richtige Präposition. – heißt: keine Präposition.",
   "items": [
    "Mein Geburtstag ist ((im|am|um|–)) Oktober.",
    "Der Kurs beginnt ((am|im|um|–)) 4.9.",
    "Ich habe ((am|im|um|–)) Vormittag frei.",
    "Meine Oma ist ((–|im|am|um)) 1958 geboren.",
    "Der Zug fährt ((um|am|im|–)) 17.45 Uhr ab.",
    "((Im|Am|Um|–)) Herbst regnet es oft.",
    "((Im|Am|Um|–)) Dezember wird es früh dunkel.",
    "Wir spielen ((am|im|um|–)) Freitag Basketball.",
    "Die Party endet ((um|am|im|–)) Mitternacht.",
    "Ich lese ((am|im|um|–)) Abend gern.",
    "Was machst du ((am|im|um|–)) Wochenende?",
    "Die Kinder schlafen ((in der|am|im|um)) Nacht.",
    "((Im|Am|Um|–)) Frühling blühen die Bäume.",
    "Das Konzert ist ((am|im|um|–)) Sonntagabend."
   ],
   "source": {
    "chapter": 32,
    "exercise": "1"
   },
   "perGap": true
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Kato erzählt von seiner Arbeit",
   "instr": "Ergänze die Präpositionen (manchmal mit Artikel).",
   "items": [
    "Meine Schicht im Hotel beginnt schon [[um]] 6 Uhr. [[^Von]] 9.15 [[bis]] 9.45 Uhr mache ich Frühstückspause.",
    "[[Am]] Freitag arbeite ich nur bis mittags und fahre [[um]] 12.30 Uhr nach Hause.",
    "Ich koche meistens [[am]] Abend. Die Küche räume ich erst [[nach]] dem Essen auf.",
    "[[Am]] Montag und [[am]] Mittwoch gehe ich ins Fitnessstudio. [[Am]] Wochenende schlafe ich lange!",
    "Manchmal muss ich auch [[in]] der Nacht arbeiten. Urlaub nehme ich meistens [[im]] September.",
    "Dieses Jahr fliege ich [[vom]] 3. September [[bis zum|bis]] 20. September zu meiner Familie. [[Im]] Frühling möchte ich dann einen Englischkurs machen."
   ],
   "source": {
    "chapter": 32,
    "exercise": "2"
   },
   "perGap": true
  },
  {
   "id": "u4",
   "type": "type",
   "title": "Wann?",
   "instr": "Antworte nur mit der Zeitangabe: Präposition + Wort. Nimm die Wörter in Klammern in dieser Reihenfolge. Bei zwei oder drei Wörtern verbindest du die letzten zwei Zeitangaben mit „und“.",
   "items": [
    {
     "q": "Wann hast du Urlaub? (Sommer, Dezember)",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Sommer und im Dezember"
     ]
    },
    {
     "q": "Wann siehst du die Sterne? (Nacht)",
     "pre": "",
     "end": ".",
     "ok": [
      "In der Nacht"
     ]
    },
    {
     "q": "Wann beginnt dein Kurs? (8.30 Uhr)",
     "pre": "",
     "end": ".",
     "ok": [
      "Um 8.30 Uhr",
      "Um 8:30 Uhr",
      "Um halb neun",
      "Um halb neun Uhr"
     ]
    },
    {
     "q": "Wann hast du frei? (Wochenende)",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Wochenende"
     ]
    },
    {
     "q": "Wann frühstückst du? (7 Uhr)",
     "pre": "",
     "end": ".",
     "ok": [
      "Um 7 Uhr",
      "Um sieben Uhr",
      "Um 7",
      "Um sieben"
     ]
    },
    {
     "q": "Bis wann bleibst du auf der Party? (Mitternacht)",
     "pre": "",
     "end": ".",
     "ok": [
      "Bis Mitternacht",
      "Bis um Mitternacht"
     ]
    },
    {
     "q": "Wann hast du Zeit für Sport? (Abend, Sonntag)",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Abend und am Sonntag"
     ]
    },
    {
     "q": "Wann ist es im Park ruhig? (Morgen, Winter, Montag)",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Morgen, im Winter und am Montag"
     ]
    },
    {
     "q": "Wann regnet es oft? (Herbst, April)",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Herbst und im April"
     ]
    },
    {
     "q": "Wann triffst du Freunde? (Montag, Mittwoch, Wochenende)",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Montag, am Mittwoch und am Wochenende"
     ]
    }
   ],
   "source": {
    "chapter": 32,
    "exercise": "3"
   }
  },
  {
   "id": "u3",
   "type": "order",
   "title": "Sätze bauen",
   "instr": "Die Zeitangabe steht auf Position 1. Tippe die Teile in der richtigen Reihenfolge an.",
   "items": [
    {
     "tiles": [
      "Am Freitag",
      "habe",
      "ich",
      "keinen Kurs"
     ],
     "end": ".",
     "ok": [
      "Am Freitag habe ich keinen Kurs"
     ]
    },
    {
     "tiles": [
      "Um halb acht",
      "fährt",
      "der Bus",
      "los"
     ],
     "end": ".",
     "ok": [
      "Um halb acht fährt der Bus los"
     ]
    },
    {
     "tiles": [
      "In der Nacht",
      "hört",
      "Lena",
      "oft",
      "Musik"
     ],
     "end": ".",
     "ok": [
      "In der Nacht hört Lena oft Musik"
     ]
    },
    {
     "tiles": [
      "Vom 2. Mai",
      "bis zum 9. Mai",
      "ist",
      "das Büro",
      "geschlossen"
     ],
     "end": ".",
     "ok": [
      "Vom 2. Mai bis zum 9. Mai ist das Büro geschlossen"
     ]
    },
    {
     "tiles": [
      "Seit zwei Jahren",
      "lernt",
      "Kato",
      "Deutsch"
     ],
     "end": ".",
     "ok": [
      "Seit zwei Jahren lernt Kato Deutsch"
     ]
    },
    {
     "tiles": [
      "Nach dem Kurs",
      "gehen",
      "wir",
      "einen Tee trinken"
     ],
     "end": ".",
     "ok": [
      "Nach dem Kurs gehen wir einen Tee trinken"
     ]
    },
    {
     "tiles": [
      "Ab Montag",
      "arbeitet",
      "meine Schwester",
      "in Mombasa"
     ],
     "end": ".",
     "ok": [
      "Ab Montag arbeitet meine Schwester in Mombasa"
     ]
    },
    {
     "tiles": [
      "Zwischen 12 und 13 Uhr",
      "ist",
      "die Praxis",
      "geschlossen"
     ],
     "end": ".",
     "ok": [
      "Zwischen 12 und 13 Uhr ist die Praxis geschlossen"
     ]
    }
   ],
   "source": {
    "chapter": 32,
    "exercise": "3b"
   }
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "Arbeitszeiten in der Bibliothek",
   "instr": "Herr Mwangi erzählt von seiner Arbeit. Ergänze die Präpositionen.",
   "items": [
    "Bei uns in der Bibliothek gibt es flexible Arbeitszeiten. Man kann [[zwischen]] 8 und 10 Uhr anfangen.",
    "Ich komme meistens erst [[um|gegen]] 9.45 Uhr, weil ich [[vor]] der Arbeit noch meinen Sohn zur Schule bringe.",
    "Der früheste Feierabend ist [[um]] 15 Uhr. Wir arbeiten [[von]] Montag [[bis]] Donnerstag acht Stunden pro Tag und [[am]] Freitag nur sechs.",
    "Mittags haben wir 45 Minuten Pause, aber [[nach]] einer langen Teamsitzung sind alle müde und wir machen noch eine kleine Pause.",
    "[[Im]] Herbst haben wir [[am]] 3. Oktober frei, und [[im]] Dezember ist die Bibliothek [[am]] 24., 25. und 26. geschlossen."
   ],
   "source": {
    "chapter": 32,
    "exercise": "4"
   },
   "perGap": true
  },
  {
   "id": "u6",
   "type": "choice",
   "title": "Ein Taxifahrer erzählt",
   "instr": "Welche Präposition ist richtig? – heißt: keine Präposition.",
   "items": [
    "Ich fahre ((seit|vor|nach|in)) zwölf Jahren Taxi in Hamburg.",
    "Am meisten Arbeit habe ich ((im|am|um|seit)) November und Dezember, am wenigsten ((im|in|an|um)) Sommer.",
    "Viele Fahrgäste fahren ((in|um|an|auf)) der Nacht nach Hause, andere ((am|in|um|–)) späten Nachmittag.",
    "Einmal habe ich ((am|um|im|–)) 24.12. einen Weihnachtsmann gefahren – genau ((um|in|am|–)) Mitternacht. Seine Rückfahrt war dann ((um|in|am|–)) 1.15 Uhr.",
    "Mein Taxi habe ich ((–|im|am|um)) 2019 gekauft. Ein neues kaufe ich ((im|um|am|–)) nächsten Jahr."
   ],
   "source": {
    "chapter": 32,
    "exercise": "5"
   },
   "perGap": true
  },
  {
   "id": "u7",
   "type": "fill",
   "title": "Eine gute Nachricht",
   "instr": "Was passt: seit, vor, nach, ab oder bis? Ergänze.",
   "items": [
    "Liebe Lena, stell dir vor: Ich habe einen Job in Berlin! Ich suche schon [[seit]] acht Monaten eine Stelle, und [[bis]] letzte Woche hatte ich nur Absagen.",
    "Aber [[seit]] drei Tagen habe ich den Vertrag! [[Vor]] dem Vorstellungsgespräch war ich total nervös, aber [[nach]] dem Gespräch war ich sehr froh.",
    "Am Abend habe ich mit meinen Eltern gefeiert, wir sind [[bis]] Mitternacht wach geblieben.",
    "Im Moment muss ich noch [[bis]] Ende Mai in meinem alten Job arbeiten, aber [[ab]] dem 1. Juni bin ich in Berlin! Liebe Grüße, Amara"
   ],
   "source": {
    "chapter": 32,
    "exercise": "6"
   },
   "perGap": true
  },
  {
   "id": "u8",
   "type": "choice",
   "title": "seit oder vor?",
   "instr": "Dauert es noch an (seit) oder ist es vorbei (vor)? Wähle.",
   "items": [
    "Ich habe Kato ((vor|seit)) drei Tagen angerufen.",
    "Wir wohnen ((seit|vor)) 2020 in Nairobi.",
    "((Vor|Seit)) einer Woche war ich beim Arzt.",
    "Lena lernt ((seit|vor)) einem Jahr Gitarre.",
    "Der Film hat ((vor|seit)) zehn Minuten angefangen.",
    "Ich warte ((seit|vor)) einer Stunde auf den Bus!",
    "((Seit|Vor)) dem Umzug fahre ich jeden Tag mit dem Fahrrad zur Arbeit.",
    "Jonas ist ((vor|seit)) zwei Jahren nach Kanada geflogen."
   ],
   "source": {
    "chapter": 32,
    "exercise": "6b"
   },
   "perGap": true
  }
 ],
 "speak": {
  "title": "Wann machst du das?",
  "intro": "Lies die Frage und antworte laut mit der Zeitangabe.",
  "altLabel": "Weiter",
  "items": [
   {
    "cue": [
     [
      "x",
      "cake",
      "Wann hast du Geburtstag?"
     ],
     [
      "n",
      "calendar",
      "Juni"
     ]
    ],
    "say": "{e:Im} Juni."
   },
   {
    "cue": [
     [
      "x",
      "alarm-clock",
      "Wann stehst du auf?"
     ],
     [
      "n",
      "clock",
      "6.30 Uhr"
     ]
    ],
    "say": "{e:Um} halb sieben."
   },
   {
    "cue": [
     [
      "x",
      "dumbbell",
      "Wann gehst du zum Sport?"
     ],
     [
      "n",
      "calendar",
      "Dienstag, Abend"
     ]
    ],
    "say": "{e:Am} Dienstagabend.",
    "alt": "{e:Am} Dienstag, {e:am} Abend."
   },
   {
    "cue": [
     [
      "x",
      "moon",
      "Wann ist es ganz dunkel?"
     ],
     [
      "n",
      "moon-star",
      "Nacht"
     ]
    ],
    "say": "{e:In der} Nacht."
   },
   {
    "cue": [
     [
      "x",
      "plane",
      "Wann hast du Urlaub?"
     ],
     [
      "n",
      "calendar-range",
      "1.8. – 15.8."
     ]
    ],
    "say": "{e:Vom} ersten {e:bis zum} fünfzehnten August."
   },
   {
    "cue": [
     [
      "x",
      "book-open",
      "Seit wann lernst du Deutsch?"
     ],
     [
      "n",
      "history",
      "ein Jahr"
     ]
    ],
    "say": "{e:Seit} einem Jahr."
   },
   {
    "cue": [
     [
      "x",
      "phone",
      "Wann hast du Kato angerufen?"
     ],
     [
      "n",
      "history",
      "zwei Tage"
     ]
    ],
    "say": "{e:Vor} zwei Tagen."
   },
   {
    "cue": [
     [
      "x",
      "store",
      "Wie lange ist der Laden offen?"
     ],
     [
      "n",
      "clock",
      "9 – 18 Uhr"
     ]
    ],
    "say": "{e:Von} neun {e:bis} 18 Uhr."
   }
  ]
 },
 "source": {
  "chapter": 32,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => {
    const days = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
    let cal = `<rect x="56" y="58" width="250" height="236" rx="16" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><rect x="56" y="58" width="250" height="52" rx="16" fill="var(--die)"/><rect x="56" y="94" width="250" height="16" fill="var(--die)"/>
<text x="181" y="93" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="26" fill="var(--card)">Mai</text>
${[100, 150, 210, 260].map(x => `<rect x="${x}" y="44" width="8" height="26" rx="4" fill="var(--ink)"/>`).join('')}`;
    days.forEach((d, i) => { cal += `<text x="${80 + i * 34}" y="134" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="var(--mut)">${d}</text>`; });
    for (let k = 0; k < 31; k++) { const c = (k + 3) % 7, r = Math.floor((k + 3) / 7); if (r > 4) continue; const x = 80 + c * 34, y = 162 + r * 28;
      cal += k === 11 ? `<circle cx="${x}" cy="${y - 5}" r="13" fill="none" stroke="var(--akk)" stroke-width="3"/><text x="${x}" y="${y}" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="var(--akk)">${k + 1}</text>`
        : `<text x="${x}" y="${y}" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" fill="var(--ink)">${k + 1}</text>`; }
    const clock = `<circle cx="408" cy="150" r="70" fill="var(--card)" stroke="var(--ink)" stroke-width="6"/>${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<circle cx="${408 + Math.sin(a) * 56}" cy="${150 - Math.cos(a) * 56}" r="${i % 3 ? 2.5 : 4.5}" fill="var(--ink)"/>`; }).join('')}
<path d="M408 150V104" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/><path d="M408 150L372 130" stroke="var(--nom)" stroke-width="7" stroke-linecap="round"/><circle cx="408" cy="150" r="6" fill="var(--ink)"/>`;
    return K.svg(`<rect width="520" height="360" fill="var(--sky1)"/>` + cal + clock + K.tag(181, 322, 'am Montag', 'akk') + K.tag(408, 252, 'um acht', 'nom') + K.tag(408, 300, 'im Mai', 'die'),
      'Ein Kalenderblatt Mai mit einem markierten Montag und eine Uhr, die acht Uhr zeigt.');
  } }));
