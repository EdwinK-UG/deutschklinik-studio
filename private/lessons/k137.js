/* Kapitel 48 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 137,
 "level": "B2",
 "group": "Nomen, Artikel und Pronomen",
 "title": "Bestimmt, unbestimmt oder ohne Artikel",
 "kicker": "eine Werkstatt – die Werkstatt – Werkstätten",
 "intro": "Ob du der, ein oder gar keinen Artikel wählst, hängt davon ab, was dein Gegenüber schon weiß. Hier lernst du die Regeln dafür, mit allen Sonderfällen: Namen, Berufe, Stoffe, feste Verbindungen und allgemeine Aussagen.",
 "hero": "Am Dorfrand gibt es eine Werkstatt, und die Werkstatt kennt hier jedes Kind.",
 "scene": {
  "kind": "article",
  "bubble": "Hier ist *eine Werkstatt*. *Die Werkstatt* gehört Wanjiru.",
  "label": "Erst neu, dann bekannt",
  "alt": "Hier ist eine Werkstatt. Die Werkstatt gehört Wanjiru. Erst neu, dann bekannt."
 },
 "understand": [
  {
   "type": "merk",
   "text": "Vor einem deutschen Nomen steht in der Regel ein Begleiter. Beim Artikel hast du drei Möglichkeiten: {e:bestimmt} (der, die, das), {e:unbestimmt} (ein, eine) oder {e:Nullartikel} – dann steht gar kein Artikel."
  },
  {
   "type": "grid",
   "title": "Unbestimmter Artikel: ein, eine – im Plural kein Artikel",
   "head": [
    "Wann?",
    "Beispiel"
   ],
   "rows": [
    [
     "Die Person oder Sache kommt zum ersten Mal vor.",
     "Vor dem Haus parkt {e:ein} Lieferwagen."
    ],
    [
     "allgemeine Aussage über eine Art (generalisierend)",
     "{e:Eine} Katze jagt gern Mäuse."
    ],
    [
     "Plural: Der unbestimmte Artikel fällt weg.",
     "{e:ein} Lieferwagen → zwei Lieferwagen; Katzen jagen gern Mäuse."
    ]
   ],
   "foot": "Ein und eine haben keine Pluralform. Was im Singular unbestimmt ist, steht im Plural einfach ohne Artikel: eine Idee → Ideen.",
   "scene": {
    "kind": "article",
    "bubble": "Vor dem Haus parkt *ein Lieferwagen*.",
    "label": "Etwas Neues kommt ins Bild",
    "alt": "Vor dem Haus parkt ein Lieferwagen. Etwas Neues kommt ins Bild."
   }
  },
  {
   "type": "grid",
   "title": "Bestimmter Artikel: der, die, das",
   "head": [
    "Woher weiß man, wer oder was gemeint ist?",
    "Beispiel"
   ],
   "rows": [
    [
     "Der Text hat es schon genannt.",
     "Vor dem Haus parkt ein Lieferwagen. {e:Der} Lieferwagen ist gelb."
    ],
    [
     "Die Situation zeigt es.",
     "Mach bitte {e:das} Licht aus. (= das Licht in diesem Zimmer)"
    ],
    [
     "Es gibt es nur einmal – auf der Welt oder in diesem Zusammenhang.",
     "{e:der} Mond, {e:die} Bundespräsidentin, {e:das} Rathaus unserer Stadt"
    ],
    [
     "Superlativ",
     "{e:der} höchste Turm der Stadt"
    ],
    [
     "Datum und Ordnungszahl",
     "{e:am} vierten Juli, {e:der} 1. Januar"
    ],
    [
     "Der Satz selbst legt es fest (Relativsatz, Genitiv, Ortsangabe).",
     "{e:Der} Schlüssel, den ich suche, … / {e:die} Tasche mit den Streifen / {e:der} Mann dort drüben"
    ],
    [
     "allgemeine Aussage über eine Art (generalisierend)",
     "{e:Die} Biene ist für die Landwirtschaft unverzichtbar."
    ],
    [
     "Name mit Adjektiv",
     "{e:das} verschneite Innsbruck, {e:die} kleine Amara"
    ]
   ],
   "foot": "Gemeinsam ist allen Fällen: Wer liest oder zuhört, kann eindeutig erkennen, welche Person oder Sache gemeint ist.",
   "scene": {
    "kind": "article",
    "bubble": "*Der Lieferwagen* ist gelb.",
    "label": "Schon bekannt",
    "alt": "Der Lieferwagen ist gelb. Schon bekannt."
   }
  },
  {
   "type": "grid",
   "title": "Nullartikel: gar kein Artikel",
   "head": [
    "Wann?",
    "Beispiel"
   ],
   "rows": [
    [
     "Unzählbares: Stoffe, Gefühle, Abstraktes (in dieser Bedeutung kein Plural)",
     "Mehl, Geduld, Holz, Wasser"
    ],
    [
     "Namen ohne Adjektiv",
     "Kato, Ghana, Hamburg – aber: {e:das} alte Hamburg"
    ],
    [
     "Berufe nach sein und werden",
     "Sie ist Tierärztin. Er wird Koch."
    ],
    [
     "oft nach ohne, mit und zu",
     "ohne Brille, mit Vergnügen, zu Fuß gehen"
    ],
    [
     "feste Verb-Nomen-Verbindungen (Verbgefährten, mehr in Lektion 90)",
     "Rad fahren, Schach spielen, Ski laufen"
    ],
    [
     "manche Funktionsverbgefüge (mehr in Lektion 167 und 479)",
     "Abschied nehmen, Rücksicht nehmen, Bescheid geben"
    ],
    [
     "unbestimmter Plural",
     "Wir brauchen noch Stühle."
    ]
   ],
   "foot": "Das sind Gebrauchsregeln, keine festen Wortlisten: Mit Adjektiv, Relativsatz oder Superlativ bekommt auch ein Name oder ein Stoffwort wieder einen Artikel – der stärkste Kaffee der Stadt, die Geduld, die sie zeigt.",
   "scene": {
    "kind": "coffee",
    "bubble": "Ich trinke gern *Tee*.",
    "label": "Stoffwort ohne Artikel",
    "alt": "Ich trinke gern Tee. Stoffwort ohne Artikel."
   }
  },
  {
   "type": "note",
   "title": "Allgemeine Aussagen: mehrere Artikel möglich",
   "text": "Wenn du über eine ganze Art sprichst, passen der unbestimmte und der bestimmte Artikel, im Plural auch der Nullartikel: Ein Igel hält Winterschlaf. / Der Igel hält Winterschlaf. / Igel halten Winterschlaf. Der bestimmte Artikel betont die Kategorie als Ganzes und ordnet ein: Der Igel gehört zu den Insektenfressern. Wer hat das Telefon erfunden? – hier geht es um das Gerät als Erfindung, nicht um ein einzelnes Telefon."
  },
  {
   "type": "note",
   "title": "Stoff, Portion oder neue Bedeutung",
   "text": "Ein Stoffwort steht ohne Artikel, wenn der Stoff gemeint ist: Ich trinke gern Tee. Meinst du eine Portion oder eine Sorte, geht auch der unbestimmte Artikel: Bringst du mir einen Tee? Manche unzählbaren Wörter bekommen im Plural eine andere Bedeutung: Zeit (Dauer) – Zeiten (Abschnitte, Epochen): in unsicheren Zeiten, zu Zeiten der Postkutsche."
  }
 ],
 "examples": [
  "Gestern hat mir {e:ein} Nachbar geholfen. {e:Der} Nachbar wohnt im Erdgeschoss.",
  "Meine Tante ist Hebamme und arbeitet mit großer Geduld.",
  "{e:Der} längste Tag des Jahres ist {e:der} 21. Juni.",
  "{e:Die} Jacke, die du gestern gekauft hast, steht dir gut.",
  "Wir fahren am Wochenende Rad und nehmen Abschied vom Sommer.",
  "{e:Das} sonnige Lissabon gefällt Selin besser als Hamburg."
 ],
 "exercises": [
  {
   "id": "ga48-u1",
   "type": "choice",
   "title": "Die Werkstatt im Dorf: Regel vorgegeben",
   "instr": "Wähle die passende Form. – bedeutet: kein Artikel. Die Regel steht jeweils in Klammern am Ende.",
   "source": {
    "chapter": 48,
    "exercise": "1"
   },
   "items": [
    "Am Rand unseres Dorfes gibt es ((eine|die|–)) Fahrradwerkstatt. (neu im Text)",
    "((Die|Eine|–)) Werkstatt ist winzig. Ihre Besitzerin erklärt gern, wer ((das|ein|–)) Fahrrad erfunden hat, und sie repariert sogar ((das|ein|–)) älteste Rad ((des|eines|–)) Dorfes. Ihr Laden liegt direkt neben ((der|einer|–)) Dorfkirche. (schon genannt / generalisierend: die Erfindung als Kategorie / Superlativ / gibt es nur einmal / gibt es nur einmal)",
    "((Der|Ein|–)) Junge, der jeden Nachmittag vorbeikommt, hilft ihr an ((der|einer|–)) Werkbank. (klar, welche Person gemeint ist / klar aus der Situation)",
    "Er arbeitet stundenlang ohne ((–|die|eine)) Pause und spielt danach mit ihr ((–|das|ein)) Schach. (nach ohne / feste Verb-Nomen-Verbindung)",
    "((Die|Eine|–)) Besitzerin heißt ((–|die|eine)) Wanjiru, ((der|ein|–)) Junge heißt Kato, und er hat vor ihr ((–|den|einen)) Respekt. (bekannt / Name / bekannt / unzählbar)",
    "((Der|Ein|–)) schüchterne Kato möchte später ((–|der|ein)) Mechaniker werden und lernt schon jetzt mit ((–|der|einer)) Freude. (Name mit Adjektiv / Beruf / nach mit)"
   ],
   "perGap": true
  },
  {
   "id": "ga48-u2a",
   "type": "choice",
   "title": "Im Büro: der, ein oder kein Artikel?",
   "instr": "Lies die Geschichte von Tomasz und wähle die richtige Form. – bedeutet: kein Artikel. Überlege bei jeder Stelle, welche Regel gilt.",
   "source": {
    "chapter": 48,
    "exercise": "2a"
   },
   "items": [
    "((Die|Eine|–)) Kollegin, die mir am Schreibtisch gegenübersitzt, schaltet jeden Morgen ((die|eine|–)) Kaffeemaschine ein.",
    "Danach holt sie ((eine|die|–)) Dose mit ((–|dem|einem)) Obst aus der Tasche.",
    "Sie lebt seit Jahren ohne ((–|den|einen)) Zucker.",
    "Sie ist ((–|die|eine)) Grafikerin und nimmt immer ((–|die|eine)) Rücksicht auf andere.",
    "Ich glaube, sie bewundert ((das|ein|–)) Foto, das über meinem Schreibtisch hängt.",
    "((Das|Ein|–)) Foto zeigt ((den|einen|–)) höchsten Berg Afrikas bei Nacht, darüber leuchtet ((der|ein|–)) Mond.",
    "Immer wenn ((die|eine|–)) Kollegin ((das|ein|–)) Bild betrachtet, scheint sie ((–|die|eine)) Sehnsucht und ((–|das|ein)) Fernweh zu spüren.",
    "Offenbar möchte sie ohne ((–|die|eine)) Begleitung nach ((–|das|ein)) Tansania reisen.",
    "Das wäre ((ein|das|–)) Abenteuer!",
    "Deshalb habe ich ((der|einer|–)) Kollegin erzählt, dass ich ((die|eine|–)) Absicht habe, sie zu begleiten.",
    "Auch ((–|der|ein)) Mehdi aus der Buchhaltung will mitkommen.",
    "((Die|Eine|–)) Antwort, die sie uns gab, war ((eine|die|–)) große Freude für uns.",
    "Sie hat ((den|einen|–)) Berg schon einmal aus der Ferne gesehen und hat bereits ((eine|die|–)) Karte gekauft.",
    "Jetzt brauchen wir nur noch ((–|die|eine)) Geduld.",
    "Am Wochenende kaufe ich mir ((–|die)) neue Wanderschuhe."
   ],
   "perGap": true
  },
  {
   "id": "ga48-u2b-1",
   "type": "select",
   "title": "Im Büro: Regeln 1–7",
   "instr": "Warum steht hier dieser Artikel oder gar keiner? Wähle für jede markierte Stelle aus dem Bürotext die passende Regel.",
   "source": {
    "chapter": 48,
    "exercise": "2b"
   },
   "items": [
    {
     "q": "1 · Die Kollegin, die mir gegenübersitzt",
     "options": [
      "im Satz definiert",
      "zum ersten Mal genannt",
      "Unzählbares"
     ],
     "ok": [
      "im Satz definiert"
     ]
    },
    {
     "q": "2 · die Kaffeemaschine",
     "options": [
      "aus der Situation bekannt",
      "zum ersten Mal genannt",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "aus der Situation bekannt"
     ]
    },
    {
     "q": "3 · eine Dose",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "Superlativ"
     ],
     "ok": [
      "zum ersten Mal genannt"
     ]
    },
    {
     "q": "4 · mit Obst",
     "options": [
      "Unzählbares",
      "zum ersten Mal genannt",
      "im Text vorher genannt"
     ],
     "ok": [
      "Unzählbares"
     ]
    },
    {
     "q": "5 · ohne Zucker",
     "options": [
      "nach ohne / mit / zu",
      "Superlativ",
      "im Text vorher genannt"
     ],
     "ok": [
      "nach ohne / mit / zu"
     ]
    },
    {
     "q": "6 · Sie ist Grafikerin.",
     "options": [
      "Beruf",
      "zum ersten Mal genannt",
      "gibt es nur einmal"
     ],
     "ok": [
      "Beruf"
     ]
    },
    {
     "q": "7 · Rücksicht nehmen",
     "options": [
      "Funktionsverbgefüge",
      "im Text vorher genannt",
      "zum ersten Mal genannt"
     ],
     "ok": [
      "Funktionsverbgefüge"
     ]
    }
   ]
  },
  {
   "id": "ga48-u2b-2",
   "type": "select",
   "title": "Im Büro: Regeln 8–14",
   "instr": "Warum steht hier dieser Artikel oder gar keiner? Wähle für jede markierte Stelle aus dem Bürotext die passende Regel.",
   "source": {
    "chapter": 48,
    "exercise": "2b"
   },
   "items": [
    {
     "q": "8 · das Foto, das über meinem Schreibtisch hängt",
     "options": [
      "im Satz definiert",
      "zum ersten Mal genannt",
      "Unzählbares"
     ],
     "ok": [
      "im Satz definiert"
     ]
    },
    {
     "q": "9 · Das Foto zeigt …",
     "options": [
      "im Text vorher genannt",
      "zum ersten Mal genannt",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "im Text vorher genannt"
     ]
    },
    {
     "q": "10 · den höchsten Berg",
     "options": [
      "Superlativ",
      "zum ersten Mal genannt",
      "Unzählbares"
     ],
     "ok": [
      "Superlativ"
     ]
    },
    {
     "q": "11 · der Mond",
     "options": [
      "gibt es nur einmal",
      "zum ersten Mal genannt",
      "Beruf"
     ],
     "ok": [
      "gibt es nur einmal"
     ]
    },
    {
     "q": "12 · die Kollegin (Satz 7)",
     "options": [
      "im Text vorher genannt",
      "zum ersten Mal genannt",
      "Unzählbares"
     ],
     "ok": [
      "im Text vorher genannt"
     ]
    },
    {
     "q": "13 · das Bild",
     "options": [
      "im Text vorher genannt",
      "zum ersten Mal genannt",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "im Text vorher genannt"
     ]
    },
    {
     "q": "14 · Sehnsucht",
     "options": [
      "Unzählbares",
      "zum ersten Mal genannt",
      "im Text vorher genannt"
     ],
     "ok": [
      "Unzählbares"
     ]
    }
   ]
  },
  {
   "id": "ga48-u2b-3",
   "type": "select",
   "title": "Im Büro: Regeln 15–21",
   "instr": "Warum steht hier dieser Artikel oder gar keiner? Wähle für jede markierte Stelle aus dem Bürotext die passende Regel.",
   "source": {
    "chapter": 48,
    "exercise": "2b"
   },
   "items": [
    {
     "q": "15 · Fernweh",
     "options": [
      "Unzählbares",
      "im Text vorher genannt",
      "Superlativ"
     ],
     "ok": [
      "Unzählbares"
     ]
    },
    {
     "q": "16 · ohne Begleitung",
     "options": [
      "nach ohne / mit / zu",
      "im Text vorher genannt",
      "gibt es nur einmal"
     ],
     "ok": [
      "nach ohne / mit / zu"
     ]
    },
    {
     "q": "17 · nach Tansania",
     "options": [
      "Name ohne Adjektiv",
      "Unzählbares",
      "im Text vorher genannt"
     ],
     "ok": [
      "Name ohne Adjektiv"
     ]
    },
    {
     "q": "18 · ein Abenteuer",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal"
     ],
     "ok": [
      "zum ersten Mal genannt"
     ]
    },
    {
     "q": "19 · der Kollegin (Satz 10)",
     "options": [
      "im Text vorher genannt",
      "zum ersten Mal genannt",
      "Unzählbares"
     ],
     "ok": [
      "im Text vorher genannt"
     ]
    },
    {
     "q": "20 · die Absicht, sie zu begleiten",
     "options": [
      "im Satz definiert",
      "zum ersten Mal genannt",
      "Unzählbares"
     ],
     "ok": [
      "im Satz definiert"
     ]
    },
    {
     "q": "21 · Mehdi",
     "options": [
      "Name ohne Adjektiv",
      "zum ersten Mal genannt",
      "gibt es nur einmal"
     ],
     "ok": [
      "Name ohne Adjektiv"
     ]
    }
   ]
  },
  {
   "id": "ga48-u2b-4",
   "type": "select",
   "title": "Im Büro: Regeln 22–27",
   "instr": "Warum steht hier dieser Artikel oder gar keiner? Wähle für jede markierte Stelle aus dem Bürotext die passende Regel.",
   "source": {
    "chapter": 48,
    "exercise": "2b"
   },
   "items": [
    {
     "q": "22 · Die Antwort, die sie uns gab",
     "options": [
      "im Satz definiert",
      "zum ersten Mal genannt",
      "Unzählbares"
     ],
     "ok": [
      "im Satz definiert"
     ]
    },
    {
     "q": "23 · eine große Freude",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "Superlativ"
     ],
     "ok": [
      "zum ersten Mal genannt"
     ]
    },
    {
     "q": "24 · den Berg (Satz 13)",
     "options": [
      "im Text vorher genannt",
      "zum ersten Mal genannt",
      "Unzählbares"
     ],
     "ok": [
      "im Text vorher genannt"
     ]
    },
    {
     "q": "25 · eine Karte",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal"
     ],
     "ok": [
      "zum ersten Mal genannt"
     ]
    },
    {
     "q": "26 · Geduld",
     "options": [
      "Unzählbares",
      "zum ersten Mal genannt",
      "Superlativ"
     ],
     "ok": [
      "Unzählbares"
     ]
    },
    {
     "q": "27 · Wanderschuhe",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal"
     ],
     "ok": [
      "zum ersten Mal genannt"
     ]
    }
   ]
  },
  {
   "id": "ga48-u3-1",
   "type": "select",
   "title": "Stadtlauf: Regeln 1–6",
   "instr": "Lies die Meldung. Welche Regel erklärt den markierten Artikel (∅ = kein Artikel)? Wähle für jede Nummer eine Regel.",
   "before": {
    "type": "note",
    "title": "Stadtlauf in Graz",
    "text": "Der¹ Bürgermeister hat gestern verkündet, dass der² Stadtlauf, den die Stadt seit zwanzig Jahren veranstaltet, am³ 12. Oktober wieder durch die Altstadt von ∅⁴ Graz führt. Erstmals ist auch ein⁵ Profiteam aus ∅⁶ Kenia dabei. Das⁷ Team möchte den⁸ Rekord brechen, der seit 2009 besteht. Gestartet wird um sieben Uhr, kurz nachdem die⁹ Sonne am¹⁰ Himmel erschienen ist. Die¹¹ Strecke, die man im Frühjahr neu geplant hat, ist flacher als früher. An jeder Verpflegungsstation gibt es ∅¹² Wasser, und wer ins Ziel kommt, bekommt eine¹³ Medaille. Danach feiert die Stadt ein¹⁴ Fest im Volksgarten. Das¹⁵ Fest dauert bis zum¹⁶ 13. Oktober. Die¹⁷ Polizei sperrt dafür den Platz vor dem¹⁸ Rathaus. Durch den Abend führt ∅¹⁹ Selin Aydın, und es gibt ∅²⁰ Musik, bis der²¹ Mond über den Dächern steht. Die²² Läuferinnen und Läufer, die sich noch nicht angemeldet haben, können das bis Freitag online tun. Die²³ Strecke ist übrigens auch für Rollstühle geeignet."
   },
   "source": {
    "chapter": 48,
    "exercise": "3"
   },
   "items": [
    {
     "q": "1 · Der Bürgermeister",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "gibt es nur einmal"
     ]
    },
    {
     "q": "2 · der Stadtlauf, den die Stadt seit zwanzig Jahren veranstaltet",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "im Satz definiert"
     ]
    },
    {
     "q": "3 · am 12. Oktober",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "Datum"
     ]
    },
    {
     "q": "4 · (von) Graz",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "Name ohne Adjektiv"
     ]
    },
    {
     "q": "5 · ein Profiteam",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "zum ersten Mal genannt"
     ]
    },
    {
     "q": "6 · (aus) Kenia",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "Name ohne Adjektiv"
     ]
    }
   ]
  },
  {
   "id": "ga48-u3-2",
   "type": "select",
   "title": "Stadtlauf: Regeln 7–12",
   "instr": "Lies die Meldung. Welche Regel erklärt den markierten Artikel (∅ = kein Artikel)? Wähle für jede Nummer eine Regel.",
   "before": {
    "type": "note",
    "title": "Stadtlauf in Graz",
    "text": "Der¹ Bürgermeister hat gestern verkündet, dass der² Stadtlauf, den die Stadt seit zwanzig Jahren veranstaltet, am³ 12. Oktober wieder durch die Altstadt von ∅⁴ Graz führt. Erstmals ist auch ein⁵ Profiteam aus ∅⁶ Kenia dabei. Das⁷ Team möchte den⁸ Rekord brechen, der seit 2009 besteht. Gestartet wird um sieben Uhr, kurz nachdem die⁹ Sonne am¹⁰ Himmel erschienen ist. Die¹¹ Strecke, die man im Frühjahr neu geplant hat, ist flacher als früher. An jeder Verpflegungsstation gibt es ∅¹² Wasser, und wer ins Ziel kommt, bekommt eine¹³ Medaille. Danach feiert die Stadt ein¹⁴ Fest im Volksgarten. Das¹⁵ Fest dauert bis zum¹⁶ 13. Oktober. Die¹⁷ Polizei sperrt dafür den Platz vor dem¹⁸ Rathaus. Durch den Abend führt ∅¹⁹ Selin Aydın, und es gibt ∅²⁰ Musik, bis der²¹ Mond über den Dächern steht. Die²² Läuferinnen und Läufer, die sich noch nicht angemeldet haben, können das bis Freitag online tun. Die²³ Strecke ist übrigens auch für Rollstühle geeignet."
   },
   "source": {
    "chapter": 48,
    "exercise": "3"
   },
   "items": [
    {
     "q": "7 · Das Team",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "im Text vorher genannt"
     ]
    },
    {
     "q": "8 · den Rekord, der seit 2009 besteht",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "im Satz definiert"
     ]
    },
    {
     "q": "9 · die Sonne",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "gibt es nur einmal"
     ]
    },
    {
     "q": "10 · am Himmel",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "gibt es nur einmal"
     ]
    },
    {
     "q": "11 · Die Strecke, die man im Frühjahr neu geplant hat",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "im Satz definiert"
     ]
    },
    {
     "q": "12 · (es gibt) Wasser",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "Unzählbares"
     ]
    }
   ]
  },
  {
   "id": "ga48-u3-3",
   "type": "select",
   "title": "Stadtlauf: Regeln 13–18",
   "instr": "Lies die Meldung. Welche Regel erklärt den markierten Artikel (∅ = kein Artikel)? Wähle für jede Nummer eine Regel.",
   "before": {
    "type": "note",
    "title": "Stadtlauf in Graz",
    "text": "Der¹ Bürgermeister hat gestern verkündet, dass der² Stadtlauf, den die Stadt seit zwanzig Jahren veranstaltet, am³ 12. Oktober wieder durch die Altstadt von ∅⁴ Graz führt. Erstmals ist auch ein⁵ Profiteam aus ∅⁶ Kenia dabei. Das⁷ Team möchte den⁸ Rekord brechen, der seit 2009 besteht. Gestartet wird um sieben Uhr, kurz nachdem die⁹ Sonne am¹⁰ Himmel erschienen ist. Die¹¹ Strecke, die man im Frühjahr neu geplant hat, ist flacher als früher. An jeder Verpflegungsstation gibt es ∅¹² Wasser, und wer ins Ziel kommt, bekommt eine¹³ Medaille. Danach feiert die Stadt ein¹⁴ Fest im Volksgarten. Das¹⁵ Fest dauert bis zum¹⁶ 13. Oktober. Die¹⁷ Polizei sperrt dafür den Platz vor dem¹⁸ Rathaus. Durch den Abend führt ∅¹⁹ Selin Aydın, und es gibt ∅²⁰ Musik, bis der²¹ Mond über den Dächern steht. Die²² Läuferinnen und Läufer, die sich noch nicht angemeldet haben, können das bis Freitag online tun. Die²³ Strecke ist übrigens auch für Rollstühle geeignet."
   },
   "source": {
    "chapter": 48,
    "exercise": "3"
   },
   "items": [
    {
     "q": "13 · eine Medaille",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "zum ersten Mal genannt"
     ]
    },
    {
     "q": "14 · ein Fest",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "zum ersten Mal genannt"
     ]
    },
    {
     "q": "15 · Das Fest",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "im Text vorher genannt"
     ]
    },
    {
     "q": "16 · bis zum 13. Oktober",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "Datum"
     ]
    },
    {
     "q": "17 · Die Polizei",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "gibt es nur einmal"
     ]
    },
    {
     "q": "18 · vor dem Rathaus",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "gibt es nur einmal"
     ]
    }
   ]
  },
  {
   "id": "ga48-u3-4",
   "type": "select",
   "title": "Stadtlauf: Regeln 19–23",
   "instr": "Lies die Meldung. Welche Regel erklärt den markierten Artikel (∅ = kein Artikel)? Wähle für jede Nummer eine Regel.",
   "before": {
    "type": "note",
    "title": "Stadtlauf in Graz",
    "text": "Der¹ Bürgermeister hat gestern verkündet, dass der² Stadtlauf, den die Stadt seit zwanzig Jahren veranstaltet, am³ 12. Oktober wieder durch die Altstadt von ∅⁴ Graz führt. Erstmals ist auch ein⁵ Profiteam aus ∅⁶ Kenia dabei. Das⁷ Team möchte den⁸ Rekord brechen, der seit 2009 besteht. Gestartet wird um sieben Uhr, kurz nachdem die⁹ Sonne am¹⁰ Himmel erschienen ist. Die¹¹ Strecke, die man im Frühjahr neu geplant hat, ist flacher als früher. An jeder Verpflegungsstation gibt es ∅¹² Wasser, und wer ins Ziel kommt, bekommt eine¹³ Medaille. Danach feiert die Stadt ein¹⁴ Fest im Volksgarten. Das¹⁵ Fest dauert bis zum¹⁶ 13. Oktober. Die¹⁷ Polizei sperrt dafür den Platz vor dem¹⁸ Rathaus. Durch den Abend führt ∅¹⁹ Selin Aydın, und es gibt ∅²⁰ Musik, bis der²¹ Mond über den Dächern steht. Die²² Läuferinnen und Läufer, die sich noch nicht angemeldet haben, können das bis Freitag online tun. Die²³ Strecke ist übrigens auch für Rollstühle geeignet."
   },
   "source": {
    "chapter": 48,
    "exercise": "3"
   },
   "items": [
    {
     "q": "19 · Selin Aydın",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "Name ohne Adjektiv"
     ]
    },
    {
     "q": "20 · (es gibt) Musik",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "Unzählbares"
     ]
    },
    {
     "q": "21 · der Mond",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "gibt es nur einmal"
     ]
    },
    {
     "q": "22 · Die Läuferinnen und Läufer, die sich noch nicht angemeldet haben",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "im Satz definiert"
     ]
    },
    {
     "q": "23 · Die Strecke (letzter Satz)",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal",
      "Datum",
      "im Satz definiert",
      "Unzählbares",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "im Text vorher genannt"
     ]
    }
   ]
  },
  {
   "id": "ga48-u4a",
   "type": "fill",
   "title": "Panne im Konzertsaal: Artikel einsetzen",
   "instr": "Ergänze den bestimmten oder unbestimmten Artikel in der richtigen Form. Wenn kein Artikel stehen darf, schreibe – (oder -). Die Geschichte wird zum ersten Mal erzählt: Was neu vorkommt, kennt der Leser noch nicht.",
   "source": {
    "chapter": 48,
    "exercise": "4a"
   },
   "items": [
    "[[Eine]] junge Geigerin hat neulich [[einen]] ziemlich peinlichen Abend erlebt.",
    "[[Die]] Geigerin sollte bei [[der]] Eröffnung [[eines]] Festivals spielen und hatte deshalb [[–|-|0]] Lampenfieber.",
    "Als sie zusammen mit [[dem]] Bürgermeister auf [[die]] Bühne trat, riss [[eine]] Saite.",
    "[[Das]] Publikum hielt den Atem an.",
    "Nur [[der]] Pianist, der neben ihr saß, blieb ruhig und spielte ohne [[–|-|0]] Pause weiter.",
    "Währenddessen wechselte [[die]] Geigerin die Saite, und [[der]] Bürgermeister erzählte [[einen]] Witz.",
    "[[Der]] ganze Saal lachte, und am Ende bekam die junge Frau [[den]] lautesten Applaus [[des]] ganzen Abends.",
    "Solche Pannen passieren auch [[–|-|0]] Profis öfter, als man denkt."
   ],
   "perGap": true
  },
  {
   "id": "ga48-u4b-1",
   "type": "select",
   "title": "Panne im Konzertsaal: Regeln 1–7",
   "instr": "Welche Regel erklärt deine Wahl in der Geschichte aus dem Konzertsaal? Wähle für jede Stelle eine Regel.",
   "source": {
    "chapter": 48,
    "exercise": "4b"
   },
   "items": [
    {
     "q": "1 · Eine junge Geigerin",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal"
     ],
     "ok": [
      "zum ersten Mal genannt"
     ]
    },
    {
     "q": "2 · einen peinlichen Abend",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "Superlativ"
     ],
     "ok": [
      "zum ersten Mal genannt"
     ]
    },
    {
     "q": "3 · Die Geigerin (Satz 2)",
     "options": [
      "im Text vorher genannt",
      "zum ersten Mal genannt",
      "Unzählbares"
     ],
     "ok": [
      "im Text vorher genannt"
     ]
    },
    {
     "q": "4 · bei der Eröffnung eines Festivals",
     "options": [
      "im Satz definiert",
      "zum ersten Mal genannt",
      "Unzählbares"
     ],
     "ok": [
      "im Satz definiert"
     ]
    },
    {
     "q": "5 · eines Festivals",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal"
     ],
     "ok": [
      "zum ersten Mal genannt"
     ]
    },
    {
     "q": "6 · Lampenfieber",
     "options": [
      "Unzählbares",
      "zum ersten Mal genannt",
      "im Text vorher genannt"
     ],
     "ok": [
      "Unzählbares"
     ]
    },
    {
     "q": "7 · mit dem Bürgermeister",
     "options": [
      "gibt es nur einmal",
      "zum ersten Mal genannt",
      "Unzählbares"
     ],
     "ok": [
      "gibt es nur einmal"
     ]
    }
   ]
  },
  {
   "id": "ga48-u4b-2",
   "type": "select",
   "title": "Panne im Konzertsaal: Regeln 8–14",
   "instr": "Welche Regel erklärt deine Wahl in der Geschichte aus dem Konzertsaal? Wähle für jede Stelle eine Regel.",
   "source": {
    "chapter": 48,
    "exercise": "4b"
   },
   "items": [
    {
     "q": "8 · auf die Bühne",
     "options": [
      "aus der Situation bekannt",
      "zum ersten Mal genannt",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "aus der Situation bekannt"
     ]
    },
    {
     "q": "9 · eine Saite",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "gibt es nur einmal"
     ],
     "ok": [
      "zum ersten Mal genannt"
     ]
    },
    {
     "q": "10 · Das Publikum",
     "options": [
      "aus der Situation bekannt",
      "zum ersten Mal genannt",
      "Unzählbares"
     ],
     "ok": [
      "aus der Situation bekannt"
     ]
    },
    {
     "q": "11 · der Pianist, der neben ihr saß",
     "options": [
      "im Satz definiert",
      "zum ersten Mal genannt",
      "Unzählbares"
     ],
     "ok": [
      "im Satz definiert"
     ]
    },
    {
     "q": "12 · ohne Pause",
     "options": [
      "nach ohne / mit / zu",
      "im Text vorher genannt",
      "gibt es nur einmal"
     ],
     "ok": [
      "nach ohne / mit / zu"
     ]
    },
    {
     "q": "13 · die Geigerin (Satz 6)",
     "options": [
      "im Text vorher genannt",
      "zum ersten Mal genannt",
      "Unzählbares"
     ],
     "ok": [
      "im Text vorher genannt"
     ]
    },
    {
     "q": "14 · der Bürgermeister (Satz 6)",
     "options": [
      "im Text vorher genannt",
      "zum ersten Mal genannt",
      "Unzählbares"
     ],
     "ok": [
      "im Text vorher genannt"
     ]
    }
   ]
  },
  {
   "id": "ga48-u4b-3",
   "type": "select",
   "title": "Panne im Konzertsaal: Regeln 15–19",
   "instr": "Welche Regel erklärt deine Wahl in der Geschichte aus dem Konzertsaal? Wähle für jede Stelle eine Regel.",
   "source": {
    "chapter": 48,
    "exercise": "4b"
   },
   "items": [
    {
     "q": "15 · einen Witz",
     "options": [
      "zum ersten Mal genannt",
      "im Text vorher genannt",
      "Superlativ"
     ],
     "ok": [
      "zum ersten Mal genannt"
     ]
    },
    {
     "q": "16 · Der ganze Saal",
     "options": [
      "aus der Situation bekannt",
      "zum ersten Mal genannt",
      "Unzählbares"
     ],
     "ok": [
      "aus der Situation bekannt"
     ]
    },
    {
     "q": "17 · den lautesten Applaus",
     "options": [
      "Superlativ",
      "zum ersten Mal genannt",
      "Name ohne Adjektiv"
     ],
     "ok": [
      "Superlativ"
     ]
    },
    {
     "q": "18 · des ganzen Abends",
     "options": [
      "im Text vorher genannt",
      "zum ersten Mal genannt",
      "Unzählbares"
     ],
     "ok": [
      "im Text vorher genannt"
     ]
    },
    {
     "q": "19 · (auch) Profis",
     "options": [
      "generalisierend (Plural)",
      "im Text vorher genannt",
      "gibt es nur einmal"
     ],
     "ok": [
      "generalisierend (Plural)"
     ]
    }
   ]
  },
  {
   "id": "ga48-u5",
   "type": "fill",
   "title": "Eine Lesereihe in Bremen",
   "instr": "Ergänze den bestimmten oder unbestimmten Artikel in der richtigen Form oder schreibe –, wenn kein Artikel stehen darf.",
   "source": {
    "chapter": 48,
    "exercise": "5"
   },
   "items": [
    "In [[–|-|0]] Bremen findet bis Ende Juni [[eine]] Lesereihe über [[die]] kenianische Autorin und Journalistin Wanjiku Mbatia statt.",
    "[[–|-|0]] Lesungen, [[–|-|0]] Gesprächsrunden und [[–|-|0]] Filmabende über [[das]] Werk [[der]] 2019 verstorbenen Schriftstellerin gehören ebenso zum Programm wie [[–|-|0]] Schreibwerkstätten für [[–|-|0]] Jugendliche.",
    "[[Die]] Reihe endet mit [[einem]] Konzert.",
    "[[–|-|0]] Musikerinnen aus [[–|-|0]] Nairobi vertonen dort Gedichte der Autorin."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Sprechen: Welcher Artikel passt?",
  "intro": "Bilde mit den Stichwörtern einen Satz und sprich ihn laut. Die Regel steht links. Kontrolliere dann die Lösung.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "sparkles",
      "zum ersten Mal genannt"
     ],
     [
      "e",
      "",
      "vor der Tür / stehen / Paket"
     ]
    ],
    "say": "Vor der Tür steht {e:ein} Paket."
   },
   {
    "cue": [
     [
      "x",
      "repeat",
      "schon genannt"
     ],
     [
      "e",
      "",
      "Paket / sehr schwer sein"
     ]
    ],
    "say": "{e:Das} Paket ist sehr schwer."
   },
   {
    "cue": [
     [
      "x",
      "sun",
      "gibt es nur einmal"
     ],
     [
      "e",
      "",
      "Sonne / heute / scheinen"
     ]
    ],
    "say": "{e:Die} Sonne scheint heute."
   },
   {
    "cue": [
     [
      "x",
      "briefcase",
      "Beruf"
     ],
     [
      "e",
      "",
      "meine Schwester / Ingenieurin / sein"
     ]
    ],
    "say": "Meine Schwester ist Ingenieurin."
   },
   {
    "cue": [
     [
      "x",
      "trophy",
      "Superlativ"
     ],
     [
      "e",
      "",
      "Nil / lang / Fluss Afrikas"
     ]
    ],
    "say": "Der Nil ist {e:der} längste Fluss Afrikas."
   },
   {
    "cue": [
     [
      "x",
      "droplet",
      "unzählbar"
     ],
     [
      "e",
      "",
      "ich / für den Kuchen / Mehl / brauchen"
     ]
    ],
    "say": "Ich brauche Mehl für den Kuchen."
   },
   {
    "cue": [
     [
      "x",
      "map-pin",
      "Name mit Adjektiv"
     ],
     [
      "e",
      "",
      "sonnig / Lissabon / mir / gefallen"
     ]
    ],
    "say": "{e:Das} sonnige Lissabon gefällt mir."
   },
   {
    "cue": [
     [
      "x",
      "ban",
      "nach ohne"
     ],
     [
      "e",
      "",
      "er / ohne / Schirm / aus dem Haus gehen"
     ]
    ],
    "say": "Er geht ohne Schirm aus dem Haus."
   }
  ]
 },
 "source": {
  "chapter": 48,
  "partners": []
 },
 "exercisePaging": true
});
