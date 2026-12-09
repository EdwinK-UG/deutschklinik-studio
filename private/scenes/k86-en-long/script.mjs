// k86 · en: exact reviewed script + language-specific boards and practice.
import fs from 'node:fs';
import { film, readScript, STAGING } from '../k86-long/staging.mjs';
import { compileScene, staging } from '../../../tools/scene-compile.mjs';
import { reuse, record, report } from '../en-audio.mjs';
const here=new URL('.',import.meta.url).pathname;
const old=fs.existsSync(here+'lines.json')?JSON.parse(fs.readFileSync(here+'lines.json','utf8')):{lines:{}};
const md=fs.readFileSync(here+'../../films-b2c1/en/k86.md','utf8');
const lines={...readScript(md,'narrator'),...{
  "i01": {
    "who": "huber",
    "text": "Der Wind hat alles verweht. Hilfst du uns beim Aufhängen?",
    "gloss": "The wind has scattered everything. Will you help us hang it up?"
  },
  "ok1": {
    "who": "huber",
    "text": "Genau, das passt.",
    "gloss": "Exactly, that fits."
  },
  "ok2": {
    "who": "lena",
    "text": "Klick, hält fest.",
    "gloss": "Click, holding tight."
  },
  "ok3": {
    "who": "huber",
    "text": "Gut aufgehängt.",
    "gloss": "Nicely hung up."
  },
  "fin": {
    "who": "huber",
    "text": "Alles hängt wieder. Danke für deine Hilfe. Jetzt gibt es Pflaumenkuchen.",
    "gloss": "Everything is hanging again. Thanks for your help. Time for plum cake."
  }
}};
const deDir=here+'../k86-long/';
reuse(lines,old,JSON.parse(fs.readFileSync(deDir+'lines.json','utf8')),deDir,here);
const strips={
  "e02_0": [
    [
      "Nachher",
      "x",
      "p0"
    ],
    [
      "rufe",
      "v",
      "p1"
    ],
    [
      "ich dich",
      "x",
      "p2"
    ],
    [
      "zurück.",
      "t",
      "p3"
    ]
  ],
  "e02_1": [
    [
      "Der Wind",
      "x",
      "p0"
    ],
    [
      "hat",
      "v",
      "p1"
    ],
    [
      "meine Socke",
      "x",
      "p2"
    ],
    [
      "weggeweht.",
      "t",
      "p3"
    ]
  ],
  "e07_0": [
    [
      "Frau Huber",
      "x",
      "p0"
    ],
    [
      "gießt",
      "v",
      "p1"
    ],
    [
      "morgens die Tomaten.",
      "x",
      "p2"
    ]
  ],
  "e09_0": [
    [
      "Frau Huber",
      "x",
      "p0"
    ],
    [
      "geht",
      "v",
      "p1"
    ],
    [
      "nachher noch",
      "x",
      "p2"
    ],
    [
      "einkaufen.",
      "t",
      "p3"
    ]
  ],
  "e13_0": [
    [
      "Lena",
      "x",
      "p0"
    ],
    [
      "schneidet",
      "v",
      "p1"
    ],
    [
      "heute die Hecke.",
      "x",
      "p2"
    ]
  ],
  "e13_1": [
    [
      "Wann",
      "x",
      "p0"
    ],
    [
      "erntest",
      "v",
      "p1"
    ],
    [
      "du die Kartoffeln?",
      "x",
      "p2"
    ]
  ],
  "e15_0": [
    [
      "Nachher",
      "x",
      "p0"
    ],
    [
      "rufe",
      "v",
      "p1"
    ],
    [
      "{n:ich} dich",
      "n",
      "p2"
    ],
    [
      "zurück.",
      "t",
      "p3"
    ]
  ],
  "e17_0": [
    [
      "Wenn die Hecke fertig ist,",
      "x",
      "p0"
    ],
    [
      "helfe",
      "v",
      "p1"
    ],
    [
      "ich …",
      "x",
      "p2"
    ]
  ],
  "e20_0": [
    [
      "Ja,",
      "c",
      "p0"
    ],
    [
      "am Montag",
      "x",
      "p1"
    ],
    [
      "bringe",
      "v",
      "p2"
    ],
    [
      "ich …",
      "x",
      "p3"
    ],
    [
      "mit.",
      "t",
      "p4"
    ]
  ],
  "e21_0": [
    [
      "Gestern",
      "x",
      "p0"
    ],
    [
      "hat",
      "v",
      "p1"
    ],
    [
      "{e:sich} {n:der Bus}",
      "n",
      "p2"
    ],
    [
      "verspätet.",
      "t",
      "p3"
    ]
  ],
  "e21_1": [
    [
      "Gestern",
      "x",
      "p0"
    ],
    [
      "hat",
      "v",
      "p1"
    ],
    [
      "{n:er} {e:sich}",
      "n",
      "p2"
    ],
    [
      "verspätet.",
      "t",
      "p3"
    ]
  ],
  "e31_0": [
    [
      "Ich",
      "x",
      "p0"
    ],
    [
      "habe",
      "v",
      "p1"
    ],
    [
      "Ihre Nachricht",
      "x",
      "p2"
    ],
    [
      "erhalten.",
      "t",
      "p3"
    ]
  ],
  "e10_0": [
    [
      "Der Wind",
      "x",
      "p0"
    ],
    [
      "hat",
      "v",
      "p1"
    ],
    [
      "meine Socke",
      "x",
      "p2"
    ],
    [
      "weggeweht.",
      "t",
      "p3"
    ]
  ],
  "e11_0": [
    [
      "Lena",
      "x",
      "p0"
    ],
    [
      "fährt",
      "v",
      "p1"
    ],
    [
      "jeden Tag",
      "x",
      "p2"
    ],
    [
      "Rad.",
      "t",
      "p3"
    ]
  ],
  "e12_0": [
    [
      "Der Kürbis",
      "x",
      "p0"
    ],
    [
      "wird",
      "v",
      "p1"
    ],
    [
      "noch",
      "x",
      "p2"
    ],
    [
      "wachsen.",
      "t",
      "p3"
    ]
  ],
  "e12_1": [
    [
      "Ich",
      "x",
      "p0"
    ],
    [
      "würde",
      "v",
      "p1"
    ],
    [
      "gern ein Gewächshaus",
      "x",
      "p2"
    ],
    [
      "bauen.",
      "t",
      "p3"
    ]
  ],
  "e24_0": [
    [
      "Ich",
      "x",
      "p0"
    ],
    [
      "habe",
      "v",
      "p1"
    ],
    [
      "so lange",
      "x",
      "p2"
    ],
    [
      "gewartet",
      "t",
      "p3"
    ]
  ],
  "e25_0": [
    [
      "Hast",
      "v",
      "p0"
    ],
    [
      "du die Wäscheklammern",
      "x",
      "p1"
    ],
    [
      "mitgebracht?",
      "t",
      "p2"
    ]
  ],
  "e25_1": [
    [
      "Mach",
      "v",
      "p0"
    ],
    [
      "bitte das Tor",
      "x",
      "p1"
    ],
    [
      "zu!",
      "t",
      "p2"
    ]
  ],
  "e25_2": [
    [
      "Rufen",
      "v",
      "p0"
    ],
    [
      "Sie mich bitte morgen",
      "x",
      "p1"
    ],
    [
      "an.",
      "t",
      "p2"
    ]
  ]
};
const boards={
  "e02": {
    "title": "Die Satzklammer · sentence bracket",
    "items": [
      {
        "strip": "e02_0",
        "steps": [
          {
            "at": "one part",
            "mark": "p1"
          },
          {
            "at": "the other",
            "mark": "p3"
          },
          {
            "at": "Everything else",
            "clamp": true
          }
        ]
      },
      {
        "strip": "e02_1",
        "steps": [
          {
            "at": "one part",
            "mark": "p1"
          },
          {
            "at": "the other",
            "mark": "p3"
          },
          {
            "at": "Everything else",
            "clamp": true
          }
        ]
      }
    ]
  },
  "e03": {
    "items": [
      {
        "cards": [
          {
            "pic": "email",
            "t": "Ich {v:habe} Ihre Nachricht {t:erhalten}. · I’ve received your message.",
            "at": "email"
          },
          {
            "pic": "fahrplan",
            "t": "Der Zug {v:fährt} heute später {t:ab}. · The train leaves later today.",
            "at": "station"
          },
          {
            "pic": "anrufen",
            "t": "{v:Kannst} du mich {t:abholen}? · Can you pick me up?",
            "at": "phone"
          }
        ]
      }
    ]
  },
  "e04": {
    "title": "Why?",
    "items": [
      {
        "rows": [
          {
            "c": [
              "✓",
              "Nachher {v:rufe} ich dich {t:zurück}."
            ]
          },
          {
            "c": [
              "✗",
              "Nachher ich rufe …"
            ],
            "at": "why not"
          }
        ]
      }
    ]
  },
  "e05": {
    "title": "Two posts",
    "items": [
      {
        "chips": [
          {
            "t": "{v:Position 2}",
            "at": "position two"
          },
          {
            "t": "konjugiertes Verb · conjugated"
          }
        ]
      }
    ]
  },
  "e06": {
    "title": "The end",
    "items": [
      {
        "chips": [
          {
            "t": "{t:zweiter Verbteil} · verb part",
            "at": "end"
          }
        ]
      }
    ]
  },
  "e07": {
    "title": "Ende: leer · end empty",
    "items": [
      {
        "strip": "e07_0",
        "steps": [
          {
            "at": "only one verb",
            "mark": "p1"
          }
        ]
      }
    ]
  },
  "e08": {
    "title": "What moves to the end?",
    "items": [
      {
        "chips": [
          {
            "t": "die Vorsilbe · prefix",
            "at": "prefix"
          }
        ]
      }
    ]
  },
  "e09": {
    "title": "der Infinitiv",
    "items": [
      {
        "rows": [
          {
            "c": [
              "nach",
              "Modalverben · werden · würde · gehen · lernen · bleiben"
            ],
            "at": "modal verb"
          }
        ]
      },
      {
        "strip": "e09_0",
        "steps": [
          {
            "at": "Frau Huber",
            "mark": "p1",
            "clamp": true
          },
          {
            "at": "Frau Huber",
            "mark": "p3",
            "clamp": true
          }
        ]
      }
    ]
  },
  "e10": {
    "title": "das Partizip II",
    "items": [
      {
        "chips": [
          {
            "t": "Perfekt · Plusquamperfekt · Passiv",
            "at": "In the Perfekt"
          }
        ]
      },
      {
        "strip": "e10_0",
        "steps": [
          {
            "at": "sock",
            "mark": "p1",
            "clamp": true
          },
          {
            "at": "sock",
            "mark": "p3",
            "clamp": true
          }
        ]
      }
    ]
  },
  "e11": {
    "title": "das feste Paar",
    "items": [
      {
        "rows": [
          {
            "c": [
              "",
              "Rad fahren · Klavier spielen · müde sein · krank werden"
            ],
            "at": "like two socks"
          }
        ]
      },
      {
        "strip": "e11_0",
        "steps": [
          {
            "at": "Lena",
            "mark": "p1",
            "clamp": true
          },
          {
            "at": "Lena",
            "mark": "p3",
            "clamp": true
          }
        ]
      }
    ]
  },
  "e12": {
    "title": "Futur · Konjunktiv II",
    "items": [
      {
        "strip": "e12_0",
        "steps": [
          {
            "at": "future",
            "mark": "p1",
            "clamp": true
          },
          {
            "at": "future",
            "mark": "p3",
            "clamp": true
          }
        ]
      },
      {
        "strip": "e12_1",
        "steps": [
          {
            "at": "would form",
            "mark": "p1",
            "clamp": true
          },
          {
            "at": "would form",
            "mark": "p3",
            "clamp": true
          }
        ]
      }
    ]
  },
  "e13": {
    "title": "Position 1",
    "items": [
      {
        "strip": "e13_0",
        "steps": [
          {
            "at": "subject",
            "mark": "p1"
          }
        ]
      },
      {
        "strip": "e13_1",
        "steps": [
          {
            "at": "question word",
            "mark": "p1"
          }
        ]
      }
    ]
  },
  "e14": {
    "title": "Position 1",
    "items": [
      {
        "morph": [
          {
            "t": "{n:Lena} {v:schneidet} heute die Hecke.",
            "to": "Heute {v:schneidet} {n:Lena} die Hecke.",
            "toAt": "right behind",
            "fx": "flip",
            "stamp": "✓"
          }
        ]
      }
    ]
  },
  "e15": {
    "title": "Subject next to the verb",
    "items": [
      {
        "strip": "e15_0",
        "steps": [
          {
            "at": "answer",
            "mark": "p1",
            "clamp": true
          },
          {
            "at": "answer",
            "mark": "p3",
            "clamp": true
          }
        ]
      }
    ]
  },
  "e16": {
    "title": "Position 1 = eine Sache · one thing",
    "items": [
      {
        "chips": [
          {
            "t": "Heute",
            "at": "one word"
          },
          {
            "t": "Wie fast jeden Samstag",
            "at": "group of words"
          },
          {
            "t": "Wenn die Hecke fertig ist,",
            "at": "whole clause"
          }
        ]
      }
    ]
  },
  "e17": {
    "title": "Komma + Verb",
    "items": [
      {
        "strip": "e17_0",
        "steps": [
          {
            "at": "straight with the verb",
            "mark": "p1"
          }
        ]
      }
    ]
  },
  "e18": {
    "title": "Fast alles darf nach vorn · almost anything first",
    "items": [
      {
        "rows": [
          {
            "c": [
              "",
              "Zeit · Ort · Grund · Objekt"
            ],
            "at": "Almost anything"
          },
          {
            "c": [
              "Gewicht · weight",
              "Diese Socke {v:hast} du … {t:gesucht}."
            ],
            "at": "What comes first"
          }
        ]
      }
    ]
  },
  "e19": {
    "title": "Kein Komma · no comma",
    "items": [
      {
        "rows": [
          {
            "c": [
              "✗",
              "Nach dem Mittagessen{e:,} backen wir."
            ],
            "at": "no comma"
          },
          {
            "c": [
              "✓",
              "Nach dem Mittagessen {v:backen} wir den Kuchen."
            ]
          },
          {
            "c": [
              "✓",
              "Wenn die Hecke fertig ist{e:,} {v:helfe} ich dir."
            ],
            "at": "A comma only"
          }
        ]
      }
    ]
  },
  "e20": {
    "title": "Ja, zählt nicht · doesn’t count",
    "items": [
      {
        "strip": "e20_0",
        "steps": [
          {
            "at": "don't count",
            "mark": "p2",
            "clamp": true
          },
          {
            "at": "don't count",
            "mark": "p4",
            "clamp": true
          }
        ]
      },
      {
        "chips": [
          {
            "t": "Position 1: am Montag",
            "at": "again at position one"
          }
        ]
      }
    ]
  },
  "e21": {
    "title": "sich",
    "items": [
      {
        "strip": "e21_0",
        "steps": [
          {
            "at": "a noun",
            "mark": "p1",
            "clamp": true
          },
          {
            "at": "a noun",
            "mark": "p3",
            "clamp": true
          }
        ]
      },
      {
        "strip": "e21_1",
        "steps": [
          {
            "at": "a pronoun",
            "mark": "p1",
            "clamp": true
          },
          {
            "at": "a pronoun",
            "mark": "p3",
            "clamp": true
          }
        ]
      }
    ]
  },
  "e22": {
    "title": "Nach dem Ende · after the end",
    "items": [
      {
        "rows": [
          {
            "c": [
              "möglich · possible",
              "Du {v:hast} mehr Äpfel als ich {t:gepflückt}."
            ],
            "at": "possible"
          },
          {
            "c": [
              "oft besser · often better",
              "Du {v:hast} mehr Äpfel {t:gepflückt} {e:als ich}."
            ],
            "at": "often better"
          }
        ]
      }
    ]
  },
  "e23b": {
    "title": "Nebensatz · dependent clause",
    "items": [
      {
        "rows": [
          {
            "c": [
              "",
              "…, dass Lena mehr Äpfel {t:gepflückt} {v:hat}"
            ],
            "at": "dependent clause"
          },
          {
            "c": [
              "danach · after it",
              "{e:als sie}."
            ],
            "at": "after it"
          }
        ]
      }
    ]
  },
  "e24": {
    "title": "Im Gespräch · in speech",
    "items": [
      {
        "strip": "e24_0",
        "steps": [
          {
            "at": "In speech",
            "mark": "p1",
            "clamp": true
          },
          {
            "at": "In speech",
            "mark": "p3",
            "clamp": true
          }
        ]
      },
      {
        "rows": [
          {
            "c": [
              "",
              "{e:auf deinen Anruf}."
            ]
          },
          {
            "c": [
              "im Gespräch: normal",
              "im Text: selten"
            ]
          }
        ]
      }
    ]
  },
  "e25": {
    "title": "Verb first",
    "items": [
      {
        "rows": [
          {
            "c": [
              "Question",
              "{v:Hast} du die Wäscheklammern {t:mitgebracht}?"
            ],
            "at": "yes or no"
          },
          {
            "c": [
              "Request",
              "{v:Mach} bitte das Tor {t:zu}!"
            ],
            "at": "in requests"
          },
          {
            "c": [
              "Sie",
              "{v:Rufen} Sie mich bitte morgen {t:an}."
            ],
            "at": "polite form"
          }
        ]
      }
    ]
  },
  "e26": {
    "title": "Position 1",
    "items": [
      {
        "morph": [
          {
            "t": "✗ Morgen {e:ich komme} …",
            "to": "✓ Morgen {v:komme} {n:ich} etwas später ins Büro.",
            "toAt": "one thing",
            "fx": "flip",
            "stamp": "✓"
          }
        ]
      }
    ]
  },
  "e27": {
    "title": "Partizip at the end",
    "items": [
      {
        "morph": [
          {
            "t": "✗ Ich habe {e:gegessen} schon drei Äpfel.",
            "to": "✓ Ich {v:habe} schon drei Äpfel {t:gegessen}.",
            "toAt": "belongs at the end",
            "fx": "flip",
            "stamp": "✓"
          }
        ]
      }
    ]
  },
  "e28": {
    "title": "Polite request",
    "items": [
      {
        "morph": [
          {
            "t": "✗ Sie schicken bitte einen Techniker vorbei.",
            "to": "✓ {v:Schicken} Sie bitte einen Techniker {t:vorbei}.",
            "toAt": "polite request",
            "fx": "flip",
            "stamp": "✓"
          }
        ]
      }
    ]
  },
  "e29": {
    "title": "Eselsbrücke",
    "items": [
      {
        "rows": [
          {
            "c": [
              "",
              "Eins – Verb – Mitte – Ende. · One – verb – middle – end."
            ],
            "at": "rhythm"
          },
          {
            "c": [
              "",
              "Das Subjekt klebt am Verb. · The subject sticks to the verb."
            ],
            "at": "sticks"
          }
        ]
      }
    ]
  },
  "e30": {
    "title": "Summary",
    "items": [
      {
        "rows": [
          {
            "c": [
              "1",
              "Position 2: Verb · Ende: zweiter Verbteil"
            ],
            "at": "One"
          },
          {
            "c": [
              "2",
              "Position 1: eine Sache · Subjekt am Verb · Komma nur nach Nebensatz"
            ],
            "at": "Two"
          },
          {
            "c": [
              "3",
              "sich: vor Nomen, nach Pronomen"
            ],
            "at": "Three"
          },
          {
            "c": [
              "4",
              "Vergleich nach hinten · Frage / Bitte: Verb vorn"
            ],
            "at": "four"
          }
        ]
      }
    ]
  },
  "e31": {
    "title": "Erst die Klammer suchen · find the bracket",
    "items": [
      {
        "strip": "e31_0",
        "steps": [
          {
            "at": "position two",
            "mark": "p1",
            "label": "Position 2",
            "clamp": false
          },
          {
            "at": "rest at the end",
            "mark": "p3",
            "label": "Ende",
            "clamp": true
          },
          {
            "at": "middle",
            "mark": "p2",
            "label": "Mitte"
          }
        ]
      }
    ]
  },
  "e32": {
    "title": "Keep practising",
    "items": [
      {
        "chips": [
          {
            "t": "Üben · Neu",
            "at": "Üben"
          },
          {
            "t": "Sprechen",
            "at": "Sprechen"
          }
        ]
      }
    ]
  },
  "e33": {
    "title": "Play along",
    "items": [
      {
        "chips": [
          {
            "t": "▶ Play along",
            "at": "Play along"
          }
        ]
      }
    ]
  }
};
const practice=[
  {
    "src": "p01",
    "cue": "Frau Huber is planning the spring. Build the sentence: we're planting the strawberries in April.",
    "react": [
      "r01",
      "r01b"
    ],
    "part": "order",
    "kind": "order",
    "tiles": [
      "Wir",
      "pflanzen",
      "im April die Erdbeeren",
      "ein"
    ],
    "roles": [
      "n",
      "v",
      "x",
      "t"
    ],
    "ok": [
      "Wir pflanzen im April die Erdbeeren ein"
    ],
    "end": "."
  },
  {
    "src": "p02",
    "cue": "Which sentence is right?",
    "react": [
      "r02"
    ],
    "part": "choice",
    "kind": "choice",
    "q": "Which sentence is right? ___",
    "options": [
      "Heute schneidet Lena die Hecke.",
      "Heute Lena schneidet die Hecke.",
      "Heute, schneidet Lena die Hecke."
    ],
    "right": 0,
    "why": {
      "1": "Look at the sentence bracket.",
      "2": "Look at the sentence bracket."
    }
  },
  {
    "src": "p03",
    "cue": "Rain is on its way. Finish the sentence: „Weil es gleich regnet, ___.“",
    "react": [
      "r03",
      "r03b"
    ],
    "part": "act",
    "kind": "choice",
    "q": "Rain is on its way. Finish the sentence: „Weil es gleich regnet, ___.“",
    "options": [
      "holen wir die Wäsche rein",
      "wir holen die Wäsche rein"
    ],
    "right": 0,
    "why": {
      "1": "Look at the sentence bracket."
    }
  },
  {
    "src": "p04",
    "cue": "Jonas is late. „Leider ___ wieder verspätet.“",
    "react": [
      "r04"
    ],
    "part": "choice",
    "kind": "choice",
    "q": "Jonas is late. „Leider ___ wieder verspätet.“",
    "options": [
      "hat er sich",
      "hat sich er"
    ],
    "right": 0,
    "why": {
      "1": "Look at the sentence bracket."
    }
  },
  {
    "src": "p05",
    "cue": "Jonas asks: „Bringst du am Montag den Kuchen mit?“ Answer with „Ja,“ and put the time in position 1.",
    "react": [
      "r05",
      "r05b"
    ],
    "part": "type",
    "kind": "type",
    "q": "Jonas asks: „Bringst du am Montag den Kuchen mit?“ Answer with „Ja,“ and put the time in position 1.",
    "ok": [
      "Ja, am Montag bringe ich den Kuchen mit",
      "Ja, am Montag bringe ich ihn mit"
    ],
    "end": ".",
    "hint": "Ja, am Montag bringe ich den Kuchen mit.",
    "chips": []
  },
  {
    "src": "p06",
    "cue": "Frau Huber asks Lena if she has already put the pegs away. Build the yes/no question.",
    "react": [
      "r06"
    ],
    "part": "order",
    "kind": "order",
    "tiles": [
      "Hast",
      "du",
      "die Wäscheklammern schon",
      "weggeräumt"
    ],
    "roles": [
      "v",
      "n",
      "x",
      "t"
    ],
    "ok": [
      "Hast du die Wäscheklammern schon weggeräumt"
    ],
    "end": "?",
    "q": "yn"
  },
  {
    "src": "p07",
    "cue": "Lena made a slip: „Ich habe gegossen schon die Tomaten.“ Write the sentence correctly.",
    "react": [
      "r07",
      "r07b"
    ],
    "part": "type",
    "kind": "type",
    "q": "Lena made a slip: „Ich habe gegossen schon die Tomaten.“ Write the sentence correctly.",
    "ok": [
      "Ich habe die Tomaten schon gegossen",
      "Ich habe schon die Tomaten gegossen"
    ],
    "end": ".",
    "hint": "Ich habe die Tomaten schon gegossen.",
    "chips": []
  },
  {
    "src": "p08",
    "cue": "The hens are heading for the gate. Frau Huber calls out: please shut the gate!",
    "react": [
      "r08",
      "r08b"
    ],
    "part": "act",
    "kind": "choice",
    "q": "The hens are heading for the gate. Frau Huber calls out: please shut the gate! ___",
    "options": [
      "Mach bitte das Tor zu!",
      "Zumach bitte das Tor!",
      "Mach zu bitte das Tor!"
    ],
    "right": 0,
    "why": {
      "1": "Look at the sentence bracket.",
      "2": "Look at the sentence bracket."
    }
  },
  {
    "src": "p09",
    "cue": "Move the comparison right to the end: „Der Kürbis ist dieses Jahr viel größer als im letzten Sommer geworden.“",
    "react": [
      "r09"
    ],
    "part": "type",
    "kind": "type",
    "q": "Move the comparison right to the end: „Der Kürbis ist dieses Jahr viel größer als im letzten Sommer geworden.“",
    "ok": [
      "Der Kürbis ist dieses Jahr viel größer geworden als im letzten Sommer"
    ],
    "end": ".",
    "hint": "Der Kürbis ist dieses Jahr viel größer geworden als im letzten Sommer.",
    "chips": []
  },
  {
    "src": "p10",
    "cue": "Jonas asks: „Kannst du nach dem Mittagessen die Wäsche abnehmen?“ Answer with „Ja,“ and put the time in position 1.",
    "react": [
      "r10",
      "r10b"
    ],
    "part": "type",
    "kind": "type",
    "q": "Jonas asks: „Kannst du nach dem Mittagessen die Wäsche abnehmen?“ Answer with „Ja,“ and put the time in position 1.",
    "ok": [
      "Ja, nach dem Mittagessen kann ich die Wäsche abnehmen",
      "Ja, nach dem Mittagessen kann ich sie abnehmen"
    ],
    "end": ".",
    "hint": "Ja, nach dem Mittagessen kann ich die Wäsche abnehmen.",
    "chips": []
  }
];
const T={lines,strips,boards,practice,acts:[
  "Washing day",
  "Two posts: position 2 and the end",
  "The basket: position 1",
  "At the garden gate: ja, nein, also",
  "The little word sich",
  "Behind the post: comparisons",
  "The verb up front",
  "Tips & typical mistakes",
  "Eselsbrücke",
  "Summary",
  "Bonus tip",
  "Keep practising"
],cue:{
  "e02": [
    "Look",
    "one part",
    "the other",
    "Everything else"
  ],
  "e05": [
    "position two"
  ],
  "e06": [
    "end"
  ],
  "e08": [
    "separable",
    "prefix"
  ],
  "e12": [
    "future",
    "Gewächshaus"
  ],
  "e13": [
    "question word"
  ],
  "e14": [
    "jumps in",
    "right behind"
  ],
  "e17": [
    "straight with the verb"
  ],
  "e18": [
    "What comes first"
  ],
  "e19": [
    "no comma",
    "A comma only"
  ],
  "e20": [
    "don't count",
    "again at position one"
  ],
  "e21": [
    "a noun",
    "a pronoun"
  ],
  "e22": [
    "after the end"
  ],
  "e26": [
    "one thing"
  ],
  "e27": [
    "belongs at the end"
  ],
  "e29": [
    "Eins",
    "Verb",
    "Mitte",
    "Ende",
    "sticks"
  ],
  "e33": [
    "wind",
    "Can you"
  ]
},hang:[
  [
    "Wir",
    "{v:pflanzen}",
    "im April die Erdbeeren",
    "{t:ein}"
  ],
  [
    "Heute",
    "{v:schneidet}",
    "Lena die Hecke",
    ""
  ],
  [
    "Weil es gleich regnet,",
    "{v:holen}",
    "wir die Wäsche",
    "{t:rein}"
  ],
  [
    "Leider",
    "{v:hat}",
    "er sich wieder",
    "{t:verspätet}"
  ],
  [
    "am Montag",
    "{v:bringe}",
    "ich den Kuchen",
    "{t:mit}"
  ],
  [
    "",
    "{v:Hast}",
    "du die Wäscheklammern schon",
    "{t:weggeräumt}"
  ],
  [
    "Ich",
    "{v:habe}",
    "die Tomaten schon",
    "{t:gegossen}"
  ],
  [
    "",
    "{v:Mach}",
    "bitte das Tor",
    "{t:zu}"
  ],
  [
    "Der Kürbis",
    "{v:ist}",
    "dieses Jahr viel größer",
    "{t:geworden}"
  ],
  [
    "nach dem Mittagessen",
    "{v:kann}",
    "ich die Wäsche",
    "{t:abnehmen}"
  ]
]};
const F=film(T);
const out={chapter:86,level:'B2',lang:'en',title:"The sentence bracket in main clauses",start:{title:"Washing day",text:"The sentence bracket in main clauses. Then help Frau Huber and Lena with the washing."},lines,strips,boards,acts:F.acts,practice:F.practice,
parts:{
  "order": "Tap the pieces in the right order.",
  "choice": "Tap the right answer.",
  "act": "Tap an answer and watch what happens.",
  "type": "Write the sentence."
},why:{
  "v_2": "The conjugated verb goes in position two.",
  "v_1": "The verb goes first.",
  "t_end": "The second verb part goes at the end.",
  "first": "Look at position one.",
  "mid": "Look at the middle again.",
  "type": "Check position one, the verb and the end.",
  "caps": "Check the capital letters."
}};
const v1=compileScene(out,'k86',staging({...STAGING,practice:F.practiceStage}));
fs.writeFileSync(here+'lines.json',JSON.stringify(v1,null,1)+'\n');
if(process.argv.includes('--record'))await record(here,v1);
report(v1);
