// A different view of the existing exercise fields. Only the lesson grades,
// stores progress, reveals solutions, regenerates items or changes rounds.
const labels={
  checkOne:'Prüfen|Check|Vérifier|Kagua',
  revealOne:'Lösung zeigen|Show answer|Voir la réponse|Onyesha jibu',
  hideOne:'Lösung ausblenden|Hide answer|Masquer la réponse|Ficha jibu',
  kept:'Deine eigene Antwort zählt. Mit „Neu“ startest du die Runde neu.|Your own answer counts. Reset to restart the round.|Ta réponse compte. Recommence la série pour réessayer.|Jibu lako ndilo linalohesabiwa. Anza raundi upya ili ujaribu tena.',
  correct:'Richtig!|Correct!|Bravo !|Sahihi!',
  again:'Noch nicht richtig|Not quite yet|Pas encore juste|Bado si sahihi',
  caseTip:'Richtig! Achte auf die Großschreibung.|Correct! Check the capital letters.|Correct ! Vérifie les majuscules.|Sahihi! Angalia herufi kubwa.',
  grade:'Runde prüfen|Check round|Vérifier la série|Kagua raundi',
  answers:'Alle Lösungen|All answers|Toutes les réponses|Majibu yote',
  task:'Aufgabe|Item|Question|Swali',
  all:'Alle|All|Tout|Yote', one:'Einzeln|One at a time|Une à une|Moja moja',
  next:'Weiter|Next|Suite|Endelea',back:'Zurück|Back|Retour|Rudi',
  review:'Übersicht|Review|Aperçu|Kagua',
  done:'bearbeitet|answered|traitées|yamejibiwa',
  example:'Beispiel|Example|Exemple|Mfano',
  reveal:'Aufdecken|Reveal|Révéler|Onyesha',another:'Weiteres Beispiel|Another example|Autre exemple|Mfano mwingine',
  listen:'Anhören|Listen|Écouter|Sikiliza',
  gap:'Lücke|Gap|Trou|Nafasi',
  clear:'Löschen|Clear|Effacer|Futa',
  word:'Wort antippen oder selbst schreiben|Tap a word or type your own|Touche un mot ou écris ta réponse|Gusa neno au uandike',
  firstOpen:'Nächste Lücke|Next blank|Trou suivant|Nafasi inayofuata',
  undo:'Zurücknehmen|Undo|Annuler|Tendua',
  chosen:'ausgewählt|selected|choix|yamechaguliwa',
  open:'Noch offen|Still open|À compléter|Bado wazi',
  confirm:'Prüfen bewertet die ganze Runde.|Check grades the entire round.|La vérification porte sur toute la série.|Maswali yote ya raundi yatakaguliwa.',
  mark:'Fall wählen, dann die Wörter antippen.|Pick a case and tap the words.|Choisis un cas et touche les mots.|Chagua hali kisha gusa maneno.',
  sample:'Mit Liv und Minka üben|Practise with Liv and Minka|Avec Liv et Minka|Jizoeze na Liv na Minka'
};
const find=(el,s)=>el.querySelector(s);
const list=(el,s)=>[...el.querySelectorAll(s)];
function add(parent,tag,cls,text){
  const el=parent.ownerDocument.createElement(tag);
  el.className=cls;
  if(text!=null)el.textContent=text;
  parent.append(el);
  return el;
}
function button(parent,text,action,cls='up-key'){
  const el=add(parent,'button',cls,text);
  el.type='button';el.onclick=action;
  return el;
}
function pressed(el,state){el.setAttribute('aria-pressed',String(state));}
function changed(field){
  field.dispatchEvent(new field.ownerDocument.defaultView.Event('input',{bubbles:true}));
}
const fields=row=>list(row,'.gr-fill,.gr-tl input,.gr-tl textarea');
const cases={n:'Nominativ',d:'Dativ',a:'Akkusativ'};

function picture(parent,ids,ctx,onTap){
  const box=onTap?button(parent,'',onTap,'up-art'):add(parent,'span','up-art');
  if(onTap){
    box.setAttribute('aria-label',ctx.t('example'));
    box.title=ctx.t('example');
  }else box.setAttribute('aria-hidden','true');
  for(const id of ids.split('+')){
    const img=add(box,'img','');
    img.alt='';img.decoding='async';
    img.onerror=()=>{img.remove();if(!box.childElementCount)box.hidden=true;};
    img.src=ctx.imagePath(id);
    if(id.startsWith('@'))box.classList.add('up-landscape');
  }
  return box;
}

