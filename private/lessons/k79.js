/* Kapitel 79 (B1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 79,
 "level": "B1",
 "group": "Nebensätze und Infinitive",
 "title": "Ziele ausdrücken: um … zu und damit",
 "kicker": "Wozu machst du das?",
 "intro": "Mit um … zu und damit sagst du, welches Ziel eine Handlung hat. Die Frage dazu heißt wozu? Ob du um … zu oder damit nimmst, hängt vom Subjekt ab.",
 "hero": "Ich lerne Deutsch, {e:um} in Berlin {t:zu studieren}.",
 "lemmas": {
  "um": "um",
  "damit": "damit",
  "studieren": "studieren",
  "wozu": "wozu",
  "zu": "zu"
 },
 "understand": [
  {
   "type": "cards",
   "title": "Wozu? – Das Ziel",
   "min": "15rem",
   "items": [
    {
     "t": "um … zu",
     "k": "ac",
     "icon": "target",
     "s": "Ziel der Person im Hauptsatz",
     "p": "Kein eigenes Subjekt. Am Ende steht <b>zu + Infinitiv</b>.",
     "ex": "Ich fahre mit dem Rad zur Arbeit, {e:um} fit {t:zu bleiben}."
    },
    {
     "t": "damit",
     "k": "d",
     "icon": "users",
     "s": "Ziel – oft für eine andere Person",
     "p": "Ein Nebensatz mit <b>eigenem Subjekt</b>. Das konjugierte Verb steht am Ende.",
     "ex": "Ich fahre mit dem Rad zur Arbeit, {e:damit} meine Kinder saubere Luft {v:haben}."
    }
   ],
   "foot": "Frage: <b>Wozu</b> fährst du mit dem Rad? – Antwort mit um … zu oder damit."
  },
  {
   "type": "grid",
   "title": "So sind die Sätze gebaut",
   "head": [
    "Hauptsatz",
    "Konnektor",
    "Subjekt",
    "Mitte",
    "Ende"
   ],
   "label": false,
   "rows": [
    [
     "Ich fahre mit dem Rad,",
     "{e:um}",
     "—",
     "fit",
     "{t:zu bleiben}."
    ],
    [
     "Ich fahre mit dem Rad,",
     "{e:damit}",
     "meine Kinder",
     "saubere Luft",
     "{v:haben}."
    ],
    [
     "Ich fahre mit dem Rad,",
     "{e:damit}",
     "ich",
     "fit",
     "{v:bleibe}."
    ]
   ],
   "foot": "Im um … zu-Satz ist die Subjekt-Spalte leer: Das Subjekt aus dem Hauptsatz (ich) gilt automatisch auch hier."
  },
  {
   "type": "cards",
   "title": "Ein Subjekt oder zwei?",
   "min": "15rem",
   "items": [
    {
     "t": "Zwei verschiedene Subjekte",
     "k": "d",
     "s": "→ nur damit",
     "p": "{n:Ich} spreche langsam. {n:Du} sollst mich verstehen.",
     "ex": "Ich spreche langsam, {e:damit} du mich {v:verstehst}."
    },
    {
     "t": "Ein Subjekt",
     "k": "ac",
     "s": "→ um … zu (oder damit)",
     "p": "{n:Ich} spare. {n:Ich} möchte ein Rad kaufen.",
     "ex": "Ich spare, {e:um} ein Rad {t:zu kaufen}. / Ich spare, {e:damit} ich ein Rad {v:kaufe}."
    }
   ],
   "foot": "Bei einem Subjekt sind beide richtig, aber <b>um … zu</b> ist kürzer und klingt besser. Bei zwei Subjekten geht um … zu nie."
  },
  {
   "type": "grid",
   "title": "Modalverben verschwinden",
   "head": [
    "Zwei Sätze",
    "Ein Satz mit Ziel"
   ],
   "label": false,
   "rows": [
    [
     "Ich spare. Ich {v:möchte} ein Rad kaufen.",
     "Ich spare, {e:um} ein Rad {t:zu kaufen}."
    ],
    [
     "Er trainiert. Er {v:will} gewinnen.",
     "Er trainiert, {e:um} {t:zu gewinnen}. / …, {e:damit} er {v:gewinnt}."
    ],
    [
     "Ich rede langsam. Du {v:sollst} mich verstehen.",
     "Ich rede langsam, {e:damit} du mich {v:verstehst}."
    ],
    [
     "Wir packen heute. Wir {v:können} morgen früh losfahren.",
     "Wir packen heute, {e:damit} wir morgen früh losfahren {v:können}."
    ]
   ],
   "foot": "Das Ziel steckt schon in um … zu und damit. Darum fallen <b>möchten</b> und <b>wollen</b> bei um … zu weg und <b>sollen, wollen, möchten</b> bei damit. <b>können</b> bleibt: …, damit wir losfahren können / …, um losfahren zu können."
  },
  {
   "type": "merk",
   "text": "1 Subjekt → {e:um} … {t:zu} + Infinitiv. 2 Subjekte → {e:damit} + Nebensatz mit {v:Verb} am Ende."
  },
  {
   "type": "slots",
   "title": "Der Zielsatz kann auch vorne stehen",
   "rows": [
    [
     [
      "Ich stehe früh auf,",
      "x",
      "Hauptsatz"
     ],
     [
      "um",
      "q",
      "Konnektor"
     ],
     [
      "den Zug",
      "x",
      ""
     ],
     [
      "zu erreichen",
      "vt",
      "zu + Infinitiv"
     ]
    ],
    [
     [
      "Um den Zug zu erreichen,",
      "q",
      "Position 1"
     ],
     [
      "stehe",
      "v",
      "Position 2"
     ],
     [
      "ich früh",
      "x",
      ""
     ],
     [
      "auf",
      "vt",
      "Verbteil"
     ]
    ]
   ],
   "note": "Steht der um … zu- oder damit-Satz vorne, beginnt der Hauptsatz mit dem konjugierten Verb. Vor bzw. nach dem Zielsatz steht ein Komma."
  },
  {
   "type": "note",
   "title": "zu bei trennbaren Verben und mit können",
   "text": "Bei trennbaren Verben steht zu in der Mitte: um früh {t:aufzustehen}, um die Oma {t:abzuholen}, um Leute {t:kennenzulernen}. Mit können steht zu vor dem Modalverb: um in Ruhe arbeiten {t:zu können}. Mehr zum Infinitiv mit zu in Kapitel 73."
  },
  {
   "type": "note",
   "title": "Wozu oder warum? damit oder weil?",
   "text": "Wozu? fragt nach dem Ziel (Zukunft) → damit / um … zu: Ich nehme den Schirm mit, {e:damit} ich nicht nass {v:werde}. Warum? fragt nach dem Grund → weil (Kapitel 46): Ich nehme den Schirm mit, {e:weil} es {v:regnet}."
  },
  {
   "type": "note",
   "title": "Nicht jedes zu braucht um",
   "text": "um … zu nur bei einem Ziel. Nach Ausdrücken wie Lust haben, keine Zeit haben, vergessen, versuchen, es ist schwer steht nur zu + Infinitiv: Ich habe keine Lust, {t:zu putzen}. (Nicht: um zu putzen.)"
  },
  {
   "type": "note",
   "title": "Ein anderes damit",
   "text": "damit kann auch „mit dieser Sache“ bedeuten: Das ist mein neuer Laptop. Ich arbeite gern damit. Dieses damit ist ein Präpositionaladverb (Kapitel 59) – danach kommt kein Nebensatz."
  }
 ],
 "examples": [
  "Ich stehe um sechs auf, {e:um} den ersten Bus {t:zu erreichen}.",
  "Wanjiru erklärt es noch einmal, {e:damit} alle es {v:verstehen}.",
  "Wir gehen in den Park, {e:um} frische Luft {t:zu schnappen}.",
  "Mach das Fenster zu, {e:damit} das Baby nicht {v:friert}.",
  "{e:Um} gesund {t:zu bleiben}, isst Jonas viel Obst.",
  "Ich schreibe dir die Nummer auf, {e:damit} du sie nicht {v:vergisst}.",
  "Sie lernt jeden Abend, {e:um} die Prüfung {t:zu bestehen}."
 ],
 "exercises": [
  {
   "id": "u5",
   "type": "type",
   "commas": true,
   "title": "Wozu? Antworten mit um … zu",
   "instr": "Antworte mit einem ganzen Satz und um … zu. Die Ziele: Ich will mich nach der Arbeit entspannen. · Ich möchte meine Oma besuchen. · Ich möchte mein Spanisch verbessern. · Wir wollen eigenes Gemüse ernten. · Ich möchte die Lieder mitsingen. · Ich will pünktlich am Bahnhof sein.",
   "items": [
    {
     "q": "Wozu schaust du Filme auf Spanisch?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich schaue Filme auf Spanisch, um mein Spanisch zu verbessern",
      "Um mein Spanisch zu verbessern, schaue ich Filme auf Spanisch"
     ]
    },
    {
     "q": "Wozu fährst du am Wochenende nach Kumasi?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich fahre am Wochenende nach Kumasi, um meine Oma zu besuchen",
      "Um meine Oma zu besuchen, fahre ich am Wochenende nach Kumasi"
     ]
    },
    {
     "q": "Wozu machst du jeden Abend Yoga?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich mache jeden Abend Yoga, um mich nach der Arbeit zu entspannen",
      "Um mich nach der Arbeit zu entspannen, mache ich jeden Abend Yoga"
     ]
    },
    {
     "q": "Wozu habt ihr einen Garten gemietet?",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir haben einen Garten gemietet, um eigenes Gemüse zu ernten",
      "Um eigenes Gemüse zu ernten, haben wir einen Garten gemietet"
     ]
    },
    {
     "q": "Wozu lernst du die Texte auswendig?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich lerne die Texte auswendig, um die Lieder mitzusingen",
      "Um die Lieder mitzusingen, lerne ich die Texte auswendig"
     ]
    },
    {
     "q": "Wozu nimmst du ein Taxi?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich nehme ein Taxi, um pünktlich am Bahnhof zu sein",
      "Um pünktlich am Bahnhof zu sein, nehme ich ein Taxi"
     ]
    }
   ],
   "source": {
    "chapter": 79,
    "exercise": "1"
   }
  },
  {
   "id": "u6",
   "type": "type",
   "commas": true,
   "title": "Wozu? Antworten mit damit",
   "instr": "Welches Ziel passt? Antworte mit einem ganzen Satz und damit. Steht in der Frage ein Name oder ein Nomen, schreib ihn auch im Hauptsatz (z. B. Die Lehrerin …, nicht Sie …). Die Ziele: A Alle sollen sie verstehen. · B Der Mechaniker soll die Bremsen reparieren. · C Seine Tochter soll auf keinen Fall verschlafen. · D Die Vögel sollen im Sommer etwas trinken. · E Seine Kinder sollen später studieren können. · F Ihr Mann soll beim Einkaufen nichts vergessen. · G Die Wäsche soll schnell trocken werden.",
   "items": [
    {
     "q": "Wozu stellt ihr Wasser auf den Balkon?",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir stellen Wasser auf den Balkon, damit die Vögel im Sommer etwas trinken",
      "Damit die Vögel im Sommer etwas trinken, stellen wir Wasser auf den Balkon"
     ]
    },
    {
     "q": "Wozu spricht die Lehrerin so langsam?",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Lehrerin spricht so langsam, damit alle sie verstehen",
      "Damit alle sie verstehen, spricht die Lehrerin so langsam"
     ]
    },
    {
     "q": "Wozu macht Herr Okafor so viele Überstunden?",
     "pre": "",
     "end": ".",
     "ok": [
      "Herr Okafor macht so viele Überstunden, damit seine Kinder später studieren können",
      "Damit seine Kinder später studieren können, macht Herr Okafor so viele Überstunden"
     ]
    },
    {
     "q": "Wozu bringst du dein Fahrrad in die Werkstatt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich bringe mein Fahrrad in die Werkstatt, damit der Mechaniker die Bremsen repariert",
      "Damit der Mechaniker die Bremsen repariert, bringe ich mein Fahrrad in die Werkstatt"
     ]
    },
    {
     "q": "Wozu schreibt Ayla einen Einkaufszettel?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ayla schreibt einen Einkaufszettel, damit ihr Mann beim Einkaufen nichts vergisst",
      "Damit ihr Mann beim Einkaufen nichts vergisst, schreibt Ayla einen Einkaufszettel"
     ]
    },
    {
     "q": "Wozu hängst du die Wäsche in die Sonne?",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich hänge die Wäsche in die Sonne, damit die Wäsche schnell trocken wird",
      "Damit die Wäsche schnell trocken wird, hänge ich die Wäsche in die Sonne",
      "Ich hänge die Wäsche in die Sonne, damit sie schnell trocken wird",
      "Damit sie schnell trocken wird, hänge ich die Wäsche in die Sonne"
     ]
    },
    {
     "q": "Wozu stellt Jonas einen zweiten Wecker ins Kinderzimmer?",
     "pre": "",
     "end": ".",
     "ok": [
      "Jonas stellt einen zweiten Wecker ins Kinderzimmer, damit seine Tochter auf keinen Fall verschläft",
      "Damit seine Tochter auf keinen Fall verschläft, stellt Jonas einen zweiten Wecker ins Kinderzimmer"
     ]
    }
   ],
   "source": {
    "chapter": 79,
    "exercise": "2"
   }
  },
  {
   "id": "u1",
   "type": "select",
   "title": "Wer ist das Subjekt?",
   "instr": "Lies beide Sätze. Wähle das Subjekt im genannten Satz. Achte darauf: Ist das Subjekt in beiden Sätzen dieselbe Person?",
   "items": [
    {
     "q": "Ich trainiere für einen Marathon. Ich will gesund bleiben. – Subjekt im 1. Satz?",
     "options": [
      "Ich",
      "einen Marathon"
     ],
     "ok": [
      "Ich"
     ]
    },
    {
     "q": "Ich trainiere für einen Marathon. Ich will gesund bleiben. – Subjekt im 2. Satz?",
     "options": [
      "Ich",
      "gesund"
     ],
     "ok": [
      "Ich"
     ]
    },
    {
     "q": "Wir lernen jeden Abend Vokabeln. Wir möchten die Prüfung bestehen. – Subjekt im 1. Satz?",
     "options": [
      "Wir",
      "jeden Abend",
      "Vokabeln"
     ],
     "ok": [
      "Wir"
     ]
    },
    {
     "q": "Wir lernen jeden Abend Vokabeln. Wir möchten die Prüfung bestehen. – Subjekt im 2. Satz?",
     "options": [
      "Wir",
      "die Prüfung"
     ],
     "ok": [
      "Wir"
     ]
    },
    {
     "q": "Lena spart jeden Monat Geld. Sie möchte ein Auto kaufen. – Subjekt im 1. Satz?",
     "options": [
      "Lena",
      "jeden Monat",
      "Geld"
     ],
     "ok": [
      "Lena"
     ]
    },
    {
     "q": "Lena spart jeden Monat Geld. Sie möchte ein Auto kaufen. – Subjekt im 2. Satz?",
     "options": [
      "Sie",
      "ein Auto"
     ],
     "ok": [
      "Sie"
     ]
    },
    {
     "q": "Ich putze heute die Fenster. Meine Eltern sollen sich am Wochenende wohlfühlen. – Subjekt im 1. Satz?",
     "options": [
      "Ich",
      "heute",
      "die Fenster"
     ],
     "ok": [
      "Ich"
     ]
    },
    {
     "q": "Ich putze heute die Fenster. Meine Eltern sollen sich am Wochenende wohlfühlen. – Subjekt im 2. Satz?",
     "options": [
      "Meine Eltern",
      "sich",
      "am Wochenende"
     ],
     "ok": [
      "Meine Eltern"
     ]
    },
    {
     "q": "Der Arzt gibt mir Tabletten. Ich soll schnell gesund werden. – Subjekt im 1. Satz?",
     "options": [
      "Der Arzt",
      "mir",
      "Tabletten"
     ],
     "ok": [
      "Der Arzt"
     ]
    },
    {
     "q": "Der Arzt gibt mir Tabletten. Ich soll schnell gesund werden. – Subjekt im 2. Satz?",
     "options": [
      "Ich",
      "gesund"
     ],
     "ok": [
      "Ich"
     ]
    },
    {
     "q": "Die Kinder üben jeden Tag Klavier. Sie wollen beim Konzert spielen. – Subjekt im 1. Satz?",
     "options": [
      "Die Kinder",
      "jeden Tag",
      "Klavier"
     ],
     "ok": [
      "Die Kinder"
     ]
    },
    {
     "q": "Die Kinder üben jeden Tag Klavier. Sie wollen beim Konzert spielen. – Subjekt im 2. Satz?",
     "options": [
      "Sie",
      "beim Konzert"
     ],
     "ok": [
      "Sie"
     ]
    },
    {
     "q": "Wir schicken dir die Adresse. Du sollst den Weg finden. – Subjekt im 1. Satz?",
     "options": [
      "Wir",
      "dir",
      "die Adresse"
     ],
     "ok": [
      "Wir"
     ]
    },
    {
     "q": "Wir schicken dir die Adresse. Du sollst den Weg finden. – Subjekt im 2. Satz?",
     "options": [
      "Du",
      "den Weg"
     ],
     "ok": [
      "Du"
     ]
    }
   ],
   "source": {
    "chapter": 79,
    "exercise": "3a"
   }
  },
  {
   "id": "u7",
   "type": "type",
   "commas": true,
   "title": "Ein Satz mit damit",
   "instr": "Verbinde die beiden Sätze mit damit. Das geht immer – auch bei gleichem Subjekt. Beginne mit dem ersten Satz und lass sollen, wollen und möchten weg.",
   "items": [
    {
     "q": "Ich trainiere für einen Marathon. Ich will gesund bleiben.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich trainiere für einen Marathon, damit ich gesund bleibe"
     ]
    },
    {
     "q": "Wir lernen jeden Abend Vokabeln. Wir möchten die Prüfung bestehen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir lernen jeden Abend Vokabeln, damit wir die Prüfung bestehen"
     ]
    },
    {
     "q": "Lena spart jeden Monat Geld. Sie möchte ein Auto kaufen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Lena spart jeden Monat Geld, damit sie ein Auto kauft",
      "Lena spart jeden Monat Geld, damit sie ein Auto kaufen kann",
      "Lena spart jeden Monat Geld, damit sie sich ein Auto kaufen kann",
      "Lena spart jeden Monat Geld, damit sie sich ein Auto kauft"
     ]
    },
    {
     "q": "Ich putze heute die Fenster. Meine Eltern sollen sich am Wochenende wohlfühlen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich putze heute die Fenster, damit sich meine Eltern am Wochenende wohlfühlen",
      "Ich putze heute die Fenster, damit meine Eltern sich am Wochenende wohlfühlen"
     ]
    },
    {
     "q": "Der Arzt gibt mir Tabletten. Ich soll schnell gesund werden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Arzt gibt mir Tabletten, damit ich schnell gesund werde"
     ]
    },
    {
     "q": "Die Kinder üben jeden Tag Klavier. Sie wollen beim Konzert spielen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Kinder üben jeden Tag Klavier, damit sie beim Konzert spielen",
      "Die Kinder üben jeden Tag Klavier, damit sie beim Konzert spielen können"
     ]
    },
    {
     "q": "Wir schicken dir die Adresse. Du sollst den Weg finden.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir schicken dir die Adresse, damit du den Weg findest"
     ]
    }
   ],
   "source": {
    "chapter": 79,
    "exercise": "3b"
   }
  },
  {
   "id": "u8",
   "type": "type",
   "commas": true,
   "title": "Wenn möglich: um … zu",
   "instr": "Diese Sätze haben in beiden Teilen dasselbe Subjekt. Verbinde sie jetzt mit um … zu. Beginne mit dem ersten Satz.",
   "items": [
    {
     "q": "Ich trainiere für einen Marathon. Ich will gesund bleiben.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ich trainiere für einen Marathon, um gesund zu bleiben"
     ]
    },
    {
     "q": "Wir lernen jeden Abend Vokabeln. Wir möchten die Prüfung bestehen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Wir lernen jeden Abend Vokabeln, um die Prüfung zu bestehen"
     ]
    },
    {
     "q": "Lena spart jeden Monat Geld. Sie möchte ein Auto kaufen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Lena spart jeden Monat Geld, um ein Auto zu kaufen",
      "Lena spart jeden Monat Geld, um sich ein Auto zu kaufen"
     ]
    },
    {
     "q": "Die Kinder üben jeden Tag Klavier. Sie wollen beim Konzert spielen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Kinder üben jeden Tag Klavier, um beim Konzert zu spielen",
      "Die Kinder üben jeden Tag Klavier, um beim Konzert spielen zu können"
     ]
    }
   ],
   "source": {
    "chapter": 79,
    "exercise": "3b"
   }
  },
  {
   "id": "u3",
   "type": "type",
   "title": "Kofis Neuanfang",
   "instr": "Schreib den zweiten Teil mit um … zu oder damit. Regel: 1 Subjekt → um … zu, 2 Subjekte → damit. Der Hauptsatz steht schon da.",
   "items": [
    {
     "q": "Kofi zieht nach Hamburg, • er • an der Uni • Medizin studieren",
     "pre": "Kofi zieht nach Hamburg,",
     "end": ".",
     "ok": [
      "um an der Uni Medizin zu studieren",
      "um Medizin an der Uni zu studieren"
     ]
    },
    {
     "q": "Er sucht ein WG-Zimmer, • die Miete • nicht so hoch sein",
     "pre": "Er sucht ein WG-Zimmer,",
     "end": ".",
     "ok": [
      "damit die Miete nicht so hoch ist"
     ]
    },
    {
     "q": "Er jobbt in einem Café, • er • sein Studium • finanzieren",
     "pre": "Er jobbt in einem Café,",
     "end": ".",
     "ok": [
      "um sein Studium zu finanzieren"
     ]
    },
    {
     "q": "Am Wochenende geht er in einen Laufclub, • er • neue Freunde • finden",
     "pre": "Am Wochenende geht er in einen Laufclub,",
     "end": ".",
     "ok": [
      "um neue Freunde zu finden"
     ]
    },
    {
     "q": "Er richtet ein Gästezimmer ein, • seine Eltern • ihn • besuchen können",
     "pre": "Er richtet ein Gästezimmer ein,",
     "end": ".",
     "ok": [
      "damit seine Eltern ihn besuchen können"
     ]
    },
    {
     "q": "Er schreibt seiner Schwester jede Woche, • sie • sich • keine Sorgen • machen",
     "pre": "Er schreibt seiner Schwester jede Woche,",
     "end": ".",
     "ok": [
      "damit sie sich keine Sorgen macht"
     ]
    }
   ],
   "source": {
    "chapter": 79,
    "exercise": "4"
   }
  },
  {
   "id": "u9",
   "type": "fill",
   "title": "Wozu oder warum?",
   "instr": "Ergänze damit (Ziel – wozu?) oder weil (Grund – warum?).",
   "items": [
    "Amara zieht nach Wien, [[weil]] sie dort eine Stelle bekommen hat.",
    "Amara zieht nach Wien, [[damit]] ihre Kinder die Großeltern öfter sehen.",
    "Jonas kauft ein E-Bike, [[weil]] sein altes Fahrrad gestohlen wurde.",
    "Jonas kauft ein E-Bike, [[damit]] er nicht mehr verschwitzt im Büro ankommt.",
    "Wir machen das Radio leiser, [[weil]] sich die Nachbarn beschwert haben.",
    "Wir machen das Radio leiser, [[damit]] die Nachbarn in Ruhe schlafen können.",
    "Ich trinke heute viel Wasser, [[weil]] es über 35 Grad heiß ist.",
    "Ich trinke heute viel Wasser, [[damit]] ich keine Kopfschmerzen bekomme.",
    "Kato macht einen Kochkurs, [[weil]] ihm Kochen Spaß macht.",
    "Kato macht einen Kochkurs, [[damit]] seine Freundin am Wochenende nicht immer kochen muss."
   ],
   "source": {
    "chapter": 79,
    "exercise": "5"
   },
   "perGap": true
  },
  {
   "id": "u2",
   "type": "fill",
   "title": "Umzug mit Hindernissen",
   "instr": "Was passt: um … zu, damit oder nur zu + Infinitiv? Ergänze die Sätze. Das Verb in Klammern hilft dir.",
   "items": [
    "Ich habe wirklich keine Lust, schon wieder [[umzuziehen]] (umziehen).",
    "Aber wir brauchen ein Arbeitszimmer, [[um arbeiten zu können]] (arbeiten können) – mein Mann ist jetzt im Homeoffice.",
    "Natürlich habe ich vergessen, rechtzeitig einen Transporter [[zu mieten]] (mieten).",
    "Also habe ich alle Freunde angerufen, [[damit]] sie mir beim Tragen [[helfen]] (helfen).",
    "Mein Bruder ist mit seinem Auto gekommen, um die Kisten [[zu transportieren]] (transportieren).",
    "Es war ziemlich schwer, das Sofa durch die enge Tür [[zu tragen]] (tragen).",
    "[[Damit]] die Nachbarn nicht sauer [[werden]] (werden), haben wir ihnen einen Kuchen gebracht.",
    "[[Um]] den Umzug [[zu feiern]] (feiern), haben wir am Abend Pizza bestellt.",
    "Morgen fange ich an, die Kisten [[auszupacken]] (auspacken)."
   ],
   "source": {
    "chapter": 79,
    "exercise": "6"
   },
   "perGap": true
  },
  {
   "id": "t1",
   "type": "type",
   "commas": true,
   "title": "Sprechtraining: Wozu?",
   "instr": "Jemand fragt nach dem Ziel. Antworte mit Ja: Wiederhole zuerst den Hauptsatz und häng dann um … zu an – ohne will/wollen. Schreib, was du sagst.",
   "items": [
    {
     "q": "Wozu geht sie in die Bibliothek? Will sie lernen?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "sie geht in die Bibliothek, um zu lernen"
     ]
    },
    {
     "q": "Wozu fährt er nach Italien? Will er Italienisch üben?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "er fährt nach Italien, um Italienisch zu üben"
     ]
    },
    {
     "q": "Wozu stehen sie so früh auf? Wollen sie den Sonnenaufgang sehen?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "sie stehen so früh auf, um den Sonnenaufgang zu sehen"
     ]
    },
    {
     "q": "Wozu geht er in den Park? Will er sich ausruhen?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "er geht in den Park, um sich auszuruhen"
     ]
    },
    {
     "q": "Wozu ruft sie die Bank an? Will sie ein Konto eröffnen?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "sie ruft die Bank an, um ein Konto zu eröffnen"
     ]
    },
    {
     "q": "Wozu gehen sie auf den Markt? Wollen sie Obst kaufen?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "sie gehen auf den Markt, um Obst zu kaufen"
     ]
    },
    {
     "q": "Wozu fährt er zum Flughafen? Will er seine Schwester abholen?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "er fährt zum Flughafen, um seine Schwester abzuholen"
     ]
    },
    {
     "q": "Wozu macht sie einen Kurs? Will sie fotografieren lernen?",
     "pre": "Ja,",
     "end": ".",
     "ok": [
      "sie macht einen Kurs, um fotografieren zu lernen"
     ]
    }
   ],
   "source": {
    "chapter": 79,
    "training": "Finalsätze"
   }
  }
 ],
 "speak": {
  "title": "Wozu?",
  "intro": "Sag das Ziel mit um … zu (ein Subjekt) oder damit (zwei Subjekte).",
  "altLabel": "Andere Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "book-open",
      "Deutsch lernen"
     ],
     [
      "x",
      "graduation-cap",
      "ich will in Berlin studieren"
     ]
    ],
    "say": "Ich lerne Deutsch, {e:um} in Berlin {t:zu studieren}."
   },
   {
    "cue": [
     [
      "x",
      "piggy-bank",
      "Geld sparen"
     ],
     [
      "x",
      "car",
      "ich möchte ein Auto kaufen"
     ]
    ],
    "say": "Ich spare Geld, {e:um} ein Auto {t:zu kaufen}.",
    "alt": "Ich spare Geld, {e:damit} ich ein Auto {v:kaufe}."
   },
   {
    "cue": [
     [
      "x",
      "volume-2",
      "langsam sprechen"
     ],
     [
      "x",
      "user-round",
      "du sollst mich verstehen"
     ]
    ],
    "say": "Ich spreche langsam, {e:damit} du mich {v:verstehst}."
   },
   {
    "cue": [
     [
      "x",
      "alarm-clock",
      "früh aufstehen"
     ],
     [
      "x",
      "bus",
      "ich will den Bus bekommen"
     ]
    ],
    "say": "Ich stehe früh auf, {e:um} den Bus {t:zu bekommen}."
   },
   {
    "cue": [
     [
      "x",
      "lamp",
      "das Licht anlassen"
     ],
     [
      "x",
      "baby",
      "das Kind soll keine Angst haben"
     ]
    ],
    "say": "Ich lasse das Licht an, {e:damit} das Kind keine Angst {v:hat}."
   },
   {
    "cue": [
     [
      "x",
      "dumbbell",
      "ins Fitnessstudio gehen"
     ],
     [
      "x",
      "heart-pulse",
      "ich will stärker werden"
     ]
    ],
    "say": "Ich gehe ins Fitnessstudio, {e:um} stärker {t:zu werden}."
   },
   {
    "cue": [
     [
      "x",
      "map",
      "dir eine Karte zeichnen"
     ],
     [
      "x",
      "map-pin",
      "du sollst den Weg finden"
     ]
    ],
    "say": "Ich zeichne dir eine Karte, {e:damit} du den Weg {v:findest}."
   },
   {
    "cue": [
     [
      "x",
      "phone",
      "meine Freundin anrufen"
     ],
     [
      "x",
      "calendar",
      "ich möchte ein Treffen ausmachen"
     ]
    ],
    "say": "Ich rufe meine Freundin an, {e:um} ein Treffen {t:auszumachen}."
   },
   {
    "cue": [
     [
      "x",
      "umbrella",
      "den Schirm mitnehmen"
     ],
     [
      "x",
      "cloud-rain",
      "ich will nicht nass werden"
     ]
    ],
    "say": "Ich nehme den Schirm mit, {e:um} nicht nass {t:zu werden}.",
    "alt": "Ich nehme den Schirm mit, {e:damit} ich nicht nass {v:werde}."
   }
  ]
 },
 "source": {
  "chapter": 79,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.sky(false) + `<g fill="var(--metal)" opacity=".75"><rect x="300" y="210" width="40" height="90"/><rect x="350" y="180" width="50" height="120"/><rect x="420" y="200" width="44" height="100"/><rect x="250" y="230" width="36" height="70"/></g>
<rect x="383" y="40" width="10" height="200" fill="var(--metal)"/><circle cx="388" cy="140" r="22" fill="var(--metal)"/><rect x="386" y="20" width="4" height="24" fill="var(--metal)"/>` +
    `<rect y="296" width="520" height="64" fill="var(--hill1)"/>` + K.shadow(150) +
    K.person({ x: 150, shirt: 'var(--akk)', skin: 1, hair: 'bun', armL: 'front', armR: 'front', face: 'smile',
      extra: '<g transform="translate(0 -96)"><rect x="-34" y="-16" width="68" height="26" rx="3" fill="var(--die)"/><rect x="-30" y="-22" width="60" height="8" rx="2" fill="var(--der)"/><rect x="-26" y="-30" width="52" height="8" rx="2" fill="var(--nom)"/></g>' }) +
    K.bubble(170, 92, 'Ich lerne, *um* in Berlin *zu studieren*!', { tail: 'c' }),
    'Eine Studentin mit Büchern. Im Hintergrund die Silhouette von Berlin mit dem Fernsehturm.') }));
