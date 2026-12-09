/* Kapitel 38 (A2). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 38,
 "level": "A2",
 "group": "Wo? Wohin? Woher?",
 "title": "Wo? in, an, auf und bei",
 "kicker": "beim Zahnarzt, in Accra, am Ufer",
 "intro": "Für <b>Wo?</b> brauchst du vier Präpositionen: <b>in, an, auf</b> und <b>bei</b> – alle mit <b>Dativ</b>. Aus nach wird in (in Accra), aus zu wird bei (bei Oma). Und: Ich bin <b>zu Hause</b>.",
 "hero": "Ich bin {e:beim} Arzt – und du bist {e:am} Meer?",
 "lemmas": {
  "beim": "bei",
  "am": "an",
  "im": "in"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Wohin? und Wo? nebeneinander",
   "head": [
    "",
    "Wohin? (Richtung)",
    "Wo? (Ort)"
   ],
   "rows": [
    [
     "Räume, Orte, Länder mit Artikel",
     "in + Akk.: {a:in den} Keller · {a:in die} Ukraine",
     "in + Dat.: {d:im} Keller · {d:in der} Ukraine"
    ],
    [
     "Städte, Länder ohne Artikel",
     "nach: nach Accra · nach Kenia",
     "in: in Accra · in Kenia"
    ],
    [
     "senkrechter Kontakt, Wasser",
     "an + Akk.: {a:an die} Tafel · {a:ans} Ufer",
     "an + Dat.: {d:an der} Tafel · {d:am} Ufer"
    ],
    [
     "waagerechter Kontakt",
     "auf + Akk.: {a:auf den} Turm · {a:auf die} Brücke",
     "auf + Dat.: {d:auf dem} Turm · {d:auf der} Brücke"
    ],
    [
     "Personen, Berufe, Aktivitäten, Firmen",
     "zu + Dat.: zu Kofi · {d:zur} Physiotherapeutin · {d:zum} Tanzen",
     "bei + Dat.: bei Kofi · {d:bei der} Physiotherapeutin · {d:beim} Tanzen · bei Bosch"
    ],
    [
     "Zuhause",
     "nach Hause",
     "zu Hause"
    ]
   ],
   "hl": [
    1,
    4,
    5
   ],
   "foot": "Nur zwei Präpositionen wechseln: <b>nach → in</b> und <b>zu → bei</b>. in, an und auf bleiben – nur der Fall wechselt vom Akkusativ zum Dativ. Bei Wo? steht immer der Dativ."
  },
  {
   "type": "cards",
   "title": "Die vier Wo-Präpositionen",
   "min": "13rem",
   "items": [
    {
     "t": "in + Dativ",
     "k": "d",
     "icon": "house",
     "p": "drinnen: Räume, Gebäude, Länder mit Artikel – auch Garten, Park, Wald, Schwimmbad, Berge (Plural); und vor Städten und Ländern ohne Artikel",
     "ex": "Sie ist {d:im} Garten. Er wohnt {d:in den} Bergen. Wir leben in Kenia."
    },
    {
     "t": "an + Dativ",
     "k": "b",
     "icon": "panel-left",
     "p": "seitlich, senkrechter Kontakt – und am Wasser",
     "ex": "Ich warte {d:an der} Ampel. Wir zelten {d:am} Fluss."
    },
    {
     "t": "auf + Dativ",
     "k": "ok",
     "icon": "layers",
     "p": "oben auf einer Fläche, waagerechter Kontakt – auch Märkte und Feste",
     "ex": "Die Kinder spielen {d:auf dem} Hof. Wir sind {d:auf einer} Hochzeit."
    },
    {
     "t": "bei + Dativ",
     "k": "n",
     "icon": "user-round",
     "p": "bei Personen (in ihrer Wohnung), Berufen (in der Praxis, im Laden), Firmen (dort arbeiten, dort kaufen) und Aktivitäten (während)",
     "ex": "Ich bin {d:bei} Lena. Er arbeitet bei Bosch. Sie liest {d:beim} Frühstück."
    }
   ]
  },
  {
   "type": "cards",
   "title": "Am, im oder auf dem Wasser?",
   "min": "12rem",
   "items": [
    {
     "t": "am Wasser",
     "k": "b",
     "icon": "tent",
     "p": "am Rand, an Land",
     "ex": "Kato liegt {d:am} Wasser und liest."
    },
    {
     "t": "im Wasser",
     "k": "d",
     "icon": "waves",
     "p": "drin, man schwimmt",
     "ex": "Die Kinder planschen {d:im} Wasser."
    },
    {
     "t": "auf dem Wasser",
     "k": "ok",
     "icon": "sailboat",
     "p": "oben drauf: Boot, Luftmatratze",
     "ex": "Ein Kanu treibt {d:auf dem} Wasser."
    }
   ],
   "foot": "Genauso: Amara sitzt {d:am} Laptop und schreibt (davor, sie arbeitet). Die Katze liegt {d:auf dem} Laptop (oben drauf)."
  },
  {
   "type": "grid",
   "title": "Kurzformen im Dativ",
   "head": [
    "",
    "Kurzform",
    "Beispiel"
   ],
   "rows": [
    [
     "in + dem",
     "{d:im}",
     "Wir sitzen {d:im} Wartezimmer."
    ],
    [
     "an + dem",
     "{d:am}",
     "Treffen wir uns {d:am} Brunnen?"
    ],
    [
     "bei + dem",
     "{d:beim}",
     "Jonas ist {d:beim} Friseur."
    ]
   ],
   "foot": "Feminin gibt es keine Kurzform: {d:in der} Küche, {d:an der} Kasse, {d:bei der} Ärztin. Die lange Form (in dem, bei dem) ist möglich, aber seltener."
  },
  {
   "type": "note",
   "title": "Achtung: zu Hause",
   "text": "Wo? → Ich bin {e:zu Hause}. Wohin? → Ich gehe {e:nach Hause}. Bei anderen Personen sagt man bei: Ich bin {d:bei} meiner Oma."
  },
  {
   "type": "merk",
   "text": "Wo? → immer {d:Dativ}: {e:in, an, auf, bei}. Städte und Länder ohne Artikel: {e:in} Wien (nicht nach). Personen: {e:bei} Oma (nicht zu)."
  },
  {
   "type": "note",
   "title": "Wohin und Woher",
   "text": "Die Richtung (nach Wien, zum Arzt, in den Park) steht in Kapitel 37, die Herkunft (aus Wien, vom Arzt, aus dem Park) in Kapitel 39. Warum in, an und auf zwei Fälle haben, erklärt Kapitel 36."
  }
 ],
 "examples": [
  "Meine Schwester studiert {e:in} Leipzig.",
  "Sie wohnt {d:bei} einer Gastfamilie.",
  "Heute ist sie {d:beim} Zahnarzt.",
  "Danach sitzt sie {d:im} Café {d:am} Marktplatz.",
  "Am Wochenende sind wir {d:auf dem} Flohmarkt.",
  "Am Abend bin ich {e:zu} Hause.",
  "Der Schlüssel hängt {d:an der} Garderobe."
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "choice",
   "title": "Welche Präposition passt?",
   "instr": "Wo? Welche Präposition passt zu allen drei Orten? Wähle.",
   "source": {
    "chapter": 38,
    "exercise": "1"
   },
   "items": [
    "((an|auf|in|bei)) … der Kasse · dem Teich · der Tafel",
    "((an|auf|in|bei)) … dem Bildschirm · der Ampel · dem Ufer",
    "((auf|an|in|bei)) … dem Balkon · der Brücke · dem Flohmarkt",
    "((auf|an|in|bei)) … der Wiese · dem Gipfel · einer Hochzeit",
    "((in|an|auf|bei)) … dem Wald · der Mongolei · Lissabon",
    "((in|an|auf|bei)) … Ghana · dem Keller · der Apotheke",
    "((bei|an|auf|in)) … meinem Onkel · dem Zahnarzt · Zara",
    "((bei|an|auf|in)) … dem Frühstück · Herrn Weber · euch"
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Wo bist du gerade?",
   "instr": "Ergänze die Präposition. Wo zwei Lücken sind: zuerst die lange Form, dann die Kurzform.",
   "source": {
    "chapter": 38,
    "exercise": "2"
   },
   "items": [
    "[[an]] dem / [[am]] Ufer",
    "[[in]] Kairo",
    "[[auf]] dem Bauernhof",
    "[[in]] dem / [[im]] Baumarkt",
    "[[bei]] Zara",
    "[[bei]] dem / [[beim]] Zahnarzt",
    "[[bei]] meinem Onkel",
    "[[in]] Brasilien",
    "[[an]] dem / [[am]] Fluss",
    "[[in]] dem / [[im]] Theater",
    "[[auf]] dem Gipfel",
    "[[in]] den Weinbergen",
    "[[zu]] Hause",
    "[[in]] dem / [[im]] Park",
    "[[in]] dem / [[im]] Hallenbad",
    "[[in]] den Niederlanden",
    "[[an]] der Kasse",
    "[[auf]] einer Insel"
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "fill",
   "title": "Meine Lieblingsorte",
   "instr": "Ergänze Präposition und Artikel im Dativ (oder die Kurzform). Bei mein/ein ergänzt du die Endung extra.",
   "source": {
    "chapter": 38,
    "exercise": "3"
   },
   "items": [
    "Wo lernst du am liebsten? – [[am|an dem]] Schreibtisch (der) · [[in der]] Bibliothek (die) · [[im|in dem]] Café (das) · [[auf dem]] Balkon (der) · [[im|in dem]] Garten (der) · [[bei]] mein[[er]] Freundin (die)",
    "Wo arbeiten deine Verwandten? – [[in|an]] ein[[er]] Schule (die) · [[bei]] Bosch · [[in]] Stuttgart · [[am|an dem]] Laptop (der) · [[auf dem]] Bau (der) · [[auf]] ein[[em]] Bauernhof (der)",
    "Wo feierst du deinen Geburtstag? – [[in]] ein[[er]] Bar (die) · [[am|an dem]] See (der) · [[bei]] mein[[en]] Eltern (Plural) · [[auf dem]] Dach (das) · [[in]] Marrakesch · [[im|in dem]] Park (der)",
    "Wo übernachtest du auf Reisen? – [[in]] ein[[er]] Jugendherberge (die) · [[auf dem]] Zeltplatz (der) · [[bei]] mein[[em]] Cousin (der) · [[im|in dem]] Wohnmobil (das) · [[im|in dem]] Nachtzug (der)",
    "Wo kaufst du ein? – [[auf dem]] Wochenmarkt (der) · [[im|in dem]] Bioladen (der) · [[beim|bei dem]] Metzger (der) · [[im|in dem]] Internet (das) · [[bei]] Lidl · [[am|an dem|im|in dem]] Kiosk (der) · [[in der]] Drogerie (die)"
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "Urlaub in Kanada",
   "instr": "Ergänze die Präposition – und den Artikel, wo einer fehlt.",
   "source": {
    "chapter": 38,
    "exercise": "4"
   },
   "items": [
    "Ich bin gerade [[in]] Kanada [[bei]] meinem Onkel Malik.",
    "Er arbeitet [[bei]] Air Canada und hat zwei Wochen frei.",
    "Diese Woche sind wir zusammen [[in]] Vancouver. Jeden Vormittag sind wir [[beim|bei dem]] Kajakfahren.",
    "Heute Morgen war ich schon [[in der]] Bäckerei (die) an der Ecke, jetzt sitzen wir [[im|in dem]] Café (das).",
    "Gestern waren wir [[auf einem|in einem]] Boot (ein) und haben Wale gesehen.",
    "Am Nachmittag lagen wir [[am|an dem]] Strand (der), und ich war sogar [[im|in dem]] Meer (das).",
    "Morgen sind wir [[in den]] Bergen (Plural)."
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "fill",
   "title": "Wo ist Zehra? Wohin geht sie dann?",
   "instr": "Erst Wo? (Dativ), dann Wohin?. Ergänze Präposition und Artikel oder die Kurzform.",
   "source": {
    "chapter": 38,
    "exercise": "5"
   },
   "items": [
    "Zehra ist [[beim|bei dem]] Zahnarzt (der). Dann geht sie [[zum|zu dem]] Bäcker (der).",
    "Zehra ist [[bei]] Zara. Dann geht sie [[auf den|zum]] Flohmarkt (der).",
    "Zehra ist [[im|in dem]] Hallenbad (das). Dann geht sie [[nach]] Hause.",
    "Zehra ist [[zu]] Hause. Dann geht sie [[an den|zum]] Esstisch (der).",
    "Zehra sitzt [[am|an dem]] Laptop (der). Dann geht sie [[in die|zur]] Bibliothek (die).",
    "Zehra ist [[in der]] Küche (die). Dann geht sie [[ins|in das]] Wohnzimmer (das).",
    "Zehra steht [[am|an dem]] Fenster (das). Dann geht sie [[auf den]] Balkon (der).",
    "Zehra ist [[in der]] Turnhalle (die). Dann geht sie [[zum|zu dem|ins]] Training (das).",
    "Zehra ist [[beim|bei dem]] Tanzen (das). Dann geht sie [[zu]] ihr[[em]] Freund (der)."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Wo sind alle?",
  "intro": "Sag laut, wo die Person gerade ist. Denk an in, an, auf oder bei – und an den Dativ.",
  "items": [
   {
    "cue": [
     [
      "n",
      "user-round",
      "Kato"
     ],
     [
      "x",
      "scissors",
      "der Friseur"
     ]
    ],
    "say": "Kato ist {d:beim} Friseur."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Amara"
     ],
     [
      "x",
      "map-pin",
      "Lagos"
     ]
    ],
    "say": "Amara ist {e:in} Lagos."
   },
   {
    "cue": [
     [
      "n",
      "users",
      "die Kinder"
     ],
     [
      "x",
      "trees",
      "der Spielplatz"
     ]
    ],
    "say": "Die Kinder sind {d:auf dem} Spielplatz."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Lena"
     ],
     [
      "x",
      "waves",
      "der See"
     ]
    ],
    "say": "Lena ist {d:am} See."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Jonas"
     ],
     [
      "x",
      "house",
      "Hause"
     ]
    ],
    "say": "Jonas ist {e:zu} Hause."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Wanjiru"
     ],
     [
      "x",
      "user-round",
      "ihre Tante"
     ]
    ],
    "say": "Wanjiru ist {d:bei ihrer} Tante."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Kofi"
     ],
     [
      "x",
      "flag",
      "die Schweiz"
     ]
    ],
    "say": "Kofi ist {d:in der} Schweiz."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Ayla"
     ],
     [
      "x",
      "monitor",
      "der Computer"
     ]
    ],
    "say": "Ayla sitzt {d:am} Computer."
   }
  ]
 },
 "source": {
  "chapter": 38,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(`<rect width="260" height="360" fill="var(--wall)"/><rect y="296" width="260" height="64" fill="var(--floor)"/>
<rect x="40" y="56" width="70" height="70" rx="10" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><path d="M75 70v42M54 91h42" stroke="var(--die)" stroke-width="12"/>
<rect x="260" width="260" height="360" fill="var(--sky1)"/><circle cx="460" cy="64" r="26" fill="var(--sun)"/><rect x="260" y="210" width="260" height="70" style="fill:color-mix(in srgb,var(--der) 55%,var(--sky2))"/><rect x="260" y="276" width="260" height="84" fill="var(--floor)"/>
<path d="M300 236q12-8 24 0t24 0M420 252q12-8 24 0t24 0" stroke="var(--card)" stroke-width="3" fill="none" opacity=".8"/><path d="M258 0V360" stroke="var(--card)" stroke-width="6"/>` +
    K.shadow(140) + K.person({ x: 140, y: 340, shirt: 'var(--der)', skin: 1, hair: 'short', glasses: true, armR: 'chest', face: 'flat', extra: '<rect x="12" y="-176" width="12" height="22" rx="3" fill="var(--ink)"/>' }) +
    K.shadow(390, 40, 320) + K.person({ x: 390, y: 320, shirt: 'var(--nom)', skin: 3, hair: 'long', hc: 'var(--hair4)', armL: 'chest', armR: 'up', face: 'open', extra: '<rect x="-24" y="-176" width="12" height="22" rx="3" fill="var(--ink)"/>' }) +
    K.bubble(150, 150, 'Ich bin *beim* Arzt.', { tail: 'c' }) + K.bubble(380, 104, 'Ich bin *am* Meer!', { tail: 'c' }),
    'Ein Telefongespräch: Links ist ein Mann beim Arzt. Rechts ist eine Frau am Meer.') }));
