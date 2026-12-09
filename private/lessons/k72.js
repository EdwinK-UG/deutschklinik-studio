/* Kapitel 72 (B1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 72,
 "level": "B1",
 "group": "Nebensätze und Infinitive",
 "title": "Indirekte Fragen mit Fragewort und ob",
 "kicker": "Kannst du mir sagen, wann der Kurs beginnt?",
 "intro": "Mit einer indirekten Frage fragst du <b>höflich</b>: „Wissen Sie, <b>wann</b> der Bus kommt?“ Die Frage wird ein <b>Nebensatz</b>: Sie beginnt mit dem <b>Fragewort</b> oder mit <b>ob</b>, und das Verb steht am <b>Ende</b>.",
 "hero": "Entschuldigung, wissen Sie, {e:wo} das Museum {v:ist}?",
 "lemmas": {
  "ob": "ob",
  "wo": "wo",
  "wann": "wann",
  "Wissen": "wissen",
  "weiß": "wissen"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Aus einer Frage wird ein Nebensatz",
   "head": [
    "Art der Frage",
    "direkte Frage",
    "indirekte Frage"
   ],
   "rows": [
    [
     "W-Frage",
     "Wann {v:kommt} der Techniker?",
     "Weißt du, {e:wann} der Techniker {v:kommt}?"
    ],
    [
     "W-Frage",
     "Was {v:kostet} die Fahrkarte?",
     "Können Sie mir sagen, {e:was} die Fahrkarte {v:kostet}?"
    ],
    [
     "Ja/Nein-Frage",
     "{v:Hat} die Bäckerei heute offen?",
     "Wissen Sie, {e:ob} die Bäckerei heute offen {v:hat}?"
    ],
    [
     "Ja/Nein-Frage",
     "{v:Regnet} es morgen?",
     "Ich frage mich, {e:ob} es morgen {v:regnet}."
    ]
   ],
   "foot": "Bei der W-Frage bleibt das Fragewort. Bei der Ja/Nein-Frage gibt es kein Fragewort – dann steht <b>ob</b>."
  },
  {
   "type": "slots",
   "title": "So ist die indirekte Frage gebaut",
   "rows": [
    [
     [
      "Kannst du mir sagen,",
      "x",
      "Hauptsatz"
     ],
     [
      "wann",
      "q",
      "Fragewort"
     ],
     [
      "der Film",
      "n",
      "Subjekt"
     ],
     [
      "heute",
      "x",
      ""
     ],
     [
      "beginnt",
      "v",
      "Verb am Ende"
     ]
    ],
    [
     [
      "Ich möchte gern wissen,",
      "x",
      "Hauptsatz"
     ],
     [
      "warum",
      "q",
      "Fragewort"
     ],
     [
      "Lea",
      "n",
      "Subjekt"
     ],
     [
      "so früh",
      "x",
      ""
     ],
     [
      "gegangen ist",
      "v",
      "Verb am Ende"
     ]
    ],
    [
     [
      "Weißt du,",
      "x",
      "Hauptsatz"
     ],
     [
      "mit welchem Bus",
      "q",
      "Fragewort + Nomen"
     ],
     [
      "wir",
      "n",
      "Subjekt"
     ],
     [
      "zum Stadion",
      "x",
      ""
     ],
     [
      "fahren",
      "v",
      "Verb am Ende"
     ]
    ],
    [
     [
      "Wissen Sie,",
      "x",
      "Hauptsatz"
     ],
     [
      "ob",
      "q",
      "ob"
     ],
     [
      "das Geschäft",
      "n",
      "Subjekt"
     ],
     [
      "noch",
      "x",
      ""
     ],
     [
      "aufhat",
      "v",
      "Verb am Ende"
     ]
    ],
    [
     [
      "Ich bin nicht sicher,",
      "x",
      "Hauptsatz"
     ],
     [
      "ob",
      "q",
      "ob"
     ],
     [
      "ich",
      "n",
      "Subjekt"
     ],
     [
      "die Prüfung",
      "x",
      ""
     ],
     [
      "schaffe",
      "v",
      "Verb am Ende"
     ]
    ]
   ],
   "note": "Die indirekte Frage ist ein Nebensatz: Das konjugierte Verb steht ganz am Ende. Trennbare Verben stehen dort zusammen (…, wann der Zug {v:abfährt}). Bei Perfekt und Modalverb steht das konjugierte Verb hinter dem Infinitiv oder Partizip (…, wo du {v:gewesen bist} / …, ob ich hier {v:parken darf}). Ein Fragewort mit Präposition oder Nomen bleibt zusammen: mit wem, wie lange, welchen Film."
  },
  {
   "type": "cards",
   "title": "Fragewort oder ob?",
   "min": "14rem",
   "items": [
    {
     "t": "W-Frage → Fragewort",
     "k": "ac",
     "icon": "circle-help",
     "p": "wer, was, wann, wo, wohin, woher, warum, wie, wie viel, wie lange, welch-, mit wem, worüber …",
     "ex": "Ich weiß nicht, {e:wohin} der Zug {v:fährt}."
    },
    {
     "t": "Ja/Nein-Frage → ob",
     "k": "n",
     "icon": "toggle-right",
     "p": "Die Antwort ist ja oder nein. Darum beginnt der Nebensatz mit ob.",
     "ex": "Weißt du, {e:ob} Kofi heute {v:kommt}?"
    },
    {
     "t": "Was bedeutet ob?",
     "k": "b",
     "icon": "message-circle-question",
     "p": "ob zeigt: Es ist eine offene Frage, die Antwort ist ja oder nein (Englisch: whether / if). ob kann auch vorne stehen.",
     "ex": "{e:Ob} es morgen regnet, weiß noch niemand."
    }
   ]
  },
  {
   "type": "cards",
   "title": "Höflich fragen: typische Satzanfänge",
   "min": "13rem",
   "items": [
    {
     "t": "Fragen",
     "k": "ok",
     "icon": "hand",
     "p": "Der Hauptsatz ist eine Frage → am Ende ein Fragezeichen.",
     "ex": "Können Sie mir sagen, … ? · Wissen Sie, … ? · Darf ich Sie fragen, … ? · Hast du eine Idee, … ?"
    },
    {
     "t": "Aussagen",
     "k": "d",
     "icon": "message-square",
     "p": "Der Hauptsatz ist eine Aussage → am Ende ein Punkt.",
     "ex": "Ich möchte gern wissen, … . · Ich frage mich, … . · Ich weiß nicht, … . · Ich habe keine Ahnung, … ."
    },
    {
     "t": "Warum höflich?",
     "k": "ac",
     "icon": "smile",
     "p": "Die direkte Frage ist kurz und kann unfreundlich klingen. Die indirekte Frage ist vorsichtiger – gut bei fremden Leuten, im Amt oder im Geschäft.",
     "ex": "Wo ist das Klo? → Können Sie mir sagen, wo die Toilette {v:ist}?"
    }
   ],
   "foot": "Vor dem Fragewort oder ob steht immer ein Komma."
  },
  {
   "type": "grid",
   "title": "ob, dass oder wenn?",
   "head": [
    "Wort",
    "Wofür?",
    "Beispiel"
   ],
   "rows": [
    [
     "ob",
     "indirekte Ja/Nein-Frage: Die Antwort ist offen.",
     "Ich weiß nicht, {e:ob} Lena morgen {v:kommt}."
    ],
    [
     "dass",
     "Aussage: Die Information ist klar.",
     "Ich weiß, {e:dass} Lena morgen {v:kommt}."
    ],
    [
     "wenn",
     "Bedingung (falls) oder Zeit (immer wenn, sobald)",
     "{e:Wenn} Lena morgen {v:kommt}, kochen wir zusammen."
    ]
   ],
   "foot": "Test: Kannst du die Frage mit ja oder nein beantworten, aber du kennst die Antwort nicht? Dann ist es <b>ob</b>."
  },
  {
   "type": "note",
   "title": "Ganz kurz antworten",
   "text": "Bei einer W-Frage kannst du nach dem Fragewort aufhören: Weißt du, wann der Kurs beginnt? – Nein, ich weiß nicht, {e:wann}. · Hast du eine Ahnung, mit wem sie kommt? – Keine Ahnung, {e:mit wem}. Bei ob geht das nicht: Weißt du, ob er kommt? – Nein, das weiß ich nicht."
  },
  {
   "type": "note",
   "title": "Pronomen passen sich an",
   "text": "Wer spricht, mit wem? Du fragst einen Freund: „Kommst du mit?“ → Ich möchte wissen, ob {n:du} {v:mitkommst}. Du fragst Frau Stein: „Haben Sie morgen Zeit?“ → Ich wollte fragen, ob {n:Sie} morgen Zeit {v:haben}."
  },
  {
   "type": "merk",
   "text": "W-Frage → Fragewort … Verb am Ende. Ja/Nein-Frage → {e:ob} … Verb am Ende."
  }
 ],
 "examples": [
  "Können Sie mir sagen, {e:wie spät} es {v:ist}?",
  "Wissen Sie, {e:ob} dieser Bus zum Flughafen {v:fährt}?",
  "Ich habe keine Ahnung, {e:was} das Wort {v:bedeutet}.",
  "Darf ich fragen, {e:woher} Sie {v:kommen}?",
  "Ich frage mich, {e:warum} Jonas nicht {v:angerufen hat}.",
  "Weißt du, {e:mit wem} Amara in den Urlaub {v:fährt}?"
 ],
 "exercises": [
  {
   "id": "u2",
   "type": "type",
   "title": "Fragen im Fitnessstudio",
   "instr": "Du möchtest dich im Fitnessstudio anmelden. Stell die Fragen höflich als indirekte Fragen.",
   "source": {
    "chapter": 72,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Wie viel kostet ein Monat?",
     "pre": "Können Sie mir sagen,",
     "end": "?",
     "ok": [
      "wie viel ein Monat kostet"
     ]
    },
    {
     "q": "Ist das Studio sonntags geöffnet?",
     "pre": "Können Sie mir sagen,",
     "end": "?",
     "ok": [
      "ob das Studio sonntags geöffnet ist"
     ]
    },
    {
     "q": "Wie lange dauert ein Probetraining?",
     "pre": "Können Sie mir sagen,",
     "end": "?",
     "ok": [
      "wie lange ein Probetraining dauert"
     ]
    },
    {
     "q": "Von wann bis wann gibt es Kurse?",
     "pre": "Können Sie mir sagen,",
     "end": "?",
     "ok": [
      "von wann bis wann es Kurse gibt"
     ]
    },
    {
     "q": "Gibt es eine Sauna?",
     "pre": "Können Sie mir sagen,",
     "end": "?",
     "ok": [
      "ob es eine Sauna gibt"
     ]
    },
    {
     "q": "Wo kann ich mein Fahrrad abstellen?",
     "pre": "Können Sie mir sagen,",
     "end": "?",
     "ok": [
      "wo ich mein Fahrrad abstellen kann"
     ]
    },
    {
     "q": "Kann ich meine Freundin mitbringen?",
     "pre": "Können Sie mir sagen,",
     "end": "?",
     "ok": [
      "ob ich meine Freundin mitbringen kann"
     ]
    },
    {
     "q": "Kann ich bar bezahlen?",
     "pre": "Können Sie mir sagen,",
     "end": "?",
     "ok": [
      "ob ich bar bezahlen kann"
     ]
    },
    {
     "q": "Wo sind die Umkleiden?",
     "pre": "Können Sie mir sagen,",
     "end": "?",
     "ok": [
      "wo die Umkleiden sind"
     ]
    },
    {
     "q": "Muss ich ein Handtuch mitbringen?",
     "pre": "Können Sie mir sagen,",
     "end": "?",
     "ok": [
      "ob ich ein Handtuch mitbringen muss"
     ]
    }
   ]
  },
  {
   "id": "u4",
   "type": "type",
   "title": "Zurück zur direkten Frage",
   "instr": "Bald ist Klassenfahrt. Mach aus der indirekten Frage wieder eine direkte Frage.",
   "source": {
    "chapter": 72,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Weißt du, wann der Bus morgen abfährt?",
     "pre": "",
     "end": "?",
     "ok": [
      "Wann fährt der Bus morgen ab",
      "Wann fährt morgen der Bus ab"
     ]
    },
    {
     "q": "Hast du gehört, wie viele Schüler mitfahren?",
     "pre": "",
     "end": "?",
     "ok": [
      "Wie viele Schüler fahren mit"
     ]
    },
    {
     "q": "Weißt du, ob Frau Okafor auch mitkommt?",
     "pre": "",
     "end": "?",
     "ok": [
      "Kommt Frau Okafor auch mit",
      "Kommt auch Frau Okafor mit"
     ]
    },
    {
     "q": "Hast du eine Ahnung, was wir mitnehmen müssen?",
     "pre": "",
     "end": "?",
     "ok": [
      "Was müssen wir mitnehmen"
     ]
    },
    {
     "q": "Hast du schon nachgefragt, wo wir übernachten?",
     "pre": "",
     "end": "?",
     "ok": [
      "Wo übernachten wir"
     ]
    },
    {
     "q": "Weißt du schon, ob du dein Handy mitnimmst?",
     "pre": "",
     "end": "?",
     "ok": [
      "Nimmst du dein Handy mit"
     ]
    },
    {
     "q": "Kannst du mir sagen, warum die Fahrt so teuer ist?",
     "pre": "",
     "end": "?",
     "ok": [
      "Warum ist die Fahrt so teuer"
     ]
    }
   ]
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Interview mit einem Autor",
   "instr": "Eine Journalistin interviewt den Schriftsteller Herrn Mensah. Schreib ihre Fragen als indirekte Fragen.",
   "source": {
    "chapter": 72,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Wann können wir Ihr neues Buch kaufen?",
     "pre": "Herr Mensah, darf ich Sie fragen,",
     "end": "?",
     "ok": [
      "wann wir Ihr neues Buch kaufen können"
     ]
    },
    {
     "q": "Worum geht es in dem Buch?",
     "pre": "Herr Mensah, darf ich Sie fragen,",
     "end": "?",
     "ok": [
      "worum es in dem Buch geht",
      "worum es im Buch geht"
     ]
    },
    {
     "q": "Schreiben Sie schon an einer Fortsetzung?",
     "pre": "Herr Mensah, darf ich Sie fragen,",
     "end": "?",
     "ok": [
      "ob Sie schon an einer Fortsetzung schreiben"
     ]
    },
    {
     "q": "Wie lange haben Sie für den Roman gebraucht?",
     "pre": "Herr Mensah, darf ich Sie fragen,",
     "end": "?",
     "ok": [
      "wie lange Sie für den Roman gebraucht haben"
     ]
    },
    {
     "q": "Wo haben Sie die Idee gefunden?",
     "pre": "Herr Mensah, darf ich Sie fragen,",
     "end": "?",
     "ok": [
      "wo Sie die Idee gefunden haben"
     ]
    },
    {
     "q": "Mussten Sie viel recherchieren?",
     "pre": "Herr Mensah, darf ich Sie fragen,",
     "end": "?",
     "ok": [
      "ob Sie viel recherchieren mussten"
     ]
    },
    {
     "q": "Wie hat Ihnen die Arbeit mit dem Verlag gefallen?",
     "pre": "Herr Mensah, darf ich Sie fragen,",
     "end": "?",
     "ok": [
      "wie Ihnen die Arbeit mit dem Verlag gefallen hat",
      "wie die Arbeit mit dem Verlag Ihnen gefallen hat"
     ]
    },
    {
     "q": "Wird das Buch ins Englische übersetzt?",
     "pre": "Herr Mensah, darf ich Sie fragen,",
     "end": "?",
     "ok": [
      "ob das Buch ins Englische übersetzt wird"
     ]
    },
    {
     "q": "Wann stellen Sie das Buch in Hamburg vor?",
     "pre": "Herr Mensah, darf ich Sie fragen,",
     "end": "?",
     "ok": [
      "wann Sie das Buch in Hamburg vorstellen"
     ]
    }
   ]
  },
  {
   "id": "u5",
   "type": "type",
   "title": "Keine Ahnung!",
   "instr": "Du weißt die Antwort nicht. Antworte so kurz wie möglich: Hör nach dem Fragewort auf. Nimm den Anfang aus der Frage (Hat Jonas gesagt …? → er hat nicht gesagt, … / Steht im Programm …? → da steht nicht, …) oder antworte mit „ich weiß nicht, …“ bzw. „keine Ahnung, …“.",
   "source": {
    "chapter": 72,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Weißt du, wo der Flohmarkt stattfindet?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich weiß nicht, wo",
      "keine Ahnung, wo",
      "ich habe keine Ahnung, wo"
     ]
    },
    {
     "q": "Hat Jonas gesagt, wie lange er dauert?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "er hat nicht gesagt, wie lange",
      "ich weiß nicht, wie lange",
      "keine Ahnung, wie lange",
      "ich habe keine Ahnung, wie lange"
     ]
    },
    {
     "q": "Steht im Programm, wann die Stände aufmachen?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "da steht nicht, wann",
      "im Programm steht nicht, wann",
      "ich weiß nicht, wann",
      "keine Ahnung, wann",
      "ich habe keine Ahnung, wann"
     ]
    },
    {
     "q": "Hast du gelesen, wie viel ein Stand kostet?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe nicht gelesen, wie viel",
      "ich weiß nicht, wie viel",
      "keine Ahnung, wie viel",
      "ich habe keine Ahnung, wie viel"
     ]
    },
    {
     "q": "Weißt du, welchen Parkplatz wir nehmen sollen?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich weiß nicht, welchen",
      "keine Ahnung, welchen",
      "ich habe keine Ahnung, welchen"
     ]
    },
    {
     "q": "Hat Mia erklärt, wie man dort hinkommt?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "sie hat nicht erklärt, wie",
      "ich weiß nicht, wie",
      "keine Ahnung, wie",
      "ich habe keine Ahnung, wie"
     ]
    },
    {
     "q": "Weißt du, mit wem Jonas hingeht?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich weiß nicht, mit wem",
      "keine Ahnung, mit wem",
      "ich habe keine Ahnung, mit wem"
     ]
    },
    {
     "q": "Hast du gehört, wie oft der Markt stattfindet?",
     "pre": "Nein,",
     "end": ".",
     "ok": [
      "ich habe nicht gehört, wie oft",
      "ich weiß nicht, wie oft",
      "keine Ahnung, wie oft",
      "ich habe keine Ahnung, wie oft"
     ]
    }
   ]
  },
  {
   "id": "u1",
   "type": "choice",
   "title": "ob oder dass?",
   "instr": "Ida und Malik sprechen über die Wüste. Wähle ob (offene Frage) oder dass (Aussage).",
   "source": {
    "chapter": 72,
    "exercise": "5"
   },
   "items": [
    "Ida: Ich frage mich schon lange, ((ob|dass)) es in der Sahara manchmal schneit.",
    "Malik: Ich habe gelesen, ((dass|ob)) es dort nachts sehr kalt wird.",
    "Ida: Und ich wüsste gern, ((ob|dass)) dort dann wirklich Schnee liegt.",
    "Malik: Ehrlich gesagt weiß ich nicht, ((ob|dass)) das schon einmal passiert ist.",
    "Malik: Aber ich bin sicher, ((dass|ob)) es am Tag sehr heiß ist.",
    "Ida: Ich frage Kofi, ((ob|dass)) er etwas darüber weiß."
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "choice",
   "title": "wenn oder ob?",
   "instr": "Wähle wenn (Bedingung oder Zeit) oder ob (indirekte Frage).",
   "source": {
    "chapter": 72,
    "exercise": "6"
   },
   "items": [
    "Wir grillen am Samstag, ((wenn|ob)) die Sonne scheint. Aber noch weiß niemand, ((ob|wenn)) das Wetter hält.",
    "Mira hat gefragt, ((ob|wenn)) ich ihr beim Umzug helfe. Ich helfe ihr gern, ((wenn|ob)) ich am Sonntag frei habe.",
    "((Wenn|Ob)) der Zug wieder Verspätung hat, weiß ich nicht, ((ob|wenn)) ich den Anschluss noch bekomme.",
    "Die Frage ist, ((ob|wenn)) wir das Sofa selbst tragen oder eine Firma bestellen. ((Wenn|Ob)) wir eine Firma bestellen, wird es teuer.",
    "Ich bin nicht sicher, ((ob|wenn)) der Laden heute geöffnet hat. ((Wenn|Ob)) er zu ist, fahren wir morgen hin.",
    "Immer ((wenn|ob)) ich abends Kaffee trinke, kann ich nicht schlafen. Darum überlege ich, ((ob|wenn)) ich lieber Tee trinke."
   ],
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "title": "Sprechtraining: Leider weiß ich nicht …",
   "instr": "Eine Touristin fragt dich etwas. Du weißt es nicht. Antworte mit einer indirekten Frage.",
   "source": {
    "chapter": 72,
    "training": "Indirekte Fragen 1"
   },
   "items": [
    {
     "q": "Wo ist die nächste Apotheke?",
     "pre": "Leider weiß ich nicht,",
     "end": ".",
     "ok": [
      "wo die nächste Apotheke ist"
     ]
    },
    {
     "q": "Wann öffnet das Museum?",
     "pre": "Leider weiß ich nicht,",
     "end": ".",
     "ok": [
      "wann das Museum öffnet"
     ]
    },
    {
     "q": "Kann man hier Fahrräder leihen?",
     "pre": "Leider weiß ich nicht,",
     "end": ".",
     "ok": [
      "ob man hier Fahrräder leihen kann"
     ]
    },
    {
     "q": "Fährt die U-Bahn auch nachts?",
     "pre": "Leider weiß ich nicht,",
     "end": ".",
     "ok": [
      "ob die U-Bahn auch nachts fährt"
     ]
    },
    {
     "q": "Warum ist die Straße gesperrt?",
     "pre": "Leider weiß ich nicht,",
     "end": ".",
     "ok": [
      "warum die Straße gesperrt ist"
     ]
    },
    {
     "q": "Woher kommt der Lärm?",
     "pre": "Leider weiß ich nicht,",
     "end": ".",
     "ok": [
      "woher der Lärm kommt"
     ]
    },
    {
     "q": "Gibt es hier in der Nähe einen Geldautomaten?",
     "pre": "Leider weiß ich nicht,",
     "end": ".",
     "ok": [
      "ob es hier in der Nähe einen Geldautomaten gibt"
     ]
    },
    {
     "q": "Wie lange dauert die Stadtführung?",
     "pre": "Leider weiß ich nicht,",
     "end": ".",
     "ok": [
      "wie lange die Stadtführung dauert"
     ]
    }
   ]
  },
  {
   "id": "t2",
   "type": "type",
   "title": "Sprechtraining: Keine Ahnung …",
   "instr": "Dein Freund fragt dich. Du weißt es auch nicht. Antworte kurz – nur mit dem Fragewort.",
   "source": {
    "chapter": 72,
    "training": "Indirekte Fragen 2"
   },
   "items": [
    {
     "q": "Weißt du, wer die Torte bestellt hat?",
     "pre": "Nein, keine Ahnung,",
     "end": ".",
     "ok": [
      "wer"
     ]
    },
    {
     "q": "Weißt du, wann das Klassentreffen anfängt?",
     "pre": "Nein, keine Ahnung,",
     "end": ".",
     "ok": [
      "wann"
     ]
    },
    {
     "q": "Weißt du, wie lange wir den Saal haben?",
     "pre": "Nein, keine Ahnung,",
     "end": ".",
     "ok": [
      "wie lange"
     ]
    },
    {
     "q": "Weißt du, wie viel das Essen kostet?",
     "pre": "Nein, keine Ahnung,",
     "end": ".",
     "ok": [
      "wie viel"
     ]
    },
    {
     "q": "Weißt du, wer die Musik macht?",
     "pre": "Nein, keine Ahnung,",
     "end": ".",
     "ok": [
      "wer"
     ]
    },
    {
     "q": "Weißt du, woher die Blumen kommen?",
     "pre": "Nein, keine Ahnung,",
     "end": ".",
     "ok": [
      "woher"
     ]
    },
    {
     "q": "Weißt du, welche Lehrer kommen?",
     "pre": "Nein, keine Ahnung,",
     "end": ".",
     "ok": [
      "welche"
     ]
    },
    {
     "q": "Weißt du, warum Sven abgesagt hat?",
     "pre": "Nein, keine Ahnung,",
     "end": ".",
     "ok": [
      "warum"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Ich weiß es leider nicht",
  "intro": "Sag laut: Leider weiß ich nicht, … (mit indirekter Frage) – oder ganz kurz: Nein, keine Ahnung, … (nur das Fragewort).",
  "altLabel": "Weiter",
  "items": [
   {
    "cue": [
     [
      "x",
      "map-pin",
      "Wo ist die Haltestelle?"
     ]
    ],
    "say": "Leider weiß ich nicht, {e:wo} die Haltestelle {v:ist}."
   },
   {
    "cue": [
     [
      "x",
      "clock",
      "Wann schließt die Bank?"
     ]
    ],
    "say": "Leider weiß ich nicht, {e:wann} die Bank {v:schließt}."
   },
   {
    "cue": [
     [
      "x",
      "dog",
      "Darf man hier Hunde mitnehmen?"
     ]
    ],
    "say": "Leider weiß ich nicht, {e:ob} man hier Hunde mitnehmen {v:darf}."
   },
   {
    "cue": [
     [
      "x",
      "bus",
      "Hält der Bus am Rathaus?"
     ]
    ],
    "say": "Leider weiß ich nicht, {e:ob} der Bus am Rathaus {v:hält}."
   },
   {
    "cue": [
     [
      "x",
      "users",
      "Warum stehen hier so viele Leute?"
     ]
    ],
    "say": "Leider weiß ich nicht, {e:warum} hier so viele Leute {v:stehen}."
   },
   {
    "cue": [
     [
      "x",
      "route",
      "Wohin führt dieser Weg?"
     ]
    ],
    "say": "Leider weiß ich nicht, {e:wohin} dieser Weg {v:führt}."
   },
   {
    "cue": [
     [
      "x",
      "wifi",
      "Gibt es hier WLAN?"
     ]
    ],
    "say": "Leider weiß ich nicht, {e:ob} es hier WLAN {v:gibt}."
   },
   {
    "cue": [
     [
      "x",
      "ticket",
      "Wie viel kostet ein Tagesticket?"
     ]
    ],
    "say": "Leider weiß ich nicht, {e:wie viel} ein Tagesticket {v:kostet}."
   },
   {
    "cue": [
     [
      "x",
      "party-popper",
      "Weißt du, wer das Fest organisiert?"
     ]
    ],
    "say": "Nein, keine Ahnung, {e:wer}."
   },
   {
    "cue": [
     [
      "x",
      "calendar",
      "Weißt du, wann die Ferien beginnen?"
     ]
    ],
    "say": "Nein, keine Ahnung, {e:wann}."
   },
   {
    "cue": [
     [
      "x",
      "timer",
      "Weißt du, wie lange die Pause dauert?"
     ]
    ],
    "say": "Nein, keine Ahnung, {e:wie lange}."
   },
   {
    "cue": [
     [
      "x",
      "euro",
      "Weißt du, wie viel die Reparatur kostet?"
     ]
    ],
    "say": "Nein, keine Ahnung, {e:wie viel}."
   },
   {
    "cue": [
     [
      "x",
      "mail",
      "Weißt du, von wem der Brief ist?"
     ]
    ],
    "say": "Nein, keine Ahnung, {e:von wem}."
   },
   {
    "cue": [
     [
      "x",
      "plane",
      "Weißt du, wohin Kato in den Ferien fliegt?"
     ]
    ],
    "say": "Nein, keine Ahnung, {e:wohin}."
   },
   {
    "cue": [
     [
      "x",
      "book-open",
      "Weißt du, welches Buch wir lesen müssen?"
     ]
    ],
    "say": "Nein, keine Ahnung, {e:welches}."
   },
   {
    "cue": [
     [
      "x",
      "circle-help",
      "Weißt du, warum der Kurs ausfällt?"
     ]
    ],
    "say": "Nein, keine Ahnung, {e:warum}."
   }
  ]
 },
 "source": {
  "chapter": 72,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.street() + K.shadow(160) + K.shadow(380) +
    K.person({ x: 160, shirt: 'var(--das)', skin: 4, hair: 'bun', hc: 'var(--hair4)', armL: 'front', armR: 'front', face: 'open',
      extra: '<rect x="-20" y="-118" width="70" height="46" rx="3" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><path d="M-12 -106l20 10l14 -14l12 12M-4 -84h40" stroke="var(--der)" stroke-width="2" fill="none"/><circle cx="34" cy="-100" r="4" fill="var(--die)"/>' }) +
    K.person({ x: 380, shirt: 'var(--nom)', skin: 1, hair: 'short', beard: 'var(--hair2)', armL: 'out', face: 'smile' }) +
    K.bubble(176, 82, 'Wissen Sie, *wo* das Museum *ist*?', { tail: 'c' }) + K.bubble(400, 126, 'Da vorne links!', { tail: 'c' }),
    'Eine Touristin mit Stadtplan fragt einen Mann: Wissen Sie, wo das Museum ist? – Da vorne links!') }));
