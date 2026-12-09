/* Kapitel 20 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 109,
 "level": "B2",
 "group": "Präpositionen",
 "title": "Wo oder wohin? Präpositionen mit Dativ und Akkusativ",
 "kicker": "Läufst du im Wald oder in den Wald?",
 "intro": "Neun Präpositionen können den Dativ oder den Akkusativ verlangen. Welcher Fall richtig ist, hängt davon ab, ob du einen Ort beschreibst oder ein Ziel. Hier übst du die Regel, die Kurzformen und Ländernamen mit Artikel.",
 "hero": "Die Katze sitzt nicht mehr auf dem Boden – sie springt gerade auf den Schrank.",
 "scene": {
  "kind": "spatial",
  "relation": "auf",
  "bubble": "Die Katze springt *auf den* Schrank.",
  "label": "Wo? · Wohin?",
  "alt": "Die Katze springt auf den Schrank. Wo? · Wohin?"
 },
 "understand": [
  {
   "type": "grid",
   "title": "Neun Präpositionen, zwei Fälle",
   "head": [
    "Präposition",
    "Wo? → Dativ",
    "Wohin? → Akkusativ"
   ],
   "rows": [
    [
     "in",
     "Das Handy liegt {d:in der Tasche}.",
     "Ich stecke das Handy {a:in die Tasche}."
    ],
    [
     "an",
     "Das Poster hängt {d:an der Wand}.",
     "Ich hänge das Poster {a:an die Wand}."
    ],
    [
     "auf",
     "Die Vase steht {d:auf dem Tisch}.",
     "Ich stelle die Vase {a:auf den Tisch}."
    ],
    [
     "über",
     "Die Lampe hängt {d:über dem Sofa}.",
     "Ich hänge die Lampe {a:über das Sofa}."
    ],
    [
     "unter",
     "Die Schuhe stehen {d:unter dem Bett}.",
     "Ich schiebe die Schuhe {a:unter das Bett}."
    ],
    [
     "vor",
     "Das Rad steht {d:vor dem Haus}.",
     "Ich stelle das Rad {a:vor das Haus}."
    ],
    [
     "hinter",
     "Der Hund schläft {d:hinter dem Sofa}.",
     "Der Hund kriecht {a:hinter das Sofa}."
    ],
    [
     "neben",
     "Die Lampe steht {d:neben dem Bett}.",
     "Ich stelle die Lampe {a:neben das Bett}."
    ],
    [
     "zwischen",
     "Der Sessel steht {d:zwischen den Regalen}.",
     "Ich stelle den Sessel {a:zwischen die Regale}."
    ]
   ],
   "foot": "Nennt die Präposition einen Ort oder eine Situation (Frage Wo?), folgt der Dativ. Nennt sie ein Ziel oder eine Richtung (Frage Wohin?), folgt der Akkusativ. Weil der Fall wechselt, heißen diese neun Präpositionen Wechselpräpositionen. zwischen steht meist mit zwei Dingen oder einem Plural.",
   "scene": {
    "kind": "spatial",
    "relation": "zwischen",
    "bubble": "Der Sessel steht *zwischen den* Regalen.",
    "label": "Wo? Dativ · Wohin? Akkusativ",
    "alt": "Der Sessel steht zwischen den Regalen. Wo? Dativ, Wohin? Akkusativ"
   }
  },
  {
   "type": "cards",
   "title": "Bewegung ist nicht gleich Richtung",
   "items": [
    {
     "t": "Bewegung an einem Ort → Dativ",
     "icon": "repeat",
     "p": "Auch mit einem Bewegungsverb steht der Dativ, wenn die Bewegung innerhalb eines Ortes bleibt.",
     "ex": "Lena joggt jeden Morgen {d:im Wald}."
    },
    {
     "t": "Bewegung zu einem Ziel → Akkusativ",
     "icon": "arrow-right",
     "p": "Der Akkusativ zeigt: Am Ende ist man an einem neuen Ort.",
     "ex": "Lena joggt {a:in den Wald} und dann wieder nach Hause."
    },
    {
     "t": "Verbpaare",
     "icon": "layers",
     "p": "Wohin + Akkusativ: stellen, legen, setzen, hängen (hängte). Wo + Dativ: stehen, liegen, sitzen, hängen (hing).",
     "ex": "Ich {v:lege} das Buch {a:auf den Tisch}. Jetzt {v:liegt} es {d:auf dem Tisch}."
    },
    {
     "t": "Ohne Ortswechsel trotz Ziel?",
     "icon": "help-circle",
     "p": "Frag dich: Wechselt das Ding oder die Person den Ort? Ja → Akkusativ, nein → Dativ.",
     "ex": "Das Auto hält {d:an der Ampel}. Das Auto fährt {a:an die Ampel}."
    }
   ],
   "scene": {
    "kind": "route",
    "bubble": "Lena joggt *in den* Wald.",
    "label": "Ziel → Akkusativ",
    "alt": "Lena joggt in den Wald. Ziel → Akkusativ"
   }
  },
  {
   "type": "grid",
   "title": "Kurzformen",
   "head": [
    "Präposition + Artikel",
    "Kurzform",
    "Beispiel"
   ],
   "rows": [
    [
     "in + dem",
     "im",
     "Wir sitzen {d:im} Garten."
    ],
    [
     "an + dem",
     "am",
     "Er wartet {d:am} Eingang."
    ],
    [
     "an + das",
     "ans",
     "Wir fahren {a:ans} Meer."
    ],
    [
     "in + das",
     "ins",
     "Sie geht {a:ins} Kino."
    ]
   ],
   "foot": "Diese vier Kurzformen sind Standard. Gesprochen hört man außerdem aufs, übers, unters, vors, hinters (Sie springt aufs Sofa). Die lange Form (in dem, an das) betont den Artikel: in dem Garten, der hinter dem Haus liegt."
  },
  {
   "type": "cards",
   "title": "Länder mit Artikel",
   "items": [
    {
     "t": "feminin",
     "icon": "flag",
     "ws": [
      "die Schweiz",
      "die Türkei",
      "die Slowakei",
      "die Ukraine",
      "die Mongolei",
      "die Dominikanische Republik",
      "die EU"
     ],
     "ex": "Wir fahren {a:in die Schweiz}. Wir wohnen {d:in der Schweiz}."
    },
    {
     "t": "maskulin",
     "icon": "flag",
     "ws": [
      "der Sudan",
      "der Irak",
      "der Jemen",
      "der Libanon"
     ],
     "ex": "Er reist {a:in den Libanon}. Er arbeitet {d:im Libanon}."
    },
    {
     "t": "Plural",
     "icon": "flag",
     "ws": [
      "die USA",
      "die Vereinigten Staaten",
      "die Niederlande",
      "die Philippinen"
     ],
     "ex": "Sie fliegt {a:in die USA}. Sie lebt {d:in den USA}. Inseln: {a:auf die Philippinen} – {d:auf den Philippinen}."
    }
   ],
   "foot": "Die meisten Länder haben keinen Artikel: nach Polen, in Polen. Länder mit Artikel verhalten sich wie andere Nomen nach Wechselpräpositionen: Wohin? in + Akkusativ, Wo? in + Dativ. Bei Inselstaaten steht oft auf."
  },
  {
   "type": "note",
   "title": "Texte und Grafiken beschreiben",
   "text": "Für Präsentationen brauchst du feste Verbindungen: {d:im Text}, {d:in der Grafik}, {d:auf dem Foto}, {d:im ersten Abschnitt}, etwas {d:an einem Beispiel} zeigen, einen Text {a:in drei Teile} gliedern, den Schwerpunkt {a:auf ein Thema} legen, den Blick {a:auf die Folgen} lenken."
  },
  {
   "type": "merk",
   "text": "Wo? → {d:Dativ}. Wohin? → {a:Akkusativ}. Gleiche Präposition, anderer Fall: {d:im Park} joggen – {a:in den Park} joggen."
  }
 ],
 "examples": [
  "Die Schlüssel liegen {d:auf dem Regal}.",
  "Leg die Schlüssel bitte {a:auf das Regal}!",
  "Amara hängt das Foto {a:über den Schreibtisch}.",
  "Der Bus hält direkt {d:vor dem Rathaus}.",
  "Nächsten Sommer reisen wir {a:in die Türkei}."
 ],
 "exercises": [
  {
   "id": "ga20-u1a",
   "type": "fill",
   "title": "Bildpaar 1: die Katze und das Sofa",
   "instr": "Lies die Bildbeschreibung und ergänze Präposition und Artikel (Kurzformen wie ins sind erlaubt).",
   "source": {
    "chapter": 20,
    "exercise": "1a"
   },
   "items": [
    "Bild a: Die Katze steht vor dem Sofa und macht sich zum Sprung bereit. → Die Katze springt [[auf das|aufs]] Sofa.",
    "Bild b: Die Katze hüpft wild zwischen den Kissen herum. → Die Katze springt [[auf dem]] Sofa herum."
   ],
   "perGap": true
  },
  {
   "id": "ga20-u1b",
   "type": "fill",
   "title": "Bildpaar 2: das Mädchen und der Wald",
   "instr": "Lies die Bildbeschreibung und ergänze Präposition und Artikel (Kurzformen wie im sind erlaubt).",
   "source": {
    "chapter": 20,
    "exercise": "1b"
   },
   "items": [
    "Bild a: Das Mädchen steht noch am Feldweg und rennt los, auf die ersten Bäume zu. → Das Mädchen läuft [[in den]] Wald.",
    "Bild b: Das Mädchen ist mitten zwischen den Bäumen und dreht dort seine Runde. → Das Mädchen läuft [[im|in dem]] Wald."
   ],
   "perGap": true
  },
  {
   "id": "ga20-u1c",
   "type": "fill",
   "title": "Bildpaar 3: die Radfahrer",
   "instr": "Lies die Bildbeschreibung und ergänze Präposition und Artikel.",
   "source": {
    "chapter": 20,
    "exercise": "1c"
   },
   "items": [
    "Bild a: Die Radfahrer verlassen die Hauptstraße und biegen nach rechts ab. → Die Radfahrer fahren [[auf den]] Radweg.",
    "Bild b: Die Radfahrer rollen schon lange geradeaus, die Hauptstraße ist weit weg. → Die Radfahrer fahren [[auf dem]] Radweg."
   ],
   "perGap": true
  },
  {
   "id": "ga20-u1d",
   "type": "fill",
   "title": "Bildpaar 4: die Kinder und der Zaun",
   "instr": "Lies die Bildbeschreibung und ergänze Präposition und Artikel (Kurzformen wie am sind erlaubt).",
   "source": {
    "chapter": 20,
    "exercise": "1d"
   },
   "items": [
    "Bild a: Die Kinder rennen quer über die Wiese bis zum Zaun. → Die Kinder rennen [[an den]] Zaun.",
    "Bild b: Die Kinder rennen den ganzen Zaun entlang, immer dicht daneben. → Die Kinder rennen [[am|an dem]] Zaun entlang."
   ],
   "perGap": true
  },
  {
   "id": "ga20-u1e",
   "type": "fill",
   "title": "Bildpaar 5: der Vogel und der Käfig",
   "instr": "Lies die Bildbeschreibung und ergänze Präposition und Artikel (Kurzformen wie im sind erlaubt).",
   "source": {
    "chapter": 20,
    "exercise": "1e"
   },
   "items": [
    "Bild a: Die Käfigtür steht offen, und der Vogel kommt von draußen zurück. → Der Vogel fliegt [[in den]] Käfig.",
    "Bild b: Der Käfig ist sehr groß, und der Vogel flattert darin hin und her. → Der Vogel fliegt [[im|in dem]] Käfig hin und her."
   ],
   "perGap": true
  },
  {
   "id": "ga20-u1f",
   "type": "fill",
   "title": "Bildpaar 6: der Junge und der Baum",
   "instr": "Lies die Bildbeschreibung und ergänze Präposition und Artikel.",
   "source": {
    "chapter": 20,
    "exercise": "1f"
   },
   "items": [
    "Bild a: Der Junge steht unten am Stamm und greift nach dem ersten Ast. → Der Junge klettert [[auf den]] Baum.",
    "Bild b: Der Junge ist schon oben zwischen den Ästen und turnt dort herum. → Der Junge klettert [[auf dem]] Baum herum."
   ],
   "perGap": true
  },
  {
   "id": "ga20-u2",
   "type": "fill",
   "title": "Der erste Tag im neuen Büro",
   "instr": "Ergänze Präposition und Artikel in der richtigen Form. Die Präposition steht in Klammern; Kurzformen (im, am, ins, ans, aufs) sind erlaubt.",
   "source": {
    "chapter": 20,
    "exercise": "2"
   },
   "items": [
    "(in) Am Montag zieht unser Team [[ins|in das]] neue Büro.",
    "(in) Die Umzugsfirma stellt die Kartons zuerst [[in den]] Flur.",
    "(an) Mein Schreibtisch steht jetzt direkt [[am|an dem]] Fenster.",
    "(über) [[Über dem]] Schreibtisch hängt eine alte Lampe.",
    "(an) Ich hänge meinen Kalender [[an die]] Wand.",
    "(neben) Dort hängt er jetzt [[neben der]] Tür.",
    "(zwischen) Den Drucker stellen wir [[zwischen die]] beiden Regale.",
    "(auf) Meine Kollegin Selin legt ihre Pflanzen [[auf die]] Fensterbank.",
    "(unter) [[Unter dem]] Tisch liegt noch ein Haufen Kabel.",
    "(neben) Jemand hat die Kaffeemaschine [[neben das]] Waschbecken gestellt.",
    "(neben) Jetzt steht sie [[neben dem]] Waschbecken, aber dort gibt es keine Steckdose.",
    "(hinter) Die Chefin sitzt [[hinter einer|hinter der]] Glaswand.",
    "(an) Wir kleben ein Schild mit ihrem Namen [[an ihre|an die]] Tür.",
    "(in) Die Besprechungen finden künftig [[im|in dem]] großen Raum statt.",
    "(in) Wer zu spät kommt, setzt sich [[in die]] letzte Reihe.",
    "(vor) [[Vor dem]] Eingang parken jetzt alle Fahrräder.",
    "(auf) Am Abend fallen alle müde [[auf das|aufs]] Sofa.",
    "(in) Das Sofa steht übrigens [[in der]] Teeküche.",
    "(über) Mehdi hängt zum Schluss eine Lichterkette [[über das]] Sofa."
   ],
   "perGap": true
  },
  {
   "id": "ga20-u3",
   "type": "choice",
   "title": "Länder mit Artikel",
   "instr": "Wähle die richtige Form. Frag dich: Wo? oder Wohin?",
   "source": {
    "chapter": 20,
    "exercise": "3"
   },
   "items": [
    "Meine Cousine hat ein Jahr ((im|in den)) Irak gearbeitet.",
    "Viele Studierende gehen für ein Semester ((in die|in den)) USA und kommen dann ((aus den|aus der)) USA mit neuen Ideen zurück.",
    "Kato ist ((in den|in die)) Niederlanden geboren, aber jetzt pendelt er täglich ((in die|in der)) Schweiz.",
    "Unser Nachtzug fährt morgen ((in die|in der)) Slowakei.",
    "Sie hat den ganzen Winter ((auf den|in den)) Philippinen verbracht.",
    "Nach drei Jahren ((im|in den)) Sudan geht die Familie nun ((in den|im)) Libanon.",
    "Der Konzern hat Filialen ((in der|in die)) EU und exportiert Maschinen ((in die|in den)) Vereinigten Staaten.",
    "Wir verbringen zwei Wochen ((in der|in die)) Dominikanischen Republik und reisen danach ((in die|in der)) Mongolei.",
    "Wanjiru fliegt morgen ((in die|in der)) Türkei, ihr Bruder wohnt ((in der|in die)) Ukraine und ihre Tante arbeitet ((im|in den)) Jemen."
   ],
   "perGap": true
  },
  {
   "id": "ga20-u4",
   "type": "fill",
   "title": "Eine Präsentation über Lastenräder",
   "instr": "Ergänze in, an oder auf – mit Artikel, wo einer nötig ist – und, wo nötig, die Adjektivendung.",
   "source": {
    "chapter": 20,
    "exercise": "4"
   },
   "items": [
    "[[Im|In dem]] Artikel geht es um das Pendeln mit dem Fahrrad.",
    "[[In der]] Tabelle werden die Mieten in fünf Städten verglichen.",
    "(ohne Artikel) Das lässt sich [[an]] folgend[[em]] Fall zeigen: …",
    "Die Autorin gliedert ihren Bericht [[in]] vier kurz[[e]] Abschnitte.",
    "[[Im|In dem]] letzten Abschnitt zieht sie ein Fazit.",
    "[[In der]] Einleitung liegt der Schwerpunkt [[auf den]] hohen Kosten.",
    "Ich möchte Ihre Aufmerksamkeit nun [[auf die]] Vorteile lenken.",
    "[[Auf dem]] Foto sieht man eine Frau, die ein Lastenrad schiebt.",
    "Bitte schauen Sie [[auf das|aufs]] zweit[[e]] Diagramm oben rechts.",
    "Die Werte [[in der]] rechten Spalte stammen aus dem Jahr 2024."
   ],
   "perGap": true
  },
  {
   "id": "ga20-uwritten16",
   "type": "type",
   "title": "Schon da? Noch unterwegs!",
   "commas": true,
   "instr": "Antworte mit: Noch nicht, ich fahre gerade … Frag dich: Wohin? Verwende die Kurzform ins, wo sie passt.",
   "source": {
    "chapter": 20,
    "training": 15
   },
   "items": [
    {
     "q": "Bist du schon in der Bibliothek?",
     "pre": "",
     "end": ".",
     "ok": [
      "Noch nicht, ich fahre gerade in die Bibliothek"
     ]
    },
    {
     "q": "Bist du schon am See?",
     "pre": "",
     "end": ".",
     "ok": [
      "Noch nicht, ich fahre gerade an den See"
     ]
    },
    {
     "q": "Bist du schon im Kino?",
     "pre": "",
     "end": ".",
     "ok": [
      "Noch nicht, ich fahre gerade ins Kino"
     ]
    },
    {
     "q": "Bist du schon auf dem Markt?",
     "pre": "",
     "end": ".",
     "ok": [
      "Noch nicht, ich fahre gerade auf den Markt"
     ]
    },
    {
     "q": "Bist du schon in der Mensa?",
     "pre": "",
     "end": ".",
     "ok": [
      "Noch nicht, ich fahre gerade in die Mensa"
     ]
    },
    {
     "q": "Bist du schon im Garten?",
     "pre": "",
     "end": ".",
     "ok": [
      "Noch nicht, ich fahre gerade in den Garten"
     ]
    },
    {
     "q": "Bist du schon auf der Baustelle?",
     "pre": "",
     "end": ".",
     "ok": [
      "Noch nicht, ich fahre gerade auf die Baustelle"
     ]
    },
    {
     "q": "Bist du schon am Bahnhof?",
     "pre": "",
     "end": ".",
     "ok": [
      "Noch nicht, ich fahre gerade an den Bahnhof",
      "Noch nicht, ich fahre gerade zum Bahnhof"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Sprich: noch nicht da, aber gleich",
  "intro": "Antworte mit Noch nicht oder Nein, aber … und sag, wohin du gerade gehst oder etwas tust.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Bist du schon im Fitnessstudio?"
     ],
     [
      "a",
      "",
      "gleich gehen"
     ]
    ],
    "say": "Noch nicht, ich fahre gerade {a:ins} Fitnessstudio."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Bist du schon an der Uni?"
     ],
     [
      "a",
      "",
      "gleich fahren"
     ]
    ],
    "say": "Noch nicht, ich radle schon {a:an die} Uni."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Bist du schon auf dem Spielplatz?"
     ],
     [
      "a",
      "",
      "gleich gehen"
     ]
    ],
    "say": "Noch nicht, ich fahre gerade {a:auf den} Spielplatz."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Bist du schon in der Werkstatt?"
     ],
     [
      "a",
      "",
      "gleich gehen"
     ]
    ],
    "say": "Noch nicht, ich fahre gerade {a:in die} Werkstatt."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Ist der Brief schon im Briefkasten?"
     ],
     [
      "a",
      "",
      "gleich werfen"
     ]
    ],
    "say": "Nein, aber ich werfe ihn gleich {a:in den} Briefkasten."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Steht die Milch schon im Kühlschrank?"
     ],
     [
      "a",
      "",
      "gleich stellen"
     ]
    ],
    "say": "Nein, aber ich stelle sie gleich {a:in den} Kühlschrank."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Hängt das Bild schon an der Wand?"
     ],
     [
      "a",
      "",
      "gleich hängen"
     ]
    ],
    "say": "Nein, aber ich hänge es gleich {a:an die} Wand."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Liegt die Decke schon auf dem Sofa?"
     ],
     [
      "a",
      "",
      "gleich legen"
     ]
    ],
    "say": "Nein, aber ich lege sie gleich {a:auf das} Sofa."
   }
  ]
 },
 "source": {
  "chapter": 20,
  "partners": []
 },
 "exercisePaging": true
});
