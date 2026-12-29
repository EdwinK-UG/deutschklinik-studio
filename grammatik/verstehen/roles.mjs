// Optional A1 Verstehen preview. The speaker and the subject are independent.
const names=['Liv','Minka','Luna'];
const forms=['ich','du','sie','wir'];
const endings=['e','st','t','en'];
const ui={
  prompt:['Wer spricht? Tippe auf Liv oder Minka.','Who’s speaking? Tap Liv or Minka.','Qui parle ? Touche Liv ou Minka.','Nani anazungumza? Gusa Liv au Minka.'],
  plays:['Wer spielt?','Who plays?','Qui joue ?','Nani anacheza?'],
  listen:['Satz anhören','Listen','Écouter','Sikiliza'],
  reset:['Ansicht zurücksetzen','Reset view','Recentrer','Rudisha mwonekano'],
  compare:['Mit Lena, Mia und Opa','With Lena, Mia and Opa','Avec Lena, Mia et Opa','Na Lena, Mia na Opa'],
  back:['Mit Liv und Minka','With Liv and Minka','Avec Liv et Minka','Na Liv na Minka'],
  speaker:['spricht','speaks','parle','anazungumza'],
  ich:['A spricht über sich selbst.','A is talking about herself.','A parle d’elle-même.','A anajizungumzia mwenyewe.'],
  du:['A spricht direkt mit B.','A is speaking directly to B.','A parle directement à B.','A anazungumza moja kwa moja na B.'],
  sie:['A spricht mit B über Luna. „Sie“ ist die Hündin mit dem Ball.','A is talking to B about Luna. “Sie” means the dog with the ball.','A parle de Luna à B. « Sie » désigne la chienne avec le ballon.','A anamweleza B kuhusu Luna. “Sie” ni mbwa mwenye mpira.'],
  wir:['A meint sich selbst und B.','A means herself and B together.','A parle d’elle-même et de B.','A anamaanisha yeye pamoja na B.']
};
export function line(speaker,form){
  const i=forms.indexOf(form);
  const player=[speaker,1-speaker,2,3][i];
  const ending=endings[i],role=[0,1,2,0][i];
  const subject=form[0].toUpperCase()+form.slice(1);
  return {speaker,form,player,subject,ending,role,text:subject+' spiel'+ending+' mit dem Ball.'};
}
export function changeSpeaker(cue,who){
  if(cue.speaker===who)return cue;
  // The ball stays with its owner when the point of view changes.
  return line(who,cue.player===3?'wir':cue.player===2?'sie':cue.player===who?'ich':'du');
}
const icon=d=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="'+d+'"/></svg>';
const volume=icon('M11 4 5 9H2v6h3l6 5z M15 8a6 6 0 0 1 0 8 M18 4a11 11 0 0 1 0 16');
const reset=icon('M3 11a9 9 0 1 1 2 7M3 4v7h7');
const mic=icon('M9 10V5a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0M5 10a7 7 0 0 0 14 0M12 17v5M9 22h6');
export function mount(page,lang='de'){
  const panel=page.querySelector('#grs-v .pp-scene');
  const original=panel?.querySelector('.pp-interact');
  if(!original||panel.querySelector('.lv-explain'))return;
  const d=page.ownerDocument,locale=Math.max(0,['de','en','fr','sw'].indexOf(lang));
  const t=key=>ui[key][locale];
  const root=d.createElement('div');
  root.className='lv-explain';
  root.innerHTML=`
    <p class="lv-guide">${t('prompt')}</p>
    <div class="lv-layout">
      <div class="lv-garden">
        <div class="lv-speech" lang="de"><span aria-live="polite" aria-atomic="true"></span>
          <button type="button" class="gr-say" data-say="" aria-label="${t('listen')}">${volume}</button>
        </div>
        <div class="lv-stage">
          <div class="lv-poster" aria-hidden="true"><img src="assets/grammar/roles/lena.webp" alt=""><img src="assets/grammar/a1/tabby.webp" alt=""><img src="assets/grammar/a1/dog.webp" alt=""><img class="lv-ball" src="assets/grammar/a1/ball.webp" alt=""></div>
          <canvas aria-hidden="true"></canvas>
          <div class="lv-cast">${names.map((name,i)=>`<button type="button" aria-label="${name} · ${i===2?'sie':t('speaker')}"><b>${mic}${name}</b><small></small></button>`).join('')}</div>
          <button type="button" class="lv-reset" aria-label="${t('reset')}" hidden>${reset}</button>
        </div>
      </div>
      <div class="lv-notes">
        <div class="lv-tabs" role="group" aria-label="${t('plays')}" lang="de">
          ${forms.map((s,i)=>`<button type="button" data-role="${[0,1,2,0][i]}">${s}</button>`).join('')}
        </div>
        <div class="lv-rule" aria-live="polite" aria-atomic="true">
          <div><b></b><span lang="de"></span></div>
          <p></p>
        </div>
      </div>
    </div>`;
  const q=s=>root.querySelector(s);
  const actors=[...q('.lv-cast').children],tabs=[...q('.lv-tabs').children];
  let cue=line(0,'sie'),scene,disposed=false;
  function show(next){
    cue=next;
    const {speaker,player,subject,form,ending,role,text}=next;
    root.dataset.speaker=speaker;root.dataset.player=player;root.dataset.role=role;
    actors.forEach((el,i)=>{
      const pronoun=i===2?'sie':i===speaker?'ich':'du';
      el.setAttribute('aria-pressed',i===2?form==='sie':i===speaker);
      el.dataset.playing=player===i||(player===3&&i<2);
      el.querySelector('small').textContent=pronoun;
      el.setAttribute('aria-label',names[i]+' · '+pronoun+(i===2?'':' · '+t('speaker')));
    });
    tabs.forEach(el=>el.setAttribute('aria-pressed',el.textContent===form));
    q('.lv-speech span').innerHTML='<strong>'+subject+'</strong> spiel<strong>'+ending+'</strong> mit dem Ball.';
    q('[data-say]').dataset.say=text;
    q('.lv-rule b').textContent=(role+1)+'. Person · '+(form==='wir'?'Plural':'Singular');
    q('.lv-rule span').innerHTML='spiel<strong>'+ending+'</strong>';
    q('.lv-rule p').textContent=t(form).replace(/\b[AB]\b/g,s=>names[s==='A'?speaker:1-speaker]);
    scene?.explain(next);
  }
  root.explanationContext=()=>({
    n:1,level:'A1',title:'Drei Rollen im Gespräch',part:'roles.'+cue.form,
    index:forms.indexOf(cue.form),label:cue.form,caption:cue.text,view:1,
    render:scene?'3d':'2d',selection:names[cue.speaker]+' → '+names[1-cue.speaker]+' · '+cue.form+' = '+(cue.player===3?'Liv + Minka':names[cue.player])
  });
  const cast=q('.lv-cast'),center=q('.lv-reset');
  let rotation=0,drag=null,moved=false;
  cast.onpointerdown=e=>{
    if(!e.isPrimary||!scene)return;
    moved=false;drag={x:e.clientX,angle:rotation};
    e.target.closest('button')?.setPointerCapture(e.pointerId);
  };
  cast.onpointermove=e=>{
    if(!drag||!e.isPrimary)return;
    const dx=e.clientX-drag.x;
    if(!moved&&Math.abs(dx)<8)return;
    moved=true;center.hidden=false;
    rotation=Math.max(-.43,Math.min(.43,drag.angle-dx*.007));scene?.move(rotation);
  };
  cast.onpointerup=cast.onpointercancel=()=>{drag=null;};
  center.onclick=()=>{rotation=0;center.hidden=true;scene?.move(0);};
  actors.forEach((el,i)=>el.onclick=e=>{
    if(e.detail&&moved)return;
    show(i===2?line(cue.speaker,'sie'):changeSpeaker(cue,i));
  });
  tabs.forEach((el,i)=>el.onclick=()=>show(line(cue.speaker,forms[i])));
  show(cue);
  const compare=d.createElement('button');
  compare.type='button';compare.className='lv-compare';compare.textContent=t('compare');
  compare.onclick=()=>{
    root.hidden=!root.hidden;original.hidden=!root.hidden;
    panel.classList.toggle('lv-open',!root.hidden);
    compare.textContent=t(root.hidden?'back':'compare');
    panel.scrollIntoView({block:'start'});
  };
  original.before(root);original.hidden=true;panel.append(compare);panel.classList.add('lv-open');
  function fallback(){
    scene?.dispose();scene=null;
    root.classList.remove('lv-ready');center.hidden=true;
  }
  const near=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting||disposed)return;
    near.disconnect();
    Promise.all([import('../ueben/figures.mjs'),import('./ball.mjs')])
      .then(([figures,ball])=>disposed?null:figures.renderActors(q('canvas'),fallback,ball.playground))
      .then(actors=>{
        if(disposed){actors?.dispose();return;}
        scene=actors;scene.explain(cue);root.classList.add('lv-ready');
      }).catch(fallback);
  },{rootMargin:'270px'});
  near.observe(root);
  const watch=new MutationObserver(()=>{
    if(page.isConnected&&root.isConnected)return;
    watch.disconnect();near.disconnect();disposed=true;fallback();
  });
  watch.observe(d.body,{childList:true,subtree:true});
  return {host:root};
}
