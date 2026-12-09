/* Nachschlagen – Verben mit Dativ. Liste und Trainer (jede Runde neue Sätze, bis alle Verben dran waren). */
(function () {
// [Verb, Beispiel, Übungssatz (erste Option richtig)]
const L = [
  ['antworten', 'Warum antwortest du {d:deiner Tante} nicht?', 'Bitte antworte ((deinem|deinen)) Vermieter bald.'],
  ['danken', 'Kato dankt {d:der Nachbarin} für die Blumen.', 'Wir danken ((unserer|unsere)) Trainerin für die tolle Saison.'],
  ['fehlen', 'Seit dem Umzug fehlen {d:mir} meine Freunde.', 'Was fehlt ((dem|den)) Baby? Es weint die ganze Zeit.'],
  ['gefallen', 'Gefällt {d:dir} die neue Wohnung?', 'Die Musik gefällt ((meinem|meinen)) Opa sehr.'],
  ['(gut/schlecht) gehen', 'Nach der Operation geht es {d:ihm} schon besser.', 'Heute geht es ((mir|mich)) nicht so gut.'],
  ['gehören', 'Gehört {d:euch} das rote Fahrrad?', 'Der Laptop gehört ((meiner|meine)) Kollegin.'],
  ['glauben', 'Amara glaubt {d:ihrem Bruder} kein Wort.', 'Kannst du ((mir|mich)) bitte glauben?'],
  ['gratulieren', 'Die ganze Klasse gratuliert {d:Jonas} zur bestandenen Prüfung.', 'Hast du ((deinem|deinen)) Cousin schon zur Hochzeit gratuliert?'],
  ['helfen', 'Hilfst du {d:mir} beim Tragen?', 'Wanjiru hilft ((ihrer|ihre)) Oma im Garten.'],
  ['leidtun', 'Der Hund tut {d:mir} leid, er ist ganz nass.', 'Es tut ((uns|unser)) leid, dass wir zu spät sind.'],
  ['passen', 'Passt {d:dir} Freitag um zehn?', 'Die Jacke passt ((meinem|meinen)) Sohn nicht mehr.'],
  ['schmecken', 'Hat {d:euch} der Fisch geschmeckt?', 'Der scharfe Eintopf schmeckt ((meinen|meine)) Kindern nicht.'],
  ['stehen', 'Die neue Brille steht {d:dir} wirklich gut.', 'Der grüne Schal steht ((ihm|ihn)) super.'],
  ['wehtun', 'Nach dem Training tun {d:mir} die Beine weh.', 'Tut ((dir|dich)) der Zahn noch weh?'],
  ['zuhören', 'Die Kinder hören {d:dem Clown} gespannt zu.', 'Hör ((deiner|deine)) Schwester bitte zu!'],
  ['ähneln', 'Kato ähnelt {d:seinem Opa} sehr.', 'Du ähnelst ((deiner|deine)) Mutter.'],
  ['begegnen', 'Gestern bin ich {d:meinem alten Lehrer} begegnet.', 'Im Treppenhaus sind wir ((dem|den)) Hausmeister begegnet.'],
  ['drohen', '{d:Der Stadt} droht ein Unwetter.', '((Der|Die)) Küste droht eine Sturmflut.'],
  ['einfallen', 'Der Name fällt {d:mir} gerade nicht ein.', 'Fällt ((dir|dich)) eine gute Idee ein?'],
  ['folgen', 'Die Entenküken folgen {d:ihrer Mutter} zum Teich.', 'Bitte folgen Sie ((dem|den)) Wegweiser.'],
  ['gehorchen', 'Der Hund gehorcht {d:dem Kind} sofort.', 'Der Welpe gehorcht ((seinem|seinen)) Besitzer noch nicht.'],
  ['gelingen', 'Das Brot ist {d:mir} heute gut gelungen.', 'Die Überraschung ist ((den|die)) Kindern gelungen.'],
  ['guttun', 'Die frische Luft tut {d:uns} gut.', 'Der Urlaub hat ((meinen|meine)) Eltern gutgetan.'],
  ['nützen', 'Ein Regenschirm nützt {d:dir} bei diesem Sturm nichts.', 'Der Kurs hat ((mir|mich)) viel genützt.'],
  ['passieren', 'Ist {d:euch} im Urlaub etwas passiert?', 'Was ist ((dem|den)) Radfahrer passiert?'],
  ['raten', 'Ich rate {d:dir}, einen Schirm mitzunehmen.', 'Was rätst du ((mir|mich))?'],
  ['schaden', 'Zu viel Sonne schadet {d:der Haut}.', 'Sehr laute Musik schadet ((den|die)) Ohren.'],
  ['schwerfallen', 'Mathe fällt {d:meinem Sohn} schwer.', 'Das frühe Aufstehen fällt ((mir|mich)) schwer.'],
  ['vertrauen', 'Ich vertraue {d:meiner Ärztin}.', 'Vertraust du ((deinem|deinen)) Chef?'],
  ['verzeihen', 'Kannst du {d:mir} den dummen Fehler verzeihen?', 'Sie hat ((ihrem|ihren)) Freund schnell verziehen.'],
  ['widersprechen', 'Lena widerspricht {d:ihrem Professor} höflich.', 'Warum widersprichst du ((mir|mich)) immer?'],
  ['zusehen', 'Wir sehen {d:den Fischern} bei der Arbeit zu.', 'Ich sehe ((dem|den)) Bäcker beim Backen zu.'],
  ['zuschauen', 'Schau {d:mir} kurz zu, dann lernst du es.', 'Wir schauen ((den|die)) Tänzern zu.'],
  ['zustimmen', 'In diesem Punkt stimme ich {d:dir} zu.', 'Ich stimme ((Ihnen|Sie)) völlig zu.']
];
const AKK = ['abholen', 'anrufen', 'begrüßen', 'beraten', 'besuchen', 'bezahlen', 'bitten', 'brauchen', 'einladen', 'fragen', 'kennen', 'lieben', 'sehen', 'stören', 'suchen', 'treffen', 'überraschen', 'unterstützen', 'vergessen', 'verstehen'];
const PRON = [['ich', 'mir'], ['du', 'dir'], ['er', 'ihm'], ['sie, Singular', 'ihr'], ['es', 'ihm'], ['wir', 'uns'], ['ihr', 'euch'], ['sie, Plural', 'ihnen'], ['Sie', 'Ihnen']];
// [Satzanfang, Satzende, Personen, die hier nicht passen (Subjekt = Objekt)]
const FRAMES = [
  ['Leider kann ich', 'heute nicht helfen.', ['ich']], ['Die Ferienwohnung gehört', 'nicht.', []], ['Das Curry hat', 'gut geschmeckt.', []],
  ['Wir danken', 'für die Einladung.', ['wir']], ['Der Spaziergang hat', 'gutgetan.', []], ['Ehrlich gesagt glaube ich', 'nicht.', ['ich']],
  ['Die Kinder hören', 'gern zu.', []], ['Seit Tagen tut', 'der Rücken weh.', []], ['Kato gratuliert', 'zum neuen Job.', []], ['Was ist', 'denn passiert?', []]
];
const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const deck = arr => { let pile = []; return n => { const out = []; while (out.length < Math.min(n, arr.length)) { if (!pile.length) pile = shuffle(arr); const v = pile.pop(); if (!out.includes(v)) out.push(v); } return out; }; };
const CASE = L.map(v => v[0] + ' + ((Dativ|Akkusativ))').concat(AKK.map(v => v + ' + ((Akkusativ|Dativ))'));
const dSent = deck(L), dCase = deck(CASE), dFrame = deck(FRAMES), dSpeak = deck(L);

GRAM.add({
  n: 102, level: 'Liste', group: 'Nachschlagen und trainieren',
  title: 'Verben mit Dativ',
  kicker: 'helfen, danken, gefallen …',
  intro: 'Diese Verben haben ein <b>Dativ-Objekt</b> – meistens eine Person – und kein Akkusativ-Objekt. Bei gefallen, schmecken, gehören, passen, fehlen und stehen ist die Sache das Subjekt, die Person steht im Dativ. Die Trainer bringen bei jedem „Neu“ andere Sätze, bis alle Verben dran waren.',
  hero: 'Ich vertraue {d:dir}, du hilfst {d:mir}, und das gefällt {d:uns}.',
  art: K => {
    const chip = (x, y, t) => `<g transform="translate(${x} ${y})"><rect x="-40" y="-22" width="80" height="44" rx="22" fill="var(--dat-s)" stroke="var(--dat)" stroke-width="2.5"/><text y="7" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="21" fill="var(--dat)">${t}</text></g>`;
    return K.svg(`<rect width="520" height="360" fill="var(--sky1)"/><circle cx="260" cy="180" r="70" fill="var(--dat)"/><text x="260" y="174" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="28" fill="var(--card)">Wem?</text><text x="260" y="204" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="14" fill="var(--card)">DATIV</text>` +
      [['mir', 100, 80], ['dir', 260, 50], ['ihm', 420, 80], ['ihr', 450, 200], ['uns', 400, 300], ['euch', 260, 316], ['ihnen', 110, 300], ['Ihnen', 70, 200]].map(([t, x, y]) => K.arrow(`M260 180L${x} ${y}`, 'var(--faint)') + chip(x, y, t)).join(''),
      'Das Fragewort Wem? in der Mitte, rundherum die Dativpronomen mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen.');
  },
  lemmas: {},

  understand: [
    { type: 'grid', title: 'Personalpronomen im Dativ', head: ['Nominativ', 'Dativ'], label: false, rows: PRON.map(p => [p[0], `{d:${p[1]}}`]),
      foot: 'Artikel im Dativ: dem (maskulin und neutral), der (feminin), den + -n (Plural): den Kinder{e:n}. Mehr in Kapitel 18 und 21.' },
    { type: 'cards', title: 'Drei Arten von Dativ-Verben', min: '14rem', items: [
      { t: 'Person bekommt etwas', k: 'd', p: 'helfen, danken, antworten, gratulieren, glauben, zuhören, vertrauen', ex: 'Ich helfe {d:meinem Nachbarn}.' },
      { t: 'Die Sache ist das Subjekt', k: 'n', p: 'gefallen, schmecken, gehören, passen, fehlen, stehen', ex: '{n:Die Schuhe} gefall{e:en} {d:mir}. – Plural, weil die Schuhe das Subjekt sind.' },
      { t: 'Mit es oder einer Sache', k: 'ac', p: 'es geht, leidtun, wehtun, gelingen, passieren, einfallen', ex: 'Wie geht es {d:euch}? – {n:Mein Knie} tut {d:mir} weh.' } ] },
    { type: 'note', title: 'Achtung: kein Akkusativ!', text: 'Viele Lernende sagen „Ich helfe dich“. Richtig ist {e:Ich helfe dir.} Frag nach der Person immer mit {e:Wem?} – Wem hilfst du? Wem gehört die Tasche? Mehr in Kapitel 23 und Kapitel 24.' },
    { type: 'reflist', title: 'Alle Verben mit Dativ', intro: 'Tippe auf ein Verb, um es im Wörterbuch zu sehen.', head: ['Verb', 'Beispiel'], rows: L.map(v => [v[0], v[1]]) }
  ],

  examples: L.slice(0, 8).map(v => v[1]),

  exercises: [
    { id: 'u1', type: 'choice', title: 'Dativ!', instr: 'Wähle die richtige Form. Bei „Neu“ kommen andere Sätze.', gen: () => dSent(8).map(v => v[2]) },
    { id: 'u2', type: 'choice', title: 'Dativ oder Akkusativ?', instr: 'Welchen Fall braucht das Objekt des Verbs?', gen: () => dCase(8) },
    { id: 'u3', type: 'fill', title: 'Das Pronomen', instr: 'Schreib das Pronomen im Dativ.',
      gen: () => dFrame(6).map(f => { const ok = PRON.filter(x => !f[2].includes(x[0])), p = ok[Math.floor(Math.random() * ok.length)]; return `(${p[0]}) ${f[0]} [[${p[1]}]] ${f[1]}`; }) }
  ],

  speak: { title: 'Lernkarten', intro: 'Bilde einen Satz mit dem Verb – dann deck auf.', altLabel: 'Weiter', gen: () => dSpeak(8).map(v => ({ cue: [['x', 'book-open', v[0]], ['d', '', '+ Dativ']], say: v[1] })) }
});
})();
