// Optional activities for the grammar course and its reference lists. Each
// example links a specific change in meaning or form to a second German line.
const copy = {
  find:['Im Satz finden','Find it','Repérer','Tafuta'],
  ending:['Endung wählen','Pick the ending','Choisir la terminaison','Chagua kiishio'],
  endingTip:['Welche Endung fehlt?','Which ending is missing?','Quelle terminaison manque ?','Kiishio gani kinakosekana?'],
  linkTask:['Teile verbinden','Join the parts','Relier les parties','Unganisha sehemu'],
  orderTask:['Teile ordnen','Put in order','Mettre en ordre','Panga sehemu'],
  speechTask:['Rede wiedergeben','Report speech','Rapporter les propos','Simulia maneno'],
  styleTask:['Umformulieren','Rephrase','Reformuler','Eleza kwa namna nyingine'],
  wishTask:['Konjunktiv bilden','Use the subjunctive','Former le subjonctif','Tumia hali tegemezi'],
  routeTask:['Weg angeben','Describe the route','Indiquer le trajet','Eleza njia'],
  compareTask:['Vergleich bilden','Make a comparison','Faire une comparaison','Linganisha'],
  build:['Satz bauen','Build it','Reconstituer','Unda sentensi'],
  see:['Beispiel zeigen','See example','Voir l’exemple','Ona mfano'],
  here:['Tippe die Teile in der richtigen Reihenfolge an.','Tap the parts in the right order.','Touche les groupes dans le bon ordre.','Gusa sehemu kwa mpangilio sahihi.'],
  compare:['Vergleichen','Compare','Comparer','Linganisha'],
  switch:['Wechsle zwischen den beiden Formen.','Switch between the two forms.','Passe d’une forme à l’autre.','Badili kati ya miundo hiyo miwili.'],
  order:['Was wandert an eine andere Stelle?','Which part changes position?','Quel élément change de place ?','Sehemu gani inabadilisha nafasi?'],
  time:['Wie wird die Zeit ausgedrückt?','How is time expressed?','Comment exprime-t-on le temps ?','Wakati unaonyeshwaje?'],
  case:['Achte auf die Form nach dem Wechsel.','Look at the form that changes.','Observe la forme qui change.','Angalia umbo linalobadilika.'],
  question:['Achte auf das Fragewort und die Verbstellung.','Watch the question word and verb position.','Observe le mot interrogatif et la place du verbe.','Angalia neno la kuuliza na nafasi ya kitenzi.'],
  speech:['Gib die Worte einer anderen Person wieder.','Report what the speaker said.','Rapporte les paroles de la personne.','Simulia maneno ya mtu mwingine.'],
  place:['Wähle einen Ort und ändere die Perspektive.','Pick a place and change perspective.','Choisis un lieu et change de perspective.','Chagua mahali na ubadili mtazamo.'],
  voice:['Wer oder was steht jetzt im Mittelpunkt?','Who or what is in focus now?','Qui ou quoi est au premier plan ?','Nani au nini kinachosisitizwa sasa?'],
  focus:['Welcher Teil wird betont?','Which part gets the emphasis?','Quel élément est mis en valeur ?','Sehemu gani inasisitizwa?'],
  give:['Ersetze die Person oder die Sache.','Replace the person or the object.','Remplace la personne ou l’objet.','Badilisha mtu au kitu.'],
  tone:['Hör dir beide Fassungen an. Was ändert sich?','Listen to both versions. What changes?','Écoute les deux versions. Que remarques-tu ?','Sikiliza matoleo yote mawili. Nini kimebadilika?'],
  link:['Verbinde die Gedanken.','Connect the two ideas.','Relie les deux idées.','Unganisha mawazo hayo mawili.'],
  form:['Wie verändert sich das Wort?','How does the word change?','Comment le mot change-t-il ?','Neno linabadilikaje?'],
  route:['Wähle ein Ziel und vergleiche die Angaben.','Choose a destination and compare.','Choisis une destination et compare.','Chagua unakoenda kisha ulinganishe.'],
  rank:['Wie sicher ist die Aussage?','How certain is the speaker?','Quel est le degré de certitude ?','Msemaji ana uhakika kiasi gani?'],
  comma:['Kommas setzen','Place commas','Placer les virgules','Weka koma'],
  commaTip:['Tippe auf die Lücken, in die ein Komma gehört.','Tap each gap that needs a comma.','Touche chaque espace qui demande une virgule.','Gusa kila nafasi inayohitaji koma.'],
  check:['Prüfen','Check','Vérifier','Kagua'],
  extra:['Prüfe die markierten Stellen.','Check the marked positions.','Vérifie les endroits marqués.','Kagua sehemu zenye alama.'],
};
const plain=s=>s.replace(/[~\[\]]/g,'');
const highlight=s=>s.replace(/~([^~]+)~/g,'{d:$1}').replace(/\[([^\]]+)\]/g,'{e:$1}');
const answer=s=>s.match(/\[([^\]]+)\]/)[1];
const art=s=>s.startsWith('#')?{place:s.slice(1)}:s.includes('>')?
  {left:s.split('>')[0],right:s.split('>')[1]}:s;

