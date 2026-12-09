/* Kapitel 83 (B1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 83,
 "level": "B1",
 "group": "Präpositionen mit Genitiv und Zeit",
 "title": "Wann? Zeitpräpositionen mit Dativ und Genitiv",
 "kicker": "seit Montag, beim Kochen, innerhalb eines Tages",
 "intro": "Mit diesen Präpositionen sagst du genau, <b>wann</b> etwas passiert: vorher oder nachher, schon vorbei oder noch in der Zukunft, seit wann, gleichzeitig mit etwas anderem oder in einem Zeitraum. <b>vor, nach, in, seit</b> und <b>bei</b> haben den Dativ, <b>während, innerhalb</b> und <b>außerhalb</b> den Genitiv.",
 "hero": "{e:Innerhalb einer Woche} bekommen Sie eine Antwort.",
 "lemmas": {
  "innerhalb": "innerhalb",
  "außerhalb": "außerhalb",
  "vor": "vor",
  "nach": "nach",
  "seit": "seit",
  "in": "in",
  "bei": "bei",
  "beim": "bei",
  "während": "während",
  "einer": "ein",
  "einem": "ein",
  "Woche": "Woche"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Acht Präpositionen für die Zeit",
   "head": [
    "Präposition",
    "Kasus",
    "Bedeutung",
    "Beispiel"
   ],
   "label": false,
   "rows": [
    [
     "{e:vor}",
     "Dativ",
     "früher als ein Zeitpunkt; von jetzt aus: in der Vergangenheit",
     "{d:Vor dem Frühstück} jogge ich. · {d:Vor zwei Tagen} war ich krank."
    ],
    [
     "{e:nach}",
     "Dativ",
     "später als ein Zeitpunkt oder Ereignis",
     "{d:Nach dem Training} dusche ich."
    ],
    [
     "{e:in}",
     "Dativ",
     "von jetzt aus in der Zukunft",
     "{d:In drei Tagen} habe ich Urlaub."
    ],
    [
     "{e:seit}",
     "Dativ",
     "hat in der Vergangenheit begonnen und dauert bis jetzt",
     "{d:Seit drei Tagen} habe ich Husten."
    ],
    [
     "{e:bei}",
     "Dativ",
     "gleichzeitig, in dem Moment, wenn …",
     "{d:Beim Joggen} höre ich Musik."
    ],
    [
     "{e:während}",
     "Genitiv",
     "gleichzeitig, die ganze Zeit lang",
     "{e:Während des Joggens} höre ich Musik."
    ],
    [
     "{e:innerhalb}",
     "Genitiv",
     "in einem Zeitraum, nicht später",
     "{e:Innerhalb eines Tages} ist das Paket da."
    ],
    [
     "{e:außerhalb}",
     "Genitiv",
     "nicht in einem Zeitraum (davor oder danach)",
     "{e:Außerhalb der Saison} ist es ruhig."
    ]
   ]
  },
  {
   "type": "cards",
   "title": "vor oder nach: die Uhr",
   "min": "12rem",
   "items": [
    {
     "t": "fünf vor zwölf",
     "s": "11:55 Uhr",
     "k": "ac",
     "icon": "clock",
     "p": "Es fehlen noch fünf Minuten bis 12 Uhr.",
     "ex": "Es ist zehn {e:vor} acht. (7:50 Uhr)"
    },
    {
     "t": "fünf nach zwölf",
     "s": "12:05 Uhr",
     "k": "d",
     "icon": "clock",
     "p": "12 Uhr ist schon fünf Minuten vorbei.",
     "ex": "Es ist zwanzig {e:nach} vier. (16:20 Uhr)"
    },
    {
     "t": "vor / nach + Ereignis",
     "k": "n",
     "icon": "calendar",
     "p": "Auch vor oder nach einem Ereignis: Nomen im Dativ.",
     "ex": "{d:Vor der Prüfung} bin ich nervös, {d:nach der Prüfung} bin ich müde."
    }
   ]
  },
  {
   "type": "cards",
   "title": "vor, in oder seit? Von jetzt aus gesehen",
   "min": "12rem",
   "items": [
    {
     "t": "vor",
     "s": "← schon vorbei",
     "k": "d",
     "icon": "history",
     "p": "Ein Zeitpunkt in der Vergangenheit. Meist mit Perfekt oder Präteritum.",
     "ex": "Ich bin {d:vor einem Monat} umgezogen."
    },
    {
     "t": "in",
     "s": "→ kommt noch",
     "k": "ok",
     "icon": "arrow-right",
     "p": "Ein Zeitpunkt in der Zukunft. Meist mit Präsens.",
     "ex": "Ich ziehe {d:in einem Monat} um."
    },
    {
     "t": "seit",
     "s": "← bis jetzt",
     "k": "ac",
     "icon": "move-horizontal",
     "p": "Eine Dauer: Sie hat früher begonnen und ist noch nicht vorbei. Darum steht das Verb im Präsens.",
     "ex": "Ich wohne {d:seit einem Monat} hier."
    }
   ],
   "foot": "vor nennt einen Zeitpunkt, seit eine Zeitdauer. Vergleiche: {d:Vor einem Monat} bin ich eingezogen – {d:seit einem Monat} wohne ich hier."
  },
  {
   "type": "cards",
   "title": "bei oder während?",
   "min": "14rem",
   "items": [
    {
     "t": "bei + Dativ",
     "k": "n",
     "p": "In dem Moment, wenn etwas passiert – oft für Gewohnheiten. Mit einem Verb als Nomen: beim (= bei dem) + Infinitiv. Ohne Artikel: bei Regen, bei Nebel.",
     "ex": "{d:Beim Kochen} singe ich. = Wenn ich koche, singe ich."
    },
    {
     "t": "während + Genitiv",
     "k": "ac",
     "p": "Zwei Handlungen laufen parallel, die ganze Zeit von Anfang bis Ende.",
     "ex": "{e:Während des Kochens} singe ich. = Die ganze Zeit, während ich koche, singe ich."
    }
   ]
  },
  {
   "type": "cards",
   "title": "innerhalb oder außerhalb eines Zeitraums",
   "min": "14rem",
   "items": [
    {
     "t": "innerhalb",
     "s": "im Zeitraum",
     "k": "ok",
     "icon": "circle-dot",
     "p": "Für Zeiträume wie Öffnungszeiten, Woche, Jahr, Saison: irgendwann darin, nicht später.",
     "ex": "Zahlen Sie bitte {e:innerhalb einer Woche}."
    },
    {
     "t": "außerhalb",
     "s": "davor oder danach",
     "k": "d",
     "icon": "circle",
     "p": "Nicht in diesem Zeitraum – vorher oder nachher.",
     "ex": "{e:Außerhalb der Sprechzeiten} läuft der Anrufbeantworter."
    }
   ],
   "foot": "Mit einer Zahl ohne Artikel sagt man oft „innerhalb von“ + Dativ: {e:innerhalb von} zehn Tagen."
  },
  {
   "type": "merk",
   "text": "{e:vor} = schon vorbei · {e:in} = kommt noch · {e:seit} = hat begonnen und dauert noch."
  },
  {
   "type": "note",
   "title": "Redewendung",
   "text": "„Es ist fünf vor zwölf“ bedeutet: Es ist sehr dringend, wir müssen jetzt handeln. „Es ist fünf nach zwölf“ bedeutet: Es ist schon zu spät."
  },
  {
   "type": "note",
   "title": "Gesprochene Sprache",
   "text": "Im Alltag hört man auch während + Dativ: während dem Essen. Geschrieben ist der Genitiv richtig: {e:während des Essens}."
  },
  {
   "type": "note",
   "title": "Typischer Fehler mit seit",
   "text": "Falsch: Ich habe seit zwei Jahren hier gewohnt. Richtig: Ich {v:wohne} {d:seit zwei Jahren} hier. (Es dauert noch, also Präsens.) Mehr zu vor und seit: Kapitel 32."
  }
 ],
 "examples": [
  "Ich habe {d:vor zehn Minuten} angerufen.",
  "{d:In zehn Minuten} fährt unser Zug.",
  "Amara lernt {d:seit einem Jahr} Gitarre.",
  "{d:Beim Autofahren} höre ich gern Radio.",
  "{e:Während der Pause} trinken wir Tee.",
  "{e:Außerhalb der Öffnungszeiten} ist die Bibliothek zu."
 ],
 "exercises": [
  {
   "id": "u4",
   "type": "fill",
   "title": "vor oder nach?",
   "instr": "Ergänze vor oder nach.",
   "source": {
    "chapter": 83,
    "exercise": "1"
   },
   "items": [
    "[[Vor]] dem Vorstellungsgespräch hat Kato kaum geschlafen. Er war sehr aufgeregt.",
    "[[Nach]] dem Gespräch ist er mit Freunden feiern gegangen. Er hatte die Stelle bekommen.",
    "Flüge sind oft billiger, wenn man sie lange [[vor]] der Reise bucht.",
    "Wir müssen sofort handeln – es ist fünf [[vor]] zwölf!",
    "Der Zug ist schon weg. „Zu spät“, seufzt Lena, „jetzt ist es fünf [[nach]] zwölf.“",
    "Die Uhr zeigt 14:50 Uhr. Es ist zehn [[vor]] drei."
   ],
   "perGap": true
  },
  {
   "id": "u1",
   "type": "fill",
   "title": "vor oder in?",
   "instr": "Ergänze vor oder in. Ist es schon passiert oder kommt es noch?",
   "source": {
    "chapter": 83,
    "exercise": "2"
   },
   "items": [
    "Hast du die Pakete schon zur Post gebracht? – Ja, das habe ich schon [[vor]] zwei Stunden gemacht.",
    "Wann beginnt der Sprachkurs? – [[In]] drei Wochen, am ersten Montag im März.",
    "Amara übt jeden Abend, denn sie hat [[in]] zehn Tagen ihre Fahrprüfung.",
    "Der Bus ist [[vor]] fünf Minuten abgefahren. Der nächste kommt erst [[in]] einer halben Stunde.",
    "[[Vor]] einem Jahr haben wir noch in Nairobi gewohnt. [[In]] einem Jahr wohnen wir vielleicht in Wien.",
    "Jonas hat [[vor]] einer Woche angerufen und erzählt, dass er [[in]] einem Monat heiratet."
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "fill",
   "title": "vor oder seit?",
   "instr": "Ergänze vor oder seit. Ist es ein Zeitpunkt oder dauert es bis jetzt?",
   "source": {
    "chapter": 83,
    "exercise": "3"
   },
   "items": [
    "Wanjiru ist [[vor]] drei Jahren nach Leipzig gezogen. [[Seit]] dem Umzug spricht sie jeden Tag Deutsch.",
    "Die beiden sind [[seit]] zehn Jahren befreundet. Sie haben sich [[vor]] zehn Jahren im Chor kennengelernt.",
    "Tomasz hat [[vor]] sechs Wochen mit dem Klavierunterricht angefangen. [[Seit]] einer Woche kann er schon ein kleines Lied spielen.",
    "Lena hat sich [[vor]] zwei Monaten für den Kurs angemeldet. [[Seit]] drei Wochen besucht sie ihn jeden Dienstag.",
    "[[Seit]] dem Unfall fährt Kato nicht mehr Motorrad. Der Unfall war [[vor]] einem halben Jahr."
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "type",
   "title": "Aus wenn wird bei",
   "instr": "Schreib den Satz neu mit bei. Benutze das Wort in Klammern und beginne mit bei.",
   "source": {
    "chapter": 83,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Wenn ich koche, höre ich gern Podcasts. (das Kochen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Beim Kochen höre ich gern Podcasts"
     ]
    },
    {
     "q": "Wenn es schneit, fahren die Busse langsamer. (Schnee)",
     "pre": "",
     "end": ".",
     "ok": [
      "Bei Schnee fahren die Busse langsamer"
     ]
    },
    {
     "q": "Wenn man Auto fährt, darf man nicht telefonieren. (das Autofahren)",
     "pre": "",
     "end": ".",
     "ok": [
      "Beim Autofahren darf man nicht telefonieren"
     ]
    },
    {
     "q": "Wenn die Kinder spielen, machen sie viel Lärm. (das Spielen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Beim Spielen machen die Kinder viel Lärm"
     ]
    },
    {
     "q": "Wenn ich einkaufe, vergesse ich immer etwas. (das Einkaufen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Beim Einkaufen vergesse ich immer etwas"
     ]
    },
    {
     "q": "Wenn mein Vater arbeitet, trägt er einen Helm. (die Arbeit)",
     "pre": "",
     "end": ".",
     "ok": [
      "Bei der Arbeit trägt mein Vater einen Helm"
     ]
    },
    {
     "q": "Wenn es ein Gewitter gibt, bleiben wir im Haus. (Gewitter)",
     "pre": "",
     "end": ".",
     "ok": [
      "Bei Gewitter bleiben wir im Haus",
      "Bei einem Gewitter bleiben wir im Haus"
     ]
    }
   ]
  },
  {
   "id": "u6",
   "type": "type",
   "title": "Zwei Dinge gleichzeitig: während",
   "instr": "Verbinde die zwei Sätze mit während und dem Nomen in Klammern (Genitiv). Beginne mit während.",
   "source": {
    "chapter": 83,
    "exercise": "5"
   },
   "items": [
    {
     "q": "Ich fahre Zug. Ich lese immer ein Buch. (die Zugfahrt)",
     "pre": "",
     "end": ".",
     "ok": [
      "Während der Zugfahrt lese ich immer ein Buch"
     ]
    },
    {
     "q": "Sie kocht. Sie telefoniert mit ihrer Schwester. (das Kochen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Während des Kochens telefoniert sie mit ihrer Schwester"
     ]
    },
    {
     "q": "Er ist im Krankenhaus. Er bekommt viel Besuch. (der Krankenhausaufenthalt)",
     "pre": "",
     "end": ".",
     "ok": [
      "Während des Krankenhausaufenthalts bekommt er viel Besuch",
      "Während des Krankenhausaufenthaltes bekommt er viel Besuch"
     ]
    },
    {
     "q": "Wir haben Semesterferien. Wir arbeiten in einem Café. (die Semesterferien, Pl.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Während der Semesterferien arbeiten wir in einem Café"
     ]
    },
    {
     "q": "Das Baby schläft mittags. Die Eltern putzen die Küche. (der Mittagsschlaf)",
     "pre": "",
     "end": ".",
     "ok": [
      "Während des Mittagsschlafs putzen die Eltern die Küche",
      "Während des Mittagsschlafes putzen die Eltern die Küche",
      "Während des Mittagsschlafs des Babys putzen die Eltern die Küche",
      "Während des Mittagsschlafes des Babys putzen die Eltern die Küche"
     ]
    },
    {
     "q": "Lena wandert. Sie macht viele Fotos. (das Wandern)",
     "pre": "",
     "end": ".",
     "ok": [
      "Während des Wanderns macht Lena viele Fotos",
      "Während des Wanderns macht sie viele Fotos"
     ]
    }
   ]
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "innerhalb oder außerhalb?",
   "instr": "Ergänze innerhalb oder außerhalb.",
   "source": {
    "chapter": 83,
    "exercise": "6"
   },
   "items": [
    "[[Innerhalb]] der Bürozeiten erreichen Sie uns unter dieser Nummer. [[Außerhalb]] der Bürozeiten schreiben Sie bitte eine E-Mail.",
    "Mit dem Kassenbon können Sie die Schuhe [[innerhalb]] eines Monats zurückgeben.",
    "[[Außerhalb]] der Hauptsaison sind die Ferienwohnungen am See viel günstiger.",
    "[[Innerhalb]] der Unterrichtszeit bleiben die Handys in der Tasche.",
    "Nach einem Umzug muss man sich [[innerhalb]] von zwei Wochen beim Bürgeramt anmelden.",
    "Das Freibad ist [[außerhalb]] der Sommermonate geschlossen."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Wann war das? Wann ist das?",
  "intro": "Sag einen Satz mit der passenden Zeitpräposition.",
  "altLabel": "Weiter",
  "items": [
   {
    "cue": [
     [
      "x",
      "history",
      "zwei Jahre · nach Berlin kommen"
     ],
     [
      "x",
      "check",
      "schon vorbei"
     ]
    ],
    "say": "Ich bin {d:vor zwei Jahren} nach Berlin gekommen."
   },
   {
    "cue": [
     [
      "x",
      "move-horizontal",
      "zwei Jahre · in Berlin wohnen"
     ],
     [
      "x",
      "clock",
      "bis jetzt"
     ]
    ],
    "say": "Ich wohne {d:seit zwei Jahren} in Berlin."
   },
   {
    "cue": [
     [
      "x",
      "arrow-right",
      "eine Woche · Urlaub haben"
     ],
     [
      "x",
      "calendar",
      "kommt noch"
     ]
    ],
    "say": "{d:In einer Woche} habe ich Urlaub."
   },
   {
    "cue": [
     [
      "x",
      "utensils",
      "das Essen"
     ],
     [
      "x",
      "phone-off",
      "nicht telefonieren"
     ]
    ],
    "say": "{d:Beim Essen} telefoniere ich nicht."
   },
   {
    "cue": [
     [
      "x",
      "film",
      "der Film"
     ],
     [
      "x",
      "popcorn",
      "Popcorn essen"
     ]
    ],
    "say": "{e:Während des Films} esse ich Popcorn."
   },
   {
    "cue": [
     [
      "x",
      "dumbbell",
      "das Training"
     ],
     [
      "x",
      "shower-head",
      "duschen"
     ]
    ],
    "say": "{d:Nach dem Training} dusche ich."
   },
   {
    "cue": [
     [
      "x",
      "mail",
      "drei Tage"
     ],
     [
      "x",
      "message-square",
      "antworten"
     ]
    ],
    "say": "Ich antworte {e:innerhalb von drei Tagen}."
   },
   {
    "cue": [
     [
      "x",
      "store",
      "die Öffnungszeiten"
     ],
     [
      "x",
      "lock",
      "geschlossen"
     ]
    ],
    "say": "{e:Außerhalb der Öffnungszeiten} ist der Laden geschlossen."
   }
  ]
 },
 "source": {
  "chapter": 83,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => {
    const days = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
    let g = `<rect x="40" y="130" width="440" height="100" rx="14" fill="var(--card)" stroke="var(--line)" stroke-width="2"/>`;
    days.forEach((d, i) => { const x = 72 + i * 62; g += `<text x="${x}" y="160" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="var(--mut)">${d}</text><circle cx="${x}" cy="192" r="16" fill="${i === 4 ? 'var(--ok)' : 'var(--line2)'}"/>${i === 4 ? `<path d="M${x - 7} 192l5 6l10 -12" stroke="var(--card)" stroke-width="3.5" fill="none" stroke-linecap="round"/>` : ''}`; });
    g += `<path d="M50 254H470" stroke="var(--ac)" stroke-width="4"/><path d="M50 244v20M470 244v20" stroke="var(--ac)" stroke-width="4"/>`;
    return K.svg(`<rect width="520" height="360" fill="var(--sky1)"/>` + g + K.tag(260, 290, 'innerhalb einer Woche', 'akk') +
      `<g transform="translate(260 70)"><rect x="-44" y="-30" width="88" height="56" rx="6" fill="var(--card)" stroke="var(--der)" stroke-width="3"/><path d="M-44 -30L0 6L44 -30" fill="none" stroke="var(--der)" stroke-width="3"/></g>`,
      'Eine Woche von Montag bis Sonntag. Am Freitag ist ein Haken: Die Antwort kommt innerhalb einer Woche.');
  } }));
