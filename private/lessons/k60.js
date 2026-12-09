/* Kapitel 60 (B1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 60,
 "level": "B1",
 "group": "Konjunktiv II",
 "title": "Die Formen des Konjunktivs II",
 "kicker": "Ich hätte gern … – ich wäre gern …",
 "intro": "Mit dem Konjunktiv II sprichst du über Dinge, die nicht wirklich sind: Wünsche, Träume, Ideen. Für fast alle Verben brauchst du nur <b>würde + Infinitiv</b>. Nur <b>sein</b>, <b>haben</b> und die <b>Modalverben</b> haben eigene Formen: wäre, hätte, könnte …",
 "hero": "Ich {v:wäre} jetzt so gern am Strand!",
 "lemmas": {
  "wäre": "sein",
  "hätte": "haben",
  "würde": "werden",
  "würdest": "werden",
  "könnte": "können",
  "müsste": "müssen",
  "dürfte": "dürfen",
  "sollte": "sollen",
  "wollte": "wollen",
  "wüsste": "wissen"
 },
 "understand": [
  {
   "type": "cards",
   "title": "Wirklich oder nur gedacht?",
   "min": "14rem",
   "items": [
    {
     "t": "Indikativ: so ist es",
     "k": "f",
     "icon": "building",
     "p": "Du sagst, was wirklich ist.",
     "ex": "Ich {v:bin} im Büro. Ich {v:habe} keinen Urlaub."
    },
    {
     "t": "Konjunktiv II: so wäre es schön",
     "k": "ac",
     "icon": "cloud",
     "p": "Du sprichst über etwas, das nicht wirklich ist: einen Wunsch, einen Traum, eine Idee.",
     "ex": "Ich {v:wäre} gern am Strand. Dann {v:würde} ich den ganzen Tag {t:schwimmen}."
    }
   ],
   "foot": "Hier lernst du die <b>Formen</b>. Wann und wie man den Konjunktiv II benutzt – Wünsche, Ratschläge, höfliche Bitten, wenn-Sätze –, übst du genauer in Kapitel 61."
  },
  {
   "type": "conj",
   "title": "würde – der Konjunktiv II von werden",
   "intro": "Die Endungen sind wie beim Präteritum: ich und er/sie/es ohne -t.",
   "verbs": {
    "werden": {
     "f": [
      "würd{e:e}",
      "würd{e:est}",
      "würd{e:e}",
      "würd{e:en}",
      "würd{e:et}",
      "würd{e:en}"
     ],
     "n": "Präteritum <b>wurde</b> + Umlaut → <b>würde</b>."
    }
   }
  },
  {
   "type": "slots",
   "title": "würde + Infinitiv: die Satzklammer",
   "rows": [
    [
     [
      "Ich",
      "n",
      "Subjekt"
     ],
     [
      "würde",
      "v",
      "Position 2"
     ],
     [
      "am Wochenende gern",
      "x",
      ""
     ],
     [
      "segeln",
      "vt",
      "Ende: Infinitiv"
     ]
    ],
    [
     [
      "Am Wochenende",
      "q",
      "Position 1"
     ],
     [
      "würde",
      "v",
      "Position 2"
     ],
     [
      "ich",
      "n",
      "Subjekt"
     ],
     [
      "gern",
      "x",
      ""
     ],
     [
      "segeln",
      "vt",
      "Ende: Infinitiv"
     ]
    ],
    [
     [
      "Würdest",
      "v",
      "Position 1"
     ],
     [
      "du",
      "n",
      "Subjekt"
     ],
     [
      "mich",
      "x",
      ""
     ],
     [
      "abholen",
      "vt",
      "Ende: Infinitiv"
     ]
    ]
   ],
   "note": "würde funktioniert wie ein Modalverb: Es steht auf Position 2 (in der Ja/Nein-Frage auf Position 1), der Infinitiv steht am Ende. Im Nebensatz rückt würde ganz nach hinten: …, wenn du mich {v:abholen würdest}."
  },
  {
   "type": "cards",
   "title": "Eigene Formen statt würde",
   "min": "13rem",
   "items": [
    {
     "t": "sein → wäre",
     "k": "ac",
     "p": "Nicht: Ich würde gern reich sein.",
     "ex": "Ich {v:wäre} gern reich."
    },
    {
     "t": "haben → hätte",
     "k": "ac",
     "p": "Nicht: Wenn ich ein Boot haben würde …",
     "ex": "Wenn ich ein Boot {v:hätte}, …"
    },
    {
     "t": "Modalverben → könnte, müsste …",
     "k": "ac",
     "p": "Nicht: Wenn ich gut singen können würde …",
     "ex": "Wenn ich gut singen {v:könnte}, …"
    }
   ],
   "foot": "Für sein, haben und Modalverben gilt: Fast immer nimmt man die eigene Form. „würde … sein / haben / können“ klingt schwer und ist schlechter Stil."
  },
  {
   "type": "conj",
   "title": "sein und haben",
   "intro": "Wähle ein Verb. Die Endungen sind markiert.",
   "verbs": {
    "sein": {
     "f": [
      "wär{e:e}",
      "wär{e:st}",
      "wär{e:e}",
      "wär{e:en}",
      "wär{e:t}",
      "wär{e:en}"
     ],
     "n": "Präteritum <b>war</b> + Umlaut + e → <b>wäre</b>. Bei du und ihr gibt es zwei Formen: du wärst / wärest, ihr wärt / wäret."
    },
    "haben": {
     "f": [
      "hätt{e:e}",
      "hätt{e:est}",
      "hätt{e:e}",
      "hätt{e:en}",
      "hätt{e:et}",
      "hätt{e:en}"
     ],
     "n": "Präteritum <b>hatte</b> + Umlaut → <b>hätte</b>."
    }
   }
  },
  {
   "type": "conj",
   "title": "Die Modalverben",
   "intro": "Wähle ein Verb. Die Endungen sind für alle gleich: -e, -est, -e, -en, -et, -en.",
   "verbs": {
    "können": {
     "f": [
      "könnt{e:e}",
      "könnt{e:est}",
      "könnt{e:e}",
      "könnt{e:en}",
      "könnt{e:et}",
      "könnt{e:en}"
     ],
     "n": "konnte + Umlaut → <b>könnte</b>."
    },
    "müssen": {
     "f": [
      "müsst{e:e}",
      "müsst{e:est}",
      "müsst{e:e}",
      "müsst{e:en}",
      "müsst{e:et}",
      "müsst{e:en}"
     ],
     "n": "musste + Umlaut → <b>müsste</b>."
    },
    "dürfen": {
     "f": [
      "dürft{e:e}",
      "dürft{e:est}",
      "dürft{e:e}",
      "dürft{e:en}",
      "dürft{e:et}",
      "dürft{e:en}"
     ],
     "n": "durfte + Umlaut → <b>dürfte</b>."
    },
    "wollen": {
     "f": [
      "wollt{e:e}",
      "wollt{e:est}",
      "wollt{e:e}",
      "wollt{e:en}",
      "wollt{e:et}",
      "wollt{e:en}"
     ],
     "n": "<b>Kein Umlaut</b>: Der Konjunktiv II sieht aus wie das Präteritum (wollte)."
    },
    "sollen": {
     "f": [
      "sollt{e:e}",
      "sollt{e:est}",
      "sollt{e:e}",
      "sollt{e:en}",
      "sollt{e:et}",
      "sollt{e:en}"
     ],
     "n": "<b>Kein Umlaut</b>: Der Konjunktiv II sieht aus wie das Präteritum (sollte)."
    }
   }
  },
  {
   "type": "grid",
   "title": "Konjunktiv II oder Präteritum?",
   "head": [
    "Infinitiv",
    "Präteritum",
    "Konjunktiv II"
   ],
   "rows": [
    [
     "sein",
     "war",
     "w{e:ä}re"
    ],
    [
     "haben",
     "hatte",
     "h{e:ä}tte"
    ],
    [
     "werden",
     "wurde",
     "w{e:ü}rde"
    ],
    [
     "können",
     "konnte",
     "k{e:ö}nnte"
    ],
    [
     "müssen",
     "musste",
     "m{e:ü}sste"
    ],
    [
     "dürfen",
     "durfte",
     "d{e:ü}rfte"
    ],
    [
     "wollen",
     "wollte",
     "wollte"
    ],
    [
     "sollen",
     "sollte",
     "sollte"
    ]
   ],
   "foot": "Das Erkennungszeichen ist der <b>Umlaut</b>: a → ä, o → ö, u → ü. Bei wollte und sollte hilft nur der Kontext: Gestern sollte ich früh kommen (Präteritum). – Du solltest mehr schlafen (Konjunktiv II, ein Rat)."
  },
  {
   "type": "note",
   "title": "Häufige Frage: wäre und würde – was ist das?",
   "text": "wäre ist der Konjunktiv II von sein, würde der Konjunktiv II von werden. Beide zeigen: Das ist nicht wirklich, nur gedacht. Ich {v:wäre} gern Pilotin. (Ich bin es nicht.) Dann {v:würde} ich um die ganze Welt {t:fliegen}. (Ich mache es nicht.) würde + Infinitiv brauchst du für fast alle Verben, wäre und hätte sind die eigenen Formen von sein und haben."
  },
  {
   "type": "cards",
   "title": "Extra: noch ein paar eigene Formen",
   "items": [
    {
     "t": "oft im Alltag",
     "k": "f",
     "icon": "sparkles",
     "p": "Einige häufige Verben haben auch eine eigene Form. Mit würde + Infinitiv ist es aber auch richtig.",
     "ex": "wissen → ich {v:wüsste} · geben → es {v:gäbe} · kommen → er {v:käme} · gehen → es {v:ginge}"
    }
   ],
   "foot": "Besonders oft hörst du: Ich {v:wüsste} gern, … (= Ich möchte gern wissen …) und Es {v:wäre} gut, wenn …"
  }
 ],
 "examples": [
  "Ich {v:wäre} jetzt gern im Urlaub.",
  "Wenn wir mehr Zeit {v:hätten}, {v:würden} wir öfter {t:wandern}.",
  "{v:Würdest} du mir bitte das Salz {t:geben}?",
  "Du {v:könntest} heute bei mir {t:schlafen}.",
  "Eigentlich {v:müsste} ich jetzt {t:lernen}.",
  "Ihr {v:solltet} mehr Wasser {t:trinken}.",
  "{v:Dürfte} ich kurz Ihr Telefon {t:benutzen}?"
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "fill",
   "title": "würde + Infinitiv",
   "instr": "Ergänze würde in der richtigen Form und den Infinitiv. Das Verb steht in Klammern.",
   "source": {
    "chapter": 60,
    "exercise": "1"
   },
   "items": [
    "Wir [[würden]] im Sommer gern nach Island [[reisen]] (reisen). [[Würdest]] du [[mitfahren]] (mitfahren)?",
    "Die Kinder [[würden]] am liebsten den ganzen Tag [[spielen]] (spielen), aber sie müssen in die Schule.",
    "[[Würdet]] ihr mich vom Bahnhof [[abholen]] (abholen)?",
    "Lena [[würde]] gern Gitarre [[lernen]] (lernen), aber sie findet keinen Lehrer.",
    "Ich [[würde]] heute gern früher [[gehen]] (gehen), aber der Chef ist noch da.",
    "[[Würden]] Sie bitte das Fenster [[schließen]] (schließen)?",
    "Du [[würdest]] doch nie ohne Jacke [[rausgehen]] (rausgehen), oder?"
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "sein und haben",
   "instr": "Ergänze sein oder haben im Konjunktiv II.",
   "source": {
    "chapter": 60,
    "exercise": "2"
   },
   "items": [
    "Ohne deine Hilfe [[hätte]] (haben) ich jetzt keine Wohnung.",
    "Ohne den Regen [[wäre]] (sein) das Fest perfekt.",
    "Ohne Internet [[hätten]] (haben) die Kinder viel mehr Zeit zum Spielen.",
    "Ohne ihre Brille [[wäre]] (sein) Oma fast blind.",
    "Ohne Kaffee [[wärst|wärest]] (sein) du morgens nicht wach.",
    "Ohne die Klimaanlage [[hättet]] (haben) ihr im Büro bestimmt Kopfschmerzen.",
    "Ohne den Stau [[wären]] (sein) wir schon lange da.",
    "Ohne Lena [[wärt|wäret]] (sein) ihr nie pünktlich.",
    "Ohne den Hund [[wäre|wären]] (sein) sie oft einsam."
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "fill",
   "title": "Modalverben",
   "instr": "Ergänze das Modalverb im Konjunktiv II.",
   "source": {
    "chapter": 60,
    "exercise": "3"
   },
   "items": [
    "Wir [[müssten]] (müssen) eigentlich die Fenster putzen, aber die Sonne scheint so schön.",
    "Du [[könntest]] (können) bei uns übernachten, aber das Sofa ist sehr klein.",
    "Die Schüler [[dürften]] (dürfen) heute früher nach Hause gehen, aber sie bleiben lieber.",
    "Ich [[könnte]] (können) dir das Auto leihen, aber es hat einen Platten.",
    "Wir [[sollten]] (sollen) mal wieder ins Theater gehen.",
    "Ihr [[müsstet]] (müssen) eigentlich schon im Bett sein!",
    "[[Dürfte]] (dürfen) ich kurz Ihr Telefon benutzen?",
    "Sie hat Fieber, sie [[sollte]] (sollen) heute lieber zu Hause bleiben."
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "fill",
   "title": "Stell dir vor …",
   "instr": "Was wäre dann? Ergänze die Verben im Konjunktiv II: eigene Form oder würde + Infinitiv.",
   "source": {
    "chapter": 60,
    "exercise": "4"
   },
   "items": [
    "Wenn es einen Monat lang nur schneien würde, [[wären]] (sein) die Schulen geschlossen.",
    "Wenn es einen Monat lang nur schneien würde, [[müssten]] wir jeden Morgen Schnee [[schaufeln]] (müssen / schaufeln).",
    "Wenn es einen Monat lang nur schneien würde, [[könnten]] die Kinder jeden Tag Schlitten [[fahren]] (können / fahren).",
    "Wenn es einen Monat lang nur schneien würde, [[hätten]] (haben) die Busfahrer viel Stress.",
    "Wenn es einen Monat lang nur schneien würde, [[würde]] ich mir einen dicken Pullover [[stricken]] (stricken).",
    "Wenn ich eine Woche ohne Strom leben müsste, [[wäre]] (sein) es abends sehr dunkel.",
    "Wenn ich eine Woche ohne Strom leben müsste, [[hätte]] (haben) ich keinen warmen Kaffee.",
    "Wenn ich eine Woche ohne Strom leben müsste, [[würde]] ich viele Kerzen [[anzünden]] (anzünden).",
    "Wenn ich eine Woche ohne Strom leben müsste, [[würde]] ich mehr Bücher [[lesen]] (lesen).",
    "Wenn ich eine Woche ohne Strom leben müsste, [[könnte]] ich mein Handy nicht [[aufladen]] (können / aufladen).",
    "Wenn ich eine Woche ohne Strom leben müsste, [[wüsste]] ich oft nicht, wie spät es ist. (wissen: eigene Form)"
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Aber wenn …",
   "instr": "So ist es leider. Wie wäre es anders? Dreh die Aussage um und schreib einen wenn-Satz im Konjunktiv II: Lass nicht oder kein weg – oder setze es dazu.",
   "source": {
    "chapter": 60,
    "exercise": "5"
   },
   "items": [
    {
     "q": "Ich habe keinen Garten und kann kein Gemüse anbauen.",
     "pre": "Aber wenn",
     "end": ".",
     "ok": [
      "ich einen Garten hätte, könnte ich Gemüse anbauen",
      "ich einen Garten hätte, dann könnte ich Gemüse anbauen"
     ]
    },
    {
     "q": "Kato hat kein Fahrrad und muss immer zu Fuß gehen.",
     "pre": "Aber wenn",
     "end": ".",
     "ok": [
      "Kato ein Fahrrad hätte, müsste er nicht immer zu Fuß gehen",
      "er ein Fahrrad hätte, müsste er nicht immer zu Fuß gehen",
      "Kato ein Fahrrad hätte, dann müsste er nicht immer zu Fuß gehen",
      "er ein Fahrrad hätte, dann müsste er nicht immer zu Fuß gehen"
     ]
    },
    {
     "q": "Die Wohnung ist zu klein und wir können keine Gäste einladen.",
     "pre": "Aber wenn",
     "end": ".",
     "ok": [
      "die Wohnung nicht zu klein wäre, könnten wir Gäste einladen",
      "die Wohnung nicht so klein wäre, könnten wir Gäste einladen",
      "die Wohnung größer wäre, könnten wir Gäste einladen",
      "die Wohnung nicht zu klein wäre, dann könnten wir Gäste einladen",
      "die Wohnung nicht so klein wäre, dann könnten wir Gäste einladen",
      "die Wohnung größer wäre, dann könnten wir Gäste einladen"
     ]
    },
    {
     "q": "Lena ist nicht mutig und spricht nie vor vielen Leuten.",
     "pre": "Aber wenn",
     "end": ".",
     "ok": [
      "Lena mutig wäre, würde sie vor vielen Leuten sprechen",
      "sie mutig wäre, würde sie vor vielen Leuten sprechen",
      "Lena mutig wäre, dann würde sie vor vielen Leuten sprechen",
      "sie mutig wäre, dann würde sie vor vielen Leuten sprechen",
      "Lena mutig wäre, spräche sie vor vielen Leuten"
     ]
    },
    {
     "q": "Ich habe keine Zeit und muss die Einladung absagen.",
     "pre": "Aber wenn",
     "end": ".",
     "ok": [
      "ich Zeit hätte, müsste ich die Einladung nicht absagen",
      "ich Zeit hätte, dann müsste ich die Einladung nicht absagen"
     ]
    },
    {
     "q": "Die Kinder sind krank und dürfen nicht ins Schwimmbad.",
     "pre": "Aber wenn",
     "end": ".",
     "ok": [
      "die Kinder nicht krank wären, dürften sie ins Schwimmbad",
      "sie nicht krank wären, dürften sie ins Schwimmbad",
      "die Kinder nicht krank wären, dürften sie ins Schwimmbad gehen",
      "sie nicht krank wären, dürften sie ins Schwimmbad gehen",
      "die Kinder nicht krank wären, dann dürften sie ins Schwimmbad",
      "sie nicht krank wären, dann dürften sie ins Schwimmbad",
      "die Kinder nicht krank wären, dann dürften sie ins Schwimmbad gehen",
      "sie nicht krank wären, dann dürften sie ins Schwimmbad gehen",
      "die Kinder gesund wären, dürften sie ins Schwimmbad"
     ]
    }
   ]
  },
  {
   "id": "u2",
   "type": "choice",
   "title": "Konjunktiv II oder Präteritum?",
   "instr": "Welche Form ist das? Achte auf den Umlaut und auf den Kontext.",
   "source": {
    "chapter": 60,
    "exercise": "6"
   },
   "items": [
    "Letztes Jahr hatte ((Präteritum|Konjunktiv II)) ich wenig Zeit.",
    "Wenn ich du wäre ((Konjunktiv II|Präteritum)), würde ((Konjunktiv II|Präteritum)) ich das nicht machen.",
    "Gestern konnte ((Präteritum|Konjunktiv II)) ich nicht schlafen, denn es war ((Präteritum|Konjunktiv II)) zu heiß.",
    "Könnten ((Konjunktiv II|Präteritum)) Sie mir bitte helfen?",
    "Als Kind wollte ((Präteritum|Konjunktiv II)) ich Tierärztin werden.",
    "Du hast Fieber, du solltest ((Konjunktiv II|Präteritum)) im Bett bleiben.",
    "Wir mussten ((Präteritum|Konjunktiv II)) lange warten, weil der Arzt keine Zeit hatte ((Präteritum|Konjunktiv II)).",
    "Es wäre ((Konjunktiv II|Präteritum)) schön, wenn du morgen mitkommen würdest ((Konjunktiv II|Präteritum)).",
    "Plötzlich wurde ((Präteritum|Konjunktiv II)) es ganz dunkel."
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Sprechtraining: Nein, aber …",
   "instr": "Antworte mit „Nein, aber ich … gerne …“ im Konjunktiv II. Nimm wäre und hätte, sonst würde + Infinitiv.",
   "source": {
    "chapter": 60,
    "training": "Konjunktiv 2: Formen"
   },
   "items": [
    {
     "q": "Hast du einen Hund?",
     "pre": "Nein, aber ich",
     "end": ".",
     "ok": [
      "hätte gerne einen Hund",
      "hätte gern einen Hund"
     ]
    },
    {
     "q": "Bist du groß?",
     "pre": "Nein, aber ich",
     "end": ".",
     "ok": [
      "wäre gerne groß",
      "wäre gern groß"
     ]
    },
    {
     "q": "Fährst du ans Meer?",
     "pre": "Nein, aber ich",
     "end": ".",
     "ok": [
      "würde gerne ans Meer fahren",
      "würde gern ans Meer fahren"
     ]
    },
    {
     "q": "Spielst du Klavier?",
     "pre": "Nein, aber ich",
     "end": ".",
     "ok": [
      "würde gerne Klavier spielen",
      "würde gern Klavier spielen"
     ]
    },
    {
     "q": "Hast du frei?",
     "pre": "Nein, aber ich",
     "end": ".",
     "ok": [
      "hätte gerne frei",
      "hätte gern frei"
     ]
    },
    {
     "q": "Bist du im Urlaub?",
     "pre": "Nein, aber ich",
     "end": ".",
     "ok": [
      "wäre gerne im Urlaub",
      "wäre gern im Urlaub"
     ]
    },
    {
     "q": "Kochst du gut?",
     "pre": "Nein, aber ich",
     "end": ".",
     "ok": [
      "würde gerne gut kochen",
      "würde gern gut kochen"
     ]
    },
    {
     "q": "Wohnst du in Wien?",
     "pre": "Nein, aber ich",
     "end": ".",
     "ok": [
      "würde gerne in Wien wohnen",
      "würde gern in Wien wohnen"
     ]
    }
   ]
  },
  {
   "id": "t2",
   "type": "type",
   "title": "Sprechtraining: Ja, wenn …",
   "instr": "Antworte mit Ja und einem wenn-Satz im Konjunktiv II. Beginne mit „wenn“ und denk an das Komma zwischen den beiden Sätzen.",
   "commas": true,
   "source": {
    "chapter": 60,
    "training": "Konjunktiv 2: Formen (wenn-Sätze)"
   },
   "items": [
    {
     "q": "Würdest du einen Hund kaufen, wenn du einen Garten hättest?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "wenn ich einen Garten hätte, würde ich einen Hund kaufen",
      "wenn ich einen Garten hätte, dann würde ich einen Hund kaufen",
      "ich würde einen Hund kaufen, wenn ich einen Garten hätte"
     ]
    },
    {
     "q": "Würdest du Spanisch lernen, wenn du mehr Zeit hättest?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "wenn ich mehr Zeit hätte, würde ich Spanisch lernen",
      "wenn ich mehr Zeit hätte, dann würde ich Spanisch lernen",
      "ich würde Spanisch lernen, wenn ich mehr Zeit hätte"
     ]
    },
    {
     "q": "Würdest du in einem Schloss wohnen, wenn du eine Königin wärst?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "wenn ich eine Königin wäre, würde ich in einem Schloss wohnen",
      "wenn ich eine Königin wäre, dann würde ich in einem Schloss wohnen",
      "ich würde in einem Schloss wohnen, wenn ich eine Königin wäre"
     ]
    },
    {
     "q": "Würdest du Konzerte geben, wenn du singen könntest?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "wenn ich singen könnte, würde ich Konzerte geben",
      "wenn ich singen könnte, dann würde ich Konzerte geben",
      "ich würde Konzerte geben, wenn ich singen könnte"
     ]
    },
    {
     "q": "Würdest du länger schlafen, wenn du keinen Wecker hättest?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "wenn ich keinen Wecker hätte, würde ich länger schlafen",
      "wenn ich keinen Wecker hätte, dann würde ich länger schlafen",
      "ich würde länger schlafen, wenn ich keinen Wecker hätte"
     ]
    },
    {
     "q": "Würdest du mitfliegen, wenn du keine Angst hättest?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "wenn ich keine Angst hätte, würde ich mitfliegen",
      "wenn ich keine Angst hätte, dann würde ich mitfliegen",
      "ich würde mitfliegen, wenn ich keine Angst hätte"
     ]
    },
    {
     "q": "Würdest du jeden Tag Eis essen, wenn du noch ein Kind wärst?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "wenn ich noch ein Kind wäre, würde ich jeden Tag Eis essen",
      "wenn ich noch ein Kind wäre, dann würde ich jeden Tag Eis essen",
      "ich würde jeden Tag Eis essen, wenn ich noch ein Kind wäre"
     ]
    },
    {
     "q": "Würdest du im Zoo die Löwen füttern, wenn du dürftest?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "wenn ich dürfte, würde ich im Zoo die Löwen füttern",
      "wenn ich dürfte, dann würde ich im Zoo die Löwen füttern",
      "ich würde im Zoo die Löwen füttern, wenn ich dürfte"
     ]
    },
    {
     "q": "Würdest du ihr eine Karte schreiben, wenn du ihre Adresse hättest?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "wenn ich ihre Adresse hätte, würde ich ihr eine Karte schreiben",
      "wenn ich ihre Adresse hätte, dann würde ich ihr eine Karte schreiben",
      "ich würde ihr eine Karte schreiben, wenn ich ihre Adresse hätte"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Nein, aber …",
  "intro": "Jemand fragt. Antworte zuerst: Nein – aber das wäre schön! (Karten 1–9). Dann: Ja, wenn …, würde ich … (Karten 10–18).",
  "items": [
   {
    "cue": [
     [
      "x",
      "car",
      "Hast du ein Auto?"
     ]
    ],
    "say": "Nein, aber ich {v:hätte} gerne ein Auto."
   },
   {
    "cue": [
     [
      "x",
      "star",
      "Bist du berühmt?"
     ]
    ],
    "say": "Nein, aber ich {v:wäre} gerne berühmt."
   },
   {
    "cue": [
     [
      "x",
      "music",
      "Tanzt du Salsa?"
     ]
    ],
    "say": "Nein, aber ich {v:würde} gerne Salsa {t:tanzen}."
   },
   {
    "cue": [
     [
      "x",
      "users",
      "Hast du Geschwister?"
     ]
    ],
    "say": "Nein, aber ich {v:hätte} gerne Geschwister."
   },
   {
    "cue": [
     [
      "x",
      "waves",
      "Bist du am Meer?"
     ]
    ],
    "say": "Nein, aber ich {v:wäre} gerne am Meer."
   },
   {
    "cue": [
     [
      "x",
      "plane",
      "Fliegst du nach Kanada?"
     ]
    ],
    "say": "Nein, aber ich {v:würde} sehr gerne nach Kanada {t:fliegen}."
   },
   {
    "cue": [
     [
      "x",
      "flower",
      "Hast du einen Balkon?"
     ]
    ],
    "say": "Nein, aber ich {v:hätte} gerne einen Balkon."
   },
   {
    "cue": [
     [
      "x",
      "languages",
      "Sprichst du Japanisch?"
     ]
    ],
    "say": "Nein, aber ich {v:würde} gerne Japanisch {t:sprechen}."
   },
   {
    "cue": [
     [
      "x",
      "check",
      "Bist du schon fertig?"
     ]
    ],
    "say": "Nein, aber ich {v:wäre} gerne schon fertig."
   },
   {
    "cue": [
     [
      "x",
      "plane",
      "Würdest du nach Japan reisen, wenn du Urlaub hättest?"
     ]
    ],
    "say": "Ja, wenn ich Urlaub {v:hätte}, {v:würde} ich nach Japan {t:reisen}."
   },
   {
    "cue": [
     [
      "x",
      "book-open",
      "Würdest du ein Buch schreiben, wenn du berühmt wärst?"
     ]
    ],
    "say": "Ja, wenn ich berühmt {v:wäre}, {v:würde} ich ein Buch {t:schreiben}."
   },
   {
    "cue": [
     [
      "x",
      "eye",
      "Würdest du Pilotin werden, wenn du bessere Augen hättest?"
     ]
    ],
    "say": "Ja, wenn ich bessere Augen {v:hätte}, {v:würde} ich Pilotin {t:werden}."
   },
   {
    "cue": [
     [
      "x",
      "cake",
      "Würdest du Kuchen backen, wenn du einen Ofen hättest?"
     ]
    ],
    "say": "Ja, wenn ich einen Ofen {v:hätte}, {v:würde} ich Kuchen {t:backen}."
   },
   {
    "cue": [
     [
      "x",
      "thermometer",
      "Würdest du mitkommen, wenn du nicht krank wärst?"
     ]
    ],
    "say": "Ja, wenn ich nicht krank {v:wäre}, {v:würde} ich {t:mitkommen}."
   },
   {
    "cue": [
     [
      "x",
      "music",
      "Würdest du Gitarre spielen, wenn du Noten lesen könntest?"
     ]
    ],
    "say": "Ja, wenn ich Noten lesen {v:könnte}, {v:würde} ich Gitarre {t:spielen}."
   },
   {
    "cue": [
     [
      "x",
      "car",
      "Würdest du das Auto nehmen, wenn du einen Führerschein hättest?"
     ]
    ],
    "say": "Ja, wenn ich einen Führerschein {v:hätte}, {v:würde} ich das Auto {t:nehmen}."
   },
   {
    "cue": [
     [
      "x",
      "moon",
      "Würdest du auf dem Mond spazieren gehen, wenn du dürftest?"
     ]
    ],
    "say": "Ja, wenn ich {v:dürfte}, {v:würde} ich auf dem Mond spazieren {t:gehen}."
   },
   {
    "cue": [
     [
      "x",
      "bike",
      "Würdest du mit dem Rad fahren, wenn es nicht so weit wäre?"
     ]
    ],
    "say": "Ja, wenn es nicht so weit {v:wäre}, {v:würde} ich mit dem Rad {t:fahren}."
   }
  ]
 },
 "source": {
  "chapter": 60,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.room(false) + K.table(160, 236, 180) + `<rect x="120" y="196" width="68" height="40" rx="4" fill="var(--ink)"/><rect x="125" y="201" width="58" height="30" fill="var(--der)" opacity=".55"/><rect x="112" y="232" width="84" height="5" rx="2" fill="var(--metal)"/>` +
    K.shadow(240) + K.person({ x: 240, shirt: 'var(--der)', skin: 1, hair: 'short', glasses: true, armL: 'front', armR: 'chest', face: 'smile' }) +
    `<g><circle cx="300" cy="134" r="7" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><circle cx="318" cy="112" r="11" fill="var(--card)" stroke="var(--line)" stroke-width="2"/>
<ellipse cx="400" cy="74" rx="100" ry="62" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><clipPath id="grdream"><ellipse cx="400" cy="74" rx="94" ry="56"/></clipPath>
<g clip-path="url(#grdream)"><rect x="300" y="10" width="200" height="130" fill="var(--sky1)"/><circle cx="450" cy="40" r="14" fill="var(--sun)"/><rect x="300" y="84" width="200" height="30" style="fill:color-mix(in srgb,var(--der) 55%,var(--sky2))"/><rect x="300" y="110" width="200" height="40" fill="var(--floor)"/>
<path d="M360 110q4 -40 -6 -56" stroke="var(--wood)" stroke-width="5" fill="none"/><g fill="var(--hill1)"><ellipse cx="342" cy="52" rx="22" ry="7" transform="rotate(-20 342 52)"/><ellipse cx="370" cy="50" rx="22" ry="7" transform="rotate(20 370 50)"/><ellipse cx="356" cy="44" rx="18" ry="6"/></g></g></g>`,
    'Ein Mann sitzt im Büro am Laptop und träumt vom Strand mit Palme und Sonne.') }));
