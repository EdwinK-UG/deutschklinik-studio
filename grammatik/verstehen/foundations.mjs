// The existing lesson remains the source of all German forms. Each prompt
// pairs a specific learner-controlled variable with its visible consequence.
const lessons={
  2:['ending',0,'Wer lernt? Wechsle die Person. Die Endung passt sich an.'],
  3:['replace',0,'Wechsle die Person. Wie verändert sich die ganze Verbform?'],
  4:['replace',0,'Vergleiche ich, du und er. Bei du und er ändert sich der Stammvokal.'],
  5:['bracket',1,'Das Modalverb passt zur Person. Der Infinitiv bleibt am Ende.'],
  6:['choice',1,'Was ist möglich, geplant oder gewünscht? Vergleiche die Modalverben.'],
  7:['gate',2,'Nicht müssen lässt die Wahl. Nicht dürfen ist ein Verbot.'],
  8:['bracket',1,'Im Hauptsatz trennen sich die Teile. Nach dem Modalverb stehen sie zusammen.'],
  9:['replace',0,'Wem gibst du den Tipp? Nur bei der höflichen Form steht hier Sie.'],
  10:['pair',1,'Was möchtest du wissen? Das Fragewort bestimmt die Art der Antwort.'],
  11:['reply',1,'Auf eine negative Frage antwortest du mit doch, wenn du widersprichst.'],
  12:['position',1,'Schiebe eine andere Angabe nach vorn. Das Verb bleibt an zweiter Stelle.'],
  14:['count',1,'Zähle mit. Ab zwei brauchst du hier den Plural.'],
  15:['replace',1,'Etwas Neues wird vorgestellt. Danach weißt du, was gemeint ist.'],
  16:['gate',1,'Verneine den Satz. Welcher Teil wird durch kein oder nicht verneint?'],
  17:['roles',1,'Tausche die Tiere. Wer sieht oder hört wen?'],
  18:['transfer',0,'Wer bekommt das Geschenk? Der Empfänger steht im Dativ.'],
  19:['pair',0,'Wem gehört das? Der Besitzer bestimmt den Stamm, das Nomen die Endung.'],
  20:['ending',1,'Frage und Antwort stehen im gleichen Fall. Vergleiche die Endungen.'],
  21:['replace',1,'Was verlangt das Verb oder die Präposition? Vergleiche sehen und helfen.'],
  25:['time',1,'Wechsle von heute zu gestern. Was wird aus sein oder haben?'],
  26:['time',1,'Was ist schon passiert? Achte auf das Hilfsverb und das Partizip am Ende.'],
  32:['date',0,'Monat, Tag oder Uhrzeit? Wähle die passende Präposition.'],
  33:['join',0,'Hier folgt immer der Dativ. Manchmal verschmelzen Präposition und Artikel.'],
  34:['join',0,'Nach diesen Präpositionen steht der Akkusativ. Aus der wird den.'],
  35:['place',0,'Wo ist Minka? Hier beschreibt der Dativ ihren Platz.'],
  44:['bridge',1,'Verbinde die Sätze. Der Konnektor zählt hier nicht als erste Position.'],
  47:['join',1,'Wechsle das letzte Wort. Es bestimmt den Artikel des neuen Nomens.'],
  48:['switch',1,'Was ist jetzt anders? Schalte zwischen den Gegensätzen um.'],
  49:['choice',0,'Schau auf das Wortende. Wähle unten den Artikel und prüfe deine Vermutung.'],
  13:['bracket','Die beiden Verbteile bilden die Klammer. Was steht dazwischen?'],
  45:['position','Die Folge beginnt mit dem Verbindungswort. Direkt danach steht das Verb.'],
  46:['position','Das Bindewort eröffnet den Nebensatz. Das konjugierte Verb wandert ans Ende.'],
  50:['reply','Setze die kleine Partikel ein. Wie klingt dieselbe Frage oder Bitte jetzt?'],
  22:['transfer','Bei zwei Pronomen steht der Akkusativ vor dem Dativ. Vergleiche die Reihenfolge.'],
  23:['replace','Ersetze das Nomen. Wem hilft, dankt oder gefällt etwas?'],
  24:['pair','Ersetze den markierten Satzteil durch das passende Fragewort.'],
  31:['roles','Die Handlung bezieht sich auf dieselbe Person. Welches Reflexivpronomen passt?'],
  27:['time','Hier bildet sein das Perfekt. Wo ist die Person danach oder was ist anders?'],
  28:['join','Wo steht ge? Nach einer trennbaren Vorsilbe steht es innen. Manchmal fehlt es.']
};
const marked=s=>[...s.matchAll(/\{[a-z]:([^}]+)\}/g)].map(m=>m[1]);
export function describe(s) {
  const [kind,axis,why]=lessons[s.n];
  if(s.level==='A2'){
    const focus=s.target.match(/\[([^\]]+)\]/)?.[1];
    const linked=s.target.match(/~([^~]+)~/)?.[1];
    const noun=s.source.match(/~([^~]+)~/)?.[1];
    let parts=linked&&s.target.indexOf('~')<s.target.indexOf('[')?[linked,focus]:[focus,linked];
    if(!linked)parts=[noun||s.label,focus];
    if(s.n===22){
      const left=[['Mia','ihr'],['Opa','ihm'],['den Kindern','ihnen']][s.index][+s.person];
      const right=[['das Buch','es'],['den Ball','ihn'],['die Tasche','sie']][s.index][+s.thing];
      parts=s.thing?[right,left]:[left,right];
    }
    if(s.n===28)parts=[s.before,focus];
    if(s.n===31)parts=[s.label,focus];
    if(s.n===23)parts=[s.label,focus];
    if(s.n===24)parts=[noun,focus];
    if(s.n===50)parts=[s.label,focus];
    const sourceParts={
      13:['kauft','telefoniert','kocht'],
      45:['Ich · bleibe','du · verpasst','ich · schneide'],
      46:['bin · krank','kommt · später','Hast · du'],
      50:['Wo wohnst du?','Komm mit!','Zeig mir …'],
      22:['Mia · das Buch','Opa · den Ball','den Kindern · die Tasche'],
      23:['der Nachbarin','dem Fahrer','den Kindern'],
      24:[noun,noun,noun,noun],
      31:['Ich','Du','Opa','Wir','Ihr'],
      27:['fahre','schläfst · ein','läuft','kommen · an'],
      28:[s.before,s.before,s.before,s.before]
    }[s.n][s.index];
    if(s.view===0)parts=sourceParts.split(' · ');
    if(s.view===2)parts=[sourceParts,parts.join(' · ')];
    const caption=[s.before,s.after,s.before+' → '+s.after][s.view];
    return {kind,why:axis,parts:parts.filter(Boolean),caption,action:s.view===0?s.second:s.first,select:{view:s.view===0?1:0}};
  }
  const [a,b]=s.labels,h=marked(s.line),first=h[0],last=h.at(-1);
  let parts=[a,first];
  switch(s.n){
    case 2:parts=[s.rule.split('→ ').at(-1).split(' + ')[0],first];break;
    case 5:case 8:case 17:case 18:case 26:case 34:parts=h;break;
    case 6:parts=[b,first];break;
    case 7:parts=[first,h[1]||'✓'];break;
    case 10:parts=s.rule.split(' → ');break;
    case 11:parts=[a.includes('nicht')?'nicht …?':'…?',last];break;
    case 12:parts=h;break;
    case 14:parts=[b,first];break;
    case 15:parts=h.length>1?h:[first||'∅',a];break;
    case 16:parts=[a,first||'✓'];break;
    case 20:parts=['welch'+first,'dies'+last];break;
    case 21:parts=[b,first];break;
    case 25:parts=[b,first];break;
    case 32:parts=h.map((p,i)=>p+' '+(p==='um'?s.art.hour+' Uhr':p==='am'?s.art.day:s.art.month));break;
    case 33:parts=[a,first];break;
    case 35:parts=[a];break;
    case 44:parts=[h[0],h[1],h[2]];break;
    case 47:parts=[first,last];break;
    case 49:parts=s.rule.split(' → ');break;
  }
  const options=s.options[axis],index=(s.indices[axis]+1)%options.length;
  return {kind,why,parts:parts.filter(Boolean),caption:s.after,action:options[index],select:{row:axis,index}};
}

