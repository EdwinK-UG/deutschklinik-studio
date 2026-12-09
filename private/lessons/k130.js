/* Kapitel 41 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 130,
 "level": "B2",
 "group": "Modalverben und Verbpräfixe",
 "title": "Modalverben: Pflicht, Erlaubnis, Fähigkeit und Wunsch",
 "kicker": "Du darfst, du sollst, du brauchst nicht.",
 "intro": "Sechs Modalverben, viele Nuancen: Wer muss etwas tun, wer darf es, wer will es nur? Hier lernst du die Grundbedeutungen, die Ersatzformen brauchen … zu und haben … zu und die feinen Unterschiede im Konjunktiv II.",
 "hero": "Heute brauchst du nicht zu kochen – aber den Tisch solltest du decken.",
 "scene": {
  "kind": "command",
  "bubble": "Du *brauchst* nicht zu warten – aber du *darfst* nicht gehen.",
  "label": "Nicht nötig oder verboten?",
  "alt": "Du brauchst nicht zu warten – aber du darfst nicht gehen. Nicht nötig oder verboten?"
 },
 "understand": [
  {
   "type": "grid",
   "title": "müssen und haben … zu: es führt kein Weg daran vorbei",
   "head": [
    "Gebrauch",
    "Beispiel"
   ],
   "rows": [
    [
     "Notwendigkeit oder Pflicht (die Umstände zwingen dazu)",
     "Der Akku ist fast leer. Ich {v:muss} das Handy {t:laden}."
    ],
    [
     "haben + zu + Infinitiv statt müssen: klingt streng, wenn man es anderen sagt",
     "Ihr {v:habt} um zehn Uhr im Bett {t:zu liegen}."
    ],
    [
     "haben + zu + Infinitiv in der Frage nach der eigenen Aufgabe (neutral)",
     "Was {v:habe} ich als Nächstes {t:zu tun}?"
    ],
    [
     "Verneinung: nicht müssen = nicht brauchen … zu (es ist nicht nötig)",
     "Der Kühlschrank ist voll. Du {v:musst} heute nicht {t:einkaufen}. / Du {v:brauchst} heute nicht {t:einzukaufen}."
    ]
   ],
   "foot": "Ob mit müssen oder mit brauchen … zu verneint – die Bedeutung ist gleich: Man kann es tun, aber es ist überflüssig. Ein Verbot ist das nicht – dafür steht nicht dürfen.",
   "hl": [
    3
   ],
   "scene": {
    "kind": "repair",
    "bubble": "Die Pumpe ist kaputt. Wir *müssen* sie *reparieren*.",
    "label": "Die Lage zwingt uns",
    "alt": "Die Pumpe ist kaputt. Wir müssen sie reparieren. Die Lage zwingt uns"
   }
  },
  {
   "type": "note",
   "title": "Achtung: brauchen … zu nur mit Verneinung oder Einschränkung",
   "text": "brauchen + zu + Infinitiv ersetzt müssen nur, wenn eine Verneinung ({e:nicht}, {e:kein}) oder eine Einschränkung ({e:nur}, {e:erst}, {e:bloß}) im Satz steht. Du {v:brauchst} {e:keine} Jacke {t:mitzunehmen}. (nicht nötig) – Ihr {v:braucht} {e:nur} auf den grünen Knopf {t:zu drücken}. (nur wenig ist nötig) – Sie {v:braucht} {e:erst} um neun {t:da zu sein}. (früher ist nicht nötig). Ohne solches Wort geht nur müssen: nicht *Ich brauche heute zu arbeiten*, sondern Ich {v:muss} heute {t:arbeiten}. Im Gespräch fällt das zu oft weg (Du brauchst nicht anrufen); geschrieben setzt man es: Du {v:brauchst} nicht {t:anzurufen}."
  },
  {
   "type": "grid",
   "title": "dürfen: erlaubt oder verboten",
   "head": [
    "Gebrauch",
    "Beispiel"
   ],
   "rows": [
    [
     "Erlaubnis (oft durch Regeln, Gesetze, Behörden)",
     "Mit diesem Ticket {v:darf} man alle Busse der Stadt {t:benutzen}."
    ],
    [
     "nicht dürfen / kein … dürfen: Verbot",
     "Im Wald {v:darf} man kein Feuer {t:machen}."
    ],
    [
     "haben + zu + Verneinung + Infinitiv: strenges, autoritäres Verbot",
     "Du {v:hast} in meinem Zimmer nichts {t:zu suchen}!"
    ]
   ],
   "foot": "Vergleiche: Du musst nicht kommen. (Es ist nicht nötig, du kannst aber.) – Du darfst nicht kommen. (Es ist verboten.)",
   "scene": {
    "kind": "sign",
    "bubble": "Hier *darf* man kein Feuer *machen*.",
    "label": "Ein Verbot",
    "alt": "Hier darf man kein Feuer machen. Ein Verbot"
   }
  },
  {
   "type": "merk",
   "text": "nicht müssen / nicht brauchen … zu = {e:nicht nötig} · nicht dürfen = {e:verboten}"
  },
  {
   "type": "grid",
   "title": "können: Fähigkeit, Erlaubnis, Möglichkeit",
   "head": [
    "Gebrauch",
    "Beispiel"
   ],
   "rows": [
    [
     "Fähigkeit (man hat es gelernt)",
     "Tomasz {v:kann} drei Instrumente {t:spielen}."
    ],
    [
     "Erlaubnis, die eine Person gibt (vor allem im Gespräch)",
     "Du {v:kannst} heute länger {t:aufbleiben}. Ich habe nichts dagegen."
    ],
    [
     "Möglichkeit (die Umstände erlauben es oder nicht)",
     "Bei so dichtem Nebel {v:kann} kein Flugzeug {t:starten}."
    ],
    [
     "höfliche Bitte als Frage",
     "{v:Kannst} du mir kurz {t:helfen}? / {v:Kann} ich dein Ladekabel {t:benutzen}?"
    ]
   ],
   "foot": "Wer im Gespräch um Erlaubnis bittet, sagt Darf ich …? oder Kann ich …? – wobei Darf ich …? etwas förmlicher klingt. Geht es um eine offizielle Erlaubnis (Zulassung, Genehmigung, Vorschrift), nimmt man dürfen.",
   "scene": {
    "kind": "swim",
    "bubble": "Sie *kann* schon *schwimmen*.",
    "label": "Eine gelernte Fähigkeit",
    "alt": "Sie kann schon schwimmen. Eine gelernte Fähigkeit"
   }
  },
  {
   "type": "grid",
   "title": "sollen: jemand anderes will es",
   "head": [
    "Gebrauch",
    "Beispiel"
   ],
   "rows": [
    [
     "Aufforderung, die von einer anderen Person kommt",
     "Amara {v:soll} um acht im Büro {t:sein}. (Das verlangt ihre Chefin.)"
    ],
    [
     "Frage, was die andere Person möchte",
     "{v:Soll} ich das Fenster {t:zumachen}?"
    ],
    [
     "eine Aufforderung weitergeben (von jemand anderem)",
     "Der Trainer sagt, wir {v:sollen} mehr Wasser {t:trinken}."
    ],
    [
     "eine eigene Aufforderung wiederholen",
     "Ich habe dir doch gesagt, du {v:sollst} den Schlüssel {t:mitnehmen}!"
    ],
    [
     "Ratschlag im Konjunktiv II",
     "Du {v:solltest} früher ins Bett {t:gehen}."
    ]
   ],
   "foot": "müssen betont, dass etwas notwendig ist; sollen betont, dass jemand es wünscht oder verlangt.",
   "scene": {
    "kind": "advice",
    "bubble": "Du *solltest* früher *schlafen gehen*.",
    "label": "Ein Ratschlag",
    "alt": "Du solltest früher schlafen gehen. Ein Ratschlag"
   }
  },
  {
   "type": "grid",
   "title": "wollen, möchten, mögen: Absicht, Wunsch, Vorliebe",
   "head": [
    "Verb",
    "Beispiel"
   ],
   "rows": [
    [
     "wollen: Plan, Absicht, ein Ziel, das man anstrebt",
     "Wanjiru {v:will} Tiermedizin {t:studieren}."
    ],
    [
     "möchten: schwächerer, höflicherer Wunsch",
     "Ich {v:möchte} bitte {t:zahlen}."
    ],
    [
     "möchten: höfliches Angebot",
     "{v:Möchtest} du noch Tee?"
    ],
    [
     "mögen: Vorliebe, meistens mit Nomen",
     "Mehdi {v:mag} Krimis."
    ],
    [
     "mögen: Vorliebe, auch mit Infinitiv",
     "Ich {v:mag} nicht gern früh {t:aufstehen}."
    ]
   ],
   "foot": "möchten war ursprünglich der Konjunktiv II von mögen (ich möchte = ich würde mögen); heute benutzt man es wie ein eigenes Verb. Es hat kein eigenes Präteritum: Für einen vergangenen Wunsch sagt man wollte (Gestern {v:wollte} ich eigentlich {t:schwimmen}). Das Partizip von mögen ohne zweiten Infinitiv heißt gemocht: Ich {v:habe} Oliven nie {t:gemocht}.",
   "scene": {
    "kind": "coffee",
    "bubble": "Ich *möchte* bitte noch einen Tee.",
    "label": "Höflich wünschen",
    "alt": "Ich möchte bitte noch einen Tee. Höflich wünschen"
   }
  },
  {
   "type": "cards",
   "title": "Modalverb ohne Infinitiv",
   "items": [
    {
     "t": "Sprache",
     "k": "ac",
     "icon": "languages",
     "p": "Wenn klar ist, was gemeint ist, kann der Infinitiv fehlen.",
     "ex": "Selin {v:kann} gut Spanisch. (sprechen)"
    },
    {
     "t": "Richtung",
     "k": "ac",
     "icon": "route",
     "p": "Mit einer Richtungsangabe fällt gehen/fahren oft weg.",
     "ex": "Ich {v:muss} jetzt nach Hause. (gehen)"
    },
    {
     "t": "Vorliebe",
     "k": "ac",
     "icon": "heart",
     "p": "mögen steht sogar meistens ohne Infinitiv.",
     "ex": "Kato {v:mag} keinen Fisch."
    },
    {
     "t": "Verbot",
     "k": "ac",
     "icon": "ban",
     "p": "Auch dürfen geht ohne Infinitiv, wenn der Zusammenhang klar ist.",
     "ex": "Das {v:darfst} du nicht! (tun)"
    }
   ]
  },
  {
   "type": "grid",
   "title": "Im Konjunktiv II: sollte, müsste, könnte",
   "head": [
    "Form",
    "Beispiel"
   ],
   "rows": [
    [
     "sollte: Ratschlag, Empfehlung",
     "Du {v:solltest} eine Jacke {t:mitnehmen}. Abends wird es kühl."
    ],
    [
     "müsste: stärkere, dringendere Aufforderung",
     "Du {v:müsstest} sofort deine Bank {t:anrufen}!"
    ],
    [
     "müsste / sollte: was eigentlich zu erwarten wäre (Pflicht, Absprache)",
     "Eigentlich {v:müsste} Jan heute den Müll {t:rausbringen}. Er ist dran."
    ],
    [
     "könnte: Möglichkeit, die nur unter einer Bedingung besteht",
     "Wenn du den Kurs gemacht hättest, {v:könntest} du jetzt {t:mitfahren}."
    ]
   ],
   "foot": "Die Abstufung: sollte (Rat) – müsste (dringend). Bei einer bloßen Empfehlung mit lieber passt nur sollte: Du solltest lieber …",
   "scene": {
    "kind": "negation",
    "bubble": "Du *müsstest* dringend *antworten*.",
    "label": "Dringender als ein Rat",
    "alt": "Du müsstest dringend antworten. Dringender als ein Rat"
   }
  },
  {
   "type": "note",
   "title": "Weitere Bedeutungen",
   "text": "müssen, dürfen, können und mögen können auch eine Vermutung ausdrücken (Er {v:müsste} gleich {t:kommen}.) – das lernst du in den Lektionen über Vermutungen in der Gegenwart und in der Vergangenheit. sollen und wollen dienen außerdem dazu, Behauptungen anderer oder eigene Aussagen wiederzugeben (Sie {v:will} nichts {t:gewusst haben}.) – dazu gibt es eine eigene C1-Lektion."
  }
 ],
 "examples": [
  "Du {v:brauchst} mich nicht vom Bahnhof {t:abzuholen}, ich nehme ein Taxi.",
  "In der Bibliothek {v:darf} man nicht laut {t:telefonieren}.",
  "Die Ärztin sagt, ich {v:soll} mehr {t:spazieren gehen}.",
  "{v:Möchtest} du noch ein Stück Brot?",
  "Ihr {v:habt} euch sofort {t:zu entschuldigen}!",
  "Du {v:solltest} das Angebot gut {t:prüfen}, bevor du unterschreibst."
 ],
 "exercises": [
  {
   "id": "ga41-u1a",
   "type": "fill",
   "title": "Kleine Szenen · müssen, dürfen, sollen",
   "instr": "Ergänze müssen, dürfen oder sollen in der richtigen Form. Manchmal passen zwei Verben.",
   "source": {
    "chapter": 41,
    "exercise": "1a"
   },
   "items": [
    "Morgen [[muss|soll]] ich die Frühschicht übernehmen. Meine Kollegin ist krank, und die Leiterin hat mich eingeteilt.",
    "Wir [[müssen]] unbedingt noch tanken. Die Anzeige leuchtet schon rot.",
    "Ich habe gerade mit deiner Oma telefoniert. Ich [[soll]] dir schöne Grüße ausrichten. Und du [[sollst]] sie bald mal wieder besuchen, sagt sie.",
    "Vorsicht, in diesem Labor [[darf]] man nicht telefonieren. Die Messgeräte reagieren auf Funksignale.",
    "Bist du fertig mit Packen? Wir [[müssen]] noch die Pflanzen gießen und [[dürfen]] nicht vergessen, die Heizung herunterzudrehen.",
    "Ich [[muss|soll]] gleich noch meine Augentropfen nehmen. Die Ärztin meint, ich [[soll|solle]] sie lieber vor dem Schlafengehen nehmen.",
    "Der Abwasch ist fast erledigt. [[Soll|Darf]] ich dir beim Abtrocknen helfen? – Lieb von dir, aber ich [[muss]] bloß noch die Pfanne wegräumen, dann ist alles fertig."
   ],
   "perGap": true
  },
  {
   "id": "ga41-u1b",
   "type": "fill",
   "title": "Kleine Szenen · wollen, möchten, mögen",
   "instr": "Ergänze wollen, möchten oder mögen in der richtigen Form. Achte auf die Zeit.",
   "source": {
    "chapter": 41,
    "exercise": "1b"
   },
   "items": [
    "Entschuldigung, ich [[möchte]] bitte noch ein Glas Wasser. – Kommt sofort.",
    "Als Kind habe ich Spinat nie [[gemocht]]. Heute esse ich ihn gern.",
    "Am Samstag [[wollte]] ich eigentlich joggen gehen, doch dann regnete es von morgens bis abends.",
    "[[Willst|Magst|Möchtest]] du ein Stück Apfelkuchen? – Ja, gern, ich [[möchte|will]] aber nur ein kleines Stück.",
    "Letzten Sommer hatte ich keine Zeit für eine Reise, aber nächsten Sommer [[will|möchte]] ich es unbedingt schaffen. Ich [[will|möchte]] so gern einmal nach Island. Ich [[mag]] die raue Landschaft dort, besonders die Vulkane."
   ],
   "perGap": true
  },
  {
   "id": "ga41-u1c",
   "type": "fill",
   "title": "Kleine Szenen · nicht nötig oder verboten?",
   "instr": "Ergänze müssen oder dürfen in der richtigen Form.",
   "source": {
    "chapter": 41,
    "exercise": "1c"
   },
   "items": [
    "Ist Fahrradparken im Treppenhaus erlaubt? – Nein, dort [[darf]] niemand Räder abstellen. Alle [[müssen]] ihre Räder in den Keller tragen, auch wenn die Treppe steil ist – so steht es in der Hausordnung.",
    "Ich habe die Rechnung schon bezahlt. Du [[musst]] nichts mehr überweisen.",
    "Du [[musst]] nicht so früh aufstehen. Unser Zug fährt erst um zehn.",
    "Ihr [[dürft]] nicht vom Beckenrand springen. Der Bademeister hat es ausdrücklich verboten.",
    "Das Fest ist eine Überraschung für Papa. Niemand [[darf]] ihm etwas verraten."
   ],
   "perGap": true
  },
  {
   "id": "ga41-u1d",
   "type": "fill",
   "title": "Kleine Szenen · können oder dürfen?",
   "instr": "können oder dürfen? Verwende die Verben aus dem Kasten in der richtigen Form. Wenn man im Gespräch um Erlaubnis bittet, passen manchmal beide.",
   "bank": [
    "dürfen",
    "können",
    "können",
    "dürfen",
    "dürfen"
   ],
   "source": {
    "chapter": 41,
    "exercise": "1d"
   },
   "items": [
    "Kommst du am Freitag mit ins Konzert? – Leider [[kann]] ich da nicht, weil ich Spätdienst habe.",
    "[[Darf|Kann]] ich kurz dein Ladekabel benutzen? Mein Akku ist leer.",
    "Die Stadt hat ihr die Genehmigung erteilt. Ab Montag [[darf]] sie vor ihrem Café Tische auf den Gehweg stellen.",
    "Ich finde den Fehler in meiner Tabelle nicht. [[Kannst|Könntest]] du mal draufschauen?",
    "Da vorne ist eine Lücke, aber auf dem Schild steht „Nur für Anwohner“. [[Darf|Kann]] ich da trotzdem kurz halten?"
   ],
   "perGap": true
  },
  {
   "id": "ga41-u2",
   "type": "type",
   "title": "Umformen mit brauchen … zu oder haben … zu",
   "instr": "Forme den Satz um. Was nicht nötig ist, drückst du mit brauchen … zu aus; eine Pflicht, eine anstehende Aufgabe oder ein strenges Verbot mit haben … zu.",
   "commas": true,
   "source": {
    "chapter": 41,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Du musst sofort dein Zimmer aufräumen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Du hast sofort dein Zimmer aufzuräumen",
      "Du hast dein Zimmer sofort aufzuräumen"
     ]
    },
    {
     "q": "Ihr müsst euch nicht anmelden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ihr braucht euch nicht anzumelden"
     ]
    },
    {
     "q": "Er darf mir nicht vorschreiben, wen ich zu meinem Geburtstag einlade.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er hat mir nicht vorzuschreiben, wen ich zu meinem Geburtstag einlade"
     ]
    },
    {
     "q": "Was müssen wir bis Freitag noch vorbereiten?",
     "pre": "",
     "end": "?",
     "ok": [
      "Was haben wir bis Freitag noch vorzubereiten",
      "Was haben wir noch bis Freitag vorzubereiten"
     ]
    },
    {
     "q": "Du musst morgen keinen Kuchen mitbringen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Du brauchst morgen keinen Kuchen mitzubringen"
     ]
    }
   ]
  },
  {
   "id": "ga41-u3",
   "type": "select",
   "title": "Nicht nötig oder nicht erlaubt?",
   "instr": "Welche Fortsetzung passt zum Satzanfang? Achte genau auf das Modalverb.",
   "source": {
    "chapter": 41,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Du musst heute nicht kochen, …",
     "options": [
      "… wir gehen heute Abend ins Restaurant.",
      "… der Arzt hat es dir wegen deiner verbrannten Hand verboten."
     ],
     "ok": [
      "… wir gehen heute Abend ins Restaurant."
     ]
    },
    {
     "q": "Du darfst heute nicht kochen, …",
     "options": [
      "… wir gehen heute Abend ins Restaurant.",
      "… der Arzt hat es dir wegen deiner verbrannten Hand verboten."
     ],
     "ok": [
      "… der Arzt hat es dir wegen deiner verbrannten Hand verboten."
     ]
    },
    {
     "q": "Du brauchst heute nicht zu kochen, …",
     "options": [
      "… wir gehen heute Abend ins Restaurant.",
      "… der Arzt hat es dir wegen deiner verbrannten Hand verboten."
     ],
     "ok": [
      "… wir gehen heute Abend ins Restaurant."
     ]
    },
    {
     "q": "Er darf heute nicht schwimmen, …",
     "options": [
      "… er hat eine Ohrenentzündung.",
      "… der Sportunterricht fällt heute aus."
     ],
     "ok": [
      "… er hat eine Ohrenentzündung."
     ]
    },
    {
     "q": "Er muss heute nicht schwimmen, …",
     "options": [
      "… er hat eine Ohrenentzündung.",
      "… der Sportunterricht fällt heute aus."
     ],
     "ok": [
      "… der Sportunterricht fällt heute aus."
     ]
    },
    {
     "q": "Er braucht heute nicht zu schwimmen, …",
     "options": [
      "… er hat eine Ohrenentzündung.",
      "… der Sportunterricht fällt heute aus."
     ],
     "ok": [
      "… der Sportunterricht fällt heute aus."
     ]
    },
    {
     "q": "Ihr dürft die Fenster nicht öffnen, …",
     "options": [
      "… draußen wird gerade Gift gegen Schädlinge gesprüht.",
      "… die Lüftungsanlage sorgt für frische Luft."
     ],
     "ok": [
      "… draußen wird gerade Gift gegen Schädlinge gesprüht."
     ]
    },
    {
     "q": "Ihr braucht die Fenster nicht zu öffnen, …",
     "options": [
      "… draußen wird gerade Gift gegen Schädlinge gesprüht.",
      "… die Lüftungsanlage sorgt für frische Luft."
     ],
     "ok": [
      "… die Lüftungsanlage sorgt für frische Luft."
     ]
    },
    {
     "q": "Ihr müsst die Fenster nicht öffnen, …",
     "options": [
      "… draußen wird gerade Gift gegen Schädlinge gesprüht.",
      "… die Lüftungsanlage sorgt für frische Luft."
     ],
     "ok": [
      "… die Lüftungsanlage sorgt für frische Luft."
     ]
    }
   ]
  },
  {
   "id": "ga41-u4",
   "type": "type",
   "title": "Richtig oder falsch? brauchen prüfen",
   "instr": "Prüfe jeden Satz nach den Regeln der geschriebenen Standardsprache. Ist er richtig, schreib ihn unverändert ab. Ist er falsch, korrigiere ihn so wenig wie möglich.",
   "commas": true,
   "source": {
    "chapter": 41,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Du brauchst keinen Regenschirm mitzunehmen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Du brauchst keinen Regenschirm mitzunehmen"
     ]
    },
    {
     "q": "Ihr braucht nur den Code einzugeben, dann öffnet sich die Tür.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ihr braucht nur den Code einzugeben, dann öffnet sich die Tür"
     ]
    },
    {
     "q": "Wir brauchen heute noch den Müll hinauszubringen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir müssen heute noch den Müll hinausbringen",
      "Wir haben heute noch den Müll hinauszubringen"
     ]
    },
    {
     "q": "Sie braucht morgen nicht kommen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie braucht morgen nicht zu kommen",
      "Sie muss morgen nicht kommen"
     ]
    },
    {
     "q": "Im Kino braucht man sein Handy auszuschalten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Kino muss man sein Handy ausschalten",
      "Im Kino hat man sein Handy auszuschalten"
     ]
    }
   ]
  },
  {
   "id": "ga41-u5",
   "type": "fill",
   "title": "Die Gartenordnung",
   "instr": "Ein Gemeinschaftsgarten stellt seine Regeln vor. Ergänze die Verben aus dem Kasten in der passenden Form.",
   "bank": [
    "dürfen (5×)",
    "müssen (4×)",
    "sollten (3×)"
   ],
   "source": {
    "chapter": 41,
    "exercise": "5"
   },
   "items": [
    "Ein Tipp vorab: Bevor Sie sich für ein Beet anmelden, [[sollten]] Sie den Garten an einem Samstag besuchen und mit den anderen Mitgliedern sprechen.",
    "Wie viele Beete eine Familie höchstens bewirtschaften [[darf]], legt die Satzung fest.",
    "Für den Garten gelten dieselben Ruhezeiten wie für das ganze Wohnviertel; sie [[müssen]] ausnahmslos eingehalten werden.",
    "Die Feuerwehr verlangt es so: Bei Sommerfesten [[müssen]] Grills mindestens fünf Meter von den Hecken entfernt stehen.",
    "Laut Hausordnung [[darf]] nach 22 Uhr keine laute Musik mehr gespielt werden.",
    "Gartenabfälle [[müssen]] auf dem Kompost entsorgt werden; in die Restmülltonne gehören sie nicht.",
    "Wer sein Beet länger als vier Wochen nicht pflegt, [[muss]] mit einer Abmahnung durch den Vorstand rechnen.",
    "Vor einer längeren Reise [[sollte]] man deshalb am besten jemanden bitten, die Pflanzen zu gießen.",
    "Nach der Satzung [[darf]] pro Parzelle nur ein Hochbeet aufgestellt werden.",
    "Auf den größeren Parzellen [[darf]] man außerdem ein kleines Gewächshaus aufbauen.",
    "Damit es den Nachbarbeeten nicht die Sonne nimmt, [[sollte]] dieses Gewächshaus aber möglichst niedrig sein.",
    "Hunde [[dürfen]] mitgebracht werden, wenn sie an der Leine bleiben."
   ],
   "perGap": true
  },
  {
   "id": "ga41-u6",
   "type": "fill",
   "title": "Rat, Dringlichkeit, Möglichkeit: Konjunktiv II",
   "instr": "Setze die Konjunktiv-II-Form von müssen, können oder sollen ein. Wo zwei Formen passen, zählen beide.",
   "source": {
    "chapter": 41,
    "exercise": "6"
   },
   "items": [
    "Nach unserer Absprache [[müsste|sollte]] eigentlich Jan heute den Müll rausbringen. Er ist diese Woche dran, aber er hat es wieder vergessen.",
    "Das ist wirklich dringend: Du [[müsstest|solltest]] sofort deine Bank anrufen, auf deinem Konto gibt es seltsame Abbuchungen.",
    "Wenn du letztes Jahr den Erste-Hilfe-Kurs gemacht hättest, [[könntest]] du jetzt als Betreuer mit ins Zeltlager fahren.",
    "Du [[solltest]] lieber eine Jacke mitnehmen. Abends wird es am See schnell kühl.",
    "Wenn du mir dein Passwort verraten würdest, [[könnte]] ich die Datei für dich herunterladen.",
    "Ihr [[solltet|müsstet]] wirklich mal wieder eure Großeltern besuchen."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Sprechen: Was muss, darf, soll man?",
  "intro": "Lies die Situation und das Stichwort. Sag dann den Satz mit dem passenden Modalverb.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Muss ich morgen den Schlüssel mitbringen? (Nein, nicht nötig.)"
     ],
     [
      "e",
      "",
      "brauchen … zu"
     ]
    ],
    "say": "Nein, du {v:brauchst} den Schlüssel nicht {t:mitzubringen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Kann man im Hotelzimmer rauchen? (Nein, es ist verboten.)"
     ],
     [
      "e",
      "",
      "dürfen"
     ]
    ],
    "say": "Nein, im Hotelzimmer {v:darf} man nicht {t:rauchen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Was hat der Arzt gesagt? (mehr Obst essen)"
     ],
     [
      "e",
      "",
      "sollen"
     ]
    ],
    "say": "Er hat gesagt, ich {v:soll} mehr Obst {t:essen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Kannst du Gitarre spielen? (Ja, gelernt.)"
     ],
     [
      "e",
      "",
      "können"
     ]
    ],
    "say": "Ja, ich {v:kann} Gitarre {t:spielen}."
   },
   {
    "cue": [
     [
      "x",
      "coffee",
      "Im Café: höflich einen Tee bestellen"
     ],
     [
      "e",
      "",
      "möchten"
     ]
    ],
    "say": "Ich {v:möchte} bitte einen Tee."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Dein Freund ist immer müde. (Rat: früher schlafen gehen)"
     ],
     [
      "e",
      "",
      "Konjunktiv II"
     ]
    ],
    "say": "Du {v:solltest} früher schlafen {t:gehen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Die Mutter, streng: sofort die Hausaufgaben machen"
     ],
     [
      "e",
      "",
      "haben … zu"
     ]
    ],
    "say": "Du {v:hast} sofort deine Hausaufgaben {t:zu machen}!"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ich will dir beim Tragen helfen. (Angebot als Frage)"
     ],
     [
      "e",
      "",
      "sollen"
     ]
    ],
    "say": "{v:Soll} ich dir beim Tragen {t:helfen}?"
   }
  ]
 },
 "source": {
  "chapter": 41,
  "partners": []
 },
 "exercisePaging": true
});
