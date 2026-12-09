/* Kapitel 80 (B1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 80,
 "level": "B1",
 "group": "Konnektoren und Vergleiche",
 "title": "Zweiteilige Konnektoren: beides, keins oder eins",
 "kicker": "weder Kaffee noch Tee",
 "intro": "Manche Konnektoren haben zwei Teile: weder … noch, entweder … oder, nicht nur …, sondern auch und sowohl … als auch. Sie verbinden zwei Wörter oder Satzteile und sagen: beides, keins von beiden oder nur eins.",
 "hero": "Ich trinke {e:weder} Kaffee {e:noch} Tee – nur Wasser.",
 "lemmas": {
  "weder": "weder",
  "noch": "noch",
  "entweder": "entweder",
  "sowohl": "sowohl",
  "zwar": "zwar",
  "sondern": "sondern"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Die vier Paare",
   "head": [
    "Paar",
    "Bedeutung",
    "Beispiel"
   ],
   "rows": [
    [
     "sowohl … als auch",
     "✓ + ✓ beides",
     "Ich esse mein Müsli {e:sowohl} mit Joghurt {e:als auch} mit Obst."
    ],
    [
     "nicht nur …, sondern auch",
     "✓ + ✓ beides – das Zweite ist besonders wichtig",
     "Sie isst ihr Müsli {e:nicht nur} mit Obst, {e:sondern auch} mit Honig."
    ],
    [
     "weder … noch",
     "✗ + ✗ keins von beiden",
     "Er isst sein Müsli {e:weder} mit Milch {e:noch} mit Joghurt."
    ],
    [
     "entweder … oder",
     "A oder B – nur eins (ein „starkes“ oder)",
     "Wir frühstücken {e:entweder} Müsli {e:oder} Brötchen."
    ]
   ],
   "foot": "Vor <b>sondern</b> steht immer ein Komma. Bei sowohl … als auch, weder … noch und entweder … oder (mit Wörtern) steht kein Komma."
  },
  {
   "type": "cards",
   "title": "Auf einen Blick",
   "min": "11rem",
   "items": [
    {
     "t": "beides",
     "k": "ok",
     "icon": "check-check",
     "ex": "{e:sowohl} A {e:als auch} B"
    },
    {
     "t": "beides – B betont",
     "k": "n",
     "icon": "plus",
     "ex": "{e:nicht nur} A, {e:sondern auch} B"
    },
    {
     "t": "keins",
     "k": "b",
     "icon": "x",
     "ex": "{e:weder} A {e:noch} B"
    },
    {
     "t": "nur eins",
     "k": "ac",
     "icon": "split",
     "ex": "{e:entweder} A {e:oder} B"
    }
   ]
  },
  {
   "type": "cards",
   "title": "Wo stehen die zwei Teile?",
   "min": "14rem",
   "items": [
    {
     "t": "zwei Nomen",
     "k": "ac",
     "ex": "Wir brauchen {e:sowohl} Eier {e:als auch} Mehl."
    },
    {
     "t": "zwei Adjektive",
     "k": "ac",
     "ex": "Die Jacke ist {e:weder} warm {e:noch} wasserdicht."
    },
    {
     "t": "zwei Präpositionalgruppen",
     "k": "ac",
     "ex": "Wir fahren {e:entweder} mit dem Bus {e:oder} mit dem Rad."
    },
    {
     "t": "zwei Verben (Infinitiv)",
     "k": "ac",
     "ex": "Ich will heute {e:entweder} lesen {e:oder} schlafen."
    }
   ],
   "foot": "Jeder Teil steht <b>direkt vor</b> dem Wort oder der Wortgruppe, die er verbindet. Das konjugierte Verb bleibt auf Position 2, der Infinitiv am Ende: Ich {v:kann} weder Ski noch Snowboard fahren."
  },
  {
   "type": "note",
   "title": "weder … noch ist schon negativ",
   "text": "Kein extra nicht oder kein! Richtig: Ich habe {e:weder} Zeit {e:noch} Geld. Falsch: Ich habe weder keine Zeit noch kein Geld. Achtung: Aus „ein/eine“ wird hier nicht „kein“: Er besitzt {e:weder} ein Boot {e:noch} ein Motorrad."
  },
  {
   "type": "note",
   "title": "Das Verb bei zwei Subjekten",
   "text": "Mit sowohl … als auch steht das Verb im Plural: {e:Sowohl} Lena {e:als auch} Jonas {v:kommen} mit. Bei entweder … oder und weder … noch richtet sich das Verb meistens nach dem nächsten Subjekt: {e:Entweder} du {e:oder} ich {v:hole} die Kinder ab."
  },
  {
   "type": "note",
   "title": "entweder … oder mit ganzen Sätzen",
   "text": "entweder … oder kann auch zwei Hauptsätze verbinden: {e:Entweder} du {v:hilfst} mir {e:oder} ich {v:mache} es allein. Steht entweder auf Position 1, folgt das Verb direkt: {e:Entweder} {v:hilfst} du mir oder … Beides ist richtig. Vor oder darfst du hier ein Komma setzen, musst aber nicht."
  },
  {
   "type": "cards",
   "title": "Noch ein Paar: zwar … aber",
   "min": "15rem",
   "items": [
    {
     "t": "zwar …, aber",
     "k": "d",
     "s": "Ja, das stimmt – aber es gibt ein Problem.",
     "ex": "Die Wohnung ist {e:zwar} klein, {e:aber} sehr hell."
    }
   ],
   "foot": "zwar … aber bedeutet „das eine ist so, das andere ist anders“. Vor aber steht ein Komma. Vergleiche mit je … desto in Kapitel 81."
  },
  {
   "type": "merk",
   "text": "beides: {e:nicht nur …, sondern auch} oder {e:sowohl … als auch} · keins: {e:weder … noch} · nur eins: {e:entweder … oder}"
  }
 ],
 "examples": [
  "Ich trinke {e:entweder} Tee {e:oder} Saft.",
  "Er hat {e:weder} angerufen {e:noch} geschrieben.",
  "Die Stadt ist {e:sowohl} schön {e:als auch} günstig.",
  "Amara spielt {e:nicht nur} Gitarre, {e:sondern auch} Klavier.",
  "Wir können {e:entweder} heute {e:oder} morgen kommen.",
  "{e:Sowohl} meine Schwester {e:als auch} mein Bruder {v:wohnen} in Graz.",
  "Der Film war {e:zwar} lang, {e:aber} spannend."
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "match",
   "title": "Das Festival: Was passt zusammen?",
   "instr": "Welcher zweite Teil passt? Achte auf das erste Wort des Paares.",
   "items": [
    {
     "l": "Auf dem Festival spielen sowohl Rockbands",
     "r": "als auch Jazz-Gruppen."
    },
    {
     "l": "Die Tickets sind nicht nur ziemlich teuer,",
     "r": "sondern auch schnell ausverkauft."
    },
    {
     "l": "Leider gibt es dort weder Parkplätze",
     "r": "noch eine gute Busverbindung."
    },
    {
     "l": "Wir fahren also entweder mit dem Fahrrad hin",
     "r": "oder wir bleiben ganz zu Hause."
    }
   ],
   "source": {
    "chapter": 80,
    "exercise": "1"
   }
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Urlaubsplanung",
   "instr": "Ergänze die Sätze. Jedes Paar passt einmal: entweder … oder · nicht nur … sondern auch · weder … noch · sowohl … als auch. Die Zeichen in Klammern helfen.",
   "items": [
    "(✓ + ✓) Auf der Insel gibt es [[sowohl]] lange Sandstrände [[als auch]] kleine, ruhige Buchten.",
    "(✗ + ✗) Wir haben noch nichts gebucht: [[weder]] einen Flug [[noch]] eine Fähre.",
    "(✓ + ✓, das Zweite ist wichtiger) Die Insel ist [[nicht nur]] wunderschön, [[sondern auch]] ziemlich günstig.",
    "(A oder B) Wir übernachten [[entweder]] auf dem Campingplatz [[oder]] in einer Jugendherberge."
   ],
   "source": {
    "chapter": 80,
    "exercise": "2"
   },
   "perGap": true
  },
  {
   "id": "u3",
   "type": "type",
   "commas": true,
   "title": "Beides: zwei Möglichkeiten",
   "instr": "Bilde Sätze mit dem Paar in Klammern. Beginne mit dem ersten Wort und achte auf das Komma.",
   "items": [
    {
     "q": "Am Wochenende · fahren · wir · an den See · in die Berge  (sowohl … als auch)",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Wochenende fahren wir sowohl an den See als auch in die Berge"
     ]
    },
    {
     "q": "Am Wochenende · fahren · wir · an den See · in die Berge  (nicht nur … sondern auch)",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Wochenende fahren wir nicht nur an den See, sondern auch in die Berge"
     ]
    },
    {
     "q": "Der Kuchen · lecker · gesund · ist  (sowohl … als auch)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Kuchen ist sowohl lecker als auch gesund"
     ]
    },
    {
     "q": "Der Kuchen · lecker · gesund · ist  (nicht nur … sondern auch)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Kuchen ist nicht nur lecker, sondern auch gesund"
     ]
    },
    {
     "q": "Der Film · war · lustig · spannend  (sowohl … als auch)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Film war sowohl lustig als auch spannend"
     ]
    },
    {
     "q": "Der Film · war · lustig · spannend  (nicht nur … sondern auch)",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Film war nicht nur lustig, sondern auch spannend"
     ]
    }
   ],
   "source": {
    "chapter": 80,
    "exercise": "3"
   }
  },
  {
   "id": "u5",
   "type": "type",
   "title": "Nur eins geht: entweder … oder",
   "instr": "Schreib Sätze mit entweder … oder. Beginne mit dem ersten Wort.",
   "items": [
    {
     "q": "Kemal · möchte · Informatik studieren · eine Lehre machen",
     "pre": "",
     "end": ".",
     "ok": [
      "Kemal möchte entweder Informatik studieren oder eine Lehre machen"
     ]
    },
    {
     "q": "Sara · will · fliegen · nach Kenia · nach Tansania",
     "pre": "",
     "end": ".",
     "ok": [
      "Sara will entweder nach Kenia oder nach Tansania fliegen"
     ]
    },
    {
     "q": "Wir · essen · heute Abend · Pizza · Suppe",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir essen heute Abend entweder Pizza oder Suppe"
     ]
    },
    {
     "q": "Du · kannst · kommen · mit dem Bus · mit der Bahn",
     "pre": "",
     "end": ".",
     "ok": [
      "Du kannst entweder mit dem Bus oder mit der Bahn kommen"
     ]
    }
   ],
   "source": {
    "chapter": 80,
    "exercise": "4"
   }
  },
  {
   "id": "u6",
   "type": "type",
   "title": "Keins von beiden: weder … noch",
   "instr": "Schreib Sätze mit weder … noch. Beginne mit dem ersten Wort. Denk daran: kein extra nicht oder kein!",
   "items": [
    {
     "q": "Jamal · isst · Fleisch · Fisch  (Er ist Vegetarier.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Jamal isst weder Fleisch noch Fisch"
     ]
    },
    {
     "q": "Ines · Französisch · Russisch · kann · sprechen  (Aber Arabisch und Türkisch.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Ines kann weder Französisch noch Russisch sprechen"
     ]
    },
    {
     "q": "Opa · will · fernsehen · Radio hören  (Er liest lieber.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Opa will weder fernsehen noch Radio hören"
     ]
    },
    {
     "q": "Das Hotel · hat · einen Pool · eine Sauna",
     "pre": "",
     "end": ".",
     "ok": [
      "Das Hotel hat weder einen Pool noch eine Sauna"
     ]
    }
   ],
   "source": {
    "chapter": 80,
    "exercise": "5"
   }
  },
  {
   "id": "u7",
   "type": "type",
   "commas": true,
   "title": "Was zeigen die Zeichen?",
   "instr": "Schreib den Satz zu Ende. ✓ ✓ = beides, ✗ ✗ = keins, ? ? = nur eins von beiden.",
   "items": [
    {
     "q": "Was trinkt Fatma gern? Tee ✓  Kaffee ✓",
     "pre": "Fatma trinkt gern",
     "end": ".",
     "ok": [
      "sowohl Tee als auch Kaffee",
      "nicht nur Tee, sondern auch Kaffee"
     ]
    },
    {
     "q": "Welche Tiere hat Familie Osei? eine Katze ✓  einen Hund ✓",
     "pre": "Familie Osei hat",
     "end": ".",
     "ok": [
      "sowohl eine Katze als auch einen Hund",
      "nicht nur eine Katze, sondern auch einen Hund"
     ]
    },
    {
     "q": "Lina kann heute nur eins machen. schwimmen ?  Rad fahren ?",
     "pre": "Sie kann",
     "end": ".",
     "ok": [
      "entweder schwimmen oder Rad fahren"
     ]
    },
    {
     "q": "Karim fährt mit dem Bus. ein Auto ✗  ein Motorrad ✗",
     "pre": "Er hat",
     "end": ".",
     "ok": [
      "weder ein Auto noch ein Motorrad"
     ]
    },
    {
     "q": "Wie wird das Wetter am Wochenende? windig ✓  regnerisch ✓",
     "pre": "Am Wochenende wird es",
     "end": ".",
     "ok": [
      "sowohl windig als auch regnerisch",
      "nicht nur windig, sondern auch regnerisch"
     ]
    }
   ],
   "source": {
    "chapter": 80,
    "exercise": "6"
   }
  },
  {
   "id": "u8",
   "type": "type",
   "title": "Keins oder beides?",
   "instr": "Lies den Satzanfang: Ist es positiv oder negativ? Ergänze mit sowohl … als auch (beides) oder mit weder … noch (keins) und den Wörtern in Klammern.",
   "items": [
    {
     "q": "(sparsam / bequem)",
     "pre": "Ich miete dieses Auto, denn es ist",
     "end": ".",
     "ok": [
      "sowohl sparsam als auch bequem"
     ]
    },
    {
     "q": "(schön / bequem)",
     "pre": "Ich kaufe diese Schuhe nicht, denn sie sind",
     "end": ".",
     "ok": [
      "weder schön noch bequem"
     ]
    },
    {
     "q": "(Schokolade / Gummibärchen)",
     "pre": "Ich esse keine Süßigkeiten,",
     "end": ".",
     "ok": [
      "weder Schokolade noch Gummibärchen"
     ]
    },
    {
     "q": "(lustig / lehrreich)",
     "pre": "Ich empfehle dir diesen Kurs, denn er ist",
     "end": ".",
     "ok": [
      "sowohl lustig als auch lehrreich"
     ]
    },
    {
     "q": "(ruhig / sauber)",
     "pre": "Ich wohne nicht gern in diesem Viertel, denn es ist",
     "end": ".",
     "ok": [
      "weder ruhig noch sauber"
     ]
    },
    {
     "q": "(modern / gemütlich)",
     "pre": "Ich mag unser neues Café, denn es ist",
     "end": ".",
     "ok": [
      "sowohl modern als auch gemütlich"
     ]
    }
   ],
   "source": {
    "chapter": 80,
    "exercise": "7"
   }
  },
  {
   "id": "u9",
   "type": "type",
   "commas": true,
   "title": "Leben auf dem Dorf",
   "instr": "Ergänze das passende Paar und schreib die beiden Wortgruppen ab, z. B. „weder X noch Y“. Manchmal sind zwei Paare möglich. Achte bei sondern auf das Komma.",
   "items": [
    {
     "q": "Bei uns im Dorf gibt es leider ___ ein Kino ___ ein Theater.",
     "pre": "Bei uns im Dorf gibt es leider",
     "end": ".",
     "ok": [
      "weder ein Kino noch ein Theater"
     ]
    },
    {
     "q": "Am Wochenende müssen wir also ___ zu Hause bleiben ___ mit dem Zug in die Stadt fahren.",
     "pre": "Am Wochenende müssen wir also",
     "end": ".",
     "ok": [
      "entweder zu Hause bleiben oder mit dem Zug in die Stadt fahren"
     ]
    },
    {
     "q": "Das ist anstrengend, denn der Zug ist ___ langsam ___ ziemlich teuer.",
     "pre": "Das ist anstrengend, denn der Zug ist",
     "end": ".",
     "ok": [
      "sowohl langsam als auch ziemlich teuer",
      "nicht nur langsam, sondern auch ziemlich teuer"
     ]
    },
    {
     "q": "Trotzdem fahre ich gern hin, weil im Stadtkino ___ neue Filme ___ alte Klassiker laufen.",
     "pre": "Trotzdem fahre ich gern hin, weil im Stadtkino",
     "end": " laufen.",
     "ok": [
      "sowohl neue Filme als auch alte Klassiker",
      "nicht nur neue Filme, sondern auch alte Klassiker"
     ]
    },
    {
     "q": "Mein Mann mag ___ Actionfilme ___ Horrorfilme – er schaut nur Komödien.",
     "pre": "Mein Mann mag",
     "end": " – er schaut nur Komödien.",
     "ok": [
      "weder Actionfilme noch Horrorfilme"
     ]
    },
    {
     "q": "Nach dem Film gehen wir ___ in eine Pizzeria ___ in ein kleines Café – für beides reicht die Zeit nicht, nur für eins.",
     "pre": "Nach dem Film gehen wir",
     "end": " – für beides reicht die Zeit nicht, nur für eins.",
     "ok": [
      "entweder in eine Pizzeria oder in ein kleines Café"
     ]
    },
    {
     "q": "Das Café am Markt hat ___ leckeren Kuchen ___ sehr freundliche Bedienungen.",
     "pre": "Das Café am Markt hat",
     "end": ".",
     "ok": [
      "sowohl leckeren Kuchen als auch sehr freundliche Bedienungen",
      "nicht nur leckeren Kuchen, sondern auch sehr freundliche Bedienungen"
     ]
    },
    {
     "q": "Letztes Mal haben wir dort aber ___ Kuchen ___ Kaffee bekommen, weil es schon um sechs zugemacht hat.",
     "pre": "Letztes Mal haben wir dort aber",
     "end": " bekommen, weil es schon um sechs zugemacht hat.",
     "ok": [
      "weder Kuchen noch Kaffee"
     ]
    },
    {
     "q": "Auf dem Land ist das Leben ___ ruhiger ___ billiger als in der Stadt.",
     "pre": "Auf dem Land ist das Leben",
     "end": " als in der Stadt.",
     "ok": [
      "sowohl ruhiger als auch billiger",
      "nicht nur ruhiger, sondern auch billiger"
     ]
    },
    {
     "q": "Bald müssen wir uns entscheiden: Wir wohnen ___ hier im Dorf ___ in der Stadt – beides zusammen geht nicht.",
     "pre": "Bald müssen wir uns entscheiden: Wir wohnen",
     "end": " – beides zusammen geht nicht.",
     "ok": [
      "entweder hier im Dorf oder in der Stadt"
     ]
    }
   ],
   "source": {
    "chapter": 80,
    "exercise": "8"
   }
  }
 ],
 "speak": {
  "title": "Was magst du?",
  "intro": "Antworte mit einem Paar: beides, keins oder nur eins.",
  "altLabel": "Andere Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "coffee",
      "Kaffee ✗"
     ],
     [
      "x",
      "coffee",
      "Tee ✗"
     ]
    ],
    "say": "Ich trinke {e:weder} Kaffee {e:noch} Tee."
   },
   {
    "cue": [
     [
      "x",
      "languages",
      "Englisch ✓"
     ],
     [
      "x",
      "languages",
      "Suaheli ✓"
     ]
    ],
    "say": "Ich spreche {e:sowohl} Englisch {e:als auch} Suaheli.",
    "alt": "Ich spreche {e:nicht nur} Englisch, {e:sondern auch} Suaheli."
   },
   {
    "cue": [
     [
      "x",
      "bus",
      "Bus ?"
     ],
     [
      "x",
      "train-front",
      "Bahn ?"
     ]
    ],
    "say": "Wir fahren {e:entweder} mit dem Bus {e:oder} mit der Bahn."
   },
   {
    "cue": [
     [
      "x",
      "house",
      "Wohnung · klein"
     ],
     [
      "x",
      "heart",
      "aber gemütlich"
     ]
    ],
    "say": "Die Wohnung ist {e:zwar} klein, {e:aber} gemütlich."
   },
   {
    "cue": [
     [
      "x",
      "guitar",
      "Gitarre ✓"
     ],
     [
      "x",
      "piano",
      "Klavier ✓ (besonders!)"
     ]
    ],
    "say": "Ich spiele {e:nicht nur} Gitarre, {e:sondern auch} Klavier."
   },
   {
    "cue": [
     [
      "x",
      "bike",
      "Roller ✗"
     ],
     [
      "x",
      "bike",
      "Fahrrad ✗"
     ]
    ],
    "say": "Ich habe {e:weder} einen Roller {e:noch} ein Fahrrad."
   },
   {
    "cue": [
     [
      "x",
      "pizza",
      "heute Abend: Pizza ?"
     ],
     [
      "x",
      "soup",
      "Suppe ?"
     ]
    ],
    "say": "Heute Abend koche ich {e:entweder} Pizza {e:oder} Suppe.",
    "alt": "Heute Abend gibt es {e:entweder} Pizza {e:oder} Suppe."
   }
  ]
 },
 "source": {
  "chapter": 80,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => {
    const cup = (x, label, cross) => `<g>${K.cup(x, 230)}<text x="${x}" y="268" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="var(--ink)">${label}</text>${cross ? `<path d="M${x - 28} 182l56 56M${x + 28} 182l-56 56" stroke="var(--bad)" stroke-width="6" stroke-linecap="round"/>` : ''}</g>`;
    return K.svg(`<rect width="520" height="360" fill="var(--sky1)"/><rect y="280" width="520" height="80" fill="var(--wood)"/>` + cup(110, 'Kaffee', true) + cup(260, 'Tee', true) +
      `<path d="M396 186h28l-4 46h-20z" fill="var(--der)" opacity=".35" stroke="var(--ink)" stroke-width="1.5"/><text x="410" y="268" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="var(--ink)">Wasser</text><path d="M392 140l12 14l26 -30" stroke="var(--ok)" stroke-width="7" fill="none" stroke-linecap="round"/>` +
      K.tag(185, 90, 'weder … noch', 'die'),
      'Kaffee und Tee sind durchgestrichen, Wasser hat einen Haken: weder Kaffee noch Tee.');
  } }));
