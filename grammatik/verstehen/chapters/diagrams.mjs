import {stations} from './people.mjs';
// The labels describe the grammatical change (not the example number).
// An entry with one value applies to all examples in that chapter.
const readings={
  29:'Präteritum',30:'Perfekt|Präteritum|Präteritum|Präteritum',
  37:'Stadt ohne Artikel|an + das|auf + Akkusativ|zu + Person|in + das',
  38:'in + Dativ|an + dem|auf + Dativ|bei + Dativ',
  39:'aus dem Raum|vom Termin|aus der Stadt|von der Veranstaltung',
  40:'Akkusativ · -en|Akkusativ · -e|Akkusativ · -es',41:'Nominativ · -er|Akkusativ · -en|Dativ · -en',
  51:'Umlaut + -lein|Infinitiv als Nomen|Stamm + -ung|Nomen + -schaft',
  52:'zu keiner Zeit|keine Sache|später möglich|jetzt vorbei',53:'Richtung ↑|Richtung →|nach draußen',
  54:'Stamm + -te|Stammwechsel|Stammwechsel + -te',55:'zuerst → danach',
  56:'Person im Dativ',57:'trennbar|untrennbar|trennbar|untrennbar',
  58:'auf + Akkusativ|an + Akkusativ|von + Dativ|mit + Dativ',
  59:'da + r + auf|da + mit|da + r + über',60:'sein → wäre|haben → hätte|können → könnte|würde + Infinitiv',
  61:'Wunsch|höfliche Frage|Rat|Vorschlag',62:'Objekt → Subjekt',
  63:'sein + Partizip + worden',64:'Zukunft|Vermutung über jetzt|Zusage',
  65:'werden + Nomen|werden + Partizip|werden + Infinitiv',66:'bleibt am Ort|Mia darf spielen|die Werkstatt handelt',
  67:'legen + Ziel|stellen + Ziel|setzen + Ziel',68:'Genitiv · feminin|Genitiv · maskulin|Genitiv · Plural',
  69:'Akkusativ · -en|Dativ · -n|Genitiv · -en',70:'maskulin · -er|feminin · -e|Plural · -en',
  71:'etwas + -es|nichts + -es|alles + -e',72:'Fragewort → Verb am Ende|Fragewort → Verb am Ende|ob → Verb am Ende',
  73:'zu davor|zu im Verb|zu davor',74:'Infinitiv ohne zu',75:'Nominativ · der|Nominativ · die|Nominativ · das',
  77:'einmal früher|mehrmals früher|später möglich',78:'erst duschen|erst essen|zur selben Zeit|ab dem Einzug',
  79:'ich → ich|ich → Mia|Frage nach dem Ziel',80:'beide|keins|eine Wahl',
  81:'Übung ↑ → leichter|Tempo ↑ → früher|Dauer ↑ → nasser',
  82:'Grund + Genitiv|Gegengrund + Genitiv|Zeitraum + Genitiv',83:'Beginn → jetzt|gleichzeitig|bis zum Fristende',
  84:'Artikel zeigt -er|Adjektiv zeigt -er|Adjektiv zeigt -em',85:'Infinitiv + d + Endung',
  86:'Infinitiv rechts|Partizip rechts|Partizip rechts|Präfix rechts',
  87:'denn vor dem Vorfeld|deshalb im Vorfeld|Verb am Ende',
  88:'Pronomen vor Nomen|Pronomen vor Nomen|Akkusativ vor Dativ',
  89:'Wann?|Warum?|Wie?|Wohin?',90:'dicht am Partizip',91:'Womit?|Wann?|Wer?|ganze Aussage',
  94:'kurze Form|kurze Form|würde + Infinitiv',95:'Wunsch im Rückblick|versäumte Pflicht|unerfüllter Wunsch',
  96:'Bitte|Vorschlag|Rat|Kritik im Rückblick',97:'Wunsch|Bedingung → Folge|Verb zuerst',
  98:'Verb am Ende|Verb am Ende|Verb direkt nach als',
  99:'von + Dativ|durch + Akkusativ|man entfällt',100:'Pflicht|Verbot|Möglichkeit',
  105:'Möglichkeit|Pflicht|Eigenschaft',109:'neues Ziel · Akkusativ',110:'Stadt|Person|Innenraum|Ufer',
  111:'Genitiv|Genitiv|Genitiv|Akkusativ vor entlang',112:'genaue Uhrzeit|Datum|Jahreszeit|ungefähre Uhrzeit',
  113:'Beginn →|→ Ende|Dauer|Zeitfenster',114:'bewusstes Motiv|unwillkürliche Reaktion|Ursache|Anlass',
  116:'vor dem Nomen|nach dem Nomen|um das Nomen',120:'Subjekt|Subjekt + Akkusativ|Subjekt + Dativ|Dativ + Akkusativ',
  122:'wo + r + auf|Person · Akkusativ|wo + von',123:'Akkusativ',124:'Dativ',
  125:'Perfekt|Präteritum|Plusquamperfekt',126:'Ersatzinfinitiv|Partizip II|Hilfsverb vor Infinitiven',
  127:'Perfekt|Präteritum|Plusquamperfekt',128:'Prognose|Vermutung über jetzt|Versprechen',
  130:'Verpflichtung|Erlaubnis|Fähigkeit|Wunsch',133:'Partizip II|Ersatzinfinitiv|Ersatzinfinitiv|Ersatzinfinitiv',
  134:'mit -ge-|ohne ge-|mit -ge-|ohne ge-',136:'maskulin|feminin|neutral',137:'unbestimmt|bestimmt|allgemein',
  138:'Genitiv nachgestellt|Name vorangestellt|Genitiv im Relativsatz',
  139:'Akkusativ|Dativ|Genitiv',140:'ohne Endung|zusätzliches -en|-er → -en',
  141:'maskulin|Plural|neutral · verneint|neutral · Besitz',142:'Plural|Singular|Singular|Singular',
  143:'Plural|Singular|Plural|beides zusammen',144:'Signal am Artikel|Signal am Adjektiv|Dativ am Adjektiv',
  147:'Partizip I|Partizip II · passiv|Partizip II · abgeschlossen',
  148:'Lena → sie|Kato → er|Gäste → sie · Ersatzform',149:'Mia → sie|Kato → er|Kinder → sie · Ersatzform',
  151:'Ticket → Einstieg|gleichzeitig|Arbeit → Aufbruch|Ende beim Ankommen',
  152:'Folge ← Grund|Grund → Folge|trotz Regen',153:'Situation → Folge|Grad → Folge|Menge → Folge',
  154:'mögliche Bedingung|notwendige Bedingung|Ausnahme|Kontrast',155:'Ergebnis ← Mittel',
  156:'zu vor dem Verb|zu im Verb|zu vor dem Verb|ohne zu',157:'Lena gewinnt|Mia gewinnt|Mia hilft Kato',
  158:'Ziel|Alternative|unterbliebene Handlung',159:'Subjekt · Nominativ|kennen + Akkusativ|helfen + Dativ|helfen + Dativ Plural',
  160:'Besitzer · maskulin|Besitzerin · feminin|Plural',161:'Ort|ganze Aussage|warten auf',
  162:'Ergänzung|Ausschluss|Alternative|parallele Steigerung',163:'nie|an keinem Ort|keine Person|jetzt vorbei',
  164:'unbekannte Person|unbestimmter Ort|offene Auswahl',165:'zu mir ←|von mir →|hinauf ↑',
  166:'Wetter-es bleibt|Platzhalter fällt weg|Bezug zum Buch bleibt',
  167:'treffen + Akkusativ|Antrag auf + Akkusativ|Kritik an + Dativ',169:'Ort|Zeitfolge|Thema',
  170:'Neugier|Ermunterung|gemeinsames Wissen|Resignation',176:'Liste|Satzgrenze|Kontrast',
  401:'Verb zuerst',407:'weitere Person|weiterer Gegenstand|weiterer Tag',408:'Was?|Wem?|Wer?',
  410:'Passiv|zwei Infinitive|Passiv mit Modalverb',412:'hypothetischer Einwand|tatsächlicher Einwand|Verb zuerst',
  413:'Folge ausgeschlossen|knapp vermieden|knapp vermieden',414:'Vorzeitigkeit|Vermutung|indirekte Rede',
  415:'Pflicht|fremde Quelle|eigene Behauptung',417:'Eigenschaft|Möglichkeit|Pflicht|Empfänger → Subjekt',
  418:'Platzhalter|Ort im Vorfeld|Dativ im Vorfeld',426:'laut + Dativ|Dativ vor zufolge|bezüglich + Genitiv',
  427:'um + Genitiv + willen',428:'Genitiv',429:'Belastung|Zeitabstand|Thema|Instanz',
  430:'Uhrzeit|Bedingung|Sichtweise|Anlass',431:'Person + Preis|Person + Lerninhalt|Person + Bezeichnung',
  432:'Genitivobjekt|Akkusativ + Genitiv|Genitivobjekt',437:'Hilfsverb vor Infinitiven',
  439:'vermuteter Abschluss|bis Freitag|bis morgen',440:'Präsens|Präteritum|Perfekt|Plusquamperfekt|Futur I|Futur II',
  441:'unvermeidbar|abgelehnt|möglich',445:'Fläche als Objekt|Entfernung|Zerstörung|erreichtes Ergebnis',
  446:'Betonung auf um|Betonung auf fahr|Betonung auf über|Betonung auf setz',
  449:'Genitiv · feminin|Genitiv · maskulin|wegen + Person',453:'man → man|jeder → er|alle → sie',
  456:'schwach|gemischt|stark|stark',457:'Spitzenwert|ungefähres Alter|unbestimmte Dauer',
  461:'Lena → Kato|fremde Quelle|Katos eigene Aussage',463:'zusätzlicher Grund|Einschränkung|trotz Kritik',
  464:'Ursache → Folge|Ursache → Folge|unmögliche Folge',465:'Einschränkung|Vorsichtsfall|Kontrast',
  466:'Mittel|unbeabsichtigte Folge|Rückverweis',467:'Ersatzinfinitiv|Ersatzinfinitiv|Perfekt mit haben|Perfekt mit sein',
  468:'Mia kommt|Kato kommt|die Kinder spielen',471:'Neutrum · Genitiv|Femininum · Genitiv|Plural · Genitiv',
  472:'Nominativ → Nominativ|Akkusativ → Nominativ|Dativ → Nominativ|Sache · was',
  473:'Verkehr ↑ → Fahrzeit ↑|Vorbereitung ↑ → Chancen ↑|zweite Handlung',
  475:'Richtung|Pronomen|Artikelwort',479:'ausgelöste Handlung|Beginn|Zustand',
  483:'Zeit beim Partizip|Urheber beim Partizip|Geltungsbereich',
  484:'Dativ|Verb am Ende|Verb an zweiter Stelle',485:'Grund → Folge|Situation → Folge|Gegengrund|Gegensatz',
  486:'Bedingung|Zweck|Mittel|irrealer Vergleich',487:'zwei Grenzen|Ende der Infinitivgruppe|Anfang der indirekten Frage',
  488:'Verb + Pronomen|Verb + Subjekt|Verb am Ende'
};

