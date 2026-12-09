// k86 · de: exact reviewed script + language-specific boards and practice.
import fs from 'node:fs';
import { film, readScript, STAGING } from './staging.mjs';
import { compileScene, staging } from '../../../tools/scene-compile.mjs';
const here=new URL('.',import.meta.url).pathname;
const old=fs.existsSync(here+'lines.json')?JSON.parse(fs.readFileSync(here+'lines.json','utf8')):{lines:{}};
const md=fs.readFileSync(here+'../../films-b2c1/de/k86.md','utf8');
const lines={...readScript(md,'elisa'),...{
  "i01": {
    "who": "huber",
    "text": "Der Wind hat alles verweht. Hilfst du uns beim Aufhängen?"
  },
  "ok1": {
    "who": "huber",
    "text": "Genau, das passt."
  },
  "ok2": {
    "who": "lena",
    "text": "Klick, hält fest."
  },
  "ok3": {
    "who": "huber",
    "text": "Gut aufgehängt."
  },
  "fin": {
    "who": "huber",
    "text": "Alles hängt wieder. Danke für deine Hilfe. Jetzt gibt es Pflaumenkuchen."
  }
}};
for(const[id,l]of Object.entries(lines)){const p=old.lines[id];if(p&&p.text===l.text&&p.who===l.who&&p.audio)Object.assign(l,{audio:p.audio,hash:p.hash});}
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
    "title": "Die Satzklammer",
    "items": [
      {
        "strip": "e02_0",
        "steps": [
          {
            "at": "Ein Teil",
            "mark": "p1"
          },
          {
            "at": "der andere",
            "mark": "p3"
          },
          {
            "at": "Dazwischen",
            "clamp": true
          }
        ]
      },
      {
        "strip": "e02_1",
        "steps": [
          {
            "at": "Ein Teil",
            "mark": "p1"
          },
          {
            "at": "der andere",
            "mark": "p3"
          },
          {
            "at": "Dazwischen",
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
            "t": "Ich {v:habe} Ihre Nachricht {t:erhalten}.",
            "at": "E-Mail"
          },
          {
            "pic": "fahrplan",
            "t": "Der Zug {v:fährt} heute später {t:ab}.",
            "at": "Bahnsteig"
          },
          {
            "pic": "anrufen",
            "t": "{v:Kannst} du mich {t:abholen}?",
            "at": "Telefon"
          }
        ]
      }
    ]
  },
  "e04": {
    "title": "Warum?",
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
            "at": "Warum"
          }
        ]
      }
    ]
  },
  "e05": {
    "title": "Zwei Pfosten",
    "items": [
      {
        "chips": [
          {
            "t": "{v:Position 2}",
            "at": "Position 2"
          },
          {
            "t": "konjugiertes Verb"
          }
        ]
      }
    ]
  },
  "e06": {
    "title": "Das Ende",
    "items": [
      {
        "chips": [
          {
            "t": "{t:zweiter Verbteil}",
            "at": "Ende"
          }
        ]
      }
    ]
  },
  "e07": {
    "title": "Ende: leer",
    "items": [
      {
        "strip": "e07_0",
        "steps": [
          {
            "at": "nur ein Verb",
            "mark": "p1"
          }
        ]
      }
    ]
  },
  "e08": {
    "title": "Was wandert ans Ende?",
    "items": [
      {
        "chips": [
          {
            "t": "die Vorsilbe",
            "at": "Vorsilbe"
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
            "at": "Modalverb"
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
            "at": "Perfekt"
          }
        ]
      },
      {
        "strip": "e10_0",
        "steps": [
          {
            "at": "Socke",
            "mark": "p1",
            "clamp": true
          },
          {
            "at": "Socke",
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
            "at": "zusammen"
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
            "at": "Futur",
            "mark": "p1",
            "clamp": true
          },
          {
            "at": "Futur",
            "mark": "p3",
            "clamp": true
          }
        ]
      },
      {
        "strip": "e12_1",
        "steps": [
          {
            "at": "Konjunktiv",
            "mark": "p1",
            "clamp": true
          },
          {
            "at": "Konjunktiv",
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
            "at": "Subjekt",
            "mark": "p1"
          }
        ]
      },
      {
        "strip": "e13_1",
        "steps": [
          {
            "at": "Fragewort",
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
            "toAt": "direkt",
            "fx": "flip",
            "stamp": "✓"
          }
        ]
      }
    ]
  },
  "e15": {
    "title": "Subjekt direkt am Verb",
    "items": [
      {
        "strip": "e15_0",
        "steps": [
          {
            "at": "Antwort",
            "mark": "p1",
            "clamp": true
          },
          {
            "at": "Antwort",
            "mark": "p3",
            "clamp": true
          }
        ]
      }
    ]
  },
  "e16": {
    "title": "Position 1 = eine Sache",
    "items": [
      {
        "chips": [
          {
            "t": "Heute",
            "at": "ein Wort"
          },
          {
            "t": "Wie fast jeden Samstag",
            "at": "Wortgruppe"
          },
          {
            "t": "Wenn die Hecke fertig ist,",
            "at": "Nebensatz"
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
            "at": "direkt mit dem Verb",
            "mark": "p1"
          }
        ]
      }
    ]
  },
  "e18": {
    "title": "Fast alles darf nach vorn",
    "items": [
      {
        "rows": [
          {
            "c": [
              "",
              "Zeit · Ort · Grund · Objekt"
            ],
            "at": "Fast alles"
          },
          {
            "c": [
              "Gewicht",
              "Diese Socke {v:hast} du … {t:gesucht}."
            ],
            "at": "Was vorn steht"
          }
        ]
      }
    ]
  },
  "e19": {
    "title": "Kein Komma",
    "items": [
      {
        "rows": [
          {
            "c": [
              "✗",
              "Nach dem Mittagessen{e:,} backen wir."
            ],
            "at": "kein Komma"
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
            "at": "Ein Komma steht"
          }
        ]
      }
    ]
  },
  "e20": {
    "title": "Ja, zählt nicht",
    "items": [
      {
        "strip": "e20_0",
        "steps": [
          {
            "at": "zählen nicht mit",
            "mark": "p2",
            "clamp": true
          },
          {
            "at": "zählen nicht mit",
            "mark": "p4",
            "clamp": true
          }
        ]
      },
      {
        "chips": [
          {
            "t": "Position 1: am Montag",
            "at": "wieder bei Position 1"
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
            "at": "Nomen",
            "mark": "p1",
            "clamp": true
          },
          {
            "at": "Nomen",
            "mark": "p3",
            "clamp": true
          }
        ]
      },
      {
        "strip": "e21_1",
        "steps": [
          {
            "at": "Pronomen",
            "mark": "p1",
            "clamp": true
          },
          {
            "at": "Pronomen",
            "mark": "p3",
            "clamp": true
          }
        ]
      }
    ]
  },
  "e22": {
    "title": "Nach dem Ende",
    "items": [
      {
        "rows": [
          {
            "c": [
              "möglich",
              "Du {v:hast} mehr Äpfel als ich {t:gepflückt}."
            ],
            "at": "möglich"
          },
          {
            "c": [
              "oft besser",
              "Du {v:hast} mehr Äpfel {t:gepflückt} {e:als ich}."
            ],
            "at": "besser"
          }
        ]
      }
    ]
  },
  "e23b": {
    "title": "Nebensatz",
    "items": [
      {
        "rows": [
          {
            "c": [
              "",
              "…, dass Lena mehr Äpfel {t:gepflückt} {v:hat}"
            ],
            "at": "Nebensatz"
          },
          {
            "c": [
              "danach",
              "{e:als sie}."
            ],
            "at": "danach"
          }
        ]
      }
    ]
  },
  "e24": {
    "title": "Im Gespräch",
    "items": [
      {
        "strip": "e24_0",
        "steps": [
          {
            "at": "Gespräch",
            "mark": "p1",
            "clamp": true
          },
          {
            "at": "Gespräch",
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
    "title": "Verb vorn",
    "items": [
      {
        "rows": [
          {
            "c": [
              "Frage",
              "{v:Hast} du die Wäscheklammern {t:mitgebracht}?"
            ],
            "at": "Fragen"
          },
          {
            "c": [
              "Bitte",
              "{v:Mach} bitte das Tor {t:zu}!"
            ],
            "at": "Aufforderungen"
          },
          {
            "c": [
              "Sie",
              "{v:Rufen} Sie mich bitte morgen {t:an}."
            ],
            "at": "Sie"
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
            "toAt": "nur eine Sache",
            "fx": "flip",
            "stamp": "✓"
          }
        ]
      }
    ]
  },
  "e27": {
    "title": "Partizip am Ende",
    "items": [
      {
        "morph": [
          {
            "t": "✗ Ich habe {e:gegessen} schon drei Äpfel.",
            "to": "✓ Ich {v:habe} schon drei Äpfel {t:gegessen}.",
            "toAt": "Ende",
            "fx": "flip",
            "stamp": "✓"
          }
        ]
      }
    ]
  },
  "e28": {
    "title": "Höfliche Aufforderung",
    "items": [
      {
        "morph": [
          {
            "t": "✗ Sie schicken bitte einen Techniker vorbei.",
            "to": "✓ {v:Schicken} Sie bitte einen Techniker {t:vorbei}.",
            "toAt": "Aufforderung",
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
              "Eins – Verb – Mitte – Ende."
            ],
            "at": "Merksatz"
          },
          {
            "c": [
              "",
              "Das Subjekt klebt am Verb."
            ],
            "at": "klebt"
          }
        ]
      }
    ]
  },
  "e30": {
    "title": "Zusammenfassung",
    "items": [
      {
        "rows": [
          {
            "c": [
              "1",
              "Position 2: Verb · Ende: zweiter Verbteil"
            ],
            "at": "Erstens"
          },
          {
            "c": [
              "2",
              "Position 1: eine Sache · Subjekt am Verb · Komma nur nach Nebensatz"
            ],
            "at": "Zweitens"
          },
          {
            "c": [
              "3",
              "sich: vor Nomen, nach Pronomen"
            ],
            "at": "Drittens"
          },
          {
            "c": [
              "4",
              "Vergleich nach hinten · Frage / Bitte: Verb vorn"
            ],
            "at": "viertens"
          }
        ]
      }
    ]
  },
  "e31": {
    "title": "Erst die Klammer suchen",
    "items": [
      {
        "strip": "e31_0",
        "steps": [
          {
            "at": "Position 2",
            "mark": "p1",
            "label": "Position 2",
            "clamp": false
          },
          {
            "at": "Rest am Ende",
            "mark": "p3",
            "label": "Ende",
            "clamp": true
          },
          {
            "at": "Mitte",
            "mark": "p2",
            "label": "Mitte"
          }
        ]
      }
    ]
  },
  "e32": {
    "title": "So übst du weiter",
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
    "title": "Mitspielen",
    "items": [
      {
        "chips": [
          {
            "t": "▶ Mitspielen",
            "at": "Mitspielen"
          }
        ]
      }
    ]
  }
};
const practice=[
  {
    "src": "p01",
    "cue": "Frau Huber plant das Frühjahr. Bau den Satz.",
    "react": [
      "r01"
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
    "cue": "Welcher Satz ist richtig?",
    "react": [
      "r02"
    ],
    "part": "choice",
    "kind": "choice",
    "q": "Welcher Satz ist richtig? ___",
    "options": [
      "Heute schneidet Lena die Hecke.",
      "Heute Lena schneidet die Hecke.",
      "Heute, schneidet Lena die Hecke."
    ],
    "right": 0,
    "why": {
      "1": "Schau auf die Satzklammer.",
      "2": "Schau auf die Satzklammer."
    }
  },
  {
    "src": "p03",
    "cue": "„Weil es gleich regnet, ___.“",
    "react": [
      "r03"
    ],
    "part": "act",
    "kind": "choice",
    "q": "„Weil es gleich regnet, ___.“",
    "options": [
      "holen wir die Wäsche rein",
      "wir holen die Wäsche rein"
    ],
    "right": 0,
    "why": {
      "1": "Schau auf die Satzklammer."
    }
  },
  {
    "src": "p04",
    "cue": "Jonas kommt zu spät. „Leider ___ wieder verspätet.“",
    "react": [
      "r04"
    ],
    "part": "choice",
    "kind": "choice",
    "q": "Jonas kommt zu spät. „Leider ___ wieder verspätet.“",
    "options": [
      "hat er sich",
      "hat sich er"
    ],
    "right": 0,
    "why": {
      "1": "Schau auf die Satzklammer."
    }
  },
  {
    "src": "p05",
    "cue": "Jonas fragt: „Bringst du am Montag den Kuchen mit?“ Antworte mit „Ja,“ und der Zeit auf Position 1.",
    "react": [
      "r05"
    ],
    "part": "type",
    "kind": "type",
    "q": "Jonas fragt: „Bringst du am Montag den Kuchen mit?“ Antworte mit „Ja,“ und der Zeit auf Position 1.",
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
    "cue": "Frau Huber fragt Lena. Bau die Ja-Nein-Frage.",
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
    "cue": "Lena hat sich verschrieben: „Ich habe gegossen schon die Tomaten.“ Schreib den Satz richtig.",
    "react": [
      "r07"
    ],
    "part": "type",
    "kind": "type",
    "q": "Lena hat sich verschrieben: „Ich habe gegossen schon die Tomaten.“ Schreib den Satz richtig.",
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
    "cue": "Die Hühner laufen Richtung Tor. Frau Huber ruft:",
    "react": [
      "r08"
    ],
    "part": "act",
    "kind": "choice",
    "q": "Die Hühner laufen Richtung Tor. Frau Huber ruft: ___",
    "options": [
      "Mach bitte das Tor zu!",
      "Zumach bitte das Tor!",
      "Mach zu bitte das Tor!"
    ],
    "right": 0,
    "why": {
      "1": "Schau auf die Satzklammer.",
      "2": "Schau auf die Satzklammer."
    }
  },
  {
    "src": "p09",
    "cue": "Stell den Vergleich ganz ans Ende: „Der Kürbis ist dieses Jahr viel größer als im letzten Sommer geworden.“",
    "react": [
      "r09"
    ],
    "part": "type",
    "kind": "type",
    "q": "Stell den Vergleich ganz ans Ende: „Der Kürbis ist dieses Jahr viel größer als im letzten Sommer geworden.“",
    "ok": [
      "Der Kürbis ist dieses Jahr viel größer geworden als im letzten Sommer"
    ],
    "end": ".",
    "hint": "Der Kürbis ist dieses Jahr viel größer geworden als im letzten Sommer.",
    "chips": []
  },
  {
    "src": "p10",
    "cue": "Jonas fragt: „Kannst du nach dem Mittagessen die Wäsche abnehmen?“ Antworte mit „Ja,“ und der Zeit auf Position 1.",
    "react": [
      "r10"
    ],
    "part": "type",
    "kind": "type",
    "q": "Jonas fragt: „Kannst du nach dem Mittagessen die Wäsche abnehmen?“ Antworte mit „Ja,“ und der Zeit auf Position 1.",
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
  "Wäschetag",
  "Zwei Pfosten: Position 2 und das Ende",
  "Der Korb: Position 1",
  "Vor dem Gartentor: ja, nein, also",
  "Das kleine sich",
  "Hinter dem Pfosten: Vergleiche",
  "Das Verb ganz vorn",
  "Tipps & typische Fehler",
  "Eselsbrücke",
  "Zusammenfassung",
  "Bonus-Tipp",
  "So übst du weiter"
],cue:{
  "e02": [
    "Schau dir",
    "Ein Teil",
    "der andere",
    "Dazwischen"
  ],
  "e05": [
    "Position 2"
  ],
  "e06": [
    "Ende"
  ],
  "e08": [
    "trennbaren",
    "Vorsilbe"
  ],
  "e12": [
    "Futur",
    "Gewächshaus"
  ],
  "e13": [
    "Fragewort"
  ],
  "e14": [
    "Springt",
    "direkt"
  ],
  "e17": [
    "direkt mit dem Verb"
  ],
  "e18": [
    "Was vorn steht"
  ],
  "e19": [
    "kein Komma",
    "Ein Komma steht"
  ],
  "e20": [
    "zählen nicht mit",
    "wieder bei Position 1"
  ],
  "e21": [
    "Nomen",
    "Pronomen"
  ],
  "e22": [
    "hinter"
  ],
  "e26": [
    "nur eine Sache"
  ],
  "e27": [
    "Ende"
  ],
  "e29": [
    "Eins",
    "Verb",
    "Mitte",
    "Ende",
    "klebt"
  ],
  "e33": [
    "Wind",
    "Hilfst"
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
const out={chapter:86,level:'B2',lang:'de',title:"Die Satzklammer im Hauptsatz",start:{title:"Wäschetag",text:"Die Satzklammer im Hauptsatz. Danach hilfst du Frau Huber und Lena mit ihrer Wäsche."},lines,strips,boards,acts:F.acts,practice:F.practice,
parts:{
  "order": "Tippe die Teile in der richtigen Reihenfolge an.",
  "choice": "Tippe die passende Antwort an.",
  "act": "Tippe an und schau, was passiert.",
  "type": "Schreib den Satz."
},why:{
  "v_2": "Das konjugierte Verb steht auf Position 2.",
  "v_1": "Das Verb steht ganz vorn.",
  "t_end": "Der zweite Verbteil steht am Ende.",
  "first": "Schau auf Position 1.",
  "mid": "Schau noch einmal auf die Mitte.",
  "type": "Prüfe Position 1, Verb und Ende.",
  "caps": "Prüfe die Großschreibung."
}};
const v1=compileScene(out,'k86',staging({...STAGING,practice:F.practiceStage}));
fs.writeFileSync(here+'lines.json',JSON.stringify(v1,null,1)+'\n');
console.log(Object.keys(lines).length,'lines',F.acts.length,'acts');
