/* Kapitel 76 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 165,
 "level": "B2",
 "group": "Wörter und Wortverbindungen",
 "title": "Wo oder wohin? Ortsadverbien und Lageverben",
 "kicker": "Die Katze sitzt oben – der Ball rollt runter.",
 "intro": "Manche Wörter sagen, wo etwas ist, andere, wohin es geht oder woher es kommt. Hier lernst du die Ortsadverbien mit hin und her, ihre Kurzformen und die Verbpaare wie stellen und stehen.",
 "hero": "Wanjiru trägt die Kiste rauf und stellt sie oben auf den Schrank.",
 "scene": {
  "kind": "route",
  "bubble": "Tomasz *legt* das Handy auf den Tisch – jetzt *liegt* es dort.",
  "label": "Erst die Handlung, dann die Lage.",
  "alt": "Tomasz legt das Handy auf den Tisch, danach liegt es dort: erst eine Handlung mit Richtung, dann eine Lage.",
  "moving": true
 },
 "understand": [
  {
   "type": "cards",
   "title": "Drei Fragen, zwei Blickrichtungen",
   "scene": {
    "kind": "route",
    "bubble": "Komm *her*! – Nein, geh du *hin*!",
    "label": "her = zu mir, hin = von mir weg",
    "alt": "Eine Person ruft: Komm her! Die andere antwortet: Nein, geh du hin! Her zeigt zum Sprecher, hin vom Sprecher weg.",
    "moving": true
   },
   "items": [
    {
     "t": "Woher?",
     "k": "d",
     "icon": "log-out",
     "s": "Ausgangspunkt einer Bewegung",
     "ex": "Der Lärm kommt {e:von} drüben."
    },
    {
     "t": "Wo?",
     "k": "n",
     "icon": "map-pin",
     "s": "Lage – nichts bewegt sich",
     "ex": "Die Kinder spielen {e:draußen}."
    },
    {
     "t": "Wohin?",
     "k": "a",
     "icon": "log-in",
     "s": "Ziel einer Bewegung",
     "ex": "Mehdi läuft {e:nach} oben."
    },
    {
     "t": "hin",
     "k": "ac",
     "icon": "arrow-right",
     "s": "vom Sprecher weg",
     "ex": "Ich bleibe am Auto – geh du allein {e:hin}."
    },
    {
     "t": "her",
     "k": "ac",
     "icon": "arrow-left",
     "s": "auf den Sprecher zu",
     "ex": "Komm {e:her}, ich zeige dir etwas!"
    }
   ]
  },
  {
   "type": "note",
   "title": "Im Alltag verschwimmen hin und her",
   "text": "Genau genommen beschreibt {e:hin-} eine Bewegung, die sich vom Sprecher entfernt ({e:hinaus} = von hier nach draußen), und {e:her-} eine Bewegung zum Sprecher ({e:heraus} = von drinnen zu mir nach draußen). Im gesprochenen Deutsch achtet kaum jemand noch darauf: Man sagt einfach {e:raus, rein, rauf, runter, rüber}, und diese Kurzformen passen für beide Richtungen."
  },
  {
   "type": "grid",
   "title": "Oben, unten, drüben, drinnen, draußen",
   "head": [
    "Woher?",
    "Wo?",
    "Wohin?",
    "Verbpräfix (wohin?)"
   ],
   "rows": [
    [
     "von oben",
     "oben",
     "nach oben",
     "hinauf- / herauf- = rauf-, auch hoch-"
    ],
    [
     "von unten",
     "unten",
     "nach unten",
     "hinunter- / herunter- = runter-"
    ],
    [
     "von drüben",
     "drüben",
     "nach drüben",
     "hinüber- / herüber- = rüber-"
    ],
    [
     "von drinnen",
     "drinnen",
     "nach drinnen",
     "hinein- / herein- = rein-"
    ],
    [
     "von draußen",
     "draußen",
     "nach draußen",
     "hinaus- / heraus- = raus-"
    ]
   ],
   "foot": "Die Formen mit r- (rauf, runter, rüber, rein, raus) gehören vor allem zur gesprochenen Sprache. In sorgfältigen Texten stehen eher hinauf, herunter … oder nach + Adverb. Als Verbpräfix sind alle trennbar: Lena kommt gleich {t:runter}. – Lena wird gleich {t:runterkommen}."
  },
  {
   "type": "grid",
   "title": "dort, da, hier, überall, irgendwo",
   "head": [
    "Woher?",
    "Wo?",
    "Wohin?"
   ],
   "rows": [
    [
     "von dort / dorther",
     "dort",
     "dorthin"
    ],
    [
     "von da / daher",
     "da",
     "dahin"
    ],
    [
     "von hier (aus)",
     "hier",
     "hierhin / hierher"
    ],
    [
     "von überall / überallher",
     "überall",
     "überallhin"
    ],
    [
     "von irgendwo / irgendwoher",
     "irgendwo",
     "irgendwohin"
    ],
    [
     "von nirgendwo / nirgendwoher",
     "nirgendwo (nirgends)",
     "nirgendwohin"
    ]
   ],
   "foot": "Bei hier zeigt das Präfix die Richtung: {e:hierher} = zu mir (Komm hierher!), {e:hierhin} = an diese Stelle, auf die ich zeige (Stell die Vase hierhin!). Auch dorthin und dahin trennt man im Gespräch gern: Ich fahre morgen {e:dort} {t:hin}."
  },
  {
   "type": "merk",
   "text": "{e:da} = {e:dort} (wo?) und {e:dahin} = {e:dorthin} (wohin?). Frag dich immer: Bleibt alles an seinem Platz – oder bewegt sich etwas zu einem Ziel?"
  },
  {
   "type": "grid",
   "title": "Etwas an einen Ort bringen – wohin? (regelmäßige Verben)",
   "scene": {
    "kind": "route",
    "bubble": "Selin *stellt* die Gießkanne auf den Balkon.",
    "label": "Handlung mit Ziel: Akkusativ",
    "alt": "Selin stellt die Gießkanne auf den Balkon: eine Handlung mit Ziel, danach folgt der Akkusativ.",
    "moving": true
   },
   "head": [
    "Infinitiv",
    "Präteritum",
    "Partizip II",
    "Beispiel"
   ],
   "rows": [
    [
     "stellen",
     "stellte",
     "(hat) gestellt",
     "Selin stellt die Gießkanne {a:auf den Balkon}."
    ],
    [
     "setzen",
     "setzte",
     "(hat) gesetzt",
     "Kato setzt die Katze {a:aufs Sofa}."
    ],
    [
     "legen",
     "legte",
     "(hat) gelegt",
     "Ich lege den Ausweis {a:in die Schublade}."
    ],
    [
     "hängen",
     "hängte",
     "(hat) gehängt",
     "Lena hängt die Lampe {a:über den Esstisch}."
    ]
   ],
   "foot": "Diese Verben beschreiben eine Handlung: Jemand bringt etwas an einen neuen Platz. Sie haben immer ein Akkusativobjekt (etwas oder jemanden) oder ein Reflexivpronomen: sich setzen, sich legen, sich stellen."
  },
  {
   "type": "grid",
   "title": "Sich an einem Ort befinden – wo? (unregelmäßige Verben)",
   "head": [
    "Infinitiv",
    "Präteritum",
    "Partizip II",
    "Beispiel"
   ],
   "rows": [
    [
     "stehen",
     "stand",
     "(hat) gestanden",
     "Die Gießkanne steht {d:auf dem Balkon}."
    ],
    [
     "sitzen",
     "saß",
     "(hat) gesessen",
     "Die Katze sitzt {d:auf dem Sofa}."
    ],
    [
     "liegen",
     "lag",
     "(hat) gelegen",
     "Der Ausweis liegt {d:in der Schublade}."
    ],
    [
     "hängen",
     "hing",
     "(hat) gehangen",
     "Die Lampe hängt {d:über dem Esstisch}."
    ]
   ],
   "foot": "Diese Verben beschreiben das Ergebnis, also eine Lage, und haben kein Akkusativobjekt. In Süddeutschland, Österreich und der Schweiz bildet man das Perfekt von stehen, sitzen und liegen oft mit sein: Ich {v:bin} lange {t:gesessen}."
  },
  {
   "type": "note",
   "title": "Wechselpräpositionen: Akkusativ oder Dativ?",
   "text": "Bei den neun Wechselpräpositionen (in, an, auf, über, unter, neben, vor, hinter, zwischen) entscheidet die Frage über den Kasus. Nach {e:stellen, setzen, legen, hängen} (wohin?) steht der Akkusativ: Ich stelle das Rad {a:in den Hof}. Nach {e:stehen, sitzen, liegen, hängen} (wo?) steht der Dativ: Das Rad steht {d:im Hof}. Auch reflexiv gilt das: Ich setze mich {a:auf die Bank} – danach sitze ich {d:auf der Bank}."
  },
  {
   "type": "note",
   "title": "Zweimal hängen",
   "text": "Mit Objekt ist hängen regelmäßig: Wir {v:hängten} die Girlande an die Decke und haben auch Ballons {t:gehängt}. Ohne Objekt ist es unregelmäßig: Die Girlande {v:hing} die ganze Nacht dort und hat bis zum Morgen {t:gehangen}."
  }
 ],
 "examples": [
  "Kannst du die Getränke bitte {e:runter} in den Keller bringen?",
  "Am Wochenende wollen wir aufs Land – kommst du mit {e:dorthin}?",
  "Ich habe meinen Schal {e:irgendwo} vergessen, aber {e:nirgends} gefunden.",
  "Amara {v:legt} das Baby {a:in die Wiege}; jetzt {v:liegt} es {d:in der Wiege}.",
  "Wer hat die Leiter {a:an die Hauswand} {t:gestellt}?",
  "Das Plakat hat drei Wochen {d:am Schwarzen Brett} {t:gehangen}."
 ],
 "exercises": [
  {
   "id": "ga76-u1",
   "type": "fill",
   "title": "Kurzform und Form mit nach",
   "instr": "Ergänze zuerst die umgangssprachliche Kurzform (rauf, runter, rüber, rein, raus) und dann die Form mit nach.",
   "source": {
    "chapter": 76,
    "exercise": "1"
   },
   "items": [
    "Der Hund will spielen. Lass ihn kurz [[raus]] / [[nach draußen]].",
    "Die Kinder fahren mit der Rolltreppe aus dem Keller [[rauf|hoch]] / [[nach oben]] und gleich wieder in den Keller [[runter]] / [[nach unten]].",
    "Kannst du die leeren Flaschen [[runter]] / [[nach unten]] in den Keller tragen?",
    "Bei Familie Osei brennt noch Licht. Ich laufe schnell [[rüber]] / [[nach drüben]] und frage nach Salz.",
    "Wir sitzen schon auf der Dachterrasse. Kommst du auch [[rauf|hoch]] / [[nach oben]]?",
    "Draußen ist es eiskalt. Kommt doch [[rein]] / [[nach drinnen]]!",
    "Die Werkstatt ist im Keller. Geh einfach die Treppe [[runter]] / [[nach unten]].",
    "Amara arbeitet im Garten. Bring ihr doch ein Glas Wasser [[raus]] / [[nach draußen]].",
    "Am anderen Ufer gibt es ein Café. Lass uns mit dem Boot [[rüber]] / [[nach drüben]] fahren."
   ],
   "perGap": true
  },
  {
   "id": "ga76-u2",
   "type": "fill",
   "title": "Wo, wohin oder nirgends?",
   "instr": "Ergänze mit einem Wort aus dem Kasten. Manche Wörter brauchst du mehrmals.",
   "bank": [
    "da / dort",
    "dahin / dorthin",
    "hierher",
    "überall",
    "überallhin",
    "irgendwo",
    "nirgendwo"
   ],
   "source": {
    "chapter": 76,
    "exercise": "2"
   },
   "items": [
    "Kennst du Sansibar? – Ja, ich war letztes Jahr [[da|dort]] und möchte unbedingt wieder [[dahin|dorthin]].",
    "Selin, komm bitte mal [[hierher|hierhin|her]], ich brauche deine Hilfe.",
    "Die Kinder sind auf dem Spielplatz. Bring ihnen doch die Jacken [[dahin|dorthin]].",
    "Zur Post? Geh die Hauptstraße entlang und bieg [[da|dort]] an der Ampel links ab.",
    "Ihr seid am See? Wir radeln auch gleich [[dahin|dorthin]].",
    "Mit diesem Bahnticket kann man fast [[überallhin]] fahren, aber Jonas war außer in Hamburg noch [[nirgendwo|nirgends]].",
    "Mein Ladekabel ist weg! Ich habe [[überall]] nachgeschaut, aber ich finde es [[nirgendwo|nirgends]].",
    "Ich habe meine Mütze [[irgendwo]] liegen lassen, aber ich weiß nicht mehr, wo.",
    "Samstags ist Flohmarkt im Park. Gehen wir zusammen [[dahin|dorthin]]?"
   ],
   "perGap": true
  },
  {
   "id": "ga76-u3",
   "type": "choice",
   "title": "Lage oder Handlung?",
   "instr": "Wähle das passende Verb und die passende Präposition mit Artikel.",
   "source": {
    "chapter": 76,
    "exercise": "3"
   },
   "items": [
    "Kato ((setzt|sitzt)) seine Tochter ((auf die|auf der)) Schaukel. Danach möchte er selbst ((auf der|auf die)) Bank ((sitzen|setzen)).",
    "Unser Zelt ((steht|stellt)) schon ((am|ans)) Seeufer. Euer Zelt könnt ihr ((neben unseres|neben unserem)) oder ((unter den|unter dem)) Baum ((stellen|stehen)).",
    "Lena ((stellt|steht)) die Milch ((in den|im)) Kühlschrank. Der Saft ((steht|stellt)) schon ((im|in den)) Kühlschrank.",
    "Kannst du den müden Welpen bitte ((in seinen|in seinem)) Korb ((legen|liegen))? Sonst ((liegt|legt)) er den ganzen Abend ((unter dem|unter das)) Sofa.",
    "Gehst du mit ((an den|am)) Strand? Ich will mich ((in den|im)) Schatten ((legen|liegen)) und lesen.",
    "Opa ((setzt|sitzt)) sich heute ((auf die|auf der)) Terrasse. Normalerweise ((sitzt|setzt)) er ((am|ans)) Küchenfenster.",
    "Wir haben die Fotos ((an die|an der)) Flurwand ((gehängt|gehangen)). Vorher ((hingen|hängten)) sie ((im|ins)) Arbeitszimmer.",
    "Kannst du die Einkaufstüten ((neben die|neben der)) Tür ((stellen|stehen))? ((Auf dem|Auf den)) Boden ((liegen|legen)) schon nasse Schuhe."
   ],
   "perGap": true
  },
  {
   "id": "ga76-u4",
   "type": "choice",
   "title": "Welches Partizip passt?",
   "instr": "Wähle das richtige Partizip II.",
   "source": {
    "chapter": 76,
    "exercise": "4"
   },
   "items": [
    "Der Wintermantel hat monatelang an der Garderobe ((gehangen|gehängt)).",
    "Hast du die Milch wieder in den Kühlschrank ((gestellt|gestanden))?",
    "Im Bus habe ich neben einer sehr gesprächigen Dame ((gesessen|gesetzt)).",
    "Mein Handy hat die ganze Nacht auf dem Balkon ((gelegen|gelegt)).",
    "Warum hast du dich direkt neben die Lautsprecher ((gesetzt|gesessen))?",
    "Tomasz hat eine Lichterkette ans Fenster ((gehängt|gehangen)).",
    "Die Sanitäterin hat den Verletzten vorsichtig auf die Trage ((gelegt|gelegen)).",
    "Wir haben zwei Stunden vor der Grenze im Stau ((gestanden|gestellt)).",
    "Wer hat denn die nassen Stiefel aufs Sofa ((gestellt|gestanden))?",
    "Die Zeichnungen der Kinder haben jahrelang im Flur ((gehangen|gehängt))."
   ],
   "perGap": true
  },
  {
   "id": "ga76-utraining33",
   "type": "type",
   "title": "Kurz und umgangssprachlich antworten",
   "instr": "Antworte mit Ja und ersetze die Richtungsangabe durch die Kurzform (rauf, runter, rüber, rein, raus).",
   "source": {
    "chapter": 76,
    "training": 32
   },
   "items": [
    {
     "q": "Kletterst du nach oben?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich klettere rauf",
      "Ja, ich klettere hoch"
     ]
    },
    {
     "q": "Rennst du nach draußen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich renne raus"
     ]
    },
    {
     "q": "Kommt ihr nach drinnen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, wir kommen rein"
     ]
    },
    {
     "q": "Schwimmst du zur Insel nach drüben?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich schwimme rüber",
      "Ja, ich schwimme zur Insel rüber",
      "Ja, ich schwimme rüber zur Insel"
     ]
    },
    {
     "q": "Fährt der Aufzug nach unten?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, er fährt runter",
      "Ja, der Aufzug fährt runter",
      "Ja, der fährt runter"
     ]
    },
    {
     "q": "Steigst du aus dem Wasser?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich steige raus"
     ]
    },
    {
     "q": "Springst du über den Graben?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich springe rüber"
     ]
    },
    {
     "q": "Kommst du zu mir nach unten in den Hof?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ja, ich komme runter",
      "Ja, ich komme zu dir runter",
      "Ja, ich komme runter in den Hof",
      "Ja, ich komme zu dir runter in den Hof"
     ]
    }
   ]
  },
  {
   "id": "ga76-utraining34",
   "type": "type",
   "title": "Dort oder dorthin?",
   "instr": "Antworte mit einem Personalpronomen im Nominativ am Satzanfang (ich, du, sie, es …) und mit dort (wo?) oder dorthin (wohin?). Sprich die fragende Person mit du an.",
   "source": {
    "chapter": 76,
    "training": 33
   },
   "items": [
    {
     "q": "Wohin hast du die Gießkanne gestellt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe sie dorthin gestellt",
      "Ich habe sie dort hingestellt"
     ]
    },
    {
     "q": "Wo steht die Gießkanne?",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie steht dort"
     ]
    },
    {
     "q": "Wohin hast du das Ladegerät gelegt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich habe es dorthin gelegt",
      "Ich habe es dort hingelegt"
     ]
    },
    {
     "q": "Wo liegt das Ladegerät?",
     "pre": "",
     "end": ".",
     "ok": [
      "Es liegt dort"
     ]
    },
    {
     "q": "Wohin möchtest du dich setzen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich möchte mich dorthin setzen",
      "Ich möchte mich dort hinsetzen"
     ]
    },
    {
     "q": "Wo sitzt deine Schwester?",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie sitzt dort"
     ]
    },
    {
     "q": "Wohin darf ich das Poster hängen?",
     "pre": "",
     "end": ".",
     "ok": [
      "Du darfst es dorthin hängen",
      "Du darfst es dort hinhängen"
     ]
    },
    {
     "q": "Wo hängt das Poster?",
     "pre": "",
     "end": ".",
     "ok": [
      "Es hängt dort"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Sprechen: Richtung und Lage",
  "intro": "Lies die Frage, antworte laut und deck dann die Lösung auf.",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Gehst du in den Garten nach draußen?"
     ],
     [
      "e",
      "",
      "Kurzform"
     ]
    ],
    "say": "Ja, ich {v:gehe} {e:raus}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Kommst du zu mir nach oben?"
     ],
     [
      "e",
      "",
      "Kurzform"
     ]
    ],
    "say": "Ja, ich {v:komme} {e:rauf}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Holst du die Wäsche nach drinnen?"
     ],
     [
      "e",
      "",
      "Kurzform"
     ]
    ],
    "say": "Ja, ich {v:hole} sie {e:rein}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Trägst du den Müll nach unten?"
     ],
     [
      "e",
      "",
      "Kurzform"
     ]
    ],
    "say": "Ja, ich {v:trage} ihn {e:runter}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Läufst du zum Bäcker nach drüben?"
     ],
     [
      "e",
      "",
      "Kurzform"
     ]
    ],
    "say": "Ja, ich {v:laufe} {e:rüber}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Rutschst du nach unten?"
     ],
     [
      "e",
      "",
      "Kurzform"
     ]
    ],
    "say": "Ja, ich {v:rutsche} {e:runter}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Schaust du mal nach draußen?"
     ],
     [
      "e",
      "",
      "Kurzform"
     ]
    ],
    "say": "Ja, ich {v:schaue} mal {e:raus}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Bringst du die Stühle nach oben?"
     ],
     [
      "e",
      "",
      "Kurzform"
     ]
    ],
    "say": "Ja, ich {v:bringe} sie {e:rauf}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wohin hast du den Rucksack gestellt?"
     ],
     [
      "e",
      "",
      "dorthin"
     ]
    ],
    "say": "Ich {v:habe} ihn {e:dorthin} {t:gestellt}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wo steht der Rucksack?"
     ],
     [
      "e",
      "",
      "dort"
     ]
    ],
    "say": "Er {v:steht} {e:dort}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wohin hast du die Brille gelegt?"
     ],
     [
      "e",
      "",
      "dorthin"
     ]
    ],
    "say": "Ich {v:habe} sie {e:dorthin} {t:gelegt}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wo liegt die Brille?"
     ],
     [
      "e",
      "",
      "dort"
     ]
    ],
    "say": "Sie {v:liegt} {e:dort}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wohin setzt du das Kind?"
     ],
     [
      "e",
      "",
      "dorthin"
     ]
    ],
    "say": "Ich {v:setze} es {e:dorthin}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wo sitzt das Kind?"
     ],
     [
      "e",
      "",
      "dort"
     ]
    ],
    "say": "Es {v:sitzt} {e:dort}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wohin hängst du den Kalender?"
     ],
     [
      "e",
      "",
      "dorthin"
     ]
    ],
    "say": "Ich {v:hänge} ihn {e:dorthin}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wo hängt der Kalender?"
     ],
     [
      "e",
      "",
      "dort"
     ]
    ],
    "say": "Er {v:hängt} {e:dort}."
   }
  ]
 },
 "source": {
  "chapter": 76,
  "partners": []
 },
 "exercisePaging": true
});