// Position of the signal on the result shelf. Negative positions count
// from the right. A pair highlights both halves of a construction.
const signals={
  29:-1,30:['pair',0,0,0],40:2,51:[-1,1,-1,-1],52:[1,1,1,0],
  54:-1,55:0,57:[-1,1,-1,1],59:'pair',61:0,63:'pair',65:1,66:-1,
  69:-1,70:-1,71:-1,72:'pair',73:[0,1,0],74:-1,77:0,78:[1,0,0,0],
  79:[1,1,0],80:'pair',81:'pair',82:0,83:0,84:[0,1,1],86:'pair',
  87:[0,0,-1],89:[1,1,1,-1],94:0,95:'pair',96:0,97:[-1,1,0],98:[-1,-1,1],
  100:'pair',105:[0,1,-1],112:0,113:0,114:0,116:[0,1,'pair'],
  120:-1,122:[1,1,0],125:[0,1,0],126:[-1,-1,0],127:[0,1,0],128:'pair',130:0,
  133:-1,134:[1,0,1,0],136:'pair',137:[0,0,1],138:[1,0,1],139:-1,142:0,
  143:[0,0,0,1],144:[0,1,1],151:[0,0,0,1],152:[1,0,1],153:[1,0,0],
  155:[1,0,1],156:[0,1,0,1],158:[1,0,1],162:[1,1,1,1],164:0,
  166:-1,167:'pair',176:1,401:0,407:1,408:1,410:'pair',412:0,
  413:[1,1,1],414:'pair',415:[-1,0,0],417:[-1,0,1,1],418:0,
  426:[0,1,0],427:'pair',428:0,429:0,430:[0,0,1,0],431:'pair',432:-1,
  439:'pair',440:[0,0,-1,0,-1,-1],445:0,446:[0,1,0,1],453:1,
  461:1,463:[1,1,0],465:[1,0,1],466:[1,1,0],467:-1,
  472:0,475:[0,0,1],484:0,485:[0,1,0,1],487:1,488:[0,0,-1]
};

