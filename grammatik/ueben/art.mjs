// Reuse a chapter’s independent Verstehen examples for the optional hint.
// None of this data comes from the scored exercise or its answer key.
export function examplesFor(n,lessons,course) {
  if(n===1) return [
    ['lena','Lena spricht.','[Ich] lerne Deutsch.'],
    ['lena+mia','Lena fragt Mia.','Lernst [du] Deutsch?'],
    ['kato','Lena erzählt von Kato.','[Er] lernt Deutsch.'],
    ['lena+mia','Lena und Mia sprechen.','[Wir] lernen Deutsch.'],
    ['haddad','Lena fragt Frau Haddad.','Lernen [Sie] Deutsch?']
  ];
  if(course?.[n]) return course[n].slice(1).map(([art,,from,to])=>[
    art.startsWith('#')?'tabby':art.replace('>','+'),from.replace(/~/g,''),to.replace(/~/g,'')
  ]);
  return (lessons.get(n)?.checks||[]).map(([art,line,choices,hint])=>[
    typeof art==='string'?art:art.left?art.left+'+'+art.right:art.repeat||art.pic||'tabby',
    hint,line.replace('__','['+choices.split('|')[0]+']')
  ]);
}

const people=new Set('achieng ana berger haddad ito jonas kato lena mia okoro opa ruiz tom wanjiru baby'.split(' '));
// Match words in the printed prompt only. Scenes are optional visual context,
// never a source of information required to answer a question.
const subjects=[
  ['tabby',/minka|katz|kater/],['dog',/hund|welpe/],['bird',/vogel|vögel/],
  ['@birthday',/geburtstag/],['@cake',/kuchen|torte/],['@parcel',/paket|päckchen/],
  ['@pharmacy',/apothek/],['@doctor',/arzt|ärzt|sprechstunde|patient/],
  ['@fire',/feuerwehr|brennt|brand/],['@blackout',/stromausfall/],['@solar',/solar/],
  ['@rain',/regen|regnet/],['@snow',/schnee|schneit/],['@fog',/nebel/],['@umbrella',/schirm/],
  ['@tomatoes',/tomaten?/],['@plants',/pflanz/],['@flowers',/blumen?|sträuße/],
  ['@garden',/garten|gärten/],['apple',/apfel|äpfel/],['@market',/markt|einkaufen/],
  ['@piano',/klavier|piano/],['@cinema',/kino|film/],['@museum',/museum|museen/],
  ['@library',/bibliothek|bücherei/],['book',/buch|bücher/],['@key',/schlüssel/],
  ['@judge',/gericht|richter|urteil/],['@vote',/wahl|wählen|parlament/],
  ['@police',/polizei/],['@savings',/sparen|geld|kosten|euro/],
  ['@suitcase',/koffer|gepäck/],['@bicycle',/fahrrad|räder|radweg|lastenrad/],
  ['@bus',/bus|busse|bushaltestelle/],['@train',/bahn|zug|züge|gleis|bahnhof|zugfahrt/],
  ['@road',/auto|autobahn|verkehr|tempolimit|auto(s|fahrt)/],['@bridge',/brücke/],
  ['@island',/insel/],['@coast',/strand|meer|küste/],['@alps',/berg|berge|alpen|wandern/],
  ['@village',/dorf|dörfer/],['@swim',/schwimm/],['@tennis',/tennis/],
  ['ball',/fußball|ball/],['@run',/laufen|joggen|marathon/],['@walk',/spazieren/],
  ['@service',/kellner|restaurant|speisekarte/],['@breakfast',/frühstück/],
  ['@cafe',/café|kaffee/],['tea',/tee/],['@cooking',/kochen|kocht|gekocht/],
  ['@meal',/teller|essen|isst|gegessen|mittagessen/],['@kitchen',/küche|kühlschrank/],
  ['@sleep',/schlaf|schläft|bett/],['@shelf',/regal/],['@lamp',/lampe/],
  ['chair',/stuhl|stühle/],['table',/tisch/],['window',/fenster/],['@room',/zimmer|wohnung|sofa|schrank/],
  ['shoes',/schuhe|schuh/],['bag',/tasche/],['phone',/handy|telefon|anruf|anrufen/],
  ['@letter',/brief|mail|nachricht/],['@applications',/bewerb|lebenslauf/],
  ['@office',/arbeit|büro|chef|firma|beruf|unternehmen/],['@plan',/projekt|plan|planung/],
  ['@party',/party|feier|fest/],['@family',/eltern|familie|oma|mutter|vater/],
  ['kids',/kinder/],['@friends',/freund/],['@neighbors',/nachbar|vermieter/],
  ['@calendar',/termin|kalender|uhr|montag|freitag|sonntag/],['@greeting',/hallo|willkommen/]
];
export function illustrate(text,topic,type) {
  const words=text.toLowerCase().match(/\p{L}+/gu)||[];
  const names=[...new Set(words.filter(x=>people.has(x)))];
  if(names.length){
    if(names.length===1&&words.includes('bruder'))names.push('brother');
    return names.slice(0,2).join('+');
  }
  for(const [image,re] of subjects) if(words.some(s=>s.search(re)===0))return image;
  if(/zeit|tempus|perfekt|präteritum|futur|wann|tag/i.test(topic))return '@calendar';
  if(/wunsch|wünsche|vermut|konjunktiv|beding/i.test(topic))return '@reflect';
  if(/rede|gespräch|dialog|bitte|fragen/i.test(topic))return '@talk';
  if(/wohin|woher|richtung|weg/i.test(topic))return '@path';
  return {type:'@desk',choice:'@reflect',select:'@explain',cases:'@listen',match:'@reply',order:'@reflect',fill:'@book'}[type];
}