export function createActivity(n,entry) {
  if(!entry) return null;
  const [[mode,title,first,second],...items]=entry;
  const solutions=items.map(item=>answer(item[3]));
  const checks=items.map(([picture,label,source,target,...options],i)=>{
    const key=solutions[i];
    // Authors can supply targeted distractors, e.g. where forms are identical.
    const pool=options.length?options:solutions.slice(i+1).concat(solutions.slice(0,i));
    const choices=[...new Set([key,...pool])].slice(0,3);
    const sentence=plain(target.replace(/\[[^\]]+\]/,'__'));
    const clue=spot[n] || (target.includes('~') ? target.match(/~([^~]+)~/)[1]+' · '+second : second+' · '+key[0]+'…');
    return [art(picture),sentence,choices.join('|'),clue,label+' · '+plain(source)];
  });
  const task=mode==='punct'?'comma':endings[n]?'ending':spot[n]?'find':'build';
  const lesson={n,title,mode,first,second,items,checks,task};
  lesson.mount=(section,ctx,kit)=>mount(section,ctx,kit,lesson);
  return lesson;
}

// A different task for each grammatical operation. The bracketed span doubles
// as the selectable part of the sentence and the solution to the later check.
const spot={
  13:'Wo schließt sich die Satzklammer?',
  23:'Welches Pronomen steht im Dativ?',
  24:'Mit welchem Wort fragst du nach dem markierten Satzteil?',
  27:'Wo steht das Hilfsverb sein?',
  28:'Wo steht das Partizip II?',
  29:'Welches Modalverb steht im Präteritum?',
  31:'Welches Wort bezieht sich auf das Subjekt zurück?',
  45:'Welches Wort verbindet den zweiten Satz mit dem ersten?',
  46:'Was leitet den Nebensatz ein?',
  50:'Welche Partikel verändert den Ton?',
  52:'Wo steckt die Verneinung?',
  54:'Welches Verb steht im Präteritum?',
  55:'Welches Hilfsverb zeigt, was zuerst passiert war?',
  56:'Welches Reflexivpronomen steht im Dativ?',
  58:'Welche Präposition gehört fest zum Verb?',
  59:'Welches Wort ersetzt die Sache mit ihrer Präposition?',
  61:'Welche Verbform macht den Satz höflicher?',
  65:'An welchem Wort erkennst du die Bedeutung von werden?',
  66:'Welcher Infinitiv gehört zu lassen?',
  67:'Welches Verb beschreibt die Änderung der Position?',
  68:'Welcher Teil antwortet auf die Frage „Wessen?“',
  71:'Welches Adjektiv wird hier als Nomen gebraucht?',
  72:'Was leitet die indirekte Frage ein?',
  75:'Was ist das Subjekt des Relativsatzes?',
  77:'An welchem Ausdruck erkennst du den Zeitpunkt oder die Wiederholung?',
  78:'Was verbindet die beiden Ereignisse zeitlich?',
  80:'Wo steht der zweite Teil des Konnektors?',
  81:'Welcher Komparativ beschreibt die Folge?',
  82:'Welche Präposition verlangt hier den Genitiv?',
  83:'Welches Wort leitet die Zeitangabe ein?',
  89:'Welche Angabe ist neu hinzugekommen?',
  102:'Wem gilt die Handlung?',
  104:'Womit fragst du nach der Präpositionalergänzung?',
  109:'Wohin führt die Bewegung?',
  112:'Wo beginnt die Zeitangabe?',
  113:'Woran erkennst du Beginn, Ende oder Dauer?',
  116:'Wo steht die gesuchte Präposition oder ihr zweiter Teil?',
  122:'Welche Wörter bilden die Frage nach der Ergänzung?',
  123:'Welche Präposition verbindet das Verb mit dem Akkusativ?',
  124:'Welche Präposition gehört zur Dativergänzung?',
  126:'Wie lautet das Modalverb im Perfekt?',
  130:'Welches Modalverb drückt die Absicht oder die Regel aus?',
  131:'Welches Verb zeigt den Grad der Sicherheit?',
  134:'Wo steht das Partizip mit dem Präfix?',
  138:'Woran erkennst du, wem etwas gehört?',
  141:'Was übernimmt die Rolle des fehlenden Nomens?',
  142:'Welches Pronomen steht für eine unbestimmte Person oder Gruppe?',
  143:'Welches Pronomen fasst die Personen oder Dinge zusammen?',
  148:'Welches Verb markiert die indirekte Rede?',
  149:'Welches Hilfsverb steht in der indirekten Rede?',
  151:'Was zeigt die zeitliche Beziehung der Ereignisse?',
  152:'Welches Wort leitet den Grund oder den Gegengrund ein?',
  154:'Was leitet die Bedingung, Ausnahme oder den Kontrast ein?',
  158:'Welches Wort eröffnet die Infinitivgruppe?',
  159:'Wo steht das Relativpronomen?',
  160:'Welches Relativpronomen zeigt den Besitz an?',
  161:'Was stellt den Bezug zum ersten Satzteil her?',
  163:'Welcher Teil verneint die ursprüngliche Aussage?',
  164:'Wodurch bleibt die Angabe unbestimmt?',
  165:'Welches Wort zeigt die Richtung aus Sicht des Sprechers?',
  167:'Welches Nomen trägt die Bedeutung der Verbindung?',
  169:'Welches da-Wort nimmt die Information wieder auf?',
  170:'Welche Modalpartikel färbt die Aussage?',
  183:'Welches Verb bestimmt die Präposition?',
  184:'Welche Präposition verlangt das Stichwort?',
  186:'Welche Stammform steht im Präteritum?',
  187:'Welche Form steht im Präteritum?',
  401:'Welches Verb steht jetzt anstelle von wenn an erster Stelle?',
  407:'Auf welchen Teil bezieht sich auch?',
  408:'Welcher Teil beantwortet die Frage?',
  426:'Was kennzeichnet die Quelle oder den Bezug?',
  427:'Welche Genitivgruppe steht zwischen um und willen?',
  428:'Welche Präposition ersetzt die längere Umschreibung?',
  429:'Welche Präposition trägt die gesuchte Bedeutung?',
  430:'Welche Präposition passt in diesen Zusammenhang?',
  431:'Was ist das zweite Akkusativobjekt?',
  432:'Welche Ergänzung steht im Genitiv?',
  443:'Welches Modalverb zeigt, wie sicher die Vermutung ist?',
  445:'Welches Verb enthält die bedeutungsverändernde Vorsilbe?',
  446:'An welchem Partizip erkennst du die Bedeutung?',
  453:'Welches Pronomen bezeichnet die handelnde Person im Nebensatz?',
  457:'Welche Steigerungsform bekommt hier eine zusätzliche Bedeutung?',
  461:'Welches Verb zeigt, wie die Aussage wiedergegeben wird?',
  463:'Was verbindet den Nachtrag mit der ersten Aussage?',
  464:'Welche Wörter leiten die Folge ein?',
  466:'Was kennzeichnet das Mittel oder die Folge?',
  468:'Wer führt die Handlung aus der Infinitivgruppe aus?',
  471:'Welches Relativpronomen steht im Genitiv?',
  472:'Welches Pronomen richtet sich nach dem ersten Verb?',
  475:'Was lässt die Angabe unbestimmt?',
  482:'Welche Nomengruppe ist aus der Handlung entstanden?',
  483:'Welches Attribut steht jetzt vor dem Kernnomen?',
  484:'Was zeigt die zeitliche Abfolge?',
  485:'Was stellt die Beziehung zwischen den Aussagen her?',
  486:'Welcher Konnektor verbindet die beiden Teilsätze?'
};
// Keep the stem visible. Supply the actual inflection, including nouns with
// n-declension and nominalized adjectives, instead of picking a complete word.
const endings={
  40:['en','e','es'],41:['er','en','en'],69:['en','n','en'],70:['er','e','en'],
  84:['e','er','em'],85:['en','es','e'],106:['en','en','en'],139:['n','n','n'],
  144:['e','er','em'],147:['en','e','e'],456:['e','er','e','e']
};

