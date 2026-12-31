import {liveTransport} from './live-transport.mjs?v=2';
import {directTransport,redeemCode} from './live-direct.mjs?v=3';
import {conversation} from './live-speech.mjs?v=12';
import {teachingBoard} from './live-board.mjs?v=5';
import {filmContext,buildLesson} from './live-scenes.mjs?v=4';
import {screenOf,lessonIndex,describe} from './live-context.mjs?v=2';

// Only authored lesson content. Exclude personalised greetings, answer fields,
// grades and the user's profile from Liv's context.
// Pages with "Ask Liv" say themselves what the learner is looking at (tutor.js).
const withAsk=()=>['steps','reader','learn','play','practice','speaking','home'].includes(view);
function lessonExample(){
  const own=withAsk()&&screenOf(window.LivTutor?.here);
  if(own)return own;
  if(view==='first'){
    const i=s.intro;
    if(i===0)return 'Hallo!';
    if(i===5)return 'Du bist …';
    const item=i<8?(i===3&&s.tired?PATH.feel:PATH.welcome[i]):null;
    return item?item[0].replace('@','…'):currentIntro().de;
  }
  if((view==='film'||view==='cinema')&&video)return filmContext(video,CLIPS,shots,frames);
  if(view==='reader')return root.querySelector('.lr-active span,.lr-passage .lr-line span')?.textContent || 'Chapter 1 · Reading';
  if(view==='speaking'||view==='examples'||view==='review')
    return root.querySelector('#roleWords,.sentence[lang=de],.sentence')?.textContent.trim() || 'Chapter 1 · Personal pronouns';
  return [CLIPS[s.part]?.title,CLIPS[s.part]?.line].filter(Boolean).join(' · ')||'Chapter 1';
}
function el(name,text,cls){
  const node=document.createElement(name);
  if(text)node.textContent=text;
  if(cls)node.className=cls;
  return node;
}
function makeButton(text,action,cls){
  const b=el('button',text,cls);b.type='button';b.onclick=action;return b;
}
export function install(config){
  const siteStyle=el('style',`
    @media(min-width:1060px){body.with-live-tutor{padding-right:376px}}
    @media(max-width:1059px){body.with-live-tutor{padding-bottom:calc(var(--live-tutor,90px) + 16px)}body.with-live-tutor .st-foot{bottom:var(--live-bar,80px)}}
    .modelLine .tutor-word{background:#ffe187;color:#57370d;border-radius:.25em}
  `);
  document.head.append(siteStyle);
  const host=el('aside');
  host.setAttribute('aria-label','Ask Liv');
  const panel=host.attachShadow({mode:'open'});
  const style=el('link');style.rel='stylesheet';style.href='./live-call.css?v=7';
  const launch=makeButton('Talk to Liv',show,'launch');
  const shell=el('section',null,'call');
  const picture=el('div',null,'stage');
  picture.innerHTML=Garden.hills;
  const canvas=el('canvas');
  const tag=el('strong',null,'tag');tag.hidden=true;
  picture.append(canvas,tag);
  const body=el('div',null,'content');
  shell.append(picture,body);panel.append(style,launch,shell);
  // On a small screen Liv is a bar at the bottom. The page keeps room for it, so everything can still be reached.
  const room=new ResizeObserver(()=>{
    const all=shell.offsetHeight,slide=shell.querySelector('.lessonBoard')?.offsetHeight||0;
    document.body.style.setProperty('--live-tutor',all+'px');document.body.style.setProperty('--live-bar',all-slide+'px');
  });room.observe(shell);
  document.body.append(host);
  // Online the learner's own account opens the call. On the owner's Mac it is still the private test code.
  const online=!!config.livUrl,account=config.account;
  let channel,chat,actor,loading,connected=false,waiting=false,code='',attempt=0,example='';
  const current=()=>view==='first'&&$('field')&&live?live:actor;
  const mark=(word='')=>{
    root.querySelectorAll('.modelLine .syllable').forEach(n=>{
      const k=n.textContent.toLowerCase().replace(/[^a-zäöüß]/g,'');
      n.classList.toggle('tutor-word',!!k&&word.toLowerCase().split(' ').includes(k));
    });
    tag.hidden=!word;tag.textContent=word;
  };
  function restore(){
    mark();
    if(current()===live&&live&&latest)live.act(latest.gesture,null,latest.mode||'');
    else actor?.act('nod',null,'');
  }
  function pause(){
    pauseExamples();stopSequence();pauseMenu();window.LivStep?.quiet();
    root.querySelectorAll('.syllable.lit').forEach(n=>n.classList.remove('lit'));
  }
  const steps=window.LivTutor?.lesson()??window.LivStep?.script();
  const guide=lessonIndex(steps,buildLesson(CLIPS,shots,frames,COURSE.lesson.examples),window.LivTutor?.here?.title||'Chapter 1',
    shot=>typeof shot==='string'?describe(LivStage.words(shot)):'');
  const board=teachingBoard(shell,el,makeButton,(keys,stop)=>chat?.explainView(keys,stop),guide.cards,
    line=>{const here=window.LivTutor?.here;return !!here?.picture&&!here.exercise&&here.german===line});
  const api={
    lesson:guide.rows,cards:guide.cards,
    // An answer that would solve the open exercise is stopped before it is heard. The example takes its place.
    leaks:text=>window.LivTutor?.leaks(text)??false,
    rescue(reply){if(guide.cards.has('example'))board.present('example',reply)},
    lessonSounding:()=>!!(window.LivStep?.sounding||window.LivHelp?.sounding),
    present:board.present,
    inCall:on=>shell.classList.toggle('live',on),
    presentWords(text,reply){if(view!=='first')board.words(text,reply)},
    el,makeButton,mouthAt:Garden.mouthAt,restore,
    silence:()=>current()?.stop(),wake:ms=>current()?.wake(ms),
    beforeCall(){
      pause();connected=true;
      if(view==='cinema'||view==='film'||view==='reader')chat.focusOn(lessonExample());
    },
    afterCall(){connected=false;board.hide()},
    speaking:draw=>current()?.act('explain',draw,current()===live?latest?.mode||'':''),
    demonstrate(mode,word,draw,changed){
      mark(word);
      if(!changed)return;
      const gesture=mode==='self'?'self':mode==='team'||mode==='solo'?'kick':'present';
      const rig=current();
      rig?.act(gesture,draw,mode==='self'?'':mode);
      if(mode==='cat'||mode==='ball')rig?.touch(mode);
    }
  };
  function collapse(){
    board.hide();++attempt;
    chat?.dispose();chat=null;connected=false;
    channel?.close();channel=null;
    body.replaceChildren();shell.hidden=true;launch.hidden=withAsk();
    document.body.classList.remove('with-live-tutor');
  }
  function show(){
    launch.hidden=true;shell.hidden=false;document.body.classList.add('with-live-tutor');
    if(!loading){
      loading=Garden.init(canvas,()=>picture.hidden=true).then(rig=>{
        actor=rig;actor.act('wave',null,'');refresh();
      }).catch(()=>{picture.hidden=true});
    }
    if(online||code)activate(code);
    else unlock();
    refresh();
  }
  function heading(...rest){
    const top=el('div',null,'meter');
    const close=makeButton('×',collapse,'closeChat');close.setAttribute('aria-label','Close');
    top.append(el('strong','Ask Liv · AI'),close);
    body.replaceChildren(top,el('h2','Talk to Liv'),...rest);
  }
  // After signing in, or after a code was accepted elsewhere on the site, the panel goes on by itself.
  function signIn(message='Sign in to talk to Liv. Your lessons stay free without it.'){
    waiting=true;
    heading(el('p',message,'status'),makeButton('Sign in',()=>account.open()));
  }
  function needsCode(message=''){
    waiting=true;
    const form=el('form',null,'unlock');
    const label=el('label','Your code');label.htmlFor='livcode';
    const input=el('input');input.id='livcode';input.required=true;input.maxLength=20;input.placeholder='LIV-XXXX-XXXX';
    input.autocomplete='off';input.spellcheck=false;input.autocapitalize='characters';
    const button=el('button','Continue');button.type='submit';
    const status=el('p',message,'status');status.setAttribute('role','status');
    form.append(label,input,button,status);
    form.onsubmit=async e=>{
      e.preventDefault();button.disabled=true;status.textContent='Checking…';
      try{await redeemCode(account,config.workerUrl,input.value.trim());if(form.isConnected)activate('')}
      catch(e){status.textContent=e.message;button.disabled=false}
    };
    heading(el('p','You need a code to talk to Liv for now.','status'),form);
  }
  function unlock(message=''){
    body.replaceChildren();
    const top=el('div',null,'meter');
    const close=makeButton('×',collapse,'closeChat');close.setAttribute('aria-label','Close');
    top.append(el('strong','Chapter 1 · Voice test'),close);
    const form=el('form',null,'unlock');
    const label=el('label','Your private test code');label.htmlFor='invite';
    const input=el('input');input.id='invite';input.type='password';input.required=true;
    input.autocomplete='off';input.placeholder='Paste the code from your file';
    input.maxLength=70;input.spellcheck=false;input.autocapitalize='off';
    const button=el('button','Connect to Liv');button.type='submit';
    const status=el('p',message,'status');status.setAttribute('role','status');
    form.append(label,input,button,status);
    form.onsubmit=e=>{e.preventDefault();const value=input.value.trim();input.value='';activate(value)};
    body.append(top,el('h2','Talk to Liv'),form,el('p','For the invited adult tester only. Your microphone stays off until you choose to speak.','privacy'));
  }
  async function activate(value){
    const id=++attempt;waiting=false;
    if(online&&!account?.user())return signIn();
    body.replaceChildren(el('p','Connecting to Liv…','status'),makeButton('Cancel',collapse,'soft'));
    let pending;
    try{
      pending=await (online?directTransport(account,config.livUrl):liveTransport(value,config));
      const state=await pending.access(false);
      if(attempt!==id){pending.close();return}
      code=value;channel=pending;body.replaceChildren();
      pending.onDisconnect=()=>{
        if(channel!==pending)return;
        collapse();toast('Voice disconnected. Tap Talk to Liv to reconnect.');
      };
      example=lessonExample();
      chat=conversation(body,{...api,live:{...channel,access:(start,signal)=>start?channel.access(true,signal):Promise.resolve(state)},example},5,collapse);
    }catch(e){
      pending?.close();
      if(attempt!==id)return;
      code='';
      if(online){
        if(e.message==='signin')return signIn('Please sign in again.');
        if(e.message==='restricted')return needsCode();
        return heading(el('p',e.message==='confirm'?'Confirm your account first. The link is in your e-mail.':'Liv could not connect. Your lesson works without her.','status'),makeButton('Try again',()=>activate('')));
      }
      unlock(e.message==='code'||e.message==='restricted'?'Check the test code. Never enter an API key.':'Liv could not connect. Check the invitation or try again in a moment.');
    }
  }
  function refresh(){
    const similar=window.LivTutor?.here?.exercise?.example;
    if(similar?.picture)guide.cards.set('example',['',null,similar.picture,similar.german,similar.english,'An example like it']);
    else guide.cards.delete('example');
    if(shell.hidden){launch.hidden=withAsk();return}
    picture.hidden=!!($('field')&&live);
    if(!chat)return;
    if(connected)pause();
    const next=lessonExample();
    if(example!==next)board.hide();
    example=next;chat.focusOn(example);
  }
  root.addEventListener('input',e=>{
    if(e.target.id==='timeline'&&chat){
      if(connected)pause();
      board.hide();example=lessonExample();chat.focusOn(example);
    }
  });
  // An explicit request to play a clip or record a practice answer takes
  // priority over the live microphone. No recording goes to both features.
  root.addEventListener('click',e=>{
    if(connected&&e.target.closest('[data-act="toggle"],[data-act="hear"],[data-act="introAgain"],[data-read="record"],[data-read="play"],[data-read="replay"],[data-read="mine"]'))chat?.end();
  },true);
  root.addEventListener('click',e=>{
    if(!chat)return;
    const line=e.target.closest('.lr-line,.modelLine,#roleWords,.sentence');
    if(line && !withAsk()){
      if(connected)pause();
      const text=view==='first'?lessonExample():line.querySelector('span')?.textContent||line.textContent;
      if(text)chat.focusOn(text);
    }
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)chat?.hide()});
  window.addEventListener('pagehide',collapse);
  if(online){
    const again=()=>{if(waiting&&!shell.hidden)activate('')};
    const out=()=>{if(!shell.hidden)collapse()};
    const site=window.parent;
    for(const [name,act] of [['acct:in',again],['speak:access',again],['acct:out',out]]){
      site.addEventListener(name,act);window.addEventListener('pagehide',()=>site.removeEventListener(name,act),{once:true});
    }
  }
  document.addEventListener('keydown',e=>{
    if(e.composedPath().includes(host)&&e.key!=='Escape')e.stopPropagation();
  },true);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!shell.hidden&&!document.querySelector('dialog[open]'))collapse()});
  // "Ask Liv" offers the call; every new step or answer is news for Liv.
  window.LivTutor?.attach({name:'Liv',talk:show});
  window.LivTutor?.on(e=>{if(e.type!=='help')queueMicrotask(refresh)});
  shell.hidden=true;show();refresh();
  return {refresh,get running(){return connected}};
}
