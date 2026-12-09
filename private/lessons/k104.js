/* Nachschlagen – Verben mit Präpositionen. Liste und Trainer (jede Runde neue Verben, bis alle dran waren). */
(function () {
// [Verb, Präposition, Fall (A/D), Beispiel, Objekt (S = Sache, P = Person, SP = beides), Extra]
// Extra: { also: andere Präpositionen, die mit diesem Verb auch richtig sind (nie als falsche Antwort),
//          f: Präpositionen, die im Beispielsatz genauso passen (werden in „Im Satz“ als richtig gewertet) }
// Im Beispiel steht die Präpositionalgruppe in {a:…} oder {d:…}; ihr erstes Wort ist die Präposition (oder zum, am, beim, vom …).
const L = [
  ['achten', 'auf', 'A', 'Achte bitte {a:auf die Stufen}, sie sind rutschig.', 'S'],
  ['sich anmelden', 'für', 'A', 'Amara meldet sich {a:für den Yogakurs} an.', 'S', { also: ['zu', 'bei', 'an'] }],
  ['antworten', 'auf', 'A', 'Hast du schon {a:auf die Einladung} geantwortet?', 'S', { also: ['mit'] }],
  ['aufpassen', 'auf', 'A', 'Kannst du kurz {a:auf meinen Rucksack} aufpassen?', 'SP'],
  ['sich ärgern', 'über', 'A', 'Jonas ärgert sich {a:über die kaputte Heizung}.', 'SP'],
  ['sich bedanken', 'für', 'A', 'Ich bedanke mich {a:für die schnelle Hilfe}.', 'S'],
  ['sich beschweren', 'über', 'A', 'Die Gäste beschweren sich {a:über das kalte Essen}.', 'S'],
  ['sich bewerben', 'um', 'A', 'Wanjiru bewirbt sich {a:um einen Studienplatz}.', 'S', { also: ['bei', 'für'], f: ['auf'] }],
  ['bitten', 'um', 'A', 'Darf ich dich {a:um einen Gefallen} bitten?', 'S', { also: ['für'] }],
  ['denken', 'an', 'A', 'Denk bitte {a:an den Termin} beim Zahnarzt!', 'SP', { also: ['über', 'von'] }],
  ['diskutieren', 'über', 'A', 'Im Kurs diskutieren wir {a:über Klimaschutz}.', 'S'],
  ['sich engagieren', 'für', 'A', 'Lena engagiert sich {a:für ein Tierheim}.', 'S', { also: ['gegen', 'in', 'bei'] }],
  ['sich entscheiden', 'für', 'A', 'Ich habe mich {a:für die blaue Jacke} entschieden.', 'S', { f: ['gegen'] }],
  ['sich entschuldigen', 'für', 'A', 'Kato entschuldigt sich {a:für die späte Antwort}.', 'S'],
  ['sich erinnern', 'an', 'A', 'Erinnerst du dich {a:an unseren ersten Schultag}?', 'SP'],
  ['sich freuen', 'auf', 'A', 'Die Kinder freuen sich {a:auf den Zoobesuch} am Samstag.', 'S', { also: ['für'], f: ['über'] }],
  ['sich freuen', 'über', 'A', 'Oma freut sich {a:über deinen Anruf}.', 'S', { also: ['für'], f: ['auf'] }],
  ['glauben', 'an', 'A', 'Der Trainer glaubt {a:an seine Mannschaft}.', 'SP'],
  ['sich gewöhnen', 'an', 'A', 'Ich gewöhne mich langsam {a:an den kalten Winter}.', 'S'],
  ['hoffen', 'auf', 'A', 'Die Bauern hoffen {a:auf Regen}.', 'S', { also: ['für'] }],
  ['sich informieren', 'über', 'A', 'Vor der Reise informiere ich mich {a:über die Visa-Regeln}.', 'S', { also: ['bei'] }],
  ['sich interessieren', 'für', 'A', 'Kato interessiert sich {a:für alte Motorräder}.', 'S'],
  ['kämpfen', 'für', 'A', 'Die Gewerkschaft kämpft {a:für höhere Löhne}.', 'S', { also: ['gegen'], f: ['um'] }],
  ['sich konzentrieren', 'auf', 'A', 'Konzentrier dich {a:auf die Straße}!', 'S'],
  ['sich kümmern', 'um', 'A', 'Wer kümmert sich {a:um die Pflanzen}, wenn du weg bist?', 'SP'],
  ['lachen', 'über', 'A', 'Wir lachen noch heute {a:über diese Geschichte}.', 'SP', { also: ['mit'] }],
  ['nachdenken', 'über', 'A', 'Ich muss {a:über dein Angebot} nachdenken.', 'S'],
  ['protestieren', 'gegen', 'A', 'Viele Menschen protestieren {a:gegen die neue Autobahn}.', 'S', { also: ['für'] }],
  ['reden', 'über', 'A', 'Lass uns morgen {a:über den Umzug} reden.', 'S', { also: ['von', 'zu'] }],
  ['schreiben', 'an', 'A', 'Kato schreibt {a:an seinen Brieffreund} in Kanada.', 'P', { also: ['über', 'von', 'für'] }],
  ['sich sorgen', 'um', 'A', 'Wanjiru sorgt sich {a:um ihre kranke Katze}.', 'SP', { also: ['für'] }],
  ['sprechen', 'über', 'A', 'Im Radio sprechen sie {a:über die Wahl}.', 'S', { also: ['von', 'zu'] }],
  ['sich streiten', 'über', 'A', 'Die Geschwister streiten sich {a:über die Fernbedienung}.', 'S', { also: ['mit'], f: ['um'] }],
  ['sich unterhalten', 'über', 'A', 'Beim Essen unterhalten wir uns {a:über Fußball}.', 'S'],
  ['sich verlassen', 'auf', 'A', '{a:Auf meinen Wecker} kann ich mich nicht verlassen.', 'SP'],
  ['sich verlieben', 'in', 'A', 'Jonas hat sich {a:in eine Tänzerin} verliebt.', 'P'],
  ['sich vorbereiten', 'auf', 'A', 'Amara bereitet sich {a:auf das Vorstellungsgespräch} vor.', 'S', { also: ['für'] }],
  ['warten', 'auf', 'A', 'Wir warten seit zehn Minuten {a:auf das Taxi}.', 'SP', { also: ['mit'] }],
  ['sich wundern', 'über', 'A', 'Ich wundere mich {a:über den hohen Preis}.', 'S'],
  ['Lust haben', 'auf', 'A', 'Hast du Lust {a:auf eine Runde Tischtennis}?', 'S', { also: ['zu'] }],
  ['stolz sein', 'auf', 'A', 'Die Eltern sind stolz {a:auf ihre Tochter}.', 'SP'],
  ['abhängen', 'von', 'D', 'Ob wir grillen, hängt {d:vom Wetter} ab.', 'S'],
  ['anfangen', 'mit', 'D', 'Wann fangt ihr {d:mit dem Umbau} an?', 'S'],
  ['aufhören', 'mit', 'D', 'Mein Onkel hat {d:mit dem Rauchen} aufgehört.', 'S'],
  ['sich bedanken', 'bei', 'D', 'Hast du dich {d:bei der Gastfamilie} bedankt?', 'P'],
  ['sich beschäftigen', 'mit', 'D', 'In der Freizeit beschäftigt sich Lena {d:mit Fotografie}.', 'S'],
  ['sich beschweren', 'bei', 'D', 'Ich beschwere mich {d:beim Vermieter}.', 'P'],
  ['bestehen', 'aus', 'D', 'Die Wandergruppe besteht {d:aus zwölf Personen}.', 'S', { also: ['auf', 'in'] }],
  ['diskutieren', 'mit', 'D', 'Der Bürgermeister diskutiert {d:mit den Anwohnern}.', 'P'],
  ['einladen', 'zu', 'D', 'Wir laden euch {d:zu unserem Sommerfest} ein.', 'S', { also: ['in', 'auf'] }],
  ['sich entschuldigen', 'bei', 'D', 'Du solltest dich {d:bei deiner Schwester} entschuldigen.', 'P'],
  ['sich erkundigen', 'nach', 'D', 'Sie erkundigt sich {d:nach den Öffnungszeiten}.', 'S', { also: ['bei'] }],
  ['erzählen', 'von', 'D', 'Opa erzählt gern {d:von seiner Zeit} als Seemann.', 'S', { also: ['über'] }],
  ['fragen', 'nach', 'D', 'Der Tourist fragt {d:nach einer Apotheke}.', 'S', { also: ['um'] }],
  ['sich fürchten', 'vor', 'D', 'Unser Hund fürchtet sich {d:vor Gewittern}.', 'S'],
  ['gehören', 'zu', 'D', 'Die Insel gehört {d:zu Griechenland}.', 'S'],
  ['gratulieren', 'zu', 'D', 'Wir gratulieren Kato {d:zum neuen Job}.', 'S'],
  ['halten', 'von', 'D', 'Was hältst du {d:von meinem Vorschlag}?', 'S', { also: ['für'] }],
  ['handeln', 'von', 'D', 'Der Roman handelt {d:von zwei Schwestern}.', 'S', { also: ['mit'] }],
  ['helfen', 'bei', 'D', 'Hilfst du mir {d:beim Aufräumen}?', 'S', { also: ['mit'] }],
  ['rechnen', 'mit', 'D', 'Für morgen rechnen wir {d:mit Schnee}.', 'S', { also: ['auf'] }],
  ['reden', 'mit', 'D', 'Redest du noch {d:mit deinem Nachbarn}?', 'P', { also: ['zu'], f: ['von'] }],
  ['riechen', 'nach', 'D', 'Die ganze Wohnung riecht {d:nach Zimt}.', 'S'],
  ['sprechen', 'mit', 'D', 'Ich muss dringend {d:mit meiner Chefin} sprechen.', 'P', { also: ['zu'], f: ['von'] }],
  ['suchen', 'nach', 'D', 'Ich suche schon lange {d:nach einer günstigen Wohnung}.', 'S'],
  ['teilnehmen', 'an', 'D', 'Zwanzig Läufer nehmen {d:am Stadtlauf} teil.', 'S'],
  ['telefonieren', 'mit', 'D', 'Amara telefoniert jeden Sonntag {d:mit ihrer Oma}.', 'P'],
  ['träumen', 'von', 'D', 'Kato träumt {d:von einem eigenen Restaurant}.', 'S'],
  ['sich treffen', 'mit', 'D', 'Am Abend treffe ich mich {d:mit Kollegen}.', 'P', { also: ['zu'] }],
  ['sich trennen', 'von', 'D', 'Die Band trennt sich {d:von ihrem Schlagzeuger}.', 'P'],
  ['sich unterhalten', 'mit', 'D', 'In der Pause unterhalte ich mich {d:mit dem Hausmeister}.', 'P'],
  ['sich verabreden', 'mit', 'D', 'Wanjiru verabredet sich {d:mit einer Freundin} zum Joggen.', 'P', { also: ['zu'] }],
  ['sich verabschieden', 'von', 'D', 'Wir verabschieden uns {d:von den Gastgebern}.', 'P'],
  ['warnen', 'vor', 'D', 'Das Schild warnt {d:vor bissigen Hunden}.', 'S'],
  ['zweifeln', 'an', 'D', 'Ich zweifle {d:an seiner Ehrlichkeit}.', 'S'],
  ['Angst haben', 'vor', 'D', 'Meine Tochter hat Angst {d:vor Spinnen}.', 'SP', { also: ['um'] }],
  ['verheiratet sein', 'mit', 'D', 'Kato ist {d:mit einer Lehrerin} verheiratet.', 'P'],
  ['zufrieden sein', 'mit', 'D', 'Bist du {d:mit dem neuen Laptop} zufrieden?', 'S']
];
const PREPS = ['an', 'auf', 'aus', 'bei', 'für', 'gegen', 'in', 'mit', 'nach', 'über', 'um', 'von', 'vor', 'zu'];
const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (arr, n) => shuffle(arr).slice(0, n);
const deck = arr => { let pile = []; return n => { const out = []; while (out.length < Math.min(n, arr.length)) { if (!pile.length) pile = shuffle(arr); const v = pile.pop(); if (!out.includes(v)) out.push(v); } return out; }; };
const ex = v => v[5] || {};
// every preposition that is right with this verb: its own entries, other meanings and same-sentence alternatives
const valid = v => [...new Set(L.filter(x => x[0] === v[0]).map(x => x[1]).concat(ex(v).also || [], ex(v).f || []))];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const wo = p => (/^[aeiouäöü]/.test(p) ? 'wor' : 'wo') + p;
// "Im Satz": the first word of the marked group becomes the gap
const inSentence = v => v[3].replace(/\{([da]):(\S+)([^}]*)\}/, (m, k, first, rest) => {
  const ok = [first].concat(first.toLowerCase() === v[1] ? (ex(v).f || []).map(p => first === cap(first) ? cap(p) : p) : []);
  return `[[${ok.join('|')}]]${rest}`; }).replace(/\{[da]:([^}]*)\}/g, '$1');
