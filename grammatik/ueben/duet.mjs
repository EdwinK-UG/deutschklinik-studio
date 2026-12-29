// Short, optional A1 warm-up. It never reads or writes a graded answer.
const pronouns=['Ich','Du','Wir','Sie'];
const actors=['Liv','Minka'];
const examples=[
  ['stellt sich vor', ['heiße Liv.','heiße Minka.'],0,'Die Sprecherin meint sich selbst.'],
  ['spricht mit', ['bist meine Katze.','bist meine Freundin.'],1,'Sie spricht die andere direkt an.'],
  ['erzählt von beiden', ['spielen zusammen.','wohnen zusammen.'],2,'Die Sprecherin und die andere sind eine Gruppe.'],
  ['erzählt von', ['heißt Minka.','heißt Liv.'],3,'Sie spricht über die andere.']
];
const speakerIcon='<svg viewBox="0 0 24 24" width="19" height="19" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="M11 4 5 9H2v6h3l6 5z M15 8a6 6 0 0 1 0 8 M18 4a11 11 0 0 1 0 16"/></svg>';
export function duet(root) {
  root.classList.add('duet');
  root.lang='de';
  root.innerHTML=`
    <div class="du-head"><div><small>Personalpronomen</small><h3>Wer spricht?</h3></div><b class="du-step"></b></div>
    <div class="du-park">
      <div class="du-poster"><img src="assets/grammar/roles/lena.webp" alt=""><img src="assets/grammar/a1/tabby.webp" alt=""></div>
      <canvas aria-hidden="true"></canvas>
      <div class="du-pair">${actors.map(name=>'<button type="button" aria-label="'+name+' spricht"><b>'+name+'</b></button>').join('')}</div>
      <span class="du-mode" role="status">3D lädt …</span>
      <button type="button" class="du-center" title="Ansicht zurücksetzen" aria-label="Ansicht zurücksetzen" hidden>↺</button>
    </div>
    <p class="du-tip">Tippe auf Liv oder Minka.<span hidden> Ziehe zum Drehen.</span></p>
    <div class="du-ex" aria-live="polite" aria-atomic="true">
      <strong></strong><div class="du-sentence"><span></span><button class="du-sound" type="button" aria-label="Satz anhören" hidden>${speakerIcon}</button></div>
    </div>
    <div class="du-opts">${pronouns.map(x=>'<button type="button">'+x+'</button>').join('')}</div>
    <div class="du-foot"><span role="status"></span><button type="button" class="du-reveal" hidden>Lösung zeigen</button><button type="button" class="du-next" hidden></button></div>`;
  const q=s=>root.querySelector(s);
  const pair=[...q('.du-pair').children],choices=[...q('.du-opts').children];
  const canvas=q('canvas'),reset=q('.du-center'),next=q('.du-next'),sound=q('.du-sound');
  const reveal=q('.du-reveal');
  let index=0,who=0,solved=false,revealed=false,scene,disposed=false,rotation=0,gesture,blockClick=false;
  function draw(){
    const [what,lines,key]=examples[index];
    const name=actors[who];
    for(const [i,el] of pair.entries())el.setAttribute('aria-pressed',i===who);
    q('.du-step').textContent=(index+1)+' / '+examples.length;
    q('.du-ex strong').textContent=name+' '+what+([1,3].includes(index)?' '+actors[1-who]:'')+'.';
    q('.du-sentence span').innerHTML='<b>'+(solved?pronouns[key]:'…')+'</b> '+lines[who];
    sound.hidden=!solved;next.hidden=!solved;reveal.hidden=true;
    next.textContent=index===examples.length-1?'Noch einmal ↺':'Weiter →';
    for(const [i,el] of choices.entries()){
      el.dataset.mark=solved&&i===key?'ok':'';
      el.setAttribute('aria-disabled',solved);
    }
    q('.du-foot span').textContent=solved?(revealed?'Lösung · ':'Richtig! ')+examples[index][3]:'';
  }
  function select(i){
    if(blockClick)return;
    if(who!==i){solved=false;revealed=false;}
    who=i;draw();scene?.pose(who);
  }
  pair.forEach((el,i)=>el.onclick=()=>select(i));
  choices.forEach((el,i)=>el.onclick=()=>{
    if(solved)return;
    solved=i===examples[index][2];
    draw();
    if(!solved){reveal.hidden=false;el.dataset.mark='no';q('.du-foot span').textContent='Versuch es noch einmal. '+examples[index][3];}
    scene?.pose(who,solved?'ok':'again');
  });
  reveal.onclick=()=>{
    revealed=true;solved=true;draw();
    next.focus({preventScroll:true});
  };
  next.onclick=()=>{
    index=(index+1)%examples.length;solved=false;revealed=false;draw();scene?.pose(who);
    choices[0].focus({preventScroll:true});
  };
  if(!('speechSynthesis' in window))sound.remove();
  else sound.onclick=()=>{
    const line=new SpeechSynthesisUtterance(pronouns[examples[index][2]]+' '+examples[index][1][who]);
    line.lang='de-DE';line.rate=.9;speechSynthesis.speak(line);
  };
  function center(){rotation=0;scene?.move(0);reset.hidden=true;}
  reset.onclick=center;
  const pairBox=q('.du-pair');
  pairBox.onpointerdown=e=>{
    if(!scene||!e.isPrimary)return;
    blockClick=false;
    gesture={x:e.clientX,angle:rotation};
    e.target.closest('button')?.setPointerCapture(e.pointerId);
  };
  pairBox.onpointermove=e=>{
    if(!gesture||!e.isPrimary)return;
    const dx=e.clientX-gesture.x;
    if(Math.abs(dx)<6&&!blockClick)return;
    blockClick=true;reset.hidden=false;
    rotation=Math.max(-.95,Math.min(.95,gesture.angle-dx*.008));scene?.move(rotation);
  };
  pairBox.onpointerup=pairBox.onpointercancel=()=>{gesture=null;setTimeout(()=>blockClick=false,0);};
  draw();
  function fallback(){
    scene?.dispose();scene=null;root.classList.remove('du-ready');
    q('.du-mode').textContent='2D';q('.du-tip span').hidden=true;reset.hidden=true;
  }
  import('./figures.mjs').then(mod=>mod.renderActors(canvas,fallback)).then(s=>{
    if(disposed){s.dispose();return;}
    scene=s;scene.pose(who,solved?'ok':'');q('.du-mode').textContent='3D';
    root.classList.add('du-ready');q('.du-tip span').hidden=false;
  }).catch(fallback);
  return ()=>{disposed=true;scene?.dispose();};
}
