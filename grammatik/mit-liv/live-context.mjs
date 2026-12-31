// What the voice tutor gets to know. Everything is read from the open lesson when it is needed (tutor.js), so a new
// sentence, scene or chapter needs no change here. The solution of an open exercise is never part of it.
const tidy=s=>String(s??'').replace(/\s+/g,' ').trim();
const cut=(s,n)=>{s=tidy(s);return s.length>n?s.slice(0,n-1)+'…':s};
const LIMIT=235;                                  // the call accepts this much about the screen

// One line about the screen. An open exercise comes with a made-up example that Liv may use instead of the answer.
export function screenOf(here){
  if(!here)return '';
  const x=here.exercise;
  if(x&&!x.solved){
    const parts=['Exercise'+(here.scene?' in scene '+here.scene.n:''),cut(x.sentence||x.question||'',70),x.choices?.length&&'Choices: '+cut(x.choices.join(' / '),44),
      x.example&&'Example to use instead: '+cut(x.example.german,56),'Task: '+x.task];
    return cut(parts.filter(Boolean).join(' · '),LIMIT);
  }
  const place=here.scene?'Scene '+here.scene.n+' · '+cut(here.scene.english,30):here.title?'Chapter '+here.chapter+' · '+cut(here.title,50):'';
  return cut([place,here.german&&'„'+cut(here.german,80)+'“',here.english&&cut(here.english,60),here.picture&&'Picture: '+cut(here.picture,60)].filter(Boolean).join(' · '),LIMIT);
}

// The step lesson comes first, then the clips of the film. Scene numbers and clip numbers mean the same topic.
export function lessonIndex(steps,film,title=''){
  const cards=new Map(film.cards);
  if(!steps?.rows?.length)return {cards,rows:film.rows};
  for(const [key,card] of steps.cards)cards.set(key,card);
  const scenes=steps.rows.map(([topic,name,pairs,rule])=>[cut(topic,64),cut(name,64),pairs.slice(0,24).map(([k,t])=>[k,cut(t,62)]),
    cut([rule,...pairs.map(([k])=>steps.cards.get(k)).map(c=>c[3]+' '+c[4])].join(' '),900),'scene']);
  const first=[cut(title,64),'All scenes',[['example','An example like the open exercise']],cut(scenes.map(r=>r[1]).join(' '),400),'scene'];
  for(const [characters,limit] of [[1400,24],[500,10],[260,6],[0,3],[0,0]]){
    const clips=film.rows.map(([a,b,pairs,script,kind])=>['Film: '+cut(a,56),b,pairs.slice(0,limit),script.slice(0,characters),kind]);
    const rows=[first,...scenes,...clips.filter(r=>r[2].length||r[3])];
    if(rows.length<=48&&JSON.stringify(rows).length<=13500)return {cards,rows};
  }
  return {cards,rows:[first,...scenes].slice(0,48)};
}
