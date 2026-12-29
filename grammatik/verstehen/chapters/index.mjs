import {diagram,reading} from './diagrams.mjs';
import {lessons} from './lessons.mjs';
import {illustrate,usesLiv} from './garden.mjs';

const ui=[
  ['Voriges Beispiel','Nächstes Beispiel','Vergleichen','Umformen','Zurück'],
  ['Previous example','Next example','Compare','Transform','Go back'],
  ['Exemple précédent','Exemple suivant','Comparer','Transformer','Retour'],
  ['Mfano uliopita','Mfano unaofuata','Linganisha','Badilisha','Rudi']
];

export function mount(host,{state,lang,select,report,signal}){
  const plan=lessons[state.n];
  if(!plan||signal.aborted)return;
  const [kind,action,undo,why]=plan;
  const doc=host.ownerDocument, win=doc.defaultView;
  const [prev,next,compare,forward,back]=ui[['de','en','fr','sw'].indexOf(lang)]||ui[0];
  const css=new URL('./garden.css',import.meta.url);
  host.innerHTML=`
    <link rel="stylesheet" href="${css.href}">
    <div class="orchard">
      <div class="picker">
        <button type="button" aria-label="${prev}">‹</button>
        <b lang="de"></b>
        <button type="button" aria-label="${next}">›</button>
      </div>
      <button class="change" type="button">
        <span class="picture"><span class="drawing" aria-hidden="true"></span><canvas aria-hidden="true"></canvas><span class="portraits" aria-hidden="true"></span><span class="board" lang="de"></span></span>
        <span class="cast" lang="de"></span>
        <span class="groups" lang="de"></span>
        <span class="action"></span>
      </button>
      <div class="degree" lang="de"></div>
      <div class="words" aria-live="polite" aria-atomic="true" lang="de"></div>
    </div>
    <div class="reason" lang="de"></div>
    <div class="views"><button type="button" lang="de"></button><button type="button" lang="de"></button><button type="button">${compare}</button></div>`;
  const q=s=>host.querySelector(s);
  const picture=q('.picture'), change=q('.change');
  let canvas=q('canvas');
  const rack=q('.board'),words=q('.words'),groups=q('.groups'),reason=q('.reason');
  const views=[...host.querySelectorAll('.views button')];
  change.dataset.kind=kind;
  change.dataset.chapter=state.n;
  let current=state,scene,observer,loading=false,dead=false,failed=false,near=false,details;
  function choose(index,view){
    if(!dead&&!current.practising)select({index,view});
  }
  const degree=q('.degree');
  if(kind==='certainty'){
    for(const [i,label] of (state.n===131?['Vielleicht','Wahrscheinlich','Fast sicher']:['Denkbar','Wahrscheinlich','Nahezu sicher']).entries()){
      const b=span(label,'button');b.type='button';
      b.onclick=()=>choose(i,current.view===0?1:current.view);
      degree.append(b);
    }
  }else degree.hidden=true;
  const step=delta=>choose((current.index+delta+current.count)%current.count,current.view);
  q('.picker button').onclick=()=>step(-1);
  q('.picker button:last-child').onclick=()=>step(1);
  change.onclick=()=>choose(current.index,current.view===1?0:1);
  views.forEach((b,i)=>b.onclick=()=>choose(current.index,i));
  function log(){
    if(!dead&&details)report({...details,render:scene?'3d':'2d'});
  }
  function release(){
    picture.classList.remove('ready');
    if(scene){
      scene.dispose();scene=null;
      // A released renderer can have a lost context. Start the next
      // intersection with a fresh canvas, keeping the controls intact.
      if(!dead&&!failed){
        const next=canvas.cloneNode(false);
        canvas.replaceWith(next);canvas=next;
      }
    }
  }
  function fallback(){
    if(dead||failed)return;
    failed=true;release();log();
  }
  async function load(){
    if(dead||failed||loading||scene||!near||current.practising)return;
    loading=true;
    try{
      const {create}=await import('./stage.mjs');
      if(dead||!near||current.practising)return;
      // The shared renderer installs its loss listener only once the
      // model is ready. Also cover context loss during that await.
      const loadingCanvas=canvas;
      const earlyLoss=()=>fallback();
      loadingCanvas.addEventListener('webglcontextlost',earlyLoss,{signal});
      let made;
      try{
        made=await create(loadingCanvas,usesLiv(current.n)?'actors':kind,fallback);
      }finally{
        loadingCanvas.removeEventListener('webglcontextlost',earlyLoss);
      }
      if(dead||failed||!near||current.practising){made.dispose();return;}
      scene=made;
      scene.explain(current);
      picture.classList.add('ready');log();
    }catch{fallback();}
    finally{loading=false;}
  }
  if(win.IntersectionObserver){
    observer=new win.IntersectionObserver(([entry])=>{
      near=entry.isIntersecting;
      if(near)load();else {release();log();}
    },{rootMargin:'120px'});
    observer.observe(host);
  }
  function span(text,tag='span'){
    const el=doc.createElement(tag);el.textContent=text;return el;
  }
  function update(s){
    if(dead)return;
    const board=!s.practising&&diagram(s,plan);
    current={...s,board};
    words.replaceChildren();groups.replaceChildren();rack.replaceChildren();
    q('.orchard').hidden=reason.hidden=q('.views').hidden=s.practising;
    if(s.practising){
      reason.textContent=q('.cast').textContent=q('.picker b').textContent='';
      q('.drawing').replaceChildren();q('.portraits').replaceChildren();
      release();details={part:kind+'.practice',caption:'',selection:''};log();return;
    }
    const row=plan[4+s.index];
    for(const [i,b] of [...degree.children].entries())b.setAttribute('aria-pressed',i===s.index);
    change.classList.toggle('lesson-board',!!board);
    rack.classList.toggle('joined',!!board?.slots);
    if(board){
      for(const [j,part] of board.parts.entries()){
        const tag=span(part);
        tag.dataset.selected=board.active[j];
        if(board.slots)tag.style.flex=board.slots[j].width+' 1 0%';
        rack.append(tag);
      }
    }
    groups.hidden=!!board&&s.view!==2;
    q('.picker b').textContent=(s.index+1)+' / '+s.count+'  ·  '+s.label;
    const german=lang==='de'||!lang;
    const label=s.view===1?(german?undo.replace('{first}',s.first):back):(german?action:forward);
    q('.action').textContent=(s.view===1?'↶ ':'→ ')+label;
    const note=!board&&s.view&&reading(s);
    reason.textContent=(note?note+' · ':'')+[row[2],why].filter(Boolean).join(' ');
    views[0].textContent=s.first;views[1].textContent=s.second;
    views.forEach((b,i)=>b.setAttribute('aria-pressed',i===s.view));
    const sides=s.view===2?[0,1]:[s.view];
    for(const side of sides){
      const line=span(''),chain=span('');
      chain.dataset.side=side;
      if(!board||s.view===2&&side===0){
        for(const piece of row[side].split('|'))chain.append(span(piece));
        groups.append(chain);
      }
      const raw=side?s.target:s.source;
      for(const token of raw.split(/(\[[^\]]+\]|~[^~]+~)/g)){
        line.append(span(token.replace(/[~[\]]/g,''),token.startsWith('[')?'strong':token.startsWith('~')?'em':'span'));
      }
      const plain=side?s.after:s.before;
      if(line.textContent!==plain)line.textContent=plain;
      words.append(line);
    }
    const names=illustrate(q('.drawing'),q('.portraits'),current);
    q('.cast').replaceChildren(...names.map(x=>span(x)));
    picture.hidden=!names.length;
    if(board){
      if(s.view===2)change.insertBefore(groups,picture);
      else change.insertBefore(groups,q('.action'));
      rack.style.setProperty('--rows',board.parts.length);
    }
    const side=s.view===2?'compare':kind==='place'?['location','destination'][s.view]:['source','result'][s.view];
    const selection=kind==='place'
      ?['Minka',s.label,['Ort','Ziel','Vergleich'][s.view],row[s.view?1:0].split('|').at(-1)]
      :[s.label,...row[s.view?1:0].split('|')];
    details={part:kind+'.'+side,caption:[...words.children].map(x=>x.textContent).join('\n'),
      selection:selection.join(' · ')};
    if(scene){try{scene.explain(current);}catch{fallback();}}
    log();load();
  }
  function dispose(){
    if(dead)return;
    dead=true;observer?.disconnect();release();
    signal.removeEventListener('abort',dispose);
    for(const b of host.querySelectorAll('button'))b.onclick=null;
    host.replaceChildren();
  }
  signal.addEventListener('abort',dispose,{once:true});
  return {update,dispose};
}
