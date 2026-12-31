// Only authored clip IDs and drawing cues can be selected. The clock and
// frame come from the lesson, never from an AI-generated URL or HTML.
export const scenes=Object.freeze({
  solo:[0,32.35,0,'Ich spiele.','I play.','Just me'],
  friend:[0,34.8,0,'Du spielst.','You play.','Your turn'],
  team:[0,44.3,0,'Wir spielen mit dem Ball.','We play with the ball.','Together'],
  ich:[1,'o01',0,'Ich mache das Foto.','I take the photo.','Opa speaks'],
  wir:[1,'mi02',0,'Wir machen das Foto.','We take the photo.','Mia joins Opa'],
  du:[2,'mi03',0,'Du kommst.','You’re coming.','One friend'],
  ihr:[2,'mi04',0,'Ihr kommt.','You’re coming.','More than one'],
  polite:[3,'e07',2,'Kommen Sie?','Are you coming?','Asking politely'],
  he:[4,'e09',2,'Er kommt.','He’s coming.','About him'],
  she:[4,'e09',3,'Sie kommt.','She’s coming.','About her'],
  they:[4,'e09',6,'Sie kommen.','They’re coming.','About them'],
  chair:[5,'l03',0,'der Stuhl → er','the chair → it','A chair'],
  camera:[5,'l04',0,'die Kamera → sie','the camera → it','A camera'],
  photo:[5,'o03',0,'das Foto → es','the photo → it','A photo'],
  shoes:[5,'e12',2,'die Schuhe → sie','the shoes → they','A pair'],
  her:[6,'e13',0,'Wie heißt sie?','What’s her name?','About her'],
  names:[6,'e13',1,'Wie heißen sie?','What are their names?','About them'],
  name:[6,'e14',0,'Wie heißen Sie?','What’s your name?','Asking politely'],
  girl:[7,'e19',1,'Das Mädchen spielt. Es lacht.','The girl plays. She laughs.','Using das Mädchen'],
  mia:[7,'e19',4,'Mia spielt. Sie lacht.','Mia plays. She laughs.','Using her name'],
  about:[8,'e16',1,'Sie sind da.','They’re here.','About the group'],
  you:[8,'e16',2,'Ihr seid da.','You’re here.','To the group'],
  us:[8,'o05',0,'Wir sind da!','We’re here!','I join in']
});
export const isScene=id=>typeof id==='string'&&Object.hasOwn(scenes,id);
export function filmContext(v,clips,shots,frames){
  const item=(v.frames||frames).find(x=>x.end>v.t)||(v.frames||frames).at(-1);
  const clip=v.clip??clips.findIndex(x=>x.lines?.some(l=>l.id===item?.id));
  const title=clip<0?'Full story':(clip?'Clip '+clip:'Welcome')+' • '+clips[clip].title;
  const time=v.native?v.t:v.t-item.start;
  const lines=v.native?clips[0].subs:item.caps;
  const index=Math.max(0,lines.findLastIndex(([t])=>t<=time+.001));
  const caption=lines[index]?.[1]||'';
  const heading=v.native?'':shots[item.id]?.findLast(([t])=>t<=time+.001)?.[2];
  return [title,heading?.replace(/\s+/g,' '),caption,lines[index-1]&&'Just before: '+lines[index-1][1]]
    .filter(Boolean).join(' · ').slice(0,200);
}

// A German example still points to its shot if the model omits its key.
// Avoid guessing with ambiguous single words such as "sie".
export function pictureFor(phrase){
  if(isScene(phrase.board))return phrase.board;
  if(phrase.lang!=='de')return;
  const t=phrase.text.replace(/[.!?,“”‘’"'…]/g,'').trim().replace(/\s+/g,' ');
  if(t==='Wie heißen Sie')return 'name';
  if(t==='Wie heißen sie')return 'names';
  const s=t.toLowerCase();
  for(const [key,re] of [
    ['solo',/^ich spiele$/],['friend',/^du spielst$/],['team',/^wir spielen( mit dem ball)?$/],
    ['girl',/das mädchen|es lacht/],['mia',/mia spielt|sie lacht/],
    ['chair',/\bstuhl\b/],['camera',/\bkamera\b/],['shoes',/\bschuhe\b/],['photo',/^das foto$/],
    ['ich',/^ich mache/],['wir',/^wir machen/],
    ['du',/du kommst|kommst du/],['ihr',/ihr kommt|kommt ihr/],
    ['polite',/^kommen sie/],['her',/wie heißt sie/],['he',/^er kommt/],['she',/^sie kommt/],
    ['about',/^sie sind da/],['you',/^ihr seid/],['us',/^wir sind da/]
  ])if(re.test(s))return key;
}
