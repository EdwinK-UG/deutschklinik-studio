/* Kapitel 71 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 160,
 "level": "B2",
 "group": "Nebensätze",
 "title": "Relativsätze mit dessen und deren",
 "kicker": "Der Nachbar, dessen Papagei pfeift",
 "intro": "Mit dessen und deren sagst du in einem Relativsatz, wem etwas gehört oder zu wem etwas gehört. Das Nomen danach kommt ohne Artikel, kann aber jeden Kasus haben.",
 "hero": "Der Nachbar, dessen Papagei jeden Morgen pfeift, schläft selbst bis zehn.",
 "scene": {
  "kind": "valency",
  "bubble": "Der Nachbar, *dessen* Papagei morgens pfeift.",
  "label": "dessen zeigt auf den Besitzer, den Nachbarn.",
  "alt": "Ein Pfeil verbindet den Nachbarn mit dessen Papagei: Das Genitivpronomen richtet sich nach dem Besitzer.",
  "verb": "gehört zu",
  "roles": [
   {
    "case": "G",
    "text": "dessen Papagei"
   }
  ]
 },
 "understand": [
  {
   "type": "cards",
   "title": "Aus sein und ihr wird dessen und deren",
   "items": [
    {
     "t": "Besitzer maskulin oder neutral",
     "k": "n",
     "icon": "user-round",
     "s": "sein … → dessen …",
     "p": "Der Nachbar hat einen Papagei. Sein Papagei pfeift. → der Nachbar, dessen Papagei pfeift",
     "ex": "das Kind, {e:dessen} Fahrrad im Hof steht"
    },
    {
     "t": "Besitzerin feminin oder Plural",
     "k": "d",
     "icon": "users-round",
     "s": "ihr … → deren …",
     "p": "Die Ärztin hat eine Praxis. Ihre Praxis ist neu. → die Ärztin, deren Praxis neu ist",
     "ex": "die Gäste, {e:deren} Koffer noch im Auto liegen"
    },
    {
     "t": "Der Besitz zählt nicht",
     "k": "a",
     "icon": "scale",
     "s": "Genus vom Bezugswort",
     "p": "Ob das Nomen danach maskulin, feminin oder Plural ist, ändert dessen/deren nicht. Nur der Besitzer links vom Komma entscheidet.",
     "ex": "die Lehrerin, {e:deren} Sohn … / der Lehrer, {e:dessen} Tochter …"
    }
   ]
  },
  {
   "type": "grid",
   "title": "Die Genitivformen",
   "head": [
    "",
    "maskulin",
    "neutral",
    "feminin",
    "Plural"
   ],
   "rows": [
    [
     "Genitiv",
     "dessen",
     "dessen",
     "deren",
     "deren"
    ]
   ],
   "foot": "Es gibt nur zwei Formen. Achtung: Das Wort danach bekommt keinen Artikel – der Maler, dessen Bilder … (nicht: dessen die Bilder)."
  },
  {
   "type": "grid",
   "title": "Das Nomen danach hat seinen eigenen Kasus",
   "head": [
    "Was den Kasus bestimmt",
    "Beispiel"
   ],
   "rows": [
    [
     "über + Akkusativ",
     "der Autor, über dessen {a:neuen Roman} alle reden"
    ],
    [
     "bei + Dativ",
     "die Familie, bei deren {d:ältester Tochter} ich wohne"
    ],
    [
     "kennen + Akkusativ",
     "der Maler, dessen {a:frühe Bilder} du sicher kennst"
    ],
    [
     "vertrauen + Dativ",
     "die Firma, deren {d:erfahrenen Mitarbeitern} wir vertrauen"
    ],
    [
     "Subjekt → Nominativ",
     "das Dorf, dessen {n:alte Kirche} renoviert wird"
    ]
   ],
   "foot": "dessen und deren bleiben immer gleich. Kasus zeigen nur das Nomen und sein Adjektiv – je nachdem, was die Präposition oder das Verb im Relativsatz verlangen.",
   "scene": {
    "kind": "valency",
    "bubble": "die Familie, *bei deren* Tochter ich wohne",
    "label": "bei verlangt den Dativ für Tochter, deren bleibt gleich.",
    "alt": "Die Präposition bei zeigt auf deren Tochter im Dativ.",
    "verb": "wohnen bei",
    "roles": [
     {
      "case": "P",
      "text": "bei"
     },
     {
      "case": "G",
      "text": "deren"
     },
     {
      "case": "D",
      "text": "ältester Tochter"
     }
    ]
   }
  },
  {
   "type": "note",
   "title": "Adjektive nach dessen und deren",
   "text": "Weil vor dem Nomen kein Artikel steht, zeigt das Adjektiv selbst den Kasus – mit denselben Endungen wie ganz ohne Artikel: dessen neu{e:er} Roman (Nominativ), über dessen neu{e:en} Roman (Akkusativ), bei deren ältest{e:er} Tochter (Dativ feminin), mit dessen klein{e:em} Sohn (Dativ maskulin), mit deren erfahren{e:en} Mitarbeiter{e:n} (Dativ Plural, auch das Nomen bekommt -n)."
  },
  {
   "type": "merk",
   "text": "Wer besitzt? → dessen (maskulin/neutral) oder deren (feminin/Plural). Was folgt? → Nomen ohne Artikel, Kasus aus dem Relativsatz."
  }
 ],
 "examples": [
  "Der Nachbar, {e:dessen} Papagei jeden Morgen pfeift, schläft selbst bis zehn.",
  "Die Sängerin, {e:deren} Stimme alle lieben, gibt heute ihr letztes Konzert.",
  "Das Hotel, in {e:dessen} {d:kleinem Garten} wir frühstückten, gehört einer Familie aus Graz.",
  "Die Kinder, {e:deren} {a:Fahrräder} ich repariert habe, bringen mir Kekse.",
  "Wir besuchen eine Kollegin, mit {e:deren} {d:älterem Bruder} ich zur Schule gegangen bin."
 ],
 "exercises": [
  {
   "id": "ga71-u1-1",
   "type": "fill",
   "title": "Leute aus unserem Haus · der Hausmeister",
   "instr": "Ergänze dessen oder deren.",
   "source": {
    "chapter": 71,
    "exercise": "1"
   },
   "items": [
    "Der Hausmeister, [[dessen]] Werkstatt im Keller liegt, geht nächstes Jahr in Rente.",
    "Der Hausmeister, [[dessen]] Hund jeden Morgen im Hof bellt, geht nächstes Jahr in Rente.",
    "Der Hausmeister, [[dessen]] Frau den Garten pflegt, geht nächstes Jahr in Rente.",
    "Der Hausmeister, [[dessen]] Kinder längst ausgezogen sind, geht nächstes Jahr in Rente."
   ],
   "perGap": true
  },
  {
   "id": "ga71-u1-2",
   "type": "fill",
   "title": "Leute aus unserem Haus · die Frau aus dem dritten Stock",
   "instr": "Ergänze dessen oder deren.",
   "source": {
    "chapter": 71,
    "exercise": "1"
   },
   "items": [
    "Die Frau aus dem dritten Stock, [[deren]] Zwillinge bald in die Schule kommen, sucht eine größere Wohnung.",
    "Die Frau aus dem dritten Stock, [[deren]] Balkon voller Kräuter steht, sucht eine größere Wohnung.",
    "Die Frau aus dem dritten Stock, [[deren]] Mann als Pilot arbeitet, sucht eine größere Wohnung.",
    "Die Frau aus dem dritten Stock, [[deren]] Klavier man im ganzen Haus hört, sucht eine größere Wohnung."
   ],
   "perGap": true
  },
  {
   "id": "ga71-u1-3",
   "type": "fill",
   "title": "Leute aus unserem Haus · das Ehepaar im Erdgeschoss",
   "instr": "Ergänze dessen oder deren.",
   "source": {
    "chapter": 71,
    "exercise": "1"
   },
   "items": [
    "Das Ehepaar im Erdgeschoss, [[dessen]] Enkel oft zu Besuch kommen, feiert morgen goldene Hochzeit.",
    "Das Ehepaar im Erdgeschoss, [[dessen]] Garten der schönste im ganzen Haus ist, feiert morgen goldene Hochzeit.",
    "Das Ehepaar im Erdgeschoss, [[dessen]] Wohnzimmer voller Bücher ist, feiert morgen goldene Hochzeit.",
    "Das Ehepaar im Erdgeschoss, [[dessen]] Katze manchmal bei uns schläft, feiert morgen goldene Hochzeit."
   ],
   "perGap": true
  },
  {
   "id": "ga71-u1-4",
   "type": "fill",
   "title": "Leute aus unserem Haus · die Studenten im Dachgeschoss",
   "instr": "Ergänze dessen oder deren.",
   "source": {
    "chapter": 71,
    "exercise": "1"
   },
   "items": [
    "Die Studenten im Dachgeschoss, [[deren]] Partys manchmal ziemlich laut sind, organisieren im Juni ein Hoffest.",
    "Die Studenten im Dachgeschoss, [[deren]] Fahrräder ständig den Flur blockieren, organisieren im Juni ein Hoffest.",
    "Die Studenten im Dachgeschoss, [[deren]] Vermieter ein Bekannter von mir ist, organisieren im Juni ein Hoffest.",
    "Die Studenten im Dachgeschoss, [[deren]] Küche immer chaotisch aussieht, organisieren im Juni ein Hoffest."
   ],
   "perGap": true
  },
  {
   "id": "ga71-u2",
   "type": "fill",
   "title": "Im Kunstmuseum",
   "instr": "Ergänze dessen oder deren und die fehlenden Endungen.",
   "source": {
    "chapter": 71,
    "exercise": "2"
   },
   "items": [
    "Das ist der Bildhauer, [[dessen]] riesig[[e]] Skulptur vor dem Eingang steht.",
    "Hier hängen die Fotos der Künstlerin, mit [[deren]] jünger[[em]] Bruder ich studiert habe.",
    "Das ist das Museum, [[dessen]] neu[[en]] Direktor ich gestern kennengelernt habe.",
    "Kennst du die Fotografin, mit [[deren]] alt[[en]] Freunde[[n]] wir im Museumscafé saßen?",
    "Das ist der Sammler, aus [[dessen]] privat[[er]] Sammlung die meisten Bilder stammen.",
    "Wir treffen den Architekten, nach [[dessen]] genau[[en]] Pläne[[n]] der neue Flügel gebaut wurde."
   ],
   "perGap": true
  },
  {
   "id": "ga71-u3",
   "type": "type",
   "title": "Urlaub planen",
   "instr": "Verbinde die Sätze mit einem Relativsatz mit dessen oder deren. Der zweite Satz wird zum Relativsatz.",
   "commas": true,
   "source": {
    "chapter": 71,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Wir suchen ein Hotel. Der Pool des Hotels soll beheizt sein.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir suchen ein Hotel, dessen Pool beheizt sein soll."
     ]
    },
    {
     "q": "Ich mag Inseln. Die Strände der Inseln sind nicht überfüllt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich mag Inseln, deren Strände nicht überfüllt sind."
     ]
    },
    {
     "q": "Letzten Sommer wohnten wir bei einer Gastfamilie. Das Haus der Familie stand direkt am Meer.",
     "pre": "",
     "end": ".",
     "ok": [
      "Letzten Sommer wohnten wir bei einer Gastfamilie, deren Haus direkt am Meer stand."
     ]
    },
    {
     "q": "Mein Onkel fährt uns zum Flughafen. Das Auto meines Onkels ist groß genug für alle Koffer.",
     "pre": "",
     "end": ".",
     "ok": [
      "Mein Onkel, dessen Auto groß genug für alle Koffer ist, fährt uns zum Flughafen.",
      "Mein Onkel, dessen Auto für alle Koffer groß genug ist, fährt uns zum Flughafen."
     ]
    },
    {
     "q": "Meine Kollegin will mir ein Reisebüro empfehlen. Die Beratung des Reisebüros ist sehr persönlich.",
     "pre": "",
     "end": ".",
     "ok": [
      "Meine Kollegin will mir ein Reisebüro empfehlen, dessen Beratung sehr persönlich ist.",
      "Meine Kollegin will mir ein Reisebüro, dessen Beratung sehr persönlich ist, empfehlen."
     ]
    },
    {
     "q": "Wir buchen den Flug bei einer Airline. Die Preise der Airline sind fair.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir buchen den Flug bei einer Airline, deren Preise fair sind."
     ]
    }
   ]
  },
  {
   "id": "ga71-u4",
   "type": "type",
   "title": "Im Sportverein",
   "instr": "Verbinde die Sätze. Der zweite Satz wird zum Relativsatz mit dessen/deren, meist mit einer Präposition davor. Setze den Relativsatz direkt hinter das Bezugswort; folgt danach nur noch ein Partizip oder ein Adjektiv, darf er auch ans Satzende rücken.",
   "commas": true,
   "source": {
    "chapter": 71,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Jana kommt heute auch zum Training. Mit ihrem Vater fahre ich jeden Morgen zur Arbeit.",
     "pre": "",
     "end": ".",
     "ok": [
      "Jana, mit deren Vater ich jeden Morgen zur Arbeit fahre, kommt heute auch zum Training."
     ]
    },
    {
     "q": "Heute trainieren wir mit Coach Berger. Von seinen Übungen haben alle am nächsten Tag Muskelkater.",
     "pre": "",
     "end": ".",
     "ok": [
      "Heute trainieren wir mit Coach Berger, von dessen Übungen alle am nächsten Tag Muskelkater haben."
     ]
    },
    {
     "q": "Die Schwimmer beschweren sich, dass das Becken zu kalt ist. Das Training von den Schwimmern beginnt schon um sechs Uhr.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Schwimmer, deren Training schon um sechs Uhr beginnt, beschweren sich, dass das Becken zu kalt ist."
     ]
    },
    {
     "q": "Hast du schon die Fotos vom Turnier gesehen? Über die Organisation des Turniers haben sich viele beschwert.",
     "pre": "",
     "end": "?",
     "ok": [
      "Hast du schon die Fotos vom Turnier gesehen, über dessen Organisation sich viele beschwert haben?",
      "Hast du schon die Fotos vom Turnier gesehen, über dessen Organisation viele sich beschwert haben?",
      "Hast du schon die Fotos vom Turnier, über dessen Organisation sich viele beschwert haben, gesehen?",
      "Hast du schon die Fotos vom Turnier, über dessen Organisation viele sich beschwert haben, gesehen?"
     ]
    },
    {
     "q": "Ich bin meinem Trainer dankbar. Ohne seine Geduld hätte ich den Marathon nie geschafft.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bin meinem Trainer, ohne dessen Geduld ich den Marathon nie geschafft hätte, dankbar.",
      "Ich bin meinem Trainer dankbar, ohne dessen Geduld ich den Marathon nie geschafft hätte."
     ]
    },
    {
     "q": "Frau Yilmaz leitet die Tanzkurse. Über ihre Musikauswahl reden alle.",
     "pre": "",
     "end": ".",
     "ok": [
      "Frau Yilmaz, über deren Musikauswahl alle reden, leitet die Tanzkurse."
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Sprechtraining: dessen oder deren?",
  "intro": "Mach aus zwei Sätzen einen Satz mit dessen oder deren. Sprich laut und vergleiche dann.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das ist mein Nachbar. Sein Hund heißt Bruno."
     ]
    ],
    "say": "Das ist mein Nachbar, {e:dessen} Hund Bruno heißt."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das ist meine Tante. Ihr Café ist am Markt."
     ]
    ],
    "say": "Das ist meine Tante, {e:deren} Café am Markt ist."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das ist das Kind. Sein Drachen hängt im Baum."
     ]
    ],
    "say": "Das ist das Kind, {e:dessen} Drachen im Baum hängt."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das sind die Gäste. Ihre Koffer stehen noch im Flur."
     ]
    ],
    "say": "Das sind die Gäste, {e:deren} Koffer noch im Flur stehen."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das ist der Autor. Ich habe seinen Krimi gelesen."
     ]
    ],
    "say": "Das ist der Autor, {e:dessen} Krimi ich gelesen habe."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das ist die Firma. Ich arbeite mit ihren Technikern."
     ]
    ],
    "say": "Das ist die Firma, mit {e:deren} {d:Technikern} ich arbeite."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das ist der Kollege. Ich wohne in seiner alten Wohnung."
     ]
    ],
    "say": "Das ist der Kollege, in {e:dessen} {d:alter Wohnung} ich wohne."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Das sind die Nachbarn. Ich gieße ihre Blumen."
     ]
    ],
    "say": "Das sind die Nachbarn, {e:deren} {a:Blumen} ich gieße."
   }
  ]
 },
 "source": {
  "chapter": 71,
  "partners": []
 },
 "exercisePaging": true
});