const question = (v, who) => who === 'P' ? `${v[1]} ${v[2] === 'A' ? 'wen' : 'wem'}` : wo(v[1]);
const dPrep = deck(L), dCase = deck(L), dSent = deck(L), dAsk = deck(L), dSpeak = deck(L);

GRAM.add({
  n: 104, level: 'Liste', group: 'Nachschlagen und trainieren',
  title: 'Verben mit Präpositionen',
  kicker: 'warten auf, denken an …',
  intro: 'Viele Verben haben eine feste Präposition. Lerne sie immer als Paket: <b>Verb + Präposition + Fall</b>. Nach Sachen fragst du mit <b>wo(r) + Präposition</b> (Worauf wartest du?), nach Personen mit <b>Präposition + wen/wem</b> (Auf wen wartest du?). Die Trainer bringen bei jedem „Neu“ andere Verben, bis die ganze Liste dran war.',
  hero: 'Ich warte {a:auf den Bus} und denke {a:an dich}.',
  art: K => {
    const piece = (x, y, t, c, right) => `<g transform="translate(${x} ${y})"><path d="M-80 -36H${right ? 60 : 80}${right ? 'q0 -14 12 -14t12 14v14q-14 0 -14 22t14 22v14q0 14 -12 14t-12 -14' : 'V36'}H-80${right ? '' : 'q0 14 -12 14t-12 -14V22q14 0 14 -22t-14 -22V-22q0 -14 12 -14t12 14'}Z" fill="var(--${c}-s)" stroke="var(--${c})" stroke-width="3"/><text x="0" y="9" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="26" fill="var(--${c})">${t}</text></g>`;
    return K.svg(`<rect width="520" height="360" fill="var(--sky1)"/>` + piece(170, 140, 'warten', 'nom', true) + piece(350, 140, 'auf', 'akk', false) +
      piece(170, 250, 'denken', 'nom', true) + piece(350, 250, 'an', 'akk', false) + K.tag(460, 196, '+ Akk.', 'akk'),
      'Puzzleteile: warten passt zu auf, denken passt zu an.');
  },
  lemmas: {},

  understand: [
    { type: 'cards', title: 'Fragen', min: '14rem', items: [
      { t: 'Sache', k: 'ac', p: 'wo + Präposition, vor Vokal wor-', ex: '{e:Wofür} interessierst du dich? – Für Fotografie. · {e:Worüber} lacht ihr?' },
      { t: 'Person', k: 'n', p: 'Präposition + wen (Akkusativ) / wem (Dativ)', ex: '{e:Mit wem} telefonierst du? – Mit meiner Oma. · {e:Auf wen} wartest du?' } ],
      foot: 'Die Antwort ohne Nomen: dar- + Präposition für Sachen (Ich warte darauf.), Präposition + Pronomen für Personen (Ich warte auf sie.). Mehr in Kapitel 58 und 59.' },
    { type: 'note', title: 'Der Fall ist fest', text: 'Auch an, auf, in, über und vor haben bei diesen Verben immer denselben Fall – egal ob man „wo?“ oder „wohin?“ fragt: warten {a:auf + Akkusativ}, teilnehmen {d:an + Dativ}, Angst haben {d:vor + Dativ}. Oft wird die Präposition mit dem Artikel kurz: zu dem → {e:zum}, von dem → {e:vom}, an dem → {e:am}, zu der → {e:zur}, bei dem → {e:beim}.' },
    { type: 'note', title: 'Ein Verb – zwei Präpositionen', text: 'Manche Verben haben zwei Präpositionen mit verschiedener Bedeutung: sich freuen {a:auf} (etwas kommt noch) und sich freuen {a:über} (etwas ist schon da) · sprechen {d:mit} (die Person) und sprechen {a:über} (das Thema) · sich entschuldigen {d:bei} (die Person) und sich entschuldigen {a:für} (der Grund).' },
    { type: 'reflist', title: 'Alle Verben mit Präposition', intro: 'A = Akkusativ, D = Dativ. Tippe auf ein Verb, um es im Wörterbuch zu sehen.', head: ['Verb', 'Präposition', 'Beispiel'],
      rows: L.map(v => [v[0], `{${v[2] === 'A' ? 'a' : 'd'}:${v[1]}${v[0] === 'sich bewerben' ? '/auf' : ''} + ${v[2] === 'A' ? 'Akk.' : 'Dat.'}}`, v[3]]) }
  ],

  examples: L.filter((v, i) => i % 9 === 0).map(v => v[3]),

  exercises: [
    { id: 'u1', type: 'choice', title: 'Welche Präposition?', instr: 'Wähle die feste Präposition. Bei „Neu“ kommen andere Verben.',
      gen: () => dPrep(8).map(v => { const wrong = pick(PREPS.filter(p => !valid(v).includes(p)), 2); return `${v[0]} ((${v[1]}|${wrong.join('|')})) …`; }) },
    { id: 'u2', type: 'choice', title: 'Akkusativ oder Dativ?', instr: 'Welchen Fall hat die Präposition bei diesem Verb?',
      gen: () => dCase(8).map(v => `${v[0]} ${v[1]} + ((${v[2] === 'A' ? 'Akkusativ|Dativ' : 'Dativ|Akkusativ'}))`) },
    { id: 'u3', type: 'fill', title: 'Im Satz', instr: 'Schreib die Präposition in die Lücke – manchmal mit Artikel (zum, am, beim, vom).',
      gen: () => dSent(6).map(inSentence) },
    { id: 'u4', type: 'fill', title: 'Fragen', instr: 'Schreib das Fragewort: wo(r) + Präposition für Sachen, Präposition + wen/wem für Personen.',
      gen: () => dAsk(6).map(v => { const who = v[4] === 'SP' ? (Math.random() < .5 ? 'S' : 'P') : v[4], q = question(v, who);
        return `(${v[0]} ${v[1]} – ${who === 'P' ? 'Person' : 'Sache'}) [[${q}|${cap(q)}]] …?`; }) }
  ],

  speak: { title: 'Lernkarten', intro: 'Sag Verb + Präposition + Fall – und einen Beispielsatz.', altLabel: 'Frage',
    gen: () => dSpeak(8).map(v => ({ cue: [['x', 'book-open', v[0]]], say: `${v[0]} ${v[1]} + ${v[2] === 'A' ? 'Akkusativ' : 'Dativ'}. ${v[3]}`, alt: `${cap(question(v, v[4] === 'P' ? 'P' : 'S'))} …?` })) }
});
})();
