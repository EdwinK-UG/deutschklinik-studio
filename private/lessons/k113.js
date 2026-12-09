/* Kapitel 24 (B2). Eigene Texte, Beispiele und Übungen. */
GRAM.add({
 "n": 113,
 "level": "B2",
 "group": "Präpositionen",
 "title": "Beginn, Ende, Frist und Dauer",
 "kicker": "Von Juni an, binnen einer Woche, die Ferien über.",
 "intro": "Wann fängt etwas an, wann hört es auf, bis wann muss es fertig sein und wie lange dauert es? Dafür gibt es eigene Präpositionen; einige stehen hinter dem Nomen. Am Ende wiederholst du in einem Spiel lokale, temporale und kausale Präpositionen gemischt.",
 "hero": "Von Juni an ist die Bibliothek auch samstags offen, aber zwischen den Jahren bleibt sie zu.",
 "scene": {
  "kind": "time-span",
  "bubble": "*Von Juni an* auch samstags.",
  "label": "Anfang · Frist · Dauer",
  "alt": "Ein Zeitstrahl mit Startpunkt im Juni und einer Klammer für eine Frist. Anfang · Frist · Dauer",
  "tokens": [
   "ab Juni",
   "binnen einer Woche",
   "die Ferien über"
  ]
 },
 "understand": [
  {
   "type": "grid",
   "title": "Wann fängt es an, wann hört es auf?",
   "head": [
    "Präposition",
    "Beispiel",
    "Bedeutung"
   ],
   "rows": [
    [
     "ab + Dativ",
     "{e:Ab} nächster Woche fahre ich mit dem Rad.",
     "Beginn"
    ],
    [
     "von + Dativ … an",
     "{e:Von} nächster Woche {e:an} fahre ich mit dem Rad.",
     "Beginn (gleiche Bedeutung)"
    ],
    [
     "zu + Dativ",
     "{e:zu} Beginn, {e:zum} Schluss, {e:zum} dritten Mal",
     "nur vor Anfang/Beginn, Schluss, Mal"
    ],
    [
     "bis + Akkusativ (ohne Artikel)",
     "{e:bis} Freitag, {e:bis} {a:nächsten Sommer}",
     "Ende"
    ],
    [
     "bis zu + Dativ (mit Artikel)",
     "{e:bis zum} 30. April, {e:bis zur} Pause",
     "Ende"
    ]
   ],
   "foot": "Bei ab ohne Artikel ist auch der Akkusativ üblich: ab nächster Woche / ab nächste Woche. Mit Artikel steht immer der Dativ: ab dem 1. Mai.",
   "scene": {
    "kind": "time-span",
    "bubble": "*Ab nächster Woche* mit dem Rad.",
    "label": "Startpunkt und Endpunkt",
    "alt": "Ein Zeitstrahl mit einem markierten Start. Startpunkt und Endpunkt"
   }
  },
  {
   "type": "grid",
   "title": "Von … bis und zwischen",
   "head": [
    "Form",
    "Beispiel",
    "Bedeutung"
   ],
   "rows": [
    [
     "von … bis (ohne Artikel)",
     "{e:von} März {e:bis} Mai, {e:von} 8 {e:bis} 12 Uhr",
     "ganzer Zeitraum von Anfang bis Ende"
    ],
    [
     "von … bis zu (mit Artikel)",
     "{e:vom} 3. {e:bis zum} 17. August",
     "ganzer Zeitraum von Anfang bis Ende"
    ],
    [
     "zwischen + Dativ",
     "Der Techniker kommt {e:zwischen} 13 und 15 Uhr.",
     "irgendwann in diesem Zeitraum"
    ]
   ],
   "foot": "Datum mit Ordnungszahl = mit Artikel: der 3. August → vom 3. August. Wochentage, Monate und Uhrzeiten ohne Artikel: von Montag bis Freitag.",
   "scene": {
    "kind": "time-span",
    "bubble": "*Zwischen 13 und 15 Uhr*.",
    "label": "Ein Fenster in der Zeit",
    "alt": "Ein Zeitstrahl mit einem farbigen Fenster zwischen zwei Uhrzeiten. Ein Fenster in der Zeit"
   }
  },
  {
   "type": "grid",
   "title": "Fristen: innerhalb, binnen, außerhalb",
   "head": [
    "Präposition",
    "Beispiel",
    "Bedeutung"
   ],
   "rows": [
    [
     "innerhalb + Genitiv",
     "Bitte zahlen Sie {e:innerhalb} {e:eines} Monat{e:s}.",
     "nicht später als: Frist"
    ],
    [
     "innerhalb von + Dativ",
     "{e:innerhalb von} drei Tagen",
     "ohne Artikel: von + Dativ"
    ],
    [
     "binnen + Dativ oder Genitiv",
     "{e:binnen} einer Woche, {e:binnen} drei Tagen",
     "wie innerhalb, eher formell"
    ],
    [
     "außerhalb + Genitiv",
     "{e:Außerhalb} {e:der} Öffnungszeiten ist niemand da.",
     "nicht in diesem Zeitraum"
    ]
   ],
   "foot": "Binnen verbindet sich heute meist mit dem Dativ (binnen einem Monat); der Genitiv (binnen eines Monats) wirkt gehoben. Binnen von gibt es nicht.",
   "scene": {
    "kind": "time-span",
    "bubble": "*Innerhalb eines Monats* zahlen.",
    "label": "Bis zu dieser Grenze",
    "alt": "Ein Kalender mit einer Frist, die rot markiert ist. Bis zu dieser Grenze"
   }
  },
  {
   "type": "grid",
   "title": "Wie lange? Dauer ausdrücken",
   "head": [
    "Form",
    "Beispiel",
    "Hinweis"
   ],
   "rows": [
    [
     "Akkusativ + über (hinten)",
     "{a:die ganzen Ferien} {e:über}, {a:das Wochenende} {e:über}",
     "bei Wochenende, Woche, Feiertage, Ferien, Zeit"
    ],
    [
     "Akkusativ + lang (hinten)",
     "Sie hat {a:zwei Jahre} {e:lang} in Accra gelebt.",
     "Dauer"
    ],
    [
     "nur Akkusativ",
     "Sie hat {a:zwei Jahre} in Accra gelebt.",
     "Dauer, ohne Präposition"
    ],
    [
     "zeit + Genitiv",
     "Er hat {e:zeit} sein{e:es} Leben{e:s} Tagebuch geschrieben.",
     "die ganze (lange) Zeit hindurch"
    ]
   ],
   "foot": "Zeit (klein geschrieben) passt nur zu langen Zeiträumen wie Leben, Karriere, Amtszeit. Für kurze Zeiträume nimmt man während.",
   "scene": {
    "kind": "time-span",
    "bubble": "*Die ganzen Ferien über* am Meer.",
    "label": "Vom Anfang bis zum Ende",
    "alt": "Eine lange Klammer über einem Zeitstrahl. Vom Anfang bis zum Ende"
   }
  },
  {
   "type": "grid",
   "title": "Lebensphase und Alter",
   "head": [
    "Präposition",
    "Beispiel",
    "Bedeutung"
   ],
   "rows": [
    [
     "als + Nominativ",
     "{e:Als} {n:junger Lehrer} hatte er wenig Geld.",
     "Rolle, Status, Lebensphase"
    ],
    [
     "mit + Zahl",
     "{e:Mit} 18 darf man in Deutschland wählen.",
     "Alter"
    ]
   ],
   "foot": "Nach als steht derselbe Kasus wie bei der Person, auf die es sich bezieht – meist der Nominativ.",
   "scene": {
    "kind": "forms",
    "bubble": "*Mit 18* darf man wählen.",
    "label": "Wer? Wie alt?",
    "alt": "Ein Wahlzettel und eine Geburtstagskerze mit 18. Wer? Wie alt?"
   }
  },
  {
   "type": "note",
   "title": "Drei feste Wendungen",
   "text": "{e:unter der Woche} = an normalen Arbeitstagen, im Alltag (Unter der Woche koche ich schnell.) · {e:zwischen den Jahren} = die Tage nach Weihnachten bis Silvester · {e:übers Wochenende} = von Freitagabend bis Sonntag, ohne Unterbrechung (Wir fahren übers Wochenende weg.)",
   "scene": {
    "kind": "adposition",
    "bubble": "*Übers Wochenende* fahren wir weg.",
    "label": "Feste Verbindungen",
    "alt": "Ein Koffer neben einem Kalender mit Samstag und Sonntag. Feste Verbindungen"
   }
  },
  {
   "type": "merk",
   "text": "Bis allein nur ohne Artikel, mit Artikel {e:bis zum/bis zur}. {e:Über} und {e:lang} stehen hinter dem Nomen. Innerhalb ohne Artikel → {e:innerhalb von} + Dativ."
  }
 ],
 "examples": [
  "{e:Ab} dem 1. Juni gilt der Sommerfahrplan.",
  "Die Praxis ist {e:vom} 22. Dezember {e:bis zum} 6. Januar geschlossen.",
  "Bitte schicken Sie das Formular {e:innerhalb von} zehn Tagen zurück.",
  "{e:Als} Studentin hat Wanjiru in einem Café gejobbt.",
  "Wir haben die ganze Woche {e:über} gestrichen.",
  "{e:Zum} Schluss hat das Publikum minutenlang geklatscht."
 ],
 "exercises": [
  {
   "id": "ga24-u1",
   "type": "choice",
   "title": "Zeitpunkt, Zeitraum oder Dauer?",
   "instr": "Was drückt die Präposition im Satz aus? Wähle eine von drei Gruppen: einen Start- oder Endpunkt (ab wann? bis wann?), einen begrenzten Zeitraum (in welcher Zeitspanne?) oder eine Dauer (wie lange?).",
   "source": {
    "chapter": 24,
    "exercise": "1"
   },
   "items": [
    "Ab Montag gibt es neue Preise. – ab: ((Start- oder Endpunkt|begrenzter Zeitraum|Dauer))",
    "Bohren ist nur außerhalb der Ruhezeiten erlaubt. – außerhalb: ((begrenzter Zeitraum|Start- oder Endpunkt|Dauer))",
    "Die Antwort kommt binnen drei Tagen. – binnen: ((begrenzter Zeitraum|Start- oder Endpunkt|Dauer))",
    "Der Parkplatz ist bis Mitternacht offen. – bis: ((Start- oder Endpunkt|begrenzter Zeitraum|Dauer))",
    "Das Visum muss innerhalb eines Jahres genutzt werden. – innerhalb: ((begrenzter Zeitraum|Start- oder Endpunkt|Dauer))",
    "Er hat vier Stunden lang telefoniert. – lang: ((Dauer|Start- oder Endpunkt|begrenzter Zeitraum))",
    "Wir waren den ganzen Winter über in Lissabon. – über: ((Dauer|Start- oder Endpunkt|begrenzter Zeitraum))",
    "Von heute an trinke ich keinen Kaffee mehr. – von … an: ((Start- oder Endpunkt|begrenzter Zeitraum|Dauer))",
    "Das Café hat von 7 bis 15 Uhr geöffnet. – von … bis: ((begrenzter Zeitraum|Start- oder Endpunkt|Dauer))",
    "Sie hat zeit ihres Berufslebens in derselben Firma gearbeitet. – zeit: ((Dauer|Start- oder Endpunkt|begrenzter Zeitraum))",
    "Der Handwerker kommt zwischen 8 und 10 Uhr. – zwischen: ((begrenzter Zeitraum|Start- oder Endpunkt|Dauer))",
    "Der Antrag muss bis zum 15. März eingehen. – bis zu: ((Start- oder Endpunkt|begrenzter Zeitraum|Dauer))"
   ],
   "perGap": true
  },
  {
   "id": "ga24-u2",
   "type": "fill",
   "title": "Urlaubspläne",
   "instr": "Ergänze die passende Präposition.",
   "source": {
    "chapter": 24,
    "exercise": "2"
   },
   "items": [
    "Wann bist du weg? – [[Von]] Juni [[bis]] August, also fast den ganzen Sommer.",
    "Wie lange bleibst du an der Ostsee? – Die ganzen Ferien [[über|lang]].",
    "Fährst du am Freitag los? – Ja, ich bin [[übers|über das]] lange Wochenende in Prag.",
    "Wann ist es dort ruhig und billig? – [[Außerhalb]] der Hauptsaison.",
    "Wann geht dein Flug? – Gleich [[^zu]] Beginn der Ferien.",
    "Ab wann bist du nicht mehr im Büro? – [[Ab]] übermorgen.",
    "Wann kommt ihr zurück? – Irgendwann [[zwischen]] dem 10. und dem 12. September, genau wissen wir es noch nicht."
   ],
   "perGap": true
  },
  {
   "id": "ga24-u3",
   "type": "fill",
   "title": "Rolle, Alter und Fristen",
   "instr": "Ergänze eine Präposition – zur Wahl stehen als, mit, zeit, außerhalb und innerhalb bzw. binnen – und, wo eine Lücke im Wort ist, die Endung. Nach innerhalb und binnen steht hier der Genitiv.",
   "source": {
    "chapter": 24,
    "exercise": "3"
   },
   "items": [
    "Bitte rufen Sie nicht [[außerhalb]] unser[[er]] Öffnungszeiten an.",
    "Nach dem Feueralarm mussten alle [[innerhalb|binnen]] ein[[er]] halben Stunde das Gebäude verlassen.",
    "In Österreich darf man schon [[mit|ab]] 16 wählen.",
    "Die Rechnung ist [[innerhalb|binnen]] ein[[es]] Monat[[s|es]] zu bezahlen.",
    "Die Schauspielerin hat [[zeit]] ihr[[er]] Karriere nie einen Preis gewonnen.",
    "[[Als]] Kind wollte ich Pilotin werden, [[als]] Erwachsene habe ich Angst vorm Fliegen.",
    "Unsere Nachbarin ist [[mit]] 70 noch einen Marathon gelaufen.",
    "Das Paket kommt garantiert [[innerhalb]] von zwei Tagen.",
    "[[Außerhalb]] d[[er]] Schulferien ist der Zoo vormittags fast leer."
   ],
   "perGap": true
  },
  {
   "id": "ga24-u4",
   "type": "fill",
   "title": "Mein erstes Praktikum",
   "instr": "Ergänze die Präpositionen aus dem Kasten – mit Artikel, wenn nötig (auch als Kurzform).",
   "bank": [
    "von … an",
    "zwischen",
    "mit",
    "über",
    "über",
    "bis",
    "lang",
    "lang",
    "zu",
    "zu"
   ],
   "source": {
    "chapter": 24,
    "exercise": "4"
   },
   "items": [
    "Mein erstes Praktikum habe ich [[mit]] 19 gemacht.",
    "Damals habe ich [[zum|zu dem]] ersten Mal allein in einer fremden Stadt gewohnt.",
    "Die Firma hat mich in der ersten Woche [[übers|über das]] Wochenende zu einer Messe nach Leipzig geschickt.",
    "Danach habe ich sechs Wochen [[lang]] im Lager mitgeholfen.",
    "Die Spätschicht dauerte immer [[bis]] 22 Uhr.",
    "[[Zwischen]] der Frühschicht und dem Unterricht an der Berufsschule hatte ich kaum Pausen.",
    "In der zweiten Woche haben wir drei Tage [[lang]] Inventur gemacht.",
    "Die ganze Zeit [[über]] war die Stimmung im Team gut.",
    "[[Zum|Zu dem]] Schluss haben mir die Kolleginnen eine Torte geschenkt.",
    "[[Von]] diesem Tag [[an]] wusste ich, dass ich in der Logistik arbeiten will."
   ],
   "perGap": true
  },
  {
   "id": "ga24-u5",
   "type": "fill",
   "title": "Bis wann? bis oder bis zu",
   "instr": "Ergänze bis oder bis zu mit dem Artikel, wenn einer nötig ist.",
   "source": {
    "chapter": 24,
    "exercise": "5"
   },
   "items": [
    "Wann sehen wir uns? – [[Bis]] Donnerstag! – Gut, dann [[bis zum|bis zu dem]] Training.",
    "[[Bis]] wann brauchst du den Bericht? – [[Bis zur|Bis zu der]] Sitzung am Montag.",
    "[[Bis]] Ostern muss die Wohnung fertig sein. – Schaffen wir das wirklich [[bis zum|bis zu dem]] Umzugstermin?",
    "Der Kurs läuft [[bis]] Ende Juni. – Und lernen wir [[bis zur|bis zu der]] Prüfung zusammen?",
    "Ich bleibe [[bis]] Mitte nächster Woche. – Schade, nicht [[bis zum|bis zu dem]] Fest am Samstag?"
   ],
   "perGap": true
  },
  {
   "id": "ga24-u6",
   "type": "fill",
   "title": "Aushang an der Bibliothekstür",
   "instr": "Mit Artikel oder ohne? Ergänze von und bis bzw. vom und bis zum.",
   "source": {
    "chapter": 24,
    "exercise": "6"
   },
   "items": [
    "Liebe Leserinnen und Leser, die Bibliothek ist [[vom]] 4.8. [[bis zum|bis]] 18.8. wegen Renovierung geschlossen.",
    "Danach haben wir wieder [[von]] Dienstag [[bis]] Samstag geöffnet,",
    "jeweils [[von]] 10 [[bis]] 19 Uhr.",
    "[[Vom|Von]] Beginn der Herbstferien [[bis zum|bis]] Monatsende gelten kürzere Öffnungszeiten.",
    "Die Fotoausstellung im Foyer läuft [[vom]] 1. [[bis zum|bis]] 30. September."
   ],
   "perGap": true
  },
  {
   "id": "gap4-uA-A",
   "type": "fill",
   "title": "Präpositionen gemischt · Spielfeld A · Zeile A",
   "instr": "Ein Spielfeld wie beim Partnerspiel: Ergänze die Präposition und, wenn nötig, den Artikel (auch als Kurzform). Hier mischen sich Ort, Zeit und Grund.",
   "source": {
    "partner": 4,
    "exercise": "A",
    "row": "A"
   },
   "items": [
    "A1 · Sie hat [[aus]] Neugier den fremden Brief geöffnet.",
    "A2 · [[Auf dem]] Plakat sieht man einen Leuchtturm.",
    "A3 · Ich habe das Rezept [[aus dem|aus einem]] Kochbuch.",
    "A4 · Die Wäsche hängt noch draußen [[im|in dem]] Regen!",
    "A5 · [[Im|In dem]] Artikel geht es um Bienen.",
    "A6 · Kato fliegt [[zum]] ersten Mal allein."
   ],
   "perGap": true
  },
  {
   "id": "gap4-uA-B",
   "type": "fill",
   "title": "Präpositionen gemischt · Spielfeld A · Zeile B",
   "instr": "Ergänze die Präposition und, wenn nötig, den Artikel (auch als Kurzform).",
   "source": {
    "partner": 4,
    "exercise": "A",
    "row": "B"
   },
   "items": [
    "B1 · Am Samstag gehen wir [[auf den|zum]] Flohmarkt.",
    "B2 · Arbeitest du heute im Büro? – Nein, ich arbeite [[von zu|zu]] Hause.",
    "B3 · Wo [[auf der|in der]] Welt würdest du am liebsten leben?",
    "B4 · Unsere Katze döst stundenlang [[in der]] Sonne.",
    "B5 · Wann besucht ihr eure Familie? – [[An|Zu|Über]] Neujahr.",
    "B6 · [[In der]] Mitte des Platzes steht ein Brunnen."
   ],
   "perGap": true
  },
  {
   "id": "gap4-uA-C",
   "type": "fill",
   "title": "Präpositionen gemischt · Spielfeld A · Zeile C",
   "instr": "Ergänze die Präposition und, wenn nötig, den Artikel (auch als Kurzform).",
   "source": {
    "partner": 4,
    "exercise": "A",
    "row": "C"
   },
   "items": [
    "C1 · Heute Abend bin ich [[bei]] Amara.",
    "C2 · Mehdi wurde [[vor]] Scham ganz rot.",
    "C3 · Ich muss noch schnell [[zu]] Müller, ich brauche Zahnpasta.",
    "C4 · Im Herbst fliegen die Störche [[in den|nach|gen]] Süden.",
    "C5 · Die Kinder sitzen schon zwei Stunden [[vor dem|am|an dem]] Fernseher.",
    "C6 · Ich habe [[vor]] drei Jahren mit Yoga angefangen."
   ],
   "perGap": true
  },
  {
   "id": "gap4-uA-D",
   "type": "fill",
   "title": "Präpositionen gemischt · Spielfeld A · Zeile D",
   "instr": "Ergänze die Präposition und, wenn nötig, den Artikel. Wo keine Präposition nötig ist, schreibst du nur die Zeitangabe aus der Klammer in der richtigen Form.",
   "source": {
    "partner": 4,
    "exercise": "A",
    "row": "D"
   },
   "items": [
    "D1 · Wann seid ihr nach Kiel gezogen? – [[2019|Im Jahr 2019|Im Jahre 2019]] (2019).",
    "D2 · Wann trinkst du besonders viel Wasser? – [[Beim|Bei dem|Nach dem|Vor dem]] Training.",
    "D3 · Ich habe sie [[auf der|bei der]] Abschlussfeier kennengelernt.",
    "D4 · Wann beginnt der Film? – [[Um]] Viertel nach acht.",
    "D5 · Wann ist das Museum geschlossen? – [[Vom]] 7.1. [[bis zum|bis]] 20.1.",
    "D6 · Wir haben [[drei Monate|drei Monate lang]] (drei Monate) in Lissabon gewohnt."
   ],
   "perGap": true
  },
  {
   "id": "gap4-uA-E",
   "type": "fill",
   "title": "Präpositionen gemischt · Spielfeld A · Zeile E",
   "instr": "Ergänze die Präposition und, wenn nötig, den Artikel (auch als Kurzform).",
   "source": {
    "partner": 4,
    "exercise": "A",
    "row": "E"
   },
   "items": [
    "E1 · Wir haben den ganzen Tag [[am|an dem]] See verbracht.",
    "E2 · Wann hast du in einer Band gespielt? – [[Als]] Student.",
    "E3 · Im Sommer wandern wir gern [[in den]] Alpen.",
    "E4 · Ich fahre [[bis zum|zum|bis zu dem]] Stadion, da steige ich aus.",
    "E5 · Wann hast du den Roman gelesen? – [[Auf dem|Beim|Bei dem]] Heimflug.",
    "E6 · Meine Eltern haben sich [[vor]] dreißig Jahren kennengelernt."
   ],
   "perGap": true
  },
  {
   "id": "gap4-uB-A",
   "type": "fill",
   "title": "Präpositionen gemischt · Spielfeld B · Zeile A",
   "instr": "Das zweite Spielfeld: Ergänze die Präposition und, wenn nötig, den Artikel (auch als Kurzform).",
   "source": {
    "partner": 4,
    "exercise": "B",
    "row": "A"
   },
   "items": [
    "A1 · Wann wurde das Rathaus gebaut? – [[Im|In dem]] 16. Jahrhundert.",
    "A2 · [[In der|Zur|Während der]] Erntezeit arbeiten die Bauern bis spät in die Nacht.",
    "A3 · Ich war gestern [[bei der]] Zahnärztin.",
    "A4 · Halten Sie bitte [[an der]] Ampel.",
    "A5 · Am Wochenende fahren wir [[ans|an das]] Meer.",
    "A6 · Wann ist es hier am schönsten? – [[Im|In dem]] Frühling."
   ],
   "perGap": true
  },
  {
   "id": "gap4-uB-B",
   "type": "fill",
   "title": "Präpositionen gemischt · Spielfeld B · Zeile B",
   "instr": "Ergänze die Präposition und, wenn nötig, den Artikel. Wo keine Präposition nötig ist, schreibst du nur die Zeitangabe aus der Klammer in der richtigen Form.",
   "source": {
    "partner": 4,
    "exercise": "B",
    "row": "B"
   },
   "items": [
    "B1 · Ich habe [[seit]] einer Woche Halsschmerzen.",
    "B2 · Sie hat ihm [[aus]] Mitleid Geld geliehen.",
    "B3 · Ich besuche dich [[nächsten Monat|im nächsten Monat]] (nächster Monat).",
    "B4 · Den Schal habe ich [[von]] meiner Oma bekommen.",
    "B5 · [[Als]] Rentnerin hat Frau Okafor endlich Zeit für ihren Garten.",
    "B6 · Wann hast du dich erkältet? – [[Auf der|Bei der]] Bootsfahrt."
   ],
   "perGap": true
  },
  {
   "id": "gap4-uB-C",
   "type": "fill",
   "title": "Präpositionen gemischt · Spielfeld B · Zeile C",
   "instr": "Ergänze die Präposition und, wenn nötig, den Artikel. Wo keine Präposition nötig ist, schreibst du nur die Jahreszahl.",
   "source": {
    "partner": 4,
    "exercise": "B",
    "row": "C"
   },
   "items": [
    "C1 · Mein Opa ist [[1938|im Jahr 1938|im Jahre 1938]] (1938) geboren.",
    "C2 · [[Auf der]] Postkarte sieht man den Hafen von Mombasa.",
    "C3 · Ich kenne die Nachricht [[aus dem]] Radio.",
    "C4 · Wie viele Sprachen gibt es [[auf der]] Erde?",
    "C5 · Das Baby weinte [[vor]] Hunger.",
    "C6 · Wann gibst du eine Abschiedsparty? – [[An]] meinem letzten Arbeitstag."
   ],
   "perGap": true
  },
  {
   "id": "gap4-uB-D",
   "type": "fill",
   "title": "Präpositionen gemischt · Spielfeld B · Zeile D",
   "instr": "Ergänze die Präposition und, wenn nötig, den Artikel (auch als Kurzform).",
   "source": {
    "partner": 4,
    "exercise": "B",
    "row": "D"
   },
   "items": [
    "D1 · Wann hast du Jonas getroffen? – [[Auf der|Bei der]] Vernissage.",
    "D2 · Wir sind [[seit]] einem Jahr Nachbarn.",
    "D3 · Samstags sind wir oft [[im|in dem]] Kino.",
    "D4 · [[Bei]] starkem Wind bleibt die Fähre im Hafen.",
    "D5 · Wann hast du den Ring verloren? – [[Beim|Bei dem]] Tauchen.",
    "D6 · Ich wohne [[in der]] Lindenallee."
   ],
   "perGap": true
  },
  {
   "id": "gap4-uB-E",
   "type": "fill",
   "title": "Präpositionen gemischt · Spielfeld B · Zeile E",
   "instr": "Ergänze die Präposition und, wenn nötig, den Artikel. Wo keine Präposition nötig ist, schreibst du nur die Zeitangabe aus der Klammer in der richtigen Form.",
   "source": {
    "partner": 4,
    "exercise": "B",
    "row": "E"
   },
   "items": [
    "E1 · Morgen geht er [[zur|zu der]] Ärztin.",
    "E2 · Wann habt ihr die Küche renoviert? – [[Vor]] zwei Monaten.",
    "E3 · Wann warst du beim Friseur? – [[Letzten Mittwoch|Am letzten Mittwoch]] (letzter Mittwoch).",
    "E4 · Wir haben [[an einem|am|an dem]] ruhigen See gezeltet.",
    "E5 · Ich habe die Wohnung [[in der|in einer|über die]] Zeitung gefunden.",
    "E6 · [[In der]] Pubertät streiten viele Jugendliche mit ihren Eltern."
   ],
   "perGap": true
  }
 ],
 "speak": {
  "title": "Ab wann, bis wann, wie lange?",
  "intro": "Antworte mit der passenden Zeitangabe. Sprich zuerst, dann vergleiche.",
  "altLabel": "Lösung",
  "items": [
   {
    "cue": [
     [
      "x",
      "calendar",
      "Ab wann hast du Urlaub?"
     ],
     [
      "e",
      "",
      "ab · der 1. Juli"
     ]
    ],
    "say": "{e:Ab dem} 1. Juli."
   },
   {
    "cue": [
     [
      "x",
      "clock",
      "Wann ist die Praxis offen?"
     ],
     [
      "e",
      "",
      "von … bis · 8 / 12 Uhr"
     ]
    ],
    "say": "{e:Von} 8 {e:bis} 12 Uhr."
   },
   {
    "cue": [
     [
      "x",
      "file-text",
      "Bis wann muss ich zahlen?"
     ],
     [
      "e",
      "",
      "innerhalb · zwei Wochen"
     ]
    ],
    "say": "{e:Innerhalb von} zwei Wochen."
   },
   {
    "cue": [
     [
      "x",
      "sun",
      "Wie lange wart ihr am Meer?"
     ],
     [
      "e",
      "",
      "die ganzen Ferien · über"
     ]
    ],
    "say": "{a:Die ganzen Ferien} {e:über}."
   },
   {
    "cue": [
     [
      "x",
      "car",
      "Ab wann darf man Auto fahren?"
     ],
     [
      "e",
      "",
      "mit · 18"
     ]
    ],
    "say": "{e:Mit} 18."
   },
   {
    "cue": [
     [
      "x",
      "graduation-cap",
      "Wann hast du gejobbt?"
     ],
     [
      "e",
      "",
      "als · Studentin"
     ]
    ],
    "say": "{e:Als} Studentin habe ich gejobbt."
   },
   {
    "cue": [
     [
      "x",
      "package",
      "Wann kommt der Techniker?"
     ],
     [
      "e",
      "",
      "zwischen · 9 / 11 Uhr"
     ]
    ],
    "say": "Er kommt {e:zwischen} 9 und 11 Uhr."
   },
   {
    "cue": [
     [
      "x",
      "utensils",
      "Hast du schon mal Sushi gegessen?"
     ],
     [
      "e",
      "",
      "gestern · zu · das erste Mal"
     ]
    ],
    "say": "Ja, gestern {e:zum} ersten Mal."
   }
  ]
 },
 "source": {
  "chapter": 24,
  "partners": [
   4
  ]
 },
 "exercisePaging": true
});