// An illustrated example on demand, using the same contrasts as Verstehen.
function hintPanel(root,ctx){
  const {examples,t}=ctx;
  let pos=0,revealed=false;
  function draw(){
    const [art,source,target]=examples[pos];
    root.replaceChildren();
    picture(root,art,ctx);
    const body=add(root,'div','up-demo');
    body.lang='de';
    add(body,'div','up-from',source);
    const sentence=add(body,'div','up-phrase');
    for(const [index,part] of target.split(/\[([^\]]+)\]/g).entries()){
      if(index%2)add(sentence,'strong','',revealed?part:'…');
      else sentence.append(part);
    }
  }
  const action=button(root,'',()=>{
    if(revealed)pos=(pos+1)%examples.length;
    revealed=!revealed;update();
    action.focus({preventScroll:true});
  },'up-link');
  function update(){
    draw();action.textContent=revealed?t('another')+' →':t('reveal');
    root.append(action);
  }
  update();
}

// Read only what a learner can see. In particular, do not read option keys,
// expected answers, solution text, or hidden options of a select.
function printed(row,type){
  if(type==='select')return find(row,'legend').textContent;
  if(type==='type')return find(row,'.gr-q').textContent;
  if(type==='match')return find(row,'.gr-ml').textContent;
  if(type==='order')return list(row,'.gr-tile').map(b=>b.textContent).join(' ');
  return [...find(row,'.gr-ib').childNodes].map(x=>
    x.nodeType===3||x.matches?.('.gr-tag,.gr-hint')?x.textContent:' ').join(' ');
}
function complete(row,type){
  switch(type){
    case 'cases': return !find(row,'.gr-tag[data-st=""]');
    case 'order': return !find(row,'.gr-pool .gr-tile');
    case 'select':return !!find(row,'input:checked');
    case 'match': return !!find(row,'select').value;
    case 'choice':return list(row,'.gr-gap').every(g=>find(g,'.sel,.right'));
    default:return fields(row).every(f=>f.value.trim()&&f.value.trim()!==f.defaultValue.trim());
  }
}

// Build a listen-back of the learner’s entry, on device and only on request.
function spoken(row,type,options){
  if(type==='select')return list(row,'input:checked').map(f=>f.parentNode.textContent).join('. ');
  if(type==='match')return [find(row,'.gr-ml').textContent,options[find(row,'select').selectedIndex-1]].join(' ');
  if(type==='order')return list(row,'.gr-line button').map(b=>b.textContent).join(' ')+find(row,'.gr-end').textContent;
  const line=find(row,type==='type'?'.gr-tl':'.gr-ib');
  return [...line.childNodes].map(x=>{
    if(x.nodeType===3||x.matches('.gr-tag'))return x.textContent;
    if(x.matches('input,textarea'))return x.value;
    if(x.matches('.gr-gap'))return find(x,'.sel,.right')?.textContent||'';
    if(type==='type')return x.textContent;
    return '';
  }).join(type==='type'?' ':'').replace(/\s+([.?!,])/g,'$1');
}