function markTask(play,n,index,source,target,kit,ctx,local) {
  const {node,audioLine}=kit;
  const match=target.match(/\[([^\]]+)\]/);
  const left=plain(target.slice(0,match.index)),right=plain(target.slice(match.index+match[0].length));
  const ending=endings[n]?.[index];
  const key=ending||match[1];
  const prompt=node(play,'p','gx-instruction');
  prompt.textContent=ending?local('endingTip'):spot[n];
  prompt.lang=ending?ctx.lang:'de';
  const result=node(play,'div','gx-response pp-audio');
  const bank=node(play,'div','gx-bank');
  const feedback=node(play,'div','gx-feedback');
  feedback.setAttribute('role','status');
  play.replaceChildren(prompt,result,bank,feedback);
  const option=(label,correct)=>{
    const button=node(bank,'button','gx-button');
    button.textContent=label;
    button.onclick=()=>{
      if(!correct){
        button.dataset.miss='1';
        feedback.textContent=ctx.t('hint')+' · '+(ending?plain(source):key[0]+'…');
        return;
      }
      feedback.textContent=ctx.t('right');
      audioLine(result,highlight(target),ctx);
      result.hidden=false;
      bank.hidden=true;
      result.querySelector('button').focus({preventScroll:true});
    };
    bank.append(button);
  };
  if(ending){
    result.textContent=left+match[1].slice(0,-ending.length)+'___'+right;
    const endingsToTry=[69,139].includes(n)?['n','en','s']:['e','er','es','en','em'];
    for(const suffix of endingsToTry)option(suffix,suffix===ending);
  }else{
    result.hidden=true;
    const tokens=s=>s.trim().split(/\s+/).filter(Boolean).forEach(word=>option(word,false));
    tokens(left);
    option(key,true);
    // Keep terminal punctuation on its word rather than a separate hit area.
    const tail=right.match(/^[,.;!?]+/)?.[0]||'';
    bank.lastElementChild.textContent+=tail;
    tokens(right.slice(tail.length));
  }
}

