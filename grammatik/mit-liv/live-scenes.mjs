// Optional teaching labels for familiar pictures. Match the content, never the position.
const familiar={
  solo:["welcome","Ich spiele.","Ich spiele.","I play.","Just me"],
  friend:["welcome","Du spielst.","Du spielst.","You play.","Your turn"],
  team:["welcome","Wir spielen mit dem Ball.","Wir spielen mit dem Ball.","We play with the ball.","Together"],
  ich:["handOpa","Opa · ich","Ich mache das Foto.","I take the photo.","Opa speaks"],
  wir:["join","Opa + Mia → wir","Wir machen das Foto.","We take the photo.","Mia joins Opa"],
  du:["du","du kommst","Du kommst.","You’re coming.","One friend"],
  ihr:["ihr","ihr kommt","Ihr kommt.","You’re coming.","More than one"],
  polite:["formal","Kommen Sie?","Kommen Sie?","Are you coming?","Asking politely"],
  he:["he","Er kommt.","Er kommt.","He’s coming.","About him"],
  she:["she","Sie kommt.","Sie kommt.","She’s coming.","About her"],
  they:["they","Sie kommen.","Sie kommen.","They’re coming.","About them"],
  chair:["chair","der Stuhl → er","der Stuhl → er","the chair → it","A chair"],
  camera:["camera","die Kamera → sie","die Kamera → sie","the camera → it","A camera"],
  photo:["photo","das Foto → es","das Foto → es","the photo → it","A photo"],
  shoes:["shoes","sie sind","die Schuhe → sie","the shoes → they","A pair"],
  her:["she","Wie heißt sie?","Wie heißt sie?","What’s her name?","About her"],
  names:["they","Wie heißen sie?","Wie heißen sie?","What are their names?","About them"],
  name:["formal","Wie heißen Sie?","Wie heißen Sie?","What’s your name?","Asking politely"],
  girl:["girl","Es lacht.","Das Mädchen spielt. Es lacht.","The girl plays. She laughs.","Using das Mädchen"],
  mia:["hername","Sie lacht.","Mia spielt. Sie lacht.","Mia plays. She laughs.","Using her name"],
  about:["pair","Sie sind da.","Sie sind da.","They’re here.","About the group"],
  you:["you","Ihr seid da.","Ihr seid da.","You’re here.","To the group"],
  us:["us","Wir sind da!","Wir sind da!","We’re here!","I join in"]
};
export function filmContext(v,clips,shots,frames){
  const item=(v.frames||frames).find(x=>x.end>v.t)||(v.frames||frames).at(-1);
  const clip=v.clip??clips.findIndex(x=>x.lines?.some(l=>l.id===item?.id));
  const title=clip<0?'Full story':(clip?'Clip '+clip:'Welcome')+' • '+clips[clip].title;
  const time=v.native?v.t:v.t-item.start;
  const lines=(v.native?clips[0].subs:item.caps)||[];
  const index=Math.max(0,lines.findLastIndex(([t])=>t<=time+.001));
  const caption=lines[index]?.[1]||'';
  const heading=v.native?'':shots[item.id]?.findLast(([t])=>t<=time+.001)?.[2];
  return [title,heading?.replace(/\s+/g,' '),caption,lines[index-1]&&'Just before: '+lines[index-1][1]]
    .filter(Boolean).join(' · ').slice(0,200);
}

// A German example still points to its shot if the model omits its key.
// Avoid guessing with ambiguous single words such as "sie".
const normal=s=>s.replace(/[.!?,“”‘’\x22'…]/g,'').trim().replace(/\s+/g,' ');
export function pictureFor(phrase,cards){
  if(/^[a-z][a-z0-9]{0,17}$/.test(phrase.board||"")&&phrase.board!=="constructor")return phrase.board;
  if(phrase.lang!=='de')return;
  const t=normal(phrase.text);
  // An exact, unique phrase in a newly published scene needs no new rule.
  // Preserve the capital in Sie and avoid guessing from just a pronoun.
  if(cards&&t.includes(' ')){
    const hits=[...cards].filter(([,card])=>normal(card[3])===t);
    // the scene of the step lesson comes before the same words in the film
    const own=hits.find(([,card])=>typeof card[2]==='string');
    if(own)return own[0];
    if(hits.length===1)return hits[0][0];
  }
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

// Build a new index from the lesson that actually loaded, including new
// captions, clips and poses. No learner state or exercise answers enter it.
const tidy=s=>String(s??'').trim().replace(/\s+/g,' ');
const familiarByCue=new Map(Object.entries(familiar).map(([key,[pose,caption]])=>[pose+'|'+caption,key]));
export function buildLesson(clips,shots,frames,examples=[]){
  const byId=new Map(frames.map(l=>[l.id,l]));
  const cards=new Map(),index=[];
  for(const [i,clip] of clips.entries()){
    const primary=[],extra=[],captions=[];
    let n=0;
    function add(line,shot,pose,heading,gloss,translated){
      heading=tidy(heading);
      if(!heading)return;
      let known=familiarByCue.get(pose+'|'+heading);
      if(known&&cards.has(known)){
        if(cards.get(known)[0]===i)return;
        known=undefined;
      }
      const key=known||'v'+i+'s'+(++n);
      const [,,example,meaning,label]=familiar[known]||[];
      // Never restore a longer old example if the new script dropped it.
      const matches=example&&(example===heading||captions.some(c=>c?.includes(example)));
      const de=translated||(matches?example:heading);
      const en=gloss||(matches?meaning:'');
      cards.set(key,[i,line,shot,de,en,label||clip.title]);
      (known?primary:extra).push([key,tidy(de).slice(0,62)]);
    }
    if(!i&&clip.subs?.length){
      for(const [sec,text,en] of clip.subs){
        captions.push(text);
        if(en)add(Math.min(sec+.5,clip.duration-.03),0,'welcome',text,en,text);
      }
    }else if(i)for(const line of clip.lines||[]){
      const caps=byId.get(line.id)?.caps||[];
      captions.push(...caps.map(c=>c[1]));
      const cues=shots[line.id]||[];
      for(const [j,[at,pose,heading]] of cues.entries()){
        const cap=caps.findLast(c=>c[0]<=at+.001);
        const translated=cap?.[2]&&cap[1];
        // Keep the example and gloss together when a line gets re-recorded.
        add(line.id,j,pose,heading||translated,cap?.[2],translated);
      }
    }
    const transcript=tidy(captions.join(' '));
    index.push([tidy(clip.title).slice(0,64),tidy(clip.line).slice(0,64),[...primary,...extra],transcript]);
  }
  if(examples.length){
    const text=examples.filter(x=>typeof x==='string').join(' ').replace(/\{e:([^}]+)\}/g,'$1');
    index.push(['Examples','',[],tidy(text),'examples']);
  }
  // Fit the authenticated join message. Trim the transcript before cutting
  // the number of examples. A newly added long clip cannot break the call.
  for(const [characters,limit] of [[1400,24],[850,16],[500,10],[260,7],[100,4],[0,2]]){
    const rows=index.map(([title,topic,pairs,script,kind])=>[title,topic,pairs.slice(0,limit),script.slice(0,characters),kind||'clip']);
    if(JSON.stringify(rows).length<=13500)return {cards,rows};
  }
  return {cards,rows:[]};
}
