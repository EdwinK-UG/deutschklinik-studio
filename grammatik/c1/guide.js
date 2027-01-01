// One route per concept or exercise. Keep the chapter player, signed audio, Liv
// access checks and course grading in their existing owners.
(() => {
'use strict';

const noBonus = new Set([414,415,417,419,429,432,440,445,467,483]);
function sequence(n, exercises, en) {
  const points = window.C1Concepts[n];
  const other = new Set(exercises.filter(x=>x.graded!==false).map(x=>x.id));
  const scenes = [{title:en?'Opening scene':'Einstieg', tasks:[]}];
  for (const [title, question, ids, hint] of points) {
    scenes.push({title, question, hint, tasks:ids.filter(id=>other.delete(id))});
  }
  const review = en ? ['Common mistakes','Memory aid','Summary'] : ['Typische Fehler','Merkhilfe','Zusammenfassung'];
  if (!noBonus.has(n)) review.push(en?'Bonus tip':'Zusatztipp');
  for (const title of review) scenes.push({title,tasks:[]});
  scenes.push({title:en?'Further practice':'Weiterüben',tasks:[...other]});
  return scenes;
}

function clipSource(n) {
  const prefix = 'k'+n+([439,482].includes(n)?'b':'');
  return prefix+(n===413?'-film':'-en-long')+'|data|-';
}

// Use one act of a scene file, as in A1. Never shorten the signed chapter's
// cached manifest. The timeline players keep absolute times for illustration.
function forFrame(audio,n,index) {
  const key = clipSource(n);
  if (!audio?.[key]?.say) throw Error('Missing film');
  const film = JSON.parse(audio[key].say);
  if (!film.acts) {
    const parts = film.sections || film.titleList || film.film?.sect;
    if(film.id!==n || !parts?.[index])throw Error('Missing section');
    return audio;
  }
  const act=film.acts[index];
  if (!act) throw Error('Missing act');
  const data={...film,acts:[act],start:{title:act.name,text:''}};
  return {...audio,[key]:{...audio[key],say:JSON.stringify(data)}};
}

function play({holder, film, n, index, title, signal, onEnd, audio, onPlay, failText, retryText, ready}) {
  const frame=document.createElement('iframe');
  frame.title=title;
  frame.allow='fullscreen; autoplay';
  frame.src=film+(film.includes('?')?'&':'?')+'hero=1&lang=en';
  frame.referrerPolicy='no-referrer';
  const current=()=>!signal.aborted && frame.isConnected;
  const timeout=setTimeout(failed,45000);
  function failed(){
    clearTimeout(timeout);
    if(current()){
      const retry=document.createElement('button');
      retry.type='button';
      retry.className='btn sm';
      retry.textContent=retryText;
      retry.onclick=()=>location.reload();
      holder.replaceChildren(failText+' ',retry);
    }
  }
  function loaded(){
    if(!current()) return;
    clearTimeout(timeout);
    frame.contentDocument?.addEventListener('pointerdown',onPlay,{capture:true,signal});
    frame.contentDocument?.addEventListener('keydown',onPlay,{capture:true,signal});
    ready(frame);
  }
  frame.dkClip={index,ready:loaded,failed,done(){if(current())onEnd();}};
  signal.addEventListener('abort',()=>{
    clearTimeout(timeout);
    if(frame.classList.contains('werk-max'))document.documentElement.style.overflow='';
    frame.remove();
  },{once:true});
  window.addEventListener('message',async event=>{
    if (!current() || event.source!==frame.contentWindow || event.origin!==location.origin) return;
    const message=event.data;
    if(message?.type==='werkstatt-max'){
      frame.classList.toggle('werk-max',!!message.on);
      document.documentElement.style.overflow=message.on?'hidden':'';
    }
    if(message?.type==='werkstatt-height' && Number.isFinite(message.h) && message.h>140)
      frame.style.height=Math.min(1250,Math.ceil(message.h))+'px';
    if(message?.type!=='werkstatt-ready')return;
    try {
      const selected=forFrame(await audio(),n,index);
      if (!current() || event.source!==frame.contentWindow) return;
      event.source.postMessage({type:'werkstatt-audio',audio:selected},location.origin);
      const api=event.source.__szene;
      if(!api)return;
      if(!await api.ready)throw Error('Player unavailable');
      if(!current())return;
      const {S,B}=api;
      for(const id of ['goTry','try','prev','next','dots']) B.$(id).style.display='none';
      B.$('goWatch').textContent='▶ Play clip';
      const sub=B.$('start').querySelector('p');
      if(sub)sub.textContent=title;
      S.onEnd=()=>{
        if(!current())return;
        S.scene=0;
        B.$('play').textContent='▶';
        B.$('play').setAttribute('aria-label','Replay');
        onEnd();
      };
      loaded();
    }catch{ failed(); }
  },{signal});
  holder.replaceChildren(frame);
  return ()=>{if(current())frame.contentWindow?.postMessage({type:'werkstatt-pause'},location.origin);};
}

let garden;
function loadGarden(){
  return garden??=new Promise((resolve,reject)=>{
    window.LIVMODEL=new URL(window.DK_LIV_MODEL || 'grammatik/liv/liv.vrm',document.baseURI).href;
    const script=document.createElement('script');
    script.src='grammatik/mit-liv/liv/garden.js';
    script.onload=()=>resolve(Garden);
    script.onerror=()=>{garden=null;reject(Error('Liv portrait unavailable'));};
    document.head.append(script);
  });
}

const plain=s=>String(s||'').replace(/\{\w+:([^}]*)\}/g,'$1').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();
function lessonContext(c,scenes,index,exercise) {
  // Use only teaching material, never the learner's inputs, multiple-choice
  // keys, exercise solutions, grades, profile, or signed media addresses.
  const summary=plain(c.intro).slice(0,340);
  const examples=(c.examples||[]).filter(x=>typeof x==='string').map(x=>plain(x).slice(0,115)).slice(0,3);
  const title='C1 · '+plain(c.title);
  const prompt=scenes[index].title;
  const task=exercise?plain(exercise.title).slice(0,55):'';
  const rule=scenes[index].hint||summary||prompt;
  const focus=('C1 · '+prompt+' · '+(exercise?'Übung „'+task+'“. Gib nur einen Hinweis mit einem neuen Beispiel. ':'Erkläre die feinen Unterschiede auf Deutsch. ')+title).slice(0,229);
  const clips=scenes.map((s,i)=>({
    en:s.title,de:s.title,
    steps:[{kind:'keep',rule:i===index?rule:s.title,rows:i===index?examples.map(x=>[x]):[[s.title]]}]
  }));
  const rows=scenes.map((s,i)=>[title.slice(0,60),s.title,[],i===index?[rule,...examples].join(' '):s.title,'scene']);
  return {title,focus,steps:{title,clips},rows};
}

function attachTutor({root,c,scenes,index,exercise,signal,config,pause,secret,notice}) {
  const trigger=root.querySelector('.lh-talk');
  let panel, loading;
  async function connect(){
    const [voice,service]=await Promise.all([config(), import('../mit-liv/live-call.mjs?v=17')]);
    if(signal.aborted)return;
    if(!voice)throw Error('Voice unavailable');
    const {title,focus,steps,rows}=lessonContext(c,scenes,index,exercise);
    const tutor={
      lesson:()=>({cards:new Map(),rows}),
      leaks:text=>window.LivGuard?.leaks(text,secret())??false
    };
    panel=service.install(voice,{
      root,title,signal,notice,pause,garden:loadGarden,tutor,
      example:()=>focus,
      boards:()=>({chapter:c.n,steps})
    });
    panel.show();
  }
  trigger.onclick=()=>{
    pause();
    if(panel){panel.show();return;}
    if(loading)return;
    trigger.disabled=true;
    loading=connect().catch(()=>notice('Liv could not connect. Try again or continue the lesson.'))
      .finally(()=>{loading=null;trigger.disabled=false;});
  };
  return ()=>panel?.stop();
}

function mount(o) {
  const {view,c,anchor,chapter,en,H,icon,home,renderExercise,film,voice,audio,ready,passed,secret}=o;
  const T=(a,b)=>en?a:b;
  const controller=new AbortController(),{signal}=controller;
  const scenes=sequence(c.n,c.exercises,en);
  const base='#/g/'+c.n, clip=i=>base+'/learn-clip-'+i, task=id=>base+'/learn-try-'+id;
  const exs=c.exercises.filter(x=>x.graded!==false);
  const selected=exs.find(x=>'learn-'+x.id===anchor || 'learn-try-'+x.id===anchor);
  const pos=selected?scenes.findIndex(s=>s.tasks.includes(selected.id)):Number(/^learn-clip-(\d+)$/.exec(anchor)?.[1]||0);
  const i=scenes[pos]?pos:0, scene=scenes[i], total=scenes.length;
  const adjacent=delta=>scenes[i+delta]?clip(i+delta):home;
  const j=scene.tasks.indexOf(selected?.id);
  const nextTask=scene.tasks[j+1];
  const standalone=selected && anchor==='learn-'+selected.id;
  const consecutive=standalone && exs[exs.indexOf(selected)+1];
  const next=consecutive?base+'/learn-'+consecutive.id:nextTask?task(nextTask):adjacent(1);
  const prev=j>0?task(scene.tasks[j-1]):selected?clip(i):adjacent(-1);
  const heading=T('Chapter','Kapitel')+' '+chapter;
  const button=(url,text,attr='')=>`<a class="btn sm" href="${url}" ${attr}>${text}</a>`;
  const caption=selected?T('Exercise','Übung')+' '+(exs.indexOf(selected)+1)+' / '+exs.length:T('Clip','Clip')+' '+(i+1)+' / '+total;
  const nextText=next===home?T('Back to Today','Zur Startseite'):consecutive||nextTask?
    (selected?T('Next exercise','Nächste Übung'):T('Practice','Üben')):T('Next clip','Nächster Clip');
  view.innerHTML=`<article class="gr-ch focused-lesson c1-guide">
    <div class="cg-tools">
      ${button(home,icon('arrow-left')+T('Today','Heute'))}
      <button class="btn sm" type="button" data-sections>${icon('layers')} ${T('All sections','Alle Abschnitte')}</button>
      <button class="btn sm lh-talk" type="button"><img src="assets/journey/liv.webp" alt="">${T('Ask Liv','Liv fragen')}</button>
    </div>
    <div class="cg-head"><p>C1 · ${heading} · ${caption}</p><h1 lang="de">${H(i?scene.title:c.title)}</h1>
    <div class="cg-rail">${scenes.map((s,k)=>`<a aria-label="${k+1}. ${H(s.title)}" title="${H(s.title)}" href="${clip(k)}" ${k===i?'aria-current="step"':''} class="${s.tasks.length&&s.tasks.every(passed)?'complete':''}"></a>`).join('')}</div></div>
    <p data-status role="status"></p>
    ${selected?`<section id="grs-u" lang="de"></section>`:`<div class="cg-stage"></div><div class="cg-check"></div>`}
    <div class="cg-nav">
      ${i||selected?button(prev,icon('arrow-left')+T('Back','Zurück')):'<span></span>'}
      <a class="btn primary" data-focus-next href="${next}">${nextText} ${icon('arrow-right')}</a>
    </div>
    <div class="cg-links">${selected?button(clip(i),icon('play')+T('Watch this clip','Clip ansehen')):''}
      ${button(base,icon('book-open')+T('Full chapter & film','Kapitel und Film'))}
      <a href="${base}/lesen">${T('Read','Lesen')}</a><a href="${base}/hoeren">${T('Listen','Hören')}</a>
    </div>
    <dialog class="cg-dialog" aria-labelledby="cg-title">
      <div class="cg-tools"><h2 id="cg-title">${T('All sections','Alle Abschnitte')}</h2><button type="button" class="btn sm" data-close>${T('Close','Schließen')}</button></div>
      <label>${T('Jump to a chapter','Kapitel wählen')}<select class="input" data-chapter>
        ${o.chapters.map(x=>`<option value="${x.n}" ${x.n===c.n?'selected':''}>${x.no} · ${H(x.title)}</option>`).join('')}
      </select></label>
      <div class="cg-list">${scenes.map((s,k)=>`<div>
        <a class="cg-clip" href="${clip(k)}" ${k===i?'aria-current="step"':''}><b>${k+1}</b><span>${H(s.title)}</span>${icon('play')}</a>
        ${s.tasks.map(id=>`<a href="${task(id)}" class="cg-task">${icon(passed(id)?'circle-check':'pencil')} ${H(exs.find(x=>x.id===id).title)}</a>`).join('')}
      </div>`).join('')}</div>
    </dialog>
  </article>`;
  const root=view.querySelector('.c1-guide'), $=sel=>root.querySelector(sel);
  const dialog=$('dialog');
  const close=()=>dialog.close?dialog.close():dialog.removeAttribute('open');
  $('[data-close]').onclick=close;
  dialog.onclick=e=>{if(e.target===dialog||e.target.closest('a'))close();};
  $('[data-chapter]').onchange=e=>{
    const n=Number(e.target.value);
    if(o.chapters.some(x=>x.n===n))location.hash='#/g/'+n+'/learn';
  };
  let pause=()=>{}, stopTalk=()=>{}, answered=false, key=null;
  const notice=t=>{$('[data-status]').textContent=t;};
  $('[data-sections]').onclick=()=>{
    pause();
    if(dialog.showModal)dialog.showModal();else dialog.setAttribute('open','');
  };
  if(selected)renderExercise(selected,$('#grs-u'));
  else {
    const check=$('.cg-check');
    if(scene.question){
      const [prefix,correct,other,suffix]=scene.question.split(/\[([^/\]]+)\/([^\]]+)\]/);
      key=window.LivGuard.secretOf(prefix+'___'+suffix,[correct]);
      const options=Math.random()<0.5?[other,correct]:[correct,other];
      check.innerHTML=`<details><summary>${T('Try it yourself','Jetzt ausprobieren')} ${icon('chevron-down')}</summary>
        <div lang="de"><p>${H(prefix)}<strong> … </strong>${H(suffix)}</p>
        <div class="cg-options">${options.map((x,k)=>`<button class="btn" type="button" data-choice="${k}">${H(x)}</button>`).join('')}</div>
        <p class="cg-result" aria-live="polite"></p></div></details>`;
      check.onclick=e=>{
        const btn=e.target.closest('[data-choice]');
        if(!btn||answered)return;
        pause();
        answered=options[Number(btn.dataset.choice)]===correct;
        btn.classList.add(answered?'cg-ok':'cg-miss');
        btn.disabled=true;
        $('.cg-result').textContent=(answered?'Richtig. '+prefix+correct+suffix+' ':'Versuch es noch einmal. ')+scene.hint;
        if(answered)for(const b of root.querySelectorAll('[data-choice]'))b.disabled=true;
      };
    }
    pause=play({holder:$('.cg-stage'),n:c.n,index:i,film,audio,signal,ready,title:scene.title,
      onPlay:()=>stopTalk(),retryText:T('Retry','Erneut versuchen'),failText:T('This clip is unavailable. You can still practice or open the full chapter.','Dieser Clip ist nicht verfügbar. Du kannst weiterüben oder das ganze Kapitel öffnen.'),
      onEnd(){
        if($('details'))$('details').open=true;
        else notice(T('Clip complete. Continue when you’re ready.','Clip beendet. Weiter, wenn du bereit bist.'));
      }
    });
  }
  stopTalk=attachTutor({root,c,scenes,index:i,exercise:selected,signal,config:voice,pause,notice,
    secret:()=>selected?secret(selected):answered?null:key});
  return {dispose:()=>controller.abort()};
}
window.C1Guide={sequence,forFrame,mount,lessonContext};
})();