// In a sentence with two object pronouns the accusative precedes the dative.
// These are the two independently switchable objects of a particular example.
const objects={
  22:[
    ['Ich gebe','Mia','das Buch','ihr','es'],
    ['Ich zeige','Opa','den Ball','ihm','ihn'],
    ['Ich bringe','den Kindern','die Tasche','ihnen','sie']
  ],
  103:[
    ['Ich gebe','Kato','den Ball','ihm','ihn'],
    ['Ich zeige','Mia','das Buch','ihr','es'],
    ['Ich leihe','den Kindern','die Tasche','ihnen','sie']
  ]
};
function giveLine(parts,person,thing) {
  const [verb,d,a,dp,ap]=parts;
  const to='{d:'+(person?dp:d)+'}',what='{a:'+(thing?ap:a)+'}';
  return [verb,...(thing?[what,to]:[to,what])].join(' ')+'.';
}

function mount(section,ctx,kit,lesson) {
  const {H,lang,t,language,n}=ctx;
  const {node,svg,pressed,artwork,picture,image,audioLine}=kit;
  const {title,mode,first,second,items,task}=lesson;
  const local=key=>copy[key][language];
  const rank=n===131||n===443, compare=mode==='compare';
  const tip=rank?'rank':compare?'switch':objects[n]?'give':mode==='give'?'order':copy[mode]?mode:'switch';
  const root=node(section,'div','gr-cream pp a1-lab gx-lab',`
    <div class="a1-head"><h3>${H(title)}</h3><button type="button" class="a1-reset" title="${t('reset')}" aria-label="${t('reset')}">${svg('reset')}</button></div>
    <div class="gx-top"></div>
    <div class="gx-choices"></div>
    <div class="gx-tools"></div>
    <div class="gx-stage">
      <div class="gx-tabs"></div>
      <div class="gx-lines"></div>
      <div class="gx-play" hidden></div>
    </div>
    <div class="gx-foot"><span lang="${lang}">${local(tip)}</span><button type="button" lang="${lang}" class="pp-action gx-toggle"></button></div>`);
  root.id='grs-x';
  root.dataset.lesson=n;
  root.dataset.mode=mode;
  const get=sel=>root.querySelector(sel);
  const choices=get('.gx-choices'),tools=get('.gx-tools'),lines=get('.gx-lines'),tabs=get('.gx-tabs'),play=get('.gx-play'),top=get('.gx-top');
  const toggle=get('.gx-toggle');
  let current=0,active=1,practising=false,person=true,thing=true;
  const spatial=items[0][0].startsWith('#');
  const samePicture=items.every(r=>r[0]===items[0][0]);
  const plainChoices=spatial||samePicture||compare||mode==='punct';
  const button=(parent,label,handler)=>{
    const el=node(root,'button','gx-button',H(label));
    el.onclick=handler;parent.append(el);return el;
  };
  function pick(index){
    current=index;
    for(const [i,b] of [...choices.children].entries())pressed(b,i===index);
    const slider=tools.querySelector('input');
    if(slider) {slider.value=index;slider.setAttribute('aria-valuetext',items[index][1]);}
    draw();
  }
  choices.classList.toggle('gx-illustrated',!plainChoices);
  choices.classList.toggle('gx-long',!plainChoices && !items.some(row=>row[0].includes('>')) &&
    items.some(row=>row[1].split(' ').some(word=>word.length>7)));
  choices.style.setProperty('--per-row',items.length===6?3:items.length);
  choices.dataset.total=items.length;
  items.forEach(([id,label],i)=>{
    const b=button(choices,label,()=>pick(i));
    if(!plainChoices) {
      const illustration=id.includes('>')?artwork(art(id)):picture(id);
      b.innerHTML=illustration+'<b>'+H(label)+'</b>';
    }
  });
  if(rank) {
    const range=node(tools,'input','gx-rank');
    range.type='range';range.min=0;range.max=items.length-1;range.step=1;
    range.setAttribute('aria-label',title);
    range.oninput=()=>pick(+range.value); tools.append(range);
  }
  if(objects[n]){
    const p=button(tools,'',()=>{person=!person;active=1;draw();});
    const o=button(tools,'',()=>{thing=!thing;active=1;draw();});
    p.classList.add('gx-person');o.classList.add('gx-thing');
  }
  const views=[first,second,local('compare')].map((name,i)=>{
    const b=button(tabs,name,()=>{active=i;practising=false;draw();});
    if(i===2)b.lang=lang;
    return b;
  });
  function diagram(id) {
    top.hidden=!(spatial||compare||samePicture||mode==='punct');
    if (top.hidden) return;
    if (compare) {
      const sizes={
        42:[[1,.68],[.87,.87],[.68,1]],
        43:[[1,.71,.58],[.66,1,.73],[.91,.8,.55]],
        146:[[.78,.78,.78],[1,.8,.65],[.95,.8,.55]]
      }[n][current];
      top.innerHTML='<div class="gx-sizes">'+sizes.map((size,i)=>
        `<span style="--size:${size}">${image(id)}<b>${String.fromCharCode(65+i)}</b></span>`).join('')+'</div>';
    } else if(spatial) {
      top.innerHTML=artwork(art(id));
      if(active===1)top.firstElementChild.classList.add('gx-direction');
    } else {
      top.innerHTML=artwork(art(id));
      if(rank) top.insertAdjacentHTML('beforeend','<span class="gx-level">'+H(items[current][1])+'</span>');
    }
  }
  // Optional 3D Verstehen preview. Expose semantic data, never learner input.
  root.explanation={
    state(){
      const [art,label,source,target]=items[current];
      const result=objects[n]?giveLine(objects[n][current],person,thing).replace(/\{[a-z]:([^}]+)\}/g,'$1'):plain(target);
      return {n:Number(n),mode,title,first,second,index:current,count:items.length,art,label,
        source,target,before:plain(source),after:result,view:active,practising,person,thing};
    },
    select({index=current,view=active}={}){
      if(practising||!Number.isInteger(index)||index<0||index>=items.length||![0,1,2].includes(view))return;
      active=view;pick(index);
    }
  };
  function draw() {
    const [id,,source,target]=items[current];
    diagram(id);
    let changed=highlight(target);
    if (objects[n]) {
      const parts=objects[n][current];
      const p=get('.gx-person'),o=get('.gx-thing');
      p.textContent=parts[1]+' → '+parts[3];o.textContent=parts[2]+' → '+parts[4];
      pressed(p,person);pressed(o,thing);
      changed=giveLine(parts,person,thing);
    }
    views.forEach((v,i)=>pressed(v,i===active&&!practising));
    pressed(toggle,practising);
    toggle.textContent=practising?local('see'):local(task==='build'&&copy[mode+'Task']?mode+'Task':task);
    lines.hidden=practising;play.hidden=!practising;
    lines.replaceChildren();
    const line=(caption,text,which)=>{
      const row=node(lines,'div','gx-line gx-'+which);
      if(active===2)row.append(node(row,'div','gx-caption',H(caption)));
      const audio=node(row,'div','pp-audio');
      audioLine(audio,text,ctx);
      row.append(audio);lines.append(row);
    };
    if(active===0||active===2)line(first,highlight(source),'source');
    if(active===1||active===2)line(second,changed,'target');
    if(active!==2) {
      // Keep the other form in sight while learners switch perspective.
      const side=active===1?plain(source):changed.replace(/\{[a-z]:([^}]+)\}/g,'$1');
      const caption=node(lines,'div','gx-other',H(side));
      if(active===1) lines.prepend(caption); else lines.append(caption);
    }
    if(practising) {
      const phrase=changed.replace(/\{[a-z]:([^}]+)\}/g,'$1');
      if(mode==='punct')commaTask(play,phrase,kit,local,ctx);
      else if(task==='find'||task==='ending')markTask(play,n,current,source,target,kit,ctx,local);
      else tileTask(play,phrase,kit,local,t,ctx);
      if(task!=='comma') {
        const model=node(play,'div','gx-model');
        model.innerHTML=H(first)+' · '+ctx.fmt(highlight(source));
        play.prepend(model);
      }
    }
    root.dispatchEvent(new root.ownerDocument.defaultView.Event('explanationchange'));
  }
  toggle.onclick=()=>{
    practising=!practising;active=1;draw();
    if(practising)play.querySelector('button')?.focus({preventScroll:true});
  };
  get('.a1-reset').onclick=()=>{practising=false;active=1;person=thing=true;pick(0);};
  pick(0);
  return root;
}

