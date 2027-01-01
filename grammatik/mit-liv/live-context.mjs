// What the voice tutor gets to know. Everything is read from the open lesson when it is needed (tutor.js), so a new
// sentence, scene or chapter needs no change here. The solution of an open exercise is never part of it.
const tidy=s=>String(s??'').replace(/\s+/g,' ').trim();
const cut=(s,n)=>{s=tidy(s);return s.length>n?s.slice(0,n-1)+'…':s};
const LIMIT=235;                                  // the call accepts this much about the screen
// C1 tasks are whole sentences. Nothing of them may be cut off, least of all the gap, so their line may be longer.
export const LONG=1200;
// Two marks structure the line, so they cannot stand inside a sentence.
const inside=s=>tidy(s).replace(/\s·\s/g,', ').replace(/\s\/\s/g,' oder ');
function advanced({scene,exercise:x}){
  // The choices come in alphabetical order: the lesson itself lists the right one, or the finished sentence, first.
  const choices=[...new Set((x.choices||[]).map(inside).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'de'));
  const task=inside(x.task),parts=['Exercise',/^(?:Choices|Task|Section|Example to use instead): /.test(task)?'„'+task+'“':task,choices.length&&'Choices: '+choices.join(' / '),
    scene&&'Section: '+inside(scene),x.example&&'Task: '+inside(x.example.english)];
  return cut(parts.filter(Boolean).join(' · '),LONG);
}

// One line about the screen. An open exercise comes with a made-up example that Liv may use instead of the answer.
export function screenOf(here){
  if(!here)return '';
  const x=here.exercise;
  if(x&&!x.solved){
    if(here.level==='C1')return advanced(here);
    const parts=['Exercise'+(here.scene?' in scene '+here.scene.n:''),cut(x.sentence||x.question||'',70),x.choices?.length&&'Choices: '+cut(x.choices.join(' / '),44),
      x.example&&'Example to use instead: '+cut(x.example.german,56),'Task: '+x.task];
    return cut(parts.filter(Boolean).join(' · '),LIMIT);
  }
  const place=here.scene?'Scene '+here.scene.n+' · '+cut(here.scene.english,30):here.title?'Chapter '+(here.number??here.chapter)+' · '+cut(here.title,50):'';
  return cut([place,here.german&&'„'+cut(here.german,80)+'“',here.english&&cut(here.english,60),here.picture&&'Picture: '+cut(here.picture,60)].filter(Boolean).join(' · '),LIMIT);
}

// "strasse, opa walk" -> "strasse, Opa walking": how a picture is described to somebody who cannot see it.
const poses={walk:'walking',run:'running',wave:'waving',joy:'happy',ask:'asking',hold:'holding something',there:'pointing',me:'pointing at themselves',idle:''},titles={berger:'Herr Berger',adler:'Frau Adler',huber:'Frau Huber'};
export const describe=parts=>parts.map(p=>{const [who,pose]=p.split(' ');return pose in poses?((titles[who]||who[0].toUpperCase()+who.slice(1))+' '+poses[pose]).trim():p.replace(/\(\?\)/,'')}).join(', ');

// The step lesson comes first, then what is said in the film. Scene numbers and clip numbers mean the same topic. Only
// the pictures of the step lesson are shown: each belongs to one sentence. "shows" says in words what is in a picture, so
// that Liv never asks about something the learner cannot see. The reason the lesson gives for a sentence and the rule of
// a scene go with it, so that she explains things the way the lesson does.
export function lessonIndex(steps,film,title='',shows=()=>''){
  if(!steps?.rows?.length)return {cards:new Map(film.cards),rows:film.rows};
  const cards=new Map();
  for(const [key,card] of steps.cards)cards.set(key,card);
  const scenes=steps.rows.map(([topic,name,pairs,rule,,reason])=>[cut(topic,64),cut(name,64),pairs.slice(0,24).map(([k,t])=>[k,cut(t,62),cut(steps.cards.get(k)?.[4],70),cut(shows(steps.cards.get(k)?.[2]),90),cut(steps.cards.get(k)?.[6],120)]),
    cut([rule,...pairs.map(([k])=>steps.cards.get(k)).map(c=>c[3]+' '+c[4])].join(' '),900),'scene',cut(reason,150)]);
  const first=[cut(title,64),'All scenes',[['example','An example like the open exercise']],cut(scenes.map(r=>r[1]).join(' '),400),'scene'];
  for(const characters of [1400,900,500,260,0]){
    const clips=film.rows.map(([a,b,,script,kind])=>['Film: '+cut(a,56),b,[],script.slice(0,characters),kind]);
    const rows=[first,...scenes,...clips.filter(r=>r[2].length||r[3])];
    if(rows.length<=48&&JSON.stringify(rows).length<=13500)return {cards,rows};
  }
  return {cards,rows:[first,...scenes].slice(0,48)};
}
