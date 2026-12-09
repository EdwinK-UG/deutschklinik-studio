/* Kapitel 9 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 9,
 "level": "A1",
 "group": "Mehr Verben: trennbar und Imperativ",
 "title": "Imperativ: Bitten, Ratschläge, Aufforderungen",
 "kicker": "Komm! Kommt! Kommen Sie!",
 "intro": "Mit dem Imperativ bittest du jemanden um etwas, gibst einen Rat oder sagst, was jemand tun soll. Es gibt drei Formen: für <b>du</b>, für <b>ihr</b> und für <b>Sie</b>. Mit <b>bitte</b>, <b>doch</b> oder <b>mal</b> klingt er freundlicher.",
 "hero": "{v:Hilf} mir bitte!",
 "lemmas": {
  "Hilf": "helfen",
  "Komm": "kommen",
  "Kommt": "kommen",
  "Hört": "hören",
  "Gib": "geben",
  "Fahr": "fahren",
  "Sei": "sein",
  "Seid": "sein",
  "Seien": "sein",
  "Ruf": "anrufen",
  "Warte": "warten",
  "Nehmen": "nehmen",
  "Nimm": "nehmen",
  "Nehmt": "nehmen",
  "Hab": "haben",
  "Bring": "mitbringen"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Vom Präsens zum Imperativ",
   "head": [
    "Person",
    "Präsens",
    "So geht's",
    "Imperativ"
   ],
   "rows": [
    [
     "du",
     "du komm{e:st}",
     "du und -st weg",
     "{v:Komm}!"
    ],
    [
     "ihr",
     "ihr kommt",
     "ihr weg",
     "{v:Kommt}!"
    ],
    [
     "Sie",
     "Sie kommen",
     "Verb und Sie tauschen",
     "{v:Kommen} Sie!"
    ]
   ],
   "foot": "Bei <b>du</b> und <b>ihr</b> hat der Imperativ <b>kein Subjekt</b> – man weiß ja, wen man anspricht. Bei <b>Sie</b> bleibt das Pronomen, es steht direkt hinter dem Verb. Das Verb steht immer auf <b>Position 1</b>."
  },
  {
   "type": "dialog",
   "title": "Eine Situation – drei Formen",
   "lines": [
    [
     "Gastgeber zu Frau Weber",
     "{v:Nehmen} Sie doch noch etwas Salat, Frau Weber!"
    ],
    [
     "Gastgeber zu seiner Tochter",
     "Amara, {v:nimm} dir doch auch Salat!"
    ],
    [
     "Gastgeber zu den Kindern",
     "Kinder, {v:nehmt} euch Brot dazu!"
    ]
   ],
   "foot": "Wen sprichst du an? Eine Person, die du siezt → Sie-Form. Eine Person, die du duzt → du-Form. Mehrere Personen, die du duzt → ihr-Form."
  },
  {
   "type": "grid",
   "title": "Die Formen im Überblick",
   "head": [
    "Verbtyp",
    "Infinitiv",
    "Sie (formell)",
    "du (informell)",
    "ihr (informell)"
   ],
   "rows": [
    [
     "normale Verben",
     "trinken",
     "trinken Sie",
     "trink",
     "trinkt"
    ],
    [
     "Stamm auf -t/-d",
     "warten",
     "warten Sie",
     "warte",
     "wartet"
    ],
    [
     "e → i / ie",
     "helfen",
     "helfen Sie",
     "hilf",
     "helft"
    ],
    [
     "a → ä (kein Umlaut!)",
     "schlafen",
     "schlafen Sie",
     "schlaf",
     "schlaft"
    ],
    [
     "trennbare Verben",
     "an|rufen",
     "rufen Sie … an",
     "ruf … an",
     "ruft … an"
    ],
    [
     "sein",
     "sein",
     "seien Sie",
     "sei",
     "seid"
    ],
    [
     "haben",
     "haben",
     "haben Sie",
     "hab",
     "habt"
    ]
   ],
   "hl": [
    3,
    5,
    6
   ],
   "foot": "Bei der du-Form darfst du oft ein <b>-e</b> anhängen: Trink! oder Trinke! – beides ist richtig, ohne -e ist es häufiger. Bei Verben mit e → i gibt es <b>nie</b> ein -e: hilf, nimm, lies, gib. Bei Verben mit Stamm auf -t/-d braucht die du-Form das -e: warte, arbeite, finde."
  },
  {
   "type": "note",
   "title": "Achtung: Umlaut fällt weg",
   "text": "du fährst → {v:Fahr}! · du schläfst → {v:Schlaf}! · du läufst → {v:Lauf}! Der Vokalwechsel e → i bleibt aber: du nimmst → {v:Nimm}! · du siehst → {v:Sieh}!"
  },
  {
   "type": "cards",
   "title": "Freundlicher mit bitte, doch und mal",
   "min": "14rem",
   "items": [
    {
     "t": "bitte",
     "k": "ok",
     "icon": "heart-handshake",
     "p": "macht jeden Imperativ höflicher. bitte steht am Anfang oder nach dem Verb (bei Sie nach Sie).",
     "ex": "Bitte {v:warten} Sie hier! · {v:Warten} Sie bitte hier!"
    },
    {
     "t": "doch",
     "k": "d",
     "icon": "message-circle",
     "p": "klingt wie ein Tipp oder eine freundliche Einladung: Mach das doch!",
     "ex": "{v:Setz} dich doch! · {v:Probiert} doch mal den Kuchen!"
    },
    {
     "t": "mal",
     "k": "a",
     "icon": "clock",
     "p": "macht eine Bitte kurz und locker – oft zusammen mit doch.",
     "ex": "{v:Gib} mir mal den Zucker! · {v:Hör} doch mal zu!"
    }
   ]
  },
  {
   "type": "merk",
   "text": "du-Form: Präsens ohne du und ohne -st: du komm{e:st} → {v:Komm}! · ihr-Form: wie das Präsens ohne ihr · Sie-Form: Verb + Sie."
  },
  {
   "type": "note",
   "title": "Häufige Frage: Warum hat „Komm!“ kein Subjekt?",
   "text": "Es gibt keins. Bei du und ihr fällt das Pronomen im Imperativ weg. Die Person ist klar, weil du sie direkt ansprichst – oft mit Namen: Lena, {v:komm}! Kinder, {v:kommt}! Nur bei Sie bleibt das Pronomen: {v:Kommen} Sie!"
  }
 ],
 "examples": [
  "{v:Komm} bitte pünktlich!",
  "{v:Hört} gut {t:zu}!",
  "{v:Nehmen} Sie bitte Platz.",
  "{v:Gib} mir mal das Salz.",
  "{v:Fahr} vorsichtig!",
  "{v:Sei} nicht traurig!",
  "{v:Ruf} mich doch morgen {t:an}!",
  "{v:Seien} Sie bitte leise."
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "fill",
   "title": "Drei Formen",
   "instr": "Schreib die Imperativformen für Sie, du und ihr. Bei trennbaren Verben schreib das Präfix mit.",
   "source": {
    "chapter": 9,
    "exercise": "1"
   },
   "items": [
    "(trinken) Sie: [[Trinken Sie]]! · du: [[Trink|Trinke]]! · ihr: [[Trinkt]]!",
    "(lachen) Sie: [[Lachen Sie]]! · du: [[Lach|Lache]]! · ihr: [[Lacht]]!",
    "(bleiben) Sie: [[Bleiben Sie]]! · du: [[Bleib|Bleibe]]! · ihr: [[Bleibt]]!",
    "(suchen) Sie: [[Suchen Sie]]! · du: [[Such|Suche]]! · ihr: [[Sucht]]!",
    "(zeigen) Sie: [[Zeigen Sie]]! · du: [[Zeig|Zeige]]! · ihr: [[Zeigt]]!",
    "(warten) Sie: [[Warten Sie]]! · du: [[Warte]]! · ihr: [[Wartet]]!",
    "(auf|stehen) Sie: [[Stehen Sie auf]]! · du: [[Steh auf|Stehe auf]]! · ihr: [[Steht auf]]!",
    "(an|fangen) Sie: [[Fangen Sie an]]! · du: [[Fang an|Fange an]]! · ihr: [[Fangt an]]!",
    "(zu|machen) Sie: [[Machen Sie zu]]! · du: [[Mach zu|Mache zu]]! · ihr: [[Macht zu]]!",
    "(ein|steigen) Sie: [[Steigen Sie ein]]! · du: [[Steig ein|Steige ein]]! · ihr: [[Steigt ein]]!",
    "(helfen) Sie: [[Helfen Sie]]! · du: [[Hilf]]! · ihr: [[Helft]]!",
    "(vergessen) Sie: [[Vergessen Sie]]! · du: [[Vergiss]]! · ihr: [[Vergesst]]!",
    "(sehen) Sie: [[Sehen Sie]]! · du: [[Sieh]]! · ihr: [[Seht]]!",
    "(werfen) Sie: [[Werfen Sie]]! · du: [[Wirf]]! · ihr: [[Werft]]!",
    "(treffen) Sie: [[Treffen Sie]]! · du: [[Triff]]! · ihr: [[Trefft]]!",
    "(sein) Sie: [[Seien Sie]]! · du: [[Sei]]! · ihr: [[Seid]]!",
    "(haben) Sie: [[Haben Sie]]! · du: [[Hab|Habe]]! · ihr: [[Habt]]!",
    "(schlafen) Sie: [[Schlafen Sie]]! · du: [[Schlaf|Schlafe]]! · ihr: [[Schlaft]]!",
    "(laufen) Sie: [[Laufen Sie]]! · du: [[Lauf|Laufe]]! · ihr: [[Lauft]]!"
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "fill",
   "title": "Trennbare Verben im Imperativ",
   "instr": "Schreib das Verb und das Präfix in die Lücken. Wer ist gemeint? Das steht in Klammern.",
   "source": {
    "chapter": 9,
    "exercise": "1"
   },
   "items": [
    "(anrufen, du) [[Ruf|Rufe]] mich später [[an]]!",
    "(aufstehen, ihr) [[Steht]] bitte [[auf]]!",
    "(mitkommen, du) [[Komm|Komme]] doch [[mit]]!",
    "(zumachen, Sie) [[Machen]] Sie bitte die Tür [[zu]].",
    "(einkaufen, du) [[Kauf|Kaufe]] bitte Milch [[ein]]!",
    "(zuhören, ihr) [[Hört]] gut [[zu]]!"
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "type",
   "title": "In der Arztpraxis: höflich bitten",
   "instr": "Schreib höfliche Bitten im Imperativ formell (Sie). Der Satz beginnt mit Bitte.",
   "source": {
    "chapter": 9,
    "exercise": "2"
   },
   "items": [
    {
     "q": "(tief einatmen)",
     "pre": "Bitte",
     "end": ".",
     "ok": [
      "atmen Sie tief ein"
     ]
    },
    {
     "q": "(den Mund aufmachen)",
     "pre": "Bitte",
     "end": ".",
     "ok": [
      "machen Sie den Mund auf"
     ]
    },
    {
     "q": "(mir ein Rezept geben)",
     "pre": "Bitte",
     "end": ".",
     "ok": [
      "geben Sie mir ein Rezept"
     ]
    },
    {
     "q": "(mir die Tabletten erklären)",
     "pre": "Bitte",
     "end": ".",
     "ok": [
      "erklären Sie mir die Tabletten"
     ]
    },
    {
     "q": "(hier unterschreiben)",
     "pre": "Bitte",
     "end": ".",
     "ok": [
      "unterschreiben Sie hier"
     ]
    },
    {
     "q": "(langsamer sprechen)",
     "pre": "Bitte",
     "end": ".",
     "ok": [
      "sprechen Sie langsamer"
     ]
    },
    {
     "q": "(das noch einmal sagen)",
     "pre": "Bitte",
     "end": ".",
     "ok": [
      "sagen Sie das noch einmal"
     ]
    },
    {
     "q": "(den Arm frei machen)",
     "pre": "Bitte",
     "end": ".",
     "ok": [
      "machen Sie den Arm frei"
     ]
    },
    {
     "q": "(mir eine Krankmeldung schreiben)",
     "pre": "Bitte",
     "end": ".",
     "ok": [
      "schreiben Sie mir eine Krankmeldung"
     ]
    }
   ]
  },
  {
   "id": "u5",
   "type": "select",
   "title": "Wer sagt das?",
   "instr": "Die Ärztin, der Patient oder beide? Wähle alle Personen, die den Satz sagen können.",
   "source": {
    "chapter": 9,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Bitte atmen Sie tief ein.",
     "options": [
      "die Ärztin",
      "der Patient"
     ],
     "ok": [
      "die Ärztin"
     ]
    },
    {
     "q": "Bitte machen Sie den Mund auf.",
     "options": [
      "die Ärztin",
      "der Patient"
     ],
     "ok": [
      "die Ärztin"
     ]
    },
    {
     "q": "Bitte geben Sie mir ein Rezept.",
     "options": [
      "die Ärztin",
      "der Patient"
     ],
     "ok": [
      "der Patient"
     ]
    },
    {
     "q": "Bitte erklären Sie mir die Tabletten.",
     "options": [
      "die Ärztin",
      "der Patient"
     ],
     "ok": [
      "der Patient"
     ]
    },
    {
     "q": "Bitte unterschreiben Sie hier, Herr Kaya.",
     "options": [
      "die Ärztin",
      "der Patient"
     ],
     "ok": [
      "die Ärztin"
     ]
    },
    {
     "q": "Bitte sprechen Sie langsamer.",
     "options": [
      "die Ärztin",
      "der Patient"
     ],
     "ok": [
      "die Ärztin",
      "der Patient"
     ]
    },
    {
     "q": "Bitte sagen Sie das noch einmal.",
     "options": [
      "die Ärztin",
      "der Patient"
     ],
     "ok": [
      "die Ärztin",
      "der Patient"
     ]
    },
    {
     "q": "Bitte machen Sie den Arm frei.",
     "options": [
      "die Ärztin",
      "der Patient"
     ],
     "ok": [
      "die Ärztin"
     ]
    },
    {
     "q": "Bitte schreiben Sie mir eine Krankmeldung.",
     "options": [
      "die Ärztin",
      "der Patient"
     ],
     "ok": [
      "der Patient"
     ]
    }
   ]
  },
  {
   "id": "u6",
   "type": "select",
   "title": "Wer ist gemeint?",
   "instr": "Frau und Herr Yilmaz sind Gäste bei Familie Mensah. Die Mensahs siezen sie. Kofi und Lina sind die Kinder der Mensahs – sie duzt man. Wen kann der Satz meinen? Wähle alle passenden Personen.",
   "source": {
    "chapter": 9,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Wartet bitte kurz draußen.",
     "options": [
      "Frau Yilmaz",
      "Frau und Herr Yilmaz",
      "Kofi und Lina",
      "Kofi"
     ],
     "ok": [
      "Kofi und Lina"
     ]
    },
    {
     "q": "Setzen Sie sich bitte.",
     "options": [
      "Frau Yilmaz",
      "Frau und Herr Yilmaz",
      "Kofi und Lina",
      "Kofi"
     ],
     "ok": [
      "Frau Yilmaz",
      "Frau und Herr Yilmaz"
     ]
    },
    {
     "q": "Trinkt doch noch einen Saft.",
     "options": [
      "Frau Yilmaz",
      "Frau und Herr Yilmaz",
      "Kofi und Lina",
      "Kofi"
     ],
     "ok": [
      "Kofi und Lina"
     ]
    },
    {
     "q": "Reich mir mal das Brot.",
     "options": [
      "Frau Yilmaz",
      "Frau und Herr Yilmaz",
      "Kofi und Lina",
      "Kofi"
     ],
     "ok": [
      "Kofi"
     ]
    },
    {
     "q": "Sei doch nicht so traurig.",
     "options": [
      "Frau Yilmaz",
      "Frau und Herr Yilmaz",
      "Kofi und Lina",
      "Kofi"
     ],
     "ok": [
      "Kofi"
     ]
    },
    {
     "q": "Kommen Sie gut nach Hause.",
     "options": [
      "Frau Yilmaz",
      "Frau und Herr Yilmaz",
      "Kofi und Lina",
      "Kofi"
     ],
     "ok": [
      "Frau Yilmaz",
      "Frau und Herr Yilmaz"
     ]
    },
    {
     "q": "Schau mal hier.",
     "options": [
      "Frau Yilmaz",
      "Frau und Herr Yilmaz",
      "Kofi und Lina",
      "Kofi"
     ],
     "ok": [
      "Kofi"
     ]
    },
    {
     "q": "Seid bitte pünktlich zum Essen da.",
     "options": [
      "Frau Yilmaz",
      "Frau und Herr Yilmaz",
      "Kofi und Lina",
      "Kofi"
     ],
     "ok": [
      "Kofi und Lina"
     ]
    },
    {
     "q": "Bleiben Sie doch zum Abendessen.",
     "options": [
      "Frau Yilmaz",
      "Frau und Herr Yilmaz",
      "Kofi und Lina",
      "Kofi"
     ],
     "ok": [
      "Frau Yilmaz",
      "Frau und Herr Yilmaz"
     ]
    }
   ]
  },
  {
   "id": "u4",
   "type": "order",
   "title": "Sätze bauen",
   "instr": "Im Imperativ steht das Verb auf Position 1. Ein trennbares Präfix steht am Ende.",
   "source": {
    "chapter": 9,
    "exercise": "2"
   },
   "items": [
    {
     "tiles": [
      "Kommen",
      "Sie",
      "bitte",
      "herein"
     ],
     "end": "!",
     "ok": [
      "Kommen Sie bitte herein",
      "Kommen Sie herein bitte"
     ]
    },
    {
     "tiles": [
      "Ruf",
      "mich",
      "morgen",
      "an"
     ],
     "end": "!",
     "ok": [
      "Ruf mich morgen an"
     ]
    },
    {
     "tiles": [
      "Gib",
      "mir",
      "bitte",
      "den Schlüssel"
     ],
     "end": "!",
     "ok": [
      "Gib mir bitte den Schlüssel",
      "Gib mir den Schlüssel bitte"
     ]
    },
    {
     "tiles": [
      "Mach",
      "das Licht",
      "aus"
     ],
     "end": "!",
     "ok": [
      "Mach das Licht aus"
     ]
    },
    {
     "tiles": [
      "Seid",
      "bitte",
      "leise"
     ],
     "end": "!",
     "ok": [
      "Seid bitte leise",
      "Seid leise bitte"
     ]
    },
    {
     "tiles": [
      "Hilf",
      "mir",
      "doch",
      "mal"
     ],
     "end": "!",
     "ok": [
      "Hilf mir doch mal"
     ]
    }
   ]
  },
  {
   "id": "u7",
   "type": "type",
   "title": "Ratschläge geben (du)",
   "instr": "Deine Freundin klagt. Gib ihr einen Rat im Imperativ mit du. Benutze Dann … doch und die Wörter in Klammern.",
   "source": {
    "chapter": 9,
    "exercise": "4"
   },
   "items": [
    {
     "q": "„Ich bin so müde.“ (ins Bett gehen)",
     "pre": "Dann",
     "end": ".",
     "ok": [
      "geh doch ins Bett",
      "gehe doch ins Bett"
     ]
    },
    {
     "q": "„Ich habe Fieber.“ (den Arzt anrufen)",
     "pre": "Dann",
     "end": ".",
     "ok": [
      "ruf doch den Arzt an",
      "rufe doch den Arzt an",
      "ruf den Arzt doch an",
      "rufe den Arzt doch an"
     ]
    },
    {
     "q": "„Ich komme immer zu spät.“ (früher aufstehen)",
     "pre": "Dann",
     "end": ".",
     "ok": [
      "steh doch früher auf",
      "stehe doch früher auf"
     ]
    },
    {
     "q": "„Ich habe Durst.“ (ein Glas Wasser trinken)",
     "pre": "Dann",
     "end": ".",
     "ok": [
      "trink doch ein Glas Wasser",
      "trinke doch ein Glas Wasser"
     ]
    },
    {
     "q": "„Ich kann mich nicht mehr konzentrieren.“ (eine Pause machen)",
     "pre": "Dann",
     "end": ".",
     "ok": [
      "mach doch eine Pause",
      "mache doch eine Pause"
     ]
    },
    {
     "q": "„Mir ist kalt.“ (einen Pullover anziehen)",
     "pre": "Dann",
     "end": ".",
     "ok": [
      "zieh doch einen Pullover an",
      "ziehe doch einen Pullover an"
     ]
    },
    {
     "q": "„Ich bin so nervös.“ (weniger Kaffee trinken)",
     "pre": "Dann",
     "end": ".",
     "ok": [
      "trink doch weniger Kaffee",
      "trinke doch weniger Kaffee"
     ]
    },
    {
     "q": "„Hier ist die Luft so schlecht.“ (das Fenster aufmachen)",
     "pre": "Dann",
     "end": ".",
     "ok": [
      "mach doch das Fenster auf",
      "mache doch das Fenster auf",
      "mach das Fenster doch auf",
      "mache das Fenster doch auf"
     ]
    },
    {
     "q": "„Bestimmt regnet es bald.“ (einen Schirm mitnehmen)",
     "pre": "Dann",
     "end": ".",
     "ok": [
      "nimm doch einen Schirm mit"
     ]
    }
   ]
  },
  {
   "id": "u8",
   "type": "type",
   "title": "Ratschläge geben (Sie)",
   "instr": "Jetzt klagt deine Nachbarin, Frau Okafor. Gib ihr den gleichen Rat mit Sie. Benutze Dann … doch.",
   "source": {
    "chapter": 9,
    "exercise": "4"
   },
   "items": [
    {
     "q": "„Ich bin so müde.“ (ins Bett gehen)",
     "pre": "Dann",
     "end": ".",
     "ok": [
      "gehen Sie doch ins Bett"
     ]
    },
    {
     "q": "„Ich habe Fieber.“ (den Arzt anrufen)",
     "pre": "Dann",
     "end": ".",
     "ok": [
      "rufen Sie doch den Arzt an",
      "rufen Sie den Arzt doch an"
     ]
    },
    {
     "q": "„Ich komme immer zu spät.“ (früher aufstehen)",
     "pre": "Dann",
     "end": ".",
     "ok": [
      "stehen Sie doch früher auf"
     ]
    },
    {
     "q": "„Ich habe Durst.“ (ein Glas Wasser trinken)",
     "pre": "Dann",
     "end": ".",
     "ok": [
      "trinken Sie doch ein Glas Wasser"
     ]
    },
    {
     "q": "„Ich kann mich nicht mehr konzentrieren.“ (eine Pause machen)",
     "pre": "Dann",
     "end": ".",
     "ok": [
      "machen Sie doch eine Pause"
     ]
    },
    {
     "q": "„Mir ist kalt.“ (einen Pullover anziehen)",
     "pre": "Dann",
     "end": ".",
     "ok": [
      "ziehen Sie doch einen Pullover an"
     ]
    },
    {
     "q": "„Ich bin so nervös.“ (weniger Kaffee trinken)",
     "pre": "Dann",
     "end": ".",
     "ok": [
      "trinken Sie doch weniger Kaffee"
     ]
    },
    {
     "q": "„Hier ist die Luft so schlecht.“ (das Fenster aufmachen)",
     "pre": "Dann",
     "end": ".",
     "ok": [
      "machen Sie doch das Fenster auf",
      "machen Sie das Fenster doch auf"
     ]
    },
    {
     "q": "„Bestimmt regnet es bald.“ (einen Schirm mitnehmen)",
     "pre": "Dann",
     "end": ".",
     "ok": [
      "nehmen Sie doch einen Schirm mit"
     ]
    }
   ]
  },
  {
   "id": "u9",
   "type": "type",
   "title": "Brot backen (Sie)",
   "instr": "So backt man ein Brot. Schreib die Schritte im Imperativ formell (Sie) – ohne bitte.",
   "source": {
    "chapter": 9,
    "exercise": "5a"
   },
   "items": [
    {
     "q": "1 den Ofen anmachen",
     "pre": "",
     "end": ".",
     "ok": [
      "Machen Sie den Ofen an"
     ]
    },
    {
     "q": "2 Mehl und Salz mischen",
     "pre": "",
     "end": ".",
     "ok": [
      "Mischen Sie Mehl und Salz"
     ]
    },
    {
     "q": "3 Wasser und Hefe dazugeben",
     "pre": "",
     "end": ".",
     "ok": [
      "Geben Sie Wasser und Hefe dazu"
     ]
    },
    {
     "q": "4 den Teig gut kneten",
     "pre": "",
     "end": ".",
     "ok": [
      "Kneten Sie den Teig gut"
     ]
    },
    {
     "q": "5 den Teig eine Stunde ruhen lassen",
     "pre": "",
     "end": ".",
     "ok": [
      "Lassen Sie den Teig eine Stunde ruhen"
     ]
    },
    {
     "q": "6 das Brot formen",
     "pre": "",
     "end": ".",
     "ok": [
      "Formen Sie das Brot"
     ]
    },
    {
     "q": "7 das Brot in den Ofen schieben",
     "pre": "",
     "end": ".",
     "ok": [
      "Schieben Sie das Brot in den Ofen"
     ]
    },
    {
     "q": "8 das Brot nach 40 Minuten herausnehmen",
     "pre": "",
     "end": ".",
     "ok": [
      "Nehmen Sie das Brot nach 40 Minuten heraus",
      "Nehmen Sie nach 40 Minuten das Brot heraus"
     ]
    }
   ]
  },
  {
   "id": "u10",
   "type": "type",
   "title": "Brot backen (du)",
   "instr": "Erklär einem Freund, wie er das Brot backt. Schreib die Schritte im Imperativ mit du – ohne bitte.",
   "source": {
    "chapter": 9,
    "exercise": "5b"
   },
   "items": [
    {
     "q": "1 den Ofen anmachen",
     "pre": "",
     "end": ".",
     "ok": [
      "Mach den Ofen an",
      "Mache den Ofen an"
     ]
    },
    {
     "q": "2 Mehl und Salz mischen",
     "pre": "",
     "end": ".",
     "ok": [
      "Misch Mehl und Salz",
      "Mische Mehl und Salz"
     ]
    },
    {
     "q": "3 Wasser und Hefe dazugeben",
     "pre": "",
     "end": ".",
     "ok": [
      "Gib Wasser und Hefe dazu"
     ]
    },
    {
     "q": "4 den Teig gut kneten",
     "pre": "",
     "end": ".",
     "ok": [
      "Knete den Teig gut"
     ]
    },
    {
     "q": "5 den Teig eine Stunde ruhen lassen",
     "pre": "",
     "end": ".",
     "ok": [
      "Lass den Teig eine Stunde ruhen",
      "Lasse den Teig eine Stunde ruhen"
     ]
    },
    {
     "q": "6 das Brot formen",
     "pre": "",
     "end": ".",
     "ok": [
      "Form das Brot",
      "Forme das Brot"
     ]
    },
    {
     "q": "7 das Brot in den Ofen schieben",
     "pre": "",
     "end": ".",
     "ok": [
      "Schieb das Brot in den Ofen",
      "Schiebe das Brot in den Ofen"
     ]
    },
    {
     "q": "8 das Brot nach 40 Minuten herausnehmen",
     "pre": "",
     "end": ".",
     "ok": [
      "Nimm das Brot nach 40 Minuten heraus",
      "Nimm nach 40 Minuten das Brot heraus"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Was sagst du?",
  "intro": "Wen sprichst du an? Sag den passenden Imperativ. Dann hör die freundlichere Variante.",
  "altLabel": "Freundlicher",
  "items": [
   {
    "cue": [
     [
      "n",
      "user-round",
      "Freund"
     ],
     [
      "x",
      "zap",
      "schnell kommen"
     ]
    ],
    "say": "{v:Komm} schnell!",
    "alt": "{v:Komm} bitte schnell!"
   },
   {
    "cue": [
     [
      "n",
      "users",
      "Kinder"
     ],
     [
      "x",
      "bed",
      "Zimmer aufräumen"
     ]
    ],
    "say": "{v:Räumt} euer Zimmer {t:auf}!",
    "alt": "{v:Räumt} bitte euer Zimmer {t:auf}!"
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Gast (Sie)"
     ],
     [
      "x",
      "armchair",
      "Platz nehmen"
     ]
    ],
    "say": "{v:Nehmen} Sie Platz!",
    "alt": "{v:Nehmen} Sie bitte Platz!"
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Freundin"
     ],
     [
      "x",
      "hand-helping",
      "mir helfen"
     ]
    ],
    "say": "{v:Hilf} mir!",
    "alt": "{v:Hilf} mir doch mal!"
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Kollege (Sie)"
     ],
     [
      "x",
      "hourglass",
      "kurz warten"
     ]
    ],
    "say": "{v:Warten} Sie kurz!",
    "alt": "{v:Warten} Sie bitte einen Moment!"
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Bruder"
     ],
     [
      "x",
      "volume-x",
      "leise sein"
     ]
    ],
    "say": "{v:Sei} leise!",
    "alt": "{v:Sei} bitte leise!"
   },
   {
    "cue": [
     [
      "n",
      "users",
      "Freunde"
     ],
     [
      "x",
      "cake-slice",
      "Kuchen probieren"
     ]
    ],
    "say": "{v:Probiert} den Kuchen!",
    "alt": "{v:Probiert} doch mal den Kuchen!"
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Schwester"
     ],
     [
      "x",
      "car",
      "langsam fahren"
     ]
    ],
    "say": "{v:Fahr} langsam!",
    "alt": "{v:Fahr} bitte langsam!"
   }
  ]
 },
 "source": {
  "chapter": 9,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.room() + K.shadow(170) + K.shadow(392) +
    K.person({ x: 170, shirt: 'var(--die)', skin: 1, hair: 'long', hc: 'var(--hair2)', armL: 'hold', armR: 'hold', face: 'o' }) + K.boxes(170, 282) +
    K.person({ x: 392, shirt: 'var(--das)', skin: 4, hair: 'short', hc: 'var(--hair4)', armL: 'out', armR: 'wave', face: 'open' }) +
    K.arrow('M320 250q-30 10-80 6', 'var(--das)') +
    K.bubble(150, 84, '*Hilf* mir bitte!', { tail: 'c' }) + K.bubble(392, 112, 'Klar, ich komme!', { tail: 'c' }),
    'Eine Frau trägt viele Kisten und ruft: Hilf mir bitte! Ein Mann kommt: Klar, ich komme!') }));
