/* Kapitel 42 (A2). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 42,
 "level": "A2",
 "group": "Adjektive und Vergleiche",
 "title": "Der Komparativ: Vergleiche mit als und wie",
 "kicker": "heller als, genauso schnell wie",
 "intro": "Mit dem <b>Komparativ</b> sagst du, was mehr oder anders ist: klein → klein<b>er</b>. Ist etwas anders, vergleichst du mit <b>als</b>. Ist es gleich, sagst du <b>so … wie</b>.",
 "hero": "Tom ist {e:größer als} Lea – aber Lea ist {e:schneller}.",
 "lemmas": {
  "größer": "groß",
  "schneller": "schnell",
  "älter": "alt",
  "besser": "gut",
  "mehr": "viel",
  "lieber": "gern",
  "teurer": "teuer",
  "höher": "hoch",
  "kürzer": "kurz",
  "wärmer": "warm"
 },
 "understand": [
  {
   "type": "grid",
   "title": "So bildest du den Komparativ",
   "head": [
    "",
    "Grundform",
    "Komparativ"
   ],
   "rows": [
    [
     "immer: + -er",
     "billig · leise · gefährlich",
     "billig{e:er} · leise{e:r} · gefährlich{e:er}"
    ],
    [
     "oft mit Umlaut (a, o, u → ä, ö, ü)",
     "warm · kalt · lang · groß · jung · kurz · dumm · klug",
     "w{e:ä}rm{e:er} · k{e:ä}lt{e:er} · l{e:ä}ng{e:er} · gr{e:ö}ß{e:er} · j{e:ü}ng{e:er} · k{e:ü}rz{e:er} · d{e:ü}mm{e:er} · kl{e:ü}g{e:er}"
    ],
    [
     "ohne Umlaut",
     "laut · schnell · voll · bunt",
     "laut{e:er} · schnell{e:er} · voll{e:er} · bunt{e:er}"
    ]
   ],
   "foot": "Das Signal des Komparativs ist immer <b>-er</b>. Endet das Adjektiv schon auf -e, kommt nur <b>-r</b> dazu: leise → leise<b>r</b>. Viele kurze Adjektive mit a, o, u bekommen einen Umlaut – lern sie am besten mit dem Komparativ zusammen."
  },
  {
   "type": "cards",
   "title": "Achtung: Diese Formen sind besonders",
   "min": "11rem",
   "items": [
    {
     "t": "gut → besser",
     "k": "f",
     "icon": "triangle-alert",
     "ex": "Der Tee ist {e:besser}."
    },
    {
     "t": "viel → mehr",
     "k": "f",
     "icon": "triangle-alert",
     "ex": "Ich brauche {e:mehr} Zeit."
    },
    {
     "t": "gern → lieber",
     "k": "f",
     "icon": "triangle-alert",
     "ex": "Ich laufe {e:lieber}."
    },
    {
     "t": "hoch → höher",
     "k": "f",
     "icon": "triangle-alert",
     "p": "Das <b>c</b> fällt weg.",
     "ex": "Der Turm ist {e:höher}."
    },
    {
     "t": "teuer → teurer",
     "k": "f",
     "icon": "triangle-alert",
     "p": "Das <b>e</b> vor dem r fällt weg. Ebenso: dunkel → dunkler, sauer → saurer.",
     "ex": "Das Taxi ist {e:teurer}."
    },
    {
     "t": "nah → näher",
     "k": "f",
     "icon": "triangle-alert",
     "ex": "Der Bäcker ist {e:näher}."
    }
   ]
  },
  {
   "type": "cards",
   "title": "Vergleichen: gleich oder anders?",
   "min": "14rem",
   "items": [
    {
     "t": "gleich: … wie",
     "k": "ok",
     "icon": "equal",
     "p": "<b>so / genauso / gleich</b> + Grundform + <b>wie</b>",
     "ex": "Kato: 1,80 m · Lina: 1,80 m → Kato ist {e:genauso groß wie} Lina."
    },
    {
     "t": "anders: … als",
     "k": "ac",
     "icon": "scale",
     "p": "Komparativ + <b>als</b>. Mit <b>viel</b> oder <b>noch</b> wird der Unterschied größer.",
     "ex": "Der Bus: 60 km/h · der Zug: 200 km/h → Der Zug ist {e:viel schneller als} der Bus."
    },
    {
     "t": "weniger: nicht so … wie",
     "k": "b",
     "icon": "equal-not",
     "p": "<b>nicht so</b> + Grundform + <b>wie</b>",
     "ex": "Der Bus ist {e:nicht so schnell wie} der Zug."
    }
   ]
  },
  {
   "type": "merk",
   "text": "Gleich → Grundform + {e:wie}. Anders → Komparativ (-er) + {e:als}."
  },
  {
   "type": "note",
   "title": "Vor dem Nomen: Komparativ + Adjektivendung",
   "text": "Steht der Komparativ vor einem Nomen, bekommt er zusätzlich die normale Adjektivendung: das schneller{e:e} Rad · ein größer{e:es} Zimmer · mit dem älter{e:en} Bruder · Wir haben die besser{e:e} Idee. Nach dem Verb gibt es keine Endung: Unsere Idee ist besser."
  },
  {
   "type": "note",
   "title": "mehr und lieber bleiben immer gleich",
   "text": "{e:mehr} und {e:lieber} haben nie eine Endung: mehr Geld, mehr Bücher, mit mehr Zeit. Ich trinke lieber Wasser."
  },
  {
   "type": "cards",
   "title": "besser oder lieber?",
   "min": "14rem",
   "items": [
    {
     "t": "besser (von gut)",
     "k": "n",
     "icon": "thumbs-up",
     "p": "Wie ist die Qualität?",
     "ex": "Die Pizza schmeckt {e:besser als} die Pasta."
    },
    {
     "t": "lieber (von gern)",
     "k": "d",
     "icon": "heart",
     "p": "Was magst du mehr? Was machst du mehr gern?",
     "ex": "Ich esse {e:lieber} Pizza {e:als} Pasta."
    }
   ]
  },
  {
   "type": "note",
   "title": "Nach als und wie: dieselbe Form",
   "text": "Was du vergleichst, steht in derselben Form wie sein Partner im Satz: {n:Ich} spiele genauso gut wie {n:du}. · Ich mag {a:meinen Onkel} genauso gern wie {a:meinen Opa}. · In meiner Stadt ist es ruhiger als {d:in deiner Stadt}."
  },
  {
   "type": "note",
   "title": "Häufige Frage: Warum mal wie, mal als?",
   "text": "Frag dich: Ist es gleich? Dann nimm die Grundform und {e:wie}: Ich bin so alt wie du. Ist es anders? Dann nimm den Komparativ und {e:als}: Ich bin älter als du. Ein Komparativ mit wie ist falsch."
  }
 ],
 "examples": [
  "Der Zug ist {e:schneller als} der Bus.",
  "Im Juli ist es {e:wärmer als} im April.",
  "Meine Schwester ist {e:genauso alt wie} mein Cousin.",
  "Ich trinke {e:lieber} Tee {e:als} Kaffee.",
  "Das Taxi ist {e:viel teurer als} die Straßenbahn.",
  "Heute ist es {e:nicht so kalt wie} gestern.",
  "Wir brauchen eine {e:größere} Wohnung.",
  "Er hat {e:mehr} Zeit {e:als} ich."
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "fill",
   "title": "Komparativ bilden",
   "instr": "Schreib den Komparativ.",
   "source": {
    "chapter": 42,
    "exercise": "1"
   },
   "items": [
    "dünn → [[dünner]]",
    "billig → [[billiger]]",
    "gefährlich → [[gefährlicher]]",
    "leise → [[leiser]]",
    "kalt → [[kälter]]",
    "dumm → [[dümmer]]",
    "kurz → [[kürzer]]",
    "hoch → [[höher]]",
    "gut → [[besser]]",
    "viel → [[mehr]]",
    "gern → [[lieber]]",
    "dunkel → [[dunkler]]",
    "teuer → [[teurer]]",
    "nah → [[näher]]"
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "Unser Sonnensystem",
   "instr": "Schreib den Komparativ.",
   "source": {
    "chapter": 42,
    "exercise": "2"
   },
   "items": [
    "Der Jupiter ist (groß) [[größer]] als die Erde, aber der Mars ist (klein) [[kleiner]] als die Erde.",
    "Der Saturn hat (viel) [[mehr]] Monde als der Mars.",
    "Auf der Venus ist es (heiß) [[heißer]] als bei uns, und auf dem Mars ist es (kalt) [[kälter]].",
    "Ein Berg auf dem Mars ist mehr als doppelt so hoch wie der Mount Everest – er ist viel (hoch) [[höher]].",
    "Eine Reise zum Mars ist sicher (teuer) [[teurer]] als eine Reise zum Mond.",
    "Mit seinen Ringen ist der Saturn vielleicht (bekannt) [[bekannter]] als der Uranus."
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "choice",
   "title": "als oder wie?",
   "instr": "Gleich oder anders? Wähle als oder wie.",
   "source": {
    "chapter": 42,
    "exercise": "extra"
   },
   "items": [
    "Mein Bruder ist zwei Jahre älter ((als|wie)) ich.",
    "Die Hose ist genauso teuer ((wie|als)) der Pullover.",
    "Heute ist es nicht so kalt ((wie|als)) gestern.",
    "Der Zug ist viel schneller ((als|wie)) der Bus.",
    "Sie singt so schön ((wie|als)) ein Vogel.",
    "Ich lese lieber Krimis ((als|wie)) Liebesromane.",
    "Das neue Handy kostet doppelt so viel ((wie|als)) das alte.",
    "Im Dorf ist es ruhiger ((als|wie)) in der Stadt.",
    "Mein Tee ist gleich heiß ((wie|als)) deiner.",
    "Er verdient mehr ((als|wie)) seine Chefin."
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "match",
   "title": "Satzhälften verbinden",
   "instr": "Welcher Satzteil passt? Achte auf als und wie.",
   "source": {
    "chapter": 42,
    "exercise": "3"
   },
   "items": [
    {
     "l": "Im Sommer esse ich lieber Eis …",
     "r": "… als Schokolade."
    },
    {
     "l": "Meinen Hund mag ich genauso gern …",
     "r": "… wie meine Katze."
    },
    {
     "l": "Gartenarbeit finde ich so entspannend …",
     "r": "… wie Yoga."
    },
    {
     "l": "Heute ist es fast so warm …",
     "r": "… wie im Juli."
    },
    {
     "l": "Den Lehrer verstehe ich besser …",
     "r": "… als seine Kollegin."
    },
    {
     "l": "Wir fahren öfter mit dem Bus …",
     "r": "… als mit der Straßenbahn."
    },
    {
     "l": "Mein Sohn ist schon genauso groß …",
     "r": "… wie sein Vater."
    },
    {
     "l": "Das Konzert gestern war lauter …",
     "r": "… als das Konzert im Mai."
    }
   ]
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Vergleiche",
   "instr": "Schreib einen Vergleichssatz mit wie oder als. Benutze die Wörter in Klammern.",
   "source": {
    "chapter": 42,
    "exercise": "4"
   },
   "items": [
    {
     "q": "50 m Schwimmen – Amara: 40 Sekunden · Kato: 40 Sekunden (schnell schwimmen)",
     "pre": "Amara",
     "end": ".",
     "ok": [
      "schwimmt genauso schnell wie Kato",
      "schwimmt so schnell wie Kato",
      "schwimmt gleich schnell wie Kato",
      "schwimmt genau so schnell wie Kato",
      "schwimmt ebenso schnell wie Kato"
     ]
    },
    {
     "q": "50 m Schwimmen – Jonas: 32 Sekunden · Amara und Kato: 40 Sekunden (schnell schwimmen)",
     "pre": "Jonas",
     "end": ".",
     "ok": [
      "schwimmt schneller als Amara und Kato",
      "schwimmt viel schneller als Amara und Kato",
      "schwimmt noch schneller als Amara und Kato"
     ]
    },
    {
     "q": "mein Glas: 200 ml · dein Glas: 200 ml (in meinem Glas · in deinem Glas · viel Saft · sein)",
     "pre": "In meinem Glas",
     "end": ".",
     "ok": [
      "ist genauso viel Saft wie in deinem Glas",
      "ist so viel Saft wie in deinem Glas",
      "ist gleich viel Saft wie in deinem Glas",
      "ist genau so viel Saft wie in deinem Glas",
      "ist ebenso viel Saft wie in deinem Glas",
      "ist genauso viel Saft wie in deinem",
      "ist so viel Saft wie in deinem",
      "ist gleich viel Saft wie in deinem",
      "ist genau so viel Saft wie in deinem",
      "ist ebenso viel Saft wie in deinem"
     ]
    },
    {
     "q": "Ninas Glas: 400 ml · mein Glas und dein Glas: 200 ml (in Ninas Glas · viel Saft · in meinem und deinem Glas · sein)",
     "pre": "In Ninas Glas",
     "end": ".",
     "ok": [
      "ist mehr Saft als in meinem und deinem Glas",
      "ist mehr Saft als in meinem und in deinem Glas",
      "ist viel mehr Saft als in meinem und deinem Glas",
      "ist viel mehr Saft als in meinem und in deinem Glas",
      "ist noch mehr Saft als in meinem und deinem Glas",
      "ist noch mehr Saft als in meinem und in deinem Glas"
     ]
    },
    {
     "q": "Oma: 6 Uhr · Opa: 6 Uhr (Oma · früh aufstehen · Opa)",
     "pre": "Oma",
     "end": ".",
     "ok": [
      "steht genauso früh auf wie Opa",
      "steht so früh auf wie Opa",
      "steht gleich früh auf wie Opa",
      "steht genau so früh auf wie Opa",
      "steht ebenso früh auf wie Opa",
      "steht genauso früh wie Opa auf",
      "steht so früh wie Opa auf",
      "steht gleich früh wie Opa auf",
      "steht genau so früh wie Opa auf",
      "steht ebenso früh wie Opa auf"
     ]
    },
    {
     "q": "Kofi: 5 Uhr · Oma und Opa: 6 Uhr (Kofi · früh aufstehen · Oma und Opa)",
     "pre": "Kofi",
     "end": ".",
     "ok": [
      "steht früher auf als Oma und Opa",
      "steht früher als Oma und Opa auf",
      "steht noch früher auf als Oma und Opa",
      "steht noch früher als Oma und Opa auf"
     ]
    },
    {
     "q": "die Kirche: 30 m · das Rathaus: 30 m (in unserem Dorf · die Kirche · das Rathaus · hoch sein)",
     "pre": "In unserem Dorf",
     "end": ".",
     "ok": [
      "ist die Kirche genauso hoch wie das Rathaus",
      "ist die Kirche so hoch wie das Rathaus",
      "ist die Kirche gleich hoch wie das Rathaus",
      "ist die Kirche genau so hoch wie das Rathaus",
      "ist die Kirche ebenso hoch wie das Rathaus"
     ]
    },
    {
     "q": "der Wasserturm: 45 m · die Kirche: 30 m (der Wasserturm · die Kirche · hoch sein)",
     "pre": "Der Wasserturm",
     "end": ".",
     "ok": [
      "ist höher als die Kirche",
      "ist viel höher als die Kirche",
      "ist noch höher als die Kirche"
     ]
    }
   ]
  },
  {
   "id": "u7",
   "type": "type",
   "title": "besser oder lieber?",
   "instr": "Antworte kurz mit besser als oder lieber als.",
   "source": {
    "chapter": 42,
    "exercise": "5"
   },
   "items": [
    {
     "q": "Schmeckt die Suppe gut? (dein Eintopf)",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "besser als dein Eintopf"
     ]
    },
    {
     "q": "Möchtest du gern einen Saft? (einen Kakao)",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "lieber als einen Kakao"
     ]
    },
    {
     "q": "Findest du den Film gut? (das Buch)",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "besser als das Buch"
     ]
    },
    {
     "q": "Isst du gern Reis? (Nudeln)",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "lieber als Nudeln"
     ]
    },
    {
     "q": "Fährst du gern Fahrrad? (Auto)",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "lieber als Auto"
     ]
    },
    {
     "q": "Steht dir die Mütze gut? (der Hut)",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "besser als der Hut"
     ]
    },
    {
     "q": "Hörst du gern Jazz? (Rockmusik)",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "lieber als Rockmusik"
     ]
    },
    {
     "q": "Schläfst du im neuen Bett gut? (im alten Bett)",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "besser als im alten Bett"
     ]
    }
   ]
  },
  {
   "id": "u4",
   "type": "fill",
   "title": "Komparativ vor dem Nomen",
   "instr": "Schreib das Wort in der richtigen Form – mit Endung oder ohne Endung.",
   "source": {
    "chapter": 42,
    "exercise": "6"
   },
   "items": [
    "Kato ist Lindas (älter) [[älterer]] Bruder, und Mo ist sein Freund. Mo ist genauso (alt) [[alt]] wie Kato. Er hat eine (jünger) [[jüngere]] und eine (älter) [[ältere]] Schwester.",
    "Ruth wohnt (lieber) [[lieber]] in großen Städten. Ihr Mann sagt: Die (größer) [[größeren]] Städte sind nicht immer (schöner) [[schöner]] als die (kleiner) [[kleineren]] Orte.",
    "Die (jünger) [[jüngere]] Tochter meiner Nachbarin studiert in Accra, die (älter) [[ältere]] Tochter arbeitet in einer Bank.",
    "Wir suchen eine (größer) [[größere]] Wohnung mit einem (heller) [[helleren]] Wohnzimmer."
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Und das andere?",
   "instr": "Antworte mit Der/Die/Das andere ist … und dem Komparativ.",
   "source": {
    "chapter": 42,
    "training": "Komparativ und Vergleichssätze"
   },
   "items": [
    {
     "q": "Der Koffer ist schwer.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der andere ist schwerer",
      "Der andere ist noch schwerer",
      "Der andere ist viel schwerer"
     ]
    },
    {
     "q": "Die Wohnung ist hell.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die andere ist heller",
      "Die andere ist noch heller",
      "Die andere ist viel heller"
     ]
    },
    {
     "q": "Das Hotel ist teuer.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das andere ist teurer",
      "Das andere ist noch teurer",
      "Das andere ist viel teurer"
     ]
    },
    {
     "q": "Der Turm ist hoch.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der andere ist höher",
      "Der andere ist noch höher",
      "Der andere ist viel höher"
     ]
    },
    {
     "q": "Die Suppe ist warm.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die andere ist wärmer",
      "Die andere ist noch wärmer",
      "Die andere ist viel wärmer"
     ]
    },
    {
     "q": "Das Kleid ist kurz.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das andere ist kürzer",
      "Das andere ist noch kürzer",
      "Das andere ist viel kürzer"
     ]
    },
    {
     "q": "Der Kuchen ist gut.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der andere ist besser",
      "Der andere ist noch besser",
      "Der andere ist viel besser"
     ]
    },
    {
     "q": "Die Straße ist lang.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die andere ist länger",
      "Die andere ist noch länger",
      "Die andere ist viel länger"
     ]
    },
    {
     "q": "Das Handy ist modern.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das andere ist moderner",
      "Das andere ist noch moderner",
      "Das andere ist viel moderner"
     ]
    },
    {
     "q": "Der Hund ist klug.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der andere ist klüger",
      "Der andere ist noch klüger",
      "Der andere ist viel klüger"
     ]
    },
    {
     "q": "Die Sängerin ist berühmt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die andere ist berühmter",
      "Die andere ist noch berühmter",
      "Die andere ist viel berühmter"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Das andere ist noch …",
  "intro": "Hör den Satz und sag: Das andere ist noch mehr so.",
  "altLabel": "Mit als",
  "items": [
   {
    "cue": [
     [
      "x",
      "briefcase",
      "der Koffer · schwer"
     ]
    ],
    "say": "Der andere ist {e:schwerer}.",
    "alt": "Der andere ist {e:schwerer als} dieser."
   },
   {
    "cue": [
     [
      "x",
      "house",
      "die Wohnung · hell"
     ]
    ],
    "say": "Die andere ist {e:heller}.",
    "alt": "Die andere ist {e:heller als} diese."
   },
   {
    "cue": [
     [
      "x",
      "hotel",
      "das Hotel · teuer"
     ]
    ],
    "say": "Das andere ist {e:teurer}.",
    "alt": "Das andere ist {e:teurer als} dieses."
   },
   {
    "cue": [
     [
      "x",
      "tower-control",
      "der Turm · hoch"
     ]
    ],
    "say": "Der andere ist {e:höher}.",
    "alt": "Der andere ist {e:höher als} dieser."
   },
   {
    "cue": [
     [
      "x",
      "soup",
      "die Suppe · warm"
     ]
    ],
    "say": "Die andere ist {e:wärmer}.",
    "alt": "Die andere ist {e:wärmer als} diese."
   },
   {
    "cue": [
     [
      "x",
      "shirt",
      "das Kleid · kurz"
     ]
    ],
    "say": "Das andere ist {e:kürzer}.",
    "alt": "Das andere ist {e:kürzer als} dieses."
   },
   {
    "cue": [
     [
      "x",
      "cake",
      "der Kuchen · gut"
     ]
    ],
    "say": "Der andere ist {e:besser}.",
    "alt": "Der andere ist {e:besser als} dieser."
   },
   {
    "cue": [
     [
      "x",
      "route",
      "die Straße · lang"
     ]
    ],
    "say": "Die andere ist {e:länger}.",
    "alt": "Die andere ist {e:länger als} diese."
   },
   {
    "cue": [
     [
      "x",
      "smartphone",
      "das Handy · modern"
     ]
    ],
    "say": "Das andere ist {e:moderner}.",
    "alt": "Das andere ist {e:moderner als} dieses."
   },
   {
    "cue": [
     [
      "x",
      "dog",
      "der Hund · klug"
     ]
    ],
    "say": "Der andere ist {e:klüger}.",
    "alt": "Der andere ist {e:klüger als} dieser."
   },
   {
    "cue": [
     [
      "x",
      "mic",
      "die Sängerin · berühmt"
     ]
    ],
    "say": "Die andere ist {e:berühmter}.",
    "alt": "Die andere ist {e:berühmter als} diese."
   }
  ]
 },
 "source": {
  "chapter": 42,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.room(false) +
    `<rect x="250" y="70" width="18" height="226" fill="var(--card)" stroke="var(--line)" stroke-width="1.5"/>${Array.from({ length: 12 }, (_, i) => `<path d="M250 ${86 + i * 18}h${i % 2 ? 8 : 14}" stroke="var(--ink)" stroke-width="1.5"/>`).join('')}` +
    K.shadow(180) + K.person({ x: 180, s: 1.12, shirt: 'var(--der)', skin: 1, hair: 'short', armR: 'hip' }) +
    K.shadow(340) + K.person({ x: 340, s: .86, shirt: 'var(--die)', skin: 4, hair: 'long', hc: 'var(--hair4)', armL: 'up', face: 'open' }) +
    K.arrow('M150 112H300', 'var(--faint)') + K.tag(180, 70, 'größer', 'der') + K.tag(400, 120, 'kleiner', 'die'),
    'Tom und Lea stehen neben einem Maßband. Tom ist größer, Lea ist kleiner.') }));
