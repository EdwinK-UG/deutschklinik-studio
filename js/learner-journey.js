// Signed-in learners. Public catalog metadata and account progress only.
// Lesson access, scoring and Liv's scene state stay with the lesson player.
(() => {
'use strict';
const stylesheet = document.currentScript.dataset.styles;
function applyTheme(host){
  if(host)host.dataset.theme=document.documentElement.dataset.theme||'auto';
}
window.addEventListener('app:theme',()=>applyTheme(document.getElementById('learner-journey')));
const art = level => 'assets/journey/' + level + '.webp';
const sun = `<svg class="sun" viewBox="0 0 58 58" fill="none" aria-hidden="true">
    <path d="M30 3l-.6 6M44 7l-3.7 5.9M53 18l-6 2.4m8 10.2-6.7-.4m3.1 13-5.7-4m-5 12.8-2.9-6M27 55l.5-6.5m-13 2.5 3.8-5.5M5 40l6-2M3 27l6 .8m-2-13 6 3.1m4-12 3 6" stroke="#ef9b20" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M44.6 29c0 9.1-6.5 15.4-15.7 15.4S13.4 38 13.4 29.5c0-9.3 6.3-16.1 15.9-16.1S44.6 20 44.6 29" fill="#ffbf32"/>
    <path d="M19 38c5.1 5 16.5 6.2 22-2-2 8.8-16.6 12.6-22 2" fill="#f6a21a"/>
  </svg>`;
const mountain = fraction => `<svg class="mountain" viewBox="0 0 120 120" aria-hidden="true">
    <defs><clipPath id="disk"><circle cx="60" cy="60" r="43"/></clipPath></defs>
    <circle cx="60" cy="60" r="54" fill="none" stroke="#e6eefc" stroke-width="8"/>
    <circle cx="60" cy="60" r="54" pathLength="100" stroke-dasharray="${fraction*100} 100" fill="none" stroke="#3269ec" stroke-width="8" stroke-linecap="round" transform="rotate(-90 60 60)"/>
    <g clipPath="url(#disk)">
      <circle cx="60" cy="60" r="43" fill="#e0f3ff"/>
      <circle cx="37" cy="53" r="10" fill="#ffd168"/>
      <path fill="white" d="M14 44h36q-1-3-7-3-3-7-10-4-4-8-12 0m50 16h34V41q-5-3-10 3-8-2-13 5-8-1-11 4"/>
      <path d="M61 52V22" stroke="#254576" stroke-width="2.4" stroke-linecap="round"/>
      <path fill="#f75940" d="M62 24q6-3 12 0t12 0l-3.5 6 4 6q-7 4-13 1t-11-.2Z"/>
      <path fill="#8db7dd" d="M3 85 29 56l25 19 25-17 24 24v26H7Z"/>
      <path fill="#508cc1" d="m17 94 44-47 41 48-42 16z"/>
      <path fill="#2c6493" d="M61 47 51 76l9-2-12 28h50z"/>
      <path fill="#fff" d="m43 66 18-19 18 21-12-5-4 5-6-5-7 6 1-6z"/>
      <path fill="#629e7f" d="M8 81Q20 70 60 87q35-20 56-9v29H14"/>
      <path fill="#265769" d="M10 75q18 1 53 21 15-9 47-13v26H18"/>
      <path fill="#21515a" d="m83 94 6-11h-4l5-11h-3l5-12 7 14h-3l6 13h-3l6 9M18 91l6-10h-4l6-12h-3l5-9 5 12h-3l5 10h-2l5 11"/>
    </g>
  </svg>`;
const shortName = c=>({1:'Personalpronomen',2:'Regelmäßige Verben',3:'Sein, haben, möchten',10:'W-Fragen',13:'Die Satzklammer',54:'Das Präteritum',86:'Die Satzklammer',401:'Verb-Erst-Sätze',407:'Fokuspartikeln',408:'Bekannt und neu',410:'Irreale Vergangenheit',412:'Selbst wenn',413:'Irreale Folgen',
  36:'Wo oder wohin?',40:'Adjektivendungen',76:'Relativpronomen',83:'Zeitpräpositionen',97:'Wünsche und Bedingungen',98:'Irreale Vergleiche',
  109:'Ortspräpositionen',114:'Gründe und Anlässe',125:'Die Vergangenheit',127:'Die passende Zeitform',131:'Vermutungen im Präsens',140:'Nomen im Vergleich',
  162:'Zweiteilige Konnektoren',163:'Verneinung',164:'Irgendwer und irgendwo',165:'Ortsadverbien',429:'In, an, auf und über',441:'Modalverben in Sprichwörtern',
  443:'Vermutungen im Rückblick',446:'Verben mit Präfix',449:'Genitivpronomen',457:'Superlativ und Komparativ',461:'Indirekte Rede',463:'Gründe und Einwände',
  472:'Relativsätze mit wer und was',473:'Je … desto',483:'Nomengruppen',485:'Grund und Folge',486:'Bedingung und Zweck',487:'Kommas in langen Sätzen',488:'Gesprochenes Deutsch'}[c.n]||c.title.split(/: | – /)[0])
const teaser = c=>({
  1:'Introduce yourself and the people around you.',2:'Talk about what you do every day.',3:'Say what you have and what you need.',10:'Ask who, what, when and where.',
  13:'Learn how verbs frame a sentence.',54:'Tell a story in the past tense.',86:'Find the right place for every verb.',
  401:'Express a condition without using wenn.',407:'Change the focus with auch, nur and sogar.',408:'How to order familiar and new information.',
  410:'Talk about what could have happened.',412:'Express what would stay the same.'
}[c.n]||(c.kick || c.group))


const day = (offset=0, date=new Date()) => {
  date.setDate(date.getDate()+offset);
  return [date.getFullYear(),date.getMonth()+1,date.getDate()].map(x=>String(x).padStart(2,'0')).join('-');
};
const validDate = s => typeof s==='string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s)) && day(0,new Date(s+'T12:00:00'))===s;
const days = (a,b) => Math.round((Date.parse(b)-Date.parse(a))/86400000);
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ß','ss');
const icon = (name,size=19) => `<i data-lucide="${name}" width="${size}" height="${size}" aria-hidden="true"></i>`;
const livFace = `<span class="liv"><img alt="" src="${art('liv')}"></span>`;
const timeText = n => n<60 ? n ? Math.floor(n)+' s' : '0 min' :
  [n>=3600?Math.floor(n/3600)+'h':'',Math.floor(n/60)%60?Math.floor(n/60)%60+'m':''].filter(Boolean).join(' ');
const allowedPart = part => typeof part==='string' && /^(liv|lesen[123]?|hoeren|ue-[\w-]{1,40}|grs-[a-z]|learn(?:-[\w-]{1,40})?)$/.test(part);
// The owner's preview of this page keeps its goals in memory, never in the account.
let sandbox = {};
function learning(uid,update) {
  if (!window.KONTO?.previewing?.()) return window.ACCT?.learning?.(uid,update);
  if (update) sandbox=update(sandbox);
  return sandbox;
}
// A reset starts a new course run. Historical attempts still belong to
// the learner, including results a teacher needs for assignments.
function resetAt(level){
  const user=window.ACCT?.user()?.id;
  return user && level ? Number(learning(user)?.resets?.[level])||0 : 0;
}
function restart(user,level,chapters){
  learning(user,data=>{
    const places={...data.places}, scenes={...data.scenes};
    delete places[level];
    for(const c of chapters)if(c.level===level)delete scenes[c.n];
    return {...data,places,scenes,resets:{...data.resets,[level]:Date.now()},skip:{...data.skip,[level]:true}};
  });
  GRAM.journey.invalidate();
}
function slot(uid,field,key,value) {
  learning(uid,data=>({...data,[field]:{...data[field],[key]:value}}));
}

// Record visible time only after a lesson actually opens. Keep independent daily
// counters per device so two offline sessions can merge through study-sync.
let timer = null;
function stop() { timer?.stop(); timer = null; }
function enter(n,level,part,frame) {
  const user=window.ACCT?.user()?.id;
  if (!user || window.KONTO?.profile()?.role!=='learner' || !level || !window.ACCT?.learning) return;
  const route=location.hash;
  if (timer?.route===route && timer.user===user && timer.frame===frame) return;
  stop();
  remember(n,level,part);
  let device;
  try {
    device=localStorage.getItem('dk_clock');
    if (!/^[0-9a-f-]{36}$/.test(device)) {
      device=crypto.randomUUID();
      localStorage.setItem('dk_clock',device);
    }
  } catch { device='local'; }
  const events=new AbortController();
  const options={signal:events.signal,capture:true,passive:true};
  let last=document.hidden ? null : Date.now(), activeUntil=Date.now()+300000;
  function tick() {
    const now=Date.now();
    if (last==null) return;
    const end=Math.min(now,activeUntil);
    if (end-last<1000) return;
    const add=Math.floor((end-last)/1000);
    const date=day(0,new Date(last));
    last+=add*1000;
    ACCT.learning(user,data=>{
      const entries=data.time?.[date];
      const count=Number(entries?.[device])||0;
      return {...data,time:{...data.time,[date]:{...entries,[device]:Math.min(86400,count+add)}}};
    });
  }
  function active(){
    if(document.hidden)return;
    const now=Date.now();
    if (last==null || now>activeUntil) {tick();last=now;}
    activeUntil=now+300000;
  }
  for(const target of [document,frame?.contentDocument].filter(Boolean)) {
    for(const name of ['pointerdown','keydown','scroll','input','playing']) target.addEventListener(name,active,options);
    target.addEventListener('timeupdate',e=>{if(!e.target.paused)active();},options);
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden){tick();last=null;}else active();},options);
  window.addEventListener('pagehide',()=>{tick();last=null;},options);
  window.addEventListener('pageshow',active,options);
  const interval=setInterval(tick,60000);
  timer={route,user,frame,stop(){tick();clearInterval(interval);events.abort();}};
}
function remember(n,level,part){
  const uid=window.ACCT?.user()?.id;
  if(!uid || !level || KONTO.profile()?.role!=='learner')return;
  const prev=learning(uid)?.places?.[level];
  const anchor=allowedPart(part)?part:prev?.n===n && allowedPart(prev.part)?prev.part:null;
  if(prev?.n===n && prev.part===anchor && Date.now()-prev.at<15000)return;
  slot(uid,'places',level,{n,part:anchor,at:Date.now()});
}
window.addEventListener('hashchange',()=>{if(timer?.route!==location.hash)stop();});
window.addEventListener('acct:out',stop);

