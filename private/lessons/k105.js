/* Kapitel 16 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 105,
 "level": "B2",
 "group": "Passiv",
 "title": "Passiv ohne werden: sich lassen, sein + zu, -bar",
 "kicker": "Der Koffer lässt sich schließen.",
 "intro": "Nicht jedes Passiv braucht *werden*. Mit *sich lassen*, *sein + zu* oder Adjektiven auf -bar, -lich und -abel sagst du, was möglich, nötig oder verboten ist – oft kürzer und eleganter.",
 "hero": "Der alte Koffer lässt sich zum Glück noch schließen.",
 "scene": {
  "kind": "puzzle",
  "bubble": "Der Koffer *lässt sich* noch *schließen*.",
  "label": "Möglichkeit ohne werden",
  "alt": "Der Koffer lässt sich noch schließen. Möglichkeit ohne werden"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Statt werden: vier andere Möglichkeiten",
   "head": [
    "Alternative",
    "Beispiel",
    "Bedeutung als Passiv",
    "Hinweis"
   ],
   "rows": [
    [
     "sich lassen + Infinitiv",
     "Der Koffer {v:lässt} sich nicht {t:schließen}.",
     "Der Koffer kann nicht geschlossen werden.",
     "immer: Möglichkeit"
    ],
    [
     "sein + zu + Infinitiv",
     "Der Koffer {v:ist} leicht {t:zu schließen}.",
     "… kann leicht geschlossen werden.",
     "Bedeutung hängt vom Kontext ab (siehe unten)"
    ],
    [
     "sein + Adjektiv auf -bar",
     "Der Koffer {v:ist} {e:verschließbar}.",
     "… kann verschlossen werden.",
     "häufigstes Suffix; mit un-: kann nicht"
    ],
    [
     "sein + Adjektiv auf -abel",
     "Der Preis {v:ist} {e:akzeptabel}.",
     "… kann akzeptiert werden.",
     "nur bei Verben auf -ieren"
    ],
    [
     "sein + Adjektiv auf -lich",
     "Die Erklärung {v:ist} {e:verständlich}.",
     "… kann verstanden werden.",
     "oft eine andere Verbform, fast immer mit Umlaut"
    ]
   ],
   "foot": "Alle vier Formen kommen ohne *werden* aus und nennen keinen Handelnden. Sie klingen oft kürzer und eleganter als das Passiv mit *können*.",
   "scene": {
    "kind": "puzzle",
    "bubble": "Der Koffer *lässt sich* nicht *schließen*.",
    "label": "Möglichkeit ohne werden",
    "alt": "Der Koffer lässt sich nicht schließen. Möglichkeit ohne werden"
   }
  },
  {
   "type": "grid",
   "title": "sein + zu + Infinitiv: Was ist gemeint?",
   "head": [
    "Satz",
    "entspricht",
    "Bedeutung"
   ],
   "rows": [
    [
     "Der Text {v:ist} leicht {t:zu übersetzen}.",
     "kann … übersetzt werden",
     "Möglichkeit"
    ],
    [
     "Der Antrag {v:ist} bis Montag {t:einzureichen}.",
     "muss / soll … eingereicht werden",
     "Pflicht, Anweisung"
    ],
    [
     "Das Ladekabel {v:ist} nicht im Regen {t:zu benutzen}.",
     "darf nicht … benutzt werden",
     "Verbot"
    ]
   ],
   "foot": "Die Form ist immer gleich – nur der Zusammenhang zeigt, ob es um Möglichkeit, Pflicht oder Verbot geht. Hausordnungen und Anleitungen meinen meist eine Pflicht. Bei trennbaren Verben steht *zu* zwischen Präfix und Verb: einzureichen, aufzuschließen.",
   "scene": {
    "kind": "obligation",
    "bubble": "Der Antrag *ist* bis Montag *einzureichen*.",
    "label": "Pflicht oder Möglichkeit?",
    "alt": "Der Antrag ist bis Montag einzureichen. Pflicht oder Möglichkeit?"
   }
  },
  {
   "type": "cards",
   "title": "Adjektive mit passiver Bedeutung bilden",
   "items": [
    {
     "t": "-bar",
     "p": "Infinitiv ohne *-en* + *bar*. Verben auf *-igen* verlieren *-igen*.",
     "ex": "lesen → {e:lesbar}, trinken → {e:trinkbar}, entschuldigen → {e:entschuldbar}"
    },
    {
     "t": "-bar aus anderer Form",
     "p": "Manchmal steckt eine andere Form des Verbs darin.",
     "ex": "sehen → {e:sichtbar}, gehen → {e:gangbar}"
    },
    {
     "t": "un- + -bar",
     "p": "*un-* verneint: kann nicht … werden.",
     "ex": "Der Schaden ist {e:unübersehbar}."
    },
    {
     "t": "-abel",
     "p": "Nur bei Verben auf *-ieren* – aber nicht bei allen!",
     "ex": "akzeptieren → {e:akzeptabel}, aber: kontrollieren → {e:kontrollierbar}"
    },
    {
     "t": "-lich",
     "p": "Andere Verbformen, fast immer mit Umlaut.",
     "ex": "verstehen → {e:verständlich}, verkaufen → {e:verkäuflich}, zerbrechen → {e:zerbrechlich}"
    },
    {
     "t": "Achtung",
     "p": "*-bar* bedeutet nicht immer „kann … werden“.",
     "ex": "{e:dankbar} = voller Dank, {e:fruchtbar} = bringt viel Ertrag"
    }
   ],
   "scene": {
    "kind": "forms",
    "bubble": "Die Schrift ist kaum *lesbar*.",
    "label": "Verb → Adjektiv",
    "alt": "Die Schrift ist kaum lesbar. Verb → Adjektiv"
   }
  },
  {
   "type": "note",
   "title": "Zwei Suffixe – zwei Bedeutungen",
   "text": "Manche Verben bilden zwei Adjektive, und die bedeuten nicht immer dasselbe: Zucker ist in Tee {e:löslich} (er löst sich auf). Die Rechenaufgabe ist {e:lösbar} (man kann sie lösen). Bei anderen Paaren ist die Bedeutung gleich: {e:erklärbar} = {e:erklärlich}, {e:reparabel} = {e:reparierbar}.",
   "scene": {
    "kind": "dissolve",
    "bubble": "Zucker ist in Tee *löslich*.",
    "label": "löslich ≠ lösbar",
    "alt": "Zucker ist in Tee löslich. löslich ≠ lösbar"
   }
  },
  {
   "type": "grid",
   "title": "Zeitformen und Konjunktive der Alternativen",
   "head": [
    "Form",
    "sich lassen",
    "sein + zu"
   ],
   "rows": [
    [
     "Präteritum",
     "Der Koffer {v:ließ} sich {t:schließen}.",
     "Der Koffer {v:war} {t:zu schließen}."
    ],
    [
     "Perfekt",
     "Der Koffer {v:hat} sich {t:schließen lassen}.",
     "Der Koffer {v:ist} {t:zu schließen gewesen}."
    ],
    [
     "Plusquamperfekt",
     "Der Koffer {v:hatte} sich {t:schließen lassen}.",
     "Der Koffer {v:war} {t:zu schließen gewesen}."
    ],
    [
     "Futur",
     "Der Koffer {v:wird} sich {t:schließen lassen}.",
     "Der Koffer {v:wird} {t:zu schließen sein}."
    ],
    [
     "Konjunktiv II Gegenwart",
     "Der Koffer {v:ließe} sich {t:schließen}. / {v:würde} sich {t:schließen lassen}.",
     "Der Koffer {v:wäre} {t:zu schließen}."
    ],
    [
     "Konjunktiv II Vergangenheit",
     "Der Koffer {v:hätte} sich {t:schließen lassen}.",
     "Der Koffer {v:wäre} {t:zu schließen gewesen}."
    ],
    [
     "Konjunktiv I Gegenwart",
     "…, der Koffer {v:lasse} sich {t:schließen}.",
     "…, der Koffer {v:sei} {t:zu schließen}."
    ],
    [
     "Konjunktiv I Vergangenheit",
     "…, der Koffer {v:habe} sich {t:schließen lassen}.",
     "…, der Koffer {v:sei} {t:zu schließen gewesen}."
    ]
   ],
   "foot": "*sich lassen* bildet das Perfekt mit *haben* und dem Infinitiv *lassen* (nicht *gelassen*). *sein + zu* bildet das Perfekt mit *sein … gewesen*. Bei den Adjektiven ändert sich nur *sein*: Der Koffer war / ist … gewesen / wäre verschließbar.",
   "scene": {
    "kind": "timeline",
    "bubble": "Der Koffer *hat sich* nicht *schließen lassen*.",
    "label": "Perfekt: haben + Infinitiv + lassen",
    "alt": "Der Koffer hat sich nicht schließen lassen. Perfekt: haben + Infinitiv + lassen"
   }
  },
  {
   "type": "merk",
   "text": "{v:sich lassen} = kann … werden. {v:sein + zu} = kann, muss oder darf nicht … werden (Kontext!). {e:-bar}, {e:-abel}, {e:-lich} machen aus einem Verb ein Adjektiv mit passiver Bedeutung."
  }
 ],
 "examples": [
  "Die Tür {v:lässt} sich nur von innen {t:öffnen}.",
  "Die Rechnung {v:ist} innerhalb von 14 Tagen {t:zu bezahlen}.",
  "Das Wasser aus dieser Quelle ist {e:trinkbar}.",
  "Ihre Wut ist gut {e:verständlich}.",
  "Der Fehler {v:hätte} sich leicht {t:vermeiden lassen}."
 ],
 "exercises": [
  {
   "id": "ga16-u1",
   "type": "type",
   "title": "Kochen lernen: mit sich lassen",
   "instr": "Formuliere jeden Satz mit *sich lassen* + Infinitiv. Behalte die Reihenfolge der Satzglieder bei; ein Akkusativobjekt wird zum Subjekt (Nominativ).",
   "commas": true,
   "source": {
    "chapter": 16,
    "exercise": 1
   },
   "items": [
    {
     "q": "Kann man Kochen wirklich lernen?",
     "pre": "",
     "end": "?",
     "ok": [
      "Lässt sich Kochen wirklich lernen"
     ]
    },
    {
     "q": "Viele Grundtechniken kann man in wenigen Wochen üben.",
     "pre": "",
     "end": ".",
     "ok": [
      "Viele Grundtechniken lassen sich in wenigen Wochen üben"
     ]
    },
    {
     "q": "Mit etwas Geduld kann man auch schwierige Gerichte zubereiten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Mit etwas Geduld lassen sich auch schwierige Gerichte zubereiten"
     ]
    },
    {
     "q": "Kleine Fehler können meistens korrigiert werden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Kleine Fehler lassen sich meistens korrigieren"
     ]
    },
    {
     "q": "Ein verbrannter Kuchen kann allerdings nicht mehr gerettet werden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ein verbrannter Kuchen lässt sich allerdings nicht mehr retten"
     ]
    },
    {
     "q": "Auch Talent kann man nicht kaufen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Auch Talent lässt sich nicht kaufen"
     ]
    },
    {
     "q": "Wenn man frische Zutaten verwenden kann, schmeckt das Essen besser.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn sich frische Zutaten verwenden lassen, schmeckt das Essen besser",
      "Wenn frische Zutaten sich verwenden lassen, schmeckt das Essen besser"
     ]
    },
    {
     "q": "Den Erfolg eines Abends kann man aber nie ganz planen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Erfolg eines Abends lässt sich aber nie ganz planen"
     ]
    }
   ]
  },
  {
   "id": "ga16-u2",
   "type": "fill",
   "title": "Was ist (nicht) möglich? sein + zu",
   "instr": "Ergänze *sein* + *zu* + Infinitiv. Verwende jedes Verb aus dem Kasten einmal.",
   "bank": [
    "schlichten",
    "austauschen",
    "finden",
    "verstehen",
    "beheben",
    "aufschließen",
    "beantworten",
    "vergleichen",
    "erreichen",
    "vermeiden"
   ],
   "source": {
    "chapter": 16,
    "exercise": 2
   },
   "items": [
    "[[Ist]] der Streit zwischen den Nachbarn noch [[zu schlichten]]?",
    "Der Akku dieses Handys [[ist]] leider nicht [[auszutauschen]].",
    "Meine Brille [[ist]] heute einfach nicht [[zu finden]].",
    "Der Dialekt meiner Großmutter [[ist]] für Fremde schwer [[zu verstehen]].",
    "Der Wasserschaden [[ist|war]] zum Glück schnell [[zu beheben]].",
    "Das Gartentor [[ist]] nur mit dem großen Schlüssel [[aufzuschließen]].",
    "Wie [[ist]] diese Frage eigentlich [[zu beantworten]]?",
    "Die beiden Handytarife [[sind]] kaum [[zu vergleichen]].",
    "Die Bestzeit [[ist]] nur mit hartem Training [[zu erreichen]].",
    "Kleine Pannen [[sind]] bei einer Premiere nie ganz [[zu vermeiden]]."
   ],
   "perGap": true
  },
  {
   "id": "ga16-u3",
   "type": "type",
   "title": "Ein Adjektiv statt Passiv",
   "instr": "Forme den Satz mit *sein* + Adjektiv um. Das Suffix steht in Klammern.",
   "source": {
    "chapter": 16,
    "exercise": 3
   },
   "items": [
    {
     "q": "Dieser Becher kann mehrmals verwendet werden. (-bar)",
     "pre": "",
     "end": ".",
     "ok": [
      "Dieser Becher ist mehrmals verwendbar"
     ]
    },
    {
     "q": "Der Esstisch kann ausgezogen werden. (-bar)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Esstisch ist ausziehbar"
     ]
    },
    {
     "q": "Die Lösung kann akzeptiert werden. (-abel)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Lösung ist akzeptabel"
     ]
    },
    {
     "q": "Diesen Fehler kann man verzeihen. (-lich)",
     "pre": "",
     "end": ".",
     "ok": [
      "Dieser Fehler ist verzeihlich"
     ]
    },
    {
     "q": "Das Wasser kann getrunken werden. (-bar)",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Wasser ist trinkbar"
     ]
    },
    {
     "q": "Der alte Schrank kann kaum noch transportiert werden. (-abel)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der alte Schrank ist kaum noch transportabel"
     ]
    },
    {
     "q": "Ihre Gründe kann man gut verstehen. (-lich)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ihre Gründe sind gut verständlich"
     ]
    },
    {
     "q": "Der Schaden kann nicht übersehen werden. (un- … -bar)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Schaden ist unübersehbar"
     ]
    }
   ]
  },
  {
   "id": "ga16-u4",
   "type": "type",
   "title": "Die Alternativen in andere Zeiten setzen",
   "instr": "Setze den Satz in die angegebene Zeit oder den angegebenen Konjunktiv.",
   "source": {
    "chapter": 16,
    "exercise": 4
   },
   "items": [
    {
     "q": "Die Brücke ist befahrbar. (Präteritum)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Brücke war befahrbar"
     ]
    },
    {
     "q": "Der Koffer lässt sich nicht schließen. (Perfekt)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Koffer hat sich nicht schließen lassen"
     ]
    },
    {
     "q": "Diese Einwände sind nicht zu übersehen. (Futur)",
     "pre": "",
     "end": ".",
     "ok": [
      "Diese Einwände werden nicht zu übersehen sein"
     ]
    },
    {
     "q": "Das Konzert lässt sich kaum verschieben. (Konjunktiv II Gegenwart)",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Konzert ließe sich kaum verschieben",
      "Das Konzert würde sich kaum verschieben lassen"
     ]
    },
    {
     "q": "Der Vermieter behauptet: Die Wohnung ist sofort beziehbar. (Konjunktiv I)",
     "pre": "Der Vermieter behauptet, ",
     "end": ".",
     "ok": [
      "die Wohnung sei sofort beziehbar"
     ]
    },
    {
     "q": "Meine Kollegin meint: Der Fehler ist leicht zu finden. (Konjunktiv I)",
     "pre": "Meine Kollegin meint, ",
     "end": ".",
     "ok": [
      "der Fehler sei leicht zu finden"
     ]
    },
    {
     "q": "Die Unterschrift ist kaum lesbar. (Präteritum)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Unterschrift war kaum lesbar"
     ]
    },
    {
     "q": "Der Fleck lässt sich entfernen. (Perfekt)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Fleck hat sich entfernen lassen"
     ]
    },
    {
     "q": "Der Unfall ist zu verhindern. (Konjunktiv II Vergangenheit)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Unfall wäre zu verhindern gewesen"
     ]
    },
    {
     "q": "Die Aufgabe ist lösbar. (Plusquamperfekt)",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Aufgabe war lösbar gewesen"
     ]
    },
    {
     "q": "Das Fenster lässt sich öffnen. (Futur)",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Fenster wird sich öffnen lassen"
     ]
    }
   ]
  },
  {
   "id": "ga16-u5",
   "type": "type",
   "title": "Fünf Formen für eine Aussage",
   "instr": "Ergänze die leeren Felder der Tabelle. Zeit, Modus und Satzart der Zeile bleiben gleich.",
   "before": {
    "type": "grid",
    "title": "Die Tabelle",
    "head": [
     "Zeile",
     "Aktiv",
     "Passiv",
     "sich lassen",
     "sein + zu",
     "-bar / -lich / -abel"
    ],
    "rows": [
     [
      "1",
      "…",
      "Die Regeln können angepasst werden.",
      "…",
      "Die Regeln sind anzupassen.",
      "…"
     ],
     [
      "2",
      "Man konnte den Fleck nicht entfernen.",
      "…",
      "Der Fleck ließ sich nicht entfernen.",
      "…",
      "Der Fleck war nicht entfernbar."
     ],
     [
      "3",
      "…",
      "Wie wird der Erfolg gemessen werden können?",
      "…",
      "Wie wird der Erfolg zu messen sein?",
      "…"
     ],
     [
      "4",
      "Man hat das Display austauschen können.",
      "…",
      "Das Display hat sich austauschen lassen.",
      "…",
      "Das Display ist austauschbar gewesen."
     ],
     [
      "5",
      "…",
      "Der Streit könnte vermieden werden.",
      "…",
      "Der Streit wäre zu vermeiden.",
      "…"
     ],
     [
      "6",
      "Man hätte die Rechnung bezahlen können.",
      "…",
      "Die Rechnung hätte sich bezahlen lassen.",
      "…",
      "Die Rechnung wäre bezahlbar gewesen."
     ],
     [
      "7",
      "…",
      "Man sagt, die Strecke könne nicht befahren werden.",
      "…",
      "Man sagt, die Strecke sei nicht zu befahren.",
      "…"
     ],
     [
      "8",
      "Man hatte die Uhr reparieren können.",
      "…",
      "Die Uhr hatte sich reparieren lassen.",
      "…",
      "Die Uhr war reparabel gewesen."
     ]
    ]
   },
   "source": {
    "chapter": 16,
    "exercise": 5
   },
   "items": [
    {
     "q": "Zeile 1 → Aktiv (mit man)",
     "pre": "",
     "end": ".",
     "ok": [
      "Man kann die Regeln anpassen"
     ]
    },
    {
     "q": "Zeile 1 → sich lassen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Regeln lassen sich anpassen"
     ]
    },
    {
     "q": "Zeile 1 → Adjektiv",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Regeln sind anpassbar"
     ]
    },
    {
     "q": "Zeile 2 → Passiv",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Fleck konnte nicht entfernt werden"
     ]
    },
    {
     "q": "Zeile 2 → sein + zu",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Fleck war nicht zu entfernen"
     ]
    },
    {
     "q": "Zeile 3 → Aktiv (mit man)",
     "pre": "",
     "end": "?",
     "ok": [
      "Wie wird man den Erfolg messen können"
     ]
    },
    {
     "q": "Zeile 3 → sich lassen",
     "pre": "",
     "end": "?",
     "ok": [
      "Wie wird sich der Erfolg messen lassen",
      "Wie wird der Erfolg sich messen lassen"
     ]
    },
    {
     "q": "Zeile 3 → Adjektiv",
     "pre": "",
     "end": "?",
     "ok": [
      "Wie wird der Erfolg messbar sein"
     ]
    },
    {
     "q": "Zeile 4 → Passiv",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Display hat ausgetauscht werden können"
     ]
    },
    {
     "q": "Zeile 4 → sein + zu",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Display ist auszutauschen gewesen"
     ]
    },
    {
     "q": "Zeile 5 → Aktiv (mit man)",
     "pre": "",
     "end": ".",
     "ok": [
      "Man könnte den Streit vermeiden"
     ]
    },
    {
     "q": "Zeile 5 → sich lassen",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Streit ließe sich vermeiden",
      "Der Streit würde sich vermeiden lassen"
     ]
    },
    {
     "q": "Zeile 5 → Adjektiv",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Streit wäre vermeidbar"
     ]
    },
    {
     "q": "Zeile 6 → Passiv",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Rechnung hätte bezahlt werden können"
     ]
    },
    {
     "q": "Zeile 6 → sein + zu",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Rechnung wäre zu bezahlen gewesen"
     ]
    },
    {
     "q": "Zeile 7 → Aktiv (mit man)",
     "pre": "Man sagt, ",
     "end": ".",
     "ok": [
      "man könne die Strecke nicht befahren"
     ]
    },
    {
     "q": "Zeile 7 → sich lassen",
     "pre": "Man sagt, ",
     "end": ".",
     "ok": [
      "die Strecke lasse sich nicht befahren"
     ]
    },
    {
     "q": "Zeile 7 → Adjektiv",
     "pre": "Man sagt, ",
     "end": ".",
     "ok": [
      "die Strecke sei nicht befahrbar",
      "die Strecke sei unbefahrbar"
     ]
    },
    {
     "q": "Zeile 8 → Passiv",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Uhr hatte repariert werden können"
     ]
    },
    {
     "q": "Zeile 8 → sein + zu",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Uhr war zu reparieren gewesen"
     ]
    }
   ]
  },
  {
   "id": "ga16-u6a",
   "type": "type",
   "title": "Im Haushalt: -bar, -lich oder -abel?",
   "instr": "Bilde aus jedem Verb das Adjektiv mit passiver Bedeutung. Wenn es zwei Formen gibt, genügt eine.",
   "source": {
    "chapter": 16,
    "exercise": "6a"
   },
   "items": [
    {
     "q": "bedienen",
     "pre": "",
     "end": "",
     "ok": [
      "bedienbar"
     ]
    },
    {
     "q": "zerbrechen",
     "pre": "",
     "end": "",
     "ok": [
      "zerbrechlich"
     ]
    },
    {
     "q": "akzeptieren",
     "pre": "",
     "end": "",
     "ok": [
      "akzeptabel"
     ]
    },
    {
     "q": "lesen",
     "pre": "",
     "end": "",
     "ok": [
      "lesbar",
      "leserlich"
     ]
    },
    {
     "q": "kontrollieren",
     "pre": "",
     "end": "",
     "ok": [
      "kontrollierbar"
     ]
    },
    {
     "q": "bewegen",
     "pre": "",
     "end": "",
     "ok": [
      "beweglich",
      "bewegbar"
     ]
    },
    {
     "q": "waschen",
     "pre": "",
     "end": "",
     "ok": [
      "waschbar"
     ]
    },
    {
     "q": "verkaufen",
     "pre": "",
     "end": "",
     "ok": [
      "verkäuflich",
      "verkaufbar"
     ]
    },
    {
     "q": "vermeiden",
     "pre": "",
     "end": "",
     "ok": [
      "vermeidbar"
     ]
    }
   ]
  },
  {
   "id": "ga16-u6b",
   "type": "fill",
   "title": "Die Adjektive im Satz",
   "instr": "Setze die Adjektive aus 6a ein. Achte auf Endungen.",
   "source": {
    "chapter": 16,
    "exercise": "6b"
   },
   "items": [
    "Die neue Waschmaschine ist auch ohne Anleitung leicht [[bedienbar]].",
    "Vorsicht, die Glasschüssel ist sehr [[zerbrechlich]]!",
    "Ein Preis von 50 Euro ist für mich gerade noch [[akzeptabel]].",
    "Deine Handschrift ist leider kaum [[lesbar|leserlich]].",
    "Ohne Thermostat ist die Temperatur im Zimmer kaum [[kontrollierbar]].",
    "Ein Sofa mit [[beweglichen|bewegbaren]] Rückenlehnen ist praktisch.",
    "Diese Wolldecke ist bei 30 Grad [[waschbar]].",
    "Das alte Familienfoto ist für mich un[[verkäuflich|verkaufbar]].",
    "Viele Streitigkeiten in einer WG wären [[vermeidbar]]."
   ],
   "perGap": true
  },
  {
   "id": "ga16-u7",
   "type": "type",
   "title": "Im Fitnessstudio: zurück zum Passiv",
   "instr": "Forme die Regeln ins Passiv mit *werden* um. Verwende je nach Bedeutung *können*, *müssen* oder *nicht dürfen*.",
   "source": {
    "chapter": 16,
    "exercise": 7
   },
   "items": [
    {
     "q": "Die Geräte sind nach der Benutzung abzuwischen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Geräte müssen nach der Benutzung abgewischt werden"
     ]
    },
    {
     "q": "Mit einer Monatskarte sind alle Kurse zu besuchen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Mit einer Monatskarte können alle Kurse besucht werden"
     ]
    },
    {
     "q": "Die Sauna ist nicht mit Straßenschuhen zu betreten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Sauna darf nicht mit Straßenschuhen betreten werden"
     ]
    },
    {
     "q": "Die Spinde sind nur mit einer Münze zu öffnen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Spinde können nur mit einer Münze geöffnet werden"
     ]
    },
    {
     "q": "Ein Handtuch ist auf jedes Gerät zu legen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ein Handtuch muss auf jedes Gerät gelegt werden"
     ]
    },
    {
     "q": "Getränke sind an der Theke zu kaufen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Getränke können an der Theke gekauft werden",
      "Getränke müssen an der Theke gekauft werden"
     ]
    },
    {
     "q": "Glasflaschen sind im Trainingsbereich nicht mitzubringen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Glasflaschen dürfen im Trainingsbereich nicht mitgebracht werden"
     ]
    },
    {
     "q": "Der Trainingsplan ist jederzeit mit der Trainerin zu ändern.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Trainingsplan kann jederzeit mit der Trainerin geändert werden"
     ]
    },
    {
     "q": "Verletzungen sind sofort an der Rezeption zu melden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Verletzungen müssen sofort an der Rezeption gemeldet werden"
     ]
    }
   ]
  },
  {
   "id": "ga16-u8a",
   "type": "select",
   "title": "Küchenregeln: Passiv und Alternativen finden",
   "instr": "Das sind die Regeln für die Gemeinschaftsküche im Wohnheim. Wähle in jeder Regel die Teile, die das Passiv oder die Alternative zum Passiv bilden – auch ein Modalverb, das dazugehört.",
   "source": {
    "chapter": 16,
    "exercise": "8a"
   },
   "items": [
    {
     "q": "Das Geschirr ist direkt nach dem Essen abzuspülen.",
     "options": [
      "Das Geschirr",
      "ist",
      "direkt nach dem Essen",
      "abzuspülen"
     ],
     "ok": [
      "ist",
      "abzuspülen"
     ]
    },
    {
     "q": "Im Kühlschrank dürfen keine offenen Lebensmittel gelagert werden.",
     "options": [
      "Im Kühlschrank",
      "dürfen",
      "keine offenen Lebensmittel",
      "gelagert werden"
     ],
     "ok": [
      "dürfen",
      "gelagert werden"
     ]
    },
    {
     "q": "Die Herdplatten sind nach dem Kochen sofort auszuschalten.",
     "options": [
      "Die Herdplatten",
      "sind",
      "nach dem Kochen sofort",
      "auszuschalten"
     ],
     "ok": [
      "sind",
      "auszuschalten"
     ]
    },
    {
     "q": "Beschädigte Geräte müssen der Hausverwaltung gemeldet werden.",
     "options": [
      "Beschädigte Geräte",
      "müssen",
      "der Hausverwaltung",
      "gemeldet werden"
     ],
     "ok": [
      "müssen",
      "gemeldet werden"
     ]
    },
    {
     "q": "Der Backofen lässt sich nur mit der Kindersicherung öffnen.",
     "options": [
      "Der Backofen",
      "lässt sich",
      "nur mit der Kindersicherung",
      "öffnen"
     ],
     "ok": [
      "lässt sich",
      "öffnen"
     ]
    },
    {
     "q": "Der Müll ist bis Sonntagabend nach unten zu bringen.",
     "options": [
      "Der Müll",
      "ist",
      "bis Sonntagabend nach unten",
      "zu bringen"
     ],
     "ok": [
      "ist",
      "zu bringen"
     ]
    },
    {
     "q": "Nach 22 Uhr darf in der Küche keine laute Musik gespielt werden.",
     "options": [
      "Nach 22 Uhr",
      "darf",
      "in der Küche keine laute Musik",
      "gespielt werden"
     ],
     "ok": [
      "darf",
      "gespielt werden"
     ]
    },
    {
     "q": "Die Arbeitsflächen sind jederzeit sauber zu halten.",
     "options": [
      "Die Arbeitsflächen",
      "sind",
      "jederzeit",
      "sauber zu halten"
     ],
     "ok": [
      "sind",
      "sauber zu halten"
     ]
    }
   ]
  },
  {
   "id": "ga16-u8b",
   "type": "type",
   "title": "Küchenregeln umformulieren",
   "instr": "Forme jede Regel um: Passiv mit *werden* → *sein* + *zu* + Infinitiv; Alternative zum Passiv → Passiv mit *werden* (Pflicht: *müssen* oder *sollen*, Möglichkeit: *können*).",
   "source": {
    "chapter": 16,
    "exercise": "8b"
   },
   "items": [
    {
     "q": "Das Geschirr ist direkt nach dem Essen abzuspülen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Geschirr muss direkt nach dem Essen abgespült werden",
      "Das Geschirr soll direkt nach dem Essen abgespült werden"
     ]
    },
    {
     "q": "Im Kühlschrank dürfen keine offenen Lebensmittel gelagert werden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Kühlschrank sind keine offenen Lebensmittel zu lagern"
     ]
    },
    {
     "q": "Die Herdplatten sind nach dem Kochen sofort auszuschalten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Herdplatten müssen nach dem Kochen sofort ausgeschaltet werden",
      "Die Herdplatten sollen nach dem Kochen sofort ausgeschaltet werden"
     ]
    },
    {
     "q": "Beschädigte Geräte müssen der Hausverwaltung gemeldet werden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Beschädigte Geräte sind der Hausverwaltung zu melden"
     ]
    },
    {
     "q": "Der Backofen lässt sich nur mit der Kindersicherung öffnen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Backofen kann nur mit der Kindersicherung geöffnet werden"
     ]
    },
    {
     "q": "Der Müll ist bis Sonntagabend nach unten zu bringen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Müll muss bis Sonntagabend nach unten gebracht werden",
      "Der Müll soll bis Sonntagabend nach unten gebracht werden"
     ]
    },
    {
     "q": "Nach 22 Uhr darf in der Küche keine laute Musik gespielt werden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Nach 22 Uhr ist in der Küche keine laute Musik zu spielen"
     ]
    },
    {
     "q": "Die Arbeitsflächen sind jederzeit sauber zu halten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Arbeitsflächen müssen jederzeit sauber gehalten werden",
      "Die Arbeitsflächen sollen jederzeit sauber gehalten werden"
     ]
    }
   ]
  },
  {
   "id": "ga16-uwritten14",
   "type": "type",
   "title": "Stimmt – das lässt sich machen",
   "instr": "Stimme zu und formuliere die Aussage mit *sich lassen* + Infinitiv.",
   "source": {
    "chapter": 16,
    "training": 13
   },
   "items": [
    {
     "q": "Der Schrank ist leicht aufzubauen.",
     "pre": "Stimmt, ",
     "end": ".",
     "ok": [
      "der Schrank lässt sich leicht aufbauen",
      "er lässt sich leicht aufbauen"
     ]
    },
    {
     "q": "Diese Pflanze ist leicht zu pflegen.",
     "pre": "Stimmt, ",
     "end": ".",
     "ok": [
      "diese Pflanze lässt sich leicht pflegen",
      "sie lässt sich leicht pflegen"
     ]
    },
    {
     "q": "Der Weg ist gut zu finden.",
     "pre": "Stimmt, ",
     "end": ".",
     "ok": [
      "der Weg lässt sich gut finden",
      "er lässt sich gut finden"
     ]
    },
    {
     "q": "Sein Ärger ist leicht nachzuvollziehen.",
     "pre": "Stimmt, ",
     "end": ".",
     "ok": [
      "sein Ärger lässt sich leicht nachvollziehen",
      "er lässt sich leicht nachvollziehen"
     ]
    },
    {
     "q": "Das Gerät ist einfach zu reinigen.",
     "pre": "Stimmt, ",
     "end": ".",
     "ok": [
      "das Gerät lässt sich einfach reinigen",
      "es lässt sich einfach reinigen"
     ]
    },
    {
     "q": "Das ist bis morgen gut zu erledigen.",
     "pre": "Stimmt, ",
     "end": ".",
     "ok": [
      "das lässt sich bis morgen gut erledigen"
     ]
    },
    {
     "q": "Der Fehler ist schnell zu beheben.",
     "pre": "Stimmt, ",
     "end": ".",
     "ok": [
      "der Fehler lässt sich schnell beheben",
      "er lässt sich schnell beheben"
     ]
    },
    {
     "q": "Das kann man nicht mehr rückgängig machen.",
     "pre": "Stimmt, ",
     "end": ".",
     "ok": [
      "das lässt sich nicht mehr rückgängig machen"
     ]
    }
   ]
  },
  {
   "id": "gap3-u1-A",
   "type": "type",
   "title": "Wechselspiel Hochbeet · A: Passiv Präsens",
   "instr": "Schreibe jeden Schritt als Satz im Passiv Präsens. Beginne mit dem Subjekt.",
   "source": {
    "partner": 3,
    "exercise": "1"
   },
   "items": [
    {
     "q": "der Standort · von einer Gartenexpertin · prüfen",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Standort wird von einer Gartenexpertin geprüft"
     ]
    },
    {
     "q": "ein sonniger Platz · auswählen",
     "pre": "",
     "end": ".",
     "ok": [
      "Ein sonniger Platz wird ausgewählt"
     ]
    },
    {
     "q": "das Holz · liefern",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Holz wird geliefert"
     ]
    },
    {
     "q": "die Bretter (Pl.) · zusägen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Bretter werden zugesägt"
     ]
    },
    {
     "q": "die Bretter (Pl.) · zu einem Kasten · zusammenschrauben",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Bretter werden zu einem Kasten zusammengeschraubt"
     ]
    },
    {
     "q": "der Kasten · mit Folie · auskleiden",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Kasten wird mit Folie ausgekleidet"
     ]
    },
    {
     "q": "die Erde · einfüllen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Erde wird eingefüllt"
     ]
    },
    {
     "q": "die Setzlinge (Pl.) · pflanzen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Setzlinge werden gepflanzt"
     ]
    },
    {
     "q": "das Bewässerungssystem · von einem Fachmann · installieren",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Bewässerungssystem wird von einem Fachmann installiert"
     ]
    },
    {
     "q": "die Ernte · mit den Nachbarn · teilen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Ernte wird mit den Nachbarn geteilt"
     ]
    }
   ],
   "before": {
    "type": "note",
    "title": "Wechselspiel: Ein Hochbeet entsteht",
    "text": "Ein Paar baut im Hof ein Hochbeet. In der Partnerübung formuliert eine Person die Schritte, die andere kontrolliert. Hier schreibst du alle zehn Schritte beider Rollen selbst – in drei Durchgängen: erst Präsens (A), dann mit *müssen* (B), zuletzt Perfekt (C)."
   }
  },
  {
   "id": "gap3-u1-B",
   "type": "type",
   "title": "Wechselspiel Hochbeet · B: Passiv mit müssen",
   "instr": "Schreibe jeden Schritt als Satz im Passiv Präsens mit *müssen*. Beginne mit dem Subjekt.",
   "source": {
    "partner": 3,
    "exercise": "1"
   },
   "items": [
    {
     "q": "der Standort · von einer Gartenexpertin · prüfen",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Standort muss von einer Gartenexpertin geprüft werden"
     ]
    },
    {
     "q": "ein sonniger Platz · auswählen",
     "pre": "",
     "end": ".",
     "ok": [
      "Ein sonniger Platz muss ausgewählt werden"
     ]
    },
    {
     "q": "das Holz · liefern",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Holz muss geliefert werden"
     ]
    },
    {
     "q": "die Bretter (Pl.) · zusägen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Bretter müssen zugesägt werden"
     ]
    },
    {
     "q": "die Bretter (Pl.) · zu einem Kasten · zusammenschrauben",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Bretter müssen zu einem Kasten zusammengeschraubt werden"
     ]
    },
    {
     "q": "der Kasten · mit Folie · auskleiden",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Kasten muss mit Folie ausgekleidet werden"
     ]
    },
    {
     "q": "die Erde · einfüllen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Erde muss eingefüllt werden"
     ]
    },
    {
     "q": "die Setzlinge (Pl.) · pflanzen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Setzlinge müssen gepflanzt werden"
     ]
    },
    {
     "q": "das Bewässerungssystem · von einem Fachmann · installieren",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Bewässerungssystem muss von einem Fachmann installiert werden"
     ]
    },
    {
     "q": "die Ernte · mit den Nachbarn · teilen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Ernte muss mit den Nachbarn geteilt werden"
     ]
    }
   ]
  },
  {
   "id": "gap3-u1-C",
   "type": "type",
   "title": "Wechselspiel Hochbeet · C: Passiv Perfekt",
   "instr": "Schreibe jeden Schritt als Satz im Passiv Perfekt. Beginne mit dem Subjekt.",
   "source": {
    "partner": 3,
    "exercise": "1"
   },
   "items": [
    {
     "q": "der Standort · von einer Gartenexpertin · prüfen",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Standort ist von einer Gartenexpertin geprüft worden"
     ]
    },
    {
     "q": "ein sonniger Platz · auswählen",
     "pre": "",
     "end": ".",
     "ok": [
      "Ein sonniger Platz ist ausgewählt worden"
     ]
    },
    {
     "q": "das Holz · liefern",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Holz ist geliefert worden"
     ]
    },
    {
     "q": "die Bretter (Pl.) · zusägen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Bretter sind zugesägt worden"
     ]
    },
    {
     "q": "die Bretter (Pl.) · zu einem Kasten · zusammenschrauben",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Bretter sind zu einem Kasten zusammengeschraubt worden"
     ]
    },
    {
     "q": "der Kasten · mit Folie · auskleiden",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Kasten ist mit Folie ausgekleidet worden"
     ]
    },
    {
     "q": "die Erde · einfüllen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Erde ist eingefüllt worden"
     ]
    },
    {
     "q": "die Setzlinge (Pl.) · pflanzen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Setzlinge sind gepflanzt worden"
     ]
    },
    {
     "q": "das Bewässerungssystem · von einem Fachmann · installieren",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Bewässerungssystem ist von einem Fachmann installiert worden"
     ]
    },
    {
     "q": "die Ernte · mit den Nachbarn · teilen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Ernte ist mit den Nachbarn geteilt worden"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Geht das? Antworten ohne werden",
  "intro": "Antworte mit *sich lassen*, *sein + zu* oder einem Adjektiv auf -bar, -lich, -abel.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Kann man das Fenster kippen?"
     ],
     [
      "e",
      "",
      "Alternative zum Passiv"
     ]
    ],
    "say": "Ja, das Fenster {v:lässt} sich {t:kippen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Kann man den Sitz verstellen?"
     ],
     [
      "e",
      "",
      "Alternative zum Passiv"
     ]
    ],
    "say": "Ja, der Sitz {v:lässt} sich {t:verstellen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Kann man die Jacke waschen?"
     ],
     [
      "e",
      "",
      "Alternative zum Passiv"
     ]
    ],
    "say": "Ja, die Jacke ist {e:waschbar}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Kann man den Preis akzeptieren?"
     ],
     [
      "e",
      "",
      "Alternative zum Passiv"
     ]
    ],
    "say": "Ja, der Preis ist {e:akzeptabel}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Kann man seine Gründe verstehen?"
     ],
     [
      "e",
      "",
      "Alternative zum Passiv"
     ]
    ],
    "say": "Ja, seine Gründe sind {e:verständlich}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Muss man das Formular unterschreiben?"
     ],
     [
      "e",
      "",
      "Alternative zum Passiv"
     ]
    ],
    "say": "Ja, das Formular {v:ist} {t:zu unterschreiben}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Konnte man den Akku tauschen?"
     ],
     [
      "e",
      "",
      "Alternative zum Passiv"
     ]
    ],
    "say": "Ja, der Akku {v:ließ} sich {t:tauschen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hätte man den Stau vermeiden können?"
     ],
     [
      "e",
      "",
      "Alternative zum Passiv"
     ]
    ],
    "say": "Ja, der Stau {v:hätte} sich {t:vermeiden lassen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Kann man das Wasser trinken?"
     ],
     [
      "e",
      "",
      "Alternative zum Passiv"
     ]
    ],
    "say": "Ja, das Wasser ist {e:trinkbar}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Darf man den Rasen betreten?"
     ],
     [
      "e",
      "",
      "Alternative zum Passiv"
     ]
    ],
    "say": "Nein, der Rasen {v:ist} nicht {t:zu betreten}."
   }
  ]
 },
 "source": {
  "chapter": 16,
  "partners": [
   3
  ]
 },
 "exercisePaging": true
});