export function reading({n,index}){
  const variants=readings[n]?.split('|');
  return variants?.[index]??variants?.[0];
}

export function diagram(s,plan){
  const {n,index,view}=s;
  if(!readings[n]||plan[0]==='route'||stations(s))return null;
  const row=plan[4+index];
  const parts=row[view?1:0].split('|');
  const signal=signals[n]??1;
  const pos=Array.isArray(signal)?signal[index]:signal;
  const active=parts.map((_,j)=>view===0?false:pos==='pair'?j===0||j===parts.length-1:
    j===(pos<0?parts.length+pos:Math.min(pos,parts.length-1)));
  const heading=view?reading(s):s.first;
  const together=[29,51,69,70,71,73,85,134,136,139,140,164,446,475].includes(n)
    || n===54&&index!==1 || n===156&&index===1;
  const slots=view&&together?wordSlots(parts):null;
  return {parts,active,heading,kind:plan[0],slots};
}

// Read the stem and its affixes from left to right on a single workbench.
// Each label and the associated solid share a proportional horizontal slot.
function wordSlots(parts){
  const weights=parts.map(part=>1.5+part.length);
  const unit=198/weights.reduce((a,b)=>a+b);
  let cursor=-58;
  return weights.map(weight=>{
    const width=weight*unit;
    const x=cursor+width/2;
    cursor+=width;
    return {x,width};
  });
}