// Full paradigms, never a filtered list of correct responses for a field.
function tiles(n,field) {
  const ending=/\p{L}$/u.test(field.previousSibling?.textContent||'');
  if(ending && n===2)return 'e st t en n est et'.split(' ');
  if(ending && [40,41,84,144].includes(n))return 'e en er es em'.split(' ');
  if(ending)return [];
  switch(n){
    case 1:return 'ich du er sie es wir ihr Sie'.split(' ');
    case 21:case 141:return 'mich dich ihn sie es uns euch mir dir ihm ihr ihnen Ihnen'.split(' ');
    case 49:case 75:return ['der','die','das'];
    case 15:case 17:case 18:case 76:return 'der die das den dem ein eine einen einem einer'.split(' ');
    case 35:case 36:case 109:case 165:return 'an auf hinter in neben über unter vor zwischen'.split(' ');
    case 32:return ['am','im','um','von','bis','ab'];
    case 25:return 'war warst waren wart hatte hattest hatten hattet'.split(' ');
    case 10:return 'Wer Was Wann Wo Woher Wohin Wie Warum'.split(' ');
    default:return [];
  }
}
function writingTools(tools,row,ctx){
  const {t,n,type}=ctx, inputs=fields(row);
  let current=inputs[0],capital=false;
  const panel=add(tools,'div','up-keys');
  const history=[];
  function choose(field){
    current=field;
    for(const f of inputs)f.classList.toggle('up-active',f===field);
    capital=n===1 && (field.previousSibling?.matches?.('.gr-hint')||!field.previousSibling?.textContent.trim()||/[.!?]$/.test(field.previousSibling.textContent.trim()));
    display();
  }
  function insert(text,mode){
    const f=current;
    if(f.disabled||f.readOnly)return;
    history.push([f,f.value]);
    if(mode==='replace'||mode==='clear')f.value=text;
    else {
      const a=f.selectionStart??f.value.length,b=f.selectionEnd??a;
      if(mode==='word'&&a&&!/\s$/.test(f.value.slice(0,a)))text=' '+text;
      f.setRangeText(text,a,b,'end');
    }
    changed(f);
    undo.disabled=false;
    if(mode==='replace'&&inputs.length>1){
      const next=inputs.slice(inputs.indexOf(f)+1).find(x=>!x.value.trim());
      if(next)choose(next);
    }
  }
  const edit=add(tools,'div','up-edit');
  const undo=button(edit,'',()=>{
    const [field,value]=history.pop();field.value=value;changed(field);
    choose(field);undo.disabled=!history.length;
  },'up-link');
  undo.disabled=true;
  const clear=button(edit,'',()=>{
    if(current.value)insert('','clear');
  },'up-link');
  undo.setAttribute('aria-label',t('undo'));undo.title=t('undo');
  clear.setAttribute('aria-label',t('clear'));clear.title=t('clear');
  for(const [el,path] of [[undo,'M9 5 4 10l5 5 M4 10h10a6 6 0 0 1 6 6v2'],[clear,'M3 12 9 5h12v14H9z M12 9l6 6m0-6-6 6']]){
    el.innerHTML='<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><path d="'+path+'"/></svg>';
  }
  const specials=add(edit,'div','up-special');
  for(const letter of 'äöüß')button(specials,letter,()=>insert(letter));
  function display(){
    panel.replaceChildren();
    if(inputs.length>1){
      const gaps=add(panel,'div','up-gaps');
      add(gaps,'span','',t('gap'));
      inputs.forEach((field,i)=>{
        const choice=button(gaps,i+1,()=>{choose(field);find(panel,'.up-gaps [aria-pressed=true]').focus({preventScroll:true});});
        pressed(choice,field===current);
      });
    }
    if(type==='type'){
      const source=find(row,'.gr-q').textContent;
      const focus=source.match(/\(([^()]+)\)\s*$/)?.[1];
      const words=(focus&&focus.includes('·')?focus:source).match(/[\p{L}\p{M}\d]+(?:[-’'][\p{L}\p{M}\d]+)*/gu)||[];
      if(words.length&&words.length<=24){
        add(panel,'div','up-label',t('word'));
        const tray=add(panel,'div','up-tray');
        for(const word of new Set(words))button(tray,word,()=>insert(word,'word'));
        // Let students inflect a given noun after a two-way preposition.
        if([35,36,109,165].includes(n)&&focus){
          for(const form of ['den','dem','die','der','das'])if(!words.includes(form))button(tray,form,()=>insert(form,'word'),'up-key up-form');
        }
      }
      return;
    }
    const options=tiles(n,current);
    if(!options.length)return;
    const tray=add(panel,'div','up-tray');
    for(const opt of new Set(options.map(s=>capital?s[0].toUpperCase()+s.slice(1):s))){
      button(tray,opt,()=>insert(opt,'replace'));
    }
    const shift=button(tray,'Aa',()=>{capital=!capital;display();find(panel,'.up-shift').focus({preventScroll:true});},'up-key up-shift');
    pressed(shift,capital);
  }
  choose(current);
  return {get field(){return current;},focus:el=>{if(inputs.includes(el)&&el!==current)choose(el);},
    typed:()=>{history.length=0;undo.disabled=true;}};
}

function controls(tools,row,ctx){
  const {type,t,options}=ctx;
  if(type==='type'||type==='fill')return writingTools(tools,row,ctx);
  if(type==='match'){
    const select=find(row,'select');
    const pairs=add(tools,'div','up-pairs');
    // One ending can be reused by several questions. Keep every native
    // letter for the overview, but offer each distinct phrase only once.
    const selected=()=>options[select.selectedIndex-1];
    for(const text of new Set(options)){
      button(pairs,text,()=>{
        select.selectedIndex=selected()===text?0:options.indexOf(text)+1;
        changed(select);
      });
    }
    return {update:()=>[...pairs.children].forEach(b=>pressed(b,selected()===b.textContent))};
  }
  if(type==='cases'){
    let color;
    const colors=add(tools,'div','up-colors');
    add(colors,'span','up-label',t('mark'));
    const palette=Object.entries(cases).map(([code,name])=>{
      const b=button(colors,name,()=>{
        color=color===code?null:code;
        for(const el of palette)pressed(el,el.dataset.color===color);
      });
      b.dataset.color=code;pressed(b,false);
      return b;
    });
    return {
      paint(tag){
        if(!color)return false;
        const state=tag.dataset.st===color?'':color;
        tag.dataset.st=state;tag.dataset.lb=cases[state]||'';
        changed(tag);
        return true;
      },
      update(){
        for(const tag of list(row,'.gr-tag')){
          tag.setAttribute('aria-label',[tag.textContent,tag.dataset.lb].filter(Boolean).join(', '));
        }
      }
    };
  }
  const status=add(tools,'span','up-label');
  status.setAttribute('role','status');
  if(type==='order'){
    const undo=button(tools,'↶ '+t('undo'),()=>find(row,'.gr-line')?.lastElementChild?.click(),'up-link');
    return {update(){
      const count=find(row,'.gr-line').childElementCount;
      status.textContent=count+' / '+list(row,'.gr-tile').length;undo.disabled=!count;
    }};
  }
  return {update(){
    if(type==='select')status.textContent=list(row,'input:checked').length+' '+t('chosen');
    else {
      const gaps=list(row,'.gr-gap');
      status.textContent=gaps.filter(g=>find(g,'.sel')).length+' / '+gaps.length+' '+t('chosen');
    }
  }};
}

// The learner can revise an attempt until they open its solution. Leave the
// original entry in place when revealing it, so the round grades their work.
function question(row,i,ctx,notify){
  const {t,type,inspect}=ctx;
  const panel=add(find(row,'.gr-ib'),'span','up-response');
  panel.setAttribute('role','group');
  panel.setAttribute('aria-label',t('task')+' '+(i+1));
  const actions=add(panel,'span','up-response-actions');
  const check=button(actions,t('checkOne'),()=>checkNow(),'up-key up-check-one');
  const message=add(actions,'span','up-verdict');
  message.setAttribute('role','status');
  const reveal=button(actions,t('revealOne'),toggle,'up-link up-solution');
  const answer=add(panel,'span','up-answer');
  reveal.title=t('kept');
  answer.hidden=true;answer.setAttribute('aria-live','polite');
  reveal.setAttribute('aria-expanded','false');
  let checked=false,locked=false,result=null;
  function display(){
    const ready=result&&!result.empty;
    panel.hidden=!ready;
    check.hidden=checked;
    message.hidden=!checked;
    reveal.disabled=!ready;
    if(!checked){message.textContent='';delete panel.dataset.correct;return;}
    const {ok,ci,points,total}=result;
    panel.dataset.correct=String(ok);
    const detail=total>1?' · '+points+'/'+total:'';
    message.textContent=(ok?'✓ '+t(ci?'caseTip':'correct'):'× '+t('again'))+detail;
  }
  function checkNow(){
    if(!result||result.empty||locked)return;
    checked=true;display();notify(i);
  }
  function toggle(){
    if(!result||result.empty)return;
    if(!locked){
      checkNow();
      locked=true;
      for(const field of list(row,'.gr-fill,.gr-tl input,.gr-tl textarea'))field.readOnly=true;
      for(const el of list(row,'.gr-tag,.gr-gap button,.gr-tile,.gr-select input,.gr-msel'))el.disabled=true;
      add(answer,'span','',result.solution()).lang='de';
      add(answer,'small','',t('kept'));
      notify(i);
    }
    answer.hidden=!answer.hidden;
    reveal.textContent=t(answer.hidden?'revealOne':'hideOne');
    reveal.setAttribute('aria-expanded',String(!answer.hidden));
    if(!answer.hidden)panel.scrollIntoView({block:'nearest'});
  }
  return {
    panel,checkNow,
    get locked(){return locked;},
    get verdict(){return checked?result.ok:null;},
    evaluate(commit){
      if(locked)return;
      result=inspect(row,i);
      // A supplied sentence starter is not a learner's attempt.
      const untouched=type==='type'&&fields(row).every(f=>f.value===f.defaultValue);
      if(untouched)result=null;
      checked=!!result&&!result.empty&&(result.ok||commit);
      display();
    }
  };
}

function setup(ue,context){
  const type=ue.dataset.type;
  const ctx={...context,type};
  const {t,examples}=ctx;
  const box=find(ue,'.gr-items'),frame=find(ue,'.gr-frame'),footer=find(ue,'.gr-uef');
  const bank=find(ue,'.gr-bank');
  const connected=!!frame||box.classList.contains('flow');
  const topic=find(ue,'h3').textContent;
  const header=add(ue,'div','up-header');
  (frame||box).before(header);
  const line=add(header,'div','up-bar');
  const heading=add(line,'strong','up-index');
  heading.tabIndex=-1;heading.setAttribute('aria-live','polite');
  const help=button(line,t('example'),()=>{
    hint.hidden=!hint.hidden;
    if(!hint.hidden&&!hint.childElementCount)hintPanel(hint,ctx);
    help.setAttribute('aria-expanded',String(!hint.hidden));
  },'up-link');
  help.hidden=!examples.length;
  help.setAttribute('aria-expanded','false');
  const toggle=button(line,'',()=>view(index,!all,true),'up-link');
  const track=add(header,'div','up-track');
  track.setAttribute('aria-hidden','true');
  const hint=add(header,'div','up-hint');
  hint.hidden=true;
  const cover=add(header,'div','up-cover');
  const tools=add(ue,'div','up-tools');
  const nav=add(ue,'div','up-nav');
  const previous=button(nav,'←',()=>view(index-1,false,true));
  previous.setAttribute('aria-label',t('back'));
  const progress=add(nav,'span','up-label');
  const audio=button(nav,'',()=>{
    const utterance=new SpeechSynthesisUtterance(spoken(rows[index],type,ctx.options));
    utterance.lang='de-DE';utterance.rate=.9;
    speechSynthesis.speak(utterance);
  },'up-key up-audio');
  audio.setAttribute('aria-label',t('listen'));audio.title=t('listen');
  audio.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="M11 4 5 9H2v6h3l6 5z M15 8a6 6 0 0 1 0 8 M18 4a11 11 0 0 1 0 16"/></svg>';
  const nextBlank=button(header,t('firstOpen')+' ↓',()=>{
    const blank=list(box,'.gr-fill').find(f=>!f.value.trim());
    if(blank){blank.focus({preventScroll:true});blank.scrollIntoView({block:'center'});}
  },'up-link');
  const next=button(nav,'',()=>{
    const item=responses[index];
    if(item&&item.verdict===null&&!item.panel.hidden){
      item.checkNow();
      if(item.verdict===false)return;
    }
    view(Math.min(index+1,rows.length-1),index===rows.length-1,true);
  },'up-key up-primary');
  const note=add(ue,'div','up-notice');
  note.setAttribute('role','status');
  const feedback=add(ue,'div','up-current');
  footer.before(tools,feedback,nav,note);
  if(ctx.inspect){
    for(const [action,key] of [['check','grade'],['show','answers']]){
      const el=find(footer,'[data-act="'+action+'"]');
      const label=[...el.childNodes].find(node=>node.nodeType===3&&node.textContent.trim());
      if(label)label.textContent=' '+t(key);
    }
  }
  const result=find(footer,'.gr-res');
  result.setAttribute('role','status');
  let rows,index,all,shown=false,input,active,illustrations,states,responses=[];
  function refresh(){
    const count=states.filter(Boolean).length;
    progress.textContent=count+' / '+rows.length+' '+t('done');
    const message=all?progress.textContent:t('task')+' '+(index+1)+' / '+rows.length;
    if(heading.textContent!==message)heading.textContent=message;
    nextBlank.hidden=!connected||type!=='fill'||count===rows.length;
    audio.hidden=all||!states[index]||typeof SpeechSynthesisUtterance==='undefined'||typeof speechSynthesis==='undefined';
    active?.update?.();
    if(note.textContent)note.textContent=count===rows.length?'':t('open')+' · '+(rows.length-count)+'. '+t('confirm');
  }
  function status(i){
    const row=rows[i];
    states[i]=complete(row,type);
    if(type==='choice')for(const b of list(row,'.gr-gap button'))pressed(b,b.classList.contains('sel')||b.classList.contains('right'));
    const verdict=responses[i]?.verdict;
    track.children[i].className=states[i]?'is-done':'';
    if(verdict!=null)track.children[i].classList.add(verdict?'is-right':'is-wrong');
    else if(row.matches('.ok,.no'))track.children[i].classList.add(row.matches('.ok')?'is-right':'is-wrong');
    if(!all&&i===index&&responses[i]?.locked){
      if(type!=='match')tools.hidden=true;
      for(const btn of list(tools,'button'))btn.disabled=true;
    }
  }
  function view(i,overview,moved=false){
    index=i;all=overview;
    ue.classList.toggle('up-single',!all);
    rows.forEach((row,k)=>{
      row.hidden=!all&&k!==i;
      track.children[k].toggleAttribute('data-here',!all&&k===i);
    });
    cover.replaceChildren();tools.replaceChildren();active=null;
    for(const el of list(ue,'.up-active'))el.classList.remove('up-active');
    const row=rows[i];
    for(const [k,item] of responses.entries()){
      if(shown)item.panel.remove();
      else if(k===i&&!all)feedback.append(item.panel);
      else if(!rows[k].contains(item.panel))find(rows[k],'.gr-ib').append(item.panel);
    }
    cover.hidden=all&&!connected;
    if(!cover.hidden){
      if(illustrations[i])picture(cover,illustrations[i],ctx,examples.length?()=>help.click():null);
      const brief=find(row,'.gr-q,.gr-hint,.gr-ml,legend');
      if(brief&&!connected){
        const copy=brief.matches('legend,.gr-ml')?add(cover,'div','gr-q',brief.textContent):brief.cloneNode(true);
        cover.append(copy);
      }
    }
    if(type==='select')ue.classList.toggle('up-short',list(row,'.gr-select label').every(b=>b.textContent.length<=13));
    toggle.hidden=connected||shown||rows.length===1;
    toggle.textContent=all?t('one'):t('all');
    nav.hidden=all;
    tools.hidden=all;
    note.textContent='';
    if(!all){
      active=controls(tools,row,ctx);
      status(i);
      previous.disabled=i===0;previous.hidden=rows.length===1;
      next.hidden=rows.length===1;
      next.textContent=(i===rows.length-1?t('review'):t('next'))+' →';
      input=fields(row)[0];
    }
    refresh();
    if(moved){
      heading.focus({preventScroll:true});
      const bounds=header.getBoundingClientRect();
      if(bounds.top<110||bounds.top>ue.ownerDocument.defaultView.innerHeight*.5)header.scrollIntoView({block:'start'});
    }
  }
  function rebuild(moved){
    for(const item of responses)item.panel.remove();
    responses=[];rows=list(box,'.gr-it');states=[];shown=false;
    track.replaceChildren();
    ctx.options=list(box,'.gr-mopts > span').map(span=>span.textContent.replace(/^[a-p]\)\s*/,''));
    illustrations=rows.map((row,i)=>{
      add(track,'span','');status(i);
      return find(row,'.gr-scene')?null:ctx.illustrate(printed(row,type),topic,type);
    });
    hint.hidden=true;help.setAttribute('aria-expanded','false');
    const focused=rows.findIndex(r=>r.contains(r.ownerDocument.activeElement));
    const started=rows.some(r=>r.matches('.ok,.no')||find(r,'input:disabled,input[readonly],select:disabled'));
    shown=!!find(box,'input:disabled,input[readonly],select:disabled')||(!find(footer,'[data-act=show]').disabled&&result.className==='gr-res'&&!!result.textContent);
    if(ctx.inspect&&!shown){
      responses=rows.map((row,i)=>question(row,i,ctx,status));
      responses.forEach((item,i)=>item.evaluate(rows[i].matches('.ok,.no')));
    }
    input=null;
    view(Math.max(0,focused),connected||started||shown,moved);
  }
  // Retain the original word bank and put entries into the active blank.
  if(bank)for(const span of list(bank,'span:not(.done)')){
    const text=span.textContent;
    span.textContent='';
    button(span,text,()=>{
      if(shown)return;
      const f=active?.field||input||fields(rows[index])[0];
      if(!f||f.disabled||f.readOnly)return;
      f.value=type==='type'?[f.value.trim(),text].filter(Boolean).join(' '):text;
      active?.typed?.();changed(f);
      const next=fields(f.closest('.gr-it')).find(x=>!x.value.trim());
      if(next){input=next;active?.focus?.(next);}
    });
  }
  ue.addEventListener('focusin',e=>{
    if(!e.target.matches('.gr-fill,.gr-tl input,.gr-tl textarea'))return;
    input=e.target;
    if(all)index=rows.indexOf(input.closest('.gr-it'));
    active?.focus?.(input);
  });
  function update(row,commit=false){
    const i=rows.indexOf(row);
    if(i<0||shown)return;
    const auto=['choice','match','cases','order'].includes(type);
    responses[i]?.evaluate((commit||auto)&&complete(row,type));
    status(i);refresh();
  }
  ue.addEventListener('change',e=>{
    if(e.target.matches('.gr-fill,.gr-tl input,.gr-tl textarea'))update(e.target.closest('.gr-it'),true);
  });
  ue.addEventListener('keydown',e=>{
    if(e.key!=='Enter'||e.isComposing||!e.target.matches('.gr-fill,.gr-tl input'))return;
    e.preventDefault();
    responses[rows.indexOf(e.target.closest('.gr-it'))]?.checkNow();
  });
  ue.addEventListener('input',e=>{
    if(e.isTrusted)active?.typed?.();
    const row=e.target.closest('.gr-it');
    if(row)update(row,!e.isTrusted&&type==='fill');
  });
  ue.addEventListener('click',e=>{
    const action=e.target.closest('[data-act]')?.dataset.act;
    // The original button always grades the whole round. Let learners see all
    // outstanding items before they decide to submit a partial attempt.
    if(action==='check'&&!all&&rows.length>1&&states.includes(false)){
      e.stopPropagation();
      view(states.indexOf(false),true,true);
      note.textContent=t('confirm');refresh();
      heading.textContent=note.textContent;
      return;
    }
    const tag=e.target.closest('.gr-tag');
    if(tag&&!tag.disabled&&active?.paint?.(tag)){e.stopPropagation();return;}
    const choice=e.target.closest('.gr-tag,.gr-gap button,.gr-tile');
    if(choice&&!shown){
      const row=choice.closest('.gr-it');
      // Native tile/case handlers run on document after this event bubbles.
      ue.ownerDocument.defaultView.requestAnimationFrame(()=>{if(ue.isConnected)update(row);});
    }
  });
  ue.addEventListener('practice-action',e=>{
    if(e.detail==='reset'){
      if(bank)for(const b of list(bank,'button'))b.disabled=false;
      rebuild(true);return;
    }
    if(e.detail==='show'){
      shown=true;
      if(bank)for(const b of list(bank,'button'))b.disabled=true;
    }
    if(!shown&&result.textContent)responses.forEach(item=>item.evaluate(true));
    rows.forEach((row,i)=>status(i));
    if(!result.textContent)return;
    view(Math.max(0,rows.findIndex(r=>r.classList.contains('no'))),true);
    heading.textContent=result.textContent;
    if(rows.length>1)header.scrollIntoView({block:'start'});
  });
  rebuild(false);
  ue.classList.add('up-body');
}

export function enhance(section,context){
  if(!section||section.classList.contains('up-section'))return;
  const locale=Math.max(0,['de','en','fr','sw'].indexOf(context.lang));
  const t=key=>labels[key].split('|')[locale];
  const ctx={...context,t};
  const play=find(section,'.gr-play');
  if(play)section.append(play);
  if(context.n===1){
    const sample=add(section,'a','up-sample');
    sample.href='grammatik/ueben/sample.html';
    sample.target='_blank';sample.rel='noopener';
    add(sample,'b','','3D');
    sample.append(t('sample')+' →');
    find(section,'.gr-round-nav,.gr-ue')?.before(sample);
  }
  section.classList.add('up-section');
  section.dataset.practiceChapter=context.n;
  const rounds=list(section,'.gr-ue:not(.vk-ue)').filter(ue=>ue.dataset.type!=='free'&&find(ue,'.gr-it'));
  function attach(ue){if(!ue.hidden&&!ue.classList.contains('up-body'))setup(ue,ctx);}
  // Large chapters create all fields up front. Load art and controls only for
  // the visible round, keeping the learner’s position when switching rounds.
  const observer=new section.ownerDocument.defaultView.MutationObserver(records=>records.forEach(r=>attach(r.target)));
  for(const ue of rounds){
    attach(ue);
    observer.observe(ue,{attributeFilter:['hidden']});
  }
}
