/* Kapitel 83 (C1). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 483,
 "level": "C1",
 "group": "Sätze umformen",
 "title": "Nomengruppen mit Attributen aufbauen und auflösen",
 "kicker": "der frisch gestrichene Zaun hinter dem Haus",
 "intro": "In Sachtexten hängen an einem einzigen Nomen oft viele Informationen: davor Adjektive und Partizipien, dahinter Genitive, Relativsätze oder Infinitive. Du lernst, das Kernnomen schnell zu finden und lange Attribute in Relativsätze umzuformen – und umgekehrt.",
 "hero": "Die seit Wochen geplante Reise, von der Amara so lange geträumt hatte, beginnt morgen.",
 "scene": {
  "kind": "attribute-orbit",
  "bubble": "der frisch gestrichene *Zaun*, der unser Grundstück begrenzt",
  "label": "Alle Attribute kreisen um ein Kernnomen.",
  "alt": "Das Nomen Zaun in der Mitte; links das Attribut frisch gestrichen, rechts der Relativsatz der unser Grundstück begrenzt.",
  "noun": "Zaun",
  "left": "der frisch gestrichene",
  "right": "der unser Grundstück begrenzt"
 },
 "understand": [
  {
   "type": "note",
   "title": "Zuerst das Kernnomen suchen",
   "text": "Lange Nomengruppen liest du von der Mitte aus: Welches Nomen ist das Bezugswort, auf das sich alles andere bezieht? In „Die {e:gestern im Rathaus vorgestellten} Pläne {e:der Stadtverwaltung} {e:für einen neuen Radweg} stoßen auf Kritik.“ ist es {n:Pläne}. Alles links davon (Linksattribute) und alles rechts davon (Rechtsattribute) beschreibt dieses eine Nomen genauer.",
   "scene": {
    "kind": "attribute-orbit",
    "bubble": "die gestern vorgestellten *Pläne* der Stadtverwaltung",
    "label": "Ein Kernnomen, Attribute auf beiden Seiten.",
    "alt": "Das Nomen Pläne in der Mitte, links gestern vorgestellten, rechts der Stadtverwaltung.",
    "noun": "Pläne",
    "left": "die gestern vorgestellten",
    "right": "der Stadtverwaltung"
   }
  },
  {
   "type": "grid",
   "title": "Was rechts vom Nomen stehen kann",
   "head": [
    "Form",
    "Beispiel"
   ],
   "rows": [
    [
     "Genitivattribut",
     "die Werkstatt {e:meines Onkels}"
    ],
    [
     "Relativsatz",
     "die Werkstatt, {e:die er 1998 eröffnet hat},"
    ],
    [
     "Präposition + Nomen",
     "die Werkstatt {e:am Stadtrand}"
    ],
    [
     "Adverb",
     "die Werkstatt {e:nebenan}"
    ],
    [
     "Apposition (zwischen Kommas)",
     "die Werkstatt, {e:ein kleiner Familienbetrieb},"
    ],
    [
     "Infinitiv mit zu",
     "der Plan, {e:die Werkstatt zu vergrößern}"
    ],
    [
     "Nebensatz mit dass",
     "die Hoffnung, {e:dass die Werkstatt überlebt}"
    ],
    [
     "Vergleich mit als / wie",
     "eine Werkstatt {e:wie diese}; größere Hallen {e:als unsere}"
    ]
   ],
   "foot": "Infinitiv- und dass-Sätze hängen meist an abstrakten Nomen wie Plan, Hoffnung, Angst, Entschluss. Ein Vergleich mit als braucht links vom Nomen einen Komparativ (größere Hallen als unsere)."
  },
  {
   "type": "grid",
   "title": "Was links vom Nomen stehen kann",
   "head": [
    "Form",
    "Beispiel"
   ],
   "rows": [
    [
     "Adjektiv, auch erweitert",
     "die {e:erstaunlich ruhige} Werkstatt"
    ],
    [
     "Partizip I, auch erweitert",
     "die {e:seit Jahren gut laufende} Werkstatt"
    ],
    [
     "Partizip II, auch erweitert",
     "die {e:2019 gründlich renovierte} Werkstatt"
    ],
    [
     "Modalpartizip (zu + Partizip I), auch erweitert",
     "die {e:bis Freitag zu räumende} Werkstatt"
    ],
    [
     "Komparativ (mit als rechts)",
     "{e:modernere} Maschinen als unsere"
    ]
   ],
   "foot": "Partizipien als Adjektive: siehe Kapitel 58. Das Modalpartizip mit zu: siehe Kapitel 17. Linksattribute werden wie Adjektive dekliniert."
  },
  {
   "type": "cards",
   "title": "So wird ein Linksattribut erweitert",
   "items": [
    {
     "t": "Zahlwort",
     "icon": "hash",
     "p": "steht ganz vorn",
     "ex": "die {e:zwei} alten Kartons"
    },
    {
     "t": "Reflexivpronomen",
     "icon": "repeat",
     "p": "bleibt beim Partizip I erhalten",
     "ex": "die {e:sich} stapelnden Kartons"
    },
    {
     "t": "Angabe mit Präposition",
     "icon": "map-pin",
     "p": "Ort, Zeit, Grund …",
     "ex": "die {e:seit Monaten in der Garage} stehenden Kartons"
    },
    {
     "t": "Adverb",
     "icon": "gauge",
     "p": "Art und Weise, Grad",
     "ex": "die {e:unaufhaltsam} wachsenden Stapel"
    }
   ],
   "foot": "Alle Erweiterungen stehen vor dem Adjektiv oder Partizip; das Adjektiv bzw. Partizip steht direkt vor dem Nomen: Die zwei alten, sich seit Monaten in der Garage unaufhaltsam stapelnden Kartons müssen weg. Gleichrangige Linksattribute (man könnte und dazwischen setzen) trennt ein Komma; ein Zahlwort davor bekommt kein Komma."
  },
  {
   "type": "grid",
   "title": "Partizipialattribut und Relativsatz umformen",
   "head": [
    "Linksattribut",
    "Relativsatz",
    "Darauf achten"
   ],
   "rows": [
    [
     "Partizip I: der {e:sich verbeugende} Pianist",
     "der Pianist, der sich verbeugt / verbeugte",
     "Aktiv, gleichzeitig mit dem Hauptsatz; sich bleibt; das Tempus folgt dem Hauptsatz (Präsens oder Präteritum)."
    ],
    [
     "Partizip II: der {e:gestimmte} Flügel",
     "der Flügel, der gestimmt wurde / der gestimmt ist",
     "Passiv: Der Vorgang ist wichtig. Partizip II + sein: Der Zustand ist wichtig."
    ],
    [
     "Partizip II eines reflexiven Verbs: die {e:verkleideten} Kinder",
     "die Kinder, die verkleidet wurden / die verkleidet sind / die sich verkleidet haben",
     "Im Attribut fällt sich weg. Im Relativsatz: Vorgang (Passiv), Zustand (sein) oder abgeschlossene Handlung (Perfekt mit sich)."
    ],
    [
     "mit Täter: der {e:von einer Tierärztin untersuchte} Hund",
     "der Hund, den eine Tierärztin untersucht hat",
     "Wer mit von oder durch genannt ist, wird im Relativsatz Subjekt eines Aktivsatzes (Passiv: siehe Kapitel 14)."
    ],
    [
     "intransitives Verb mit sein: die {e:verwelkten} Blumen",
     "die Blumen, die verwelkt sind / die verwelkten",
     "Aktiv in der Vergangenheit (Perfekt oder Präteritum)."
    ],
    [
     "Modalpartizip: die {e:zu unterschreibenden} Formulare",
     "die Formulare, die unterschrieben werden müssen / sollen / können; die Formulare, die zu unterschreiben sind",
     "Modalverb + Passiv, alternativ sein + zu + Infinitiv; welches Modalverb gemeint ist, zeigt der Kontext."
    ]
   ],
   "foot": "Beim Umformen bleiben Zeitbezug, Aktiv oder Passiv und die Modalität (muss, soll, kann) gleich.",
   "scene": {
    "kind": "participle",
    "bubble": "die *verwelkten* Blumen → die Blumen, die *verwelkt sind*",
    "label": "Partizip links, Relativsatz rechts",
    "alt": "Ein Linksattribut mit Partizip wird zu einem Relativsatz rechts vom Nomen."
   }
  },
  {
   "type": "note",
   "title": "Nicht jedes Partizip II eines sein-Verbs passt",
   "text": "Ein Partizip II von sein-Verben (Perfekt mit sein) kann nur dann vor dem Nomen stehen, wenn das Verb ein Ergebnis ausdrückt: {e:der eingeschlafene} Hund, {e:die abgereisten} Gäste, {e:der verunglückte} Radfahrer. Bei Bewegungen ohne Ergebnis geht es nicht: nicht ✗ der gerannte Junge, nicht ✗ die geschwommene Sportlerin – hier braucht man einen Relativsatz (der Junge, der gerannt ist)."
  },
  {
   "type": "merk",
   "text": "Erst das {v:Kernnomen} finden, dann links und rechts lesen. Partizip I = {v:aktiv und gleichzeitig}, Partizip II = {v:passiv oder abgeschlossen}, zu + Partizip I = {v:muss / soll / kann + Passiv}."
  }
 ],
 "examples": [
  "Die {e:seit dem Frühjahr leer stehende} Fabrikhalle {e:am Hafen} wird zu einem Kulturzentrum umgebaut.",
  "Der Antrag {e:des Vereins}, {e:die Halle für Konzerte zu nutzen}, wurde genehmigt.",
  "Die {e:von einer Architektin aus Lagos entworfenen} Pläne sehen eine Dachterrasse vor.",
  "Die Pläne, {e:die eine Architektin aus Lagos entworfen hat}, sehen eine Dachterrasse vor.",
  "Die {e:noch zu klärenden} Fragen betreffen vor allem den Lärmschutz.",
  "Bessere Bedingungen {e:als in der alten Halle} gibt es in der Stadt kaum."
 ],
 "exercises": [
  {
   "id": "ga83-u1",
   "type": "choice",
   "title": "Wer ist hier die Sonne?",
   "instr": "Lies den Satz und wähle das Kernnomen, sein Linksattribut und sein Rechtsattribut (ohne Artikel).",
   "source": {
    "chapter": 83,
    "exercise": "1"
   },
   "items": [
    "Wegen der seit Montag andauernden Bauarbeiten am Bahnhof fahren die Busse heute eine Umleitung. – Kernnomen: ((Bauarbeiten|Montag|Bahnhof)) · links: ((seit Montag andauernden|andauernden|seit Montag)) · rechts: ((am Bahnhof|eine Umleitung|heute))",
    "Die lange erwartete Entscheidung des Gerichts, die Mieten nicht zu erhöhen, fiel gestern. – Kernnomen: ((Entscheidung|Gerichts|Mieten)) · links: ((lange erwartete|erwartete|lange)) · rechts 1: ((des Gerichts|gestern|die Mieten)) · rechts 2: ((die Mieten nicht zu erhöhen|fiel gestern|nicht zu erhöhen))",
    "Ein kleiner, kaum bekannter Verlag aus Graz hat den Preis gewonnen. – Kernnomen: ((Verlag|Graz|Preis)) · links: ((kleiner, kaum bekannter|kaum bekannter|kleiner)) · rechts: ((aus Graz|den Preis|hat gewonnen))",
    "In der von Freiwilligen betriebenen Fahrradwerkstatt, die jeden Samstag öffnet, kann man Räder reparieren lassen. – Kernnomen: ((Fahrradwerkstatt|Freiwilligen|Räder)) · links: ((von Freiwilligen betriebenen|betriebenen|von Freiwilligen)) · rechts: ((die jeden Samstag öffnet|jeden Samstag|Räder reparieren lassen))",
    "Die neu gewählten Mitglieder des Jugendrats besuchten gestern verschiedene Schulen wie die Gesamtschule am Fluss und das Lessing-Gymnasium. – Kernnomen 1: ((Mitglieder|Jugendrats|Schulen)) · links 1: ((neu gewählten|gewählten|neu)) · rechts 1: ((des Jugendrats|gestern|verschiedene Schulen)) · Kernnomen 2: ((Schulen|Gesamtschule|Fluss)) · links 2: ((verschiedene|besuchten gestern|gestern)) · rechts 2: ((wie die Gesamtschule am Fluss und das Lessing-Gymnasium|am Fluss|und das Lessing-Gymnasium))",
    "Eine bessere Lösung als die bisherige Notunterkunft wird dringend gesucht. – Kernnomen: ((Lösung|Notunterkunft|Eine)) · links: ((bessere|bisherige|dringend)) · rechts: ((als die bisherige Notunterkunft|wird dringend gesucht|die bisherige))"
   ],
   "perGap": true
  },
  {
   "id": "ga83-u2",
   "type": "type",
   "title": "Wohnungssuche: Nomengruppen bauen",
   "commas": true,
   "instr": "Bilde aus den Angaben eine einzige Nomengruppe mit dem Bezugswort am Anfang. Halte die Reihenfolge der Angaben ein und setze die nötigen Kommas (zwischen gleichrangigen Linksattributen, vor Relativ- und Infinitivsätzen).",
   "source": {
    "chapter": 83,
    "exercise": "2"
   },
   "items": [
    {
     "q": "die Wohnung · sie ist hell (Adjektiv) · sie liegt am Park (erweitertes Partizip)",
     "pre": "",
     "end": "",
     "ok": [
      "die helle, am Park liegende Wohnung"
     ]
    },
    {
     "q": "die Miete · sie ist niedrig (Adjektiv) · viele Studierende zahlen sie (Relativsatz)",
     "pre": "",
     "end": "",
     "ok": [
      "die niedrige Miete, die viele Studierende zahlen"
     ]
    },
    {
     "q": "das Besichtigen · es passiert gründlich (Adjektiv) · eine Wohnung wird besichtigt (Genitiv)",
     "pre": "",
     "end": "",
     "ok": [
      "das gründliche Besichtigen einer Wohnung"
     ]
    },
    {
     "q": "die Erwartungen · sie sind hoch (Adjektiv) · die Vermieterin hat sie (Genitiv) · sie schrecken viele ab (Relativsatz)",
     "pre": "",
     "end": "",
     "ok": [
      "die hohen Erwartungen der Vermieterin, die viele abschrecken"
     ]
    },
    {
     "q": "ein Mietvertrag · er wurde vor 20 Jahren unterschrieben (erweitertes Partizip) · er ist ungültig (Adjektiv) · niemand kann ihn mehr finden (Relativsatz)",
     "pre": "",
     "end": "",
     "ok": [
      "ein vor 20 Jahren unterschriebener, ungültiger Mietvertrag, den niemand mehr finden kann",
      "ein vor zwanzig Jahren unterschriebener, ungültiger Mietvertrag, den niemand mehr finden kann",
      "ein vor 20 Jahren unterschriebener ungültiger Mietvertrag, den niemand mehr finden kann",
      "ein vor zwanzig Jahren unterschriebener ungültiger Mietvertrag, den niemand mehr finden kann"
     ]
    },
    {
     "q": "das Zimmer · ich wünsche es mir seit Langem (erweitertes Partizip) · es ist ruhig (Adjektiv) · es liegt im Dachgeschoss (Präposition und Nomen)",
     "pre": "",
     "end": "",
     "ok": [
      "das seit Langem gewünschte, ruhige Zimmer im Dachgeschoss",
      "das seit langem gewünschte, ruhige Zimmer im Dachgeschoss",
      "das seit Langem gewünschte ruhige Zimmer im Dachgeschoss",
      "das von mir seit Langem gewünschte, ruhige Zimmer im Dachgeschoss",
      "das von mir seit Langem gewünschte ruhige Zimmer im Dachgeschoss",
      "das seit langem gewünschte ruhige Zimmer im Dachgeschoss",
      "das von mir seit langem gewünschte, ruhige Zimmer im Dachgeschoss",
      "das von mir seit langem gewünschte ruhige Zimmer im Dachgeschoss"
     ]
    },
    {
     "q": "der Vermieter · er wohnt im Erdgeschoss (erweitertes Partizip) · er hat die Anzeige geschrieben (Relativsatz)",
     "pre": "",
     "end": "",
     "ok": [
      "der im Erdgeschoss wohnende Vermieter, der die Anzeige geschrieben hat"
     ]
    },
    {
     "q": "ein Treppenhaus · man pflegt es regelmäßig (erweitertes Partizip) · es gibt keinen Staub darin (Adjektiv auf -frei)",
     "pre": "",
     "end": "",
     "ok": [
      "ein regelmäßig gepflegtes, staubfreies Treppenhaus",
      "ein regelmäßig gepflegtes staubfreies Treppenhaus"
     ]
    },
    {
     "q": "die Ungeduld · sie ist in den letzten Wochen gewachsen (erweitertes Partizip) · ich will endlich umziehen (Infinitiv + zu)",
     "pre": "",
     "end": "",
     "ok": [
      "die in den letzten Wochen gewachsene Ungeduld, endlich umzuziehen"
     ]
    },
    {
     "q": "die Kaution · sie muss vor dem Einzug überwiesen werden (erweitertes modales Partizip) · ihre Höhe darf drei Monatsmieten nicht überschreiten (Relativsatz)",
     "pre": "",
     "end": "",
     "ok": [
      "die vor dem Einzug zu überweisende Kaution, deren Höhe drei Monatsmieten nicht überschreiten darf"
     ]
    },
    {
     "q": "die Erleichterung · sie ist riesig (Adjektiv) · mein Mitbewohner ist erleichtert (Genitiv) · wir haben endlich etwas gefunden (Infinitiv + zu)",
     "pre": "",
     "end": "",
     "ok": [
      "die riesige Erleichterung meines Mitbewohners, endlich etwas gefunden zu haben"
     ]
    }
   ]
  },
  {
   "id": "ga83-u3",
   "type": "type",
   "title": "Haushaltsgeräte: Relativsatz → Partizip",
   "commas": true,
   "instr": "Forme den Relativsatz in ein Linksattribut mit Partizip I, Partizip II oder zu + Partizip I um. Schreib nur die neue Nomengruppe.",
   "source": {
    "chapter": 83,
    "exercise": "3"
   },
   "items": [
    {
     "q": "ein Staubsauger, der allein navigiert, …",
     "pre": "",
     "end": "",
     "ok": [
      "ein allein navigierender Staubsauger"
     ]
    },
    {
     "q": "ein Gerät, das letztes Jahr entwickelt wurde, …",
     "pre": "",
     "end": "",
     "ok": [
      "ein letztes Jahr entwickeltes Gerät",
      "ein im letzten Jahr entwickeltes Gerät"
     ]
    },
    {
     "q": "eine Funktion, die Strom spart, …",
     "pre": "",
     "end": "",
     "ok": [
      "eine stromsparende Funktion",
      "eine Strom sparende Funktion"
     ]
    },
    {
     "q": "der neue Rasenmäher, den eine Studentin konstruiert hat, …",
     "pre": "",
     "end": "",
     "ok": [
      "der neue, von einer Studentin konstruierte Rasenmäher",
      "der neue von einer Studentin konstruierte Rasenmäher",
      "der von einer Studentin konstruierte neue Rasenmäher"
     ]
    },
    {
     "q": "das Fenster, das mit einem Regensensor ausgestattet ist, …",
     "pre": "",
     "end": "",
     "ok": [
      "das mit einem Regensensor ausgestattete Fenster"
     ]
    },
    {
     "q": "die Kaffeemaschine, die gerade abgekühlt ist, …",
     "pre": "",
     "end": "",
     "ok": [
      "die gerade abgekühlte Kaffeemaschine"
     ]
    },
    {
     "q": "ein Roboter, der per App gesteuert werden kann, …",
     "pre": "",
     "end": "",
     "ok": [
      "ein per App zu steuernder Roboter"
     ]
    },
    {
     "q": "die neue Waschmaschine, die noch einmal auf Lecks geprüft werden muss, …",
     "pre": "",
     "end": "",
     "ok": [
      "die neue, noch einmal auf Lecks zu prüfende Waschmaschine",
      "die neue noch einmal auf Lecks zu prüfende Waschmaschine",
      "die noch einmal auf Lecks zu prüfende neue Waschmaschine"
     ]
    },
    {
     "q": "das Programm, das überall installiert werden kann, …",
     "pre": "",
     "end": "",
     "ok": [
      "das überall zu installierende Programm"
     ]
    }
   ]
  },
  {
   "id": "ga83-u4",
   "type": "type",
   "title": "Bienen und Hummeln: Partizip → Relativsatz",
   "commas": true,
   "instr": "Ersetze das (erweiterte) Partizip durch einen Relativsatz. Der Rest des Satzes steht schon da; schreib nur den Relativsatz.",
   "source": {
    "chapter": 83,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Die früh im Jahr ausfliegenden Hummeln sammeln schon bei kühlem Wetter Nektar.",
     "pre": "Die Hummeln,",
     "end": ", sammeln schon bei kühlem Wetter Nektar.",
     "ok": [
      "die früh im Jahr ausfliegen"
     ]
    },
    {
     "q": "Bei einem zwischen den Blüten hin und her fliegenden und laut summenden Insekt handelt es sich oft um eine Honigbiene.",
     "pre": "Bei einem Insekt,",
     "end": ", handelt es sich oft um eine Honigbiene.",
     "ok": [
      "das zwischen den Blüten hin und her fliegt und laut summt"
     ]
    },
    {
     "q": "Die Arbeiterinnen haben einen dicht mit feinen Haaren besetzten Körper.",
     "pre": "Die Arbeiterinnen haben einen Körper,",
     "end": ".",
     "ok": [
      "der dicht mit feinen Haaren besetzt ist",
      "der mit feinen Haaren dicht besetzt ist"
     ]
    },
    {
     "q": "Die Mauerbiene erkennt man an ihrem bis zum Hinterleib rötlich schimmernden Pelz.",
     "pre": "Die Mauerbiene erkennt man an ihrem Pelz,",
     "end": ".",
     "ok": [
      "der bis zum Hinterleib rötlich schimmert"
     ]
    },
    {
     "q": "In den aus mehreren Tausend Tieren bestehenden Völkern gibt es nur eine Königin.",
     "pre": "In den Völkern,",
     "end": ", gibt es nur eine Königin.",
     "ok": [
      "die aus mehreren Tausend Tieren bestehen",
      "die aus mehreren tausend Tieren bestehen"
     ]
    },
    {
     "q": "Die Pollen sammelnden Bienen bestäuben dabei viele Pflanzen.",
     "pre": "Die Bienen,",
     "end": ", bestäuben dabei viele Pflanzen.",
     "ok": [
      "die Pollen sammeln"
     ]
    },
    {
     "q": "Die am Dienstag stundenlang umherfliegende Sammlerin fand kaum noch Blüten.",
     "pre": "Die Sammlerin,",
     "end": ", fand kaum noch Blüten.",
     "ok": [
      "die am Dienstag stundenlang umherflog"
     ]
    }
   ]
  },
  {
   "id": "ga83-u5",
   "type": "type",
   "title": "Gemeinschaftsgarten: Relativsatz → erweitertes Partizip",
   "commas": true,
   "instr": "Forme den Relativsatz in ein erweitertes Partizip vor dem Nomen um. Schreib die Nomengruppe; der Rest des Satzes steht schon da.",
   "source": {
    "chapter": 83,
    "exercise": "5"
   },
   "items": [
    {
     "q": "Pflanzen, die sich selbst aussäen, sind im Gemeinschaftsgarten sehr beliebt.",
     "pre": "",
     "end": "sind im Gemeinschaftsgarten sehr beliebt.",
     "ok": [
      "Sich selbst aussäende Pflanzen"
     ]
    },
    {
     "q": "Chemischer Dünger ist eine Methode, die nicht zu empfehlen ist.",
     "pre": "Chemischer Dünger ist",
     "end": ".",
     "ok": [
      "eine nicht zu empfehlende Methode"
     ]
    },
    {
     "q": "Deshalb verwenden die Mitglieder Kompost, den sie selbst herstellen.",
     "pre": "Deshalb verwenden die Mitglieder",
     "end": ".",
     "ok": [
      "selbst hergestellten Kompost",
      "von ihnen selbst hergestellten Kompost"
     ]
    },
    {
     "q": "Die Beete, die zweimal pro Woche gegossen werden, tragen besonders viel.",
     "pre": "",
     "end": "tragen besonders viel.",
     "ok": [
      "Die zweimal pro Woche gegossenen Beete"
     ]
    },
    {
     "q": "Ein Igel, der sich unter der Hecke versteckt, frisst die Schnecken.",
     "pre": "",
     "end": "frisst die Schnecken.",
     "ok": [
      "Ein sich unter der Hecke versteckender Igel"
     ]
    },
    {
     "q": "Diese Methode, die in vielen Bio-Betrieben angewendet wird, kommt ohne Gift aus.",
     "pre": "",
     "end": "kommt ohne Gift aus.",
     "ok": [
      "Diese in vielen Bio-Betrieben angewendete Methode",
      "Diese in vielen Bio-Betrieben angewandte Methode"
     ]
    },
    {
     "q": "Nach mehreren Versuchen, die unter Anleitung einer Gärtnerin durchgeführt wurden, waren alle zufrieden.",
     "pre": "",
     "end": "waren alle zufrieden.",
     "ok": [
      "Nach mehreren unter Anleitung einer Gärtnerin durchgeführten Versuchen"
     ]
    },
    {
     "q": "Diese Praxis, die von Fachleuten als umweltschonend bewertet wurde, spart viel Geld.",
     "pre": "",
     "end": "spart viel Geld.",
     "ok": [
      "Diese von Fachleuten als umweltschonend bewertete Praxis",
      "Diese als umweltschonend von Fachleuten bewertete Praxis"
     ]
    }
   ]
  },
  {
   "id": "ga83-u6",
   "type": "type",
   "title": "Laborordnung: das Modalpartizip",
   "commas": true,
   "instr": "Ersetze den Relativsatz durch ein Modalpartizip (zu + Partizip I). Schreib die Nomengruppe; der Rest des Satzes steht schon da.",
   "source": {
    "chapter": 83,
    "exercise": "6"
   },
   "items": [
    {
     "q": "Die Sicherheitsregeln, die von allen Studierenden eingehalten werden müssen, hängen an der Tür.",
     "pre": "",
     "end": "hängen an der Tür.",
     "ok": [
      "Die von allen Studierenden einzuhaltenden Sicherheitsregeln"
     ]
    },
    {
     "q": "Geräte, die sofort repariert werden müssen, meldet man der Laborleitung.",
     "pre": "",
     "end": "meldet man der Laborleitung.",
     "ok": [
      "Sofort zu reparierende Geräte"
     ]
    },
    {
     "q": "Versuche, die wiederholt werden sollen, werden in der Teambesprechung geplant.",
     "pre": "",
     "end": "werden in der Teambesprechung geplant.",
     "ok": [
      "Zu wiederholende Versuche"
     ]
    },
    {
     "q": "Proben, die rechtzeitig online angemeldet werden müssen, werden dienstags abgeholt.",
     "pre": "",
     "end": "werden dienstags abgeholt.",
     "ok": [
      "Rechtzeitig online anzumeldende Proben",
      "Online rechtzeitig anzumeldende Proben"
     ]
    },
    {
     "q": "Chemikalien, die entsorgt werden sollen, dürfen erst am Abholtag in den Flur gestellt werden.",
     "pre": "",
     "end": "dürfen erst am Abholtag in den Flur gestellt werden.",
     "ok": [
      "Zu entsorgende Chemikalien"
     ]
    },
    {
     "q": "Glas, das getrennt gesammelt werden muss, kommt in die blaue Kiste.",
     "pre": "",
     "end": "kommt in die blaue Kiste.",
     "ok": [
      "Getrennt zu sammelndes Glas"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Kurz und kompakt sagen",
  "intro": "Mach aus dem Relativsatz ein Linksattribut. Sprich die ganze Nomengruppe laut.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "n",
      "package",
      "die Pakete"
     ],
     [
      "e",
      "",
      "sie wurden gestern geliefert"
     ]
    ],
    "say": "die gestern {e:gelieferten} Pakete"
   },
   {
    "cue": [
     [
      "n",
      "baby",
      "das Kind"
     ],
     [
      "e",
      "",
      "es lacht laut"
     ]
    ],
    "say": "das laut {e:lachende} Kind"
   },
   {
    "cue": [
     [
      "n",
      "file-text",
      "die Rechnungen"
     ],
     [
      "e",
      "",
      "sie müssen bis Montag bezahlt werden"
     ]
    ],
    "say": "die bis Montag {e:zu bezahlenden} Rechnungen"
   },
   {
    "cue": [
     [
      "n",
      "train-front",
      "der Zug"
     ],
     [
      "e",
      "",
      "er ist gerade angekommen"
     ]
    ],
    "say": "der gerade {e:angekommene} Zug"
   },
   {
    "cue": [
     [
      "n",
      "users",
      "die Gäste"
     ],
     [
      "e",
      "",
      "sie unterhalten sich angeregt"
     ]
    ],
    "say": "die sich angeregt {e:unterhaltenden} Gäste"
   },
   {
    "cue": [
     [
      "n",
      "book-open",
      "der Roman"
     ],
     [
      "e",
      "",
      "eine Autorin aus Accra hat ihn geschrieben"
     ]
    ],
    "say": "der von einer Autorin aus Accra {e:geschriebene} Roman"
   },
   {
    "cue": [
     [
      "n",
      "key-round",
      "das Schloss"
     ],
     [
      "e",
      "",
      "es kann leicht geöffnet werden"
     ]
    ],
    "say": "das leicht {e:zu öffnende} Schloss"
   }
  ]
 },
 "source": {
  "chapter": 83,
  "partners": []
 },
 "exercisePaging": true
});
