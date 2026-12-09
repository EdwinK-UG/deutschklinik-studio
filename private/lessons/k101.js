/* Nachschlagen – Unregelmäßige Verben. Liste, Rhythmus-Gruppen und Trainer (jede Runde neue Verben, bis alle dran waren). */
(function () {
// [Infinitiv, er/sie/es Präsens, Präteritum, Partizip II, Hilfsverb, Extra]
// Hilfsverb: h = hat, s = ist, hs = hat (auch ist), sh = ist (auch hat). Mehrere richtige Formen mit „/“.
// Extra: { n: Hinweis in der Liste, h: Bedeutung im Trainer (bei zwei Bedeutungen), es: Trainer mit „es“ statt „er“ }
const V = [
  ['abfahren', 'fährt ab', 'fuhr ab', 'abgefahren', 's'], ['abfliegen', 'fliegt ab', 'flog ab', 'abgeflogen', 's'], ['abgeben', 'gibt ab', 'gab ab', 'abgegeben', 'h'],
  ['abschließen', 'schließt ab', 'schloss ab', 'abgeschlossen', 'h'], ['anbieten', 'bietet an', 'bot an', 'angeboten', 'h'], ['anfangen', 'fängt an', 'fing an', 'angefangen', 'h'],
  ['ankommen', 'kommt an', 'kam an', 'angekommen', 's'], ['anrufen', 'ruft an', 'rief an', 'angerufen', 'h'], ['ansehen', 'sieht an', 'sah an', 'angesehen', 'h'],
  ['anziehen', 'zieht an', 'zog an', 'angezogen', 'h'], ['aufstehen', 'steht auf', 'stand auf', 'aufgestanden', 's'], ['ausgeben', 'gibt aus', 'gab aus', 'ausgegeben', 'h'],
  ['ausgehen', 'geht aus', 'ging aus', 'ausgegangen', 's'], ['aussehen', 'sieht aus', 'sah aus', 'ausgesehen', 'h'], ['aussteigen', 'steigt aus', 'stieg aus', 'ausgestiegen', 's'],
  ['ausziehen', 'zieht aus', 'zog aus', 'ausgezogen', 'sh', { n: 'ist: aus der Wohnung · hat: die Jacke ausziehen' }],
  ['backen', 'bäckt/backt', 'backte/buk', 'gebacken', 'h', { n: 'heute meist backt und backte; buk klingt alt' }],
  ['beginnen', 'beginnt', 'begann', 'begonnen', 'h'], ['behalten', 'behält', 'behielt', 'behalten', 'h'], ['beißen', 'beißt', 'biss', 'gebissen', 'h'],
  ['bekommen', 'bekommt', 'bekam', 'bekommen', 'h'], ['bewerben', 'bewirbt', 'bewarb', 'beworben', 'h', { n: 'meist reflexiv: sich bewerben' }],
  ['biegen', 'biegt', 'bog', 'gebogen', 'hs', { n: 'hat: einen Draht biegen · ist: um die Ecke biegen' }],
  ['bieten', 'bietet', 'bot', 'geboten', 'h'], ['binden', 'bindet', 'band', 'gebunden', 'h'], ['bitten', 'bittet', 'bat', 'gebeten', 'h'],
  ['bleiben', 'bleibt', 'blieb', 'geblieben', 's'], ['braten', 'brät', 'briet', 'gebraten', 'h'],
  ['brechen', 'bricht', 'brach', 'gebrochen', 'hs', { n: 'hat: sich den Arm brechen · ist: Das Eis ist gebrochen.' }],
  ['brennen', 'brennt', 'brannte', 'gebrannt', 'h', { es: 1 }], ['bringen', 'bringt', 'brachte', 'gebracht', 'h'], ['denken', 'denkt', 'dachte', 'gedacht', 'h'],
  ['dürfen', 'darf', 'durfte', 'gedurft', 'h'], ['einfallen', 'fällt ein', 'fiel ein', 'eingefallen', 's', { es: 1 }], ['einladen', 'lädt ein', 'lud ein', 'eingeladen', 'h'],
  ['einschlafen', 'schläft ein', 'schlief ein', 'eingeschlafen', 's'], ['einsteigen', 'steigt ein', 'stieg ein', 'eingestiegen', 's'],
  ['einziehen', 'zieht ein', 'zog ein', 'eingezogen', 'sh', { n: 'ist: in eine Wohnung · hat: den Kopf einziehen' }],
  ['empfehlen', 'empfiehlt', 'empfahl', 'empfohlen', 'h'], ['entscheiden', 'entscheidet', 'entschied', 'entschieden', 'h'],
  ['erschrecken', 'erschrickt', 'erschrak', 'erschrocken', 's', { h: 'Angst bekommen', n: 'jemanden erschrecken ist regelmäßig: erschreckte – hat erschreckt' }],
  ['essen', 'isst', 'aß', 'gegessen', 'h'], ['fahren', 'fährt', 'fuhr', 'gefahren', 'sh', { n: 'hat mit Akkusativ: einen Lkw fahren' }],
  ['fallen', 'fällt', 'fiel', 'gefallen', 's'], ['fangen', 'fängt', 'fing', 'gefangen', 'h'], ['fernsehen', 'sieht fern', 'sah fern', 'ferngesehen', 'h'],
  ['finden', 'findet', 'fand', 'gefunden', 'h'], ['fliegen', 'fliegt', 'flog', 'geflogen', 'sh', { n: 'hat mit Akkusativ: eine Drohne fliegen' }],
  ['fliehen', 'flieht', 'floh', 'geflohen', 's'], ['fließen', 'fließt', 'floss', 'geflossen', 's', { es: 1 }],
  ['frieren', 'friert', 'fror', 'gefroren', 'hs', { n: 'hat: Ich habe gefroren. · ist: Der Teich ist gefroren.' }],
  ['geben', 'gibt', 'gab', 'gegeben', 'h'], ['gefallen', 'gefällt', 'gefiel', 'gefallen', 'h', { es: 1 }], ['gehen', 'geht', 'ging', 'gegangen', 's'],
  ['gelingen', 'gelingt', 'gelang', 'gelungen', 's', { es: 1 }], ['gelten', 'gilt', 'galt', 'gegolten', 'h', { es: 1 }], ['genießen', 'genießt', 'genoss', 'genossen', 'h'],
  ['geschehen', 'geschieht', 'geschah', 'geschehen', 's', { es: 1 }], ['gewinnen', 'gewinnt', 'gewann', 'gewonnen', 'h'], ['gießen', 'gießt', 'goss', 'gegossen', 'h'],
  ['greifen', 'greift', 'griff', 'gegriffen', 'h'], ['haben', 'hat', 'hatte', 'gehabt', 'h'], ['halten', 'hält', 'hielt', 'gehalten', 'h'],
  ['hängen', 'hängt', 'hing', 'gehangen', 'hs', { h: 'an der Wand sein', n: 'ist: im Süden, in Österreich und der Schweiz · etwas an die Wand hängen ist regelmäßig: hängte – hat gehängt' }],
  ['heben', 'hebt', 'hob', 'gehoben', 'h'], ['heißen', 'heißt', 'hieß', 'geheißen', 'h'], ['helfen', 'hilft', 'half', 'geholfen', 'h'],
  ['kennen', 'kennt', 'kannte', 'gekannt', 'h'], ['klingen', 'klingt', 'klang', 'geklungen', 'h', { es: 1 }], ['kommen', 'kommt', 'kam', 'gekommen', 's'],
  ['können', 'kann', 'konnte', 'gekonnt', 'h'], ['laden', 'lädt', 'lud', 'geladen', 'h'], ['lassen', 'lässt', 'ließ', 'gelassen', 'h'],
  ['laufen', 'läuft', 'lief', 'gelaufen', 's'], ['leiden', 'leidet', 'litt', 'gelitten', 'h'], ['leidtun', 'tut leid', 'tat leid', 'leidgetan', 'h', { es: 1 }],
  ['leihen', 'leiht', 'lieh', 'geliehen', 'h'], ['lesen', 'liest', 'las', 'gelesen', 'h'],
  ['liegen', 'liegt', 'lag', 'gelegen', 'hs', { n: 'ist: im Süden, in Österreich und der Schweiz' }],
  ['losfahren', 'fährt los', 'fuhr los', 'losgefahren', 's'], ['lügen', 'lügt', 'log', 'gelogen', 'h'], ['messen', 'misst', 'maß', 'gemessen', 'h'],
  ['mitbringen', 'bringt mit', 'brachte mit', 'mitgebracht', 'h'], ['mitkommen', 'kommt mit', 'kam mit', 'mitgekommen', 's'], ['mitnehmen', 'nimmt mit', 'nahm mit', 'mitgenommen', 'h'],
  ['mögen', 'mag', 'mochte', 'gemocht', 'h'], ['müssen', 'muss', 'musste', 'gemusst', 'h'], ['nehmen', 'nimmt', 'nahm', 'genommen', 'h'],
  ['nennen', 'nennt', 'nannte', 'genannt', 'h'], ['pfeifen', 'pfeift', 'pfiff', 'gepfiffen', 'h'], ['raten', 'rät', 'riet', 'geraten', 'h'],
  ['reiten', 'reitet', 'ritt', 'geritten', 'sh', { n: 'ist: an einen Ort reiten · hat auch möglich' }], ['rennen', 'rennt', 'rannte', 'gerannt', 's'],
  ['riechen', 'riecht', 'roch', 'gerochen', 'h'], ['rufen', 'ruft', 'rief', 'gerufen', 'h'], ['scheinen', 'scheint', 'schien', 'geschienen', 'h', { es: 1 }],
  ['schieben', 'schiebt', 'schob', 'geschoben', 'h'], ['schießen', 'schießt', 'schoss', 'geschossen', 'h'], ['schlafen', 'schläft', 'schlief', 'geschlafen', 'h'],
  ['schlagen', 'schlägt', 'schlug', 'geschlagen', 'h'], ['schließen', 'schließt', 'schloss', 'geschlossen', 'h'], ['schneiden', 'schneidet', 'schnitt', 'geschnitten', 'h'],
  ['schreiben', 'schreibt', 'schrieb', 'geschrieben', 'h'], ['schreien', 'schreit', 'schrie', 'geschrien', 'h'], ['schweigen', 'schweigt', 'schwieg', 'geschwiegen', 'h'],
  ['schwimmen', 'schwimmt', 'schwamm', 'geschwommen', 'sh', { n: 'ist: über den See schwimmen · hat auch möglich' }],
  ['sehen', 'sieht', 'sah', 'gesehen', 'h'], ['sein', 'ist', 'war', 'gewesen', 's'], ['singen', 'singt', 'sang', 'gesungen', 'h'],
  ['sinken', 'sinkt', 'sank', 'gesunken', 's', { es: 1 }], ['sitzen', 'sitzt', 'saß', 'gesessen', 'hs', { n: 'ist: im Süden, in Österreich und der Schweiz' }],
  ['sollen', 'soll', 'sollte', 'gesollt', 'h'], ['spazieren gehen', 'geht spazieren', 'ging spazieren', 'spazieren gegangen', 's'],
  ['sprechen', 'spricht', 'sprach', 'gesprochen', 'h'], ['springen', 'springt', 'sprang', 'gesprungen', 's'], ['stattfinden', 'findet statt', 'fand statt', 'stattgefunden', 'h', { es: 1 }],
  ['stehen', 'steht', 'stand', 'gestanden', 'hs', { n: 'ist: im Süden, in Österreich und der Schweiz' }],
  ['stehlen', 'stiehlt', 'stahl', 'gestohlen', 'h'], ['steigen', 'steigt', 'stieg', 'gestiegen', 's'], ['sterben', 'stirbt', 'starb', 'gestorben', 's'],
  ['streiten', 'streitet', 'stritt', 'gestritten', 'h'], ['teilnehmen', 'nimmt teil', 'nahm teil', 'teilgenommen', 'h'], ['tragen', 'trägt', 'trug', 'getragen', 'h'],
  ['treffen', 'trifft', 'traf', 'getroffen', 'h'], ['treiben', 'treibt', 'trieb', 'getrieben', 'hs', { n: 'hat: Sport treiben · ist: Das Boot ist ans Ufer getrieben.' }],
  ['treten', 'tritt', 'trat', 'getreten', 'hs', { n: 'hat: gegen den Ball treten · ist: auf die Bühne treten' }],
  ['trinken', 'trinkt', 'trank', 'getrunken', 'h'], ['tun', 'tut', 'tat', 'getan', 'h'], ['übertragen', 'überträgt', 'übertrug', 'übertragen', 'h'],
  ['überweisen', 'überweist', 'überwies', 'überwiesen', 'h'], ['umsteigen', 'steigt um', 'stieg um', 'umgestiegen', 's'],
  ['umziehen', 'zieht um', 'zog um', 'umgezogen', 'sh', { n: 'ist: in eine neue Wohnung · hat: sich umziehen (Kleidung)' }],
  ['unterhalten', 'unterhält', 'unterhielt', 'unterhalten', 'h'], ['unternehmen', 'unternimmt', 'unternahm', 'unternommen', 'h'],
  ['unterschreiben', 'unterschreibt', 'unterschrieb', 'unterschrieben', 'h'], ['verbringen', 'verbringt', 'verbrachte', 'verbracht', 'h'],
  ['vergessen', 'vergisst', 'vergaß', 'vergessen', 'h'], ['vergleichen', 'vergleicht', 'verglich', 'verglichen', 'h'], ['verlieren', 'verliert', 'verlor', 'verloren', 'h'],
  ['verschieben', 'verschiebt', 'verschob', 'verschoben', 'h'], ['verschwinden', 'verschwindet', 'verschwand', 'verschwunden', 's'],
  ['versprechen', 'verspricht', 'versprach', 'versprochen', 'h'], ['verstehen', 'versteht', 'verstand', 'verstanden', 'h'], ['verzeihen', 'verzeiht', 'verzieh', 'verziehen', 'h'],
  ['vorschlagen', 'schlägt vor', 'schlug vor', 'vorgeschlagen', 'h'], ['vorstellen', 'stellt vor', 'stellte vor', 'vorgestellt', 'h', { n: 'regelmäßig – steht hier zum Vergleich' }],
  ['wachsen', 'wächst', 'wuchs', 'gewachsen', 's'], ['waschen', 'wäscht', 'wusch', 'gewaschen', 'h'], ['weggehen', 'geht weg', 'ging weg', 'weggegangen', 's'],
  ['wegwerfen', 'wirft weg', 'warf weg', 'weggeworfen', 'h'], ['wehtun', 'tut weh', 'tat weh', 'wehgetan', 'h', { es: 1 }], ['werden', 'wird', 'wurde', 'geworden', 's'],
  ['werfen', 'wirft', 'warf', 'geworfen', 'h'], ['wiegen', 'wiegt', 'wog', 'gewogen', 'h', { h: 'ein Gewicht haben' }], ['wissen', 'weiß', 'wusste', 'gewusst', 'h'],
  ['wollen', 'will', 'wollte', 'gewollt', 'h'], ['ziehen', 'zieht', 'zog', 'gezogen', 'hs', { n: 'hat: am Seil ziehen · ist: in eine andere Stadt ziehen' }],
  ['zurechtkommen', 'kommt zurecht', 'kam zurecht', 'zurechtgekommen', 's'], ['zurückkommen', 'kommt zurück', 'kam zurück', 'zurückgekommen', 's'],
  ['zwingen', 'zwingt', 'zwang', 'gezwungen', 'h']
];
// Rhythmus-Gruppen: gleiche Vokalfolge Infinitiv – Präteritum – Partizip II. Verben mit Vorsilbe folgen ihrem Grundverb.
const R = [
  ['a – ie/i – a', ['fallen', 'halten', 'lassen', 'raten', 'braten', 'schlafen', 'fangen']],
  ['a – u – a', ['fahren', 'tragen', 'schlagen', 'laden', 'waschen', 'wachsen']],
  ['e – a – e', ['geben', 'lesen', 'sehen', 'essen', 'vergessen', 'messen', 'geschehen', 'treten']],
  ['e – a – o', ['nehmen', 'helfen', 'sprechen', 'treffen', 'werfen', 'brechen', 'stehlen', 'sterben', 'empfehlen', 'bewerben', 'erschrecken', 'gelten']],
  ['i – a – u', ['finden', 'trinken', 'singen', 'springen', 'sinken', 'klingen', 'verschwinden', 'binden', 'gelingen', 'zwingen']],
  ['i – a – o', ['beginnen', 'gewinnen', 'schwimmen']],
  ['i/ie – a – e', ['bitten', 'sitzen', 'liegen']],
  ['ie – o – o', ['fliegen', 'bieten', 'verlieren', 'schließen', 'riechen', 'biegen', 'ziehen', 'fliehen', 'fließen', 'frieren', 'genießen', 'gießen', 'schieben', 'schießen', 'wiegen']],
  ['ü/e – o – o', ['lügen', 'heben']],
  ['ei – ie – ie', ['bleiben', 'schreiben', 'steigen', 'treiben', 'scheinen', 'leihen', 'entscheiden', 'schweigen', 'schreien', 'verzeihen', 'überweisen']],
  ['ei – i – i', ['streiten', 'vergleichen', 'schneiden', 'beißen', 'greifen', 'leiden', 'pfeifen', 'reiten']],
  ['Mischverben: -te und neuer Vokal', ['denken', 'bringen', 'kennen', 'nennen', 'brennen', 'rennen', 'wissen']],
  ['Modalverben: -te ohne Umlaut', ['dürfen', 'können', 'mögen', 'müssen', 'sollen', 'wollen']],
  ['eigene Formen', ['gehen', 'stehen', 'laufen', 'tun', 'kommen', 'rufen', 'heißen', 'hängen', 'backen', 'sein', 'haben', 'werden']]
];
const byInf = Object.fromEntries(V.map(v => [v[0], v]));
const base = Object.fromEntries(R.flatMap(([g, ws]) => ws.map(w => [w, g])));
// group of a verb: its own entry, otherwise the longest base verb at its end (abfahren → fahren, unterschreiben → schreiben)
const groupOf = inf => base[inf] || (Object.keys(base).filter(b => inf.length > b.length && inf.endsWith(b)).sort((a, b) => b.length - a.length).map(b => base[b])[0]);
const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (arr, n) => shuffle(arr).slice(0, n);
// deck: every round takes the next verbs from a shuffled pile, so all verbs come up before any repeats
const deck = arr => { let pile = []; return n => { const out = []; while (out.length < Math.min(n, arr.length)) { if (!pile.length) pile = shuffle(arr); const v = pile.pop(); if (!out.includes(v)) out.push(v); } return out; }; };
const alts = s => s.split('/');
const AUX = { h: ['hat'], s: ['ist'], hs: ['hat', 'ist'], sh: ['ist', 'hat'] };
const auxText = v => AUX[v[4]].join('/');
const subj = v => v[5] && v[5].es ? 'es' : 'er';
const cue = v => '(' + v[0] + (v[5] && v[5].h ? ': ' + v[5].h : '') + ') ';
const gap = s => '[[' + alts(s).join('|') + ']]';
// regular er-form of the base verb, to see whether the present tense changes its vowel
const regular = v => { const parts = v[1].split(' '), part = parts.length > 1 ? parts.slice(1).join(' ') : '', inf = part && v[0].startsWith(part) ? v[0].slice(part.length).trim() : v[0];
  const st = inf.replace(/e?n$/, ''); return /[td]$/.test(st) ? st + 'et' : st + 't'; };
const changes = v => alts(v[1])[0].split(' ')[0] !== regular(v);
const grouped = V.filter(v => groupOf(v[0]));
const one = V.filter(v => v[4].length === 1), vowel = V.filter(changes);
const dPrt = deck(V), dPerf = deck(V), dAux = deck(one), dGrp = deck(grouped), dPres = deck(vowel), dAll = deck(V), dSpeak = deck(V);

GRAM.add({
  n: 101, level: 'Liste', group: 'Nachschlagen und trainieren',
  title: 'Unregelmäßige Verben',
  kicker: 'gehen – ging – gegangen',
  intro: 'Hier stehen die wichtigsten unregelmäßigen Verben mit Präsens, Präteritum, Partizip II und Hilfsverb. Viele Verben klingen wie ein <b>Rhythmus</b>: Der Vokal wechselt nach einem festen Muster – s<b>i</b>ngen, s<b>a</b>ng, ges<b>u</b>ngen. Lerne die Verben in diesen Gruppen. Die Trainer nehmen bei jedem „Neu“ andere Verben, bis die ganze Liste dran war.',
  hero: 'sing{e:en} – s{e:a}ng – ges{e:u}ngen · tr{e:i}nken – tr{e:a}nk – getr{e:u}nken',
  art: K => {
    const card = (x, y, t, c, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-80" y="-34" width="160" height="68" rx="16" fill="var(--${c}-s)" stroke="var(--${c})" stroke-width="3"/><text y="10" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="28" fill="var(--${c})">${t}</text></g>`;
    return K.svg(`<rect width="520" height="360" fill="var(--sky1)"/>` + card(110, 120, 'singen', 'nom', -6) + card(270, 180, 'sang', 'akk', 3) + card(420, 250, 'gesungen', 'dat', -3) +
      K.arrow('M180 140Q220 150 214 162', 'var(--faint)') + K.arrow('M340 196Q370 214 360 228', 'var(--faint)') + K.notes(70, 300) + K.notes(400, 110) +
      `<g fill="var(--sun)"><path d="M250 60l3 8l8 3l-8 3l-3 8l-3-8l-8-3l8-3z"/></g>`,
      'Drei Karten: singen, sang, gesungen – mit Musiknoten.');
  },
  lemmas: {},

  understand: [
    { type: 'cards', title: 'Die Rhythmus-Gruppen', min: '13rem', items: R.map(([g, ws], i) => ({ t: g, k: ['n', 'ac', 'd', 'b', 'ok', 'f'][i % 6], ws, p: (() => { const v = byInf[ws[0]]; return `${v[0]} – ${alts(v[2])[0]} – ${v[3]}`; })() })),
      foot: 'Sag jede Gruppe laut, wie einen Liedtext: fliegen – flog – geflogen, bieten – bot – geboten, verlieren – verlor – verloren … Verben mit Vorsilbe haben den Rhythmus ihres Grundverbs: abfahren wie fahren, unterschreiben wie schreiben, verstehen wie stehen. Achtung: Bei ei – ie – ie hörst du ein langes ie (blieb), bei ei – i – i ein kurzes i (stritt, verglich).' },
    { type: 'grid', title: 'Vorsilben im Präteritum und Perfekt', head: ['Verbtyp', 'Präteritum', 'Perfekt'], rows: [
      ['trennbar: ab-, an-, auf-, aus-, ein-, fern-, los-, mit-, statt-, teil-, um-, vor-, weg-, zurecht-, zurück-', 'Der Zug fuhr pünktlich {e:ab}.', 'Der Zug ist {e:abge}fahren.'],
      ['untrennbar: ver-, be-, ent-, er-, emp-, ge-, über-, unter-', 'Sie unterschrieb den Vertrag.', 'Sie hat den Vertrag {e:unterschrieben} – ohne ge-.'],
      ['Verb + Verb: spazieren gehen', 'Wir gingen am Fluss {e:spazieren}.', 'Wir sind am Fluss {e:spazieren gegangen}.'] ],
      foot: 'Mehr dazu: Kapitel 8 (trennbare Verben), Kapitel 28 (Partizip II) und Kapitel 57 (trennbar und untrennbar).' },
    { type: 'note', title: 'hat oder ist?', text: 'Die meisten Verben bilden das Perfekt mit {e:hat}. Mit {e:ist} stehen Verben, die eine Bewegung von einem Ort zu einem anderen zeigen (fahren, fliegen, aussteigen), Verben, die eine Veränderung zeigen (einschlafen, wachsen, sterben), und außerdem sein, bleiben, werden, geschehen und gelingen (Kapitel 27).' },
    { type: 'note', title: 'Zwei Hilfsverben – beide richtig', text: 'Bei manchen Verben hängt das Hilfsverb vom Satz ab: Lena {e:ist} nach Hause gefahren – Lena {e:hat} den Transporter gefahren (mit Akkusativ). Das gilt zum Beispiel für fahren, fliegen, brechen, ziehen, umziehen, treten und treiben. Bei liegen, sitzen, stehen und hängen sagt man im Süden Deutschlands, in Österreich und in der Schweiz {e:ist}, sonst {e:hat}. In der Liste steht dann zum Beispiel „ist/hat“.' },
    { type: 'merk', text: 'Lerne immer vier Dinge zusammen: Infinitiv – er-Form im Präsens – Präteritum – {e:hat} oder {e:ist} + Partizip II.' },
    { type: 'reflist', title: 'Alle Verben', intro: 'Rot markiert: Präsens mit Vokalwechsel. Tippe auf ein Verb, um es im Wörterbuch zu sehen.', head: ['Infinitiv', 'Präsens (er)', 'Präteritum', 'Perfekt', 'Hinweis'],
      rows: V.map(v => [v[0], changes(v) ? `{e:${v[1]}}` : v[1], v[2], `${auxText(v)} ${v[3]}`, (v[5] && v[5].n) || '']) }
  ],

  examples: [
    'Jonas {e:stand} um sechs Uhr {e:auf} und {e:fuhr} mit dem Rad ins Büro.',
    'Amara {e:ist} im Juli nach Mombasa {e:geflogen}.',
    'Hast du das Formular schon {e:unterschrieben}?',
    'Das Konzert {e:hat} im Stadtpark {e:stattgefunden}.',
    'Wanjiru {e:hat} ihrem Bruder fünfzig Euro {e:überwiesen}.',
    'Wir {e:sind} im März nach Graz {e:umgezogen}.',
    'Kato {e:vergaß} seinen Regenschirm in der Straßenbahn.',
    'Lena {e:hat} sich den Finger {e:gebrochen}, aber die Vase {e:ist} ganz {e:geblieben}.'
  ],

  exercises: [
    { id: 'u1', type: 'fill', title: 'Präteritum', instr: 'Schreib die er/sie/es-Form im Präteritum. Bei „Neu“ kommen andere Verben.',
      gen: () => dPrt(8).map(v => `${cue(v)}${subj(v)} ${gap(v[2])}`) },
    { id: 'u2', type: 'fill', title: 'Perfekt', instr: 'Schreib das Hilfsverb (hat oder ist) und das Partizip II. Wenn beide Hilfsverben möglich sind, ist beides richtig.',
      gen: () => dPerf(8).map(v => `${cue(v)}${subj(v)} [[${AUX[v[4]].join('|')}]] ${gap(v[3])}`) },
    { id: 'u3', type: 'choice', title: 'hat oder ist?', instr: 'Wähle das richtige Hilfsverb.',
      gen: () => dAux(8).map(v => `${cue(v)}${subj(v) === 'es' ? 'Es' : 'Er'} ((${v[4] === 's' ? 'ist|hat' : 'hat|ist'})) ${v[3]}.`) },
    { id: 'u4', type: 'choice', title: 'Welcher Rhythmus?', instr: 'Zu welcher Gruppe gehört das Verb? Verben mit Vorsilbe gehören zur Gruppe ihres Grundverbs.',
      gen: () => dGrp(6).map(v => { const g = groupOf(v[0]), others = pick(R.map(r => r[0]).filter(x => x !== g), 2);
        return `${v[0]} – ${alts(v[2])[0]} – ${v[3]}: ((${g}|${others.join('|')}))`; }) },
    { id: 'u5', type: 'fill', title: 'Präsens mit Vokalwechsel', instr: 'Schreib die er/sie/es-Form im Präsens.',
      gen: () => dPres(6).map(v => `${cue(v)}${subj(v)} ${gap(v[1])}`) },
    { id: 'u6', type: 'fill', title: 'Alle Formen', instr: 'Schreib alle Formen: Präsens, Präteritum und Perfekt (er/sie/es).',
      gen: () => dAll(5).map(v => `${cue(v)}Präsens: ${subj(v)} ${gap(v[1])} · Präteritum: ${subj(v)} ${gap(v[2])} · Perfekt: ${subj(v)} [[${AUX[v[4]].join('|')}]] ${gap(v[3])}`) }
  ],

  speak: { title: 'Lernkarten', intro: 'Sag die Formen laut – dann deck auf. Bei jedem Besuch gibt es neue Karten.', altLabel: 'Präsens',
    gen: () => dSpeak(8).map(v => ({ cue: [['x', 'book-open', v[0]]], say: `${alts(v[2])[0]} – ${AUX[v[4]][0]} ${alts(v[3])[0]}`, alt: `${subj(v)} ${alts(v[1])[0]}` })) }
});
})();
