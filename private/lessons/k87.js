/* Kapitel 2 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 87,
 "level": "B2",
 "group": "Wortpositionen im Satz",
 "title": "Sätze verbinden: Konnektoren auf Position 0, Position 1 und im Nebensatz",
 "kicker": "Ich bleibe drinnen, weil es stürmt.",
 "intro": "Wer zwei Sätze verbindet, muss wissen, wohin das Verb jetzt gehört. Das hängt vom Konnektor ab: Manche schicken das Verb ans Ende, manche besetzen Position 1, und fünf stehen ganz außerhalb des Satzes.",
 "hero": "Amara bleibt heute drinnen, weil es draußen {v:stürmt}.",
 "scene": {
  "kind": "clause-end",
  "bubble": "Amara bleibt drinnen, weil es draußen *stürmt*.",
  "label": "Im Nebensatz wandert das Verb ans Ende.",
  "alt": "Amara bleibt heute drinnen, weil es draußen stürmt."
 },
 "understand": [
  {
   "type": "grid",
   "title": "Nebensatz: Konnektor vorn, konjugiertes Verb hinten",
   "head": [
    "Hauptsatz",
    "Konnektor",
    "Subjekt",
    "Mitte",
    "andere Verbteile",
    "Ende: konjugiertes Verb"
   ],
   "rows": [
    [
     "Jonas war erleichtert,",
     "{e:nachdem}",
     "{n:er}",
     "die Prüfung",
     "{t:bestanden}",
     "{v:hatte}."
    ],
    [
     "Ich weiß nicht,",
     "{e:ob}",
     "{n:der Laden}",
     "am Sonntag",
     "",
     "{v:aufmacht}."
    ],
    [
     "Wir warten,",
     "{e:bis}",
     "{n:die Kinder}",
     "aus der Schule",
     "{t:zurückkommen}",
     "{v:können}."
    ]
   ],
   "foot": "Direkt nach dem Konnektor kommt das <b>Subjekt</b>, ganz am Ende das <b>konjugierte Verb</b>. Ein zweiter Verbteil (Partizip, Infinitiv) steht unmittelbar davor. Ein trennbares Verb bleibt am Ende zusammen: <i>aufmacht</i>. Für die Mitte gelten dieselben Regeln wie im Hauptsatz.",
   "scene": {
    "kind": "clause-end",
    "bubble": "…, nachdem er die Prüfung bestanden *hatte*.",
    "label": "Das konjugierte Verb schließt den Nebensatz.",
    "alt": "Jonas war erleichtert, nachdem er die Prüfung bestanden hatte."
   }
  },
  {
   "type": "note",
   "title": "Achtung bei zwei Infinitiven",
   "text": "Stehen im Nebensatz zwei Infinitive am Ende, rückt das konjugierte Verb {e:vor} beide: Es ärgert mich, dass ich den Termin nicht {v:habe} {t:verschieben können}. Mehr dazu in der Lektion über besondere Perfektformen der Modalverben (Kapitel 37).",
   "scene": {
    "kind": "verb-cluster",
    "bubble": "…, dass ich den Termin nicht *habe* verschieben können.",
    "label": "Hilfsverb vor dem Doppel-Infinitiv.",
    "alt": "Es ärgert mich, dass ich den Termin nicht habe verschieben können."
   }
  },
  {
   "type": "grid",
   "title": "Konnektoren, die Position 1 besetzen",
   "head": [
    "erster Hauptsatz",
    "Position 1: Konnektor",
    "Position 2: Verb",
    "Subjekt",
    "Mitte",
    "Ende"
   ],
   "rows": [
    [
     "Der Akku ist fast leer,",
     "{e:trotzdem}",
     "{v:will}",
     "{n:Kato}",
     "noch ein Video",
     "{t:ansehen}."
    ],
    [
     "Der Bus kommt nicht,",
     "{e:deshalb}",
     "{v:nehmen}",
     "{n:wir}",
     "ein Taxi.",
     ""
    ],
    [
     "Ich räume später auf.",
     "{e:Zuerst}",
     "{v:trinke}",
     "{n:ich}",
     "einen Tee.",
     ""
    ],
    [
     "Wir frühstücken,",
     "{e:danach}",
     "{v:fahren}",
     "{n:wir}",
     "zum Flughafen",
     "{t:los}."
    ],
    [
     "Zieh eine Jacke an,",
     "{e:sonst}",
     "{v:wirst}",
     "{n:du}",
     "noch",
     "{t:krank}."
    ]
   ],
   "foot": "Wörter wie <b>trotzdem, deshalb, darum, zuerst, dann, danach, sonst, außerdem</b> sind Adverbien. Sie zählen als Position 1, also folgt sofort das konjugierte Verb und dann das Subjekt. Zwischen den beiden Hauptsätzen steht ein <b>Komma</b> oder ein <b>Punkt</b>.",
   "scene": {
    "kind": "token-path",
    "bubble": "Der Bus kommt nicht, *deshalb nehmen* wir ein Taxi.",
    "label": "Konnektor + Verb + Subjekt.",
    "alt": "Der Bus kommt nicht, deshalb nehmen wir ein Taxi."
   }
  },
  {
   "type": "cards",
   "title": "Diese Adverbien dürfen auch in die Mitte",
   "items": [
    {
     "t": "Position 1",
     "icon": "arrow-left",
     "p": "Der Konnektor steht vorn und verbindet deutlich.",
     "ex": "Es schneit, {e:trotzdem} {v:fährt} Lena mit dem Rad."
    },
    {
     "t": "Position 3",
     "icon": "arrow-right",
     "p": "Das Subjekt bleibt vorn, der Konnektor folgt direkt dem Verb.",
     "ex": "Es schneit, Lena {v:fährt} {e:trotzdem} mit dem Rad."
    },
    {
     "t": "weiter hinten",
     "icon": "move-right",
     "p": "Er kann auch dort stehen, wo seine Bedeutung (Grund, Zeit, Gegensatz) ihn hinstellt – siehe die Lektion zur Position der Angaben (Kapitel 4).",
     "ex": "Es schneit, Lena {v:fährt} nach dem Unterricht {e:trotzdem} mit dem Rad."
    },
    {
     "t": "nach den Pronomen",
     "icon": "alert-triangle",
     "k": "a",
     "p": "In der Mitte steht der Konnektor immer hinter unbetonten Pronomen.",
     "ex": "Das Rad ist teuer, Lena {v:kauft} {a:es} {d:sich} {e:trotzdem}. – nicht: Lena kauft trotzdem es sich."
    }
   ],
   "scene": {
    "kind": "token-path",
    "bubble": "Lena fährt *trotzdem* mit dem Rad.",
    "label": "Das Adverb darf weiterwandern.",
    "alt": "Es schneit, Lena fährt trotzdem mit dem Rad."
   }
  },
  {
   "type": "grid",
   "title": "aduso: Konnektoren auf Position 0",
   "head": [
    "erster Hauptsatz",
    "Position 0",
    "Position 1",
    "Position 2: Verb",
    "Mitte",
    "Ende"
   ],
   "rows": [
    [
     "Ich nehme den Schirm mit,",
     "{e:denn}",
     "der Himmel",
     "{v:ist}",
     "ganz grau.",
     ""
    ],
    [
     "Heute schaffe ich es nicht,",
     "{e:aber}",
     "am Freitag",
     "{v:helfe}",
     "ich dir beim Umzug.",
     ""
    ],
    [
     "Mehdi kocht",
     "{e:und}",
     "seine Schwester",
     "{v:deckt}",
     "den Tisch.",
     ""
    ],
    [
     "Wir fliegen nicht,",
     "{e:sondern}",
     "wir",
     "{v:nehmen}",
     "den Nachtzug.",
     ""
    ],
    [
     "Kommst du mit",
     "{e:oder}",
     "{n:du}",
     "{v:bleibst}",
     "lieber zu Hause?",
     ""
    ],
    [
     "Ich wollte dich anrufen,",
     "{e:doch}",
     "mein Handy",
     "{v:war}",
     "leer.",
     ""
    ]
   ],
   "foot": "<b>a</b>ber, <b>d</b>enn, <b>u</b>nd, <b>s</b>ondern, <b>o</b>der – kurz <b>aduso</b> – stehen außerhalb des zweiten Satzes auf Position 0. Danach kommt eine normale Position 1 und das Verb auf Position 2. Dasselbe gilt für <b>doch</b>, wenn es einen Gegensatz ausdrückt.",
   "scene": {
    "kind": "clause-zero",
    "bubble": "…, *denn* der Himmel ist ganz grau.",
    "label": "denn zählt nicht mit.",
    "alt": "Ich nehme den Schirm mit, denn der Himmel ist ganz grau."
   }
  },
  {
   "type": "cards",
   "title": "Doppeltes darf wegfallen",
   "items": [
    {
     "t": "und",
     "icon": "plus",
     "p": "Gleiches Subjekt, gleiches Hilfsverb: weglassen.",
     "ex": "Ich habe das Bad geputzt und (ich habe) die Fenster geputzt. → Ich habe das Bad und die Fenster geputzt."
    },
    {
     "t": "oder",
     "icon": "split",
     "p": "Gleiche Satzteile werden nur einmal genannt.",
     "ex": "Wir treffen uns am Bahnhof oder (wir treffen uns) im Café."
    },
    {
     "t": "aber / sondern",
     "icon": "arrow-left-right",
     "p": "Auch hier kann man kürzen.",
     "ex": "Das Zimmer ist klein, aber (es ist) hell. – Er spielt nicht Gitarre, sondern (er spielt) Bass."
    },
    {
     "t": "nicht bei denn",
     "k": "a",
     "icon": "ban",
     "p": "Nach denn steht immer ein vollständiger Satz mit Subjekt und Verb.",
     "ex": "Ich gehe früh schlafen, denn {n:ich} {v:bin} müde."
    }
   ]
  },
  {
   "type": "note",
   "title": "Eselsbrücke: aduso",
   "text": "Merk dir das Kunstwort {e:aduso}: aber, denn, und, sondern, oder. Diese fünf Wörter zählen nicht mit – sie stehen auf Position 0. Alle anderen Hauptsatz-Konnektoren besetzen Position 1 und schieben das Subjekt hinter das Verb."
  },
  {
   "type": "merk",
   "text": "Nebensatz: Konnektor – Subjekt – … – {v:konjugiertes Verb} am Ende. Adverb-Konnektor (deshalb, trotzdem …): Position 1, dann {v:Verb}, dann Subjekt. aduso: Position 0, dann ein ganz normaler Hauptsatz."
  }
 ],
 "examples": [
  "Wanjiru lernt Spanisch, weil sie im Sommer nach Peru {v:fliegt}.",
  "Der Kurs war ausgebucht, deshalb {v:hat} sie sich online {t:angemeldet}.",
  "Sie hat wenig Zeit, aber jeden Abend {v:übt} sie zehn Minuten.",
  "Sie übt mit einer App und (sie) {v:hört} spanische Podcasts.",
  "Sie hofft, dass sie bald ein Gespräch {v:wird} {t:führen können}."
 ],
 "exercises": [
  {
   "id": "ga2-uwritten",
   "type": "type",
   "title": "Selins erstes Radrennen: Nebensatz nach vorn",
   "instr": "Stelle den Nebensatz an den Anfang. Der Hauptsatz beginnt dann mit dem konjugierten Verb. Achte auf das Komma.",
   "commas": true,
   "source": {
    "chapter": 2,
    "training": 2
   },
   "items": [
    {
     "q": "Selin ist mit dem Rad zur Arbeit gefahren, immer wenn die Sonne schien.",
     "pre": "",
     "end": ".",
     "ok": [
      "Immer wenn die Sonne schien, ist Selin mit dem Rad zur Arbeit gefahren"
     ]
    },
    {
     "q": "Sie hat ihr erstes Rennrad gekauft, als sie 25 Jahre alt war.",
     "pre": "",
     "end": ".",
     "ok": [
      "Als sie 25 Jahre alt war, hat sie ihr erstes Rennrad gekauft"
     ]
    },
    {
     "q": "Sie hat jeden Morgen trainiert, um beim Stadtrennen mitzufahren.",
     "pre": "",
     "end": ".",
     "ok": [
      "Um beim Stadtrennen mitzufahren, hat sie jeden Morgen trainiert"
     ]
    },
    {
     "q": "Sie war sehr nervös, da sie noch nie ein Rennen gefahren war.",
     "pre": "",
     "end": ".",
     "ok": [
      "Da sie noch nie ein Rennen gefahren war, war sie sehr nervös"
     ]
    },
    {
     "q": "Sie konnte ruhiger schlafen, nachdem sie die Strecke einmal abgefahren hatte.",
     "pre": "",
     "end": ".",
     "ok": [
      "Nachdem sie die Strecke einmal abgefahren hatte, konnte sie ruhiger schlafen"
     ]
    },
    {
     "q": "Am Renntag hat sie kaum gefrühstückt, weil sie so aufgeregt war.",
     "pre": "",
     "end": ".",
     "ok": [
      "Weil sie so aufgeregt war, hat sie am Renntag kaum gefrühstückt"
     ]
    },
    {
     "q": "Ihre Familie hat am Straßenrand gejubelt, während sie vorbeigefahren ist.",
     "pre": "",
     "end": ".",
     "ok": [
      "Während sie vorbeigefahren ist, hat ihre Familie am Straßenrand gejubelt"
     ]
    },
    {
     "q": "Sie war glücklich, obwohl sie nur Platz 40 erreicht hat.",
     "pre": "",
     "end": ".",
     "ok": [
      "Obwohl sie nur Platz 40 erreicht hat, war sie glücklich"
     ]
    }
   ]
  },
  {
   "id": "ga2-u1",
   "type": "type",
   "title": "Neu in der WG: weil oder denn",
   "instr": "Schreibe den Satz mit dem Konnektor in Klammern neu. Nach weil steht das Verb am Ende, nach denn auf Position 2.",
   "commas": true,
   "source": {
    "chapter": 2,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Am Anfang war ich in der WG sehr still, weil ich niemanden kannte. (denn)",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Anfang war ich in der WG sehr still, denn ich kannte niemanden"
     ]
    },
    {
     "q": "Ich wollte nicht stören, denn ich wollte erst die Regeln verstehen. (weil)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich wollte nicht stören, weil ich erst die Regeln verstehen wollte"
     ]
    },
    {
     "q": "Am zweiten Tag konnte ich keine Wäsche waschen, weil niemand Lust hatte, mir die Waschmaschine zu zeigen. (denn)",
     "pre": "",
     "end": ".",
     "ok": [
      "Am zweiten Tag konnte ich keine Wäsche waschen, denn niemand hatte Lust, mir die Waschmaschine zu zeigen"
     ]
    },
    {
     "q": "Meine Mitbewohner sind gerade gestresst, denn sie müssen bald ihre Abschlussarbeiten abgeben. (weil)",
     "pre": "",
     "end": ".",
     "ok": [
      "Meine Mitbewohner sind gerade gestresst, weil sie bald ihre Abschlussarbeiten abgeben müssen"
     ]
    },
    {
     "q": "Trotzdem mögen sie mich, denn ich backe am Wochenende Brot und räume die Küche auf. (weil)",
     "pre": "",
     "end": ".",
     "ok": [
      "Trotzdem mögen sie mich, weil ich am Wochenende Brot backe und die Küche aufräume",
      "Trotzdem mögen sie mich, weil ich am Wochenende Brot backe und ich die Küche aufräume"
     ]
    },
    {
     "q": "Nächsten Monat wird es entspannter, weil ich dann endlich mein eigenes Regal aufbauen kann. (denn)",
     "pre": "",
     "end": ".",
     "ok": [
      "Nächsten Monat wird es entspannter, denn ich kann dann endlich mein eigenes Regal aufbauen",
      "Nächsten Monat wird es entspannter, denn dann kann ich endlich mein eigenes Regal aufbauen"
     ]
    }
   ]
  },
  {
   "id": "ga2-u2",
   "type": "type",
   "title": "Ein Gartenfest planen: Sätze verbinden",
   "instr": "Verbinde die beiden Sätze mit dem Konnektor in Klammern zu einem Satz (mit Komma). Ein Konnektor wie deshalb oder sonst steht am Anfang des zweiten Satzes.",
   "commas": true,
   "source": {
    "chapter": 2,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Wir haben im Frühling viel renoviert. Wir hatten noch keine Zeit für ein Fest. (deshalb)",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir haben im Frühling viel renoviert, deshalb hatten wir noch keine Zeit für ein Fest"
     ]
    },
    {
     "q": "Wir müssen die Einladungen bald verschicken. Viele Freunde haben schon andere Pläne. (sonst)",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir müssen die Einladungen bald verschicken, sonst haben viele Freunde schon andere Pläne"
     ]
    },
    {
     "q": "Wir feiern lieber im Garten. Es ist dort gemütlicher als im Gemeinschaftsraum. (weil)",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir feiern lieber im Garten, weil es dort gemütlicher als im Gemeinschaftsraum ist",
      "Wir feiern lieber im Garten, weil es dort gemütlicher ist als im Gemeinschaftsraum"
     ]
    },
    {
     "q": "Ich schneide das Gemüse und höre Radio. Die Kinder dekorieren die Tische. (während)",
     "pre": "",
     "end": ".",
     "ok": [
      "Während die Kinder die Tische dekorieren, schneide ich das Gemüse und höre Radio",
      "Ich schneide das Gemüse und höre Radio, während die Kinder die Tische dekorieren",
      "Während ich das Gemüse schneide und Radio höre, dekorieren die Kinder die Tische",
      "Die Kinder dekorieren die Tische, während ich das Gemüse schneide und Radio höre"
     ]
    },
    {
     "q": "Wir wollen kein Restaurant beauftragen. Wir haben beschlossen, alles selbst zu kochen. (sondern)",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir wollen kein Restaurant beauftragen, sondern haben beschlossen, alles selbst zu kochen",
      "Wir wollen kein Restaurant beauftragen, sondern wir haben beschlossen, alles selbst zu kochen",
      "Wir wollen kein Restaurant beauftragen, sondern haben beschlossen alles selbst zu kochen",
      "Wir wollen kein Restaurant beauftragen, sondern wir haben beschlossen alles selbst zu kochen"
     ]
    },
    {
     "q": "Die ersten Gäste haben geklingelt. Wir öffnen die Getränke und starten die Musik. (sobald)",
     "pre": "",
     "end": ".",
     "ok": [
      "Sobald die ersten Gäste geklingelt haben, öffnen wir die Getränke und starten die Musik",
      "Wir öffnen die Getränke und starten die Musik, sobald die ersten Gäste geklingelt haben"
     ]
    },
    {
     "q": "Der Wetterbericht ist nicht besonders gut. Wir haben zur Sicherheit ein Zelt. (aber)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Wetterbericht ist nicht besonders gut, aber wir haben zur Sicherheit ein Zelt",
      "Der Wetterbericht ist nicht besonders gut, aber zur Sicherheit haben wir ein Zelt"
     ]
    }
   ]
  },
  {
   "id": "ga2-u3",
   "type": "type",
   "title": "Im Kochkurs: Doppeltes streichen",
   "instr": "Lass alles weg, was nach und, oder, aber oder sondern doppelt ist. Schreibe den kürzesten korrekten Satz.",
   "commas": true,
   "source": {
    "chapter": 2,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Ich muss heute Zwiebeln schneiden oder ich muss heute den Teig kneten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich muss heute Zwiebeln schneiden oder den Teig kneten"
     ]
    },
    {
     "q": "Am Montag hat unsere Kursleiterin Brot gebacken und sie hat am Montag Marmelade gekocht.",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Montag hat unsere Kursleiterin Brot gebacken und Marmelade gekocht"
     ]
    },
    {
     "q": "Mein Lieblingsgericht ist Lasagne und mein Lieblingsnachtisch ist Tiramisu.",
     "pre": "",
     "end": ".",
     "ok": [
      "Mein Lieblingsgericht ist Lasagne und mein Lieblingsnachtisch Tiramisu",
      "Mein Lieblingsgericht ist Lasagne, und mein Lieblingsnachtisch Tiramisu"
     ]
    },
    {
     "q": "Ich möchte mit dem Kurs am Dienstag oder mit dem Kurs am Donnerstag weitermachen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich möchte mit dem Kurs am Dienstag oder am Donnerstag weitermachen",
      "Ich möchte mit dem Kurs am Dienstag oder Donnerstag weitermachen"
     ]
    },
    {
     "q": "Mein Mann will nicht nur Nudeln selbst machen, sondern er will auch Brot selbst machen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Mein Mann will nicht nur Nudeln selbst machen, sondern auch Brot",
      "Mein Mann will nicht nur Nudeln, sondern auch Brot selbst machen"
     ]
    },
    {
     "q": "Der Kurs ist ziemlich teuer, aber der Kurs ist sehr lehrreich.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Kurs ist ziemlich teuer, aber sehr lehrreich"
     ]
    }
   ]
  },
  {
   "id": "ga2-u4",
   "type": "type",
   "title": "Ein Text über das Tanzen: zwölf Fehler",
   "instr": "In jedem Satz steht ein Wort an der falschen Stelle. Korrigiere die Wortstellung, sonst änderst du nichts.",
   "commas": true,
   "source": {
    "chapter": 2,
    "exercise": "4"
   },
   "before": {
    "type": "note",
    "title": "Worum es geht",
    "text": "Ein kurzer Sachtext über das Tanzen, Satz für Satz. Achte auf aduso, auf Adverbien wie deshalb und auf das Verb im Nebensatz."
   },
   "items": [
    {
     "q": "Tanzschritte kann man üben, aber ist das Gefühl für den Rhythmus oft angeboren.",
     "pre": "",
     "end": ".",
     "ok": [
      "Tanzschritte kann man üben, aber das Gefühl für den Rhythmus ist oft angeboren"
     ]
    },
    {
     "q": "Wenn eine bekannte Melodie läuft, wir wippen sofort mit den Füßen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn eine bekannte Melodie läuft, wippen wir sofort mit den Füßen"
     ]
    },
    {
     "q": "Viele Menschen wollen das richtig lernen. Deshalb sie besuchen einen Tanzkurs.",
     "pre": "Viele Menschen wollen das richtig lernen.",
     "end": ".",
     "ok": [
      "Deshalb besuchen sie einen Tanzkurs"
     ]
    },
    {
     "q": "Manche tanzen Salsa, andere lernen Tango oder üben sie Hip-Hop im Wohnzimmer.",
     "pre": "",
     "end": ".",
     "ok": [
      "Manche tanzen Salsa, andere lernen Tango oder sie üben Hip-Hop im Wohnzimmer",
      "Manche tanzen Salsa, andere lernen Tango oder üben Hip-Hop im Wohnzimmer"
     ]
    },
    {
     "q": "Forscher fragen sich, warum macht uns Tanzen so glücklich.",
     "pre": "",
     "end": ".",
     "ok": [
      "Forscher fragen sich, warum uns Tanzen so glücklich macht",
      "Forscher fragen sich, warum Tanzen uns so glücklich macht"
     ]
    },
    {
     "q": "Das ist eine Frage, die untersuchen Sportmediziner seit Jahren.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das ist eine Frage, die Sportmediziner seit Jahren untersuchen"
     ]
    },
    {
     "q": "Klar ist, dass in jedem Land Tänze es gibt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Klar ist, dass es in jedem Land Tänze gibt"
     ]
    },
    {
     "q": "Archäologen glauben, dass die ersten Tänze sind sehr alt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Archäologen glauben, dass die ersten Tänze sehr alt sind"
     ]
    },
    {
     "q": "Schon in der Steinzeit haben Menschen getanzt, was zeigen alte Höhlenbilder.",
     "pre": "",
     "end": ".",
     "ok": [
      "Schon in der Steinzeit haben Menschen getanzt, was alte Höhlenbilder zeigen"
     ]
    },
    {
     "q": "Man vermutet, dass sich der Tanz hat aus alten Ritualen entwickelt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Man vermutet, dass sich der Tanz aus alten Ritualen entwickelt hat",
      "Man vermutet, dass der Tanz sich aus alten Ritualen entwickelt hat"
     ]
    },
    {
     "q": "Viele trotzdem trauen sich nicht auf die Tanzfläche.",
     "pre": "",
     "end": ".",
     "ok": [
      "Viele trauen sich trotzdem nicht auf die Tanzfläche",
      "Trotzdem trauen sich viele nicht auf die Tanzfläche"
     ]
    },
    {
     "q": "Ein Rhythmus, der die eine Person sofort mitreißt, eine andere Person langweilt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ein Rhythmus, der die eine Person sofort mitreißt, langweilt eine andere Person"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Erst der Nebensatz, dann das Verb",
  "intro": "Bilde aus den zwei Teilen einen Satz. Beginne mit dem Nebensatz – der Hauptsatz startet dann mit dem Verb.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "e",
      "link",
      "weil"
     ],
     [
      "x",
      "cloud-rain",
      "es regnet"
     ],
     [
      "x",
      "house",
      "wir spielen drinnen"
     ]
    ],
    "say": "Weil es regnet, {v:spielen} wir drinnen."
   },
   {
    "cue": [
     [
      "e",
      "link",
      "als"
     ],
     [
      "x",
      "baby",
      "ich war klein"
     ],
     [
      "x",
      "tree-pine",
      "ich wohnte auf dem Land"
     ]
    ],
    "say": "Als ich klein war, {v:wohnte} ich auf dem Land."
   },
   {
    "cue": [
     [
      "e",
      "link",
      "obwohl"
     ],
     [
      "x",
      "thermometer-snowflake",
      "es ist kalt"
     ],
     [
      "x",
      "waves",
      "Kato geht schwimmen"
     ]
    ],
    "say": "Obwohl es kalt ist, {v:geht} Kato schwimmen."
   },
   {
    "cue": [
     [
      "e",
      "link",
      "nachdem"
     ],
     [
      "x",
      "utensils",
      "wir haben gegessen"
     ],
     [
      "x",
      "footprints",
      "wir machen einen Spaziergang"
     ]
    ],
    "say": "Nachdem wir gegessen haben, {v:machen} wir einen Spaziergang."
   },
   {
    "cue": [
     [
      "e",
      "link",
      "um … zu"
     ],
     [
      "x",
      "train-front",
      "den Zug erreichen"
     ],
     [
      "x",
      "timer",
      "Lena steht früh auf"
     ]
    ],
    "say": "Um den Zug zu erreichen, {v:steht} Lena früh {t:auf}."
   },
   {
    "cue": [
     [
      "e",
      "link",
      "während"
     ],
     [
      "x",
      "phone",
      "ich telefoniere"
     ],
     [
      "x",
      "chef-hat",
      "mein Bruder kocht"
     ]
    ],
    "say": "Während ich telefoniere, {v:kocht} mein Bruder."
   },
   {
    "cue": [
     [
      "e",
      "link",
      "wenn"
     ],
     [
      "x",
      "mail",
      "die Antwort kommt"
     ],
     [
      "x",
      "bell",
      "ich sage dir Bescheid"
     ]
    ],
    "say": "Wenn die Antwort kommt, {v:sage} ich dir Bescheid."
   },
   {
    "cue": [
     [
      "e",
      "link",
      "da"
     ],
     [
      "x",
      "store",
      "der Laden hat zu"
     ],
     [
      "x",
      "shopping-cart",
      "wir kaufen morgen ein"
     ]
    ],
    "say": "Da der Laden zu hat, {v:kaufen} wir morgen {t:ein}."
   },
   {
    "cue": [
     [
      "e",
      "link",
      "sobald"
     ],
     [
      "x",
      "sun",
      "es wird hell"
     ],
     [
      "x",
      "mountain",
      "wir wandern los"
     ]
    ],
    "say": "Sobald es hell wird, {v:wandern} wir {t:los}."
   }
  ]
 },
 "source": {
  "chapter": 2,
  "partners": []
 },
 "exercisePaging": true
});
