/* Kapitel 84 (B1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 84,
 "level": "B1",
 "group": "Nomen und Adjektive",
 "title": "Adjektivendungen: mit Artikel, mit ein/kein, ohne Artikel",
 "kicker": "der heiße Tee, ein heißer Tee, heißer Tee",
 "intro": "Ein Adjektiv vor einem Nomen braucht eine Endung. Welche, hängt vom Wort davor ab: Zeigt der Artikel schon Genus und Kasus (der, das, dem …), bekommt das Adjektiv nur <b>-e</b> oder <b>-en</b>. Zeigt der Artikel es nicht (ein, kein, mein) oder gibt es <b>keinen Artikel</b>, übernimmt das Adjektiv diese Aufgabe.",
 "hero": "{e:Frisches} Brot und {e:heißer} Kaffee – so beginnt der Tag!",
 "lemmas": {
  "Frisches": "frisch",
  "frisches": "frisch",
  "heißer": "heiß",
  "heiße": "heiß",
  "warme": "warm",
  "warmer": "warm",
  "neue": "neu",
  "neuen": "neu",
  "neuer": "neu",
  "neues": "neu",
  "neuem": "neu",
  "kalter": "kalt",
  "dichten": "dicht"
 },
 "understand": [
  {
   "type": "cards",
   "title": "Wer zeigt das Signal?",
   "min": "13rem",
   "items": [
    {
     "t": "der/das/die …",
     "s": "Artikel mit Signal",
     "k": "n",
     "icon": "flag",
     "p": "Der Artikel zeigt Genus und Kasus schon. Das Adjektiv bekommt nur -e oder -en.",
     "ex": "d{e:er} heiß{e:e} Tee · d{e:as} frisch{e:e} Brot"
    },
    {
     "t": "ein/kein/mein …",
     "s": "Artikel ohne Signal",
     "k": "ac",
     "icon": "flag-off",
     "p": "Bei ein (maskulin Nominativ, neutral Nominativ und Akkusativ) fehlt das Signal. Dann zeigt es das Adjektiv.",
     "ex": "ein heiß{e:er} Tee · ein frisch{e:es} Brot"
    },
    {
     "t": "kein Artikel",
     "s": "Adjektiv allein",
     "k": "d",
     "icon": "circle-slash",
     "p": "Ohne Artikel hat das Adjektiv fast immer die Endung, die sonst der bestimmte Artikel hat.",
     "ex": "heiß{e:er} Tee (der) · frisch{e:es} Brot (das) · mit heiß{e:em} Tee (dem)"
    }
   ]
  },
  {
   "type": "grid",
   "title": "Nominativ",
   "head": [
    "",
    "maskulin",
    "neutral",
    "feminin",
    "Plural"
   ],
   "rows": [
    [
     "der/das/die",
     "d{e:er} neu{e:e} Stuhl",
     "d{e:as} neu{e:e} Bett",
     "d{e:ie} neu{e:e} Lampe",
     "d{e:ie} neu{e:en} Regale"
    ],
    [
     "ein/eine",
     "ein neu{e:er} Stuhl",
     "ein neu{e:es} Bett",
     "ein{e:e} neu{e:e} Lampe",
     "–"
    ],
    [
     "kein/mein …",
     "kein neu{e:er} Stuhl",
     "mein neu{e:es} Bett",
     "kein{e:e} neu{e:e} Lampe",
     "kein{e:e} neu{e:en} Regale"
    ],
    [
     "ohne Artikel",
     "neu{e:er} Stuhl",
     "neu{e:es} Bett",
     "neu{e:e} Lampe",
     "neu{e:e} Regale"
    ]
   ]
  },
  {
   "type": "grid",
   "title": "Akkusativ",
   "head": [
    "",
    "maskulin",
    "neutral",
    "feminin",
    "Plural"
   ],
   "rows": [
    [
     "den/das/die",
     "d{e:en} neu{e:en} Stuhl",
     "d{e:as} neu{e:e} Bett",
     "d{e:ie} neu{e:e} Lampe",
     "d{e:ie} neu{e:en} Regale"
    ],
    [
     "einen/ein/eine",
     "ein{e:en} neu{e:en} Stuhl",
     "ein neu{e:es} Bett",
     "ein{e:e} neu{e:e} Lampe",
     "–"
    ],
    [
     "keinen/mein …",
     "kein{e:en} neu{e:en} Stuhl",
     "mein neu{e:es} Bett",
     "kein{e:e} neu{e:e} Lampe",
     "kein{e:e} neu{e:en} Regale"
    ],
    [
     "ohne Artikel",
     "neu{e:en} Stuhl",
     "neu{e:es} Bett",
     "neu{e:e} Lampe",
     "neu{e:e} Regale"
    ]
   ],
   "foot": "Im Akkusativ ändert sich nur maskulin: -en. Neutral, feminin und Plural sind wie im Nominativ."
  },
  {
   "type": "grid",
   "title": "Dativ",
   "head": [
    "",
    "maskulin",
    "neutral",
    "feminin",
    "Plural"
   ],
   "rows": [
    [
     "dem/der/den",
     "d{e:em} neu{e:en} Stuhl",
     "d{e:em} neu{e:en} Bett",
     "d{e:er} neu{e:en} Lampe",
     "d{e:en} neu{e:en} Regal{e:en}"
    ],
    [
     "einem/einer",
     "ein{e:em} neu{e:en} Stuhl",
     "ein{e:em} neu{e:en} Bett",
     "ein{e:er} neu{e:en} Lampe",
     "–"
    ],
    [
     "keinem/meinem …",
     "kein{e:em} neu{e:en} Stuhl",
     "mein{e:em} neu{e:en} Bett",
     "kein{e:er} neu{e:en} Lampe",
     "kein{e:en} neu{e:en} Regal{e:en}"
    ],
    [
     "ohne Artikel",
     "neu{e:em} Stuhl",
     "neu{e:em} Bett",
     "neu{e:er} Lampe",
     "neu{e:en} Regal{e:en}"
    ]
   ],
   "foot": "Mit Artikel hat das Adjektiv im Dativ immer -en. Ohne Artikel zeigt es die Artikelendung: -em, -em, -er, -en. Das Nomen im Plural bekommt -n."
  },
  {
   "type": "grid",
   "title": "Genitiv",
   "head": [
    "",
    "maskulin",
    "neutral",
    "feminin",
    "Plural"
   ],
   "rows": [
    [
     "des/der",
     "d{e:es} neu{e:en} Stuhl{e:s}",
     "d{e:es} neu{e:en} Bett{e:es}",
     "d{e:er} neu{e:en} Lampe",
     "d{e:er} neu{e:en} Regale"
    ],
    [
     "eines/einer",
     "ein{e:es} neu{e:en} Stuhl{e:s}",
     "ein{e:es} neu{e:en} Bett{e:es}",
     "ein{e:er} neu{e:en} Lampe",
     "–"
    ],
    [
     "keines/meines …",
     "kein{e:es} neu{e:en} Stuhl{e:s}",
     "mein{e:es} neu{e:en} Bett{e:es}",
     "kein{e:er} neu{e:en} Lampe",
     "kein{e:er} neu{e:en} Regale"
    ],
    [
     "ohne Artikel",
     "⚠ neu{e:en} Stuhl{e:s}",
     "⚠ neu{e:en} Bett{e:es}",
     "neu{e:er} Lampe",
     "neu{e:er} Regale"
    ]
   ],
   "foot": "Mit Artikel im Genitiv immer -en. Ohne Artikel: feminin und Plural -er."
  },
  {
   "type": "note",
   "title": "Achtung: Genitiv ohne Artikel",
   "text": "Maskulin und neutral ohne Artikel bekommt das Adjektiv im Genitiv -en, nicht -es: wegen dicht{e:en} Nebels, trotz schwer{e:en} Unwetters. Das Signal -s steht ja schon am Nomen."
  },
  {
   "type": "cards",
   "title": "Wie kein, wie ohne Artikel",
   "min": "14rem",
   "items": [
    {
     "t": "mein, dein, sein, ihr, unser, euer",
     "k": "n",
     "p": "Possessivartikel haben dieselben Endungen wie kein – also auch die Adjektive danach.",
     "ex": "mein alt{e:er} Laptop · unser{e:e} neu{e:en} Nachbarn"
    },
    {
     "t": "Zahlen",
     "k": "ac",
     "p": "Nach zwei, drei, zehn … steht das Adjektiv wie ohne Artikel.",
     "ex": "zwei groß{e:e} Pizzen · mit drei gut{e:en} Freunden"
    }
   ]
  },
  {
   "type": "cards",
   "title": "Noch drei Regeln",
   "min": "13rem",
   "items": [
    {
     "t": "mehrere Adjektive",
     "k": "ok",
     "p": "Stehen zwei Adjektive vor dem Nomen, bekommen beide dieselbe Endung.",
     "ex": "frisch{e:er}, heiß{e:er} Kaffee · in einem klein{e:en}, gemütlich{e:en} Café"
    },
    {
     "t": "nach sein / werden",
     "k": "f",
     "p": "Steht das Adjektiv nicht vor dem Nomen, sondern nach sein oder werden, hat es keine Endung.",
     "ex": "Der Tee ist heiß. – der heiß{e:e} Tee"
    },
    {
     "t": "Das Adjektiv verrät den Artikel",
     "k": "d",
     "p": "Ohne Artikel kannst du am Adjektiv das Genus ablesen (im Nominativ).",
     "ex": "kalt{e:es} Wasser → das Wasser · grün{e:er} Salat → der Salat"
    }
   ]
  },
  {
   "type": "merk",
   "text": "Hat der Artikel schon das Signal (der, das, dem, den …), reicht beim Adjektiv {e:-e} oder {e:-en}. Fehlt das Signal, trägt es das Adjektiv."
  },
  {
   "type": "note",
   "title": "Warum so viele Endungen?",
   "text": "Die Endung sagt, welches Genus, welcher Kasus und welche Zahl gemeint sind. Diese Information steht aber nur einmal ganz deutlich: am Artikel oder am Adjektiv. Darum ändert sich die Adjektivendung mit dem Artikel. Das ganze System: Kapitel 40 und 41."
  },
  {
   "type": "note",
   "title": "Kleine Schreibregeln",
   "text": "Manche Adjektive ändern sich mit Endung: dunkel → die dunkle Nacht, teuer → ein teurer Ring, hoch → ein hoher Turm."
  }
 ],
 "examples": [
  "Ich trinke morgens {e:heißen} Tee mit {e:frischer} Milch.",
  "Das ist ein {e:spannendes} Buch.",
  "Wir wohnen in einer {e:kleinen}, {e:hellen} Wohnung.",
  "Wegen {e:dichten} Nebels landet das Flugzeug später.",
  "Mein {e:alter} Laptop ist leider kaputt.",
  "Zum Geburtstag wünsche ich dir {e:viel} Glück und {e:gute} Gesundheit!"
 ],
 "exercises": [
  {
   "id": "u2",
   "type": "fill",
   "title": "Nominativ: auf dem Frühstückstisch",
   "instr": "Schreib das Adjektiv mit der passenden Endung (Nominativ).",
   "source": {
    "chapter": 84,
    "exercise": "1a"
   },
   "items": [
    "(warm) der [[warme]] Tee · ein [[warmer]] Tee · [[warmer]] Tee",
    "(frisch) das [[frische]] Brötchen · ein [[frisches]] Brötchen · [[frisches]] Brötchen",
    "(süß) die [[süße]] Melone · eine [[süße]] Melone · [[süße]] Melone",
    "(reif) die [[reifen]] Bananen (Pl.) · [[reife]] Bananen",
    "(scharf) der [[scharfe]] Senf · kein [[scharfer]] Senf · [[scharfer]] Senf"
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "fill",
   "title": "Akkusativ: Ich nehme …",
   "instr": "Schreib das Adjektiv mit der passenden Endung (Akkusativ).",
   "source": {
    "chapter": 84,
    "exercise": "1b"
   },
   "items": [
    "(stark) Ich nehme den [[starken]] Kaffee · einen [[starken]] Kaffee · [[starken]] Kaffee.",
    "(still) Ich nehme das [[stille]] Wasser · ein [[stilles]] Wasser · [[stilles]] Wasser.",
    "(heiß) Ich nehme die [[heiße]] Schokolade · eine [[heiße]] Schokolade · [[heiße]] Schokolade.",
    "(vegetarisch) Ich nehme die [[vegetarischen]] Gerichte (Pl.) · [[vegetarische]] Gerichte.",
    "(grün) Ich trinke keinen [[grünen]] Tee · nur meinen [[grünen]] Tee · nie [[grünen]] Tee."
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "Dativ: Was trägt er?",
   "instr": "Schreib das Adjektiv mit der passenden Endung (Dativ).",
   "source": {
    "chapter": 84,
    "exercise": "1c"
   },
   "items": [
    "(rot) mit dem [[roten]] Schal · mit einem [[roten]] Schal · mit [[rotem]] Schal",
    "(bunt) mit dem [[bunten]] Hemd · mit einem [[bunten]] Hemd · mit [[buntem]] Hemd",
    "(weich) mit der [[weichen]] Mütze · mit einer [[weichen]] Mütze · mit [[weicher]] Mütze",
    "(bequem) mit den [[bequemen]] Stiefeln (Pl.) · mit [[bequemen]] Stiefeln",
    "(warm) mit meiner [[warmen]] Jacke · mit seiner [[warmen]] Jacke · mit [[warmer]] Jacke"
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "fill",
   "title": "Genitiv: schlechtes Wetter",
   "instr": "Schreib das Adjektiv mit der passenden Endung (Genitiv). Achtung: ohne Artikel bei maskulin und neutral!",
   "source": {
    "chapter": 84,
    "exercise": "1d"
   },
   "items": [
    "(dicht) wegen des [[dichten]] Nebels · wegen eines [[dichten]] Nebels · wegen [[dichten]] Nebels",
    "(kalt) trotz des [[kalten]] Windes · trotz eines [[kalten]] Windes · trotz [[kalten]] Windes",
    "(schwer) wegen des [[schweren]] Unwetters · wegen eines [[schweren]] Unwetters · wegen [[schweren]] Unwetters",
    "(extrem) trotz der [[extremen]] Kälte · trotz einer [[extremen]] Kälte · trotz [[extremer]] Kälte",
    "(häufig) wegen der [[häufigen]] Staus (Pl.) · wegen [[häufiger]] Staus",
    "(krank) wegen meiner [[kranken]] Mutter · wegen ihres [[kranken]] Vaters · wegen seiner [[kranken]] Eltern"
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "fill",
   "title": "Das Adjektiv verrät den Artikel",
   "instr": "Lies die Adjektivendung. Schreib den Artikel zum Nomen (der, die oder das).",
   "source": {
    "chapter": 84,
    "exercise": "2"
   },
   "items": [
    "frischer Spargel ([[der]] Spargel)",
    "leckeres Müsli ([[das]] Müsli)",
    "kalte Limonade ([[die]] Limonade)",
    "Suche gebrauchten Kinderwagen. ([[der]] Kinderwagen)",
    "Biete großes Sofa. ([[das]] Sofa)",
    "Verkaufe alte Nähmaschine. ([[die]] Nähmaschine)",
    "Mit freundlicher Unterstützung der Stadt ([[die]] Unterstützung)"
   ],
   "perGap": true
  },
  {
   "id": "u1",
   "type": "fill",
   "title": "Aus der Zeitung: ein Gast im Supermarkt",
   "instr": "Ergänze die Endungen.",
   "source": {
    "chapter": 84,
    "exercise": "3"
   },
   "items": [
    "Ungewöhnlich[[er]] Gast im Supermarkt",
    "Mehr als dreißig überrascht[[e]] Kunden staunten am Montagmorgen:",
    "Ein klein[[er]] Fuchs lief zwischen den Regalen herum.",
    "„Hier sitzt ein jung[[es]] Tier hinter den Kartoffeln!“, …",
    "… rief eine aufgeregt[[e]] Verkäuferin.",
    "Ein mutig[[er]], erfahren[[er]] Jäger kam schnell.",
    "Mit einem groß[[en]] Netz fing er …",
    "… das scheu[[e]] Tier.",
    "Wegen des kurz[[en]] Besuchs blieb der Markt eine Stunde geschlossen.",
    "Die meisten Kunden fanden den frech[[en]] Besucher süß."
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "fill",
   "title": "Ein Wochenende in Hamburg",
   "instr": "Schreib das Adjektiv mit passender Endung. Manchmal braucht es keine Endung.",
   "source": {
    "chapter": 84,
    "exercise": "4"
   },
   "items": [
    "Letzten Samstag sind wir mit unserer [[ganzen]] (ganz) Klasse nach Hamburg gefahren.",
    "Hamburg ist wirklich eine [[spannende]] (spannend) Stadt.",
    "Alle waren sofort [[begeistert]] (begeistert).",
    "Wegen der [[verschiedenen]] (verschieden) Wünsche haben wir uns in Gruppen geteilt.",
    "Amara und Kato haben auf dem Fischmarkt drei [[geräucherte]] (geräuchert) Fische gekauft.",
    "Jonas war den [[ganzen]] (ganz) Nachmittag im Hafen …",
    "… und hat die [[riesigen]] (riesig) Schiffe fotografiert.",
    "Wir anderen sind in ein [[bekanntes]] (bekannt) Museum …",
    "… für [[moderne]] (modern) Fotografie gegangen.",
    "Zum Abendessen trafen wir uns in einem [[kleinen]] (klein) …",
    "… [[portugiesischen]] (portugiesisch) Lokal …",
    "… und aßen [[frischen]] (frisch) …",
    "… [[gegrillten]] (gegrillt) Fisch.",
    "Danach sind wir mit einem [[alten]] (alt) Schiff über die Elbe gefahren.",
    "Am Ende waren alle [[müde]] (müde) …",
    "… und [[glücklich]] (glücklich).",
    "Übernachtet haben wir in einer [[günstigen]] (günstig) Jugendherberge."
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Sprechtraining: Ja, das ist …",
   "instr": "Antworte mit „Ja, das ist …“ oder „Ja, das sind …“ – ohne Artikel, mit Adjektivendung.",
   "source": {
    "chapter": 84,
    "training": "Adjektivdeklination mit und ohne Artikel"
   },
   "items": [
    {
     "q": "Ist der Käse alt?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "das ist alter Käse"
     ]
    },
    {
     "q": "Ist das Gemüse frisch?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "das ist frisches Gemüse"
     ]
    },
    {
     "q": "Ist die Suppe scharf?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "das ist scharfe Suppe"
     ]
    },
    {
     "q": "Sind die Erdbeeren süß?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "das sind süße Erdbeeren"
     ]
    },
    {
     "q": "Ist der Tee grün?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "das ist grüner Tee"
     ]
    },
    {
     "q": "Ist das Brot hausgemacht?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "das ist hausgemachtes Brot"
     ]
    },
    {
     "q": "Ist die Butter salzig?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "das ist salzige Butter"
     ]
    },
    {
     "q": "Sind die Nüsse geröstet?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "das sind geröstete Nüsse"
     ]
    },
    {
     "q": "Ist der Joghurt cremig?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "das ist cremiger Joghurt"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Ja, das ist …",
  "intro": "Hör die Frage und antworte ohne Artikel: Das Adjektiv zeigt die Endung.",
  "altLabel": "Weiter",
  "items": [
   {
    "cue": [
     [
      "x",
      "sandwich",
      "Ist der Käse alt?"
     ]
    ],
    "say": "Ja, das ist alt{e:er} Käse."
   },
   {
    "cue": [
     [
      "x",
      "carrot",
      "Ist das Gemüse frisch?"
     ]
    ],
    "say": "Ja, das ist frisch{e:es} Gemüse."
   },
   {
    "cue": [
     [
      "x",
      "soup",
      "Ist die Suppe scharf?"
     ]
    ],
    "say": "Ja, das ist scharf{e:e} Suppe."
   },
   {
    "cue": [
     [
      "x",
      "cherry",
      "Sind die Erdbeeren süß?"
     ]
    ],
    "say": "Ja, das sind süß{e:e} Erdbeeren."
   },
   {
    "cue": [
     [
      "x",
      "coffee",
      "Ist der Tee grün?"
     ]
    ],
    "say": "Ja, das ist grün{e:er} Tee."
   },
   {
    "cue": [
     [
      "x",
      "croissant",
      "Ist das Brot hausgemacht?"
     ]
    ],
    "say": "Ja, das ist hausgemacht{e:es} Brot."
   },
   {
    "cue": [
     [
      "x",
      "milk",
      "Ist die Butter salzig?"
     ]
    ],
    "say": "Ja, das ist salzig{e:e} Butter."
   },
   {
    "cue": [
     [
      "x",
      "nut",
      "Sind die Nüsse geröstet?"
     ]
    ],
    "say": "Ja, das sind geröstet{e:e} Nüsse."
   },
   {
    "cue": [
     [
      "x",
      "ice-cream-bowl",
      "Ist der Joghurt cremig?"
     ]
    ],
    "say": "Ja, das ist cremig{e:er} Joghurt."
   }
  ]
 },
 "source": {
  "chapter": 84,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.room() + K.table(260, 236, 300) +
    `<g transform="translate(180 236)"><path d="M-60 0Q-60 -46 0 -46Q60 -46 60 0Z" fill="var(--wood)"/><path d="M-40 -30q10 8 20 0M-10 -36q10 8 20 0M20 -30q10 8 20 0" stroke="var(--floor)" stroke-width="4" fill="none" stroke-linecap="round"/></g>` +
    K.cup(330, 236) + `<path d="M380 236h60l-6 -30h-48z" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><ellipse cx="410" cy="206" rx="24" ry="5" fill="var(--nom)"/>` +
    K.tag(180, 156, 'frisches Brot', 'nom') + K.tag(330, 120, 'heißer Kaffee', 'der') + K.tag(420, 170, 'warme Milch', 'die'),
    'Ein Frühstückstisch mit frischem Brot, heißem Kaffee und warmer Milch.') }));
