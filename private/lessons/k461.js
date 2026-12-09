/* Kapitel 61 (C1). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 461,
 "level": "C1",
 "group": "Indirekte Rede",
 "title": "Bitten, Hörensagen und Eigenlob indirekt wiedergeben",
 "kicker": "Sie soll gekündigt haben, er will nichts gewusst haben.",
 "intro": "Wie gibst du eine Bitte oder einen Befehl wieder, ohne den Imperativ zu zitieren? Und wie zeigst du, dass eine Nachricht nur ein Gerücht ist oder dass jemand etwas über sich selbst behauptet? Dafür nutzt das Deutsche Modalverben: mögen, sollen, müssen, dürfen – und die Sonderbedeutungen von sollen und wollen.",
 "hero": "Der neue Mieter soll Schlagzeuger sein – er selbst will höchstens zweimal geübt haben.",
 "scene": {
  "kind": "reported-speech",
  "bubble": "Die Nachbarin *soll* im Lotto *gewonnen haben*.",
  "label": "Gerücht: sollen + Infinitiv",
  "alt": "Zwei Personen reden. Aus „Sie hat im Lotto gewonnen.“ wird „Sie soll im Lotto gewonnen haben.“",
  "direct": "Sie hat im Lotto gewonnen.",
  "reported": "Sie soll im Lotto gewonnen haben."
 },
 "understand": [
  {
   "type": "grid",
   "title": "Aufforderungen weitergeben: vier Stufen",
   "head": [
    "Stufe",
    "Modalverb (Konjunktiv)",
    "direkt",
    "indirekt"
   ],
   "rows": [
    [
     "höfliche Bitte",
     "mögen: möge / möchten",
     "„Reichen Sie mir bitte das Salz.“",
     "Sie bat ihn, er {v:möge} ihr bitte das Salz {t:reichen}."
    ],
    [
     "neutrale Aufforderung",
     "sollen: solle / sollten",
     "„Ruf mich nach der Landung an.“",
     "Mein Vater sagte, ich {v:solle} ihn nach der Landung {t:anrufen}."
    ],
    [
     "Befehl, Pflicht",
     "müssen: müsse / müssten",
     "„Verlassen Sie sofort das Gebäude!“",
     "Der Wachmann rief, wir {v:müssten} sofort das Gebäude {t:verlassen}."
    ],
    [
     "Verbot",
     "nicht dürfen / nicht sollen",
     "„Fass die Herdplatte nicht an!“",
     "Oma warnte Kato, er {v:dürfe} die Herdplatte nicht {t:anfassen}."
    ]
   ],
   "foot": "Der Imperativ selbst lässt sich nicht in die indirekte Rede übertragen. Ein Modalverb im Konjunktiv übernimmt seine Aufgabe. Welches du wählst, hängt davon ab, wie höflich und wie dringend die ursprüngliche Äußerung war. Pronomen und Possessivartikel wechseln dabei die Perspektive (mir → ihr, euer → ihr).",
   "scene": {
    "kind": "command",
    "bubble": "Er sagt, sie *möge* bitte *Platz nehmen*.",
    "label": "Bitte → mögen, Befehl → müssen",
    "alt": "Eine Person bittet eine andere mit ausgestreckter Hand, Platz zu nehmen."
   }
  },
  {
   "type": "note",
   "title": "sollen darf auch im Indikativ stehen",
   "text": "Bei wiedergegebenen Aufforderungen ist sollen das einzige dieser Modalverben, das auch im Indikativ üblich ist: Sie sagte, ich {v:soll} pünktlich {t:sein}. Bei mögen, müssen und dürfen bleibt der Konjunktiv. Wo der Konjunktiv I wie der Indikativ aussieht (sie mögen, sie müssen, sie dürfen), nimmst du den Konjunktiv II: sie {v:möchten}, sie {v:müssten}, sie {v:dürften}."
  },
  {
   "type": "grid",
   "title": "Gerüchte weitergeben: sollen + Infinitiv",
   "head": [
    "Zeitbezug",
    "Form",
    "Beispiel"
   ],
   "rows": [
    [
     "Gegenwart / Zukunft",
     "soll + Infinitiv",
     "Das Café am Marktplatz {v:soll} im Herbst {t:schließen}."
    ],
    [
     "Vergangenheit (haben)",
     "soll + Partizip II + haben",
     "Die Torhüterin {v:soll} den Vertrag schon {t:unterschrieben haben}."
    ],
    [
     "Vergangenheit (sein)",
     "soll + Partizip II + sein",
     "Die Band {v:soll} getrennt nach Hause {t:gefahren sein}."
    ],
    [
     "Passiv, Gegenwart",
     "soll + Partizip II + werden",
     "Das alte Hallenbad {v:soll} {t:abgerissen werden}."
    ],
    [
     "Passiv, Vergangenheit",
     "soll + Partizip II + worden sein",
     "Dem Koch {v:soll} {t:gekündigt worden sein}."
    ]
   ],
   "foot": "Mit sollen gibst du weiter, was andere sagen, schreiben oder erzählen. Du selbst übernimmst keine Garantie dafür. Ungefähr gleichbedeutend: angeblich, es heißt, man erzählt, Berichten zufolge. Für die Vergangenheit steht nach sollen der Infinitiv Perfekt (Partizip II + haben oder sein).",
   "scene": {
    "kind": "reported-speech",
    "bubble": "Das Café *soll* im Herbst *schließen*.",
    "label": "Die Quelle sind andere Leute.",
    "alt": "Aus „Das Café schließt im Herbst.“ wird „Das Café soll im Herbst schließen.“",
    "direct": "Das Café schließt im Herbst.",
    "reported": "Das Café soll im Herbst schließen."
   }
  },
  {
   "type": "grid",
   "title": "Behauptungen über sich selbst: wollen + Infinitiv",
   "head": [
    "Die Person sagt",
    "Du gibst wieder"
   ],
   "rows": [
    [
     "Mehdi: „Ich spiele besser Schach als mein Lehrer.“",
     "Mehdi {v:will} besser Schach {t:spielen} als sein Lehrer."
    ],
    [
     "Selin: „Ich habe den Fehler sofort bemerkt.“",
     "Selin {v:will} den Fehler sofort {t:bemerkt haben}."
    ],
    [
     "Tomasz: „Ich war um zehn Uhr schon zu Hause.“",
     "Tomasz {v:will} um zehn Uhr schon zu Hause {t:gewesen sein}."
    ],
    [
     "Lena: „Ich konnte mit vier schon das ganze Alphabet.“",
     "Lena {v:will} mit vier schon das ganze Alphabet {t:gekonnt haben}."
    ]
   ],
   "foot": "Wollen bedeutet hier nicht wünschen oder vorhaben. Die Quelle ist das Subjekt selbst, und du zeigst deutlich Distanz: Du glaubst die Behauptung nicht unbedingt. Vergangenheit wieder mit Infinitiv Perfekt.",
   "scene": {
    "kind": "reported-speech",
    "bubble": "Tomasz *will* um zehn zu Hause *gewesen sein*.",
    "label": "Die Quelle ist die Person selbst.",
    "alt": "Aus „Ich war um zehn zu Hause.“ wird „Er will um zehn zu Hause gewesen sein.“",
    "direct": "Ich war um zehn zu Hause.",
    "reported": "Er will um zehn zu Hause gewesen sein."
   }
  },
  {
   "type": "cards",
   "title": "Zwei Lesarten auseinanderhalten",
   "items": [
    {
     "t": "sollen = Auftrag",
     "k": "ac",
     "p": "Jemand verlangt etwas.",
     "ex": "Ich {v:soll} heute die Blumen {t:gießen}."
    },
    {
     "t": "sollen = Gerücht",
     "k": "d",
     "p": "Andere erzählen etwas; oft mit Infinitiv Perfekt.",
     "ex": "Der Gärtner {v:soll} alle Blumen {t:vergessen haben}."
    },
    {
     "t": "wollen = Absicht",
     "k": "ac",
     "p": "Jemand plant oder wünscht etwas.",
     "ex": "Kato {v:will} nächstes Jahr Japanisch {t:lernen}."
    },
    {
     "t": "wollen = Selbstaussage",
     "k": "a",
     "p": "Jemand behauptet etwas über sich; der Sprecher zweifelt.",
     "ex": "Kato {v:will} das Buch in einer Nacht {t:gelesen haben}."
    }
   ],
   "foot": "Ein Infinitiv Perfekt (gemacht haben, gewesen sein) zeigt fast immer die Gerücht- oder Behauptungslesart an. In der Gegenwart entscheidet der Zusammenhang."
  },
  {
   "type": "merk",
   "text": "Über andere gehört → {v:sollen}. Über sich selbst behauptet → {v:wollen}. Vergangenes → Partizip II + {t:haben / sein}. Bitte → {v:möge}, Befehl → {v:müsse}, Verbot → {v:dürfe} nicht."
  }
 ],
 "examples": [
  "Die Ärztin sagte, ich {v:solle} mehr Wasser {t:trinken}.",
  "Der Gast bat den Kellner, er {v:möge} ihm die Rechnung {t:bringen}.",
  "Der neue Kollege {v:soll} früher in Kanada {t:gearbeitet haben}.",
  "Mein Bruder {v:will} den Schlüssel nicht {t:verloren haben}."
 ],
 "exercises": [
  {
   "id": "ga61-u1",
   "type": "type",
   "title": "Bitte, Auftrag oder Verbot weitergeben",
   "instr": "Gib die Aufforderung ohne dass wieder: Das Modalverb steht im Konjunktiv an zweiter Stelle. Wähle es nach der Art der Äußerung: höfliche Bitte mit bitte → mögen, neutrale Anweisung → sollen, Befehl mit Ausrufezeichen oder Pflicht → müssen oder sollen, Verbot → nicht dürfen oder nicht sollen. Achte auf die Pronomen.",
   "commas": true,
   "source": {
    "chapter": 61,
    "exercise": "1"
   },
   "items": [
    {
     "q": "Die Bibliothekarin sagt zum Studenten: „Bitte stellen Sie die Atlanten ins Regal zurück.“",
     "pre": "Die Bibliothekarin sagt zum Studenten,",
     "end": ".",
     "ok": [
      "er möge bitte die Atlanten ins Regal zurückstellen",
      "er möge die Atlanten bitte ins Regal zurückstellen",
      "er möge die Atlanten ins Regal zurückstellen"
     ]
    },
    {
     "q": "Der Bademeister ruft dem Jungen zu: „Springen vom Beckenrand ist verboten!“",
     "pre": "Der Bademeister ruft dem Jungen zu,",
     "end": ".",
     "ok": [
      "er dürfe nicht vom Beckenrand springen",
      "man dürfe nicht vom Beckenrand springen",
      "er dürfe vom Beckenrand nicht springen",
      "man dürfe vom Beckenrand nicht springen",
      "er solle nicht vom Beckenrand springen",
      "er solle vom Beckenrand nicht springen",
      "vom Beckenrand solle er nicht springen",
      "er soll nicht vom Beckenrand springen",
      "er soll vom Beckenrand nicht springen",
      "vom Beckenrand soll er nicht springen",
      "vom Beckenrand dürfe er nicht springen",
      "man solle nicht vom Beckenrand springen",
      "man solle vom Beckenrand nicht springen",
      "vom Beckenrand solle man nicht springen",
      "man soll nicht vom Beckenrand springen",
      "man soll vom Beckenrand nicht springen",
      "vom Beckenrand soll man nicht springen",
      "vom Beckenrand dürfe man nicht springen"
     ]
    },
    {
     "q": "Die Trainerin sagt zu den Spielerinnen: „Lauft euch zehn Minuten warm.“",
     "pre": "Die Trainerin sagt zu den Spielerinnen,",
     "end": ".",
     "ok": [
      "sie sollten sich zehn Minuten warmlaufen",
      "sie sollen sich zehn Minuten warmlaufen"
     ]
    },
    {
     "q": "Der Busfahrer sagt zu den Fahrgästen: „Bitte bleiben Sie hinter der gelben Linie, bis der Bus hält.“",
     "pre": "Der Busfahrer sagt zu den Fahrgästen,",
     "end": ".",
     "ok": [
      "sie möchten bitte hinter der gelben Linie bleiben, bis der Bus halte",
      "sie möchten bitte hinter der gelben Linie bleiben, bis der Bus hält",
      "sie möchten hinter der gelben Linie bleiben, bis der Bus halte",
      "sie möchten hinter der gelben Linie bleiben, bis der Bus hält",
      "sie mögen bitte hinter der gelben Linie bleiben, bis der Bus halte",
      "sie mögen bitte hinter der gelben Linie bleiben, bis der Bus hält",
      "sie mögen hinter der gelben Linie bleiben, bis der Bus halte",
      "sie mögen hinter der gelben Linie bleiben, bis der Bus hält"
     ]
    },
    {
     "q": "Der Vater sagt zu den Zwillingen: „Räumt jetzt endlich euer Zimmer auf, sonst dürft ihr nicht ins Kino!“",
     "pre": "Der Vater sagt zu den Zwillingen,",
     "end": ".",
     "ok": [
      "sie sollten jetzt endlich ihr Zimmer aufräumen, sonst dürften sie nicht ins Kino",
      "sie sollten endlich ihr Zimmer aufräumen, sonst dürften sie nicht ins Kino",
      "sie müssten jetzt endlich ihr Zimmer aufräumen, sonst dürften sie nicht ins Kino",
      "sie müssten endlich ihr Zimmer aufräumen, sonst dürften sie nicht ins Kino",
      "sie sollen jetzt endlich ihr Zimmer aufräumen, sonst dürften sie nicht ins Kino",
      "sie sollen endlich ihr Zimmer aufräumen, sonst dürften sie nicht ins Kino"
     ]
    },
    {
     "q": "Die Patientin sagt zum Pfleger: „Geben Sie mir bitte noch eine Wolldecke.“",
     "pre": "Die Patientin sagt zum Pfleger,",
     "end": ".",
     "ok": [
      "er möge ihr bitte noch eine Wolldecke geben",
      "er möge ihr noch eine Wolldecke geben"
     ]
    },
    {
     "q": "Der Regisseur sagt zur Kostümbildnerin: „Bitte kürzen Sie das rote Kleid um zwei Zentimeter.“",
     "pre": "Der Regisseur sagt zur Kostümbildnerin,",
     "end": ".",
     "ok": [
      "sie möge bitte das rote Kleid um zwei Zentimeter kürzen",
      "sie möge das rote Kleid bitte um zwei Zentimeter kürzen",
      "sie möge das rote Kleid um zwei Zentimeter kürzen"
     ]
    },
    {
     "q": "Die Projektleiterin sagt zum Praktikanten: „Rufen Sie den Lieferanten an und bestellen Sie neues Druckerpapier!“",
     "pre": "Die Projektleiterin sagt zum Praktikanten,",
     "end": ".",
     "ok": [
      "er solle den Lieferanten anrufen und neues Druckerpapier bestellen",
      "er soll den Lieferanten anrufen und neues Druckerpapier bestellen",
      "er müsse den Lieferanten anrufen und neues Druckerpapier bestellen"
     ]
    },
    {
     "q": "Der Kapitän ruft dem Matrosen zu: „Hol sofort das Segel ein!“",
     "pre": "Der Kapitän ruft dem Matrosen zu,",
     "end": ".",
     "ok": [
      "er müsse sofort das Segel einholen",
      "er solle sofort das Segel einholen",
      "er soll sofort das Segel einholen",
      "er müsse das Segel sofort einholen",
      "er solle das Segel sofort einholen",
      "er soll das Segel sofort einholen"
     ]
    },
    {
     "q": "Die Tierpflegerin sagt zur Besucherin: „Im Vogelhaus müssen Sie leise sein.“",
     "pre": "Die Tierpflegerin sagt zur Besucherin,",
     "end": ".",
     "ok": [
      "im Vogelhaus müsse sie leise sein",
      "sie müsse im Vogelhaus leise sein",
      "sie solle im Vogelhaus leise sein",
      "im Vogelhaus solle sie leise sein",
      "sie soll im Vogelhaus leise sein",
      "im Vogelhaus soll sie leise sein"
     ]
    }
   ]
  },
  {
   "id": "ga61-u2",
   "type": "type",
   "title": "Hörensagen oder Eigenlob?",
   "instr": "Forme mit sollen (Gerücht) oder wollen (Aussage über sich selbst) um. Behalte den Satzanfang der Vorlage bei; aus ich wird der Name.",
   "commas": true,
   "source": {
    "chapter": 61,
    "exercise": "2"
   },
   "items": [
    {
     "q": "Es heißt: Die Bäckerei Kraus backt das beste Roggenbrot der Stadt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Bäckerei Kraus soll das beste Roggenbrot der Stadt backen"
     ]
    },
    {
     "q": "Es heißt: Die Bäckerei Kraus hat schon immer das beste Roggenbrot der Stadt gebacken.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Bäckerei Kraus soll schon immer das beste Roggenbrot der Stadt gebacken haben"
     ]
    },
    {
     "q": "Herr Okafor sagt über sich: „Ich bin der schnellste Läufer im Verein.“",
     "pre": "",
     "end": ".",
     "ok": [
      "Herr Okafor will der schnellste Läufer im Verein sein"
     ]
    },
    {
     "q": "Herr Okafor sagt über sich: „Ich war schon als Schüler der Schnellste.“",
     "pre": "",
     "end": ".",
     "ok": [
      "Herr Okafor will schon als Schüler der Schnellste gewesen sein"
     ]
    },
    {
     "q": "Man sagt: Auf dem Land ist es nachts ganz still.",
     "pre": "",
     "end": ".",
     "ok": [
      "Auf dem Land soll es nachts ganz still sein"
     ]
    },
    {
     "q": "Man sagt: Früher war es auch in den Städten nachts viel stiller.",
     "pre": "",
     "end": ".",
     "ok": [
      "Früher soll es auch in den Städten nachts viel stiller gewesen sein"
     ]
    },
    {
     "q": "Wanjiru sagt über sich: „Ich kann vier Sprachen.“",
     "pre": "",
     "end": ".",
     "ok": [
      "Wanjiru will vier Sprachen können"
     ]
    },
    {
     "q": "Wanjiru sagt über sich: „Ich konnte schon im Kindergarten das Einmaleins.“",
     "pre": "",
     "end": ".",
     "ok": [
      "Wanjiru will schon im Kindergarten das Einmaleins gekonnt haben"
     ]
    }
   ]
  },
  {
   "id": "ga61-u3",
   "type": "type",
   "title": "Flurfunk im Chor",
   "instr": "Im Chor wird viel geredet. Gib jede Aussage in einem Satz mit sollen oder wollen wieder, ohne Einleitung wie man hört. Beginne mit dem Subjekt der Behauptung.",
   "commas": true,
   "source": {
    "chapter": 61,
    "exercise": "3"
   },
   "items": [
    {
     "q": "Die Sopranistinnen erzählen, der Probenraum werde renoviert.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Probenraum soll renoviert werden"
     ]
    },
    {
     "q": "Sie behaupten, dass sie die Baupläne mit eigenen Augen gesehen hätten.",
     "pre": "",
     "end": ".",
     "ok": [
      "Sie wollen die Baupläne mit eigenen Augen gesehen haben",
      "Die Sopranistinnen wollen die Baupläne mit eigenen Augen gesehen haben"
     ]
    },
    {
     "q": "Kato sagt, er sei die wichtigste Stimme im ganzen Chor.",
     "pre": "",
     "end": ".",
     "ok": [
      "Kato will die wichtigste Stimme im ganzen Chor sein"
     ]
    },
    {
     "q": "Jonas sagt, er habe noch nie einen falschen Ton gesungen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Jonas will noch nie einen falschen Ton gesungen haben"
     ]
    },
    {
     "q": "Man hört, dass das nächste Konzert sehr anstrengend wird.",
     "pre": "",
     "end": ".",
     "ok": [
      "Das nächste Konzert soll sehr anstrengend werden"
     ]
    },
    {
     "q": "Uns wurde gesagt, dass die Chorreise im Sommer ausfällt.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Chorreise soll im Sommer ausfallen"
     ]
    },
    {
     "q": "Amara sagt, sie wisse das schon seit dem Frühjahr.",
     "pre": "",
     "end": ".",
     "ok": [
      "Amara will das schon seit dem Frühjahr wissen"
     ]
    },
    {
     "q": "Jemand hat erzählt, dass die Chorleiterin ein höheres Honorar verlangt habe.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Chorleiterin soll ein höheres Honorar verlangt haben"
     ]
    },
    {
     "q": "Die Chorleiterin sagt, sie sei die erfahrenste Dirigentin der Region.",
     "pre": "",
     "end": ".",
     "ok": [
      "Die Chorleiterin will die erfahrenste Dirigentin der Region sein"
     ]
    },
    {
     "q": "Auf dem Aushang steht, der Getränkeautomat werde abgebaut.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Getränkeautomat soll abgebaut werden"
     ]
    },
    {
     "q": "Der Vorstand gibt an, dass er alle Mitglieder rechtzeitig informiert habe.",
     "pre": "",
     "end": ".",
     "ok": [
      "Der Vorstand will alle Mitglieder rechtzeitig informiert haben"
     ]
    }
   ]
  },
  {
   "id": "ga61-u4",
   "type": "type",
   "title": "Meldung: Ein Pinguin fährt Straßenbahn",
   "instr": "Schreibe die Meldung mit Modalverben. Aufforderungen gibst du nach der vorgegebenen Einleitung ohne dass wieder, mit dem Modalverb im Konjunktiv: höfliche Bitte → mögen, Befehl mit Ausrufezeichen → müssen oder sollen. Gerüchte und Aussagen über sich selbst schreibst du als Satz mit sollen oder wollen ohne Einleitung. Beginne wie die Vorlage mit dem Subjekt oder mit der Ortsangabe.",
   "commas": true,
   "source": {
    "chapter": 61,
    "exercise": "4"
   },
   "items": [
    {
     "q": "Man erzählt, in der Straßenbahnlinie 4 sei gestern ein Pinguin mitgefahren.",
     "pre": "",
     "end": ".",
     "ok": [
      "In der Straßenbahnlinie 4 soll gestern ein Pinguin mitgefahren sein",
      "Ein Pinguin soll gestern in der Straßenbahnlinie 4 mitgefahren sein"
     ]
    },
    {
     "q": "Eine Studentin berichtete, dass sie das Tier zuerst für ein Stofftier gehalten habe.",
     "pre": "",
     "end": ".",
     "ok": [
      "Eine Studentin will das Tier zuerst für ein Stofftier gehalten haben"
     ]
    },
    {
     "q": "Sie bat den Fahrer: „Könnten Sie bitte kurz anhalten?“",
     "pre": "Sie bat den Fahrer,",
     "end": ".",
     "ok": [
      "er möge bitte kurz anhalten",
      "er möge kurz anhalten"
     ]
    },
    {
     "q": "Der Fahrer antwortete: „Setzen Sie sich bitte wieder hin.“",
     "pre": "Der Fahrer antwortete,",
     "end": ".",
     "ok": [
      "sie möge sich bitte wieder hinsetzen",
      "sie möge sich wieder hinsetzen"
     ]
    },
    {
     "q": "Angeblich hat ein Schaffner den Tierpark angerufen.",
     "pre": "",
     "end": ".",
     "ok": [
      "Ein Schaffner soll den Tierpark angerufen haben"
     ]
    },
    {
     "q": "Die Tierpflegerin befahl den Fahrgästen: „Öffnen Sie sofort alle Türen!“",
     "pre": "Die Tierpflegerin befahl den Fahrgästen,",
     "end": ".",
     "ok": [
      "sie müssten sofort alle Türen öffnen",
      "sie sollten sofort alle Türen öffnen",
      "sie sollen sofort alle Türen öffnen",
      "sie müssten alle Türen sofort öffnen",
      "sie sollten alle Türen sofort öffnen",
      "sie sollen alle Türen sofort öffnen"
     ]
    },
    {
     "q": "Ein Junge, der dem Pinguin seine Pommes gegeben hatte, behauptete: „Ich habe ihn im Stadtpark gefunden!“",
     "pre": "",
     "end": ".",
     "ok": [
      "Ein Junge, der dem Pinguin seine Pommes gegeben hatte, will ihn im Stadtpark gefunden haben",
      "Ein Junge, der dem Pinguin seine Pommes gegeben hatte, will den Pinguin im Stadtpark gefunden haben"
     ]
    }
   ]
  },
  {
   "id": "ga61-u5a",
   "type": "choice",
   "title": "Allein auf dem Gipfel? Wer sagt was?",
   "instr": "Lies die Meldung. Wähle sollen, wenn andere die Information verbreiten, und wollen, wenn der Bergsteiger sie selbst behauptet.",
   "source": {
    "chapter": 61,
    "exercise": "5a"
   },
   "items": [
    "Laut mehreren Zeitungen ((soll|will)) ein Bergsteiger aus Graz im Mai ohne Sauerstoffflasche auf dem Gipfel gestanden haben.",
    "Der Mann ((will|soll)) den Aufstieg ganz allein geschafft haben, betont er in jedem Interview.",
    "Seine Begleiter ((sollen|wollen)) schon im letzten Lager umgekehrt sein, heißt es in einem Blog.",
    "Nach Aussagen anderer Teams ((soll|will)) er eine Nacht in einem fremden Zelt verbracht haben.",
    "Er selbst ((will|soll)) auf dem Gipfel ein Foto mit seiner Uhr gemacht haben.",
    "Dieses Foto ((soll|will)) allerdings völlig unscharf sein, schreiben Fachleute in einem Forum."
   ],
   "perGap": true
  },
  {
   "id": "ga61-u5b",
   "type": "type",
   "title": "Dieselbe Meldung ohne Modalverb",
   "instr": "Formuliere jeden Satz ohne sollen oder wollen. Führe den vorgegebenen Anfang fort und behalte die Reihenfolge der übrigen Satzglieder bei. Spricht die Vorlage von der Vergangenheit, verwende den Indikativ Perfekt; nur im dass-Satz ist auch der Konjunktiv I möglich.",
   "commas": true,
   "source": {
    "chapter": 61,
    "exercise": "5b"
   },
   "items": [
    {
     "q": "Ein Bergsteiger aus Graz soll im Mai ohne Sauerstoffflasche auf dem Gipfel gestanden haben.",
     "pre": "Angeblich",
     "end": ".",
     "ok": [
      "hat ein Bergsteiger aus Graz im Mai ohne Sauerstoffflasche auf dem Gipfel gestanden",
      "ist ein Bergsteiger aus Graz im Mai ohne Sauerstoffflasche auf dem Gipfel gestanden"
     ]
    },
    {
     "q": "Der Mann will den Aufstieg ganz allein geschafft haben.",
     "pre": "Er behauptet, dass",
     "end": ".",
     "ok": [
      "er den Aufstieg ganz allein geschafft hat",
      "er den Aufstieg ganz allein geschafft habe"
     ]
    },
    {
     "q": "Seine Begleiter sollen schon im letzten Lager umgekehrt sein.",
     "pre": "Wie es heißt,",
     "end": ".",
     "ok": [
      "sind seine Begleiter schon im letzten Lager umgekehrt"
     ]
    },
    {
     "q": "Er soll eine Nacht in einem fremden Zelt verbracht haben.",
     "pre": "Den Berichten anderer Teams zufolge",
     "end": ".",
     "ok": [
      "hat er eine Nacht in einem fremden Zelt verbracht"
     ]
    },
    {
     "q": "Er will auf dem Gipfel ein Foto gemacht haben.",
     "pre": "Nach eigener Aussage",
     "end": ".",
     "ok": [
      "hat er auf dem Gipfel ein Foto gemacht"
     ]
    },
    {
     "q": "Das Foto soll völlig unscharf sein.",
     "pre": "Fachleute meinen, dass",
     "end": ".",
     "ok": [
      "das Foto völlig unscharf ist",
      "das Foto völlig unscharf sei"
     ]
    }
   ]
  },
  {
   "id": "ga61-utraining28",
   "type": "type",
   "title": "Training: Das glaube ich kaum!",
   "instr": "Jemand erzählt dir eine Neuigkeit. Frag ungläubig nach und gib die Neuigkeit dabei mit sollen als Gerücht wieder.",
   "commas": true,
   "source": {
    "chapter": 61,
    "training": 27
   },
   "items": [
    {
     "q": "Hast du schon gehört? Unsere Nachbarin hat drei Pferde.",
     "pre": "Was?",
     "end": "?",
     "ok": [
      "Unsere Nachbarin soll drei Pferde haben"
     ]
    },
    {
     "q": "Hast du schon gehört? Der Hausmeister hat im Lotto gewonnen.",
     "pre": "Was?",
     "end": "?",
     "ok": [
      "Der Hausmeister soll im Lotto gewonnen haben"
     ]
    },
    {
     "q": "Hast du schon gehört? Der Bäcker verkauft seinen Laden.",
     "pre": "Was?",
     "end": "?",
     "ok": [
      "Der Bäcker soll seinen Laden verkaufen"
     ]
    },
    {
     "q": "Hast du schon gehört? Der Busfahrerin wurde gekündigt.",
     "pre": "Was?",
     "end": "?",
     "ok": [
      "Der Busfahrerin soll gekündigt worden sein"
     ]
    },
    {
     "q": "Hast du schon gehört? Der Trainer ist nach Kanada ausgewandert.",
     "pre": "Was?",
     "end": "?",
     "ok": [
      "Der Trainer soll nach Kanada ausgewandert sein"
     ]
    },
    {
     "q": "Hast du schon gehört? Die Zahnärztin hat ihre Praxis verschenkt.",
     "pre": "Was?",
     "end": "?",
     "ok": [
      "Die Zahnärztin soll ihre Praxis verschenkt haben"
     ]
    },
    {
     "q": "Hast du schon gehört? Die Zwillinge ziehen nach Hamburg.",
     "pre": "Was?",
     "end": "?",
     "ok": [
      "Die Zwillinge sollen nach Hamburg ziehen"
     ]
    },
    {
     "q": "Hast du schon gehört? Der Postbote hat ein Paket in den Teich geworfen.",
     "pre": "Was?",
     "end": "?",
     "ok": [
      "Der Postbote soll ein Paket in den Teich geworfen haben"
     ]
    }
   ]
  }
 ],
 "speak": {
  "title": "Neuigkeiten kommentieren",
  "intro": "Lies die Neuigkeit und reagiere ungläubig. Sprich zuerst, dann vergleiche.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Der Koch hat gekündigt."
     ],
     [
      "e",
      "",
      "sollen"
     ]
    ],
    "say": "Was? Der Koch {v:soll} {t:gekündigt haben}? Kaum zu glauben!"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Die Brücke wird gesperrt."
     ],
     [
      "e",
      "",
      "sollen"
     ]
    ],
    "say": "Was? Die Brücke {v:soll} {t:gesperrt werden}? Kaum zu glauben!"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Der Zirkus kommt im Juni."
     ],
     [
      "e",
      "",
      "sollen"
     ]
    ],
    "say": "Was? Der Zirkus {v:soll} im Juni {t:kommen}? Kaum zu glauben!"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Die Bürgermeisterin ist zurückgetreten."
     ],
     [
      "e",
      "",
      "sollen"
     ]
    ],
    "say": "Was? Die Bürgermeisterin {v:soll} {t:zurückgetreten sein}? Kaum zu glauben!"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Dem Hausmeister wurde gekündigt."
     ],
     [
      "e",
      "",
      "sollen"
     ]
    ],
    "say": "Was? Dem Hausmeister {v:soll} {t:gekündigt worden sein}? Kaum zu glauben!"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Die Kinder bauen ein Baumhaus."
     ],
     [
      "e",
      "",
      "sollen"
     ]
    ],
    "say": "Was? Die Kinder {v:sollen} ein Baumhaus {t:bauen}? Kaum zu glauben!"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Unser Lehrer hat einen Roman geschrieben."
     ],
     [
      "e",
      "",
      "sollen"
     ]
    ],
    "say": "Was? Unser Lehrer {v:soll} einen Roman {t:geschrieben haben}? Kaum zu glauben!"
   },
   {
    "cue": [
     [
      "x",
      "message-circle",
      "Der Zug ist ohne Fahrer losgefahren."
     ],
     [
      "e",
      "",
      "sollen"
     ]
    ],
    "say": "Was? Der Zug {v:soll} ohne Fahrer {t:losgefahren sein}? Kaum zu glauben!"
   },
   {
    "cue": [
     [
      "x",
      "user",
      "Amir: „Ich habe den Kuchen nicht gegessen.“"
     ],
     [
      "e",
      "",
      "wollen"
     ]
    ],
    "say": "Amir {v:will} den Kuchen nicht {t:gegessen haben}."
   },
   {
    "cue": [
     [
      "x",
      "user",
      "Die Kellnerin zum Gast: „Bitte warten Sie kurz.“"
     ],
     [
      "e",
      "",
      "mögen"
     ]
    ],
    "say": "Die Kellnerin bat den Gast, er {v:möge} kurz {t:warten}."
   }
  ]
 },
 "source": {
  "chapter": 61,
  "partners": []
 },
 "exercisePaging": true
});
