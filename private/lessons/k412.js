/* Kapitel 12 (C1). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 412,
 "level": "C1",
 "group": "Konjunktiv II",
 "title": "Es hätte nichts geändert: selbst wenn und auch wenn",
 "kicker": "Selbst wenn es geschneit hätte, wären wir gefahren.",
 "intro": "Manchmal würde eine Bedingung gar nichts ändern. Mit den Konnektoren selbst wenn oder auch wenn sagst du im Konjunktiv II, dass das Ergebnis trotzdem dasselbe wäre.",
 "hero": "Auch wenn ich früher losgefahren wäre, hätte ich die Fähre nicht mehr erreicht.",
 "scene": {
  "kind": "conditional",
  "bubble": "*Selbst wenn* ich gerannt *wäre*, *hätte* ich den Bus nicht *erreicht*.",
  "label": "Die Bedingung ändert nichts",
  "alt": "Selbst wenn ich gerannt wäre, hätte ich den Bus nicht erreicht. Die Bedingung ändert nichts"
 },
 "understand": [
  {
   "type": "note",
   "title": "Kurz wiederholt",
   "text": "Irreale Bedingung: Wenn sie ein Fahrrad {v:hätte}, {v:würde} sie mitkommen. Vergangenheit: Wenn sie ein Fahrrad {t:gehabt} {v:hätte}, {v:wäre} sie {t:mitgekommen}."
  },
  {
   "type": "grid",
   "title": "Bedingung oder Gegen-Bedingung?",
   "head": [
    "Satztyp",
    "Beispiel",
    "Bedeutung"
   ],
   "rows": [
    [
     "wenn",
     "Wenn ich gerannt {v:wäre}, {v:hätte} ich den Bus {t:erreicht}.",
     "Rennen hätte geholfen."
    ],
    [
     "selbst wenn",
     "Selbst wenn ich gerannt {v:wäre}, {v:hätte} ich den Bus nicht {t:erreicht}.",
     "Rennen hätte nicht geholfen."
    ],
    [
     "auch wenn",
     "Auch wenn du mich bitten {v:würdest}, {v:würde} ich das nicht {t:tun}.",
     "Deine Bitte würde nichts ändern."
    ]
   ],
   "foot": "Selbst wenn und auch wenn bedeuten fast dasselbe, selbst wenn ist etwas stärker. Die Folge ist meistens verneint oder steht im Gegensatz zur Bedingung.",
   "scene": {
    "kind": "conditional",
    "bubble": "*Selbst wenn* ich gerannt *wäre* …",
    "label": "selbst wenn = Gegen-Bedingung",
    "alt": "Selbst wenn ich gerannt wäre … selbst wenn = Gegen-Bedingung"
   }
  },
  {
   "type": "cards",
   "title": "Wortstellung im Hauptsatz",
   "items": [
    {
     "t": "Verb zuerst (üblich)",
     "ex": "Auch wenn es regnen würde, {v:würden} wir {t:grillen}."
    },
    {
     "t": "Subjekt zuerst (auch möglich)",
     "ex": "Auch wenn es regnen würde, wir {v:würden} trotzdem {t:grillen}.",
     "p": "Weil der Nebensatz hier eher wie ein Einschub wirkt, darf der Hauptsatz auch normal mit dem Subjekt beginnen."
    },
    {
     "t": "trotzdem verstärkt",
     "ex": "Selbst wenn er sich entschuldigt hätte, {v:wäre} sie {e:trotzdem} {t:gegangen}.",
     "p": "trotzdem ist nicht nötig, macht den Gegensatz aber deutlicher."
    }
   ]
  },
  {
   "type": "dialog",
   "title": "Widersprechen im Gespräch",
   "lines": [
    [
     "Mehdi",
     "Wenn du die Mail gestern geschickt hättest, hätte der Chef zugestimmt."
    ],
    [
     "Lena",
     "Glaub ich nicht. Selbst wenn ich sie gestern geschickt {v:hätte}, {v:hätte} er nicht {t:zugestimmt}. Er war doch den ganzen Tag im Urlaub."
    ]
   ]
  },
  {
   "type": "merk",
   "text": "{e:Selbst wenn} / {e:Auch wenn} + Konjunktiv II: Auch unter dieser Bedingung {v:wäre} das Ergebnis nicht anders. Gegenwart: {v:würde} … / Vergangenheit: {v:hätte} / {v:wäre} + Partizip II."
  }
 ],
 "examples": [
  "Selbst wenn ich im Lotto gewinnen {v:würde}, {v:würde} ich weiter {t:arbeiten}.",
  "Auch wenn wir den Zug genommen {v:hätten}, {v:wären} wir zu spät {t:gekommen}.",
  "Selbst wenn du mich anflehen {v:würdest}, {v:würde} ich das Geheimnis nicht {t:verraten}.",
  "Auch wenn es billiger gewesen {v:wäre}, {v:hätten} wir das Sofa nicht {t:gekauft}."
 ],
 "exercises": [
  {
   "id": "ga12-u5",
   "type": "type",
   "title": "Das hätte auch nichts geändert",
   "instr": "Widersprich: Auch unter dieser Bedingung wäre es nicht anders gekommen. Ergänze den Satz mit selbst wenn oder auch wenn. Verneine die Folge.",
   "commas": true,
   "source": {
    "chapter": 12,
    "exercise": "5"
   },
   "items": [
    {
     "q": "Wenn wir ein Taxi genommen hätten, wären wir pünktlich zur Hochzeit gekommen. – Nein, die Straßen waren gesperrt.",
     "pre": "Selbst wenn",
     "end": ".",
     "ok": [
      "wir ein Taxi genommen hätten, wären wir nicht pünktlich zur Hochzeit gekommen",
      "wir ein Taxi genommen hätten, wären wir trotzdem nicht pünktlich zur Hochzeit gekommen",
      "wir ein Taxi genommen hätten, wir wären nicht pünktlich zur Hochzeit gekommen",
      "wir ein Taxi genommen hätten, wir wären trotzdem nicht pünktlich zur Hochzeit gekommen"
     ]
    },
    {
     "q": "Wenn du jetzt losgehen würdest, würdest du den letzten Zug noch erreichen. – Nein, der Bahnhof ist viel zu weit weg.",
     "pre": "Auch wenn",
     "end": ".",
     "ok": [
      "ich jetzt losgehen würde, würde ich den letzten Zug nicht mehr erreichen",
      "ich jetzt losgehen würde, würde ich den letzten Zug trotzdem nicht mehr erreichen",
      "ich jetzt losgehen würde, ich würde den letzten Zug nicht mehr erreichen",
      "ich jetzt losgehen würde, ich würde den letzten Zug trotzdem nicht mehr erreichen",
      "ich jetzt losgehen würde, würde ich den letzten Zug nicht erreichen",
      "ich jetzt losgehen würde, ich würde den letzten Zug nicht erreichen",
      "ich jetzt losgehen würde, würde ich den letzten Zug trotzdem nicht erreichen",
      "ich jetzt losgehen würde, ich würde den letzten Zug trotzdem nicht erreichen",
      "ich jetzt losginge, würde ich den letzten Zug nicht mehr erreichen",
      "ich jetzt losginge, ich würde den letzten Zug nicht mehr erreichen",
      "ich jetzt losginge, würde ich den letzten Zug trotzdem nicht mehr erreichen",
      "ich jetzt losginge, ich würde den letzten Zug trotzdem nicht mehr erreichen",
      "ich jetzt losginge, würde ich den letzten Zug nicht erreichen",
      "ich jetzt losginge, ich würde den letzten Zug nicht erreichen",
      "ich jetzt losginge, würde ich den letzten Zug trotzdem nicht erreichen",
      "ich jetzt losginge, ich würde den letzten Zug trotzdem nicht erreichen"
     ]
    },
    {
     "q": "Wenn du den Bericht kürzen würdest, würde er auf eine Seite passen. – Nein, da sind viel zu viele Tabellen drin.",
     "pre": "Auch wenn",
     "end": ".",
     "ok": [
      "ich den Bericht kürzen würde, würde er nicht auf eine Seite passen",
      "ich den Bericht kürzen würde, würde er trotzdem nicht auf eine Seite passen",
      "ich den Bericht kürzen würde, er würde nicht auf eine Seite passen",
      "ich den Bericht kürzen würde, er würde trotzdem nicht auf eine Seite passen"
     ]
    },
    {
     "q": "Wenn ihr einen Tisch reserviert hättet, hättet ihr draußen sitzen können. – Nein, die Terrasse war geschlossen.",
     "pre": "Selbst wenn",
     "end": ".",
     "ok": [
      "wir einen Tisch reserviert hätten, hätten wir nicht draußen sitzen können",
      "wir einen Tisch reserviert hätten, hätten wir trotzdem nicht draußen sitzen können",
      "wir einen Tisch reserviert hätten, wir hätten nicht draußen sitzen können",
      "wir einen Tisch reserviert hätten, wir hätten trotzdem nicht draußen sitzen können"
     ]
    },
    {
     "q": "Wenn die Heizung funktioniert hätte, hätten die Pflanzen den Winter überlebt. – Nein, sie waren schon im Herbst krank.",
     "pre": "Auch wenn",
     "end": ".",
     "ok": [
      "die Heizung funktioniert hätte, hätten die Pflanzen den Winter nicht überlebt",
      "die Heizung funktioniert hätte, hätten die Pflanzen den Winter trotzdem nicht überlebt",
      "die Heizung funktioniert hätte, hätten sie den Winter nicht überlebt",
      "die Heizung funktioniert hätte, hätten sie den Winter trotzdem nicht überlebt",
      "die Heizung funktioniert hätte, die Pflanzen hätten den Winter nicht überlebt",
      "die Heizung funktioniert hätte, die Pflanzen hätten den Winter trotzdem nicht überlebt",
      "die Heizung funktioniert hätte, sie hätten den Winter nicht überlebt",
      "die Heizung funktioniert hätte, sie hätten den Winter trotzdem nicht überlebt"
     ]
    },
    {
     "q": "Wenn du mehr trainieren würdest, könntest du den Marathon gewinnen. – Nein, die anderen sind viel zu schnell.",
     "pre": "Selbst wenn",
     "end": ".",
     "ok": [
      "ich mehr trainieren würde, könnte ich den Marathon nicht gewinnen",
      "ich mehr trainieren würde, könnte ich den Marathon trotzdem nicht gewinnen",
      "ich mehr trainieren würde, ich könnte den Marathon nicht gewinnen",
      "ich mehr trainieren würde, ich könnte den Marathon trotzdem nicht gewinnen"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Das bringt nichts",
  "intro": "Widersprich mit selbst wenn oder auch wenn. Die Folge bleibt aus.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wenn du mehr lernen würdest, würdest du bestehen."
     ],
     [
      "e",
      "",
      "auch wenn · nicht bestehen"
     ]
    ],
    "say": "Auch wenn ich mehr lernen {v:würde}, {v:würde} ich nicht {t:bestehen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wenn du angerufen hättest, wäre sie gekommen."
     ],
     [
      "e",
      "",
      "selbst wenn · nicht kommen"
     ]
    ],
    "say": "Selbst wenn ich angerufen {v:hätte}, {v:wäre} sie nicht {t:gekommen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Mit einem neuen Laptop wärst du schneller fertig."
     ],
     [
      "e",
      "",
      "auch wenn · einen neuen Laptop haben · nicht schneller fertig sein"
     ]
    ],
    "say": "Auch wenn ich einen neuen Laptop {v:hätte}, {v:wäre} ich nicht schneller fertig."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wenn wir früher gebucht hätten, hätten wir ein Zimmer bekommen."
     ],
     [
      "e",
      "",
      "selbst wenn · kein Zimmer bekommen"
     ]
    ],
    "say": "Selbst wenn wir früher gebucht {v:hätten}, {v:hätten} wir kein Zimmer {t:bekommen}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wenn es nicht regnen würde, könnten wir wandern."
     ],
     [
      "e",
      "",
      "auch wenn · nicht wandern können"
     ]
    ],
    "say": "Auch wenn es nicht regnen {v:würde}, {v:könnten} wir nicht {t:wandern}."
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Wenn du dich entschuldigt hättest, hätte er dir verziehen."
     ],
     [
      "e",
      "",
      "selbst wenn · nicht verzeihen"
     ]
    ],
    "say": "Selbst wenn ich mich entschuldigt {v:hätte}, {v:hätte} er mir nicht {t:verziehen}."
   }
  ]
 },
 "source": {
  "chapter": 12,
  "partners": []
 }
});
