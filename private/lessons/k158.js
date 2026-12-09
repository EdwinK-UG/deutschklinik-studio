/* Kapitel 69 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 158,
 "level": "B2",
 "group": "Nebensätze",
 "title": "Ziel, Ersatz und fehlende Folge",
 "kicker": "Sie trainiert, ohne eine Pause zu machen.",
 "intro": "Mit um … zu und damit nennst du ein Ziel, mit anstatt eine Alternative, mit ohne eine Folge, die ausbleibt. Ob Infinitivgruppe oder Nebensatz, hängt davon ab, wer handelt.",
 "hero": "Kato fährt mit dem Rad zur Arbeit, um fit zu bleiben, anstatt im Stau zu stehen.",
 "scene": {
  "kind": "tennis",
  "bubble": "Sie trainiert, *ohne* eine Pause *zu* machen.",
  "label": "Ziel, Ersatz oder fehlende Folge?",
  "alt": "Sie trainiert, ohne eine Pause zu machen. Ziel, Ersatz oder fehlende Folge?"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Infinitivgruppe: dieselbe Person handelt",
   "head": [
    "Bedeutung",
    "Konnektor",
    "Beispiel"
   ],
   "rows": [
    [
     "Ziel, Zweck (final) – enthält wollen/möchten",
     "um … zu",
     "Lena spart, {e:um} ein Motorrad {e:zu} {t:kaufen}. (Sie will eins kaufen.)"
    ],
    [
     "Alternative, Tausch (modal)",
     "anstatt … zu",
     "Lena fährt Rad, {e:anstatt} den Bus {e:zu} {t:nehmen}."
    ],
    [
     "fehlende Folge, fehlender Begleitumstand (modal)",
     "ohne … zu",
     "Lena fährt bei Regen, {e:ohne} nass {e:zu} {t:werden}."
    ]
   ],
   "foot": "Die Infinitivgruppe hat kein eigenes Subjekt: Wer im Hauptsatz handelt, handelt auch hier. zu steht vor dem Infinitiv am Ende, bei trennbaren Verben zwischen Präfix und Stamm: um rechtzeitig {e:anzukommen}. Statt anstatt kannst du auch kurz statt sagen.",
   "scene": {
    "kind": "tennis",
    "bubble": "Sie trainiert, *ohne* eine Pause *zu* machen.",
    "label": "Ziel, Ersatz oder fehlende Folge?",
    "alt": "Sie trainiert, ohne eine Pause zu machen. Ziel, Ersatz oder fehlende Folge?"
   }
  },
  {
   "type": "grid",
   "title": "Nebensatz: eine andere Person handelt",
   "head": [
    "Bedeutung",
    "Konnektor",
    "Beispiel"
   ],
   "rows": [
    [
     "Ziel, Zweck (final) – enthält wollen/möchten/sollen",
     "damit",
     "Lena spart, {e:damit} ihre Tochter studieren {v:kann}."
    ],
    [
     "Alternative, Tausch (modal), oft = damit … nicht",
     "anstatt dass",
     "Lena holt die Kinder ab, {e:anstatt dass} ihr Mann früher Schluss {v:macht}."
    ],
    [
     "fehlende Folge (modal)",
     "ohne dass",
     "Lena verlässt das Haus, {e:ohne dass} die Kinder es {v:merken}."
    ]
   ],
   "foot": "Das konjugierte Verb rückt im Nebensatz ans Ende. Handeln in beiden Teilen verschiedene Personen, brauchst du den Nebensatz. Bei derselben Person ist der Nebensatz auch möglich, die Infinitivgruppe ist aber üblicher: Ich spare, damit ich verreisen kann = Ich spare, um zu verreisen.",
   "scene": {
    "kind": "token-path",
    "bubble": "Lena spart, *damit* ihre Tochter studieren kann.",
    "label": "Anderes Subjekt: Nebensatz",
    "alt": "Lena spart, damit ihre Tochter studieren kann. Anderes Subjekt: Nebensatz",
    "tokens": [
     "Lena spart,",
     "damit",
     "ihre Tochter",
     "studieren kann"
    ]
   }
  },
  {
   "type": "cards",
   "title": "Kleine Stolpersteine",
   "items": [
    {
     "t": "Modalverb weglassen",
     "k": "um … zu, damit",
     "s": "wollen, möchten (bei damit auch sollen) stecken schon im Konnektor und fallen meist weg. Andere Modalverben wie können bleiben.",
     "ex": "Er will Geld sparen. → …, um Geld zu sparen. / Sie soll lernen. → …, damit sie lernt.",
     "icon": "target"
    },
    {
     "t": "Verneinung weglassen",
     "k": "anstatt, ohne",
     "s": "anstatt und ohne enthalten schon ein nicht. Im Satz danach steht deshalb keine zweite Verneinung.",
     "ex": "Er kocht nicht. → …, ohne zu kochen. / kein Wasser → ohne Wasser zu trinken",
     "icon": "ban"
    },
    {
     "t": "zwei Ziele",
     "k": "um … zu und (um) … zu",
     "s": "Zwei Infinitivgruppen verbindest du mit und; das zweite um kann man wiederholen.",
     "ex": "…, um Geld zu verdienen und (um) Erfahrung zu sammeln.",
     "icon": "layers"
    }
   ]
  },
  {
   "type": "merk",
   "text": "So entscheidest du: 1. Welche Bedeutung? Ziel → um … zu / damit; Alternative → anstatt; fehlende Folge → ohne. 2. Wer handelt? Dieselbe Person → Infinitiv mit zu; eine andere Person → damit, anstatt dass, ohne dass."
  }
 ],
 "examples": [
  "Wir stehen früh auf, {e:um} den ersten Zug {e:zu} {t:erreichen}.",
  "Ich erkläre es dir noch einmal, {e:damit} du es {v:verstehst}.",
  "Er schreibt eine Nachricht, {e:anstatt} {e:anzurufen}.",
  "Sie hat die Wohnung gestrichen, {e:ohne} um Hilfe {e:zu} {t:bitten}.",
  "Die Party war vorbei, {e:ohne dass} jemand die Polizei {v:gerufen hatte}."
 ],
 "exercises": [
  {
   "id": "ga69-u1",
   "type": "type",
   "title": "Warum Menschen Sprachen lernen",
   "instr": "Verbinde die Teile. Handelt dieselbe Person, nimm um … zu; sonst damit. Modalverben wie wollen, möchten und sollen fallen weg, können bleibt stehen.",
   "commas": true,
   "source": {
    "chapter": 69,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Viele lernen Deutsch • sie möchten in Deutschland studieren",
     "pre": "",
     "end": ".",
     "ok": [
      "Viele lernen Deutsch, um in Deutschland zu studieren."
     ]
    },
    {
     "q": "Kato besucht einen Abendkurs • er will im Beruf aufsteigen",
     "pre": "",
     "end": ".",
     "ok": [
      "Kato besucht einen Abendkurs, um im Beruf aufzusteigen."
     ]
    },
    {
     "q": "Amara übt jeden Tag mit einer App • ihr Wortschatz soll wachsen",
     "pre": "",
     "end": ".",
     "ok": [
      "Amara übt jeden Tag mit einer App, damit ihr Wortschatz wächst."
     ]
    },
    {
     "q": "Die Lehrerin spricht langsam • alle sollen sie verstehen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Lehrerin spricht langsam, damit alle sie verstehen.",
      "Die Lehrerin spricht langsam, damit sie alle verstehen."
     ]
    },
    {
     "q": "Tomasz schaut Filme mit Untertiteln • er möchte sein Hörverstehen trainieren",
     "pre": "",
     "end": ".",
     "ok": [
      "Tomasz schaut Filme mit Untertiteln, um sein Hörverstehen zu trainieren."
     ]
    },
    {
     "q": "Lena schreibt ihrer Tandempartnerin lange Mails • die Partnerin kann ihre Fehler korrigieren",
     "pre": "",
     "end": ".",
     "ok": [
      "Lena schreibt ihrer Tandempartnerin lange Mails, damit die Partnerin ihre Fehler korrigieren kann."
     ]
    },
    {
     "q": "Mehdi fährt im Sommer nach Wien • er möchte eine Zeit lang nur Deutsch hören",
     "pre": "",
     "end": ".",
     "ok": [
      "Mehdi fährt im Sommer nach Wien, um eine Zeit lang nur Deutsch zu hören."
     ]
    },
    {
     "q": "Viele Rentner lernen Sprachen • sie wollen geistig fit bleiben, sie wollen neue Leute kennenlernen",
     "pre": "",
     "end": ".",
     "ok": [
      "Viele Rentner lernen Sprachen, um geistig fit zu bleiben und um neue Leute kennenzulernen.",
      "Viele Rentner lernen Sprachen, um geistig fit zu bleiben und neue Leute kennenzulernen.",
      "Viele Rentner lernen Sprachen, um geistig fit zu bleiben und um neue Leute kennen zu lernen.",
      "Viele Rentner lernen Sprachen, um geistig fit zu bleiben und neue Leute kennen zu lernen."
     ]
    },
    {
     "q": "Selin liest jeden Abend Zeitung • sie will sich über Politik informieren",
     "pre": "",
     "end": ".",
     "ok": [
      "Selin liest jeden Abend Zeitung, um sich über Politik zu informieren."
     ]
    },
    {
     "q": "Die Eltern sprechen zu Hause Swahili • die Kinder sollen die Sprache nicht vergessen",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Eltern sprechen zu Hause Swahili, damit die Kinder die Sprache nicht vergessen."
     ]
    }
   ]
  },
  {
   "id": "ga69-u2",
   "type": "type",
   "title": "Eine ungewöhnliche Chefin",
   "instr": "Verbinde die Sätze. Handelt dieselbe Person, nimm anstatt … zu; sonst anstatt dass. Die Verneinung fällt im anstatt-Teil weg.",
   "commas": true,
   "source": {
    "chapter": 69,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Morgens begrüßt sie jedes Teammitglied persönlich. Sie verschwindet nicht sofort in ihrem Büro.",
     "pre": "",
     "end": ".",
     "ok": [
      "Morgens begrüßt sie jedes Teammitglied persönlich, anstatt sofort in ihrem Büro zu verschwinden.",
      "Morgens begrüßt sie jedes Teammitglied persönlich, statt sofort in ihrem Büro zu verschwinden."
     ]
    },
    {
     "q": "In Besprechungen hört sie zuerst zu. Sie versucht nicht, ihre eigene Meinung durchzusetzen.",
     "pre": "",
     "end": ".",
     "ok": [
      "In Besprechungen hört sie zuerst zu, anstatt zu versuchen, ihre eigene Meinung durchzusetzen.",
      "In Besprechungen hört sie zuerst zu, statt zu versuchen, ihre eigene Meinung durchzusetzen.",
      "In Besprechungen hört sie zuerst zu, anstatt zu versuchen ihre eigene Meinung durchzusetzen.",
      "In Besprechungen hört sie zuerst zu, statt zu versuchen ihre eigene Meinung durchzusetzen."
     ]
    },
    {
     "q": "Bei Problemen ruft sie selbst die Kunden an. Ihr Assistent ruft sie nicht an.",
     "pre": "",
     "end": ".",
     "ok": [
      "Bei Problemen ruft sie selbst die Kunden an, anstatt dass ihr Assistent sie anruft.",
      "Bei Problemen ruft sie selbst die Kunden an, statt dass ihr Assistent sie anruft."
     ]
    },
    {
     "q": "Freitags kocht sie für das ganze Team. Sie geht nicht mit den Abteilungsleitern essen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Freitags kocht sie für das ganze Team, anstatt mit den Abteilungsleitern essen zu gehen.",
      "Freitags kocht sie für das ganze Team, statt mit den Abteilungsleitern essen zu gehen."
     ]
    },
    {
     "q": "Im Sommer übernimmt sie die Spätschicht. Ihre Mitarbeiter mit Kindern übernehmen sie nicht.",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Sommer übernimmt sie die Spätschicht, anstatt dass ihre Mitarbeiter mit Kindern sie übernehmen.",
      "Im Sommer übernimmt sie die Spätschicht, statt dass ihre Mitarbeiter mit Kindern sie übernehmen.",
      "Im Sommer übernimmt sie die Spätschicht, anstatt dass sie ihre Mitarbeiter mit Kindern übernehmen.",
      "Im Sommer übernimmt sie die Spätschicht, statt dass sie ihre Mitarbeiter mit Kindern übernehmen."
     ]
    },
    {
     "q": "Nach Feierabend räumt sie die Teeküche auf. Die Praktikanten räumen nicht auf.",
     "pre": "",
     "end": ".",
     "ok": [
      "Nach Feierabend räumt sie die Teeküche auf, anstatt dass die Praktikanten aufräumen.",
      "Nach Feierabend räumt sie die Teeküche auf, statt dass die Praktikanten aufräumen."
     ]
    },
    {
     "q": "Bei Streit im Team hört sie beiden Seiten zu. Sie entscheidet nicht einfach allein.",
     "pre": "",
     "end": ".",
     "ok": [
      "Bei Streit im Team hört sie beiden Seiten zu, anstatt einfach allein zu entscheiden.",
      "Bei Streit im Team hört sie beiden Seiten zu, statt einfach allein zu entscheiden."
     ]
    },
    {
     "q": "Das Team bekommt neue Laptops. Sie kauft sich keinen neuen Dienstwagen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Team bekommt neue Laptops, anstatt dass sie sich einen neuen Dienstwagen kauft.",
      "Das Team bekommt neue Laptops, statt dass sie sich einen neuen Dienstwagen kauft."
     ]
    }
   ]
  },
  {
   "id": "ga69-u3",
   "type": "type",
   "title": "Wanjiru, die Perfektionistin",
   "instr": "Verbinde die Teile. Handelt dieselbe Person, nimm ohne … zu; sonst ohne dass. Ein Modalverb bleibt stehen.",
   "commas": true,
   "source": {
    "chapter": 69,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Wanjiru verschickt nie eine Mail • sie liest sie zweimal durch",
     "pre": "",
     "end": ".",
     "ok": [
      "Wanjiru verschickt nie eine Mail, ohne sie zweimal durchzulesen."
     ]
    },
    {
     "q": "Wanjiru verlässt nie das Büro • prüfen, ob alle Geräte ausgeschaltet sind",
     "pre": "",
     "end": ".",
     "ok": [
      "Wanjiru verlässt nie das Büro, ohne zu prüfen, ob alle Geräte ausgeschaltet sind."
     ]
    },
    {
     "q": "Wanjiru unterschreibt nie einen Vertrag • sie liest das Kleingedruckte",
     "pre": "",
     "end": ".",
     "ok": [
      "Wanjiru unterschreibt nie einen Vertrag, ohne das Kleingedruckte zu lesen."
     ]
    },
    {
     "q": "Wanjiru fährt nie in Urlaub • ihre Nachbarin muss ihre Pflanzen gießen",
     "pre": "",
     "end": ".",
     "ok": [
      "Wanjiru fährt nie in Urlaub, ohne dass ihre Nachbarin ihre Pflanzen gießen muss."
     ]
    },
    {
     "q": "Wanjiru hält nie einen Vortrag • sie übt ihn vorher vor dem Spiegel",
     "pre": "",
     "end": ".",
     "ok": [
      "Wanjiru hält nie einen Vortrag, ohne ihn vorher vor dem Spiegel zu üben.",
      "Wanjiru hält nie einen Vortrag, ohne ihn vorher vor dem Spiegel geübt zu haben."
     ]
    },
    {
     "q": "Wanjiru bucht nie ein Hotel • sie vergleicht vorher alle Preise",
     "pre": "",
     "end": ".",
     "ok": [
      "Wanjiru bucht nie ein Hotel, ohne vorher alle Preise zu vergleichen.",
      "Wanjiru bucht nie ein Hotel, ohne vorher alle Preise verglichen zu haben."
     ]
    },
    {
     "q": "Wanjiru leitet keine Besprechung • die Kollegen ärgern sich über ihre Genauigkeit",
     "pre": "",
     "end": ".",
     "ok": [
      "Wanjiru leitet keine Besprechung, ohne dass sich die Kollegen über ihre Genauigkeit ärgern.",
      "Wanjiru leitet keine Besprechung, ohne dass die Kollegen sich über ihre Genauigkeit ärgern."
     ]
    },
    {
     "q": "Wanjiru geht nie joggen • sie dehnt sich vorher gründlich",
     "pre": "",
     "end": ".",
     "ok": [
      "Wanjiru geht nie joggen, ohne sich vorher gründlich zu dehnen.",
      "Wanjiru geht nie joggen, ohne sich vorher gründlich gedehnt zu haben."
     ]
    }
   ]
  },
  {
   "id": "ga69-u4",
   "type": "type",
   "title": "Rund ums Essen: alle Konnektoren",
   "instr": "Verbinde die Teile. Handelt in beiden Teilen dieselbe Person, wähle eine Infinitivgruppe (um … zu, anstatt … zu, ohne … zu); handelt eine andere Person, einen Nebensatz (damit, anstatt dass, ohne dass).",
   "commas": true,
   "source": {
    "chapter": 69,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Jonas bestellt jeden Abend Pizza • er kocht nicht selbst",
     "pre": "",
     "end": ".",
     "ok": [
      "Jonas bestellt jeden Abend Pizza, anstatt selbst zu kochen.",
      "Jonas bestellt jeden Abend Pizza, statt selbst zu kochen.",
      "Jonas bestellt jeden Abend Pizza, ohne selbst zu kochen."
     ]
    },
    {
     "q": "Ich esse viel Gemüse • ich möchte gesund bleiben",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich esse viel Gemüse, um gesund zu bleiben."
     ]
    },
    {
     "q": "Ich koche jeden Tag frisch • ich kaufe keine Fertiggerichte",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich koche jeden Tag frisch, ohne Fertiggerichte zu kaufen.",
      "Ich koche jeden Tag frisch, anstatt Fertiggerichte zu kaufen.",
      "Ich koche jeden Tag frisch, statt Fertiggerichte zu kaufen."
     ]
    },
    {
     "q": "Kato arbeitet seit sechs Stunden • er trinkt kein Wasser",
     "pre": "",
     "end": ".",
     "ok": [
      "Kato arbeitet seit sechs Stunden, ohne Wasser zu trinken."
     ]
    },
    {
     "q": "Mittags gehe ich in die Mensa • ich esse nicht am Schreibtisch",
     "pre": "",
     "end": ".",
     "ok": [
      "Mittags gehe ich in die Mensa, anstatt am Schreibtisch zu essen.",
      "Mittags gehe ich in die Mensa, statt am Schreibtisch zu essen."
     ]
    },
    {
     "q": "Ich gebe meinem Sohn Obst mit in die Schule • er soll gesund essen",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich gebe meinem Sohn Obst mit in die Schule, damit er gesund isst."
     ]
    },
    {
     "q": "Ich koche für meinen Bruder vor • er isst dann nicht jeden Tag Fast Food",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich koche für meinen Bruder vor, damit er nicht jeden Tag Fast Food isst.",
      "Ich koche für meinen Bruder vor, anstatt dass er jeden Tag Fast Food isst.",
      "Ich koche für meinen Bruder vor, statt dass er jeden Tag Fast Food isst."
     ]
    },
    {
     "q": "Die Salatschüssel steht auf dem Tisch • die Kinder rühren sie nicht an",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Salatschüssel steht auf dem Tisch, ohne dass die Kinder sie anrühren.",
      "Die Salatschüssel steht auf dem Tisch, ohne dass sie die Kinder anrühren."
     ]
    },
    {
     "q": "Am Wochenende kochen wir zusammen • wir wollen in Ruhe miteinander reden",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Wochenende kochen wir zusammen, um in Ruhe miteinander zu reden."
     ]
    },
    {
     "q": "Mein Mitbewohner isst meinen Käse • er fragt mich nicht",
     "pre": "",
     "end": ".",
     "ok": [
      "Mein Mitbewohner isst meinen Käse, ohne mich zu fragen."
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Wozu? Statt was? Ohne was?",
  "intro": "Verbinde die beiden Teile mit dem Konnektor auf der Karte.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "bike",
      "Ich fahre Rad."
     ],
     [
      "e",
      "",
      "um … zu • ich will Geld sparen"
     ]
    ],
    "say": "Ich fahre Rad, {e:um} Geld {e:zu} {t:sparen}."
   },
   {
    "cue": [
     [
      "x",
      "book-open",
      "Ich lese meinem Sohn vor."
     ],
     [
      "e",
      "",
      "damit • er soll gut einschlafen"
     ]
    ],
    "say": "Ich lese meinem Sohn vor, {e:damit} er gut {v:einschläft}."
   },
   {
    "cue": [
     [
      "x",
      "coffee",
      "Wir trinken Tee."
     ],
     [
      "e",
      "",
      "anstatt … zu • wir trinken keinen Kaffee"
     ]
    ],
    "say": "Wir trinken Tee, {e:anstatt} Kaffee {e:zu} {t:trinken}."
   },
   {
    "cue": [
     [
      "x",
      "car",
      "Ich fahre selbst."
     ],
     [
      "e",
      "",
      "anstatt dass • mein Vater fährt nicht"
     ]
    ],
    "say": "Ich fahre selbst, {e:anstatt dass} mein Vater {v:fährt}."
   },
   {
    "cue": [
     [
      "x",
      "door-open",
      "Er geht aus dem Haus."
     ],
     [
      "e",
      "",
      "ohne … zu • er schließt nicht ab"
     ]
    ],
    "say": "Er geht aus dem Haus, {e:ohne} {e:abzuschließen}."
   },
   {
    "cue": [
     [
      "x",
      "moon",
      "Sie kommt spät nach Hause."
     ],
     [
      "e",
      "",
      "ohne dass • die Eltern merken es nicht"
     ]
    ],
    "say": "Sie kommt spät nach Hause, {e:ohne dass} die Eltern es {v:merken}."
   },
   {
    "cue": [
     [
      "x",
      "plane",
      "Selin spart."
     ],
     [
      "e",
      "",
      "um … zu • sie möchte nach Sansibar fliegen"
     ]
    ],
    "say": "Selin spart, {e:um} nach Sansibar {e:zu} {t:fliegen}."
   }
  ]
 },
 "source": {
  "chapter": 69,
  "partners": []
 },
 "exercisePaging": true
});
