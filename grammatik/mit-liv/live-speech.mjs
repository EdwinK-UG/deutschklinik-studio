import {pictureFor} from "./live-scenes.mjs?v=2";
import {collectPhrase,openingWait,schedule,micSource} from './live-audio.mjs?v=1';
export function timeLeft(ms){
  const n=Math.max(0,Math.ceil(ms/1000));
  return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
}
const reasons={
  ended:'The conversation has ended.',idle:'Liv paused after a quiet minute.',
  busy:'Liv is open on another device. Finish there first.',
  limit:'This session reached its time limit. The lesson is still free.',
  empty:'Your live minutes are used up for this month. The lesson is still free.',
  restricted:'Live chat isn’t enabled for this account.',
  provider:'Liv could not reach OpenAI. Check the project key, model access and billing.',
  offline:'Live chat is offline. You can keep playing for free.',
  pace:'Let’s take a short break before trying again.',wait:'Please wait a moment and try again.',
  mic:'No microphone found. Check your audio input or type instead.',
  denied:'Allow microphone access for this site in your browser and in Mac System Settings → Privacy & Security → Microphone. Then try again.',
  hidden:'Liv stopped when you left the page.'
};
// Only these spoken phrases can select a pose. Prefer a complete phrase
// to a noun inside it so the ball pass can finish.
export function lessonCue(words,i,mode){
  const w=words[i],after=words[i+1],before=words[i-1];
  if(w==='ich')return [after==='spiele'?'solo':'self','ich'];
  if(w==='du')return [after==='spielst'?'your':'friend','du'];
  if(w==='wir')return ['team','wir'];
  if(w==='spiele'||w==='spielst'||w==='spielen')return [w==='spiele'?'solo':w==='spielst'?'your':'team',w];
  if(['schlafen','schläft','schlafe','schläfst'].includes(w))return ['sleep',w];
  if(w==='der'&&after==='ball')return ['ball','der Ball'];
  if(w==='die'&&after==='katze')return ['cat','die Katze'];
  if(w==='minka'||w==='katze')return ['cat',w];
  if(w==='mit'&&after==='minka')return ['friend','mit Minka'];
  if((w==='mit'&&after==='dem')||w==='dem'||w==='ball'){
    const keep=['solo','your','team'].includes(mode)&&words.slice(Math.max(0,i-4),i).some(x=>/^spiel(e|st|en)$/.test(x));
    return [keep?mode:(w==='ball'&&before!=='dem'?'ball':'with'),w==='mit'?'mit dem Ball':w];
  }
  return null;
}
// Interpolate words only within a spoken phrase, excluding its leading pause.
// Future text deltas must never move an already scheduled word.
export function timedWords(words,from,phrase,start){
  const indices=[];
  let j=from;
  for(const part of phrase.text.toLowerCase().split(/\s+/)){
    const token=part.replace(/[^a-zäöüß]/g,'');
    if(!token)continue;
    while(j<words.length&&!words[j])j++;
    if(words[j]!==token)break;
    indices.push(j++);
  }
  const weight=i=>2+words[i].length;
  const total=indices.reduce((sum,i)=>sum+weight(i),0);
  let position=0;
  return indices.map(i=>{
    const at=start+(phrase.gap+(phrase.ms-phrase.gap)*position/total)/1000;
    position+=weight(i);
    return {i,at,lang:phrase.lang};
  });
}
export function conversation(host,api,cue,back){
  const {live,el,makeButton:button}=api;
  host.lang='en';
  const meter=el('div','');meter.className='meter';
  const badge=el('strong','Ask Liv · AI'),balance=el('span','');
  meter.append(badge,balance);
  const choice=el('select','');choice.className='voiceChoice';choice.setAttribute('aria-label','Compare tutors');
  if(live?.comparison)for(const [value,name] of Object.entries(live.comparison))choice.add(new Option(name,value));
  const sub=el('div','');sub.className='speech';sub.setAttribute('aria-live','polite');
  const note=el('p','');note.className='status';note.setAttribute('role','status');
  const form=el('form','');form.className='askForm';
  const input=el('input','');input.type='text';input.autocomplete='off';input.maxLength=240;
  input.placeholder='Ask a German question…';input.setAttribute('aria-label','Your question');
  const ask=button('Ask',()=>{});ask.type='submit';form.append(input,ask);
  const controls=el('div','');controls.className='actions talk';
  const beginMic=button('Talk to Liv',()=>start(true));
  const beginText=button('Type instead',()=>start(false),'soft');
  const mic=button('Mic off',()=>stream?disableMic():startMic(),'microphone');
  const mute=button('Mute Liv',()=>{muted=!muted;if(volume)volume.gain.setTargetAtTime(muted?0:1,ctx.currentTime,.004);mute.textContent=muted?'Unmute Liv':'Mute Liv';mute.setAttribute('aria-pressed',String(muted));},'soft');
  const interrupt=button('Stop reply',()=>cut(true),'soft');
  const end=button('End chat',()=>stop(),'hangup');
  const leave=button('×',back,'closeChat');
  leave.setAttribute('aria-label','Back to lesson');leave.title='Back to lesson';
  meter.append(leave);
  const disclaimer=el('p','Adult test · Uses live minutes. Relevant lesson excerpts and your voice or text go to OpenAI. Liv can make mistakes. Leave out personal details.');
  disclaimer.className='privacy';
  controls.append(beginMic,beginText,mic,mute,interrupt,end);
  const usage=el('small','');usage.className='apiUsage';usage.hidden=true;
  const topic=el('p','');topic.className='topic';
  let example='';
  let reply=0,pictures=[];
  function explainView(keys,stop){
    if(!ready)return;
    if(stop)cut(true);
    const board=keys?'Visible board, left to right: '+keys+'. ':'';
    send({type:'focus',example:(board+example).slice(0,235)});
  }
  function focusOn(value){
    const next=(value||'Chapter 1 · Personal pronouns').slice(0,235);
    if(next===example)return;
    example=next;topic.textContent=example.split(' · ')[0]||example;
    if(ready){cut(true);send({type:'focus',example});}
  }
  host.append(meter,topic,sub,note,form,controls);
  if(live?.comparison)host.append(choice,usage);
  host.append(disclaimer);
  let alive=true,running=false,ready=false,muted=false,remaining=null,deadline=0,attempt=0;
  let conn,ctx,volume,stream,source,proc,worklet=false,micPending=false,timer,abort;
  let next=0,first=null,response=false,talking=false,caption='',nodes=[],activeIndex=-1;
  const playing=new Map();
  let phrase=null,collect=null,opening=null,turnGain=null,words=[],cursor=-1;
  focusOn(api.example);
  function layout(){
    for(const b of [beginText,beginMic])b.hidden=running||!remaining;
    for(const b of [mic,mute,interrupt])b.hidden=!ready;
    mic.disabled=micPending;interrupt.disabled=!response&&!playing.size;
    end.hidden=!running;choice.hidden=running;form.hidden=!ready;disclaimer.hidden=running||!live;
    mic.textContent=stream?'Mic on':'Mic off';
    mic.setAttribute('aria-pressed',String(!!stream));
    mic.title=stream?'Turn the microphone off':'Turn the microphone on';
    balance.textContent=remaining==null?'Free lesson':timeLeft(remaining)+' left this month';
  }
  function write(text){
    sub.replaceChildren();nodes=[];activeIndex=-1;
    for(const word of text.split(/(\s+)/)){
      if(!word)continue;
      if(!word.trim()){sub.append(word);continue;}
      const span=el('span',word);nodes.push(span);sub.append(span);
    }
    clean=nodes.map(n=>n.textContent.toLowerCase().replace(/[^a-zäöüß]/g,''));
    for(let j=0;j<clean.length;j++){
      if(lessonCue(clean,j,''))nodes[j].className='german';
    }
    for(const w of words)if(w.lang==='de'&&nodes[w.i])nodes[w.i].classList.add('german');
  }
  let frame=0,lastWord=-1,mode='',clean=[];
  function direct(){
    if(!ctx||!talking)return;
    const t=ctx.currentTime;
    while(pictures.length&&pictures[0].at<=t){
      const event=pictures.shift();api.present?.(event.key,reply);
    }
    if(t>=first&&nodes.length){
      while(cursor+1<words.length&&words[cursor+1].at<=t)cursor++;
      const i=words.length?(words[cursor]?.i??0):
        Math.min(nodes.length-1,Math.floor((t-first)/Math.max(.3,next-first)*nodes.length));
      if(i!==activeIndex){
        nodes[activeIndex]?.classList.remove('lit');nodes[i].classList.add('lit');activeIndex=i;
        if(sub.scrollHeight>sub.clientHeight)sub.scrollTop=Math.max(0,nodes[i].offsetTop-sub.offsetTop-sub.clientHeight/2);
      }
      while(lastWord<i){
        const step=lessonCue(clean,++lastWord,mode);
        if(step){
          const [nextMode,phrase]=step;
          api.demonstrate(nextMode,phrase,draw,mode!==nextMode);
          mode=nextMode;
        }
      }
    }
    frame=requestAnimationFrame(direct);
  }
  function draw(){
    if(!ctx)return null;
    const t=ctx.currentTime;
    // Match jaw opening to the actual playing samples. Vowels guide the pose.
    for(const {start,pcm} of playing.values()){
      const a=Math.floor((t-start)*24000);
      if(a<0||a>=pcm.length)continue;
      let power=0;
      for(let i=a;i<Math.min(a+384,pcm.length);i++)power+=pcm[i]*pcm[i];
      const value=Math.min(1,Math.sqrt(power/384)*8);
      const shape=api.mouthAt(nodes[activeIndex]?.textContent||'a',(t*4)%1);
      return {key:shape?.key||'aa',value};
    }
    return null;
  }
  function send(obj){if(conn?.readyState===1)conn.send(JSON.stringify(obj));}
  function idle(){
    if(!response&&!playing.size){
      const spoken=talking;
      cancelAnimationFrame(frame);talking=false;api.silence();nodes[activeIndex]?.classList.remove('lit');layout();
      if(spoken){first=null;api.onReplyEnd?.();}
      note.textContent=stream?'Listening · you can interrupt':'Your turn · type or turn on the mic';
    }
  }
  function cut(tell){
    if(tell&&ready&&(response||playing.size||first!==null))send({type:'interrupt',ms:first===null?0:Math.max(0,Math.floor((ctx.currentTime-first)*1000))});
    const now=ctx?.currentTime||0;
    if(turnGain){
      turnGain.gain.setValueAtTime(1,now);
      turnGain.gain.linearRampToValueAtTime(0,now+.008);
      turnGain=null;
    }
    for(const x of playing.keys()){x.onended=null;try{x.stop(now+.009);}catch{}}
    clearTimeout(opening?.timer);opening=null;collect=null;pictures=[];
    cancelAnimationFrame(frame);mode='';lastWord=-1;api.restore();
    playing.clear();phrase=null;words=[];cursor=-1;first=null;next=0;response=false;talking=false;api.silence();
    if(ready)idle();
  }
  function playOpening(){
    if(!opening)return;
    const {samples,timer}=opening;
    clearTimeout(timer);opening=null;
    play(samples);
  }
  function audio(data){
    const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0));
    const packet=new Int16Array(bytes.buffer);
    const samples=collect?collect(packet):packet;
    if(!samples)return;
    collect=null;
    const hold=phrase&&first===null ? openingWait(samples.length/24000) : 0;
    if(hold){
      opening={samples,timer:setTimeout(playOpening,hold)};
      return;
    }
    play(samples);
  }
  function play(samples){
    // Native realtime comparisons have no phrase headers. Their audio stays
    // on its continuous 24 kHz clock, with a small initial jitter buffer.
    const {at,skip}=phrase?
      schedule(ctx.currentTime,next,first===null,phrase.gap):
      {at:Math.max(next,ctx.currentTime+(first===null ? .085 : .012)),skip:0};
    const buf=ctx.createBuffer(1,samples.length-skip,24000),pcm=buf.getChannelData(0);
    for(let i=0;i<pcm.length;i++)pcm[i]=samples[i+skip]/32768;
    if(!turnGain){turnGain=ctx.createGain();turnGain.connect(volume);}
    const src=ctx.createBufferSource();src.buffer=buf;src.connect(turnGain);
    if(first===null)first=at;
    if(phrase){
      phrase={...phrase,gap:phrase.gap-skip/24,ms:phrase.ms-skip/24};
      const key=pictureFor(phrase,api.cards);if(key)pictures.push({key,at:at+phrase.gap/1000});
      const aligned=timedWords(clean,(words.at(-1)?.i??-1)+1,phrase,at);
      for(const w of aligned)if(w.lang==='de')nodes[w.i].classList.add('german');
      words.push(...aligned);phrase=null;
    }
    playing.set(src,{start:at,pcm});next=at+buf.duration;
    src.onended=()=>{playing.delete(src);idle();};
    src.start(at);
    if(!talking){talking=true;api.speaking(draw);direct();}
    api.wake(1000*(next-ctx.currentTime)+500);layout();
  }
  function disableMic(){
    if(proc)proc.port.onmessage=null;
    proc?.disconnect();source?.disconnect();proc=null;source=null;
    stream?.getTracks().forEach(track=>track.stop());stream=null;
    if(ready)send({type:'clear'});
    layout();if(ready)idle();
  }
  async function startMic(early=false){
    if(micPending||stream)return;
    const id=attempt;
    micPending=true;layout();
    try{
      if(!worklet){
        const url=URL.createObjectURL(new Blob([micSource],{type:'text/javascript'}));
        try{await ctx.audioWorklet.addModule(url);}finally{URL.revokeObjectURL(url);}
        if(id!==attempt)return;
        worklet=true;
      }
      const s=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
      if(id!==attempt){s.getTracks().forEach(t=>t.stop());return;}
      stream=s;source=ctx.createMediaStreamSource(s);proc=new AudioWorkletNode(ctx,'liv-mic');
      proc.port.onmessage=e=>{
        if(!ready||id!==attempt||!stream||conn.bufferedAmount>100000)return;
        send({type:'pcm',data:btoa(String.fromCharCode(...new Uint8Array(e.data)))});
      };
      source.connect(proc);proc.connect(ctx.destination);
      s.getAudioTracks()[0].onended=()=>{if(stream===s)disableMic();};
      if(ready)idle();
    }catch(e){
      if(id!==attempt)return;
      const reason=e.name==='NotAllowedError'?'denied':'mic';
      disableMic();if(early)throw Error(reason);note.textContent=reasons[reason];
    }finally{if(id===attempt){micPending=false;layout();}}
  }
  function stop(reason='ended',left){
    if(!running)return;
    ++attempt;abort?.abort();clearInterval(timer);
    if(ready)remaining=left??Math.max(0,deadline-performance.now());
    ready=running=false;api.afterCall?.();
    send({type:'end'});conn?.close();conn=null;
    const previous=ctx;
    cut(false);disableMic();ctx=null;volume=null;worklet=micPending=false;
    if(previous)setTimeout(()=>previous.close().catch(()=>{}),30);
    input.value='';caption='';write(reasons[reason]||reasons.offline);note.textContent='Mic off';layout();
  }
  function receive(d){
    switch(d.type){
      case 'ready':
        remaining=d.remaining;ready=true;deadline=performance.now()+remaining;
        write('What would you like to know?');idle();layout();if(!stream)input.focus();
        timer=setInterval(()=>{remaining=Math.max(0,deadline-performance.now());layout();if(!remaining)stop('limit');},500);
        break;
      case 'end':stop(d.reason,d.remaining);break;
      case 'interrupt':cut(!/^(hybrid|chat|practice)\//.test(choice.value));note.textContent='I’m listening…';break;
      case 'testUsage':
        if(live?.comparison && Number.isFinite(d.usd)){
          usage.textContent='Estimated API cost $'+d.usd.toFixed(4)+' · excludes hosting';usage.hidden=false;
        }
        break;
      case 'thinking':note.textContent='Thinking…';break;
      case 'reply':cut(false);reply++;response=true;caption='';write('…');note.textContent='Liv is answering';layout();break;
      case 'caption':if(response){caption+=d.text;write(caption);}break;
      case 'phrase':if(response){playOpening();phrase=d;collect=collectPhrase(d.ms);}break;
      case 'audio':if(response)audio(d.data);break;
      case 'done':playOpening();response=false;collect=null;phrase=null;idle();break;
      case 'wait':note.textContent=reasons.wait;break;
      case 'private':note.textContent='Please leave out private details.';break;
    }
  }
  async function start(withMic){
    if(running||!alive)return;
    running=true;const id=++attempt;
    abort=new AbortController();layout();note.textContent=withMic?'Allow the microphone to speak.':'Connecting…';
    try{
      api.beforeCall?.();
      usage.hidden=true;
      const hybrid=/^(hybrid|chat|practice)\//.test(choice.value);
      ctx=new AudioContext(hybrid?{latencyHint:'balanced'}:{sampleRate:24000});
      volume=ctx.createGain();volume.gain.value=muted?0:1;volume.connect(ctx.destination);
      await ctx.resume();if(id!==attempt)return;
      if(withMic)await startMic(true);
      if(id!==attempt)return;
      note.textContent='Connecting…';
      const state=await live.access(true,AbortSignal.any([abort.signal,AbortSignal.timeout(12000)]));
      if(id!==attempt)return;
      conn=live.connect(choice.value);
      const timeout=setTimeout(()=>{if(id===attempt&&!ready)stop('offline');},18000);
      conn.onopen=()=>{if(id===attempt)send({type:'join',token:state.token,cue,example,lesson:hybrid?api.lesson:undefined});};
      conn.onmessage=e=>{if(id===attempt)try{receive(JSON.parse(e.data));}catch{stop('offline');}};
      conn.onclose=()=>{clearTimeout(timeout);if(id===attempt)stop('offline');};
      conn.onerror=()=>{if(id===attempt)stop('offline');};
    }catch(e){if(id===attempt)stop(e.message);}
  }
  form.onsubmit=e=>{
    e.preventDefault();const text=input.value.trim();
    if(!text||!ready)return;
    cut(true);send({type:'question',text});note.textContent='Thinking…';input.value='';
  };
  input.oninput=()=>{if(response||playing.size)cut(true);};
  function hide(){stop('hidden');}
  window.addEventListener('pagehide',hide);
  layout();
  if(live){
    write('Ask me about the words on your screen.');note.textContent='Checking your minutes…';
    abort=new AbortController();
    live.access(false,AbortSignal.any([abort.signal,AbortSignal.timeout(10000)])).then(state=>{
      if(!alive)return;
      remaining=state.remaining;note.textContent=state.busy?reasons.busy:remaining?'Up to 60 minutes per month · Mic off':reasons.empty;layout();
    }).catch(e=>{if(alive){write(reasons[e.message]||reasons.offline);note.textContent='No minutes used.';}});
  }else{
    write('Live chat is offline.');note.textContent='You can keep learning for free.';disclaimer.hidden=true;
  }
  return {hide,focusOn,explainView,end:()=>stop(),dispose(){alive=false;stop();api.restore();abort?.abort();window.removeEventListener('pagehide',hide);}};
}