function joinWord({box,ball},{slots,active},t){
  const oak=0x96552f,honey=0xe4a65c;
  for(const x of [-27,107]){
    box(oak,x,22,-1,10,44,9);
    box(honey,x,41,0,18,8,25);
  }
  box(oak,41,46,0,202,8,32);
  slots.forEach(({x,width},i)=>{
    const rise=active[i]?(1-t)*12:0;
    const color=active[i]?0x176258:0xfff3cf;
    box(honey,x,69+rise,-3,width-2,39,19);
    box(color,x,70+rise,5,width-3,37,8);
    if(active[i]){
      ball(oak,x,101+rise,0,9,9,9);
      ball(honey,x,102+rise,6,7,7,6);
    }
  });
}

// A stack of rails reads from top to bottom. Coordinates are shared with
// the HTML labels via the fixed 300 × 174 garden viewport.
export function rails({box,ball},board,t){
  if(board.slots)return joinWord({box,ball},board,t);
  const {parts,active,kind}=board;
  const step=Math.min(39,136/parts.length);
  const top=70+(parts.length-1)*step/2;
  const bottom=140-top;
  const oak=0x99572d,bronze=0xd28736,teal=0x176258,ivory=0xfff3cf;
  const bracket=['split','punct','relative','link','voice'].includes(kind);
  const timeline=kind==='time';
  if(timeline)box(oak,-54,70,0,3,Math.max(12,top-bottom),3);
  for(const x of [-24,108]){
    box(oak,x,top/2,-14,7,top,7);
    box(bronze,x,3,-14,21,6,15);
  }
  if(bracket&&parts.length>1){
    box(teal,133,70,-5,5,top-bottom+5,6);
    for(const y of [top,bottom])box(teal,123,y,-5,18,5,5);
  }
  for(let j=0;j<parts.length;j++){
    const on=active[j],y=top-step*j;
    const offset=on?(1-t)*10:0;
    const color=on?teal:ivory;
    const h=step-7;
    box(oak,42+offset,y-2,0,166,h,9);
    box(color,42+offset,y,5,164,h,6);
    for(const x of [-38,122])ball(on?bronze:oak,x+offset,y,9,2.6,2.6,2.6);
    if(timeline){
      ball(on?teal:bronze,-54,y,1,on?8:5,on?8:5,6);
    }else if(on){
      // The highlighted platform advances out of the row, with a physical
      // marker also visible when the learner has disabled motion.
      ball(bronze,-55,y,1,8,8,8);
      ball(ivory,-55,y,7,3,3,3);
    }
  }

}