// Keep punctuation attached to the preceding word and group longer clauses
// so the word bank stays usable on a phone.
function tileTask(play,phrase,kit,local,t,ctx) {
  const {node,audioLine}=kit;
  const words=phrase.split(/\s+/);
  const size=Math.ceil(words.length/8);
  const pieces=[];
  for(let i=0;i<words.length;i+=size)pieces.push(words.slice(i,i+size).join(' '));
  if(pieces.length===1) {
    const letters=Array.from(phrase);
    pieces.splice(0,1,letters.slice(0,Math.ceil(letters.length/2)).join(''),letters.slice(Math.ceil(letters.length/2)).join(''));
  }
  let pos=0;
  const instruction=node(play,'p','gx-instruction',local('here'));
  const out=node(play,'div','gx-response pp-audio');
  const bank=node(play,'div','gx-bank');
  const feedback=node(play,'span','gx-feedback');
  feedback.setAttribute('role','status');
  play.replaceChildren(instruction,out,bank,feedback);
  const join=words.length===1?'':' ';
  out.textContent='…';
  const order=[...pieces.keys()].sort((a,b)=>(a%2)-(b%2)||b-a);
  if(order[0]===0)order.reverse();
  for(const index of order){
    const word=pieces[index],b=node(play,'button','gx-button');
    b.textContent=word;
    b.onclick=()=>{
      if(word!==pieces[pos]){
        feedback.textContent=t('hint')+' · '+pieces[pos];b.dataset.miss='1';return;
      }
      b.disabled=true;delete b.dataset.miss;
      out.textContent=pieces.slice(0,++pos).join(join);
      feedback.textContent='';
      if(pos===pieces.length){
        audioLine(out,phrase,ctx);feedback.textContent=t('right');
      } else bank.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
    };
    bank.append(b);
  }
}

