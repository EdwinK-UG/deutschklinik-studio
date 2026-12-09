/* Kapitel 53 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 142,
 "level": "B2",
 "group": "Nomen, Artikel und Pronomen",
 "title": "Über Menschen allgemein sprechen: jeder, alle, jemand, niemand",
 "kicker": "Jemand hat geklingelt – aber niemand war da.",
 "intro": "Mit man, alle, jeder, jemand und niemand sprichst du über Menschen, ohne einen Namen zu nennen. Wichtig ist, ob das Wort Singular oder Plural verlangt und ob es eine Kasusendung bekommt.",
 "hero": "Beim Stadtfest tanzen alle, jeder bekommt ein Glas Limonade, und niemand will nach Hause.",
 "scene": {
  "kind": "people",
  "bubble": "*Jeder* bekommt eine Nummer, *alle* warten.",
  "label": "jeder: Singular · alle: Plural",
  "alt": "Jeder bekommt eine Nummer, alle warten. jeder steht im Singular, alle im Plural."
 },
 "understand": [
  {
   "type": "dialog",
   "title": "Vor dem Konzertsaal",
   "lines": [
    [
     "Amara",
     "Schau mal, die Schlange ist riesig! Wenn {n:man} hier eine Karte will, braucht {n:man} Geduld."
    ],
    [
     "Tomasz",
     "Ja, {n:alle} wollen die Band sehen, und {n:jeder} hofft auf einen Platz ganz vorne."
    ],
    [
     "Amara",
     "Kennt {n:jemand} von euch den Mann mit der Gitarre da drüben?"
    ],
    [
     "Tomasz",
     "Keine Ahnung. {n:Niemand} hier scheint ihn zu kennen."
    ]
   ],
   "foot": "Keiner der Sprecher nennt eine bestimmte Person. Trotzdem ist immer klar, ob alle zusammen, jede einzelne Person, irgendeine unbekannte Person oder keine Person gemeint ist.",
   "scene": {
    "kind": "people",
    "bubble": "Kennt *jemand* den Mann da drüben?",
    "label": "jemand = eine unbekannte Person",
    "alt": "Kennt jemand den Mann da drüben? jemand bedeutet eine unbekannte Person."
   }
  },
  {
   "type": "grid",
   "title": "Fünf Pronomen für Menschen",
   "head": [
    "Pronomen",
    "Bedeutung",
    "Verb",
    "Beispiel"
   ],
   "rows": [
    [
     "man",
     "die Menschen allgemein; macht eine eigene Erfahrung oder Meinung unpersönlich und allgemeingültig",
     "Singular",
     "In dieser Stadt fährt {n:man} am besten mit dem Rad."
    ],
    [
     "alle",
     "alle Menschen einer Gruppe oder überhaupt",
     "Plural",
     "{n:Alle} {v:dürfen} abstimmen."
    ],
    [
     "jeder / jede",
     "jede einzelne Person, eine nach der anderen",
     "Singular",
     "{n:Jede} {v:bekommt} einen Stimmzettel."
    ],
    [
     "jemand",
     "irgendeine Person, die man nicht kennt oder nicht nennt",
     "Singular",
     "{n:Jemand} {v:hat} den Schirm vergessen."
    ],
    [
     "niemand",
     "Gegenteil von jemand: keine einzige Person",
     "Singular",
     "{n:Niemand} {v:hat} sich beschwert."
    ]
   ],
   "foot": "Nur alle verlangt das Verb im Plural. man, jeder, jemand und niemand stehen mit dem Verb im Singular. Zur Deklination von man (einen, einem) siehe die Lektion zu Kapitel 52.",
   "scene": {
    "kind": "people",
    "bubble": "*Alle dürfen* abstimmen. *Jede bekommt* einen Zettel.",
    "label": "Plural oder Singular?",
    "alt": "Alle dürfen abstimmen. Jede bekommt einen Zettel. Plural oder Singular?"
   }
  },
  {
   "type": "grid",
   "title": "Die Kasusformen",
   "head": [
    "Kasus",
    "alle",
    "jeder / jede",
    "jemand",
    "niemand"
   ],
   "rows": [
    [
     "Nominativ",
     "{e:alle}",
     "{e:jeder} / {e:jede}",
     "{e:jemand}",
     "{e:niemand}"
    ],
    [
     "Akkusativ",
     "{e:alle}",
     "{e:jeden} / {e:jede}",
     "{e:jemand(en)}",
     "{e:niemand(en)}"
    ],
    [
     "Dativ",
     "{e:allen}",
     "{e:jedem} / {e:jeder}",
     "{e:jemand(em)}",
     "{e:niemand(em)}"
    ],
    [
     "Genitiv",
     "{e:aller}",
     "{e:jedes} / {e:jeder}",
     "({e:jemandes})",
     "({e:niemandes})"
    ]
   ],
   "foot": "jeder hat die Endungen des bestimmten Artikels (der → jeder, den → jeden, dem → jedem). Bei jemand und niemand darfst du die Endung -en oder -em weglassen: Ich habe mit niemandem gesprochen = Ich habe mit niemand gesprochen. Beides ist richtig; mit Endung klingt es etwas sorgfältiger. Der Genitiv von jemand und niemand ist selten. Bei alle: Wir danken allen. Das ist die Meinung aller.",
   "scene": {
    "kind": "valency",
    "bubble": "Ich habe mit *niemand(em)* gesprochen.",
    "label": "Die Endung darf wegfallen",
    "alt": "Ich habe mit niemand oder niemandem gesprochen. Die Endung darf wegfallen."
   }
  },
  {
   "type": "cards",
   "title": "alle und jeder auch vor einem Nomen",
   "items": [
    {
     "t": "alle + Plural",
     "s": "als Artikel",
     "p": "Vor einem Nomen steht alle nur mit dem Plural.",
     "ex": "{n:Alle Kinder} bekommen ein Eis. Wir danken {d:allen Gästen}."
    },
    {
     "t": "jeder + Singular",
     "s": "als Artikel",
     "p": "Vor einem Nomen steht jeder, jedes, jede nur mit dem Singular. Das Genus richtet sich nach dem Nomen.",
     "ex": "{n:Jeder Hund} muss an die Leine. {n:Jedes Kind} bekommt ein Eis."
    },
    {
     "t": "Achtung",
     "s": "nicht mischen",
     "p": "jede Kinder oder alle Kind sind falsch: jeder verlangt den Singular, alle den Plural.",
     "ex": "falsch: jede Schüler · richtig: {n:jeder Schüler} / {n:alle Schüler}"
    }
   ]
  },
  {
   "type": "merk",
   "text": "{n:alle} → Plural · {n:man}, {n:jeder}, {n:jemand}, {n:niemand} → Singular. jemand(en) und niemand(em): Die Endung ist erlaubt, aber nicht nötig."
  }
 ],
 "examples": [
  "Im Sommer geht {n:man} hier abends gern an den Fluss.",
  "Hat {n:jemand} meine Brille gesehen?",
  "Ich habe {a:niemanden} im Treppenhaus getroffen.",
  "Die Lehrerin hat mit {d:jedem} einzeln gesprochen.",
  "{n:Alle} haben die Prüfung bestanden."
 ],
 "exercises": [
  {
   "id": "ga53-u1",
   "type": "fill",
   "title": "Im Sportverein: alle oder jeder?",
   "instr": "Ergänze alle oder jeder in der richtigen Form. Manchmal steht das Wort als Begleiter direkt vor einem Nomen.",
   "source": {
    "chapter": 53,
    "exercise": "1"
   },
   "items": [
    "Zum Training bringt [[jeder]] seine eigene Trinkflasche mit.",
    "[[Alle]] treffen sich am Samstag um neun Uhr am Sportplatz.",
    "[[Jeder]] sollte sich vor dem Spiel gut aufwärmen, damit er sich nicht verletzt.",
    "Nach dem Spiel helfen [[alle]] beim Aufräumen der Kabine.",
    "Der Trainer gibt [[jedem]] Spieler nach dem Spiel eine kurze Rückmeldung.",
    "Wenn [[jeder]] pünktlich ist, können [[alle]] früher nach Hause gehen.",
    "Wenn [[jeder]] nur für sich selbst spielen würde, würde die Mannschaft verlieren, und [[alle]] wären enttäuscht.",
    "Die Vorsitzende dankt [[allen]] Helferinnen und Helfern für ihren Einsatz.",
    "Zum Sommerfest bekommt [[jedes]] Mitglied ein T-Shirt mit dem Vereinslogo.",
    "Am Ende der Saison bekommen [[alle]] Spielerinnen eine Medaille.",
    "Die Namen [[aller]] Spender stehen auf einer Tafel im Vereinsheim."
   ],
   "perGap": true
  },
  {
   "id": "ga53-u2",
   "type": "fill",
   "title": "Kochabend im Gemeinschaftsgarten",
   "instr": "Ergänze die Wörter aus dem Kasten. Bei jemand ist die Endung in Klammern freiwillig.",
   "bank": [
    "jeder",
    "jeder",
    "jeder",
    "jeden",
    "jedem",
    "jemand",
    "jemand",
    "jemand",
    "jemand(en)",
    "jemand(en)",
    "jemand(em)"
   ],
   "source": {
    "chapter": 53,
    "exercise": "2"
   },
   "items": [
    "Einladung: Mitmachen kann [[jeder]], auch ohne Kocherfahrung.",
    "Falls [[jemand]] kein Messer hat, leihen wir ihm gern eins.",
    "Bitte bringt [[jeder]] eine Zutat aus dem eigenen Garten mit.",
    "Im Garten: Hast du [[jemanden|jemand]] gesehen, der Kartoffeln schälen kann?",
    "Ich suche [[jemanden|jemand]] mit starken Armen für den großen Suppentopf.",
    "Kann mir [[jemand]] bitte die Gewürze reichen?",
    "Gib bitte [[jedem]] einen Teller und eine Gabel.",
    "Ich habe mit [[jemandem|jemand]] aus dem dritten Stock gesprochen, er bringt Brot mit.",
    "Die Gastgeberin hat [[jeden]] am Gartentor persönlich begrüßt.",
    "Will noch [[jemand]] Nachtisch? Es ist nur noch ein Stück Kuchen übrig.",
    "Nach dem Essen spült [[jeder]] sein eigenes Geschirr."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Sprechen: Wer ist gemeint?",
  "intro": "Bilde aus dem Hinweis einen Satz mit dem passenden Pronomen. Achte auf Singular, Plural und Kasus.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "phone",
      "eine unbekannte Person hat geklingelt"
     ],
     [
      "e",
      "",
      "jemand"
     ]
    ],
    "say": "{n:Jemand} hat geklingelt."
   },
   {
    "cue": [
     [
      "x",
      "user-x",
      "keine Person war im Büro"
     ],
     [
      "e",
      "",
      "niemand"
     ]
    ],
    "say": "{n:Niemand} war im Büro."
   },
   {
    "cue": [
     [
      "x",
      "users",
      "alle Menschen hier dürfen wählen"
     ],
     [
      "e",
      "",
      "alle"
     ]
    ],
    "say": "{n:Alle} dürfen wählen."
   },
   {
    "cue": [
     [
      "x",
      "user",
      "jede einzelne Person bekommt eine Nummer"
     ],
     [
      "e",
      "",
      "jeder"
     ]
    ],
    "say": "{n:Jeder} bekommt eine Nummer."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hast du mit einer Person gesprochen?"
     ],
     [
      "d",
      "",
      "jemand-"
     ]
    ],
    "say": "Ja, ich habe mit {d:jemandem} gesprochen."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hast du eine Person gesehen?"
     ],
     [
      "a",
      "",
      "niemand-"
     ]
    ],
    "say": "Nein, ich habe {a:niemanden} gesehen."
   },
   {
    "cue": [
     [
      "x",
      "gift",
      "ich gebe ... ein Geschenk"
     ],
     [
      "d",
      "",
      "jed-"
     ]
    ],
    "say": "Ich gebe {d:jedem} ein Geschenk."
   },
   {
    "cue": [
     [
      "x",
      "heart",
      "wir danken ..."
     ],
     [
      "d",
      "",
      "alle"
     ]
    ],
    "say": "Wir danken {d:allen}."
   },
   {
    "cue": [
     [
      "x",
      "bus",
      "im Bus braucht ... ein Ticket"
     ],
     [
      "n",
      "",
      "man"
     ]
    ],
    "say": "Im Bus braucht {n:man} ein Ticket."
   },
   {
    "cue": [
     [
      "x",
      "baby",
      "... Kind bekommt ein Eis"
     ],
     [
      "n",
      "",
      "jed-"
     ]
    ],
    "say": "{n:Jedes} Kind bekommt ein Eis."
   }
  ]
 },
 "source": {
  "chapter": 53,
  "partners": []
 },
 "exercisePaging": true
});
