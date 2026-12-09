/* Kapitel 8 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 8,
 "level": "A1",
 "group": "Mehr Verben: trennbar und Imperativ",
 "title": "Trennbare Verben",
 "kicker": "Wir räumen heute auf.",
 "intro": "Bei trennbaren Verben wie <b>ein|kaufen</b> oder <b>an|rufen</b> steht der erste Teil – das Präfix – im Satz am <b>Ende</b>. Das Präfix ist immer betont: <b>EIN</b>kaufen, <b>AN</b>rufen.",
 "hero": "Ich {v:kaufe} heute im Supermarkt {t:ein}.",
 "lemmas": {
  "kaufe": "einkaufen",
  "stehe": "aufstehen",
  "kommt": "ankommen",
  "Rufst": "anrufen",
  "rufe": "anrufen",
  "laden": "einladen",
  "sehen": "fernsehen",
  "Kommst": "mitkommen",
  "fängt": "anfangen",
  "räume": "aufräumen",
  "einkaufen": "einkaufen",
  "aufstehe": "aufstehen"
 },
 "understand": [
  {
   "type": "slots",
   "title": "Die Satzklammer: vorne das Verb, hinten das Präfix",
   "rows": [
    [
     [
      "Ich",
      "n",
      "Position 1"
     ],
     [
      "rufe",
      "v",
      "Position 2"
     ],
     [
      "an",
      "vt",
      "Ende"
     ]
    ],
    [
     [
      "Ich",
      "n",
      "Position 1"
     ],
     [
      "rufe",
      "v",
      "Position 2"
     ],
     [
      "meine Oma",
      "x",
      ""
     ],
     [
      "an",
      "vt",
      "Ende"
     ]
    ],
    [
     [
      "Ich",
      "n",
      "Position 1"
     ],
     [
      "rufe",
      "v",
      "Position 2"
     ],
     [
      "heute Abend",
      "x",
      ""
     ],
     [
      "meine Oma",
      "x",
      ""
     ],
     [
      "an",
      "vt",
      "Ende"
     ]
    ],
    [
     [
      "Heute Abend",
      "x",
      "Position 1"
     ],
     [
      "rufe",
      "v",
      "Position 2"
     ],
     [
      "ich",
      "n",
      ""
     ],
     [
      "meine Oma",
      "x",
      ""
     ],
     [
      "an",
      "vt",
      "Ende"
     ]
    ],
    [
     [
      "Rufst",
      "v",
      "Position 1"
     ],
     [
      "du",
      "n",
      ""
     ],
     [
      "deine Oma",
      "x",
      ""
     ],
     [
      "an",
      "vt",
      "Ende"
     ]
    ]
   ],
   "note": "Das Verb wird wie eine Schere geöffnet: Der konjugierte Teil (rufe, rufst) steht auf <b>Position 2</b> – in Ja/Nein-Fragen auf Position 1. Das <b>Präfix</b> (an) steht ganz am <b>Ende</b>. Alles andere kommt in die Mitte – egal, wie lang der Satz ist."
  },
  {
   "type": "grid",
   "title": "Mit Modalverb bleibt das Verb zusammen",
   "head": [
    "",
    "Position 2",
    "Mitte",
    "Ende"
   ],
   "rows": [
    [
     "ohne Modalverb",
     "Ich {v:räume}",
     "am Samstag mein Zimmer",
     "{t:auf}."
    ],
    [
     "mit Modalverb",
     "Ich {v:muss}",
     "am Samstag mein Zimmer",
     "{t:aufräumen}."
    ],
    [
     "mit Modalverb, Frage",
     "{v:Kannst}",
     "du mich morgen",
     "{t:abholen}?"
    ]
   ],
   "foot": "Nach einem Modalverb steht das trennbare Verb im <b>Infinitiv</b> am Ende – in einem Wort: aufräumen, abholen, einkaufen. Im Wörterbuch ist die Trennstelle oft markiert: auf|räumen."
  },
  {
   "type": "cards",
   "title": "Trennbare Präfixe mit typischen Verben",
   "min": "10rem",
   "items": [
    {
     "t": "ab-",
     "k": "n",
     "ws": [
      "abfahren",
      "abholen",
      "abschließen"
     ]
    },
    {
     "t": "an-",
     "k": "n",
     "ws": [
      "anrufen",
      "anfangen",
      "anmachen"
     ]
    },
    {
     "t": "auf-",
     "k": "d",
     "ws": [
      "aufstehen",
      "aufräumen",
      "aufhören"
     ]
    },
    {
     "t": "aus-",
     "k": "d",
     "ws": [
      "aussteigen",
      "ausgehen",
      "ausschalten"
     ]
    },
    {
     "t": "ein-",
     "k": "a",
     "ws": [
      "einkaufen",
      "einladen",
      "einschlafen"
     ]
    },
    {
     "t": "fern-",
     "k": "a",
     "ws": [
      "fernsehen"
     ]
    },
    {
     "t": "her-",
     "k": "ac",
     "ws": [
      "herkommen",
      "herstellen"
     ]
    },
    {
     "t": "mit-",
     "k": "ac",
     "ws": [
      "mitkommen",
      "mitbringen",
      "mitnehmen"
     ]
    },
    {
     "t": "statt-",
     "k": "ok",
     "ws": [
      "stattfinden"
     ]
    },
    {
     "t": "teil-",
     "k": "ok",
     "ws": [
      "teilnehmen"
     ]
    },
    {
     "t": "um-",
     "k": "b",
     "ws": [
      "umsteigen",
      "umziehen"
     ]
    },
    {
     "t": "vor-",
     "k": "b",
     "ws": [
      "vorbereiten",
      "vorstellen",
      "vorlesen"
     ]
    },
    {
     "t": "weg-",
     "k": "f",
     "ws": [
      "weggehen",
      "wegwerfen"
     ]
    },
    {
     "t": "weiter-",
     "k": "f",
     "ws": [
      "weitermachen",
      "weiterfahren"
     ]
    },
    {
     "t": "zu-",
     "k": "n",
     "ws": [
      "zumachen",
      "zuhören"
     ]
    },
    {
     "t": "zurecht-",
     "k": "d",
     "ws": [
      "zurechtkommen",
      "sich zurechtfinden"
     ]
    },
    {
     "t": "zurück-",
     "k": "a",
     "ws": [
      "zurückkommen",
      "zurückrufen"
     ]
    },
    {
     "t": "zusammen-",
     "k": "ac",
     "ws": [
      "zusammenarbeiten",
      "zusammenpassen"
     ]
    }
   ],
   "foot": "Auch <b>hin-, los-, nach-</b> und <b>vorbei-</b> sind trennbar (hinfahren, losgehen, nachfragen, vorbeikommen). In der gesprochenen Sprache hört man oft <b>rein-</b> und <b>raus-</b> statt herein- und heraus-: Komm doch rein! Er geht raus."
  },
  {
   "type": "merk",
   "text": "Die Betonung liegt immer auf dem Präfix: {e:AN}rufen, {e:EIN}kaufen, {e:FERN}sehen, zu{e:RÜCK}kommen. Hörst du die Betonung vorne, dann ist das Verb trennbar."
  },
  {
   "type": "grid",
   "title": "A2: Im Nebensatz bleibt alles zusammen",
   "head": [
    "Satz",
    "Was passiert mit dem Verb?"
   ],
   "rows": [
    [
     "Ich {v:stehe} morgen um fünf {t:auf}.",
     "Hauptsatz: getrennt"
    ],
    [
     "Ich gehe früh ins Bett, weil ich morgen um fünf {t:aufstehe}.",
     "Nebensatz: konjugiert, nicht getrennt, am Ende"
    ],
    [
     "Ich gehe früh ins Bett, weil ich morgen um fünf {t:aufstehen} {v:muss}.",
     "Nebensatz mit Modalverb: Infinitiv + Modalverb am Ende"
    ]
   ],
   "hl": [
    1
   ],
   "foot": "Mehr zu Nebensätzen mit weil und dass findest du in den Kapiteln zur Satzverbindung."
  },
  {
   "type": "note",
   "title": "Drei Muster auf einen Blick",
   "text": "Ich {v:hole} dich um acht {t:ab}. · Ich {v:kann} dich um acht {t:abholen}. · Ich warte am Bahnhof, weil ich dich um acht {t:abhole}."
  },
  {
   "type": "note",
   "title": "Häufige Frage: Wieso trennt man „einkaufen“ nach „muss“ nicht?",
   "text": "Ohne Modalverb ist kaufe das konjugierte Verb – es muss auf Position 2, das Präfix ein bleibt am Ende. Mit Modalverb ist {v:muss} das konjugierte Verb auf Position 2. Das Verb einkaufen ist dann nur Infinitiv, steht am Ende und wird nicht getrennt."
  },
  {
   "type": "note",
   "title": "Nicht alle Präfixe sind trennbar",
   "text": "be-, ver-, er-, ent-, emp-, ge-, zer- und miss- bleiben immer am Verb und sind nicht betont: Ich {v:bezahle} an der Kasse. Er {v:versteht} alles. Mehr dazu in Kapitel 57."
  }
 ],
 "examples": [
  "Ich {v:stehe} jeden Morgen um sechs Uhr {t:auf}.",
  "Der Zug {v:kommt} um 9:15 Uhr in Köln {t:an}.",
  "{v:Rufst} du mich heute Abend {t:an}?",
  "Wir {v:laden} unsere Nachbarn zum Essen {t:ein}.",
  "Am Abend {v:sehen} die Kinder {t:fern}.",
  "{v:Kommst} du {t:mit}? – Ja, gern!",
  "Ich {v:muss} heute noch {t:einkaufen}.",
  "Ich bin müde, weil ich so früh {t:aufstehe}."
 ],
 "exercises": [
  {
   "id": "u3",
   "type": "choice",
   "title": "Wo ist die Betonung?",
   "instr": "Sprich das Verb leise. Welche Silbe ist betont? Bei trennbaren Verben ist es immer das Präfix. Die letzten drei Verben sind nicht trennbar.",
   "source": {
    "chapter": 8,
    "exercise": "1"
   },
   "items": [
    "an·ru·fen → betont: ((an|ru|fen))",
    "auf·räu·men → betont: ((auf|räu|men))",
    "aus·stei·gen → betont: ((aus|stei|gen))",
    "ein·schla·fen → betont: ((ein|schla|fen))",
    "fern·se·hen → betont: ((fern|se|hen))",
    "mit·brin·gen → betont: ((mit|brin|gen))",
    "zu·hö·ren → betont: ((zu|hö|ren))",
    "ab·ho·len → betont: ((ab|ho|len))",
    "zu·rück·kom·men → betont: ((rück|zu|kom|men))",
    "be·zah·len → betont: ((zah|be|len))",
    "ver·ste·hen → betont: ((ste|ver|hen))",
    "er·klä·ren → betont: ((klä|er|ren))"
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Morgens im Café",
   "instr": "Die Besitzerin von einem Café erzählt. Ergänze das Verb in der richtigen Form und das Präfix.",
   "source": {
    "chapter": 8,
    "exercise": "2"
   },
   "items": [
    "(auf|schließen) Um sieben [[schließe]] ich das Café [[auf]].",
    "(an|machen) Dann [[mache]] ich die Kaffeemaschine [[an]].",
    "(auf|backen) Ich [[backe]] die Croissants im Ofen [[auf]].",
    "(an|kommen) Um halb acht [[kommt]] meine Kollegin Wanjiru [[an]].",
    "(auf|stellen) Zusammen [[stellen]] wir die Stühle auf der Terrasse [[auf]].",
    "(rein|kommen) Um acht [[kommen]] die ersten Gäste [[rein]].",
    "(aus|suchen) Ein Mann [[sucht]] sehr lange einen Kuchen [[aus]].",
    "(zu|machen) Eine Frau ruft: „Es zieht! [[Machst]] du bitte die Tür [[zu]], Wanjiru?“",
    "(an|fangen) Um neun [[fängt]] der Stress dann richtig [[an]]."
   ],
   "perGap": true
  },
  {
   "id": "u1",
   "type": "order",
   "title": "Sätze bauen",
   "instr": "Verb auf Position 2, Präfix ans Ende! Bei Ja/Nein-Fragen steht das Verb auf Position 1.",
   "source": {
    "chapter": 8,
    "exercise": "3"
   },
   "items": [
    {
     "tiles": [
      "Ich",
      "stehe",
      "um sieben Uhr",
      "auf"
     ],
     "end": ".",
     "ok": [
      "Ich stehe um sieben Uhr auf"
     ]
    },
    {
     "tiles": [
      "Wann",
      "fängt",
      "der Kurs",
      "an"
     ],
     "end": "?",
     "ok": [
      "Wann fängt der Kurs an"
     ]
    },
    {
     "tiles": [
      "Wir",
      "kaufen",
      "am Samstag",
      "ein"
     ],
     "end": ".",
     "ok": [
      "Wir kaufen am Samstag ein"
     ]
    },
    {
     "tiles": [
      "Kommst",
      "du",
      "heute",
      "mit"
     ],
     "end": "?",
     "ok": [
      "Kommst du heute mit"
     ]
    },
    {
     "tiles": [
      "Der Bus",
      "fährt",
      "um acht",
      "ab"
     ],
     "end": ".",
     "ok": [
      "Der Bus fährt um acht ab"
     ]
    },
    {
     "tiles": [
      "Ich",
      "muss",
      "meine Mutter",
      "anrufen"
     ],
     "end": ".",
     "ok": [
      "Ich muss meine Mutter anrufen"
     ]
    }
   ]
  },
  {
   "id": "u4",
   "type": "type",
   "title": "Mein Wochenende",
   "instr": "Schreib Sätze. Das Verb steht vorne in Klammern. Du kannst mit der Person oder mit der Zeitangabe beginnen.",
   "source": {
    "chapter": 8,
    "exercise": "3"
   },
   "items": [
    {
     "q": "(aus|schlafen + können) ich • am Sonntag",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich kann am Sonntag ausschlafen",
      "Am Sonntag kann ich ausschlafen"
     ]
    },
    {
     "q": "(auf|räumen) ich • die Küche • nach dem Frühstück",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich räume nach dem Frühstück die Küche auf",
      "Ich räume die Küche nach dem Frühstück auf",
      "Nach dem Frühstück räume ich die Küche auf"
     ]
    },
    {
     "q": "(ein|kaufen) wir • am Samstag",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir kaufen am Samstag ein",
      "Am Samstag kaufen wir ein"
     ]
    },
    {
     "q": "(zurück|kommen) ich • nach Hause • um 18 Uhr",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich komme um 18 Uhr nach Hause zurück",
      "Um 18 Uhr komme ich nach Hause zurück"
     ]
    },
    {
     "q": "(aus|gehen + möchten) ich • heute Abend",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich möchte heute Abend ausgehen",
      "Heute Abend möchte ich ausgehen"
     ]
    },
    {
     "q": "(mit|kommen + wollen) ihr • ?",
     "pre": "",
     "end": "?",
     "ok": [
      "Wollt ihr mitkommen"
     ]
    }
   ]
  },
  {
   "id": "u5",
   "type": "fill",
   "title": "Die Klassenfahrt",
   "instr": "Ergänze die Verben aus dem Kasten in der richtigen Form. Achtung: Nach müssen steht der Infinitiv. (ab|fahren · ab|holen · an|kommen · an|rufen · auf|stehen · ein|packen · mit|kommen · um|steigen · zurück|kommen)",
   "source": {
    "chapter": 8,
    "exercise": "4"
   },
   "items": [
    "Am Montag [[stehen]] wir schon um fünf Uhr [[auf]],",
    "… denn um sieben [[fährt]] unser Zug nach Dresden [[ab]].",
    "Unsere Lehrerin, Frau Okafor, [[kommt]] natürlich auch [[mit]].",
    "Im März ist es in Dresden noch kalt. Wir müssen also warme Kleidung [[einpacken]].",
    "In Leipzig müssen wir [[umsteigen]].",
    "Um 14 Uhr [[kommen]] wir dann in der Jugendherberge [[an]].",
    "Am Abend [[rufe]] ich meine Eltern [[an]].",
    "Leider müssen wir schon am Freitag [[zurückkommen|abfahren]].",
    "Unsere Eltern [[holen]] uns am Bahnhof [[ab]]."
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "fill",
   "title": "Mein Job im Hotel",
   "instr": "Ergänze die Verben aus dem Kasten in der richtigen Form. (ab|schließen · ab|ziehen · an|fangen · an|rufen · auf|füllen · auf|räumen · auf|schließen · aus|schalten · ein|schalten · mit|nehmen · weg|bringen · zurück|bringen)",
   "source": {
    "chapter": 8,
    "exercise": "5"
   },
   "items": [
    "Ich arbeite im Hotel „Seeblick“. Jeden Morgen muss ich um sechs Uhr [[anfangen]].",
    "Zuerst [[schließe]] ich den Lagerraum [[auf]]",
    "… und [[nehme]] frische Handtücher [[mit]].",
    "In jedem Zimmer [[ziehe]] ich die Betten [[ab]]",
    "… und [[räume]] den Schreibtisch [[auf]].",
    "Dann muss ich die Minibar [[auffüllen]].",
    "Viele Gäste [[schalten]] das Licht nicht [[aus]] – dann brennt es den ganzen Tag.",
    "Wenn es heiß ist, [[schalte]] ich die Klimaanlage [[ein]].",
    "Manchmal ist etwas kaputt. Dann [[rufe]] ich den Hausmeister [[an]].",
    "Den Müll [[bringe]] ich am Ende [[weg]],",
    "… den Wagen [[bringe]] ich in den Keller [[zurück]]",
    "… und ich [[schließe]] den Lagerraum wieder [[ab]]. Um 14 Uhr habe ich Feierabend."
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "type",
   "title": "Ein Tag in der Arztpraxis",
   "instr": "Schreib die Sätze. Der Satzanfang ist vorgegeben. Benutze alle Wörter. Bei weil brauchst du ein Komma.",
   "commas": true,
   "source": {
    "chapter": 8,
    "exercise": "6"
   },
   "items": [
    {
     "q": "(auf|schließen) die Praxis • ich • Um 7.30 Uhr",
     "pre": "Um 7.30 Uhr",
     "end": ".",
     "ok": [
      "schließe ich die Praxis auf"
     ]
    },
    {
     "q": "(an|rufen + vereinbaren müssen) ich • Patienten • und • Termine",
     "pre": "Um 8 Uhr",
     "end": ".",
     "ok": [
      "rufe ich Patienten an und muss Termine vereinbaren",
      "rufe ich Patienten an und ich muss Termine vereinbaren",
      "rufe ich Patienten an, und ich muss Termine vereinbaren"
     ]
    },
    {
     "q": "(an|kommen) die ersten Patienten",
     "pre": "Um 8.30 Uhr",
     "end": ".",
     "ok": [
      "kommen die ersten Patienten an"
     ]
    },
    {
     "q": "(auf|räumen + an|fangen) Ich • schnell • , • weil • die Sprechstunde • um 9 Uhr",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich räume schnell auf, weil die Sprechstunde um 9 Uhr anfängt"
     ]
    },
    {
     "q": "(an|fangen + können) wir • mit der Mittagspause",
     "pre": "Nach der Sprechstunde",
     "end": ".",
     "ok": [
      "können wir mit der Mittagspause anfangen"
     ]
    },
    {
     "q": "(zurück|rufen + müssen) ich • viele Patienten",
     "pre": "Am Nachmittag",
     "end": ".",
     "ok": [
      "muss ich viele Patienten zurückrufen"
     ]
    },
    {
     "q": "(aus|schalten + ab|schließen) ich • das Licht • und • die Praxis",
     "pre": "Um 18 Uhr",
     "end": ".",
     "ok": [
      "schalte ich das Licht aus und schließe die Praxis ab",
      "schalte ich das Licht aus und ich schließe die Praxis ab",
      "schalte ich das Licht aus, und ich schließe die Praxis ab"
     ]
    },
    {
     "q": "(ein|kaufen + vorbei|kommen möchten) Ich • noch schnell • , • weil • meine Schwester • heute Abend",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich kaufe noch schnell ein, weil meine Schwester heute Abend vorbeikommen möchte"
     ]
    },
    {
     "q": "(kochen + mit|bringen) ich • heute • oder • du • Pizza • ?",
     "pre": "",
     "end": "?",
     "ok": [
      "Koche ich heute oder bringst du Pizza mit",
      "Koche ich heute, oder bringst du Pizza mit"
     ]
    }
   ]
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Sprechtraining: Nein, heute nicht!",
   "instr": "Jemand fragt dich. Antworte mit Nein und heute … nicht. Das Präfix steht am Ende.",
   "source": {
    "chapter": 8,
    "training": "Trennbare Verben 07"
   },
   "items": [
    {
     "q": "Fahren Sie ab?",
     "pre": "Nein, ich",
     "end": ".",
     "ok": [
      "fahre heute nicht ab"
     ]
    },
    {
     "q": "Steigen Sie um?",
     "pre": "Nein, ich",
     "end": ".",
     "ok": [
      "steige heute nicht um"
     ]
    },
    {
     "q": "Steigen Sie aus?",
     "pre": "Nein, ich",
     "end": ".",
     "ok": [
      "steige heute nicht aus"
     ]
    },
    {
     "q": "Ziehen Sie um?",
     "pre": "Nein, ich",
     "end": ".",
     "ok": [
      "ziehe heute nicht um"
     ]
    },
    {
     "q": "Machen Sie mit?",
     "pre": "Nein, ich",
     "end": ".",
     "ok": [
      "mache heute nicht mit"
     ]
    },
    {
     "q": "Hören Sie auf?",
     "pre": "Nein, ich",
     "end": ".",
     "ok": [
      "höre heute nicht auf"
     ]
    },
    {
     "q": "Schlafen Sie aus?",
     "pre": "Nein, ich",
     "end": ".",
     "ok": [
      "schlafe heute nicht aus"
     ]
    },
    {
     "q": "Schließen Sie ab?",
     "pre": "Nein, ich",
     "end": ".",
     "ok": [
      "schließe heute nicht ab"
     ]
    },
    {
     "q": "Gehen Sie weg?",
     "pre": "Nein, ich",
     "end": ".",
     "ok": [
      "gehe heute nicht weg"
     ]
    }
   ]
  },
  {
   "id": "t2",
   "type": "type",
   "title": "Sprechtraining: Ja, mache ich!",
   "instr": "Jemand fragt dich mit einem Modalverb. Antworte mit Ja – ohne Modalverb. Dann trennst du das Verb.",
   "source": {
    "chapter": 8,
    "training": "Trennbare Verben 08"
   },
   "items": [
    {
     "q": "Möchten Sie mitspielen?",
     "pre": "Ja, ich",
     "end": ".",
     "ok": [
      "spiele mit"
     ]
    },
    {
     "q": "Wollen Sie umziehen?",
     "pre": "Ja, ich",
     "end": ".",
     "ok": [
      "ziehe um"
     ]
    },
    {
     "q": "Müssen Sie abfahren?",
     "pre": "Ja, ich",
     "end": ".",
     "ok": [
      "fahre ab"
     ]
    },
    {
     "q": "Können Sie zuhören?",
     "pre": "Ja, ich",
     "end": ".",
     "ok": [
      "höre zu"
     ]
    },
    {
     "q": "Möchten Sie vorbeikommen?",
     "pre": "Ja, ich",
     "end": ".",
     "ok": [
      "komme vorbei"
     ]
    },
    {
     "q": "Wollen Sie weitermachen?",
     "pre": "Ja, ich",
     "end": ".",
     "ok": [
      "mache weiter"
     ]
    },
    {
     "q": "Müssen Sie zurückfahren?",
     "pre": "Ja, ich",
     "end": ".",
     "ok": [
      "fahre zurück"
     ]
    },
    {
     "q": "Möchten Sie einsteigen?",
     "pre": "Ja, ich",
     "end": ".",
     "ok": [
      "steige ein"
     ]
    },
    {
     "q": "Dürfen Sie mitfahren?",
     "pre": "Ja, ich",
     "end": ".",
     "ok": [
      "fahre mit"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Sprechtraining",
  "intro": "Antworte laut. Zuerst: Nein, heute nicht! Dann: Ja – ohne Modalverb. Prüf dich mit der Lösung.",
  "altLabel": "Antwort",
  "items": [
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie"
     ],
     [
      "v",
      "",
      "abfahren?"
     ],
     [
      "x",
      "x",
      "Nein"
     ]
    ],
    "say": "{v:Fahren} Sie {t:ab}?",
    "alt": "Nein, ich {v:fahre} heute nicht {t:ab}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie"
     ],
     [
      "v",
      "",
      "umsteigen?"
     ],
     [
      "x",
      "x",
      "Nein"
     ]
    ],
    "say": "{v:Steigen} Sie {t:um}?",
    "alt": "Nein, ich {v:steige} heute nicht {t:um}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie"
     ],
     [
      "v",
      "",
      "aussteigen?"
     ],
     [
      "x",
      "x",
      "Nein"
     ]
    ],
    "say": "{v:Steigen} Sie {t:aus}?",
    "alt": "Nein, ich {v:steige} heute nicht {t:aus}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie"
     ],
     [
      "v",
      "",
      "umziehen?"
     ],
     [
      "x",
      "x",
      "Nein"
     ]
    ],
    "say": "{v:Ziehen} Sie {t:um}?",
    "alt": "Nein, ich {v:ziehe} heute nicht {t:um}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie"
     ],
     [
      "v",
      "",
      "mitmachen?"
     ],
     [
      "x",
      "x",
      "Nein"
     ]
    ],
    "say": "{v:Machen} Sie {t:mit}?",
    "alt": "Nein, ich {v:mache} heute nicht {t:mit}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie"
     ],
     [
      "v",
      "",
      "aufhören?"
     ],
     [
      "x",
      "x",
      "Nein"
     ]
    ],
    "say": "{v:Hören} Sie {t:auf}?",
    "alt": "Nein, ich {v:höre} heute nicht {t:auf}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie"
     ],
     [
      "v",
      "",
      "ausschlafen?"
     ],
     [
      "x",
      "x",
      "Nein"
     ]
    ],
    "say": "{v:Schlafen} Sie {t:aus}?",
    "alt": "Nein, ich {v:schlafe} heute nicht {t:aus}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie"
     ],
     [
      "v",
      "",
      "abschließen?"
     ],
     [
      "x",
      "x",
      "Nein"
     ]
    ],
    "say": "{v:Schließen} Sie {t:ab}?",
    "alt": "Nein, ich {v:schließe} heute nicht {t:ab}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie"
     ],
     [
      "v",
      "",
      "weggehen?"
     ],
     [
      "x",
      "x",
      "Nein"
     ]
    ],
    "say": "{v:Gehen} Sie {t:weg}?",
    "alt": "Nein, ich {v:gehe} heute nicht {t:weg}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie"
     ],
     [
      "v",
      "",
      "möchten + mitspielen?"
     ],
     [
      "x",
      "check",
      "Ja"
     ]
    ],
    "say": "{v:Möchten} Sie {t:mitspielen}?",
    "alt": "Ja, ich {v:spiele} {t:mit}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie"
     ],
     [
      "v",
      "",
      "wollen + umziehen?"
     ],
     [
      "x",
      "check",
      "Ja"
     ]
    ],
    "say": "{v:Wollen} Sie {t:umziehen}?",
    "alt": "Ja, ich {v:ziehe} {t:um}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie"
     ],
     [
      "v",
      "",
      "müssen + abfahren?"
     ],
     [
      "x",
      "check",
      "Ja"
     ]
    ],
    "say": "{v:Müssen} Sie {t:abfahren}?",
    "alt": "Ja, ich {v:fahre} {t:ab}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie"
     ],
     [
      "v",
      "",
      "können + zuhören?"
     ],
     [
      "x",
      "check",
      "Ja"
     ]
    ],
    "say": "{v:Können} Sie {t:zuhören}?",
    "alt": "Ja, ich {v:höre} {t:zu}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie"
     ],
     [
      "v",
      "",
      "möchten + vorbeikommen?"
     ],
     [
      "x",
      "check",
      "Ja"
     ]
    ],
    "say": "{v:Möchten} Sie {t:vorbeikommen}?",
    "alt": "Ja, ich {v:komme} {t:vorbei}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie"
     ],
     [
      "v",
      "",
      "wollen + weitermachen?"
     ],
     [
      "x",
      "check",
      "Ja"
     ]
    ],
    "say": "{v:Wollen} Sie {t:weitermachen}?",
    "alt": "Ja, ich {v:mache} {t:weiter}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie"
     ],
     [
      "v",
      "",
      "müssen + zurückfahren?"
     ],
     [
      "x",
      "check",
      "Ja"
     ]
    ],
    "say": "{v:Müssen} Sie {t:zurückfahren}?",
    "alt": "Ja, ich {v:fahre} {t:zurück}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie"
     ],
     [
      "v",
      "",
      "möchten + einsteigen?"
     ],
     [
      "x",
      "check",
      "Ja"
     ]
    ],
    "say": "{v:Möchten} Sie {t:einsteigen}?",
    "alt": "Ja, ich {v:steige} {t:ein}."
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Sie"
     ],
     [
      "v",
      "",
      "dürfen + mitfahren?"
     ],
     [
      "x",
      "check",
      "Ja"
     ]
    ],
    "say": "{v:Dürfen} Sie {t:mitfahren}?",
    "alt": "Ja, ich {v:fahre} {t:mit}."
   }
  ]
 },
 "source": {
  "chapter": 8,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => {
    const shelf = (x) => `<g><rect x="${x}" y="96" width="150" height="196" rx="6" fill="var(--wood)" opacity=".3"/>${[136, 186, 236].map(y => `<rect x="${x}" y="${y}" width="150" height="6" fill="var(--wood)"/>`).join('')}
${[[8, 'nom'], [30, 'die'], [52, 'das'], [80, 'akk'], [104, 'dat'], [126, 'der']].map(([dx, c], i) => `<rect x="${x + dx}" y="${108 - (i % 2) * 6}" width="16" height="${28 + (i % 2) * 6}" rx="3" fill="var(--${c})" opacity=".85"/><rect x="${x + dx + 4}" y="${164 - (i % 3) * 4}" width="14" height="${22 + (i % 3) * 4}" rx="7" fill="var(--${['das', 'nom', 'die'][i % 3]})" opacity=".8"/><circle cx="${x + dx + 9}" cy="226" r="9" fill="var(--${['die', 'nom', 'das'][i % 3]})" opacity=".85"/>`).join('')}</g>`;
    return K.svg(K.room(false) + shelf(24) + shelf(346) + K.shadow(150) + K.shadow(290, 70) + K.cart(290, 330) +
      K.person({ x: 150, shirt: 'var(--das)', skin: 3, hair: 'short', hc: 'var(--hair2)', beard: 'var(--hair2)', armR: 'out' }) +
      K.bubble(170, 72, 'Ich *kaufe* heute *ein*!', { tail: 'l' }),
      'Ein Mann schiebt einen Einkaufswagen durch den Supermarkt: Ich kaufe heute ein!');
  } }));