function commaTask(play,phrase,kit,local,ctx) {
  const {node,pressed,audioLine}=kit;
  const text=node(play,'div','gx-commas pp-line');
  const check=node(play,'button','pp-action',local('check'));
  const feedback=node(play,'div','gx-feedback');
  feedback.setAttribute('role','status');
  play.replaceChildren(node(play,'p','gx-instruction',local('commaTip')),text,check,feedback);
  const words=phrase.split(' ');
  const gaps=[];
  words.forEach((word,i)=>{
    text.append(word.replace(/,$/,''));
    if(i===words.length-1)return;
    const b=node(play,'button','gx-button',',');
    b.setAttribute('aria-label',word.replace(/,$/,'')+' … '+words[i+1].replace(/,$/,''));
    pressed(b,false);
    b.onclick=()=>{pressed(b,b.getAttribute('aria-pressed')!=='true'); delete b.dataset.miss;feedback.textContent='';};
    text.append(b);gaps.push([b,word.endsWith(',')]);
  });
  check.onclick=()=>{
    let correct=true;
    gaps.forEach(([b,needed])=>{
      const ok=(b.getAttribute('aria-pressed')==='true')===needed;
      if(!ok)correct=false;
      b.dataset.miss=ok?'0':'1';
    });
    feedback.textContent=correct?ctx.t('right'):local('extra');
    if(correct) {
      const finalLine=node(play,'div','gx-response pp-audio');
      audioLine(finalLine,phrase,ctx);
      text.replaceWith(finalLine);
      check.remove();
      finalLine.querySelector('button').focus({preventScroll:true});
    }
  };
}
