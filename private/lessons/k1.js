/* Kapitel 1 (A1). Eigene Texte, Beispiele und Übungen. */
GRAM.add(Object.assign({
 "n": 1,
 "level": "A1",
 "group": "Erste Schritte: Personen und Verben",
 "title": "Personalpronomen: Personen und Dinge",
 "kicker": "Ich koche, du deckst den Tisch.",
 "intro": "Mit Personalpronomen sprichst du über dich selbst (ich), mit anderen (du, ihr, Sie) und über andere Personen oder Dinge (er, sie, es, sie). Das Pronomen zeigt auch, ob du informell (du, ihr) oder höflich (Sie) sprichst.",
 "hero": "{e:Ich} bin Amara. Und wie heißt {e:du}?",
 "lemmas": {
  "heißt": "heißen",
  "bin": "sein",
  "Ich": "ich",
  "Er": "er",
  "Sie": "Sie",
  "Es": "es",
  "Wir": "wir",
  "Ihr": "ihr"
 },
 "understand": [
  {
   "type": "cards",
   "title": "Drei Rollen im Gespräch",
   "min": "12rem",
   "items": [
    {
     "t": "1. Person",
     "k": "n",
     "icon": "user-round",
     "s": "Wer spricht?",
     "p": "Die Person, die gerade spricht: <b>ich</b>. Spricht sie für sich und andere zusammen: <b>wir</b>.",
     "ex": "{e:Ich} koche. {e:Wir} essen um sieben."
    },
    {
     "t": "2. Person",
     "k": "ac",
     "icon": "message-circle",
     "s": "Mit wem spreche ich?",
     "p": "Die Person oder die Personen, die zuhören: <b>du</b> / <b>ihr</b> (informell) oder <b>Sie</b> (formell).",
     "ex": "Kommst {e:du} auch? Kommt {e:ihr} auch? Kommen {e:Sie} auch?"
    },
    {
     "t": "3. Person",
     "k": "d",
     "icon": "users",
     "s": "Über wen oder was spreche ich?",
     "p": "Personen oder Dinge, über die man spricht: <b>er, sie, es</b> im Singular, <b>sie</b> im Plural.",
     "ex": "Malik ist krank. {e:Er} bleibt im Bett."
    }
   ]
  },
  {
   "type": "grid",
   "title": "Alle Personalpronomen",
   "head": [
    "",
    "Singular (eine Person)",
    "Plural (mehrere Personen)"
   ],
   "rows": [
    [
     "1. Person",
     "ich",
     "wir"
    ],
    [
     "2. Person informell",
     "du",
     "ihr"
    ],
    [
     "2. Person formell",
     "Sie",
     "Sie"
    ],
    [
     "3. Person",
     "er · sie · es",
     "sie"
    ]
   ],
   "hl": [
    2
   ],
   "foot": "Das formelle <b>Sie</b> hat nur eine Form: Es passt für eine Person und für mehrere Personen. Das Verb hat dann die Form wie im Plural: Sie <b>kommen</b>, Sie <b>sind</b>."
  },
  {
   "type": "cards",
   "title": "Singular: eine Person",
   "min": "10.5rem",
   "items": [
    {
     "t": "ich",
     "k": "n",
     "s": "1. Person",
     "p": "Ich spreche über mich.",
     "ex": "{e:Ich} heiße Wanjiru."
    },
    {
     "t": "du",
     "k": "ac",
     "s": "2. Person, informell",
     "p": "Ich spreche mit einer Person aus der Familie, mit einem Freund, einer Freundin oder einem Kind.",
     "ex": "Jonas, wo wohnst {e:du}?"
    },
    {
     "t": "Sie",
     "k": "f",
     "s": "2. Person, formell",
     "p": "Ich spreche höflich mit einer erwachsenen Person, die ich nicht gut kenne.",
     "ex": "Frau Haddad, wo wohnen {e:Sie}?"
    },
    {
     "t": "er",
     "k": "d",
     "s": "3. Person",
     "p": "Ein Mann oder ein Junge.",
     "ex": "Das ist Kato. {e:Er} ist Koch."
    },
    {
     "t": "sie",
     "k": "b",
     "s": "3. Person",
     "p": "Eine Frau oder ein Mädchen mit Namen.",
     "ex": "Das ist Lena. {e:Sie} ist Ärztin."
    },
    {
     "t": "es",
     "k": "ok",
     "s": "3. Person",
     "p": "Ein Kind, ein Baby – Nomen mit <b>das</b>.",
     "ex": "Das Baby lacht. {e:Es} ist glücklich."
    }
   ]
  },
  {
   "type": "cards",
   "title": "Plural: mehrere Personen",
   "min": "10.5rem",
   "items": [
    {
     "t": "wir",
     "k": "n",
     "s": "1. Person",
     "p": "Ich und eine andere Person oder mehrere andere Personen.",
     "ex": "Mein Mann und ich – {e:wir} wohnen in Graz."
    },
    {
     "t": "ihr",
     "k": "ac",
     "s": "2. Person, informell",
     "p": "Ich spreche mit mehreren Freunden, Kindern oder Familienmitgliedern.",
     "ex": "Kinder, habt {e:ihr} Hunger?"
    },
    {
     "t": "Sie",
     "k": "f",
     "s": "2. Person, formell",
     "p": "Ich spreche höflich mit mehreren Erwachsenen, zum Beispiel mit Kunden oder Gästen.",
     "ex": "Herr und Frau Ito, nehmen {e:Sie} Platz!"
    },
    {
     "t": "sie",
     "k": "b",
     "s": "3. Person",
     "p": "Mehrere Personen – Männer, Frauen, Kinder, auch gemischt.",
     "ex": "Ada und Femi spielen. {e:Sie} sind im Garten."
    }
   ]
  },
  {
   "type": "cards",
   "title": "Informell oder formell?",
   "min": "14rem",
   "items": [
    {
     "t": "du / ihr",
     "k": "ac",
     "icon": "smile",
     "p": "Familie, Freunde, Kinder und Jugendliche, oft auch Kollegen und junge Leute untereinander, zum Beispiel an der Uni oder im Sportverein.",
     "ex": "Papa, hast {e:du} meinen Schlüssel? – Leute, seid {e:ihr} fertig?"
    },
    {
     "t": "Sie",
     "k": "f",
     "icon": "briefcase",
     "p": "Erwachsene, die du nicht gut kennst: im Geschäft, im Büro, beim Arzt, auf dem Amt, mit Lehrern an der Volkshochschule.",
     "ex": "Entschuldigung, sprechen {e:Sie} Englisch?"
    }
   ],
   "foot": "Mit <b>Sie</b> sagst du meistens auch den Familiennamen: Frau Haddad, Herr Okoro. Mit <b>du</b> sagst du den Vornamen. Bist du unsicher? Dann nimm <b>Sie</b>."
  },
  {
   "type": "grid",
   "title": "Pronomen zusammenzählen",
   "head": [
    "Personen",
    "Pronomen",
    "Beispiel"
   ],
   "rows": [
    [
     "ich + du",
     "wir",
     "Du und ich – {e:wir} lernen zusammen."
    ],
    [
     "ich + er / sie",
     "wir",
     "Meine Schwester und ich – {e:wir} reisen gern."
    ],
    [
     "du + du",
     "ihr",
     "Amara, Kato – kommt {e:ihr} mit?"
    ],
    [
     "du + er / sie",
     "ihr",
     "Du und dein Bruder – wohnt {e:ihr} zusammen?"
    ],
    [
     "Sie + Sie",
     "Sie",
     "Frau Lee, Herr Brandt – möchten {e:Sie} Kaffee?"
    ],
    [
     "er + sie + es",
     "sie",
     "Opa, Oma und das Baby – {e:sie} schlafen schon."
    ]
   ],
   "foot": "Ist <b>ich</b> dabei, heißt es immer <b>wir</b>. Ist <b>du</b> dabei (aber nicht ich), heißt es <b>ihr</b>."
  },
  {
   "type": "grid",
   "title": "Pronomen für Dinge",
   "head": [
    "Artikel",
    "Nomen",
    "Pronomen",
    "Beispiel"
   ],
   "rows": [
    [
     "der",
     "der Stuhl",
     "er",
     "Der Stuhl ist alt. {e:Er} wackelt."
    ],
    [
     "die",
     "die Tasche",
     "sie",
     "Die Tasche ist schwer. {e:Sie} ist voll."
    ],
    [
     "das",
     "das Fenster",
     "es",
     "Das Fenster ist groß. {e:Es} ist sauber."
    ],
    [
     "die (Plural)",
     "die Schuhe",
     "sie",
     "Die Schuhe sind neu. {e:Sie} sind bequem."
    ]
   ],
   "foot": "Auch Dinge sind <b>er</b>, <b>sie</b> oder <b>es</b>. Das Pronomen hängt vom Artikel ab, nicht von der Bedeutung: der Stuhl → er, obwohl ein Stuhl kein Mann ist."
  },
  {
   "type": "merk",
   "text": "Schau auf den Artikel: das → {e:es}, der → {e:er}, die → {e:sie} – auch im Plural: die Schuhe → {e:sie}."
  },
  {
   "type": "grid",
   "title": "Viermal sie / Sie – was ist gemeint?",
   "head": [
    "Pronomen",
    "Bedeutung",
    "Verbform",
    "Beispiel"
   ],
   "rows": [
    [
     "sie",
     "eine Frau oder ein die-Nomen (Singular)",
     "-t: sie wohnt",
     "Ana ist Lehrerin. {e:Sie} wohnt in Ulm."
    ],
    [
     "sie",
     "mehrere Personen oder Dinge (Plural)",
     "-en: sie wohnen",
     "Ana und Tom? {e:Sie} wohnen in Ulm."
    ],
    [
     "Sie",
     "höflich: eine Person",
     "-en: Sie wohnen",
     "Frau Ruiz, wohnen {e:Sie} in Ulm?"
    ],
    [
     "Sie",
     "höflich: mehrere Personen",
     "-en: Sie wohnen",
     "Herr und Frau Ruiz, wohnen {e:Sie} in Ulm?"
    ]
   ],
   "hl": [
    2,
    3
   ],
   "foot": "So erkennst du die Bedeutung: <b>1.</b> Die Verbform zeigt Singular (-t) oder Plural (-en). <b>2.</b> Das höfliche <b>Sie</b> schreibt man immer groß, auch mitten im Satz. <b>3.</b> Am Satzanfang ist jedes Wort groß – dann hilft nur der Kontext: Spricht man mit der Person oder über die Person?"
  },
  {
   "type": "note",
   "title": "Achtung: das Mädchen → es",
   "text": "Für Personen nimmt man normalerweise er oder sie. Aber das Wort {e:das} Mädchen hat den Artikel das. Darum sagt man oft: Das Mädchen spielt. {e:Es} ist sechs. Mit dem Namen sagt man sie: Mia spielt. {e:Sie} ist sechs."
  },
  {
   "type": "note",
   "title": "Sie immer groß",
   "text": "Das höfliche Sie schreibt man immer mit großem S, auch in der Mitte vom Satz: Wie heißen {e:Sie}? Das kleine sie bedeutet: eine Frau oder mehrere Personen: Wie heißt {e:sie}? Wie heißen {e:sie}?"
  }
 ],
 "examples": [
  "{e:Ich} bin Kato. Und {e:du}?",
  "Das ist Frau Achieng. {e:Sie} arbeitet im Hotel.",
  "Mein Bruder ist Taxifahrer. {e:Er} fährt nachts.",
  "Lena und ich – {e:wir} lernen jeden Abend Deutsch.",
  "Kinder, wo seid {e:ihr}?",
  "Guten Tag, Herr Okoro! Haben {e:Sie} kurz Zeit?",
  "Wo ist das Handy? – {e:Es} liegt im Auto.",
  "Die Bananen sind reif. {e:Sie} sind sehr süß."
 ],
 "exercises": [
  {
   "id": "u1",
   "type": "fill",
   "strictCase": true,
   "title": "Wer spricht mit wem?",
   "instr": "Lies die Situation in der Klammer. Ergänze das passende Pronomen. Achte auf Groß- und Kleinschreibung.",
   "source": {
    "chapter": 1,
    "exercise": "1"
   },
   "items": [
    "(Lena spricht über sich und ihren Bruder.) [[Wir]] spielen zusammen Gitarre.",
    "(Ein Kellner spricht mit einem älteren Ehepaar.) Möchten [[Sie]] die Speisekarte?",
    "(Amara spricht mit ihrer Freundin Wanjiru.) Kommst [[du]] am Samstag mit ins Schwimmbad?",
    "(Jonas zeigt auf einen Mann.) Das ist mein Nachbar. [[Er]] ist Busfahrer.",
    "(Kato spricht mit seiner Ärztin.) Frau Dr. Brandt, haben [[Sie]] morgen einen Termin frei?",
    "(Kato zeigt seiner Ärztin ein Foto von seiner Nichte.) Das ist Nuru. [[Sie]] ist fünf Jahre alt.",
    "(Eine Lehrerin spricht mit zwei Schülern.) Habt [[ihr]] eure Hefte dabei?",
    "(Wanjiru erzählt von ihren Eltern.) [[Sie]] wohnen in Nairobi."
   ],
   "perGap": true
  },
  {
   "id": "u4",
   "type": "fill",
   "strictCase": true,
   "title": "Vorstellen, fragen, antworten",
   "instr": "Ergänze die Pronomen. Achte auf Groß- und Kleinschreibung: Das höfliche Sie schreibt man groß.",
   "source": {
    "chapter": 1,
    "exercise": "2"
   },
   "items": [
    "Herr Lindqvist ist neu im Kurs. [[Er]] kommt aus Schweden. Frau Okafor sitzt neben ihm. [[Sie]] ist Krankenschwester. Nach dem Kurs gehen beide schnell nach Hause, denn [[sie]] sind müde.",
    "– Hi, Tomás! Wo wohnst [[du]] jetzt? – [[Ich]] wohne in der Altstadt.",
    "– Pia und Sanne, spielt [[ihr]] heute Volleyball? – Nein, [[wir]] spielen erst am Freitag.",
    "– Entschuldigung, sind [[Sie]] Frau Achieng? – Ja, [[ich]] bin Grace Achieng.",
    "– Was machen [[Sie]] beruflich, Herr Haddad? – [[Ich]] bin Elektriker."
   ],
   "perGap": true
  },
  {
   "id": "u5",
   "type": "fill",
   "strictCase": true,
   "title": "Alltag: sie, Sie, du, ich",
   "instr": "Ergänze die Pronomen. Achte auf Groß- und Kleinschreibung.",
   "source": {
    "chapter": 1,
    "exercise": "3"
   },
   "items": [
    "Oma Rosa hat heute Geburtstag. [[Sie]] backt einen Apfelkuchen.",
    "Malik und Yusuf haben heute frei. [[Sie]] fahren an den See.",
    "– Herr Petrov, woher kommen [[Sie]]? – [[Ich]] komme aus Moldau.",
    "– Kemal, gehst [[du]] heute mit ins Kino? – Nein, [[ich]] arbeite bis zehn.",
    "– Frau Nowak, haben [[Sie]] einen Stift für mich? – Ja, [[ich]] habe zwei."
   ],
   "perGap": true
  },
  {
   "id": "u3",
   "type": "fill",
   "title": "In der Küche: Pronomen für Dinge",
   "instr": "Ergänze er, sie oder es. Tipp: Schau auf den Artikel vom Nomen. Im Plural heißt es immer sie.",
   "source": {
    "chapter": 1,
    "exercise": "4"
   },
   "items": [
    "Der Kühlschrank ist alt. [[Er]] ist sehr laut.",
    "Das Brot ist frisch. [[Es]] kommt vom Bäcker nebenan.",
    "Die Kaffeemaschine ist neu. [[Sie]] macht sehr guten Espresso.",
    "Die Teller sind schmutzig. [[Sie]] stehen in der Spüle.",
    "Die Gläser sind sauber und [[sie]] sind schon trocken.",
    "Der Herd ist groß, aber [[er]] funktioniert nicht.",
    "Wo ist die Pfanne? – [[Sie]] hängt an der Wand.",
    "Das Kochbuch ist dick. [[Es]] hat 300 Rezepte."
   ],
   "perGap": true
  },
  {
   "id": "u6",
   "type": "fill",
   "strictCase": true,
   "title": "Im Kino",
   "instr": "Kato und Wanjiru gehen ins Kino. Ergänze die Pronomen. Achte auf Groß- und Kleinschreibung.",
   "source": {
    "chapter": 1,
    "exercise": "5"
   },
   "items": [
    "Kato: Hallo, Wanjiru! Wo ist Lena? – Wanjiru: [[Sie]] parkt gerade das Auto. Und wo ist Jonas?",
    "Kato: [[Er]] ist leider krank. [[Er]] liegt im Bett.",
    "Wanjiru: Schade! Dann sehen [[wir]] den Film nur zu dritt.",
    "Kassiererin: Guten Abend! Was bekommen [[Sie]]?",
    "Kato und Wanjiru: [[Wir]] nehmen drei Karten für den Film um acht, bitte.",
    "Kassiererin: Unser Popcorn ist heute im Angebot. [[Es]] kostet nur drei Euro.",
    "Kato: Und die Cola? – Kassiererin: [[Sie]] kostet zwei Euro.",
    "Wanjiru: Kato, nimmst [[du]] Popcorn? – Kato: Ja, [[ich]] nehme eine große Tüte.",
    "Wanjiru: Gut, dann nehme [[ich]] eine Cola.",
    "Lena kommt: Hallo, ihr zwei! Wartet [[ihr]] schon lange?"
   ],
   "perGap": true
  },
  {
   "id": "u2",
   "type": "choice",
   "title": "du, ihr oder Sie?",
   "instr": "Informell oder formell? Eine Person oder mehrere? Wähle du, ihr oder Sie.",
   "source": {
    "chapter": 1,
    "exercise": "6"
   },
   "items": [
    "– Mama, wo bist ((du|ihr|Sie))? – Ich bin im Garten.",
    "– Herr Dr. Fischer, haben ((Sie|du|ihr)) morgen Sprechstunde? – Ja, von acht bis zwölf.",
    "– Leo und Mia, was esst ((ihr|du|Sie)) gern? – Wir essen gern Nudeln.",
    "– Frau Ito und Herr Ito, wo wohnen ((Sie|du|ihr)) jetzt? – Wir wohnen in Bremen.",
    "– Amara, wie findest ((du|ihr|Sie)) den Kurs? – Er ist super!",
    "– Kinder, seid ((ihr|du|Sie)) schon fertig? – Ja, Papa!",
    "– Guten Tag, Frau Weiß! Brauchen ((Sie|du|ihr)) eine Tüte? – Nein, danke."
   ],
   "perGap": true
  },
  {
   "id": "u7",
   "type": "choice",
   "title": "Wer ist sie? Wer ist Sie?",
   "instr": "In der Arztpraxis: Herr Mensah kommt mit seiner kleinen Tochter Efua. Frau Yilmaz arbeitet an der Rezeption, Frau Dr. Roth ist die Ärztin. Was bedeutet sie oder Sie in jedem Satz? Wähle die Person oder die Sache.",
   "source": {
    "chapter": 1,
    "exercise": "7"
   },
   "items": [
    "Frau Yilmaz: Guten Morgen, Herr Mensah! Setzen Sie sich bitte. → Sie = ((Herr Mensah|Efua|Frau Dr. Roth))",
    "Herr Mensah: Danke. Das ist meine Tochter Efua. Sie hat Fieber. → Sie = ((Efua|Frau Yilmaz|Herr Mensah))",
    "Frau Yilmaz: Oh, die arme Kleine! Frau Dr. Roth kommt gleich, sie ist noch im Labor. → sie = ((Frau Dr. Roth|Efua|Frau Yilmaz))",
    "Herr Mensah: Hier ist die Packung von den Tabletten. Sie ist leider leer. → Sie = ((die Packung|Efua|Frau Yilmaz))",
    "Frau Yilmaz: Kein Problem. Möchten Sie einen Tee, Herr Mensah? → Sie = ((Herr Mensah|Frau Dr. Roth|Efua))",
    "Herr Mensah: Gern. Und Efua? Bekommt sie auch etwas? → sie = ((Efua|Frau Yilmaz|die Packung))",
    "Frau Yilmaz: Natürlich. Die Säfte stehen da drüben. Sie sind gratis. → Sie = ((die Säfte|Herr Mensah und Efua|Frau Yilmaz))",
    "Frau Dr. Roth: Hallo, Efua! Hallo, Herr Mensah! Kommen Sie beide bitte mit. → Sie = ((Herr Mensah und Efua|die Säfte|Frau Yilmaz))"
   ],
   "perGap": true
  },
  {
   "id": "u8",
   "type": "choice",
   "title": "Viermal sie / Sie",
   "instr": "Was bedeutet sie oder Sie? Achte auf die Verbform und auf den Kontext.",
   "source": {
    "chapter": 1,
    "exercise": "7"
   },
   "items": [
    "Frau Kim ist Lehrerin. Sie unterrichtet Mathe. → ((eine Frau|mehrere Personen|höflich: eine Person|höflich: mehrere Personen))",
    "Die Kinder sind im Garten. Sie spielen Fußball. → ((mehrere Personen|eine Frau|höflich: eine Person|höflich: mehrere Personen))",
    "Herr Weber, wohnen Sie hier im Haus? → ((höflich: eine Person|eine Frau|mehrere Personen|höflich: mehrere Personen))",
    "Herr und Frau Lang, kommen Sie heute Abend zur Party? → ((höflich: mehrere Personen|eine Frau|mehrere Personen|höflich: eine Person))",
    "Wo ist Oma? – Sie schläft im Sessel. → ((eine Frau|mehrere Personen|höflich: eine Person|höflich: mehrere Personen))",
    "Meine Eltern? Sie arbeiten beide in Kassel. → ((mehrere Personen|eine Frau|höflich: eine Person|höflich: mehrere Personen))",
    "Entschuldigung, Frau Doktor, haben Sie kurz Zeit? → ((höflich: eine Person|eine Frau|mehrere Personen|höflich: mehrere Personen))",
    "Guten Abend, meine Damen und Herren! Sind Sie bereit? → ((höflich: mehrere Personen|eine Frau|mehrere Personen|höflich: eine Person))"
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Wer ist das?",
  "intro": "Stell die Person vor oder sprich sie direkt an. Sag den Satz laut, dann prüf dich mit der Lösung.",
  "altLabel": "Frage",
  "items": [
   {
    "cue": [
     [
      "n",
      "user-round",
      "Frau Kato"
     ],
     [
      "x",
      "map-pin",
      "Tokio"
     ]
    ],
    "say": "Das ist Frau Kato. {e:Sie} kommt aus Tokio.",
    "alt": "Woher kommen {e:Sie}, Frau Kato?"
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "Herr Silva"
     ],
     [
      "x",
      "map-pin",
      "Lissabon"
     ]
    ],
    "say": "Das ist Herr Silva. {e:Er} kommt aus Lissabon.",
    "alt": "Woher kommen {e:Sie}, Herr Silva?"
   },
   {
    "cue": [
     [
      "n",
      "users",
      "Mia und Ben"
     ],
     [
      "x",
      "map-pin",
      "Wien"
     ]
    ],
    "say": "Das sind Mia und Ben. {e:Sie} kommen aus Wien.",
    "alt": "Woher kommt {e:ihr}?"
   },
   {
    "cue": [
     [
      "n",
      "baby",
      "das Baby"
     ],
     [
      "x",
      "moon",
      "schlafen"
     ]
    ],
    "say": "Das ist das Baby. {e:Es} schläft.",
    "alt": "Schläft {e:es} schon?"
   },
   {
    "cue": [
     [
      "n",
      "user-round",
      "ich"
     ],
     [
      "x",
      "map-pin",
      "Uganda"
     ]
    ],
    "say": "{e:Ich} komme aus Uganda.",
    "alt": "Und {e:du}? Woher kommst {e:du}?"
   },
   {
    "cue": [
     [
      "n",
      "users",
      "ich + Lea"
     ],
     [
      "x",
      "book-open",
      "Deutsch lernen"
     ]
    ],
    "say": "{e:Wir} lernen Deutsch.",
    "alt": "Lernt {e:ihr} auch Deutsch?"
   },
   {
    "cue": [
     [
      "n",
      "lamp",
      "die Lampe"
     ],
     [
      "x",
      "sparkles",
      "neu"
     ]
    ],
    "say": "Die Lampe ist neu. {e:Sie} ist sehr hell.",
    "alt": "Ist {e:sie} teuer?"
   },
   {
    "cue": [
     [
      "n",
      "users",
      "Herr und Frau Ito"
     ],
     [
      "x",
      "coffee",
      "Kaffee?"
     ]
    ],
    "say": "Herr und Frau Ito, möchten {e:Sie} einen Kaffee?",
    "alt": "Trinken {e:Sie} Tee oder Kaffee?"
   }
  ]
 },
 "source": {
  "chapter": 1,
  "partners": []
 },
 "exercisePaging": true
}, { art: K => K.svg(K.sky() + K.shadow(150) + K.shadow(372) + K.shadow(280, 62, 289) +
    K.person({ x: 232, y: 288, s: .6, shirt: 'var(--der)', skin: 3, hair: 'short', hc: 'var(--hair3)', beard: 'var(--hair3)' }) +
    K.person({ x: 284, y: 288, s: .6, shirt: 'var(--die)', dress: 'var(--die)', skin: 2, hair: 'long', armL: 'hold' }) +
    K.person({ x: 326, y: 288, s: .4, shirt: 'var(--das)', skin: 3, hair: 'curly', armR: 'up' }) +
    K.person({ x: 150, shirt: 'var(--nom)', skin: 1, hair: 'curly', armR: 'chest', face: 'open' }) +
    K.person({ x: 372, shirt: 'var(--akk)', skin: 4, hair: 'short', hc: 'var(--hair3)', armL: 'wave' }) +
    K.tag(226, 152, 'er', 'der') + K.tag(290, 152, 'sie', 'die') + K.tag(326, 198, 'es', 'das') + K.bubble(160, 92, '*Ich* bin Amara. Und *du*?', { tail: 'l' }) + K.bubble(388, 112, '*Ich* bin Jonas.', { tail: 'c' }),
    'Amara und Jonas stellen sich vor. Im Hintergrund: ein Mann, eine Frau und ein Kind.') }));
