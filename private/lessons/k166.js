/* Kapitel 77 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 166,
 "level": "B2",
 "group": "Wörter und Wortverbindungen",
 "title": "Das Wörtchen es: Pronomen, Platzhalter, Verweis",
 "kicker": "Es summt im Lavendel – es sind Bienen.",
 "intro": "Es kann für ein Nomen stehen, kann ganz ohne Bedeutung als Subjekt dienen oder nur auf einen Nebensatz vorausweisen. Hier lernst du, wann es immer da sein muss und wann es beim Umstellen verschwindet.",
 "hero": "Es klopft. – Wer ist es? – Es sind die Nachbarskinder mit einem Kuchen.",
 "scene": {
  "kind": "insect-es",
  "bubble": "*Es* summt im Lavendel – *es* sind Bienen!",
  "label": "Ein kurzes Wort, viele Aufgaben",
  "alt": "Im Lavendel summt es: Bienen fliegen um die Blüten. Das Wort es hat dabei verschiedene Aufgaben."
 },
 "understand": [
  {
   "type": "cards",
   "title": "Ein Wort – vier Gesichter",
   "items": [
    {
     "t": "Geräusch",
     "k": "n",
     "icon": "volume-2",
     "ex": "{e:Es} brummt im Kühlschrank."
    },
    {
     "t": "fester Ausdruck",
     "k": "d",
     "icon": "link",
     "ex": "{e:Es} geht um viel Geld."
    },
    {
     "t": "unbestimmtes Objekt",
     "k": "a",
     "icon": "circle-help",
     "ex": "Ich bin {e:es} müde, immer zu warten."
    },
    {
     "t": "Platzhalter im Passiv",
     "k": "ac",
     "icon": "square-dashed",
     "ex": "{e:Es} wird hier zu viel diskutiert."
    }
   ]
  },
  {
   "type": "cards",
   "title": "es bleibt immer: es als Pronomen",
   "scene": {
    "kind": "insect-es",
    "bubble": "Das Fahrrad ist neu. *Es* glänzt.",
    "label": "es steht für ein Nomen.",
    "alt": "Ein neues Fahrrad glänzt. Das Wort es steht hier für das Fahrrad."
   },
   "items": [
    {
     "t": "für ein Subjekt (Nominativ)",
     "k": "n",
     "ex": "Das Fahrrad ist neu. {e:Es} glänzt noch."
    },
    {
     "t": "für ein Akkusativobjekt *",
     "k": "a",
     "ex": "Wo ist das Ticket? Ich finde {e:es} nicht."
    },
    {
     "t": "für ein Adjektiv *",
     "k": "ac",
     "ex": "Alle halten Kato für geduldig – und er ist {e:es} auch."
    },
    {
     "t": "für eine ganze Aussage *",
     "k": "d",
     "ex": "Amara joggt jeden Morgen am Fluss. Ich mache {e:es} jetzt auch."
    }
   ]
  },
  {
   "type": "note",
   "title": "Achtung: nicht auf Position 1",
   "text": "Steht es für ein Objekt, ein Adjektiv oder eine ganze Aussage (*), darf es nicht am Satzanfang stehen. Falsch: Es finde ich nicht. Richtig: Ich finde {e:es} nicht. Wer den Inhalt nach vorne holen will, nimmt {e:das}: {e:Das} finde ich nicht. Dasselbe gilt für die festen Ausdrücke mit es als Objekt (es eilig haben …)."
  },
  {
   "type": "grid",
   "title": "es ohne eigene Bedeutung als Subjekt",
   "head": [
    "Bereich",
    "Beispiele"
   ],
   "rows": [
    [
     "Befinden",
     "Wie geht {e:es} dir? – Mir ist {e:es} kalt. Am Rücken juckt {e:es} mich."
    ],
    [
     "Wetter",
     "{e:Es} nieselt. Gestern hat {e:es} gehagelt. Bald dämmert {e:es}."
    ],
    [
     "Geräusche",
     "{e:Es} klopft. Im Bad tropft {e:es}. Draußen knallt {e:es}."
    ],
    [
     "Thema (1)",
     "Hier gibt {e:es} kaum Empfang. In dem Buch geht {e:es} um eine Familie. Ob wir zelten, kommt auf das Wetter an – {e:es} kommt darauf an."
    ],
    [
     "Thema (2)",
     "Bei dem Fund handelt {e:es} sich um eine Münze. Alles hängt vom Geld ab – {e:es} hängt davon ab. Im Gespräch dreht {e:es} sich nur um Fußball."
    ]
   ],
   "foot": "In all diesen Fällen ist es das Subjekt des Satzes. Darum bleibt es auch dann, wenn ein anderes Satzglied vorne steht: Gestern hat {e:es} gehagelt. Bei Thema-Ausdrücken mit einem echten Subjekt fällt es aber weg: Die Ernte hängt vom Wetter ab."
  },
  {
   "type": "grid",
   "title": "Feste Wendungen mit es als Objekt",
   "head": [
    "Wendung",
    "Beispiel"
   ],
   "rows": [
    [
     "es eilig haben",
     "Selin hat {e:es} heute eilig."
    ],
    [
     "es gut meinen (mit jemandem)",
     "Mein Onkel meint {e:es} gut mit mir."
    ],
    [
     "es sich leicht machen",
     "Du machst {e:es} dir zu leicht."
    ],
    [
     "es weit bringen",
     "Mit ihrem Talent wird sie {e:es} weit bringen."
    ],
    [
     "es auf etwas abgesehen haben",
     "Der Fuchs hat {e:es} auf unsere Hühner abgesehen."
    ],
    [
     "es leid sein",
     "Ich bin {e:es} leid, ständig auf den Bus zu warten."
    ],
    [
     "es schwer haben, es ernst meinen",
     "Neue Kollegen haben {e:es} oft schwer. Meinst du {e:es} ernst?"
    ]
   ],
   "foot": "Hier hat es keinen eigenen Inhalt, ist aber fest mit dem Verb verbunden. Es steht nie auf Position 1."
  },
  {
   "type": "note",
   "title": "sein mit zwei Nominativen",
   "text": "Bei sein kann es zusammen mit einem zweiten Nominativ stehen: Wer hat angerufen? – Deine Chefin war {e:es}. Steht es vorne, richtet sich das Verb nach dem anderen Nominativ: {e:Es} {v:sind} meine Cousins. – Meine Cousins {v:sind} {e:es}."
  },
  {
   "type": "grid",
   "title": "es weist auf einen Nebensatz voraus",
   "scene": {
    "kind": "token-path",
    "bubble": "*Es* freut mich, dass ihr kommt.",
    "label": "es zeigt nach hinten auf den Nebensatz.",
    "alt": "Im Satz Es freut mich, dass ihr kommt zeigt es nach hinten auf den dass-Satz.",
    "tokens": [
     "es",
     "freut",
     "mich",
     "dass ihr kommt"
    ]
   },
   "head": [
    "Nebensatz",
    "mit es",
    "Nebensatz vorne – es fällt weg"
   ],
   "rows": [
    [
     "dass-Satz",
     "{e:Es} freut mich, dass ihr kommt.",
     "Dass ihr kommt, freut mich."
    ],
    [
     "indirekte Frage",
     "{e:Es} ist noch unklar, ob der Zug fährt.",
     "Ob der Zug fährt, ist noch unklar."
    ],
    [
     "Relativsatz mit was",
     "{e:Es} stimmt, was Jonas erzählt.",
     "Was Jonas erzählt, stimmt."
    ],
    [
     "Infinitiv mit zu",
     "{e:Es} war anstrengend, den Schrank zu tragen.",
     "Den Schrank zu tragen(,) war anstrengend."
    ]
   ],
   "foot": "Holt man ein anderes Satzglied nach vorne, kann es oft bleiben, manchmal fällt es auch weg: Mich freut ({e:es}), dass ihr kommt. Nach einem vorangestellten Adjektiv wie wichtig oder schön geht beides: Wichtig ist ({e:es}), pünktlich zu sein."
  },
  {
   "type": "grid",
   "title": "es als Platzhalter auf Position 1",
   "head": [
    "Verwendung",
    "mit Platzhalter",
    "anderes Satzglied vorne"
   ],
   "rows": [
    [
     "subjektloses Passiv",
     "{e:Es} wird im Hof gefeiert.",
     "Im Hof wird gefeiert."
    ],
    [
     "Betonung eines Satzteils",
     "{e:Es} warten schon zwanzig Leute vor der Tür.",
     "Zwanzig Leute warten schon vor der Tür."
    ]
   ],
   "foot": "Im Aussagesatz darf Position 1 nicht leer bleiben. Ist sonst nichts da, füllt es den Platz. Das Verb richtet sich nach dem echten Subjekt (warten – Plural). Sobald etwas anderes vorne steht, verschwindet der Platzhalter."
  },
  {
   "type": "merk",
   "text": "Hat es einen Inhalt (Pronomen) oder gehört es fest zum Verb (Wetter, es gibt, es eilig haben), bleibt es immer. Weist es nur auf einen Nebensatz voraus oder hält es Position 1 besetzt, fällt es weg, sobald dieser Nebensatz oder ein anderes Satzglied vorne steht."
  }
 ],
 "examples": [
  "In der Altstadt gibt {e:es} drei Bäckereien.",
  "Heute Nacht hat {e:es} gefroren.",
  "{e:Es} ist schade, dass du nicht mitkommst. – Dass du nicht mitkommst, ist schade.",
  "Am Sonntag wird bei uns lange gefrühstückt.",
  "Wo ist mein Lineal? Hast du {e:es} gesehen?",
  "Der Chef meint {e:es} ernst."
 ],
 "exercises": [
  {
   "id": "ga77-u1",
   "type": "type",
   "title": "Wo fehlt es?",
   "commas": true,
   "instr": "Wanjiru erzählt von ihrem ersten Semester. In jedem Satz fehlt ein es. Schreib den Satz richtig und ändere sonst nichts.",
   "source": {
    "chapter": 77,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Im Moment geht mir richtig gut.",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Moment geht es mir richtig gut"
     ]
    },
    {
     "q": "Im Wohnheim gibt eine große Gemeinschaftsküche.",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Wohnheim gibt es eine große Gemeinschaftsküche"
     ]
    },
    {
     "q": "Abends riecht dort oft nach Curry.",
     "pre": "",
     "end": ".",
     "ok": [
      "Abends riecht es dort oft nach Curry"
     ]
    },
    {
     "q": "Nur im Winter ist manchmal ziemlich einsam.",
     "pre": "",
     "end": ".",
     "ok": [
      "Nur im Winter ist es manchmal ziemlich einsam"
     ]
    },
    {
     "q": "Letzte Woche hat drei Tage lang geschneit.",
     "pre": "",
     "end": ".",
     "ok": [
      "Letzte Woche hat es drei Tage lang geschneit"
     ]
    },
    {
     "q": "Ich finde schade, dass meine Familie so weit weg ist.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich finde es schade, dass meine Familie so weit weg ist"
     ]
    },
    {
     "q": "Manchmal klingelt spät abends an meiner Tür.",
     "pre": "",
     "end": ".",
     "ok": [
      "Manchmal klingelt es spät abends an meiner Tür"
     ]
    },
    {
     "q": "Dann handelt sich meistens um meinen Nachbarn Kato.",
     "pre": "",
     "end": ".",
     "ok": [
      "Dann handelt es sich meistens um meinen Nachbarn Kato"
     ]
    },
    {
     "q": "Er hat immer eilig und will nur kurz Milch leihen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Er hat es immer eilig und will nur kurz Milch leihen"
     ]
    },
    {
     "q": "Ich bleibe vielleicht länger, aber hängt vom Stipendium ab.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bleibe vielleicht länger, aber es hängt vom Stipendium ab"
     ]
    }
   ]
  },
  {
   "id": "ga77-u2",
   "type": "type",
   "title": "Sätze mit festen es-Ausdrücken",
   "commas": true,
   "instr": "Bilde Sätze mit dem angegebenen Ausdruck. Der Satzanfang ist vorgegeben; die übrigen Angaben behalten ihre Reihenfolge.",
   "source": {
    "chapter": 77,
    "exercise": "2"
   },
   "items": [
    {
     "q": "es handelt sich um · ein Geschenk von Oma",
     "pre": "In dem Paket",
     "end": ".",
     "ok": [
      "handelt es sich um ein Geschenk von Oma"
     ]
    },
    {
     "q": "es kommt auf … an · der erste Eindruck",
     "pre": "Bei einem Vorstellungsgespräch",
     "end": ".",
     "ok": [
      "kommt es auf den ersten Eindruck an"
     ]
    },
    {
     "q": "es geht · mein Opa · schon viel besser",
     "pre": "Nach der Operation",
     "end": ".",
     "ok": [
      "geht es meinem Opa schon viel besser"
     ]
    },
    {
     "q": "es eilig haben · morgens · immer",
     "pre": "Mehdi",
     "end": ".",
     "ok": [
      "hat es morgens immer eilig",
      "hat es immer morgens eilig"
     ]
    },
    {
     "q": "es lohnt sich · Preise vergleichen",
     "pre": "Bei Elektrogeräten",
     "end": ".",
     "ok": [
      "lohnt es sich, Preise zu vergleichen",
      "lohnt es sich, die Preise zu vergleichen"
     ]
    },
    {
     "q": "es hängt von … ab · das Wetter im Frühling",
     "pre": "Die Ernte",
     "end": ".",
     "ok": [
      "hängt vom Wetter im Frühling ab",
      "hängt von dem Wetter im Frühling ab"
     ]
    },
    {
     "q": "es ist möglich · nicht immer · am Wochenende · einen Parkplatz finden",
     "pre": "Es",
     "end": ".",
     "ok": [
      "ist nicht immer möglich, am Wochenende einen Parkplatz zu finden",
      "ist am Wochenende nicht immer möglich, einen Parkplatz zu finden"
     ]
    },
    {
     "q": "es gibt · seit Mai · ein veganes Café",
     "pre": "In unserer Straße",
     "end": ".",
     "ok": [
      "gibt es seit Mai ein veganes Café",
      "gibt es ein veganes Café seit Mai"
     ]
    },
    {
     "q": "es geht um · eine Reise zum Mond",
     "pre": "In dem Film",
     "end": ".",
     "ok": [
      "geht es um eine Reise zum Mond"
     ]
    }
   ]
  },
  {
   "id": "ga77-u3",
   "type": "type",
   "title": "Umstellen: bleibt es oder fällt es weg?",
   "commas": true,
   "instr": "Im Tierheim. Stell den markierten Satzteil an den Satzanfang. Entscheide, ob es wegfällt oder bleibt.",
   "source": {
    "chapter": 77,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Es wurde der neuen Helferin [am Montag] gratuliert.",
     "pre": "",
     "end": ".",
     "ok": [
      "Am Montag wurde der neuen Helferin gratuliert"
     ]
    },
    {
     "q": "Es freut sie, [dass sie mit Hunden arbeiten darf].",
     "pre": "",
     "end": ".",
     "ok": [
      "Dass sie mit Hunden arbeiten darf, freut sie"
     ]
    },
    {
     "q": "Es fehlt [ein zweiter Transporter].",
     "pre": "",
     "end": ".",
     "ok": [
      "Ein zweiter Transporter fehlt"
     ]
    },
    {
     "q": "Es ist jetzt [dringend], Spenden zu sammeln.",
     "pre": "",
     "end": ".",
     "ok": [
      "Dringend ist es jetzt, Spenden zu sammeln",
      "Dringend ist jetzt, Spenden zu sammeln",
      "Dringend ist jetzt Spenden zu sammeln"
     ]
    },
    {
     "q": "Es ist auch wichtig, [geduldig zu bleiben].",
     "pre": "",
     "end": ".",
     "ok": [
      "Geduldig zu bleiben, ist auch wichtig",
      "Geduldig zu bleiben ist auch wichtig"
     ]
    },
    {
     "q": "Es melden sich [immer mehr Freiwillige].",
     "pre": "",
     "end": ".",
     "ok": [
      "Immer mehr Freiwillige melden sich"
     ]
    },
    {
     "q": "Es macht Jonas glücklich, [die Katzen zu füttern].",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Katzen zu füttern, macht Jonas glücklich",
      "Die Katzen zu füttern macht Jonas glücklich"
     ]
    },
    {
     "q": "Es gibt nur wenige Tierärzte [in der Gegend].",
     "pre": "",
     "end": ".",
     "ok": [
      "In der Gegend gibt es nur wenige Tierärzte"
     ]
    },
    {
     "q": "Es kommt [auf die Pflege] an, ob ein Tier schnell gesund wird.",
     "pre": "",
     "end": ".",
     "ok": [
      "Auf die Pflege kommt es an, ob ein Tier schnell gesund wird",
      "Auf die Pflege kommt an, ob ein Tier schnell gesund wird"
     ]
    },
    {
     "q": "Es ist [selbstverständlich] schön, einem Tier zu helfen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Selbstverständlich ist es schön, einem Tier zu helfen"
     ]
    },
    {
     "q": "Es ist manchmal schwer, [ein Tier wieder abzugeben].",
     "pre": "",
     "end": ".",
     "ok": [
      "Ein Tier wieder abzugeben, ist manchmal schwer",
      "Ein Tier wieder abzugeben ist manchmal schwer"
     ]
    },
    {
     "q": "Es spielt [keine Rolle], wie alt ein Hund ist.",
     "pre": "",
     "end": ".",
     "ok": [
      "Keine Rolle spielt es, wie alt ein Hund ist",
      "Keine Rolle spielt, wie alt ein Hund ist"
     ]
    },
    {
     "q": "Es wird abends noch lange [über die Tiere] gesprochen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Über die Tiere wird abends noch lange gesprochen"
     ]
    },
    {
     "q": "Es ist noch unklar, [ob das Tierheim mehr Geld bekommt].",
     "pre": "",
     "end": ".",
     "ok": [
      "Ob das Tierheim mehr Geld bekommt, ist noch unklar"
     ]
    },
    {
     "q": "Es stimmt, [was die Leiterin sagt].",
     "pre": "",
     "end": ".",
     "ok": [
      "Was die Leiterin sagt, stimmt"
     ]
    }
   ]
  },
  {
   "id": "ga77-u4",
   "type": "choice",
   "title": "Welche Aufgabe hat es?",
   "instr": "Stromausfall im Mietshaus. Bestimme die Funktion von es: Pronomen, Subjekt/Objekt ohne Bedeutung, Verweis auf einen Nebensatz oder eine Infinitivgruppe oder Platzhalter im Passiv.",
   "source": {
    "chapter": 77,
    "exercise": "4"
   },
   "items": [
    "Plötzlich wird es im ganzen Haus dunkel. → ((ohne Bedeutung|Pronomen|Verweis auf Nebensatz/Infinitivgruppe|Platzhalter im Passiv))",
    "Es gibt einen Stromausfall. → ((ohne Bedeutung|Pronomen|Verweis auf Nebensatz/Infinitivgruppe|Platzhalter im Passiv))",
    "Es ist unheimlich, ohne Licht im Treppenhaus zu stehen. → ((Verweis auf Nebensatz/Infinitivgruppe|Pronomen|ohne Bedeutung|Platzhalter im Passiv))",
    "Mein Handy? Zum Glück habe ich es vorher aufgeladen. → ((Pronomen|ohne Bedeutung|Verweis auf Nebensatz/Infinitivgruppe|Platzhalter im Passiv))",
    "Es wird im Hof geredet und gelacht. → ((Platzhalter im Passiv|Pronomen|ohne Bedeutung|Verweis auf Nebensatz/Infinitivgruppe))",
    "Es ist erstaunlich, dass alle so ruhig bleiben. → ((Verweis auf Nebensatz/Infinitivgruppe|Pronomen|ohne Bedeutung|Platzhalter im Passiv))",
    "Herr Kowalski bringt sein altes Radio; es läuft mit Batterien. → ((Pronomen|ohne Bedeutung|Verweis auf Nebensatz/Infinitivgruppe|Platzhalter im Passiv))",
    "Es wird Tee auf einem Campingkocher gekocht. → ((Platzhalter im Passiv|Pronomen|ohne Bedeutung|Verweis auf Nebensatz/Infinitivgruppe))",
    "Nach zwei Stunden klickt es, und die Lampen gehen wieder an. → ((ohne Bedeutung|Pronomen|Verweis auf Nebensatz/Infinitivgruppe|Platzhalter im Passiv))",
    "Es freut mich, wie hilfsbereit alle waren. → ((Verweis auf Nebensatz/Infinitivgruppe|Pronomen|ohne Bedeutung|Platzhalter im Passiv))",
    "Und das Kerzenlicht? Ich mochte es sehr. → ((Pronomen|ohne Bedeutung|Verweis auf Nebensatz/Infinitivgruppe|Platzhalter im Passiv))"
   ],
   "perGap": true
  },
  {
   "id": "ga77-u5",
   "type": "select",
   "title": "Worauf zeigt es?",
   "instr": "Lies den Text. Wähle bei jedem Satz das Wort oder den Satzteil, auf den sich es bezieht.",
   "before": {
    "type": "note",
    "title": "Ein kurzer Mittagsschlaf",
    "text": "Es ist gesund, mittags kurz zu schlafen, denn es schenkt dem Gehirn neue Energie. Das Nickerchen ist eigentlich kein Luxus, es ist eine kleine Pause für den Körper. Unser Körper braucht es vor allem nach einer kurzen Nacht. Es ist bekannt, dass die Konzentration am frühen Nachmittag sinkt. Ein Kissen hilft, aber man braucht es nicht unbedingt. Wichtig ist es, nicht länger als zwanzig Minuten zu schlafen. Sonst gerät man in den Tiefschlaf, und es wird schwer, wieder richtig wach zu werden. Mein Kollege Tomasz tut es jeden Tag in der Pause. Seine Chefin findet es gut, dass er danach fitter ist. Und das Sofa im Pausenraum? Es ist meistens besetzt."
   },
   "source": {
    "chapter": 77,
    "exercise": "5"
   },
   "items": [
    {
     "q": "„Es ist gesund, mittags kurz zu schlafen …“ – es bezieht sich auf:",
     "options": [
      "mittags kurz zu schlafen",
      "das Gehirn",
      "die Energie"
     ],
     "ok": [
      "mittags kurz zu schlafen"
     ]
    },
    {
     "q": "„… denn es schenkt dem Gehirn neue Energie.“ – es bezieht sich auf:",
     "options": [
      "mittags kurz zu schlafen",
      "das Gehirn",
      "die Energie"
     ],
     "ok": [
      "mittags kurz zu schlafen"
     ]
    },
    {
     "q": "„Das Nickerchen ist eigentlich kein Luxus, es ist eine kleine Pause …“ – es bezieht sich auf:",
     "options": [
      "das Nickerchen",
      "der Luxus",
      "der Körper"
     ],
     "ok": [
      "das Nickerchen"
     ]
    },
    {
     "q": "„Unser Körper braucht es vor allem nach einer kurzen Nacht.“ – es bezieht sich auf:",
     "options": [
      "das Nickerchen",
      "der Körper",
      "die Nacht"
     ],
     "ok": [
      "das Nickerchen"
     ]
    },
    {
     "q": "„Es ist bekannt, dass die Konzentration am frühen Nachmittag sinkt.“ – es bezieht sich auf:",
     "options": [
      "dass die Konzentration am frühen Nachmittag sinkt",
      "die Konzentration",
      "der Nachmittag"
     ],
     "ok": [
      "dass die Konzentration am frühen Nachmittag sinkt"
     ]
    },
    {
     "q": "„Ein Kissen hilft, aber man braucht es nicht unbedingt.“ – es bezieht sich auf:",
     "options": [
      "ein Kissen",
      "das Nickerchen",
      "man"
     ],
     "ok": [
      "ein Kissen"
     ]
    },
    {
     "q": "„Wichtig ist es, nicht länger als zwanzig Minuten zu schlafen.“ – es bezieht sich auf:",
     "options": [
      "nicht länger als zwanzig Minuten zu schlafen",
      "das Kissen",
      "zwanzig Minuten"
     ],
     "ok": [
      "nicht länger als zwanzig Minuten zu schlafen"
     ]
    },
    {
     "q": "„… und es wird schwer, wieder richtig wach zu werden.“ – es bezieht sich auf:",
     "options": [
      "wieder richtig wach zu werden",
      "der Tiefschlaf",
      "das Nickerchen"
     ],
     "ok": [
      "wieder richtig wach zu werden"
     ]
    },
    {
     "q": "„Mein Kollege Tomasz tut es jeden Tag in der Pause.“ – es bezieht sich auf:",
     "options": [
      "mittags kurz schlafen",
      "die Pause",
      "wach werden"
     ],
     "ok": [
      "mittags kurz schlafen"
     ]
    },
    {
     "q": "„Seine Chefin findet es gut, dass er danach fitter ist.“ – es bezieht sich auf:",
     "options": [
      "dass er danach fitter ist",
      "die Chefin",
      "der Kollege"
     ],
     "ok": [
      "dass er danach fitter ist"
     ]
    },
    {
     "q": "„Und das Sofa im Pausenraum? Es ist meistens besetzt.“ – es bezieht sich auf:",
     "options": [
      "das Sofa",
      "der Pausenraum",
      "die Chefin"
     ],
     "ok": [
      "das Sofa"
     ]
    }
   ]
  },
  {
   "id": "ga77-utraining35",
   "type": "type",
   "title": "Den Nebensatz durch es ersetzen",
   "instr": "Antworte mit Ja. Ersetze den Nebensatz durch es und die Person durch ein Pronomen.",
   "source": {
    "chapter": 77,
    "training": 34
   },
   "items": [
    {
     "q": "Zeigst du mir, wie man den Drucker einschaltet?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich zeige es dir"
     ]
    },
    {
     "q": "Erklärst du uns, wie das Spiel geht?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich erkläre es euch"
     ]
    },
    {
     "q": "Sagst du deinem Bruder, dass das Essen fertig ist?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich sage es ihm"
     ]
    },
    {
     "q": "Zeichnen Sie mir auf, wo der Parkplatz ist?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich zeichne es Ihnen auf"
     ]
    },
    {
     "q": "Verraten Sie der Kundin, wann die Ware kommt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich verrate es ihr"
     ]
    },
    {
     "q": "Erzählst du den Kindern, was im Zoo passiert ist?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich erzähle es ihnen"
     ]
    },
    {
     "q": "Erklärst du dem Praktikanten heute noch, wie die Kasse funktioniert?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich erkläre es ihm heute noch"
     ]
    },
    {
     "q": "Teilen Sie mir bitte morgen mit, ob Sie kommen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich teile es Ihnen morgen mit"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Sprechen: es statt Nebensatz",
  "intro": "Lies die Frage, antworte laut mit Ja und es, dann deck die Lösung auf.",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Sagst du Amara, wann wir losfahren?"
     ]
    ],
    "say": "Ja, ich {v:sage} {e:es} ihr."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Zeigst du mir, wo die Handtücher sind?"
     ]
    ],
    "say": "Ja, ich {v:zeige} {e:es} dir."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Erklären Sie uns, wie die App funktioniert?"
     ]
    ],
    "say": "Ja, ich {v:erkläre} {e:es} Ihnen."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Schreibst du dem Vermieter, dass die Heizung kaputt ist?"
     ]
    ],
    "say": "Ja, ich {v:schreibe} {e:es} ihm."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Erzählt ihr der Oma, was im Urlaub passiert ist?"
     ]
    ],
    "say": "Ja, wir {v:erzählen} {e:es} ihr."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Verrätst du den Gästen, wer gekocht hat?"
     ]
    ],
    "say": "Ja, ich {v:verrate} {e:es} ihnen."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Teilst du mir morgen mit, ob das Zimmer frei ist?"
     ]
    ],
    "say": "Ja, ich {v:teile} {e:es} dir morgen {t:mit}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Zeigst du Lena gleich, wie man den Router neu startet?"
     ]
    ],
    "say": "Ja, ich {v:zeige} {e:es} ihr gleich."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Dass du kommst, freut mich."
     ],
     [
      "e",
      "",
      "mit es"
     ]
    ],
    "say": "{e:Es} {v:freut} mich, dass du kommst."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Es wird im Garten gegrillt."
     ],
     [
      "e",
      "",
      "Beginne mit: Im Garten"
     ]
    ],
    "say": "Im Garten {v:wird} {t:gegrillt}."
   }
  ]
 },
 "source": {
  "chapter": 77,
  "partners": []
 },
 "exercisePaging": true
});
