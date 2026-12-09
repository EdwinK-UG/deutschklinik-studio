/* Nachschlagen – Verben mit Dativ und Akkusativ. Liste und Trainer (jede Runde neue Sätze, bis alle Verben dran waren). */
(function () {
// [Verb, Beispiel mit Nominativ/Dativ/Akkusativ]
const L = [
  ['anbieten', '{n:Die Gastgeberin} bietet {d:den Gästen} {a:frische Mangos} an.'], ['backen', '{n:Opa} backt {d:den Enkeln} {a:einen Zitronenkuchen}.'],
  ['beibringen', '{n:Meine Schwester} bringt {d:mir} {a:das Schwimmen} bei.'], ['beschreiben', 'Kannst {n:du} {d:dem Taxifahrer} {a:den Weg} beschreiben?'],
  ['besorgen', '{n:Ich} besorge {d:dir} {a:eine Kinokarte}.'], ['bestellen', '{n:Kato} bestellt {d:seiner Freundin} {a:eine Limonade}.'],
  ['bezahlen', '{n:Die Firma} bezahlt {d:der Praktikantin} {a:das Monatsticket}.'], ['bringen', '{n:Der Postbote} bringt {d:uns} {a:ein großes Paket}.'],
  ['empfehlen', '{n:Die Buchhändlerin} empfiehlt {d:mir} {a:einen Krimi}.'], ['erklären', '{n:Jonas} erklärt {d:seinem Opa} {a:das neue Handy}.'],
  ['erlauben', '{n:Die Eltern} erlauben {d:der Tochter} {a:eine Party}.'], ['erzählen', '{n:Lena} erzählt {d:den Kindern} {a:einen Witz}.'],
  ['geben', '{n:Amara} gibt {d:dem Hund} {a:einen Knochen}.'], ['holen', 'Holst {n:du} {d:mir} bitte {a:ein Glas Wasser}?'],
  ['kaufen', '{n:Wir} kaufen {d:unserer Tochter} {a:ein Fahrrad}.'], ['kochen', '{n:Ich} koche {d:meinen Mitbewohnern} {a:eine Linsensuppe}.'],
  ['leihen', 'Leihst {n:du} {d:mir} {a:dein Ladekabel}?'], ['liefern', '{n:Der Bäcker} liefert {d:dem Café} jeden Morgen {a:frische Brötchen}.'],
  ['mitbringen', '{n:Kato} bringt {d:mir} {a:Gewürze} vom Markt mit.'], ['reichen', 'Reichst {n:du} {d:mir} bitte {a:die Butter}?'],
  ['renovieren', '{n:Die Handwerker} renovieren {d:meiner Oma} {a:das Badezimmer}.'], ['reparieren', '{n:Mein Onkel} repariert {d:mir} {a:das Fahrrad}.'],
  ['reservieren', '{n:Das Hotel} reserviert {d:uns} {a:ein Zimmer mit Balkon}.'], ['sagen', 'Hat {n:sie} {d:dir} {a:ihre neue Nummer} gesagt?'],
  ['schenken', '{n:Wir} schenken {d:unserem Lehrer} {a:eine Pflanze}.'], ['schicken', '{n:Amara} schickt {d:ihrer Familie} {a:Fotos vom Ausflug}.'],
  ['schneiden', '{n:Ich} schneide {d:dir} {a:ein Stück Brot}.'], ['schreiben', '{n:Lena} schreibt {d:ihrem Patenkind} {a:eine Postkarte}.'],
  ['servieren', '{n:Der Kellner} serviert {d:dem Paar} {a:zwei Gläser Saft}.'], ['übersetzen', '{n:Wanjiru} übersetzt {d:ihrer Mutter} {a:den Brief vom Amt}.'],
  ['verbieten', '{n:Die Ärztin} verbietet {d:dem Patienten} {a:den Alkohol}.'], ['verkaufen', '{n:Frau Okoth} verkauft {d:dem Studenten} {a:ihr altes Sofa}.'],
  ['versprechen', '{n:Papa} verspricht {d:den Kindern} {a:einen Ausflug}.'], ['vorlesen', '{n:Die Erzieherin} liest {d:den Kindern} {a:ein Bilderbuch} vor.'],
  ['wünschen', '{n:Wir} wünschen {d:euch} {a:schöne Ferien}.'], ['zeigen', '{n:Kato} zeigt {d:seinen Gästen} {a:den Hafen}.'],
  ['zurückgeben', 'Gib {d:mir} bitte {a:meinen Schlüssel} zurück!']
];
// für die Pronomen-Übung: [Satzanfang, Dativ-Nomen, Dativ-Pronomen, Akkusativ-Nomen, Akkusativ-Pronomen]
const T = [
  ['Ich gebe', 'dem Hund', 'ihm', 'den Knochen', 'ihn'], ['Sie schenkt', 'ihrer Tante', 'ihr', 'die Pflanze', 'sie'], ['Wir zeigen', 'den Gästen', 'ihnen', 'den Hafen', 'ihn'],
  ['Er bringt', 'seiner Oma', 'ihr', 'das Paket', 'es'], ['Ich leihe', 'meinem Kollegen', 'ihm', 'das Ladekabel', 'es'], ['Du erklärst', 'den Schülern', 'ihnen', 'die Regel', 'sie'],
  ['Wir schicken', 'der Firma', 'ihr', 'den Vertrag', 'ihn'], ['Ich empfehle', 'meiner Nachbarin', 'ihr', 'den Film', 'ihn'], ['Sie verkauft', 'dem Studenten', 'ihm', 'das Sofa', 'es'],
  ['Er repariert', 'den Kindern', 'ihnen', 'die Fahrräder', 'sie'], ['Ich reserviere', 'meinen Eltern', 'ihnen', 'den Tisch', 'ihn'], ['Wir kaufen', 'dem Baby', 'ihm', 'die Rassel', 'sie']
];
const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const deck = arr => { let pile = []; return n => { const out = []; while (out.length < Math.min(n, arr.length)) { if (!pile.length) pile = shuffle(arr); const v = pile.pop(); if (!out.includes(v)) out.push(v); } return out; }; };
const dCases = deck(L), dPron = deck(T), dSpeak = deck(L);
let turn = 0;   // rotates the three pronoun patterns, so every round has all three

GRAM.add({
  n: 103, level: 'Liste', group: 'Nachschlagen und trainieren',
  title: 'Verben mit Dativ und Akkusativ',
  kicker: 'jemandem etwas geben',
  intro: 'Diese Verben haben zwei Objekte: meistens eine <b>Person im Dativ</b> (wem?) und eine <b>Sache im Akkusativ</b> (was?). Bei zwei Nomen steht der Dativ zuerst. Ist ein Objekt ein Pronomen, steht das Pronomen vorne. Bei zwei Pronomen kommt der Akkusativ vor dem Dativ (Kapitel 22).',
  hero: '{n:Ich} gebe {d:dir} {a:das Buch}. – {n:Ich} gebe {a:es} {d:dir}.',
  art: K => K.svg(K.sky() + K.shadow(150) + K.shadow(380) +
    K.person({ x: 150, shirt: 'var(--nom)', skin: 3, hair: 'short', hc: 'var(--hair2)', armR: 'out' }) + K.gift(232, 238, 'var(--akk)', 44) +
    K.person({ x: 380, shirt: 'var(--dat)', skin: 1, hair: 'bun', armL: 'out', face: 'open' }) +
    K.tag(150, 112, 'Wer?', 'nom') + K.tag(232, 150, 'Was?', 'akk') + K.tag(380, 112, 'Wem?', 'dat'),
    'Ein Mann gibt einer Frau ein Geschenk: Wer? Was? Wem?'),
  lemmas: {},

  understand: [
    { type: 'grid', title: 'Die Reihenfolge der Objekte', head: ['', 'Beispiel'], rows: [
      ['zwei Nomen', 'Ich zeige {d:der Besucherin} {a:den Garten}.'], ['Dativ als Pronomen', 'Ich zeige {d:ihr} {a:den Garten}.'],
      ['Akkusativ als Pronomen', 'Ich zeige {a:ihn} {d:der Besucherin}.'], ['zwei Pronomen', 'Ich zeige {a:ihn} {d:ihr}.'] ],
      foot: 'Kurz gesagt: Pronomen vor Nomen. Und bei zwei Pronomen erst Akkusativ, dann Dativ – wie in „Gib es mir!“' },
    { type: 'note', title: 'Der Dativ kann fehlen', text: 'Bei vielen Verben ist die Person im Dativ nicht nötig: {n:Ich} koche {a:eine Suppe}. Statt Dativ geht oft auch {e:für} + Akkusativ: Ich koche {a:für meine Freunde} eine Suppe. – Ich koche {d:meinen Freunden} eine Suppe.' },
    { type: 'reflist', title: 'Alle Verben', intro: 'Wer? = Nominativ · Wem? = Dativ · Was? = Akkusativ. Tippe auf ein Verb, um es im Wörterbuch zu sehen.', head: ['Verb', 'Beispiel'], rows: L.map(v => [v[0], v[1]]) }
  ],

  examples: L.slice(0, 8).map(v => v[1]),

  exercises: [
    { id: 'u1', type: 'cases', title: 'Wer? Wem? Was?', instr: 'Tippe auf die markierten Satzteile, bis die richtige Farbe erscheint. Bei „Neu“ kommen andere Sätze.', gen: () => dCases(6).map(v => v[1]) },
    { id: 'u2', type: 'type', title: 'Mit Pronomen', instr: 'Ersetze die markierten Teile durch Pronomen. Achte auf die Reihenfolge!',
      gen: () => dPron(6).map(t => { const k = turn++ % 3;
        if (k === 0) return { q: `${t[0]} [${t[1]}] ${t[3]}.`, pre: t[0], end: '.', ok: [`${t[2]} ${t[3]}`], bad: [`${t[3]} ${t[2]}`] };
        if (k === 1) return { q: `${t[0]} ${t[1]} [${t[3]}].`, pre: t[0], end: '.', ok: [`${t[4]} ${t[1]}`], bad: [`${t[1]} ${t[4]}`] };
        return { q: `${t[0]} [${t[1]}] [${t[3]}].`, pre: t[0], end: '.', ok: [`${t[4]} ${t[2]}`], bad: [`${t[2]} ${t[4]}`] }; }) }
  ],

  speak: { title: 'Lernkarten', intro: 'Bilde einen Satz mit dem Verb – Wer? Wem? Was?', altLabel: 'Weiter', gen: () => dSpeak(8).map(v => ({ cue: [['x', 'book-open', v[0]], ['d', '', 'wem?'], ['a', '', 'was?']], say: v[1] })) }
});
})();
