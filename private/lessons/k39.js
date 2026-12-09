/* Kapitel 39 (A2). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 39,
 "level": "A2",
 "group": "Wo? Wohin? Woher?",
 "title": "Woher? aus und von",
 "kicker": "aus der Garage, vom Spielplatz",
 "intro": "Für <b>Woher?</b> gibt es nur zwei Präpositionen: <b>aus</b> und <b>von</b> – beide immer mit <b>Dativ</b>. Warst du drinnen (im Keller, in Peru)? Dann <b>aus</b>. Sonst (am See, beim Arzt, bei Oma) <b>von</b>.",
 "hero": "Ich komme gerade {e:aus} der Schule und dann {e:vom} Fußball.",
 "lemmas": {
  "aus": "aus",
  "vom": "von",
  "von": "von"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Wohin? – Wo? – Woher?",
   "head": [
    "",
    "Wohin?",
    "Wo?",
    "Woher?"
   ],
   "rows": [
    [
     "Räume, Gebäude, Länder mit Artikel",
     "{a:in den} Keller · {a:in die} Ukraine",
     "{d:im} Keller · {d:in der} Ukraine",
     "{d:aus dem} Keller · {d:aus der} Ukraine"
    ],
    [
     "Städte, Länder ohne Artikel",
     "nach Accra",
     "in Accra",
     "aus Accra"
    ],
    [
     "senkrechter Kontakt, Wasser",
     "{a:an die} Ampel · {a:ans} Ufer",
     "{d:an der} Ampel · {d:am} Ufer",
     "{d:von der} Ampel · {d:vom} Ufer"
    ],
    [
     "waagerechter Kontakt",
     "{a:auf den} Turm",
     "{d:auf dem} Turm",
     "{d:vom} Turm"
    ],
    [
     "Personen, Berufe, Aktivitäten, Firmen",
     "zu Kofi · {d:zum} Training",
     "bei Kofi · {d:beim} Training",
     "von Kofi · {d:vom} Training"
    ],
    [
     "Zuhause",
     "nach Hause",
     "zu Hause",
     "von zu Hause"
    ]
   ],
   "hl": [
    5
   ],
   "foot": "Die Woher-Spalte ist einfach: Wo man <b>in</b> sagt, sagt man bei Woher? <b>aus</b>. Wo man <b>an, auf</b> oder <b>bei</b> sagt, sagt man <b>von</b>."
  },
  {
   "type": "cards",
   "title": "aus oder von?",
   "min": "14rem",
   "items": [
    {
     "t": "aus + Dativ",
     "k": "d",
     "icon": "log-out",
     "p": "von drinnen nach draußen: aus Räumen, Gebäuden, Städten und Ländern – auch aus dem Garten, dem Park, dem Wald, den Bergen",
     "ex": "Sie kommt {d:aus der} Bibliothek. Er kommt gerade aus Peru."
    },
    {
     "t": "von + Dativ",
     "k": "b",
     "icon": "undo-2",
     "p": "weg von einer Stelle, einer Fläche oder vom Wasser – und von Personen, Berufen, Aktivitäten und Firmen",
     "ex": "Wir kommen {d:vom} Spielplatz. Ich komme {d:von der} Zahnärztin."
    }
   ],
   "foot": "Bei manchen Gebäuden geht beides: Ich komme {d:aus der} Schule / {d:von der} Schule, {d:aus dem} Büro / {d:vom} Büro. aus betont: Ich war drinnen."
  },
  {
   "type": "cards",
   "title": "vom Wasser oder aus dem Wasser?",
   "min": "13rem",
   "items": [
    {
     "t": "vom Wasser",
     "k": "b",
     "icon": "footprints",
     "p": "Man war am Ufer und geht weg.",
     "ex": "Kato packt sein Handtuch und kommt {d:vom} Wasser."
    },
    {
     "t": "aus dem Wasser",
     "k": "d",
     "icon": "waves",
     "p": "Man war drin und kommt heraus.",
     "ex": "Lena hat geschwommen und steigt {d:aus dem} Wasser."
    }
   ]
  },
  {
   "type": "grid",
   "title": "Die Kurzform",
   "head": [
    "",
    "Kurzform",
    "Beispiel"
   ],
   "rows": [
    [
     "von + dem",
     "{d:vom}",
     "Ich hole dich {d:vom} Bahnhof ab."
    ]
   ],
   "foot": "Für aus gibt es keine Kurzform: aus dem, aus der. Feminin heißt es immer {d:von der}: von der Arbeit, von der Party."
  },
  {
   "type": "note",
   "title": "Achtung: von zu Hause",
   "text": "Woher? → Er ist gerade {e:von zu Hause} losgegangen. Auch: Ich arbeite heute {e:von zu Hause} aus. Nicht: aus Hause, von Hause."
  },
  {
   "type": "note",
   "title": "Immer Dativ – auch bei Bewegung",
   "text": "aus und von gehören zu den Präpositionen, die immer den Dativ haben (Kapitel 33). Es gibt keine Akkusativ-Form: Sie läuft {d:aus dem} Haus. Er springt {d:vom} Stuhl."
  },
  {
   "type": "merk",
   "text": "Woher? → {e:aus} oder {e:von} + {d:Dativ}. War ich drinnen? → {e:aus}. Sonst → {e:von}."
  },
  {
   "type": "note",
   "title": "Wohin und Wo",
   "text": "Die Richtung (nach, in, an, auf, zu) steht in Kapitel 37, der Ort (in, an, auf, bei) in Kapitel 38. Mit der Tabelle oben hast du alle drei Fragen zusammen."
  }
 ],
 "examples": [
  "Woher kommst du so spät? – {d:Aus dem} Kino.",
  "Ich komme gerade {d:vom} Arzt.",
  "Wanjiru kommt aus Kenia.",
  "Das Paket ist {d:von} meiner Oma.",
  "Die Kinder kommen nass {d:aus dem} Pool.",
  "Wir kommen müde {d:von der} Wanderung zurück.",
  "Er arbeitet heute {e:von zu Hause}."
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "choice",
   "title": "aus oder von?",
   "instr": "Woher? Welche Präposition passt zu allen drei Wörtern? Wähle.",
   "source": {
    "chapter": 39,
    "exercise": "1"
   },
   "items": [
    "((aus|von)) … dem Keller · Kanada · der Garage",
    "((aus|von)) … der Ukraine · dem Wald · der Dusche",
    "((aus|von)) … Hamburg · dem Kino · dem Schrank",
    "((aus|von)) … den Bergen · dem Hallenbad · Marokko",
    "((von|aus)) … dem Zahnarzt · meiner Oma · dem Tanzen",
    "((von|aus)) … dem Spielplatz · der Wiese · dem Dach",
    "((von|aus)) … dem Ufer · der Tafel · dem Fluss",
    "((von|aus)) … Zara · Herrn Okafor · zu Hause"
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "fill",
   "title": "Kofi ist auf dem Heimweg",
   "instr": "Kofi schreibt seiner Mutter. Ergänze aus oder von – mit Artikel, wenn einer fehlt.",
   "source": {
    "chapter": 39,
    "exercise": "2"
   },
   "items": [
    "Hallo Mama, ich sitze im Zug! Ich komme [[aus]] Kopenhagen, [[von]] Tante Efua.",
    "Heute früh bin ich leise [[aus dem]] Haus (das) gegangen und war joggen.",
    "Dann bin ich direkt [[vom|von dem]] Joggen (das) zum Bahnhof gelaufen.",
    "Tante Efua hat mir gerade geschrieben: Mein Ladekabel steckt noch bei ihr, ich habe es nicht [[aus der]] Steckdose (die) gezogen.",
    "Gestern waren wir am Meer. Wir sind erst spät [[vom|von dem]] Strand (der) zurückgekommen,",
    "weil ich so lange nicht [[aus dem]] Wasser (das) wollte.",
    "Jetzt hole ich mir einen Tee [[aus dem|vom|von dem]] Bordbistro (das).",
    "Holst du mich um acht [[vom|von dem]] Bahnhof (der) ab?"
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Wohin? – Wo? – Woher?",
   "instr": "Ergänze Präposition und Artikel (oder Kurzform), wenn nötig.",
   "source": {
    "chapter": 39,
    "exercise": "3"
   },
   "items": [
    "Peru: Wohin? [[nach]] Peru · Wo? [[in]] Peru · Woher? [[aus]] Peru",
    "die Slowakei: Wohin? [[in die]] Slowakei · Wo? [[in der]] Slowakei · Woher? [[aus der]] Slowakei",
    "das Hallenbad: Wohin? [[ins|in das|zum]] Hallenbad · Wo? [[im|in dem]] Hallenbad · Woher? [[aus dem|vom|von dem]] Hallenbad",
    "der See: Wohin? [[an den|zum]] See · Wo? [[am|an dem]] See · Woher? [[vom|von dem]] See",
    "der Marktplatz: Wohin? [[auf den|zum]] Marktplatz · Wo? [[auf dem]] Marktplatz · Woher? [[vom|von dem]] Marktplatz",
    "Zara: Wohin? [[zu]] Zara · Wo? [[bei]] Zara · Woher? [[von]] Zara",
    "die Zahnärztin: Wohin? [[zur|zu der]] Zahnärztin · Wo? [[bei der]] Zahnärztin · Woher? [[von der]] Zahnärztin",
    "der Wald: Wohin? [[in den]] Wald · Wo? [[im|in dem]] Wald · Woher? [[aus dem]] Wald"
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "choice",
   "title": "Drei Ausdrücke mit Hause",
   "instr": "Wähle den richtigen Ausdruck.",
   "source": {
    "chapter": 39,
    "exercise": "4"
   },
   "items": [
    "• Wohin gehst du nach dem Kurs? • Ich gehe direkt ((nach Hause|zu Hause|von zu Hause)). Ich habe Kopfschmerzen.",
    "• Arbeitest du morgen im Büro? • Nein, morgen arbeite ich ((zu Hause|nach Hause|von zu Hause)).",
    "• Ich arbeite gern ((von zu Hause|nach Hause|zu Hause)) aus. Da ist es ruhig.",
    "• Warum bist du so spät? • Ich bin erst um neun ((von zu Hause|nach Hause|zu Hause)) losgefahren.",
    "• Bleibst du am Wochenende ((zu Hause|nach Hause|von zu Hause))? • Ja, meine Eltern kommen zu Besuch.",
    "• Bringen sie wieder Kuchen ((von zu Hause|nach Hause|zu Hause)) mit? • Bestimmt!",
    "• Und wann fahren sie wieder ((nach Hause|zu Hause|von zu Hause))? • Am Montag."
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "Vier Gespräche",
   "instr": "Wohin? Wo? Woher? Ergänze Präposition und Artikel (oder Kurzform), wenn nötig. Bei mein/ihr ergänzt du die Endung.",
   "source": {
    "chapter": 39,
    "exercise": "5"
   },
   "items": [
    "• Wo verbringst du am liebsten deine Freizeit? • [[Bei]] mein[[em]] Opa (der). Ich fahre jeden Samstag [[zu]] ihm. Er wohnt [[auf einem]] Bauernhof (ein) [[in der]] Nähe von Ulm. Er hat Hühner [[im|in dem]] Garten (der) und zwei Pferde [[auf der]] Weide (die). Wenn ich am Sonntag [[von]] ihm zurückkomme, bin ich immer ganz entspannt.",
    "• Hallo! Woher kommst du denn so früh? • Ich komme [[vom|von dem]] Hausarzt (der). Ich saß eine Stunde [[im|in dem]] Wartezimmer (das)! Jetzt muss ich schnell [[in die|zur]] Apotheke (die), denn mein Sohn kommt gleich [[aus der|von der]] Kita (die). Und du? • Ich komme [[aus dem|vom|von dem]] Yogastudio (das) und gehe jetzt [[auf den|zum]] Wochenmarkt (der). Danach fahre ich [[zu]] mein[[er]] Schwester (die). Sie ist gestern [[aus dem]] Ausland (das) zurückgekommen.",
    "• Sie sind ja so braun! Waren Sie verreist? • Wir sind letzte Woche [[aus]] Griechenland zurückgekommen. Wir waren zwei Wochen [[am|an dem]] Meer (das) und dann drei Tage [[in]] Athen. Unser Hotel lag [[im|in dem]] Zentrum (das). Und Sie? • Wir fliegen nächsten Monat [[in den]] Senegal (der) [[zu]] mein[[en]] Cousins (Plural). Die Kinder waren noch nie [[bei]] ihr[[er]] Tante (die). Aber die Tante war schon oft [[bei]] uns. Natürlich wohnen wir [[bei]] ihr, in Saly. Saly liegt direkt [[am|an dem]] Atlantik (der). Wir gehen also jeden Tag [[an den|zum]] Strand (der) und schwimmen [[im|in dem]] Meer (das). Einmal wollen wir auch [[nach]] Dakar fahren.",
    "• Wohin gehst du? • [[Zum|Zu dem]] Optiker (der). Meine Brille ist kaputt. Und du? Woher kommst du? • Ich komme [[vom|von dem]] Metzger (der). Vorher war ich schon [[beim|bei dem]] Schuster (der). Danach muss ich noch [[zur|zu der|in die]] Bank (die) und [[in die|zur]] Reinigung (die). Und dann gehe ich endlich [[nach]] Hause."
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Frag nach!",
   "instr": "Du hast nicht alles verstanden. Frag nach dem Wort in Klammern – benutze nur wo, wohin oder woher und das Verb aus dem Satz.",
   "source": {
    "chapter": 39,
    "training": "Lokale Präpositionen: Wo? Wohin? Woher?"
   },
   "items": [
    {
     "q": "Ich bin im (Hallenbad).",
     "pre": "",
     "end": "?",
     "ok": [
      "Wo bist du"
     ]
    },
    {
     "q": "Ich fliege nach (Lima).",
     "pre": "",
     "end": "?",
     "ok": [
      "Wohin fliegst du"
     ]
    },
    {
     "q": "Ich komme von der (Zahnärztin).",
     "pre": "",
     "end": "?",
     "ok": [
      "Woher kommst du"
     ]
    },
    {
     "q": "Ich bin auf dem (Flohmarkt).",
     "pre": "",
     "end": "?",
     "ok": [
      "Wo bist du"
     ]
    },
    {
     "q": "Ich gehe zur (Bank).",
     "pre": "",
     "end": "?",
     "ok": [
      "Wohin gehst du"
     ]
    },
    {
     "q": "Ich komme aus dem (Keller).",
     "pre": "",
     "end": "?",
     "ok": [
      "Woher kommst du"
     ]
    },
    {
     "q": "Ich fahre in den (Schwarzwald).",
     "pre": "",
     "end": "?",
     "ok": [
      "Wohin fährst du"
     ]
    },
    {
     "q": "Ich bin bei (Ayla).",
     "pre": "",
     "end": "?",
     "ok": [
      "Wo bist du"
     ]
    },
    {
     "q": "Ich komme vom (Training).",
     "pre": "",
     "end": "?",
     "ok": [
      "Woher kommst du"
     ]
    },
    {
     "q": "Ich sitze am (Fluss).",
     "pre": "",
     "end": "?",
     "ok": [
      "Wo sitzt du"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Wie bitte? Wo, wohin, woher?",
  "intro": "Lies den Satz auf der Karte. Das Ziel oder der Ort war zu leise. Frag laut nach.",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich bin in der … (Mensa)."
     ]
    ],
    "say": "Wo bist du?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich fahre nach … (Leipzig)."
     ]
    ],
    "say": "Wohin fährst du?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich komme aus der … (Bäckerei)."
     ]
    ],
    "say": "Woher kommst du?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich bin am … (Bahnhof)."
     ]
    ],
    "say": "Wo bist du?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich gehe zum … (Friseur)."
     ]
    ],
    "say": "Wohin gehst du?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich komme vom … (Sportplatz)."
     ]
    ],
    "say": "Woher kommst du?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich fliege in die … (Türkei)."
     ]
    ],
    "say": "Wohin fliegst du?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich bin bei … (Jonas)."
     ]
    ],
    "say": "Wo bist du?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich komme von … (zu Hause)."
     ]
    ],
    "say": "Woher kommst du?"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich wohne in … (Graz)."
     ]
    ],
    "say": "Wo wohnst du?"
   }
  ]
 },
 "source": {
  "chapter": 39,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.sky() +
    `<g><rect x="40" y="140" width="150" height="156" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><path d="M28 146L115 92L202 146Z" fill="var(--der)"/><rect x="94" y="226" width="42" height="70" rx="4" fill="var(--wood)"/>
<rect x="56" y="166" width="30" height="28" rx="3" fill="var(--sky1)" stroke="var(--wood)" stroke-width="3"/><rect x="144" y="166" width="30" height="28" rx="3" fill="var(--sky1)" stroke="var(--wood)" stroke-width="3"/><text x="115" y="132" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="var(--card)">SCHULE</text></g>` +
    K.arrow('M200 270Q250 250 300 270', 'var(--dat)') +
    K.shadow(360) + K.person({ x: 360, s: .85, shirt: 'var(--das)', skin: 1, hair: 'curly', armL: 'wave', face: 'open',
      under: '<rect x="18" y="-128" width="26" height="40" rx="8" fill="var(--die)"/>' }) +
    `<circle cx="438" cy="314" r="14" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><path d="M426 310q12 6 24 0M432 302q6 10 0 24" stroke="var(--ink)" stroke-width="1.6" fill="none"/>` +
    K.bubble(370, 104, 'Ich komme *aus* der Schule!', { tail: 'c' }),
    'Ein Kind mit Schultasche kommt aus der Schule und läuft nach Hause.') }));