// Build the same model for Today, the topic picker, and Progress. Only exercise
// IDs from the current catalog count, at the class's current pass mark.
function model(chapters,level,results,data,place) {
  const byId=new Map(), scores=new Map(), latest=new Map();
  const since=Number(data.resets?.[level])||0;
  for (const r of results) {
    if (r.at<=since || !(r.total>0))continue;
    const key=r.ch+'/'+r.ex;
    scores.set(key,Math.max(scores.get(key)||0,r.score/r.total));
    if (r.at>(latest.get(r.ch)?.at||0))latest.set(r.ch,r);
  }
  const threshold=KONTO.passMark()/100;
  for(const c of chapters){
    if (c.level!==level || c.ref || !KONTO.can(c.vocab?'vocab':'grammar') || !KONTO.canOpen(level))continue;
    const live=GRAM.journey.liv(c.n);
    const required=GRAM.requiredExercises(c.n);
    const pending=required.filter(ex=>!(scores.get(c.n+'/'+ex)>=threshold));
    const passed=required.length-pending.length;
    const done=!!(live?.full || (live && data.scenes?.[c.n]===true) || (required.length && passed===required.length));
    const r=latest.get(c.n);
    let resume=r?{at:r.at,part:'ue-'+r.ex}:null;
    if(live?.begun && (!resume || live.seen>resume.at))resume={at:live.seen,part:'liv'};
    for(const saved of [data.places?.[level],place?.ch===c.n?{...place,n:c.n}:null]){
      if(saved?.n===c.n && saved.at>since && Number.isFinite(saved.at) && (!resume || saved.at>=resume.at))
        resume={at:saved.at,part:allowedPart(saved.part)?saved.part:null};
    }
    // Move on from a passed exercise. Leave an unfinished exercise at the exact saved position.
    if(pending.length && resume?.part?.startsWith('ue-')){
      const id=resume.part.slice(3);
      if(required.includes(id) && !pending.includes(id)){
        const next=pending.find(ex=>required.indexOf(ex)>required.indexOf(id))||pending[0];
        resume={...resume,part:'ue-'+next};
      }
    }
    byId.set(c.n,{...c,live,required,passed,done,resume,activity:!!(live?.begun||r||resume)});
  }
  const all=[...byId.values()], grammar=all.filter(c=>!c.vocab), vocab=all.filter(c=>c.vocab);
  const saved=data.goals?.[level];
  const chosen=Array.isArray(saved?.ids)?[...new Set(saved.ids)].map(id=>byId.get(id)).filter(Boolean):[];
  const goal=chosen.length && validDate(saved?.due) && chosen.every(c=>c.vocab===chosen[0].vocab)?saved:null;
  const units=goal?chosen:grammar.length?grammar:vocab;
  const rest=units.filter(c=>!c.done);
  const recent=all.filter(c=>c.resume&&!c.done).sort((a,b)=>b.resume.at-a.resume.at);
  const inGoal=recent.find(c=>rest.includes(c));
  const next=inGoal||rest[0];
  const last=recent[0];
  const current=(!goal||last?.resume.at>goal.at?last:null)||next||grammar.find(c=>!c.done)||vocab.find(c=>!c.done)||units[0];
  return {byId,all,grammar,vocab,goal,units,rest,current,next};
}
function link(c,full=false){
  const base='#/'+(c.vocab?'v':'g')+'/'+c.n;
  if (full) return base+(c.vocab?'/grs-l':'');
  const part=c.resume?.part;
  if (c.live)return base+'/liv';
  if (c.vocab)return base+(allowedPart(part)&&/^(ue-|grs-)/.test(part)?'/'+part:'/grs-u');
  if (allowedPart(part)&&/^(lesen|hoeren|grs-)/.test(part))return base+'/'+part;
  if(c.level==='C1' && (/^learn-clip-\d+(?:-watch|-round-\d+)?$/.test(part) || (part?.startsWith('learn-try-') && c.required.includes(part.slice(10)))))return base+'/'+part;
  const id=part?.replace(/^(ue-|learn-)/,'');
  return base+'/learn'+(c.required.includes(id)&&/^[\w-]{1,40}$/.test(id)?'-'+id:'');
}
function mount(host,options) {
  const {user,profile,org,chapters,level,levels,results,place,arg,preview,lvName,T,esc:H,choose}=options;
  const data=learning(user);
  if(!data)return;
  applyTheme(host);
  const root=host.shadowRoot || host.attachShadow({mode:'open'});
  const active=()=>host.isConnected && ACCT.user()?.id===user && KONTO.profile()?.user_id===user && (preview?KONTO.previewing():KONTO.profile()?.role==='learner');
  // The level saved on the profile, or the one picked in the preview.
  const own=()=>preview?profile.level:KONTO.level();
  const status=model(chapters,level,results,data,place);
  const {all,grammar,vocab,byId,goal,units,rest,current,next}=status;
  const en=KONTO.lang()==='en', locale=en?'en-US':'de-DE';
  const format=d=>new Date(d+'T12:00:00').toLocaleDateString(locale,{month:'short',day:'numeric',...(d.slice(0,4)!==day().slice(0,4)?{year:'numeric'}:{})});
  const name=String(profile.display_name||'').trim().split(/\s+/)[0].slice(0,60);
  const first=!level || !KONTO.canOpen(level);
  const tab=arg.split('/').at(-1);
  const page=['practice','progress'].includes(tab)&&current?tab:'today';
  const path=part=>level && level!==own()?'#/kurs/'+level+(part==='today'?'':'/'+part):'#/start'+(part==='today'?'':'/'+part);
  const label=c=>(c.vocab?T('Topic','Thema'):T('Chapter','Kapitel'))+' '+c.no;
  const category=v=>v?T('Vocabulary','Wortschatz'):T('Grammar','Grammatik');
  const count=(n,v)=>n+' '+(v?(n===1?T('topic','Thema'):T('topics','Themen')):T(n===1?'chapter':'chapters','Kapitel'));
  const photo=l=>`<img class="scenery" src="${art(l)}" alt="">`;
  const button=(action,text,cls='',attr='')=>`<button type="button" data-action="${action}" class="${cls}" ${attr}>${text}</button>`;
  const circle=(action,text,glyph,disabled=false)=>button(action,icon(glyph),'circle',`aria-label="${text}" ${disabled?'disabled':''}`);
  const arrow=icon('arrow-right');
  const avatar=`<span class="avatar initials">${name?H(name.slice(0,1).toUpperCase()):icon('user-round')}</span>`;
  const nav=[['today','house',T('Today','Heute')],['practice','layers',T('Practice','Üben')],['progress','bar-chart-3',T('Progress','Fortschritt')]];
  const brand=org?.kind==='school'?`${typeof org.logo_url==='string'&&org.logo_url.startsWith('https://')?`<img alt="" src="${H(org.logo_url)}" referrerpolicy="no-referrer">`:''}<span>${H(org.name)}</span>`:
    '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M2 1h18a19 19 0 0 1 4 37.6V12L13 16v23H2z" fill="currentColor"/></svg><span>Deutschklinik</span>';
  const header=`<header class="main-head"><div class="wrap head">
    <a class="brand" href="#/start">${brand}</a>
    ${current?`<nav aria-label="${T('Main','Navigation')}">${nav.map(([k,i,t])=>`<a href="${path(k)}" ${page===k?'aria-current="page"':''}>${icon(i,20)}${t}</a>`).join('')}</nav>`:'<div></div>'}
    <div class="head-actions">${level?button('levels',`<span class="german"></span>${level}${icon('chevron-down',15)}`,'level-btn',`aria-label="${T('Change level','Niveau wechseln')} · ${level}"`)+'<span class="sep"></span>':''}
    ${button('profile',avatar,'profile',`aria-label="${T('Your profile','Dein Profil')}"`)}</div></div></header>`;
  const contentButton=button('content',icon('book-open')+T('Course content','Kursinhalt'),'outline content-btn');
  function launch(c){
    const action=c.done?T('Review','Wiederholen'):c.activity?T('Continue','Weiter'):T('Start','Starten');
    const text=c.live?(en?action+' with Liv':c.done?'Mit Liv wiederholen':c.activity?'Weiter mit Liv':'Mit Liv starten'):
      (c.done?T('Review lesson','Lektion wiederholen'):c.activity?T('Continue lesson','Lektion fortsetzen'):T('Start lesson','Lektion starten'));
    return `<a href="${link(c)}" class="primary ${c.live?'with-liv':''}">${c.live?livFace:''}${text}${arrow}</a>`;
  }
  function hero(c){
    const title=shortName(c), longest=Math.max(...title.split(' ').map(x=>x.length));
    const desc=en?teaser(c):c.kick||c.group;
    const numbers=c.live && (c.live.begun||!c.passed)?[c.live.done,c.live.total,T('scenes','Szenen')]:[c.passed,c.required.length,T('exercises','Übungen')];
    return `<section class="hero ${level}">${photo(level)}<div class="hero-inner">
      <div class="eyebrow"><span class="badge">${level}</span>${label(c)}<i></i>${category(c.vocab)}</div>
      <h2 lang="de" style="--fit:${171/longest}cqi" class="${title.length>35?'long':title.length>19?'med':''}">${H(title)}</h2>
      <p>${H(desc)}</p><div class="hero-bottom">${launch(c)}
      ${numbers[1]?`<span class="estimate">${numbers[0]}/${numbers[1]} ${numbers[2]}</span>`:''}</div>
      </div></section>
      ${goal&&next&&!rest.includes(c)?`<div class="detour">${button('return',T('Back to my goal','Zurück zu meinem Ziel')+arrow,'link')}</div>`:''}`;
  }
  function pace(left,due) {
    const remaining=days(day(),due);
    return Math.ceil(left*Math.min(1,7/Math.max(1,remaining)));
  }
  function paceText(left,v,due){
    if(!validDate(due)||due<day())return T('Choose today or a later date.','Wähle heute oder einen späteren Termin.');
    if(!left)return T('All selected topics are complete.','Alle gewählten Themen sind abgeschlossen.');
    const n=count(pace(left,due),v);
    return days(day(),due)<=7?T(`Finish ${n} by ${format(due)}.`,`Schließe bis zum ${format(due)} ${n} ab.`):
      T(`Aim for ${n} this week to finish by ${format(due)}.`,`Dein Wochenziel bis zum ${format(due)} liegt bei ${n}.`);
  }
  function goalCard(){
    const total=units.length, done=total-rest.length;
    const progress=done/total, due=goal?.due;
    const v=units[0].vocab;
    const good=goal&&due>=day()&&validDate(goal.start)&&progress>0&&progress>=1-days(day(),due)/Math.max(1,days(goal.start,due));
    const badge=!goal?'':!rest.length?T('Goal reached','Ziel erreicht'):due<day()?T('Update date','Termin ändern'):due===day()?T('Due today','Heute fällig'):good?T('On track','Im Plan'):pace(rest.length,due)+T(' this week',' diese Woche');
    const title=total===1?shortName(units[0]):T(`Finish ${total} ${level} ${v?'topics':'chapters'}`,`${total} ${level}-${v?'Themen':'Kapitel'} abschließen`);
    return `<section class="card goal"><div class="row-between"><h2>${icon('goal')}${T('My goal','Mein Ziel')}</h2>
      ${goal?button('goal',icon('pencil',15)+T('Edit goal','Ziel ändern'),'edit-btn'):''}</div>
      <div class="goal-body">${mountain(goal?progress:0)}<div>
      ${goal?`<h3>${H(title)}</h3><p class="due">${icon('calendar-days',16)}${T('By ','Bis ')}${format(due)}</p>
       <div class="goal-meta">${done} ${T('of','von')} ${total} ${T('complete','erledigt')}
       <span class="status ${good||!rest.length?'':'neutral'}">${badge}</span></div>`:
       `<h3>${T('Choose a learning goal','Setze dir ein Lernziel')}</h3><p>${T('Pick what to cover and by when.','Was möchtest du bis wann schaffen?')}</p>
       ${button('goal',T('Set a goal','Ziel setzen')+arrow,'link')}`}</div></div>
       ${goal&&page==='progress'?`<p class="under">${paceText(rest.length,v,due)}</p>`:''}</section>`;
  }
  function studyCard(){
    const totals=new Map();
    for(const [d,entries] of Object.entries(data.time||{})){
      if(!validDate(d)||!entries||typeof entries!=='object')continue;
      totals.set(d,Math.min(86400,Object.values(entries).reduce((s,v)=>s+(Number.isInteger(v)&&v>0?v:0),0)));
    }
    const dates=Array.from({length:7},(_,i)=>day(i-6)), seconds=d=>totals.get(d)||0;
    const max=Math.max(...dates.map(seconds),60);
    const bars=dates.map(d=>{
      const title=format(d)+' · '+timeText(seconds(d));
      return `<button class="bar" aria-label="${title}"><span role="tooltip">${title}</span><div class="${seconds(d)?'':'zero'}" style="height:${Math.max(4,Math.round(seconds(d)/max*65))}px"></div>
      ${new Date(d+'T12:00:00').toLocaleDateString(locale,{weekday:'narrow'})}</button>`;
    }).join('');
    return `<section class="card study"><div class="row-between"><h2>${icon('clock')}${T('Study time','Lernzeit')}</h2>
       ${page==='today'?`<a class="view-btn" href="${path('progress')}" aria-label="${T('See progress','Fortschritt ansehen')}">${icon('arrow-up-right',21)}</a>`:''}</div>
       <div class="time-body"><div><div class="bigtime">${timeText(dates.reduce((s,d)=>s+seconds(d),0))}</div><p>${T('Last 7 days','Letzte 7 Tage')}</p>
       <p class="total">${icon('watch',16)}${timeText([...totals.values()].reduce((a,b)=>a+b,0))} ${T('total','insgesamt')}</p></div>
       <div class="bars">${bars}</div></div>
       ${page==='progress'?`<p class="under">${T('Time in open lessons across all levels since tracking began. Hidden tabs and long pauses are excluded.','Lernzeit in geöffneten Lektionen aller Niveaus seit Beginn der Messung. Ausgeblendete Tabs und längere Pausen zählen nicht.')}</p>`:''}</section>`;
  }


  function levelGrid(){
    return `<div class="levels"><h2 id="modal-title">${first?T('Where would you like to begin?','Wo möchtest du anfangen?'):T('Choose your level','Wähle dein Niveau')}</h2>
      <p>${profile.org_id?T('Your teacher manages access to each level.','Deine Lehrkraft schaltet deine Niveaus frei.'):first?T('New to German? Start with A1. You can switch any time.','Neu in Deutsch? Starte mit A1. Du kannst jederzeit wechseln.'):T('Your place is saved in each level.','Wir merken uns deinen Stand auf jedem Niveau.')}</p>
      <div class="levels-grid">${levels.map(l=>{
        const pending=KONTO.lvState(l)==='pending', locked=profile.org_id&&!KONTO.canOpen(l);
        return button('level-'+l,`${photo(l)}<span class="level-label">${l} ${locked?icon(pending?'hourglass':'lock'):level===l?icon('check'):''}</span>
          <strong>${pending?T('Requested','Angefragt'):lvName(l)}</strong>`,'scene level-card '+l,level===l&&!first?'aria-current="page"':'');
      }).join('')}</div></div>`;
  }
  function tools(){
    return `<div class="profile-choices">${[
      ['#/','search',T('Dictionary','Wörterbuch'),'dict'],['#/decks','layers',T('Flashcards','Lernkarten'),'cards'],
      ['#/lists','book-marked',T('Word lists','Wortlisten'),'lists'],['#/play','gamepad-2',T('Games','Spiele'),'games'],
      ['#/live-classes','users',T('Live classes','Live-Kurse')]
    ].filter(x=>!x[3]||KONTO.mode(x[3])!=='off').map(([url,img,text])=>`<a href="${url}">${icon(img)}${text}${icon('chevron-right')}</a>`).join('')}</div>`;
  }
  const resetButton=()=>current?button('reset',icon('rotate-ccw')+T('Reset '+level+' progress','Fortschritt in '+level+' zurücksetzen'),'link reset-level'):'';
  function confirmReset(){
    show(`<div class="reset-confirm"><h2 id="modal-title">${T('Reset '+level+' progress?','Fortschritt in '+level+' zurücksetzen?')}</h2>
      <p>${T('Start grammar and vocabulary again from the first topic in your plan. This clears your place and completion marks for '+level+' only.',
        'Du beginnst mit dem ersten Thema deines Plans. Dein Lernstand und deine Markierungen für Grammatik und Wortschatz in '+level+' werden zurückgesetzt.')}</p>
      <p>${T('Your goals, study time, past results and other levels stay as they are.','Deine Ziele, Lernzeit, bisherigen Ergebnisse und anderen Niveaus bleiben erhalten.')}</p>
      ${preview?`<p>${T('This reset only affects your learner preview.','Das Zurücksetzen gilt nur für deine Lernvorschau.')}</p>`:''}
      <div class="topic-actions">${button('close',T('Cancel','Abbrechen'),'outline')}${button('confirm',T('Reset '+level,level+' zurücksetzen'),'primary')}</div></div>`);
  }
  function profilePanel(){
    return `<div class="profile-panel">${avatar}<h2 id="modal-title">${H(profile.display_name||T('My profile','Mein Profil'))}</h2>
      <div class="profile-choices">
       ${button('levels',icon('route')+T('Change level','Niveau wechseln')+icon('chevron-right'))}
       <a href="#/settings">${icon('settings')}${T('Settings','Einstellungen')}${icon('chevron-right')}</a>
       ${button('theme',icon('sun')+T('Switch appearance','Farbschema wechseln')+icon('chevron-right'))}
       ${button('account',icon('user')+T('Account & sign out','Konto und Abmeldung')+icon('chevron-right'))}
       ${resetButton()}
      </div>${tools()}</div>`;
  }
  function dashboard(){
    if(first)return `<div class="onboard-box">${levelGrid()}</div>`;
    if(!current)return `<div class="onboard-box"><h2>${T('Courses unavailable','Kurse nicht verfügbar')}</h2>${tools()}</div>`;
    const heading=page==='today'?`Hallo${name?', '+H(name):''}! ${sun}`:page==='practice'?T('Practice','Üben'):T('My progress','Mein Fortschritt');
    let body=`<div class="page-heading"><h1>${heading}</h1>${contentButton}</div>`;
    if(page==='practice'){
      const studied=all.filter(c=>c.activity||c.done).sort((a,b)=>(b.resume?.at||0)-(a.resume?.at||0));
      const cards=studied.slice(0,6).map(c=>`<a class="review-card" href="${link(c)}"><div class="eyebrow">${icon(c.done?'circle-check':'history')}${label(c)}</div><h2 lang="de">${H(shortName(c))}</h2>
        <span class="link">${T('Practice again','Erneut üben')} ${arrow}</span></a>`).join('');
      body+=`<p>${cards?T('Revisit a recent lesson.','Wiederhole eine deiner letzten Lektionen.'):T('Your recent lessons will appear here.','Hier findest du bald deine letzten Lektionen.')}</p>
        <div class="review-grid">${cards}</div>${tools()}`;
    } else {
      if(page==='today')body+=hero(current);
      body+=`<div class="stats">${goalCard()}${studyCard()}</div>`;
      if(page==='progress'){
        body+=`<section class="card detail"><div class="row-between"><h2>${icon('target')}${level} · ${lvName(level)}</h2></div>
          ${[grammar,vocab].filter(list=>list.length).map(list=>{
            const num=list.filter(c=>c.done).length;
            return `<div class="overview"><div class="row-between"><strong>${category(list[0].vocab)}</strong><span>${num} / ${list.length}</span></div>
            <progress aria-label="${category(list[0].vocab)}" max="${list.length}" value="${num}"></progress></div>`;
          }).join('')}
          <p>${T('Complete the required exercises or finish the guided scenes with Liv.','Bestehe die Pflichtübungen oder schließe die geführten Szenen mit Liv ab.')}</p>
          ${goal?button('goal-topics',T('See my goal topics','Meine Zielthemen ansehen')+arrow,'link'):''}${resetButton()}</section>`;
      }
    }
    return `<div class="wrap dashboard">${body}</div>`;
  }

  // The shadow root keeps lesson typography and account controls independent.
  // Preserve open forms through background refreshes of the same account.
  const signature=JSON.stringify([user,location.hash,level,profile.display_name,en,first,profile.org_id,profile.requested_role,org?.logo_url,org?.name,levels.map(l=>KONTO.lvState(l)),goal,data.skip?.[level],data.resets?.[level],data.time,current?.n,all.map(c=>[c.n,c.done,c.passed,c.resume?.at,c.resume?.part,c.live?.done])]);
  if(host.journeyKey===signature)return;
  host.journeyKey=signature;
  root.innerHTML=`<link rel="stylesheet" href="${H(stylesheet)}"><div id="journey-screen">${header}${dashboard()}</div><dialog aria-labelledby="modal-title"></dialog>`;
  const dialog=root.querySelector('dialog');
  const draw=()=>window.lucide?.createIcons({root});
  draw();
  function close(){
    if(dialog.open&&dialog.close)dialog.close();else dialog.removeAttribute('open');
  }
  function show(html){
    dialog.innerHTML=`<div class="panel">${button('close',icon('x'),'circle close',`aria-label="${T('Close','Schließen')}"`)}${html}</div>`;
    draw();
    if(!dialog.open){
      if(dialog.showModal)dialog.showModal();else dialog.setAttribute('open','');
    }else dialog.querySelector('button')?.focus({preventScroll:true});
    dialog.scrollTop=0;
  }
  const searchBox=()=>`<label class="search">${icon('search')}<input type="search" aria-label="${T('Search topics','Themen suchen')}" placeholder="${T('Search in English or German','Auf Deutsch oder Englisch suchen')}"></label>`;
  const tabs=(v,action)=>`<div class="tabs">${[false,true].map(b=>button(action+'-'+Number(b),category(b),'',`aria-pressed="${b===v}" ${(b?vocab:grammar).length?'':'disabled'}`)).join('')}</div>`;
  let descriptions;
  const matches=(list,q)=>list.filter(c=>norm([c.title,shortName(c),label(c),c.group,c.kick,teaser(c),descriptions?.[c.n]].join(' ')).includes(norm(q.trim())));
  function search(handler){
    const input=dialog.querySelector('input[type=search]');
    const run=()=>{if(input.isConnected){handler(input.value);draw();}};
    input.oninput=run;
    if(!descriptions)fetch('content/public-pages.json',{credentials:'omit'}).then(r=>r.json()).then(r=>{
      descriptions=r.chapters||{}; if(input.value)run();
    }).catch(()=>{});
  }
  let item=current,groups=[],index=0;
  function sectionJump(c){
    const base=link(c,true).split('/grs-l')[0]+'/';
    const entry=(part,name)=>`<option value="${H(base+part)}">${H(name)}</option>`;
    const scenes=!c.vocab&&window.C1Guide&&window.C1Concepts?.[c.n]?C1Guide.sequence(c.n,[],en):[];
    const intro=scenes.length && GRAM.journey.opening(c.n);
    const lessons=scenes.length?(intro?entry('learn-clip-0',T('Short film','Kurzfilm')+' · '+intro):'')+
      scenes.map((s,i)=>entry('learn-clip-'+i+(!i&&intro?'-watch':''),(i+1)+' · '+s.title)).join(''):
      c.live?entry('liv',T('Scenes with Liv','Szenen mit Liv')):c.vocab?entry('grs-l',T('Word list','Wortliste')):'';
    const activities=!c.vocab&&!c.live?entry('lesen',T('Reading','Lesen'))+entry('hoeren',T('Listening','Hören')):'';
    const tasks=GRAM.journey.exercises(c.n).map(({id,title},i)=>entry((c.live||c.vocab?'ue-':'learn-')+id,(i+1)+' · '+title)).join('');
    return `<select class="jump-section" aria-label="${T('Jump to a section','Zum Abschnitt springen')}">
      <option selected value="">${T('Jump to a section…','Zum Abschnitt springen…')}</option>
      ${lessons}${activities}
      ${tasks?`<optgroup label="${T('Exercises','Übungen')}">${tasks}</optgroup>`:''}
    </select>`;
  }
  function content(c){
    item=c;
    groups=[];
    for(const topic of c.vocab?vocab:grammar){
      const last=groups.at(-1);
      if(!last||last.length>=5||last[0].group!==topic.group)groups.push([]);
      groups.at(-1).push(topic);
    }
    index=groups.findIndex(g=>g.includes(c));
    const group=groups[index];
    const section=g=>c.vocab?`${category(true)} · ${g[0].no}–${g.at(-1).no}`:g[0].group.replace(/^[ABC]\d · | · [ABC]\d$/g,'');
    show(`<div class="contents">
      <h2 id="modal-title">${level} ${T('course content','Kursinhalt')}</h2>${searchBox()}<div class="results" hidden></div>
      <div class="explore"><div class="row-between">${tabs(c.vocab,'browse')}${button('content',icon('map-pin')+T('My place','Mein Stand'),'link',current===item?'disabled':'')}</div>
      <div class="route scene ${level}">${photo(level)}
        <div class="route-select">${circle('prev',T('Previous section','Voriger Abschnitt'),'arrow-left',index===0)}
          <label><span>${H(section(group))}</span>${icon('chevron-down',16)}
          <select aria-label="${T('Choose section','Abschnitt wählen')}">${groups.map((g,i)=>`<option value="${i}" ${i===index?'selected':''}>${H(section(g))} · ${label(g[0])}</option>`).join('')}</select></label>
          ${circle('next',T('Next section','Nächster Abschnitt'),'chevron-right',index===groups.length-1)}</div>
        <div class="stations">${group.map(t=>button('topic-'+t.n,t!==c&&t.done?icon('check'):t.no,'',`aria-pressed="${t===c}" title="${H(t.title)}" aria-label="${label(t)} ${H(t.title)}"`)).join('')}</div>
      </div>
      <div class="topic-info" aria-live="polite"><div class="eyebrow">${label(c)} ${c.done?T(' · Complete',' · Erledigt'):c.activity?T(' · In progress',' · Begonnen'):''}</div>
        <h3 lang="de">${H(c.title)}</h3><p>${H(en?descriptions?.[c.n]||teaser(c):c.kick||c.group)}</p></div>
      ${sectionJump(c)}
      <div class="topic-actions">${launch(c)}<a class="outline" href="${link(c,true)}">${icon(c.vocab?'book-open':'film')}${c.vocab?T('Word list','Wortliste'):T('Full chapter','Ganzes Kapitel')}</a></div>
      </div></div>`);
    dialog.querySelector('.route-select select').onchange=e=>content(groups[+e.target.value][0]);
    dialog.querySelector('.jump-section').onchange=e=>{
      if(active()&&e.target.value){close();location.hash=e.target.value;}
    };
    search(q=>{
      const box=dialog.querySelector('.results');
      box.hidden=!q.trim();dialog.querySelector('.explore').hidden=!box.hidden;
      const list=matches(all,q);
      box.innerHTML=list.map(t=>button('topic-'+t.n,`<span><small>${category(t.vocab)} · ${label(t)}</small>${H(t.title)}</span>${icon('chevron-right')}`)).join('')||T('No matches. Try another word.','Keine Treffer. Probiere ein anderes Wort.');
    });
  }


  let v,ids,due,automatic=false;
  const available=()=>v?vocab:grammar;
  const preset=n=>available().filter(c=>!c.done).slice(0,n).map(c=>c.n);
  function edit(pick=false){
    v=goal?units[0].vocab:!grammar.length;
    ids=goal?units.map(c=>c.n):preset(5);
    due=goal?.due||day(28);
    if(pick)pickTopics();else editor();
  }
  function editor(){
    const remaining=preset(Infinity).length;
    const options=[5,10].filter(n=>n<remaining);
    const selected=n=>n===-1?ids.length===available().length:String(ids)===String(preset(n));
    const choice=(action,text,on)=>button(action,text,'',`aria-pressed="${on}"`);
    const first=byId.get(ids[0]), last=byId.get(ids.at(-1));
    show(`<div class="goal-editor">
      <h2 id="modal-title">${goal?T('Edit your goal','Dein Ziel ändern'):T('Set a goal','Ein Ziel setzen')}</h2>
      <p>${T(`What would you like to cover in ${level}?`,`Was möchtest du in ${level} schaffen?`)}</p>
      ${tabs(v,'type')}
      <div class="row-between group-name"><h3>${v?T('Choose topics','Themen wählen'):T('Choose chapters','Kapitel wählen')}</h3>
      ${button('pick',T('Pick topics','Auswählen')+icon('chevron-right'),'link')}</div>
      <div class="choices">
        ${options.map(n=>choice('preset-'+n,T('Next ','Nächste ')+n,selected(n))).join('')}
        ${choice('all',T('All ','Alle ')+available().length,selected(-1))}
        ${choice('pick',T('Custom','Eigene'),!options.some(selected)&&!selected(-1))}
      </div>
      ${button('pick',`${icon('book-open')}<span>${count(ids.length,v)} ${T('selected','gewählt')}
        <small>${first?H(shortName(first))+(last===first?'':' → '+H(shortName(last))):''}</small></span>${icon('chevron-right')}`,'selection')}
      <h3>${T('Finish by','Abschließen bis')}</h3>
      <div class="choices dates">${[2,4,8].map(n=>choice('due-'+n,n+T(' weeks',' Wochen'),due===day(n*7))).join('')}
       <label class="date-input">${icon('calendar-days')}<input type="date" min="${day()}" value="${H(due)}" aria-label="${T('Target date','Zieldatum')}"></label></div>
      <div class="summary" aria-live="polite">${icon('target')}<span></span></div>
      ${button('save',(goal?T('Save changes','Änderungen speichern'):T('Start my plan','Plan starten'))+arrow,'primary wide')}
      ${automatic?button('later',T('Decide later','Später entscheiden'),'ghost wide'):''}</div>`);
    function update(){
      const left=ids.filter(id=>!byId.get(id).done).length;
      dialog.querySelector('.summary span').textContent=!ids.length?T('Choose a topic.','Wähle ein Thema aus.'):paceText(left,v,due);
      dialog.querySelector('[data-action=save]').disabled=!left||!validDate(due)||due<day();
    }
    dialog.querySelector('input[type=date]').oninput=e=>{
      due=e.target.value;
      dialog.querySelectorAll('.dates button').forEach(b=>b.setAttribute('aria-pressed',due===day(+b.dataset.action.slice(4)*7)));
      update();
    };
    update();
  }
  function pickTopics(){
    show(`<div class="pick">${button('editor',icon('arrow-left')+T('Back to goal','Zurück zum Ziel'),'back')}
    <h2 id="modal-title">${level} · ${category(v)}</h2>${searchBox()}<div class="choice-list"></div>
    <div class="row-between">${button('clear',T('Clear selection','Auswahl löschen'),'link')}${button('use','','primary')}</div></div>`);
    const box=dialog.querySelector('.choice-list'), apply=dialog.querySelector('[data-action=use]');
    function refresh(){
      apply.textContent=T('Use ','Übernehmen · ')+count(ids.length,v);
      apply.disabled=!ids.length;
    }
    function filter(q){
      box.innerHTML=matches(available(),q).map(c=>`<label><input type="checkbox" value="${c.n}" ${ids.includes(c.n)?'checked':''}><span>
       <small>${label(c)} ${c.done?T(' · Complete',' · Erledigt'):''}</small>${H(c.title)}</span></label>`).join('')||T('No matches','Keine Treffer');
      box.scrollTop=0;refresh();
    }
    box.onchange=e=>{
      const n=Number(e.target.value);
      ids=available().filter(c=>c.n===n?e.target.checked:ids.includes(c.n)).map(c=>c.n);
      refresh();
    };
    search(filter);filter('');
  }
  function dismiss(){
    if(automatic)slot(user,'skip',level,true);
    automatic=false;close();
  }
  dialog.oncancel=e=>{e.preventDefault();dismiss();};
  dialog.onclick=e=>{if(e.target===dialog)dismiss();};
  if(host.onJourneyClick)root.removeEventListener('click',host.onJourneyClick);
  host.onJourneyClick=async e=>{
    const b=e.target.closest('[data-action]');
    if(!b||!active()||b.disabled)return;
    const [action,raw]=b.dataset.action.split('-'), value=Number(raw);
    switch(action){
      case 'theme': document.getElementById('theme')?.click();break;
      case 'account': close();document.getElementById('acct')?.click();break;
      case 'reset':if(current)confirmReset();break;
      case 'confirm':
        if(current&&dialog.querySelector('.reset-confirm')){
          restart(user,level,chapters);close();KONTO.refresh();
        }
        break;
      case 'profile': show(profilePanel());break;
      case 'levels': show(levelGrid());break;
      case 'level':
        if(!levels.includes(raw))return;
        if(profile.org_id&&!KONTO.canOpen(raw)){close();KONTO.lockSheet(raw);break;}
        b.disabled=true;
        try{await choose(raw);}finally{b.disabled=false;if(active()&&own()===raw)close();}
        break;
      case 'goal': edit(raw==='topics');break;
      case 'editor':case 'use':editor();break;
      case 'type': if(v!==!!value){v=!!value;ids=preset(5);editor();}break;
      case 'preset':ids=preset(value);editor();break;
      case 'all':ids=available().map(c=>c.n);editor();break;
      case 'due':due=day(7*value);editor();break;
      case 'pick':pickTopics();break;
      case 'clear':ids=[];pickTopics();break;
      case 'save':
        if(!validDate(due)||due<day()||!ids.length||!ids.every(id=>byId.has(id)))return;
        slot(user,'goals',level,{ids,due,start:goal?.due===due&&String(goal.ids)===String(ids)?goal.start:day(),at:Date.now()});
        close();KONTO.refresh();break;
      case 'return':slot(user,'places',level,{n:next.n,part:next.resume?.part||null,at:Date.now()});close();KONTO.refresh();break;
      case 'content':content(current);break;
      case 'browse':if(item.vocab!==!!value)content((value?vocab:grammar)[0]);break;
      case 'next':case 'prev':content(groups[index+(action==='next'?1:-1)][0]);break;
      case 'topic':content(byId.get(value));break;
      case 'later':case 'close':dismiss();break;
    }
  };
  root.addEventListener('click',host.onJourneyClick);
  // Only new, untouched courses start with goal selection. Returning learners
  // can start immediately even if they never set a goal.
  if(page==='today'&&current&&!goal&&!data.skip?.[level]&&!profile.requested_role&&!all.some(c=>c.activity)){
    automatic=true;edit();
  }
}
window.LearnerJourney={mount,enter,remember,stop,resetAt,resetPreview(){sandbox={};window.GRAM?.journey?.invalidate();}};
})();
