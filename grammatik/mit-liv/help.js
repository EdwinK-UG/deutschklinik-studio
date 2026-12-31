// "Ask Liv": what to do in an exercise, a made-up example of the same kind, and any scene of the chapter as slides.
// It works without a tutor. A tutor (tutor.js) can show its own slides on the same board.
// An example never uses the answer of the exercise that is open. tests/a1-help.test.cjs checks this for every exercise.
'use strict';
window.LivHelp=(()=>{
  const {words}=LivGuard, audio=new Audio();
  let set=null, source=()=>null, box=null, deck=null, at=0, turn=0, picks=0, note='';
  const E=s=>set.esc(s), icon=n=>set.icon(n);
  const bare=s=>s.replace(/\*/g,'').replace(/ \/ /g,' ').replace(/\s+/g,' ').trim();
  const rich=s=>E(s).replace(/\*([^*]+)\*/g,'<b lang="de">$1</b>');
  const marks=s=>[...s.matchAll(/\*([^*]+)\*/g)].map(m=>m[1].replace(/[.,!?:;…]+$/,'').trim());
  const same=(a,b)=>words(a).join(' ')===words(b).join(' ');
  const holds=(text,part)=>{const p=words(part).join(' ');return p&&(' '+words(text).join(' ')+' ').includes(' '+p+' ')};
  const lesson=n=>window.LivSteps?.[n], bank=n=>window.LivBank?.[n];

  // ---- never the learner's own answer
  // task: {chapter, kind, answers, line (the solved German line), shots, scene, step, sort, how, choices, sentence, solved}
  const lines=task=>task.line?bare(task.line).split(/(?<=[.!?–])\s+/).filter(x=>words(x).length>1):[];
  function gives(task,{de='',mark=[],answer='',also=[],shot}={}){
    if(!task||task.solved||!task.answers?.length)return false;
    if(lines(task).some(l=>holds(de,l)||words(de).length>1&&holds(l,de)))return true;
    const said=[...mark,answer,...also].filter(Boolean);
    if(said.some(x=>task.answers.some(a=>same(a,x)||holds(x,a))))return true;
    return !!shot&&(task.shots||[]).includes(shot);
  }
  const safeNote=(task,text)=>text&&!(task&&!task.solved&&(marks(text).some(m=>task.answers?.some(a=>same(a,m)))||lines(task).some(l=>holds(text,l))||LivGuard.leaks(text,secret(task))))?text:'';

  // ---- an example of the same kind
  const KIND={match:'match',cases:'cases',gap:'gap',type:'gap',select:'gap',build:'order',ear:'ear',earText:'means',read:'means',listen:'means',speak:'speak',who:'pick',you:'you'};
  const sortOf=(chapter,line,right)=>bank(chapter)?.sort?.(bare(line),right)||'person';
  // An exercise outside the lesson steps: the scene that practises the same thing, or shares the most words with it.
  function sceneFor(task){
    if(task.scenes?.[0])return task.scenes[0];
    const same=bank(task.chapter)?.sort?lesson(task.chapter)?.clips.findIndex(C=>C.steps.some(s=>s.kind==='gap'&&sortOf(task.chapter,s.de,s.right)===task.sort))??-1:-1;
    if(same>=0)return same+1;
    const mine=new Set(words(task.line||task.sentence||''));let best=1,top=0;
    lesson(task.chapter)?.clips.forEach((C,c)=>{
      const n=new Set(C.steps.flatMap(s=>s.kind==='say'?words(s.de):[]).filter(w=>mine.has(w))).size;
      if(n>top){top=n;best=c+1}
    });
    return best;
  }
  function says(task){
    const L=lesson(task.chapter),out=[];
    if(!L)return out;
    const here=task.scene||sceneFor(task);
    L.clips.forEach((C,c)=>C.steps.forEach((s,i)=>{
      if(s.kind==='say'&&s.au&&s.shot)out.push({...s,scene:c+1,i,
        rank:c+1===here?(i<(task.step??99)?0:40):c+1<here?here-c:50+c});
    }));
    return out.sort((a,b)=>a.rank-b.rank||a.i-b.i);
  }
  // Halves that belong together, and marked words with their case. A sentence of the lesson lends its picture and its sound.
  function pairs(task,form){
    const say=text=>text&&lesson(task.chapter)?.clips.flatMap(C=>C.steps).find(s=>s.kind==='say'&&same(s.de,text));
    const list=(bank(task.chapter)?.examples||[]).filter(e=>e.form===form), mine=task.answers||[];
    const kind=words(mine[0]).length===1?'word':'line', fits=form==='match'?list.filter(e=>e.sort===kind):list;
    return (fits.length?fits:list).filter(e=>{
      if(task.solved)return true;
      // no question, answer or marked group that is on the learner's own page
      if((task.pool||[]).some(x=>[e.de,e.answer].some(y=>y&&(same(x,y)||words(x).length>1&&holds(y,x)))))return false;
      return form==='cases'||!marks(e.answer).some(m=>mine.some(a=>holds(a,m)))&&!mine.some(a=>holds(e.answer,a));
    }).filter(e=>task.solved||form!=='cases'||!marks(e.de).some(m=>(task.pairs||[]).some(([x])=>same(x,m)))).map(e=>{
      const s=say(e.scene||bare(e.de)),said=say(e.answer);
      return {...e,chapter:task.chapter,shot:s?.shot,au:s&&same(s.de,e.de)?s.au:null,reply:said?.au||null};
    });
  }
  const picture=(chapter,shot)=>typeof shot==='string'&&!shot.includes('|')?lesson(chapter)?.shots?.[shot]??window.LivShots?.[shot]:shot;
  function examples(task){
    if(!task)return [];
    const form=KIND[task.kind];
    if(!form)return [];
    if(form==='match'||form==='cases')return pairs(task,form);
    const made=(bank(task.chapter)?.examples||[]).filter(e=>e.form===form&&(!task.sort||e.sort===task.sort||form!=='gap'&&form!=='pick')&&
      !gives(task,{de:bare(e.de),mark:form==='gap'?marks(e.de):[],answer:e.answer,also:e.same}));
    // an exercise that says who is talking gets examples that say it too
    if(task.sentence?.startsWith('('))made.sort((x,y)=>!!y.in-!!x.in);
    if(made.length)return made.map(e=>({...e,chapter:task.chapter}));
    if(form==='pick')return [];
    const S=says(task),out=[],seen=new Set(),note=s=>safeNote(task,s.with);
    const add=x=>{if(!seen.has(x.de)){seen.add(x.de);out.push({chapter:task.chapter,...x})}};
    if(form==='gap'){
      const here=task.scene||sceneFor(task), near=new Set(words(task.sentence||task.line||''));
      const gaps=lesson(task.chapter)?.clips.flatMap((C,c)=>C.steps.map((s,i)=>({...s,scene:c+1,i})).filter(s=>s.kind==='gap'))||[];
      for(const s of S){
        const mark=marks(s.de);
        if(mark.length!==1||words(s.de).length===words(mark[0]).length||gives(task,{de:bare(s.de),mark,shot:s.shot}))continue;
        // a gap the learner has already met brings its choices and an explanation
        const g=gaps.find(g=>g.right===mark[0]&&same(g.de.replace('___',g.right),s.de)&&(g.scene<task.scene||g.scene===task.scene&&g.i<task.step));
        const wrong=g?.opts.find(o=>o!==g.right&&!task.answers.some(a=>same(a,o))&&safeNote(task,g.fb[o]));
        add({form,scene:s.scene,de:s.de,en:s.en,au:s.au,shot:s.shot,opts:g&&wrong?g.opts:null,clue:wrong?g.fb[wrong]:null,why:note(s),
          fit:(words(mark[0]).length===words(task.answers[0]).length?0:3)+(g&&wrong?-1:0)+(s.scene===here?0:s.scene<here?1:2)-1.5*Math.min(2,words(s.de).filter(w=>near.has(w)).length)});
      }
      out.sort((a,b)=>a.fit-b.fit);
    }
    if(form==='order')for(const s of S){
      const p=bare(s.de).split(' ');
      if(p.length<3||p.length>5||/[.!?] /.test(bare(s.de))||gives(task,{de:bare(s.de),shot:s.shot}))continue;
      const order=p.map((_,k)=>k).sort((a,b)=>(a*7+p.length*3)%11-(b*7+p.length*3)%11||a-b);
      if(order.every((x,k)=>x===k))order.reverse();
      add({form,scene:s.scene,de:p.join(' / '),en:s.en,au:s.au,shot:s.shot,order,why:note(s),
        clue:/\?$/.test(s.de)?'The piece with the question mark comes last. So what comes first?':'The piece with the full stop comes last. So who or what comes first?'});
    }
    if(form==='ear')for(const s of S){
      if(gives(task,{de:bare(s.de),mark:marks(s.de),shot:s.shot}))continue;
      const other=S.find(o=>o.shot!==s.shot&&o.scene!==s.scene&&!(task.shots||[]).includes(o.shot))||S.find(o=>o.shot!==s.shot&&!(task.shots||[]).includes(o.shot));
      if(!other)continue;
      const right=out.length%2;
      add({form,scene:s.scene,de:s.de,en:s.en,au:s.au,shots:right?[other.shot,s.shot]:[s.shot,other.shot],right,clue:'Listen for one word you know. Which picture goes with it?',why:note(s)});
    }
    if(form==='means')for(const s of S){
      if(gives(task,{de:bare(s.de),mark:[s.de],answer:s.en,shot:s.shot}))continue;
      const other=S.find(o=>o.en!==s.en&&o.scene!==s.scene);
      if(!other)continue;
      add({form,scene:s.scene,de:s.de,en:s.en,au:s.au,shot:s.shot,q:'What does it say?',opts:out.length%2?[s.en,other.en]:[other.en,s.en],answer:s.en,
        clue:'Look at the picture and listen for a word you know.',why:note(s)});
    }
    if(form==='speak')for(const s of S){
      if(gives(task,{de:bare(s.de)}))continue;
      add({form,scene:s.scene,task:`Say: “${s.en}”`,de:s.de,en:s.en,au:s.au,shot:s.shot,clue:'Say what you know first. A small mistake doesn’t matter.',why:note(s)});
    }
    if(form==='you'){
      const stem=words(task.line||'').slice(0,2).join(' ');
      for(const s of S)if(stem&&words(s.de).join(' ').startsWith(stem))
        add({form,scene:s.scene,de:s.de,en:s.en,au:s.au,shot:s.shot,why:`That’s what ${s.who} says. You say what’s true for you.`});
    }
    return out.slice(0,6);
  }
  const HOW={
    gap:'One word is missing. Look at the picture and read the sentence. Then tap the word that fits.',
    type:'Something is missing. Read the whole sentence first. Then type what fits.',
    select:'Read the whole sentence first. Then choose what fits.',
    build:'The words got mixed up. Tap them in the right order. The piece with the full stop or the question mark comes last.',
    ear:'Listen first, as often as you like. Then tap the picture that fits what you heard.',
    earText:'Listen first, as often as you like. Then tap the answer that fits what you heard.',
    you:'This one is about you. Say it out loud. There’s no wrong answer.',
    read:'Read the text, or tap a line to hear it. Then answer the question. The answer is in the text.',
    listen:'Play the whole story first. Then a question appears. Say your own answer out loud, open the choices and compare.',
    speak:'Read the task and say it in German, out loud. Then compare. A small mistake doesn’t matter.',
    match:'Two halves belong together. Read the first half, then tap the half that fits.',
    cases:'Look at each marked group of words. Is it the one who does something, or is something done to it? Then choose its case.',
    who:'Read the question. Then tap the answer that fits.',
  };
  const how=task=>task?.how||HOW[task?.kind]||'';

  // ---- slides
  // {tag, text, shot | shots, de, en, note, au, opts, pieces, table, good, open}
  function beats(task,e){
    if(e.form==='cases'){
      const own={chapter:e.chapter,shot:e.shot,tag:'Here’s one like it',example:true,groups:true,de:e.de,en:e.en,au:e.au};
      const rows=marks(e.de).map((m,k)=>[m,e.parts[k][0],'',null,e.parts[k][1]]);
      return [{...own,autoplay:!!e.au},{...own,note:e.clue},{...own,table:rows,solved:true}];
    }
    if(e.form==='match'){
      const own={chapter:e.chapter,shot:e.shot,tag:'Here’s one like it',example:true,german:true,de:e.de,en:e.en,opts:e.opts.map(bare),answer:bare(e.answer)};
      const both=`${e.de}${/[.!?]\W*$/.test(e.de)?'':':'} ${e.answer}`;
      return [{...own,au:e.au,autoplay:!!e.au},{...own,au:e.au,note:e.clue},{...own,de:both,en:`${e.en}${/[.!?]$/.test(e.en)?'':':'} ${e.means}`,au:e.reply,autoplay:!!e.reply,solved:true,note:e.why}];
    }
    const gap=e.form==='gap', full=bare(e.de), base={chapter:e.chapter,shot:e.shot,shots:e.shots,tag:'Here’s one like it',example:true};
    const line=gap?e.de.replace(/\*([^*]+?)([.,!?:;…]*)\*/,'___$2').replace(/\*/g,''):e.form==='pick'||e.form==='means'?e.de:'';
    const p=e.form==='order'?e.de.split(' / '):null;
    const q=e.q||e.task||(e.in&&task.sentence?.startsWith('(')?`*(${e.in})*`:undefined);
    const open={...base,de:p?p.map(()=>'___').join(' '):line,en:gap||p?e.en:'',q,opts:p?e.order.map(k=>p[k]):e.opts,
      answer:p?null:gap?marks(e.de)[0]:e.answer,au:e.form==='means'||e.form==='ear'?e.au:null,autoplay:e.form==='ear',right:e.right};
    const done={...base,de:e.de.replace(/ \/ /g,' '),en:e.en,q,opts:p?null:e.opts,answer:open.answer,right:e.right,solved:true,au:e.au,autoplay:true,note:e.why};
    return e.form==='you'?[{...done,opts:null}]:e.clue?[open,{...open,autoplay:false,note:e.clue},done]:[open,done];
  }
  function scene(n,task){
    const L=lesson(set.chapter),C=L?.clips[n-1];
    if(!C)return [];
    const list=C.steps.filter(s=>s.kind==='say'&&!(task&&!task.solved&&lines(task).some(l=>holds(s.de,l)))).map(s=>({chapter:set.chapter,shot:s.shot,de:s.de,en:s.en,note:safeNote(task,s.with),au:s.au,who:s.who,autoplay:true,key:s}));
    const K=C.steps.at(-1);
    if(K?.kind==='keep')list.push({chapter:set.chapter,table:K.rows.filter(r=>!(task&&!task.solved&&lines(task).some(l=>holds(r.slice(0,3).join(' '),l)))),note:K.rule});
    return list.map((s,i)=>({...s,tag:`${C.en} · ${i+1} of ${list.length}`}));
  }
  // The learner's own words: find the sentences and scenes that show it.
  const SMALL=new Set('a an the is are was do does did what whats which who how why when where say said tell me show explain about mean means meaning in on of to for and or i it its you please can could german english word words difference between use used with this that not my'.split(' '));
  const fold=s=>s.replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss');
  function find(query,task){
    const all=words(query).map(fold), q=all.filter(w=>!SMALL.has(w)), use=q.length?q:all, L=lesson(set.chapter), hits=[];
    if(!L||!use.length)return [];
    const hit=(text,w)=>{const t=words(text).map(fold);return t.includes(w)?1:w.length>3&&t.some(x=>x.startsWith(w)||x.length>3&&w.startsWith(x))?.5:0};
    L.clips.forEach((C,c)=>{
      const title=C.steps.at(-1).rule||'';
      C.steps.forEach((s,i)=>{
        if(s.kind!=='say'||task&&!task.solved&&lines(task).some(l=>holds(s.de,l)))return;
        let score=0;for(const w of use)score+=5*hit(marks(s.de).join(' '),w)+3*hit(s.de,w)+2.5*hit(s.en,w)+hit(s.with,w)+1.2*hit(C.en,w)+.8*hit(title,w);
        if(score>=2)hits.push({score:score-i*.01-c*.001,s:{chapter:set.chapter,shot:s.shot,de:s.de,en:s.en,note:safeNote(task,s.with),au:s.au,autoplay:true,from:C.en}});
      });
    });
    const R=window.LivStories?.[set.chapter]?.readings||[];
    R.forEach((r,k)=>r.lines.forEach(line=>{
      const plain=line.replace(/<[^>]*>/g,'');let score=0;for(const w of use)score+=2*hit(plain,w);
      if(score>=2&&!gives(task,{de:plain}))hits.push({score:score-1,s:{chapter:set.chapter,shot:r.shot||L.reading?.[k],de:plain,en:'',from:'Reading '+(k+1)}});
    }));
    const seen=new Set();
    const best=hits.sort((a,b)=>b.score-a.score).filter(h=>!seen.has(words(h.s.de).join())&&seen.add(words(h.s.de).join())).slice(0,4).map(h=>h.s);
    return best.map((s,i)=>({...s,tag:`${s.from} · ${i+1} of ${best.length}`}));
  }

  // ---- the board
  function hush(){turn++;audio.pause();box?.querySelectorAll('.lh-on').forEach(e=>e.classList.remove('lh-on'))}
  async function play(au,slow,el){
    hush();const mine=turn,url=set.lines?.[au[0]]?.url;
    if(!url)return;
    el?.classList.add('lh-on');
    try{
      if(audio.dataset.id!==au[0]){audio.src=url;audio.dataset.id=au[0]}
      if(audio.readyState<1)await new Promise((ok,no)=>{audio.addEventListener('loadedmetadata',ok,{once:true});audio.addEventListener('error',no,{once:true});audio.load()});
      if(mine!==turn)return;
      audio.currentTime=au[1]||0;audio.playbackRate=slow?.72:1;audio.preservesPitch=true;await audio.play();
      while(mine===turn&&!audio.paused&&!audio.ended&&audio.currentTime<(au[2]??Infinity))await new Promise(r=>setTimeout(r,14));
      if(mine===turn)audio.pause();
    }catch{}
    el?.classList.remove('lh-on');
  }
  const go=(act,label,css='')=>`<button type="button" data-help="${act}" class="${css}">${label}</button>`;
  const german=s=>E(s).replace(/___/g,'<span class="lh-gap">&nbsp;</span>').replace(/\*([^*]+)\*/g,'<mark>$1</mark>');
  function card(s){
    const chips=s.opts?.map((o,k)=>{const right=s.solved&&(s.answer!=null?o===s.answer:false);
      return `<button type="button" data-help="try:${k}" class="lh-chip${right?' lh-right':''}" ${s.solved||s.answer==null?'disabled':''} ${s.q&&s.answer&&!s.german?'':'lang="de"'}>${E(o)}</button>`}).join('');
    return `<div class="lh-card${s.groups?' lh-groups':''}">
      ${s.shots?`<div class="lh-two">${s.shots.map((_,k)=>`<button type="button" class="lh-pic${s.solved?k===s.right?' lh-right':' lh-dim':''}" data-help="see:${k}" aria-label="Picture ${k+1}" ${s.solved?'disabled':''}><canvas></canvas></button>`).join('')}</div>`:
        s.shot?`<div class="lh-pic"><canvas role="img" aria-label="${E(typeof s.shot==='string'?LivStage.words(picture(s.chapter,s.shot)):'')}"></canvas></div>`:''}
      <div class="lh-words">
        ${s.q?`<p class="lh-q">${rich(s.q)}</p>`:''}
        ${s.de?`<p class="lh-de" lang="de">${german(s.de)}${s.au&&!(s.example&&!s.solved&&s.shots)?`<button type="button" data-help="hear" class="lh-ear" aria-label="Hear it">${icon('Volume2')}</button>`:''}</p>`:s.au?go('hear',icon('Volume2')+'Listen','lh-pill'):''}
        ${s.en?`<p class="lh-en">${E(s.en)}</p>`:''}
        ${s.table?`<div class="lh-table" lang="de">${s.table.map((r,k)=>`<button type="button" data-help="row:${k}" ${r[3]?'':'disabled'}><span>${E(r[0])}</span> <b>${E(r[1])}</b> <span>${E(r[2])}</span>${r[4]?`<small lang="en">${rich(r[4])}</small>`:''}${r[3]?icon('Volume2'):''}</button>`).join('')}</div>`:''}
        ${chips?`<div class="lh-chips">${chips}</div>`:''}
        <p class="lh-note" role="status">${s.note?rich(s.note):''}</p>
      </div></div>`;
  }
  function draw(){
    const s=deck.slides[at], last=at===deck.slides.length-1, task=deck.task, open=task&&!task.solved&&how(task)&&task.kind!=='look';
    hush();
    const more=deck.kind==='exercise'?deck.list.length>1&&last:false;
    const primary=deck.kind==='exercise'&&!last?go('on',at===deck.slides.length-2?'Show the answer':'Give me a clue','primary'):!last&&s?go('on','Next'+icon('ArrowRight'),'primary'):
      go('close',open?'Now my turn':'Back to my lesson','primary');
    const asks=[
      [deck.kind!=='exercise'&&open,'how','CircleHelp','How does this exercise work?','With an example, not with your answer'],
      [deck.kind!=='scene'&&task?.kind!=='home'&&(deck.kind!=='topics'||open),'explain','Images','Explain it with pictures',lesson(set.chapter)?.clips[(task?.scene||sceneFor(task||{chapter:set.chapter}))-1]?.en],
      [deck.kind!=='topics'&&lesson(set.chapter),'topics','ListChecks','All scenes','Look at any part of this chapter again']].filter(a=>a[0]);
    const row=(act,strong,small,lang='')=>go(act,`<span><strong${lang}>${E(strong)}</strong><small>${E(small||'')}</small></span>${icon('ChevronRight')}`);
    const pills=deck.kind==='menu'?'':asks.map(([,act,sign,label])=>go(act,icon(sign)+label,'lh-pill')).join('');
    const guest=LivTutor?.guest, name=E(guest?.name||'Liv');
    const talk=guest?.talk?go('talk',icon('Mic')+'Talk to '+name,'lh-pill'):'';
    box.innerHTML=`<div class="lh-head"><h2 id="lhTitle" tabindex="-1">${E(deck.title)}</h2>${go('close',icon('X'),'lh-x').replace('type="button"','type="button" aria-label="Close"')}</div>
      <div class="lh-body">${deck.lead?`<p class="lh-lead">${rich(deck.lead)}</p>`:''}
      ${deck.kind==='menu'?`<div class="lh-topics">${asks.map(([,act,,label,small])=>row(act,label,small)).join('')}</div>`:''}
      ${deck.kind==='topics'?`<div class="lh-topics">${lesson(set.chapter).clips.map((C,k)=>row('scene:'+(k+1),C.de,C.en,' lang="de"')).join('')}</div>`:''}
      ${s?`${s.tag?`<p class="lh-tag">${E(s.tag)}</p>`:''}${card(s)}`:''}
      ${deck.kind==='menu'?'':`<div class="lh-go">${at?go('back','Back','link'):''}${more?go('other','One more','lh-pill'):''}${primary}</div>`}
      <div class="lh-ask">${pills||talk?`<div class="lh-pills">${pills}${talk}</div>`:''}
      <form class="lh-form"><label class="lh-sr" for="lhAsk">${guest?.ask?'Ask '+name:'Look up a word or a topic'}</label><input id="lhAsk" maxlength="240" autocomplete="off" placeholder="${guest?.ask?'Ask '+name+' about this chapter…':'Type a word, like wir'}"><button type="submit" class="lh-pill">${guest?.ask?'Ask':'Look up'}</button></form></div></div>`;
    const size=box.querySelectorAll('.lh-pic canvas');
    size.forEach((cv,k)=>{const shot=picture(s.chapter,s.shots?s.shots[k]:s.shot);if(shot)set.picture?.(cv,shot,{hold:1.35,quiet:!!s.shots||s.example&&!s.solved})});
    box.scrollTop=0;
    if(s?.autoplay&&s.au)play(s.au,false,box.querySelector('[data-help="hear"]'));
  }
  function show(next,from=0){
    deck=next;at=Math.max(0,Math.min(from,deck.slides.length-1));
    if(!box){
      box=document.createElement('dialog');box.id='livBoard';box.setAttribute('aria-labelledby','lhTitle');document.body.append(box);
      box.addEventListener('click',click);box.addEventListener('submit',e=>{e.preventDefault();ask(box.querySelector('#lhAsk').value)});
      box.addEventListener('close',()=>{hush();set.closed?.()});
    }
    if(!box.open){set.quiet?.();box.showModal()}
    draw();
    box.querySelector('#lhTitle').focus({preventScroll:true});
  }
  function exercise(task,which=0){
    if(!box?.open)LivTutor?.tell('help',{at:LivTutor.here});
    const list=examples(task);picks=list.length?which%list.length:0;
    show({kind:'exercise',task,title:'How it works',lead:how(task),list,slides:list.length?beats(task,list[picks]):[]});
  }
  function explain(task,n){
    if(!lesson(set.chapter))return;
    const target=n||(task&&(task.scene||sceneFor(task)));
    if(!target)return topics(task);
    const slides=scene(target,task), from=task?.kind==='look'&&!n?Math.max(0,slides.findIndex(s=>s.key&&s.key===task.said)):0;
    show({kind:'scene',task,title:lesson(set.chapter).clips[target-1].en,slides},from);
  }
  const topics=task=>lesson(set.chapter)&&show({kind:'topics',task,title:lesson(set.chapter).title,lead:'Pick a scene. You’ll see it again in pictures.',slides:[]});
  const HELP=/how (does|do|is|should)[^?]*(work|this|exercise|do)|what (do|should|am) i|supposed to|don'?t (understand|get)|stuck|help|example|was (muss|soll) ich|wie geht das|beispiel/i;
  const ANSWER=/\b(answer|solution|solve|lösung|antwort)\b/i;
  function lookup(text,task){
    const open=task&&!task.solved&&how(task);
    if(open&&(ANSWER.test(text)||HELP.test(text))){exercise(task);if(ANSWER.test(text)){deck.lead='I won’t give your answer away. Let’s do one like it together. '+how(task);draw()}return}
    const slides=find(text,task);
    if(slides.length)return show({kind:'find',task,title:`“${text}” in this chapter`,slides});
    if(HELP.test(text))return explain(task);
    show({kind:'topics',task,title:lesson(set.chapter).title,lead:`I can’t find “${text}” in this chapter. Try one German word, or pick a scene.`,slides:[]});
  }
  async function ask(text){
    text=text.trim();if(!text)return;
    const task=source(), guest=LivTutor?.guest;
    if(!guest?.ask)return lookup(text,task);
    const field=box?.querySelector('.lh-note')||box?.querySelector('.lh-lead');if(field)field.textContent='One moment…';
    const mine=++turn;let r=null;
    try{r=await guest.ask(LivTutor.here,text)}catch{}
    if(!r||mine!==turn&&!box?.open)return;
    answer(r,text,task);
  }
  // A tutor answers with {say, boards}. A reply that would give the exercise away is replaced by an example.
  function answer(r,title,task=source()){
    const hidden=secret(task), slides=boards(r.boards||[],task);
    if(LivGuard.leaks(r.say,hidden)){exercise(task);deck.lead='Let’s do one like it together. '+how(task);return draw()}
    show({kind:'tutor',task,title,lead:r.say||'',slides});
  }
  function boards(items,task=source()){
    const L=lesson(set.chapter);
    const list=items.map(x=>{
      if(typeof x!=='string')return {chapter:set.chapter,shot:x.picture&&/\|/.test(x.picture)?x.picture:L?.shots?.[x.picture]?x.picture:null,de:x.german,en:x.english,note:x.note};
      const m=/^c(\d+)s(\d+)$/.exec(x),s=m&&L?.clips[m[1]-1]?.steps[m[2]-1];
      return s?.kind==='say'?{chapter:set.chapter,shot:s.shot,de:s.de,en:s.en,note:safeNote(task,s.with),au:s.au,autoplay:true}:null;
    }).filter(s=>s?.de&&!(task&&!task.solved&&LivGuard.leaks(s.de,secret(task)))).slice(0,6);
    return list.map((s,i)=>({...s,tag:list.length>1?`Board ${i+1} of ${list.length}`:'Board'}));
  }
  const secret=task=>!task||task.solved||!task.answers?.length?null:task.pairs?{answers:[],sentences:[],pairs:task.pairs}:task.sentence?.includes('___')?LivGuard.secretOf(task.sentence,task.answers):{answers:task.answers,sentences:task.line?[bare(task.line)]:[]};

  function click(e){
    if(e.target===box)return box.close();
    const el=e.target.closest('[data-help]');if(!el||el.disabled)return;
    const [act,arg]=el.dataset.help.split(':'),s=deck.slides[at],n=+arg;
    if(act==='close')return box.close();
    if(act==='talk'){box.close();return LivTutor.guest?.talk?.()}
    if(act==='on'){at=Math.min(at+1,deck.slides.length-1);return draw()}
    if(act==='back'){at--;return draw()}
    if(act==='hear')return play(s.au,false,el);
    if(act==='row')return play(s.table[n][3],false,el);
    if(act==='other')return exercise(deck.task,picks+1);
    if(act==='how')return exercise(deck.task);
    if(act==='explain')return explain(deck.task);
    if(act==='topics')return topics(deck.task);
    if(act==='scene')return explain(deck.task,n);
    if(act==='try'||act==='see'){
      const ok=act==='see'?n===s.right:s.opts[n]===s.answer;
      if(ok){at=deck.slides.length-1;return draw()}
      el.classList.add('lh-miss');const clue=deck.slides.length>2&&deck.slides[1].note;
      box.querySelector('.lh-note').innerHTML='Not that one. '+(clue?rich(clue):'Look again.');
    }
  }
  document.addEventListener('click',e=>{const b=e.target.closest('[data-ask-liv]');if(b&&!box?.contains(b)&&set){e.preventDefault();b.dataset.askLiv==='how'?exercise(source()):open()}});
  function open(){
    const task=source();
    if(task?.kind==='home')return topics(task);
    show({kind:'menu',task,title:'Ask '+(LivTutor?.guest?.name||'Liv'),lead:'What would you like to know?',slides:[]});
  }
  const api={
    // Every page says once how it draws and sounds, and what the learner is doing right now.
    setup(options,from){set={...set,...options};source=from||source},
    from(f){source=f},
    // "Ask Liv" is always there. An open exercise also has its own button that asks the first question for the learner.
    button:(css='')=>`<button type="button" class="lh-open ${css}" data-ask-liv>${set?.icon('MessageCircle')??''}Ask Liv</button>`,
    how:(css='')=>`<button type="button" class="lh-open ${css}" data-ask-liv="how">${set?.icon('CircleHelp')??''}How does this work?</button>`,
    sortOf,
    open,lookup:text=>lookup(text,source()),answer,close:()=>box?.open&&box.close(),
    get showing(){return !!box?.open},
    get sounding(){return !audio.paused},
    // for a tutor: what the exercise asks, with a safe example, and never the answer
    get exercise(){
      const task=source();if(!task||!how(task)||task.kind==='look')return null;
      const e=examples(task)[0];
      const shot=e&&(e.shot||e.shots?.[e.right]);
      return {kind:task.kind,task:bare(how(task)),sentence:task.sentence||null,question:task.question||null,choices:task.choices||null,solved:!!task.solved,
        example:e?{german:bare(e.de),english:e.en,picture:shot?picture(e.chapter,shot):null,missing:e.form==='gap'?marks(e.de)[0]:null,...(e.form==='match'&&{fits:bare(e.answer)}),...(e.form==='cases'&&{cases:marks(e.de).map((m,k)=>[m,...e.parts[k].map(bare)])}),clue:e.clue?bare(e.clue):null,why:e.why?bare(e.why):null}:null};
    },
    // only for LivGuard: never send this to a model
    get secret(){return secret(source())},
    // the exercises outside the step lessons connect a tutor with this
    desk:(place,more={})=>({context:()=>({chapter:set.chapter,title:lesson(set.chapter)?.title??null,place,scene:null,step:null}),script:()=>null,
      show:key=>api.board([key]),hint:text=>set.notice?.(text),play(){},slowly(){},next(){},back(){},scene(n){explain(source(),n)},home(){},refresh(){},...more}),
    board:(items,title='Look with Liv')=>{const slides=boards(items);if(slides.length)show({kind:'tutor',task:source(),title,slides});return slides.length},
    test:{examples,gives,beats,scene,find,lines,how,secret,sceneFor},
  };
  return api;
})();
