/* Kapitel 32 (C1). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 432,
 "level": "C1",
 "group": "Ergänzungen",
 "title": "Das Genitivobjekt: Verben im gehobenen Stil",
 "kicker": "Sie nahm sich des Fundhundes an.",
 "intro": "Einige Verben verlangen ein Objekt im Genitiv. Du lernst die beiden Gruppen, ihren förmlichen Klang, das Passiv und die Alternativen der Alltagssprache.",
 "hero": "Die Bürgermeisterin wird der Bestechlichkeit verdächtigt.",
 "scene": {
  "kind": "court",
  "bubble": "Die Zeugin wird *der Falschaussage* bezichtigt.",
  "label": "Genitivobjekt · gehobener Stil",
  "alt": "Im Gerichtssaal: Die Zeugin wird der Falschaussage bezichtigt. Genitivobjekt, gehobener Stil"
 },
 "understand": [
  {
   "type": "cards",
   "title": "Wo begegnet dir das Genitivobjekt?",
   "items": [
    {
     "t": "Gehobene Schriftsprache",
     "icon": "scroll-text",
     "p": "Gerichtsurteile, Nachrufe, Zeitungsberichte, Reden und Literatur. Im Gespräch klingt ein Genitivverb schnell steif oder feierlich.",
     "ex": "Die Gemeinde gedachte {e:ihres langjährigen Pfarrers}."
    },
    {
     "t": "Zwei Gruppen",
     "icon": "layers",
     "p": "Gruppe 1: Subjekt + Genitiv. Gruppe 2: Subjekt + Akkusativ (eine Person) + Genitiv (eine Sache).",
     "ex": "Der Kapitän erbarmte sich {e:der Schiffbrüchigen}. · Man verdächtigt {a:den Kassierer} {e:der Unterschlagung}."
    },
    {
     "t": "Frage nach dem Genitiv",
     "icon": "circle-help",
     "p": "Das Objekt erfragst du mit wessen. Bei Sachen klingt die Frage im Alltag ungewohnt; im Text erkennst du den Genitiv an des, der, eines, einer.",
     "ex": "Wessen wird der Kassierer verdächtigt? – {e:Der Unterschlagung}."
    }
   ],
   "scene": {
    "kind": "books",
    "bubble": "Die Gemeinde gedachte *ihres Pfarrers*.",
    "label": "Ein Kasus für Texte",
    "alt": "Bücher und ein Text: Die Gemeinde gedachte ihres Pfarrers. Ein Kasus für Texte"
   }
  },
  {
   "type": "grid",
   "title": "Gruppe 1: Subjekt + Genitivobjekt",
   "head": [
    "Verb",
    "Beispiel",
    "Im Alltag eher"
   ],
   "rows": [
    [
     "sich annehmen",
     "Eine Lehrerin nahm sich {e:des neuen Schülers} an.",
     "sich kümmern um"
    ],
    [
     "sich bedienen",
     "Der Autor bedient sich {e:einer bildhaften Sprache}.",
     "benutzen, verwenden"
    ],
    [
     "bedürfen",
     "Der Antrag bedarf {e:einer Unterschrift}.",
     "brauchen, nötig haben"
    ],
    [
     "sich bemächtigen",
     "Die Putschisten bemächtigten sich {e:des Flughafens}.",
     "an sich reißen, gewaltsam übernehmen"
    ],
    [
     "sich enthalten",
     "Zwei Mitglieder enthielten sich {e:der Stimme}.",
     "nicht abstimmen, verzichten auf"
    ],
    [
     "sich erbarmen",
     "Ein Fischer erbarmte sich {e:des frierenden Hundes}.",
     "Mitleid haben mit, helfen"
    ],
    [
     "sich erfreuen",
     "Mein Onkel erfreut sich {e:bester Laune}.",
     "haben, sich freuen über / an"
    ],
    [
     "gedenken",
     "Wir gedenken {e:der Bergleute}, die verunglückt sind.",
     "denken an, erinnern an"
    ],
    [
     "sich rühmen",
     "Die Firma rühmt sich {e:ihrer schnellen Lieferung}.",
     "prahlen mit, stolz sein auf"
    ],
    [
     "sich schämen",
     "Sie schämte sich {e:ihrer Ungeduld}.",
     "sich schämen für / wegen"
    ]
   ],
   "foot": "Acht dieser Verben sind reflexiv; das Reflexivpronomen steht im Akkusativ (ich schäme mich, du erbarmst dich). Nur bedürfen und gedenken haben kein sich. Bei sich annehmen steht an als trennbarer Teil am Satzende.",
   "scene": {
    "kind": "valency",
    "bubble": "Eine Lehrerin nahm sich *des neuen Schülers* an.",
    "label": "Nominativ · Genitiv",
    "alt": "Verbdiagramm: Eine Lehrerin nahm sich des neuen Schülers an. Nominativ und Genitiv",
    "verb": "sich annehmen",
    "roles": [
     {
      "case": "N",
      "text": "eine Lehrerin"
     },
     {
      "case": "G",
      "text": "des neuen Schülers"
     }
    ]
   }
  },
  {
   "type": "merk",
   "text": "In Gruppe 1 sind Subjekt und Genitiv frei besetzbar: {n:Ein Gesetz} bedarf {e:der Zustimmung des Parlaments}. {n:Jedes Kind} bedarf {e:einer Bezugsperson}. Beide Stellen können also mit Menschen ebenso wie mit Dingen oder Abstrakta besetzt sein."
  },
  {
   "type": "grid",
   "title": "Gruppe 2: Subjekt + Akkusativ (Person) + Genitiv (Sache)",
   "head": [
    "Verb",
    "Beispiel",
    "Typische Genitivnomen"
   ],
   "rows": [
    [
     "anklagen",
     "Die Staatsanwaltschaft klagt {a:den Fahrer} {e:der fahrlässigen Tötung} an.",
     "des Betrugs, der Erpressung"
    ],
    [
     "beschuldigen",
     "Die Nachbarin beschuldigt {a:den Jungen} {e:der Sachbeschädigung}.",
     "des Diebstahls, der Lüge"
    ],
    [
     "bezichtigen",
     "Der Artikel bezichtigt {a:die Abgeordnete} {e:der Vetternwirtschaft}.",
     "der Lüge, des Verrats"
    ],
    [
     "entbinden",
     "Der Chef entband {a:die Praktikantin} {e:dieser Aufgabe}.",
     "eines Versprechens, der Pflicht"
    ],
    [
     "entheben",
     "Der Senat enthob {a:den Polizeipräsidenten} {e:seines Amtes}.",
     "seines Amtes, seines Postens"
    ],
    [
     "überführen",
     "Ein Fingerabdruck überführte {a:die Einbrecherin} {e:der Tat}.",
     "der Tat, des Verbrechens"
    ],
    [
     "verdächtigen",
     "Man verdächtigt {a:den Hausmeister} {e:der Brandstiftung}.",
     "der Spionage, des Diebstahls"
    ],
    [
     "berauben",
     "Der Sturm beraubte {a:das Dorf} {e:seiner Stromversorgung}.",
     "der Freiheit, der Hoffnung"
    ]
   ],
   "foot": "Diese Verben treten meist in festen Verbindungen mit wenigen typischen Nomen auf: Verbrechen und Vergehen (anklagen, beschuldigen, verdächtigen, überführen), Ämter und Pflichten (entheben, entbinden) oder ein Gut, das man verliert (berauben). Lerne sie deshalb gleich mit ihrem Nomen.",
   "scene": {
    "kind": "valency",
    "bubble": "Man verdächtigt *den Hausmeister der Brandstiftung*.",
    "label": "Akkusativ = Person · Genitiv = Sache",
    "alt": "Verbdiagramm: Man verdächtigt den Hausmeister der Brandstiftung. Akkusativ Person, Genitiv Sache",
    "verb": "verdächtigen",
    "roles": [
     {
      "case": "N",
      "text": "man"
     },
     {
      "case": "A",
      "text": "den Hausmeister"
     },
     {
      "case": "G",
      "text": "der Brandstiftung"
     }
    ]
   }
  },
  {
   "type": "note",
   "title": "Die Rollen stehen fest",
   "text": "In Gruppe 2 ist der Akkusativ immer die betroffene Person (oder Gruppe, Institution), der Genitiv immer die Sache: das Vergehen, das Amt, das verlorene Gut. Die Reihenfolge im Mittelfeld ist normalerweise Akkusativ vor Genitiv: Man beschuldigt {a:die Firma} {e:des Betrugs}."
  },
  {
   "type": "grid",
   "title": "Gruppe 2 im Passiv: Der Genitiv bleibt",
   "head": [
    "Aktiv",
    "Passiv (ohne handelnde Person)"
   ],
   "rows": [
    [
     "Die Polizei verdächtigt {a:den Kurier} {e:des Schmuggels}.",
     "{n:Der Kurier} wird {e:des Schmuggels} verdächtigt."
    ],
    [
     "Der Vorstand hat {a:die Direktorin} {e:ihres Postens} enthoben.",
     "{n:Die Direktorin} ist {e:ihres Postens} enthoben worden."
    ],
    [
     "Die Diktatur beraubte {a:die Bürger} {e:ihrer Rechte}.",
     "{n:Die Bürger} wurden {e:ihrer Rechte} beraubt."
    ]
   ],
   "foot": "Im Passiv wird der Akkusativ zum Subjekt im Nominativ. Der Genitiv kann nie Subjekt werden und behält seinen Kasus. Weil die handelnde Person oft unbekannt oder unwichtig ist, liest du diese Verben besonders häufig im Passiv: angeklagt, verdächtigt, überführt, enthoben.",
   "scene": {
    "kind": "passive",
    "bubble": "Der Kurier wird *des Schmuggels* verdächtigt.",
    "label": "Akkusativ → Nominativ · Genitiv bleibt",
    "alt": "Passiv: Der Kurier wird des Schmuggels verdächtigt. Akkusativ wird Nominativ, Genitiv bleibt"
   }
  },
  {
   "type": "cards",
   "title": "Auch Adjektive verbinden sich mit dem Genitiv",
   "items": [
    {
     "t": "sich einer Sache bewusst sein",
     "ex": "Sie ist sich {e:des Risikos} bewusst."
    },
    {
     "t": "sich einer Sache sicher / gewiss sein",
     "ex": "Der Trainer ist sich {e:seines Erfolgs} gewiss."
    },
    {
     "t": "einer Sache schuldig sein",
     "ex": "Das Gericht sprach ihn {e:des Betrugs} schuldig."
    },
    {
     "t": "einer Sache würdig sein",
     "ex": "Diese Leistung ist {e:eines Preises} würdig."
    },
    {
     "t": "einer Sache müde / überdrüssig sein",
     "ex": "Die Wähler sind {e:der leeren Versprechen} müde."
    },
    {
     "t": "einer Sache kundig / mächtig sein",
     "ex": "Er ist {e:der Landessprache} nicht mächtig."
    }
   ],
   "foot": "Das Adjektiv steht wie ein Verb am Ende, der Genitiv davor. Bei bewusst, sicher und gewiss steht oft zusätzlich ein Dativ-Reflexivpronomen: Ich bin {d:mir} {e:des Problems} bewusst."
  },
  {
   "type": "grid",
   "title": "Heute oft mit Präposition statt Genitiv",
   "head": [
    "Gehoben (Genitiv)",
    "Neutral oder umgangssprachlich"
   ],
   "rows": [
    [
     "Er schämt sich {e:seines Verhaltens}.",
     "Er schämt sich {e:für sein Verhalten}. / … {e:wegen seines Verhaltens}."
    ],
    [
     "Sie erfreut sich {e:ihres Gartens}.",
     "Sie freut sich {e:über ihren Garten} / {e:an ihrem Garten}."
    ],
    [
     "Wir gedenken {e:der Gründerin}.",
     "Wir denken {e:an die Gründerin}. / Wir erinnern {e:an die Gründerin}."
    ],
    [
     "Er rühmt sich {e:seiner Kontakte}.",
     "Er prahlt {e:mit seinen Kontakten}."
    ],
    [
     "Man nahm sich {e:der Flüchtlinge} an.",
     "Man kümmerte sich {e:um die Flüchtlinge}."
    ]
   ],
   "foot": "Bei sich schämen ist die Präposition für im heutigen Deutsch üblich und korrekt. Bei den Verben der Gruppe 2 gibt es meist keine Präpositionsvariante; dort wechselt man das Verb: jemandem etwas vorwerfen statt jemanden einer Sache beschuldigen."
  },
  {
   "type": "note",
   "title": "Genitivformen sicher bilden",
   "text": "Maskulin und neutral: des / eines / seines + Nomen auf -s oder -es (des Amtes, eines Kommentars). Schwache Maskulina enden auf -n oder -en (des Kollegen, des Diplomaten). Feminin und Plural: der / einer / ihrer, das Nomen bleibt ohne Endung (der Klärung, der Opfer). Adjektive nach Artikel enden auf -en (des alten Hauses); ohne Artikel übernimmt das Adjektiv die Endung -er (bester Gesundheit, frischer Luft)."
  }
 ],
 "examples": [
  "Der Stadtrat gedachte {e:der Opfer} des Hochwassers.",
  "Eine Tierärztin hat sich {e:der verletzten Möwe} angenommen.",
  "Die Bank verdächtigt {a:einen Angestellten} {e:des Datendiebstahls}.",
  "{n:Der Angestellte} wird {e:des Datendiebstahls} verdächtigt.",
  "Der Vorschlag bedarf {e:einer genauen Prüfung}.",
  "Sie ist sich {e:ihrer Verantwortung} bewusst.",
  "Er schämt sich für seine Unpünktlichkeit. (neutral)"
 ],
 "exercises": [
  {
   "id": "ga32-u1",
   "type": "type",
   "title": "Vom Genitivverb zur Alltagssprache",
   "instr": "Ersetze das Genitivverb durch das angegebene Verb. Behalte die Zeitform und den Satzanfang.",
   "source": {
    "chapter": 32,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Am Jahrestag gedachten die Schüler ihres verstorbenen Lehrers. → denken an",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Jahrestag dachten die Schüler an ihren verstorbenen Lehrer"
     ]
    },
    {
     "q": "Die Chirurgin bediente sich eines neuen Lasers. → benutzen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Chirurgin benutzte einen neuen Laser",
      "Die Chirurgin benützte einen neuen Laser"
     ]
    },
    {
     "q": "Junge Pflanzen bedürfen täglicher Pflege. → brauchen",
     "pre": "",
     "end": ".",
     "ok": [
      "Junge Pflanzen brauchen tägliche Pflege"
     ]
    },
    {
     "q": "Der Großvater erfreut sich seines neuen Gartens. → sich freuen über oder sich freuen an",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Großvater freut sich über seinen neuen Garten",
      "Der Großvater freut sich an seinem neuen Garten"
     ]
    },
    {
     "q": "Eine Nachbarin nahm sich der verletzten Katze an. → sich kümmern um",
     "pre": "",
     "end": ".",
     "ok": [
      "Eine Nachbarin kümmerte sich um die verletzte Katze"
     ]
    },
    {
     "q": "Die Schiedsrichterin wird der Parteilichkeit bezichtigt. → Man behauptet, dass … (parteiisch sein)",
     "pre": "Man behauptet, dass",
     "end": ".",
     "ok": [
      "die Schiedsrichterin parteiisch ist",
      "die Schiedsrichterin parteiisch sei"
     ]
    }
   ]
  },
  {
   "id": "ga32-u2",
   "type": "fill",
   "title": "Genitivverben in der passenden Form",
   "instr": "Ergänze das passende Verb aus dem Kasten in der richtigen Form. Schreib das Reflexivpronomen mit in die Lücke, wenn das Verb eins hat.",
   "bank": [
    "sich bemächtigen",
    "verdächtigen",
    "bedürfen",
    "berauben",
    "sich erbarmen",
    "entbinden",
    "beschuldigen",
    "sich rühmen"
   ],
   "source": {
    "chapter": 32,
    "exercise": "2"
   },
   "items": [
    "Kaum hatten die Rebellen versucht, sich des Radiosenders zu [[bemächtigen]], [[rühmte sich]] ihr Anführer schon des Sieges.",
    "Ohne Beweise sollte man niemanden des Einbruchs [[verdächtigen|beschuldigen]].",
    "Der alte Dachstuhl [[bedarf|bedurfte]] dringend einer Sanierung.",
    "Die Diebe haben den Rentner seiner gesamten Ersparnisse [[beraubt]].",
    "Ein Wanderer [[erbarmte sich]] des verirrten Lamms und trug es ins Tal.",
    "Wegen ihrer Krankheit wurde die Trainerin aller Verpflichtungen [[entbunden]].",
    "Der Konzern [[beschuldigte|beschuldigt|verdächtigte|verdächtigt]] das kleine Start-up der Industriespionage."
   ],
   "perGap": true
  },
  {
   "id": "ga32-u3a",
   "type": "type",
   "title": "Vorwürfe und Ämter: Sätze im Aktiv",
   "instr": "Bilde Sätze im Präsens. Die zuerst genannte Gruppe ist das Subjekt, die zweite das Akkusativobjekt. Achte auf Artikel und Endungen.",
   "source": {
    "chapter": 32,
    "exercise": "3a"
   },
   "items": [
    {
     "q": "der Steuerhinterziehung beschuldigen: die Finanzbehörde · der Gastwirt",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Finanzbehörde beschuldigt den Gastwirt der Steuerhinterziehung"
     ]
    },
    {
     "q": "der Untreue bezichtigen: der Aufsichtsrat · die Geschäftsführerin",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Aufsichtsrat bezichtigt die Geschäftsführerin der Untreue"
     ]
    },
    {
     "q": "seines Postens entheben: der Vorstand · der Abteilungsleiter",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Vorstand enthebt den Abteilungsleiter seines Postens"
     ]
    },
    {
     "q": "der Brandstiftung überführen: die Ermittlerin · der Hausmeister",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Ermittlerin überführt den Hausmeister der Brandstiftung"
     ]
    },
    {
     "q": "der Spionage verdächtigen: der Geheimdienst · der Diplomat",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Geheimdienst verdächtigt den Diplomaten der Spionage"
     ]
    },
    {
     "q": "der Körperverletzung anklagen: die Staatsanwältin · der Türsteher",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Staatsanwältin klagt den Türsteher der Körperverletzung an"
     ]
    },
    {
     "q": "seiner Verantwortung entbinden: die Klinikleitung · der Oberarzt",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Klinikleitung entbindet den Oberarzt seiner Verantwortung"
     ]
    },
    {
     "q": "ihrer Lebensgrundlage berauben: das Hochwasser · viele Bauern",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Hochwasser beraubt viele Bauern ihrer Lebensgrundlage"
     ]
    }
   ]
  },
  {
   "id": "ga32-u3b",
   "type": "type",
   "title": "Dieselben Vorwürfe im Passiv",
   "instr": "Setze die Sätze aus der vorigen Übung ins Passiv Präsens. Lass die handelnde Person weg und beginne mit der betroffenen Person.",
   "source": {
    "chapter": 32,
    "exercise": "3b"
   },
   "items": [
    {
     "q": "Die Finanzbehörde beschuldigt den Gastwirt der Steuerhinterziehung.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Gastwirt wird der Steuerhinterziehung beschuldigt"
     ]
    },
    {
     "q": "Der Aufsichtsrat bezichtigt die Geschäftsführerin der Untreue.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Geschäftsführerin wird der Untreue bezichtigt"
     ]
    },
    {
     "q": "Der Vorstand enthebt den Abteilungsleiter seines Postens.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Abteilungsleiter wird seines Postens enthoben"
     ]
    },
    {
     "q": "Die Ermittlerin überführt den Hausmeister der Brandstiftung.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Hausmeister wird der Brandstiftung überführt"
     ]
    },
    {
     "q": "Der Geheimdienst verdächtigt den Diplomaten der Spionage.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Diplomat wird der Spionage verdächtigt"
     ]
    },
    {
     "q": "Die Staatsanwältin klagt den Türsteher der Körperverletzung an.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Türsteher wird der Körperverletzung angeklagt"
     ]
    },
    {
     "q": "Die Klinikleitung entbindet den Oberarzt seiner Verantwortung.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Oberarzt wird seiner Verantwortung entbunden"
     ]
    },
    {
     "q": "Das Hochwasser beraubt viele Bauern ihrer Lebensgrundlage.",
     "pre": "",
     "end": ".",
     "ok": [
      "Viele Bauern werden ihrer Lebensgrundlage beraubt"
     ]
    }
   ]
  },
  {
   "id": "ga32-u4",
   "type": "fill",
   "title": "Das Theater am Markt: Artikel und Endungen",
   "instr": "Ergänze die fehlenden Buchstaben: die Endung des Artikels, des Adjektivs oder des Nomens. Wenn das Wort keine Endung braucht, schreib einen Strich (–).",
   "source": {
    "chapter": 32,
    "exercise": "4"
   },
   "items": [
    "D[[as]] Theater am Markt erfreut sich seit vielen Jahren ein[[es]] treu[[en]] Publikum[[s]].",
    "Zu Beginn der neuen Spielzeit gedachte d[[ie]] Intendantin d[[es]] verstorben[[en]] Bühnenbildner[[s]], der vierzig Jahre lang für das Haus gearbeitet hatte.",
    "Leider bedarf d[[as]] alt[[e]] Gebäude dringend ein[[er]] gründlich[[en]] Renovierung[[–|-|/]], und die Stadt hat sich d[[es]] Problem[[s]] bisher nicht angenommen.",
    "Deshalb nahm sich ein[[e]] Gruppe[[–|-|/]] jung[[er]] Schauspieler d[[er]] Sache[[–|-|/]] an und sammelte Spenden.",
    "Ein Unternehmer bediente sich d[[er]] Gelegenheit[[–|-|/]] und bot sein[[e]] Hilfe an.",
    "Doch bald bemächtigte er sich d[[er]] gesamt[[en]] Planung[[–|-|/]] und rühmte sich in der Zeitung sein[[er]] beispiellos[[en]] Großzügigkeit[[–|-|/]]; die Schauspieler enthielten sich zunächst jed[[es|en]] Kommentar[[s|es]], doch d[[er]] Unternehmer schämte sich nicht einmal sein[[es]] Verhalten[[s]].",
    "Am Ende erbarmte sich d[[er]] Stadtrat d[[es]] klein[[en]] Theater[[s]] und bewilligte d[[ie]] nötig[[en]] Mittel[[–|-|/]]."
   ],
   "perGap": true
  },
  {
   "id": "ga32-u5",
   "type": "type",
   "title": "Förmlich mit Genitivverb formulieren",
   "instr": "Ersetze das markierte Verb durch ein Genitivverb aus dem Kasten. Behalte die Zeitform und den Satzanfang: gedenken · sich bedienen · sich schämen · bezichtigen · sich erfreuen · entheben",
   "commas": true,
   "source": {
    "chapter": 32,
    "exercise": "5"
   },
   "items": [
    {
     "q": "Die Bergsteiger [erinnerten] mit einer Schweigeminute [an] ihren verunglückten Kameraden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Bergsteiger gedachten mit einer Schweigeminute ihres verunglückten Kameraden",
      "Die Bergsteiger gedachten ihres verunglückten Kameraden mit einer Schweigeminute"
     ]
    },
    {
     "q": "Für die Übersetzung [benutzte] der Student eine Software.",
     "pre": "",
     "end": ".",
     "ok": [
      "Für die Übersetzung bediente sich der Student einer Software"
     ]
    },
    {
     "q": "Nach dem Spiel [war] dem Stürmer seine grobe Geste [peinlich].",
     "pre": "",
     "end": ".",
     "ok": [
      "Nach dem Spiel schämte sich der Stürmer seiner groben Geste"
     ]
    },
    {
     "q": "Die Opposition [behauptete], der Minister sei korrupt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Opposition bezichtigte den Minister der Korruption"
     ]
    },
    {
     "q": "Die neue Bibliothek [hat] viele begeisterte Besucher.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die neue Bibliothek erfreut sich vieler begeisterter Besucher"
     ]
    },
    {
     "q": "Der Verband [nahm] der Trainerin nach dem Dopingskandal ihren Posten [weg].",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Verband enthob die Trainerin nach dem Dopingskandal ihres Postens",
      "Der Verband enthob die Trainerin ihres Postens nach dem Dopingskandal"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Sprich förmlich",
  "intro": "Lies die Situation und das Verb. Sag den Satz mit Genitivobjekt, dann vergleiche.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "flower",
      "Die Schule denkt an ihre Gründerin."
     ],
     [
      "e",
      "",
      "gedenken"
     ]
    ],
    "say": "Die Schule {v:gedenkt} {e:ihrer Gründerin}."
   },
   {
    "cue": [
     [
      "x",
      "cat",
      "Ein Junge kümmert sich um das ausgesetzte Kätzchen."
     ],
     [
      "e",
      "",
      "sich annehmen"
     ]
    ],
    "say": "Ein Junge {v:nimmt} sich {e:des ausgesetzten Kätzchens} {t:an}."
   },
   {
    "cue": [
     [
      "x",
      "vote",
      "Drei Abgeordnete stimmen nicht ab."
     ],
     [
      "e",
      "",
      "sich enthalten"
     ]
    ],
    "say": "Drei Abgeordnete {v:enthalten} sich {e:der Stimme}."
   },
   {
    "cue": [
     [
      "x",
      "search",
      "Die Polizei glaubt, dass der Fahrer geschmuggelt hat."
     ],
     [
      "e",
      "",
      "verdächtigen"
     ]
    ],
    "say": "Die Polizei {v:verdächtigt} {a:den Fahrer} {e:des Schmuggels}."
   },
   {
    "cue": [
     [
      "x",
      "gavel",
      "Die Richterin wird abgesetzt. (ihr Amt)"
     ],
     [
      "e",
      "",
      "entheben · Passiv"
     ]
    ],
    "say": "Die Richterin {v:wird} {e:ihres Amtes} {t:enthoben}."
   },
   {
    "cue": [
     [
      "x",
      "file-text",
      "Das Projekt braucht eine Genehmigung."
     ],
     [
      "e",
      "",
      "bedürfen"
     ]
    ],
    "say": "Das Projekt {v:bedarf} {e:einer Genehmigung}."
   },
   {
    "cue": [
     [
      "x",
      "trophy",
      "Der Bürgermeister prahlt mit seinem Wahlsieg."
     ],
     [
      "e",
      "",
      "sich rühmen"
     ]
    ],
    "say": "Der Bürgermeister {v:rühmt} sich {e:seines Wahlsieges}."
   },
   {
    "cue": [
     [
      "x",
      "frown",
      "Mir ist meine Unhöflichkeit peinlich."
     ],
     [
      "e",
      "",
      "sich schämen"
     ]
    ],
    "say": "Ich {v:schäme} mich {e:meiner Unhöflichkeit}."
   }
  ]
 },
 "source": {
  "chapter": 32,
  "partners": []
 },
 "exercisePaging": true
});
