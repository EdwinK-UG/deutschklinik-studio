/* Kapitel 65 (C1). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 465,
 "level": "C1",
 "group": "Nebensätze",
 "title": "Förmliche Bedingungen und Kontraste: sofern, sollte …, wohingegen",
 "kicker": "Sollte es brennen, bleib ruhig.",
 "intro": "In Anleitungen, Verträgen und Berichten klingen Bedingungen oft förmlicher: sofern, vorausgesetzt, dass, gesetzt den Fall, dass – oder ganz ohne Konnektor mit dem Verb am Satzanfang. Für Gegensätze steht in Texten gern wohingegen.",
 "hero": "Sollte der Rauchmelder piepen, verlassen Sie bitte sofort die Wohnung.",
 "scene": {
  "kind": "conditional",
  "bubble": "*Sollte* es *regnen*, bleiben wir drinnen.",
  "label": "Bedingung ohne Konnektor",
  "alt": "Ein Weg, der sich an einer Abzweigung teilt."
 },
 "understand": [
  {
   "type": "grid",
   "title": "Bedingungen in gehobener Sprache",
   "head": [
    "Konnektor",
    "Gebrauch",
    "Beispiel"
   ],
   "rows": [
    [
     "sofern",
     "gehoben; = wenn, soweit",
     "{e:Sofern} keine Einwände {v:bestehen}, beginnen wir um neun."
    ],
    [
     "vorausgesetzt, dass",
     "die Bedingung muss erfüllt sein",
     "{e:Vorausgesetzt, dass} das Wetter {v:hält}, startet der Ballon um sieben."
    ],
    [
     "gesetzt den Fall, dass",
     "man nimmt einen möglichen Fall an",
     "{e:Gesetzt den Fall, dass} der Strom {v:ausfällt}, springt der Generator an."
    ],
    [
     "wenn / falls",
     "neutral (B2-Grundlage)",
     "{e:Falls} Sie Fragen {v:haben}, rufen Sie uns an."
    ]
   ],
   "foot": "Diese Formen begegnen dir vor allem in Verträgen, Anleitungen, Hausordnungen und Fachtexten. Im Gespräch sind wenn und falls viel häufiger.",
   "scene": {
    "kind": "conditional",
    "bubble": "*Sofern* keine Einwände *bestehen*, …",
    "label": "gehobene Bedingung",
    "alt": "Ein Weg mit Abzweigung."
   }
  },
  {
   "type": "grid",
   "title": "Der uneingeleitete Konditionalsatz",
   "head": [
    "mit Konnektor",
    "ohne Konnektor"
   ],
   "rows": [
    [
     "Wenn der Akku leer ist, leuchtet die Lampe rot.",
     "{v:Ist} der Akku leer, (dann) leuchtet die Lampe rot."
    ],
    [
     "Falls der Akku leer ist, …",
     "{v:Sollte} der Akku leer {t:sein}, (dann) leuchtet die Lampe rot."
    ],
    [
     "Wenn das Gerät heruntergefallen ist, …",
     "{v:Sollte} das Gerät heruntergefallen {t:sein}, … / {v:Ist} das Gerät heruntergefallen, …"
    ]
   ],
   "foot": "Das konjugierte Verb steht auf Position 1, und der Bedingungssatz muss vor dem Hauptsatz stehen. sollte macht die Bedingung etwas unwahrscheinlicher und ist typisch für schriftliche Hinweise; im Gespräch kommt die Form selten vor. Auch konzessive Bedingungen (selbst wenn) lassen sich so formulieren; dann hilft oft auch oder trotzdem im Hauptsatz.",
   "scene": {
    "kind": "clause-compare",
    "bubble": "*Sollte* der Akku leer *sein*, …",
    "label": "Verb auf Position 1",
    "alt": "Satzbausteine mit dem Verb vorn.",
    "tokens": [
     "sollte",
     "der Akku",
     "leer",
     "sein"
    ]
   }
  },
  {
   "type": "cards",
   "title": "Gegensätze: drei Stellungen",
   "items": [
    {
     "t": "während vorn",
     "k": "ac",
     "ex": "{e:Während} der Norden {v:trocknet}, regnet es im Süden."
    },
    {
     "t": "während hinten",
     "k": "ac",
     "ex": "Der Norden trocknet, {e:während} es im Süden {v:regnet}."
    },
    {
     "t": "wohingegen hinten",
     "k": "d",
     "ex": "Der Norden trocknet, {e:wohingegen} es im Süden {v:regnet}."
    }
   ],
   "foot": "wohingegen ist ein weiterführender Nebensatz: Er kann nie vor dem Hauptsatz stehen. Statt wohingegen kannst du stets einen eigenen Hauptsatz mit dagegen bilden: Der Norden trocknet. Im Süden {e:dagegen} regnet es."
  },
  {
   "type": "merk",
   "text": "{e:sofern} · {e:vorausgesetzt, dass} · {e:gesetzt den Fall, dass} = förmliche Bedingungen. {v:Sollte} / {v:Ist} … am Anfang = Bedingung ohne Konnektor, immer vor dem Hauptsatz. {e:wohingegen} = nur hinten, = dagegen."
  }
 ],
 "examples": [
  "{e:Sofern} Sie nichts anderes {v:wünschen}, schicken wir die Ware per Post.",
  "{v:Sollte} der Zug Verspätung {t:haben}, warte ich am Gleis.",
  "Selin liebt die Berge, {e:wohingegen} ihr Freund lieber am Meer {v:liegt}."
 ],
 "exercises": [
  {
   "id": "ga65-u4a",
   "type": "type",
   "title": "Brandschutz zu Hause: Bedingungen verbinden",
   "instr": "Schreibe Konditionalsätze mit dem Konnektor in Klammern. Der erste Satz wird zum Nebensatz und steht vorn.",
   "commas": true,
   "source": {
    "chapter": 65,
    "exercise": "4a"
   },
   "items": [
    {
     "q": "Man hat keinen Rauchmelder in der Wohnung. Ein Brand kann nachts leicht zu spät bemerkt werden. (wenn)",
     "pre": "",
     "end": ".",
     "ok": [
      "Wenn man keinen Rauchmelder in der Wohnung hat, dann kann ein Brand nachts leicht zu spät bemerkt werden",
      "Wenn man keinen Rauchmelder in der Wohnung hat, kann ein Brand nachts leicht zu spät bemerkt werden",
      "Wenn man keinen Rauchmelder in der Wohnung hat, so kann ein Brand nachts leicht zu spät bemerkt werden"
     ]
    },
    {
     "q": "Man lässt Kerzen unbeaufsichtigt brennen. Vorhänge können schnell Feuer fangen. (falls)",
     "pre": "",
     "end": ".",
     "ok": [
      "Falls man Kerzen unbeaufsichtigt brennen lässt, dann können Vorhänge schnell Feuer fangen",
      "Falls man Kerzen unbeaufsichtigt brennen lässt, können Vorhänge schnell Feuer fangen",
      "Falls man Kerzen unbeaufsichtigt brennen lässt, so können Vorhänge schnell Feuer fangen"
     ]
    },
    {
     "q": "In der Pfanne brennt Fett. Man muss es mit einem Deckel ersticken. (gesetzt den Fall, dass)",
     "pre": "",
     "end": ".",
     "ok": [
      "Gesetzt den Fall, dass in der Pfanne Fett brennt, dann muss man es mit einem Deckel ersticken",
      "Gesetzt den Fall, dass in der Pfanne Fett brennt, muss man es mit einem Deckel ersticken",
      "Gesetzt den Fall, dass Fett in der Pfanne brennt, muss man es mit einem Deckel ersticken",
      "Gesetzt den Fall, dass Fett in der Pfanne brennt, dann muss man es mit einem Deckel ersticken",
      "Gesetzt den Fall, dass in der Pfanne Fett brennt, so muss man es mit einem Deckel ersticken",
      "Gesetzt den Fall, dass Fett in der Pfanne brennt, so muss man es mit einem Deckel ersticken"
     ]
    },
    {
     "q": "Man hat einen Feuerlöscher in der Küche aufgehängt. Man hat keinen vollständigen Schutz. (selbst wenn)",
     "pre": "",
     "end": ".",
     "ok": [
      "Selbst wenn man einen Feuerlöscher in der Küche aufgehängt hat, hat man keinen vollständigen Schutz",
      "Selbst wenn man einen Feuerlöscher in der Küche aufgehängt hat, hat man trotzdem keinen vollständigen Schutz"
     ]
    },
    {
     "q": "Man lässt keine Geräte unnötig im Bereitschaftsmodus. Die Gefahr, dass ein Kabel überhitzt, ist geringer. (sofern)",
     "pre": "",
     "end": ".",
     "ok": [
      "Sofern man keine Geräte unnötig im Bereitschaftsmodus lässt, ist die Gefahr, dass ein Kabel überhitzt, geringer"
     ]
    }
   ]
  },
  {
   "id": "ga65-u4b",
   "type": "type",
   "title": "Brandschutz: dieselben Bedingungen ohne Konnektor",
   "instr": "Formuliere die Sätze als uneingeleitete Konditionalsätze: entweder mit sollte oder mit dem Verb auf Position 1.",
   "commas": true,
   "source": {
    "chapter": 65,
    "exercise": "4b"
   },
   "items": [
    {
     "q": "Wenn man keinen Rauchmelder in der Wohnung hat, kann ein Brand nachts leicht zu spät bemerkt werden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Sollte man keinen Rauchmelder in der Wohnung haben, dann kann ein Brand nachts leicht zu spät bemerkt werden",
      "Sollte man keinen Rauchmelder in der Wohnung haben, kann ein Brand nachts leicht zu spät bemerkt werden",
      "Hat man keinen Rauchmelder in der Wohnung, dann kann ein Brand nachts leicht zu spät bemerkt werden",
      "Hat man keinen Rauchmelder in der Wohnung, kann ein Brand nachts leicht zu spät bemerkt werden",
      "Sollte man keinen Rauchmelder in der Wohnung haben, so kann ein Brand nachts leicht zu spät bemerkt werden",
      "Hat man keinen Rauchmelder in der Wohnung, so kann ein Brand nachts leicht zu spät bemerkt werden"
     ]
    },
    {
     "q": "Falls man Kerzen unbeaufsichtigt brennen lässt, können Vorhänge schnell Feuer fangen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Sollte man Kerzen unbeaufsichtigt brennen lassen, dann können Vorhänge schnell Feuer fangen",
      "Sollte man Kerzen unbeaufsichtigt brennen lassen, können Vorhänge schnell Feuer fangen",
      "Lässt man Kerzen unbeaufsichtigt brennen, dann können Vorhänge schnell Feuer fangen",
      "Lässt man Kerzen unbeaufsichtigt brennen, können Vorhänge schnell Feuer fangen",
      "Sollte man Kerzen unbeaufsichtigt brennen lassen, so können Vorhänge schnell Feuer fangen",
      "Lässt man Kerzen unbeaufsichtigt brennen, so können Vorhänge schnell Feuer fangen"
     ]
    },
    {
     "q": "Gesetzt den Fall, dass in der Pfanne Fett brennt, muss man es mit einem Deckel ersticken.",
     "pre": "",
     "end": ".",
     "ok": [
      "Sollte in der Pfanne Fett brennen, dann muss man es mit einem Deckel ersticken",
      "Sollte in der Pfanne Fett brennen, muss man es mit einem Deckel ersticken",
      "Brennt in der Pfanne Fett, dann muss man es mit einem Deckel ersticken",
      "Brennt in der Pfanne Fett, muss man es mit einem Deckel ersticken",
      "Sollte Fett in der Pfanne brennen, muss man es mit einem Deckel ersticken",
      "Sollte Fett in der Pfanne brennen, dann muss man es mit einem Deckel ersticken",
      "Brennt Fett in der Pfanne, muss man es mit einem Deckel ersticken",
      "Brennt Fett in der Pfanne, dann muss man es mit einem Deckel ersticken",
      "Sollte in der Pfanne Fett brennen, so muss man es mit einem Deckel ersticken",
      "Brennt in der Pfanne Fett, so muss man es mit einem Deckel ersticken",
      "Sollte Fett in der Pfanne brennen, so muss man es mit einem Deckel ersticken",
      "Brennt Fett in der Pfanne, so muss man es mit einem Deckel ersticken"
     ]
    },
    {
     "q": "Selbst wenn man einen Feuerlöscher in der Küche aufgehängt hat, hat man keinen vollständigen Schutz. (Setze trotzdem in den Hauptsatz.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Sollte man einen Feuerlöscher in der Küche aufgehängt haben, hat man trotzdem keinen vollständigen Schutz",
      "Sollte man einen Feuerlöscher in der Küche aufgehängt haben, so hat man trotzdem keinen vollständigen Schutz",
      "Sollte man auch einen Feuerlöscher in der Küche aufgehängt haben, hat man trotzdem keinen vollständigen Schutz",
      "Sollte man auch einen Feuerlöscher in der Küche aufgehängt haben, so hat man trotzdem keinen vollständigen Schutz",
      "Hat man einen Feuerlöscher in der Küche aufgehängt, hat man trotzdem keinen vollständigen Schutz",
      "Hat man einen Feuerlöscher in der Küche aufgehängt, so hat man trotzdem keinen vollständigen Schutz",
      "Hat man auch einen Feuerlöscher in der Küche aufgehängt, hat man trotzdem keinen vollständigen Schutz",
      "Hat man auch einen Feuerlöscher in der Küche aufgehängt, so hat man trotzdem keinen vollständigen Schutz"
     ]
    },
    {
     "q": "Sofern man keine Geräte unnötig im Bereitschaftsmodus lässt, ist die Gefahr, dass ein Kabel überhitzt, geringer.",
     "pre": "",
     "end": ".",
     "ok": [
      "Sollte man keine Geräte unnötig im Bereitschaftsmodus lassen, dann ist die Gefahr, dass ein Kabel überhitzt, geringer",
      "Sollte man keine Geräte unnötig im Bereitschaftsmodus lassen, ist die Gefahr, dass ein Kabel überhitzt, geringer",
      "Lässt man keine Geräte unnötig im Bereitschaftsmodus, dann ist die Gefahr, dass ein Kabel überhitzt, geringer",
      "Lässt man keine Geräte unnötig im Bereitschaftsmodus, ist die Gefahr, dass ein Kabel überhitzt, geringer",
      "Sollte man keine Geräte unnötig im Bereitschaftsmodus lassen, so ist die Gefahr, dass ein Kabel überhitzt, geringer",
      "Lässt man keine Geräte unnötig im Bereitschaftsmodus, so ist die Gefahr, dass ein Kabel überhitzt, geringer"
     ]
    }
   ]
  },
  {
   "id": "ga65-u5-1",
   "type": "type",
   "title": "Gewohnheiten im Vergleich · 1",
   "instr": "Formuliere den Gegensatz auf die angegebene Weise.",
   "commas": true,
   "source": {
    "chapter": 65,
    "exercise": "5-1"
   },
   "items": [
    {
     "q": "Viele Jugendliche hören Musik über Streamingdienste. Ältere Menschen kaufen noch häufiger CDs. (Beginne mit Während.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Während viele Jugendliche Musik über Streamingdienste hören, kaufen ältere Menschen noch häufiger CDs"
     ]
    },
    {
     "q": "Viele Jugendliche hören Musik über Streamingdienste. Ältere Menschen kaufen noch häufiger CDs. (Beginne mit dem ersten Satz, dann während.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Viele Jugendliche hören Musik über Streamingdienste, während ältere Menschen noch häufiger CDs kaufen"
     ]
    },
    {
     "q": "Viele Jugendliche hören Musik über Streamingdienste. Ältere Menschen kaufen noch häufiger CDs. (Beginne mit dem ersten Satz, dann wohingegen.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Viele Jugendliche hören Musik über Streamingdienste, wohingegen ältere Menschen noch häufiger CDs kaufen"
     ]
    }
   ]
  },
  {
   "id": "ga65-u5-2",
   "type": "type",
   "title": "Gewohnheiten im Vergleich · 2",
   "instr": "Formuliere den Gegensatz auf die angegebene Weise. Die Zahlen darfst du als Ziffern schreiben.",
   "commas": true,
   "source": {
    "chapter": 65,
    "exercise": "5-2"
   },
   "items": [
    {
     "q": "Im Jahr 2005 fuhren etwa 12 Prozent der Pendler mit dem Rad zur Arbeit. Heute sind es bereits rund 30 Prozent. (Beginne mit Während.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Während im Jahr 2005 etwa 12 Prozent der Pendler mit dem Rad zur Arbeit fuhren, sind es heute bereits rund 30 Prozent",
      "Während im Jahr 2005 etwa 12 Prozent der Pendler mit dem Rad zur Arbeit fuhren, sind es heute bereits rund dreißig Prozent",
      "Während im Jahr 2005 etwa zwölf Prozent der Pendler mit dem Rad zur Arbeit fuhren, sind es heute bereits rund 30 Prozent",
      "Während im Jahr 2005 etwa zwölf Prozent der Pendler mit dem Rad zur Arbeit fuhren, sind es heute bereits rund dreißig Prozent",
      "Während etwa 12 Prozent der Pendler im Jahr 2005 mit dem Rad zur Arbeit fuhren, sind es heute bereits rund 30 Prozent",
      "Während etwa 12 Prozent der Pendler im Jahr 2005 mit dem Rad zur Arbeit fuhren, sind es heute bereits rund dreißig Prozent",
      "Während etwa zwölf Prozent der Pendler im Jahr 2005 mit dem Rad zur Arbeit fuhren, sind es heute bereits rund 30 Prozent",
      "Während etwa zwölf Prozent der Pendler im Jahr 2005 mit dem Rad zur Arbeit fuhren, sind es heute bereits rund dreißig Prozent"
     ]
    },
    {
     "q": "Im Jahr 2005 fuhren etwa 12 Prozent der Pendler mit dem Rad zur Arbeit. Heute sind es bereits rund 30 Prozent. (Beginne mit dem ersten Satz, dann während.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Jahr 2005 fuhren etwa 12 Prozent der Pendler mit dem Rad zur Arbeit, während es heute bereits rund 30 Prozent sind",
      "Im Jahr 2005 fuhren etwa 12 Prozent der Pendler mit dem Rad zur Arbeit, während es heute bereits rund dreißig Prozent sind",
      "Im Jahr 2005 fuhren etwa zwölf Prozent der Pendler mit dem Rad zur Arbeit, während es heute bereits rund 30 Prozent sind",
      "Im Jahr 2005 fuhren etwa zwölf Prozent der Pendler mit dem Rad zur Arbeit, während es heute bereits rund dreißig Prozent sind"
     ]
    },
    {
     "q": "Im Jahr 2005 fuhren etwa 12 Prozent der Pendler mit dem Rad zur Arbeit. Heute sind es bereits rund 30 Prozent. (Beginne mit dem ersten Satz, dann wohingegen.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Im Jahr 2005 fuhren etwa 12 Prozent der Pendler mit dem Rad zur Arbeit, wohingegen es heute bereits rund 30 Prozent sind",
      "Im Jahr 2005 fuhren etwa 12 Prozent der Pendler mit dem Rad zur Arbeit, wohingegen es heute bereits rund dreißig Prozent sind",
      "Im Jahr 2005 fuhren etwa zwölf Prozent der Pendler mit dem Rad zur Arbeit, wohingegen es heute bereits rund 30 Prozent sind",
      "Im Jahr 2005 fuhren etwa zwölf Prozent der Pendler mit dem Rad zur Arbeit, wohingegen es heute bereits rund dreißig Prozent sind"
     ]
    }
   ]
  },
  {
   "id": "ga65-u5-3",
   "type": "type",
   "title": "Gewohnheiten im Vergleich · 3",
   "instr": "Formuliere den Gegensatz auf die angegebene Weise. Im Nebensatz wird aus Kochbücher kaufen sie: sie Kochbücher … kaufen.",
   "commas": true,
   "source": {
    "chapter": 65,
    "exercise": "5-3"
   },
   "items": [
    {
     "q": "Viele Menschen lesen Romane gern auf dem E-Reader. Kochbücher kaufen sie lieber auf Papier. (Beginne mit Während.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Während viele Menschen Romane gern auf dem E-Reader lesen, kaufen sie Kochbücher lieber auf Papier"
     ]
    },
    {
     "q": "Viele Menschen lesen Romane gern auf dem E-Reader. Kochbücher kaufen sie lieber auf Papier. (Beginne mit dem ersten Satz, dann während.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Viele Menschen lesen Romane gern auf dem E-Reader, während sie Kochbücher lieber auf Papier kaufen"
     ]
    },
    {
     "q": "Viele Menschen lesen Romane gern auf dem E-Reader. Kochbücher kaufen sie lieber auf Papier. (Beginne mit dem ersten Satz, dann wohingegen.)",
     "pre": "",
     "end": ".",
     "ok": [
      "Viele Menschen lesen Romane gern auf dem E-Reader, wohingegen sie Kochbücher lieber auf Papier kaufen"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Förmlich formulieren",
  "intro": "Formuliere die Bedingung oder den Gegensatz wie angegeben.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "battery-low",
      "Der Akku ist leer."
     ],
     [
      "x",
      "lightbulb",
      "Die Lampe leuchtet rot."
     ],
     [
      "e",
      "",
      "Verb auf Position 1"
     ]
    ],
    "say": "{v:Ist} der Akku leer, {v:leuchtet} die Lampe rot."
   },
   {
    "cue": [
     [
      "x",
      "train-front",
      "Der Zug hat Verspätung."
     ],
     [
      "x",
      "phone",
      "Rufen Sie uns an."
     ],
     [
      "e",
      "",
      "sollte"
     ]
    ],
    "say": "{v:Sollte} der Zug Verspätung {t:haben}, rufen Sie uns an."
   },
   {
    "cue": [
     [
      "x",
      "file-check",
      "Es gibt keine Einwände."
     ],
     [
      "x",
      "play",
      "Wir beginnen pünktlich."
     ],
     [
      "e",
      "",
      "sofern"
     ]
    ],
    "say": "{e:Sofern} es keine Einwände {v:gibt}, {v:beginnen} wir pünktlich."
   },
   {
    "cue": [
     [
      "x",
      "cloud-sun",
      "Das Wetter hält."
     ],
     [
      "x",
      "mountain",
      "Wir steigen auf den Gipfel."
     ],
     [
      "e",
      "",
      "vorausgesetzt, dass"
     ]
    ],
    "say": "{e:Vorausgesetzt, dass} das Wetter {v:hält}, {v:steigen} wir auf den Gipfel."
   },
   {
    "cue": [
     [
      "x",
      "zap-off",
      "Der Strom fällt aus."
     ],
     [
      "x",
      "flashlight",
      "Nimm die Taschenlampe."
     ],
     [
      "e",
      "",
      "gesetzt den Fall, dass"
     ]
    ],
    "say": "{e:Gesetzt den Fall, dass} der Strom {v:ausfällt}, nimm die Taschenlampe."
   },
   {
    "cue": [
     [
      "x",
      "mountain-snow",
      "Selin liebt die Berge."
     ],
     [
      "x",
      "waves",
      "Ihr Freund liegt lieber am Meer."
     ],
     [
      "e",
      "",
      "wohingegen"
     ]
    ],
    "say": "Selin liebt die Berge, {e:wohingegen} ihr Freund lieber am Meer {v:liegt}."
   }
  ]
 },
 "source": {
  "chapter": 65,
  "partners": []
 },
 "exercisePaging": true
});
