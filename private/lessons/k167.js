/* Kapitel 78 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 167,
 "level": "B2",
 "group": "Wörter und Wortverbindungen",
 "title": "Funktionsverbgefüge: Bauform, Stellung, Verneinung",
 "kicker": "Der Stadtrat fasst einen Beschluss.",
 "intro": "In einem Funktionsverbgefüge trägt das Nomen die Bedeutung, das Verb liefert nur die grammatische Form. Du lernst die Bauformen, ihren Platz im Satz und wie man sie richtig verneint.",
 "hero": "Nach langer Diskussion hat das Team endlich eine Entscheidung getroffen.",
 "scene": {
  "kind": "token-path",
  "bubble": "Der Stadtrat *fasst* morgen einen *Beschluss*.",
  "label": "Das Nomen trägt die Bedeutung.",
  "alt": "Der Satz Der Stadtrat fasst morgen einen Beschluss: Die Bedeutung steckt im Nomen Beschluss, das Verb fasst ist fast leer.",
  "tokens": [
   "der Stadtrat",
   "fasst",
   "morgen",
   "einen Beschluss"
  ]
 },
 "understand": [
  {
   "type": "cards",
   "title": "Wer trägt die Bedeutung?",
   "scene": {
    "kind": "token-path",
    "bubble": "eine *Wahl* treffen = wählen",
    "label": "Nomen + schwaches Verb",
    "alt": "Die Verbindung eine Wahl treffen bedeutet dasselbe wie wählen: Die Bedeutung liegt im Nomen Wahl.",
    "tokens": [
     "eine",
     "Wahl",
     "treffen",
     "= wählen"
    ]
   },
   "items": [
    {
     "t": "Nomen",
     "k": "n",
     "icon": "box",
     "s": "trägt den Inhalt",
     "ex": "eine {e:Wahl}"
    },
    {
     "t": "Funktionsverb",
     "k": "d",
     "icon": "settings",
     "s": "fast ohne eigene Bedeutung",
     "ex": "{v:treffen}"
    },
    {
     "t": "Funktionsverbgefüge",
     "k": "ac",
     "icon": "link",
     "s": "zusammen eine feste Einheit",
     "ex": "eine Wahl {v:treffen} ≈ wählen"
    }
   ]
  },
  {
   "type": "grid",
   "title": "Der Platz im Satz",
   "head": [
    "Position 1",
    "Verb 1",
    "Mittelfeld",
    "Nomenteil direkt am Verb",
    "Verb 2"
   ],
   "rows": [
    [
     "Die Mieter",
     "wollen",
     "die höhere Miete nicht",
     "in Kauf",
     "nehmen."
    ],
    [
     "Die Firma",
     "hat",
     "den Fehler sofort",
     "zur Sprache",
     "gebracht."
    ],
    [
     "Wir",
     "müssen",
     "bis Freitag",
     "eine Entscheidung",
     "treffen."
    ]
   ],
   "foot": "Das Funktionsverb arbeitet nur für das Nomen. Der Nomenteil (oft mit Präposition) verhält sich wie eine feste Verbergänzung: Er steht ganz am Ende des Mittelfelds, direkt vor Verb 2 – wie die Ergänzungen im Kapitel zur Satzklammer. Zeitangaben, Adverbien und nicht stehen davor."
  },
  {
   "type": "note",
   "title": "Wo man Funktionsverbgefüge hört und liest",
   "text": "Sehr häufig sind sie in formellen Texten: in Nachrichten und Zeitungsartikeln, in der Wissenschaft und in Briefen von Behörden. Einige gehören aber auch zur Alltagssprache: Bescheid geben, Kritik üben, Abschied nehmen, eine Pause machen, Freundschaft schließen, einen Rat geben."
  },
  {
   "type": "grid",
   "title": "Bauformen",
   "head": [
    "Bauform",
    "Beispiele"
   ],
   "rows": [
    [
     "Präposition + Nomen + Verb (mit oder ohne Artikel)",
     "zur Kenntnis nehmen, in Gang kommen, in Kauf nehmen, zur Sprache bringen"
    ],
    [
     "Akkusativ + Verb (mit oder ohne Artikel, bestimmt oder unbestimmt)",
     "einen Antrag stellen, eine Entscheidung treffen, den Vorzug geben, Kritik üben"
    ],
    [
     "selten: Dativ + Verb",
     "sich einer Prüfung unterziehen"
    ],
    [
     "selten (C1): Genitiv + Verb",
     "der Klärung bedürfen, sich seiner Erfolge rühmen"
    ]
   ],
   "foot": "Der Artikel gehört fest zur Verbindung: Man sagt eine Entscheidung treffen, aber Kritik üben (ohne Artikel) und den Vorzug geben (mit bestimmtem Artikel)."
  },
  {
   "type": "note",
   "title": "C1-Ausblick: Genitiv",
   "text": "Ganz selten verlangt das Verb einen Genitiv. Solche Verbindungen klingen sehr gehoben: Der Vorfall {v:bedarf} noch {e:einer genauen Prüfung}. Der Sieger {v:rühmte} sich {e:seines Erfolgs}."
  },
  {
   "type": "grid",
   "title": "Verneinung: nicht oder kein?",
   "head": [
    "Fall",
    "positiv",
    "verneint"
   ],
   "rows": [
    [
     "mit Präposition → immer nicht",
     "etwas zur Sprache bringen",
     "etwas {e:nicht} zur Sprache bringen (falsch: zu keiner Sprache)"
    ],
    [
     "ohne Präposition, unbestimmter Artikel → kein",
     "einen Vorschlag machen",
     "{e:keinen} Vorschlag machen"
    ],
    [
     "ohne Präposition, bestimmter Artikel oder Possessivartikel → nicht",
     "die Verantwortung übernehmen, seinen Abschied nehmen",
     "{e:nicht} die Verantwortung übernehmen, {e:nicht} seinen Abschied nehmen"
    ],
    [
     "ohne Artikel, Singular → nicht oder kein",
     "Rücksicht nehmen",
     "{e:nicht} Rücksicht nehmen oder {e:keine} Rücksicht nehmen"
    ]
   ],
   "foot": "Bei Verbindungen ohne Präposition gelten die normalen Regeln der Verneinung. Steht kein Artikel, schwankt der Gebrauch; empfohlen wird nicht. Im Hauptsatz kann nicht bei bestimmtem Artikel auch hinter dem Nomen stehen: Sie übernimmt die Verantwortung {e:nicht}."
  },
  {
   "type": "merk",
   "text": "Erst das Nomen suchen, dann das passende Verb: Man {v:trifft} eine Entscheidung, {v:stellt} einen Antrag, {v:übt} Kritik, {v:nimmt} Rücksicht. Das Nomen steht am Ende des Mittelfelds, direkt vor dem zweiten Verbteil."
  }
 ],
 "examples": [
  "Der Arzt hat mir den Rat {t:gegeben}, mehr zu schlafen.",
  "Die neue Hausordnung {v:tritt} im März {e:in Kraft}.",
  "Wir haben das Problem in der Sitzung {e:nicht} {e:zur Sprache} {t:gebracht}.",
  "Auf dem Campingplatz {v:nehmen} alle Rücksicht auf die Nachtruhe.",
  "Die Opposition {v:übt} scharfe Kritik an dem Plan.",
  "Kannst du mir {e:Bescheid} {t:geben}, wenn du ankommst?"
 ],
 "exercises": [
  {
   "id": "ga78-u1",
   "type": "type",
   "title": "Im Alltag",
   "commas": true,
   "instr": "Formuliere die Sätze mit dem Funktionsverbgefüge in Klammern um. Behalte den Satzanfang bei und achte auf die Wortstellung.",
   "source": {
    "chapter": 78,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Kannst du mich anrufen, wenn das Paket da ist? (Bescheid geben)",
     "pre": "",
     "end": "?",
     "ok": [
      "Kannst du mir Bescheid geben, wenn das Paket da ist"
     ]
    },
    {
     "q": "Jonas und Kato haben sich im Fußballverein angefreundet. (Freundschaft schließen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Jonas und Kato haben im Fußballverein Freundschaft geschlossen"
     ]
    },
    {
     "q": "Ich rate dir, früher loszufahren. (den Rat geben)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich gebe dir den Rat, früher loszufahren"
     ]
    },
    {
     "q": "Morgen müssen wir uns von unserer Gastfamilie verabschieden. (Abschied nehmen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Morgen müssen wir von unserer Gastfamilie Abschied nehmen",
      "Morgen müssen wir Abschied von unserer Gastfamilie nehmen"
     ]
    },
    {
     "q": "Die Lehrerin hat uns vorgeschlagen, ins Museum zu gehen. (einen Vorschlag machen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Lehrerin hat uns den Vorschlag gemacht, ins Museum zu gehen",
      "Die Lehrerin hat uns einen Vorschlag gemacht, ins Museum zu gehen"
     ]
    },
    {
     "q": "Das Alter ist bei der Bewerbung nicht wichtig. (keine Rolle spielen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Alter spielt bei der Bewerbung keine Rolle"
     ]
    },
    {
     "q": "Darf ich Sie etwas fragen? (eine Frage stellen)",
     "pre": "",
     "end": "?",
     "ok": [
      "Darf ich Ihnen eine Frage stellen"
     ]
    },
    {
     "q": "Lass uns kurz pausieren. (eine Pause machen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Lass uns kurz eine Pause machen",
      "Lass uns eine kurze Pause machen"
     ]
    }
   ]
  },
  {
   "id": "ga78-u2",
   "type": "type",
   "title": "Im Stadtrat",
   "commas": true,
   "instr": "Formuliere die Sätze mit dem Funktionsverbgefüge in Klammern um. Behalte den Satzanfang bei.",
   "source": {
    "chapter": 78,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Der Stadtrat muss bald über den neuen Radweg beschließen. (einen Beschluss fassen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Stadtrat muss bald einen Beschluss über den neuen Radweg fassen",
      "Der Stadtrat muss bald über den neuen Radweg einen Beschluss fassen"
     ]
    },
    {
     "q": "Die Anwohner wollen in der Sitzung auch den Lärm ansprechen. (zur Sprache bringen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Anwohner wollen in der Sitzung auch den Lärm zur Sprache bringen"
     ]
    },
    {
     "q": "Das neue Parkverbot soll im Juli gelten. (in Kraft treten)",
     "pre": "",
     "end": ".",
     "ok": [
      "Das neue Parkverbot soll im Juli in Kraft treten"
     ]
    },
    {
     "q": "Stadt und Verkehrsbetriebe wollen im Herbst weiter über die Preise verhandeln. (weitere Verhandlungen führen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Stadt und Verkehrsbetriebe wollen im Herbst weitere Verhandlungen über die Preise führen",
      "Stadt und Verkehrsbetriebe wollen im Herbst über die Preise weitere Verhandlungen führen"
     ]
    },
    {
     "q": "Der Bürgermeister soll sich zu den Vorwürfen äußern. (Stellung nehmen)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Bürgermeister soll zu den Vorwürfen Stellung nehmen"
     ]
    },
    {
     "q": "Alle Vereine sollen zum Gelingen des Stadtfests beitragen. (einen Beitrag leisten)",
     "pre": "",
     "end": ".",
     "ok": [
      "Alle Vereine sollen einen Beitrag zum Gelingen des Stadtfests leisten",
      "Alle Vereine sollen zum Gelingen des Stadtfests einen Beitrag leisten"
     ]
    },
    {
     "q": "Die Opposition kritisiert den Haushaltsplan scharf. (Kritik üben an)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Opposition übt scharfe Kritik am Haushaltsplan",
      "Die Opposition übt scharfe Kritik an dem Haushaltsplan",
      "Die Opposition übt am Haushaltsplan scharfe Kritik",
      "Die Opposition übt an dem Haushaltsplan scharfe Kritik"
     ]
    }
   ]
  },
  {
   "id": "ga78-u3",
   "type": "type",
   "title": "Die Wortstellung korrigieren",
   "commas": true,
   "instr": "Umbau im Krankenhaus. In jedem Satz steht ein Teil an der falschen Stelle. Schreib den Satz richtig.",
   "source": {
    "chapter": 78,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Die Klinikleitung hat die Pläne zur Diskussion endlich gestellt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Klinikleitung hat die Pläne endlich zur Diskussion gestellt",
      "Die Klinikleitung hat endlich die Pläne zur Diskussion gestellt"
     ]
    },
    {
     "q": "Wegen der Bauarbeiten gerieten in Zeitnot die Ärzte.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wegen der Bauarbeiten gerieten die Ärzte in Zeitnot"
     ]
    },
    {
     "q": "Die Pflegekräfte wollten Kontakt sofort mit der Leitung aufnehmen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Pflegekräfte wollten sofort Kontakt mit der Leitung aufnehmen",
      "Die Pflegekräfte wollten sofort mit der Leitung Kontakt aufnehmen"
     ]
    },
    {
     "q": "Durch die Umzüge standen die Stationen eine Lösung zu finden unter Zeitdruck.",
     "pre": "",
     "end": ".",
     "ok": [
      "Durch die Umzüge standen die Stationen unter Zeitdruck, eine Lösung zu finden"
     ]
    },
    {
     "q": "Jede Abteilung muss die Verantwortung selbst für ihre Planung übernehmen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Jede Abteilung muss selbst die Verantwortung für ihre Planung übernehmen",
      "Jede Abteilung muss die Verantwortung für ihre Planung selbst übernehmen"
     ]
    },
    {
     "q": "Der neue Dienstplan wird in Kraft schon am Montag treten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der neue Dienstplan wird schon am Montag in Kraft treten"
     ]
    },
    {
     "q": "Die Leitung hat die Sorgen der Mitarbeiter zur Kenntnis nicht genommen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Leitung hat die Sorgen der Mitarbeiter nicht zur Kenntnis genommen"
     ]
    }
   ]
  },
  {
   "id": "ga78-u4",
   "type": "type",
   "title": "Verneinen: nicht oder kein?",
   "instr": "Verneine die Sätze. Ändere sonst nichts – auch den Artikel nicht. Wenn nicht und kein beide möglich sind, wird beides akzeptiert.",
   "source": {
    "chapter": 78,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Er nimmt sich vor dem Hund in Acht.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er nimmt sich vor dem Hund nicht in Acht"
     ]
    },
    {
     "q": "Die Staatsanwältin erhebt Anklage.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Staatsanwältin erhebt keine Anklage",
      "Die Staatsanwältin erhebt nicht Anklage"
     ]
    },
    {
     "q": "Das Projekt kommt in Gang.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Projekt kommt nicht in Gang"
     ]
    },
    {
     "q": "Die Reform tritt in Kraft.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Reform tritt nicht in Kraft"
     ]
    },
    {
     "q": "Meine Schwester geht ein Risiko ein.",
     "pre": "",
     "end": ".",
     "ok": [
      "Meine Schwester geht kein Risiko ein"
     ]
    },
    {
     "q": "Der Trainer zieht die Konsequenzen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Trainer zieht nicht die Konsequenzen",
      "Der Trainer zieht die Konsequenzen nicht"
     ]
    },
    {
     "q": "Die Schülerin ergreift die Initiative.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Schülerin ergreift nicht die Initiative",
      "Die Schülerin ergreift die Initiative nicht"
     ]
    },
    {
     "q": "Die Presse übt Kritik.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Presse übt keine Kritik",
      "Die Presse übt nicht Kritik"
     ]
    },
    {
     "q": "Die Autofahrer nehmen Rücksicht auf Radfahrer.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Autofahrer nehmen keine Rücksicht auf Radfahrer",
      "Die Autofahrer nehmen nicht Rücksicht auf Radfahrer"
     ]
    },
    {
     "q": "Der Bewerber macht einen guten Eindruck.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Bewerber macht keinen guten Eindruck"
     ]
    },
    {
     "q": "Die Ministerin nimmt ihren Abschied.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Ministerin nimmt nicht ihren Abschied",
      "Die Ministerin nimmt ihren Abschied nicht"
     ]
    },
    {
     "q": "Die Mieter schließen einen neuen Vertrag.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Mieter schließen keinen neuen Vertrag"
     ]
    },
    {
     "q": "Der Streit geht zu Ende.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Streit geht nicht zu Ende"
     ]
    },
    {
     "q": "Die Party kommt in Schwung.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Party kommt nicht in Schwung"
     ]
    },
    {
     "q": "Die Eltern nehmen Einfluss auf die Berufswahl.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Eltern nehmen keinen Einfluss auf die Berufswahl",
      "Die Eltern nehmen nicht Einfluss auf die Berufswahl"
     ]
    },
    {
     "q": "Die Firma leistet einen Beitrag zum Umweltschutz.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Firma leistet keinen Beitrag zum Umweltschutz"
     ]
    },
    {
     "q": "Wir geben das Gutachten in Auftrag.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir geben das Gutachten nicht in Auftrag"
     ]
    }
   ]
  },
  {
   "id": "ga78-u5a",
   "type": "fill",
   "title": "Welches Verb gehört zum Nomen?",
   "instr": "Ergänze das passende Funktionsverb im Infinitiv.",
   "source": {
    "chapter": 78,
    "exercise": "5a"
   },
   "items": [
    "Großeltern sollten auf die Erziehung nicht zu viel Einfluss [[nehmen]].",
    "Kannst du mir bei der Wohnungssuche einen Rat [[geben]]?",
    "Der Verein will mit dem neuen Sponsor einen Vertrag [[schließen|abschließen]].",
    "Beim Klettern sollte man kein unnötiges Risiko [[eingehen]].",
    "Darf ich Ihnen noch eine Frage [[stellen]]?",
    "Leider muss jeder Urlaub einmal zu Ende [[gehen]].",
    "Für das Stipendium musst du bis Mai einen Antrag [[stellen]].",
    "Bis Freitag muss das Team eine Entscheidung [[treffen|fällen]].",
    "In einer Demokratie darf man offen Kritik an der Regierung [[üben]].",
    "Die Lehrerin möchte mit Mehdis Eltern ein Gespräch [[führen]].",
    "Im Zug sollte man auf andere Fahrgäste Rücksicht [[nehmen]].",
    "Beim ersten Treffen will jeder einen guten Eindruck [[machen|hinterlassen]].",
    "Am Bahnsteig mussten wir von Tomasz Abschied [[nehmen]].",
    "Die Firma will morgen zu dem Unfall Stellung [[nehmen]]."
   ],
   "perGap": true
  },
  {
   "id": "ga78-u5b",
   "type": "type",
   "title": "Ärger in der Restaurantküche",
   "commas": true,
   "instr": "Selin arbeitet als Köchin. Forme die Sätze mit einem Funktionsverbgefüge aus der Übung davor um (Hinweis in Klammern). Behalte die Zeitform bei. Aus einem Adverb wird ein passendes Adjektiv vor dem Nomen.",
   "source": {
    "chapter": 78,
    "exercise": "5b"
   },
   "items": [
    {
     "q": "Ihr Bruder hatte Selin geraten, im Hotel zu bleiben. (Rat)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ihr Bruder hatte Selin den Rat gegeben, im Hotel zu bleiben"
     ]
    },
    {
     "q": "Trotzdem hat sie sich bei einem kleinen Restaurant vertraglich gebunden. (Vertrag)",
     "pre": "",
     "end": ".",
     "ok": [
      "Trotzdem hat sie mit einem kleinen Restaurant einen Vertrag geschlossen",
      "Trotzdem hat sie einen Vertrag mit einem kleinen Restaurant geschlossen",
      "Trotzdem hat sie mit einem kleinen Restaurant einen Vertrag abgeschlossen",
      "Trotzdem hat sie einen Vertrag mit einem kleinen Restaurant abgeschlossen"
     ]
    },
    {
     "q": "Am ersten Tag fragte sie den Chef nach den Arbeitszeiten. (Frage)",
     "pre": "",
     "end": ".",
     "ok": [
      "Am ersten Tag stellte sie dem Chef eine Frage zu den Arbeitszeiten",
      "Am ersten Tag stellte sie dem Chef eine Frage nach den Arbeitszeiten"
     ]
    },
    {
     "q": "Sie riskierte viel, als sie die Speisekarte änderte. (Risiko)",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie ging ein großes Risiko ein, als sie die Speisekarte änderte",
      "Sie ging ein hohes Risiko ein, als sie die Speisekarte änderte"
     ]
    },
    {
     "q": "Danach sprach sie lange mit dem Chef. (Gespräch)",
     "pre": "",
     "end": ".",
     "ok": [
      "Danach führte sie ein langes Gespräch mit dem Chef",
      "Danach führte sie mit dem Chef ein langes Gespräch"
     ]
    },
    {
     "q": "Der Chef kritisierte ihre neuen Gerichte. (Kritik)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Chef übte Kritik an ihren neuen Gerichten"
     ]
    },
    {
     "q": "Sie beantragte eine Woche Urlaub. (Antrag)",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie stellte einen Antrag auf eine Woche Urlaub"
     ]
    },
    {
     "q": "Im Urlaub entschied sie sich endgültig. (Entscheidung)",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Urlaub traf sie eine endgültige Entscheidung",
      "Im Urlaub fällte sie eine endgültige Entscheidung"
     ]
    },
    {
     "q": "Ende Juni endete ihr Vertrag. (zu Ende)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ende Juni ging ihr Vertrag zu Ende"
     ]
    }
   ]
  },
  {
   "id": "ga78-utraining36",
   "type": "type",
   "title": "Verneint antworten",
   "instr": "Antworte mit Nein und einem Pronomen. Verneine das Funktionsverbgefüge richtig.",
   "source": {
    "chapter": 78,
    "training": 35
   },
   "items": [
    {
     "q": "Hast du ihr einen Vorschlag gemacht?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, ich habe ihr keinen Vorschlag gemacht"
     ]
    },
    {
     "q": "Hat der Hausmeister Bescheid gegeben?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, er hat nicht Bescheid gegeben",
      "Nein, er hat keinen Bescheid gegeben"
     ]
    },
    {
     "q": "Haben Sie Anzeige erstattet?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, ich habe keine Anzeige erstattet",
      "Nein, ich habe nicht Anzeige erstattet",
      "Nein, wir haben keine Anzeige erstattet",
      "Nein, wir haben nicht Anzeige erstattet"
     ]
    },
    {
     "q": "Ist der Motor in Gang gekommen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, er ist nicht in Gang gekommen"
     ]
    },
    {
     "q": "Hat das Thema zur Debatte gestanden?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, es hat nicht zur Debatte gestanden",
      "Nein, es ist nicht zur Debatte gestanden"
     ]
    },
    {
     "q": "Habt ihr Rücksicht auf die Nachbarn genommen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, wir haben keine Rücksicht auf die Nachbarn genommen",
      "Nein, wir haben nicht Rücksicht auf die Nachbarn genommen",
      "Nein, wir haben keine Rücksicht auf sie genommen",
      "Nein, wir haben nicht Rücksicht auf sie genommen"
     ]
    },
    {
     "q": "Hat die Trainerin die Verantwortung übernommen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, sie hat nicht die Verantwortung übernommen",
      "Nein, sie hat die Verantwortung nicht übernommen"
     ]
    },
    {
     "q": "Ist der neue Plan zur Anwendung gekommen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Nein, er ist nicht zur Anwendung gekommen"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Sprechen: Funktionsverbgefüge verneinen",
  "intro": "Lies die Frage, antworte laut mit Nein und deck dann die Lösung auf.",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hast du ihm einen Tipp gegeben?"
     ]
    ],
    "say": "Nein, ich {v:habe} ihm {e:keinen} Tipp {t:gegeben}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Habt ihr schon eine Entscheidung getroffen?"
     ]
    ],
    "say": "Nein, wir {v:haben} noch {e:keine} Entscheidung {t:getroffen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ist das Gesetz schon in Kraft getreten?"
     ]
    ],
    "say": "Nein, es {v:ist} noch {e:nicht} in Kraft {t:getreten}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Habt ihr Kritik geübt?"
     ]
    ],
    "say": "Nein, wir {v:haben} {e:nicht} Kritik {t:geübt}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hat er den Antrag gestellt?"
     ]
    ],
    "say": "Nein, er {v:hat} den Antrag {e:nicht} {t:gestellt}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Kommt die Diskussion in Schwung?"
     ]
    ],
    "say": "Nein, sie {v:kommt} {e:nicht} in Schwung."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Haben Sie einen Vertrag unterschrieben?"
     ]
    ],
    "say": "Nein, ich {v:habe} {e:keinen} Vertrag {t:unterschrieben}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hat Amara das Problem zur Sprache gebracht?"
     ]
    ],
    "say": "Nein, sie {v:hat} es {e:nicht} zur Sprache {t:gebracht}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Nimmst du Rücksicht auf deinen Bruder?"
     ]
    ],
    "say": "Nein, ich {v:nehme} {e:nicht} Rücksicht auf ihn."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hat das Team die Initiative ergriffen?"
     ]
    ],
    "say": "Nein, es {v:hat} {e:nicht} die Initiative {t:ergriffen}."
   }
  ]
 },
 "source": {
  "chapter": 78,
  "partners": []
 },
 "exercisePaging": true
});