const labels=[
  ['Weiter mit','Switch to','Passer à','Badilisha'],
  ['Ansicht zurücksetzen','Reset view','Recentrer','Rudisha mwonekano']
];
export function mount(host,{lang,state,select,report,signal}){
  const language=Math.max(0,['de','en','fr','sw'].indexOf(lang));
  host.classList.add('lv-basics');
  host.innerHTML=`<div class="lv-workshop">
    <p lang="de" class="lv-example" aria-live="polite"></p>
    <button type="button" class="lv-model"><span aria-hidden="true"></span><canvas aria-hidden="true"></canvas></button>
    <button type="button" class="lv-straight" hidden>↺</button>
    <button type="button" class="lv-next"><span></span><b lang="de"></b> →</button>
    </div><p class="lv-why" lang="de"></p>`;
  const get=s=>host.querySelector(s),canvas=get('canvas'),stage=get('.lv-model'),center=get('.lv-straight');
  const fallback=get('.lv-model span'),next=get('.lv-next');
  center.setAttribute('aria-label',labels[1][language]);
  get('.lv-next span').textContent=labels[0][language]+' ';
  let latest=state,model,spec,angle=0,drag=null,moved=false;
  function context(){
    report({part:spec.kind+'.'+latest.n,caption:spec.caption,render:model?'3d':'2d',selection:latest.label+' · '+spec.parts.join(' / ')});
  }
  function update(s){
    latest=s;
    if(s.practising)return;
    spec=describe(s);
    get('.lv-example').textContent=spec.caption;
    get('.lv-why').textContent=spec.why;
    get('.lv-next b').textContent=spec.action;
    stage.setAttribute('aria-label',next.textContent);
    fallback.textContent=spec.parts.join(' · ');
    if(!model){
      const picture=host.parentElement.querySelector('.a1-result .a1-art, .gx-choices [aria-pressed="true"] img, .gx-top img');
      if(picture){
        const poster=picture.cloneNode(true);
        poster.removeAttribute('id');poster.classList.add('lv-print');
        fallback.prepend(poster);
      }
    }
    host.dataset.kind=spec.kind;
    model?.explain({...spec,art:s.art,indices:s.indices,view:s.view,n:s.n});
    context();
  }
  stage.onpointerdown=e=>{
    if(!e.isPrimary||!model)return;
    drag={x:e.clientX,start:angle};moved=false;stage.setPointerCapture(e.pointerId);
  };
  stage.onpointermove=e=>{
    if(!drag||!e.isPrimary)return;
    const dx=e.clientX-drag.x;
    if(!moved&&Math.abs(dx)<9)return;
    moved=true;angle=Math.max(-.48,Math.min(.48,drag.start-.005*dx));
    center.hidden=false;model?.move(angle);
  };
  stage.onpointerup=stage.onpointercancel=()=>{drag=null;};
  center.onclick=()=>{angle=0;center.hidden=true;model?.move(0);};
  stage.onclick=e=>{if(!e.detail||!moved)select(spec.select);};
  next.onclick=()=>select(spec.select);
  function lose(){
    model?.dispose();model=null;
    host.classList.remove('lv-drawn');center.hidden=true;
    if(!signal.aborted)update(latest);
  }
  const near=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting||signal.aborted)return;
    near.disconnect();
    Promise.all([import('../ueben/figures.mjs'),import('./workshop.mjs')])
      .then(([actors,lab])=>signal.aborted?null:actors.renderActors(canvas,lose,lab.workshop))
      .then(result=>{
        if(signal.aborted){result?.dispose();return;}
        model=result;update(latest);
        host.classList.add('lv-drawn');
      }).catch(lose);
  },{rootMargin:'270px'});
  near.observe(host);
  return {update,dispose(){near.disconnect();lose();}};
}
