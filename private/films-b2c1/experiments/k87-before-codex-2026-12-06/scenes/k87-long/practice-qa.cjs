// k87 only: real browser practice, button/input interactions, no player-source changes.
const fs=require('fs'),os=require('os'),path=require('path'),{spawn}=require('child_process');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const ROOT=process.cwd();
const [PW,PH]=(process.argv[2]||'390x844').split('x').map(Number),SHOTS=process.argv[3]||'.local/scenes/k87-long/practice-shots',SPEED=process.argv[4]||'3';fs.mkdirSync(SHOTS,{recursive:true});
(async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'k87-qa-')),port=9500+Math.floor(Math.random()*300);
 const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--mute-audio','--disable-audio-output',`--remote-debugging-port=${port}`,`--user-data-dir=${dir}`,'--no-first-run','--no-default-browser-check','--autoplay-policy=no-user-gesture-required','--disable-background-timer-throttling','about:blank'],{stdio:'ignore'});
 let ws;const report={};
 try{
  let list;for(let i=0;i<150&&!list;i++){await sleep(200);try{list=await(await fetch(`http://127.0.0.1:${port}/json/list`)).json();}catch{}}
  ws=new WebSocket(list.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});let seq=0;const pending=new Map(),errors=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){pending.get(m.id)?.(m);pending.delete(m.id);}else if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);else if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')errors.push(m.params.args.map(a=>a.value||a.description).join(' '));};
  const cmd=(method,params={})=>new Promise(r=>{let id=++seq;pending.set(id,r);ws.send(JSON.stringify({id,method,params}))});
  const ev=async expression=>{const m=await cmd('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(m.result.exceptionDetails)throw Error(m.result.exceptionDetails.exception?.description);return m.result.result.value};
  const until=async(expr,ms=45000)=>{const t=Date.now();while(Date.now()-t<ms){if(await ev(expr))return;await sleep(70);}throw Error('timeout '+expr)};
  await cmd('Runtime.enable');await cmd('Page.enable');await cmd('Emulation.setDeviceMetricsOverride',{width:PW,height:PH,deviceScaleFactor:1,mobile:PW<900});
  for(const lang of ['de','en']){
   const tag=lang==='de'?'k87-long':'k87-en-long',data=JSON.parse(fs.readFileSync(`.local/scenes/${tag}/lines.json`));report[lang]={right:[],wrong:[],errors:[]};
   await cmd('Page.navigate',{url:`http://127.0.0.1:8798/grammatik/konnektoren/index.html?local&lang=${lang}&speed=${SPEED}`});
   await until("!!(window.__szene&&!document.getElementById('goTry').disabled)",120000);
   await ev("window.__seen=[];window.__szene.B.sayHooks.push((w,id)=>window.__seen.push(id));window.__szene.S.muted=true;document.getElementById('start').style.display='none'");
   const snap=async name=>{const shot=await cmd('Page.captureScreenshot',{format:'jpeg',quality:80});fs.writeFileSync(path.join(SHOTS,`${lang}-${name}.jpg`),Buffer.from(shot.result.data,'base64'));};
   const answer=async(item,right)=>{
    if(item.kind==='choice')await ev(`document.querySelectorAll('#answers button')[${right?item.right:item.options.findIndex((_,i)=>i!==item.right)}].click()`);
    else if(item.kind==='type')await ev(`document.getElementById('inp').value=${JSON.stringify(right?item.ok[0]:'falsch')};document.getElementById('ok').click()`);
    else {let indices=item.tiles.map((_,i)=>i);if(!right)[indices[0],indices[1]]=[indices[1],indices[0]];for(const i of indices)await ev(`document.querySelector('[data-id="tile${i}"]').click()`);await ev("document.querySelector('.sb-check').click()");}
   };
   for(const wrongPass of [false,true]){
    await ev("window.__seen=[];void window.__szene.practise()");
    // practise() returns a promise lasting the whole exercise, so Runtime.evaluate starts it without awaiting.
    for(let i=0;i<data.practice.length;i++){
     const p=data.practice[i];await until(`window.__szene.PR.P.asked===${i}&&!document.getElementById('panel').classList.contains('busy')`);
     const seenAt=await ev('window.__seen.length');
     if(!wrongPass){await sleep(1300);await snap(p.src+'-1question');}
     if(wrongPass){
      await answer(p,false);
      await until("document.getElementById('panel').classList.contains('busy')");
      await sleep(120);await snap(p.src+'-2miss');
      await until(`window.__seen.length>${seenAt}`);await sleep(250);await snap(p.src+'-2wrong');
      const locked=await ev("({busy:document.getElementById('panel').classList.contains('busy'),readOnly:document.getElementById('inp').readOnly,asked:window.__szene.PR.P.asked})");
      const reason=await ev("document.getElementById('verdict').textContent");if(reason.replace(/^(Noch nicht|Passt nicht|Not yet|Doesn.t fit|Not quite)[.:!]?/,'').trim().length<8)throw Error(p.src+' gives no reason: '+reason);(report[lang].reasons||={})[p.src]=reason.slice(0,60);
      if(!locked.busy||locked.asked!==i||p.kind==='type'&&!locked.readOnly)throw Error(p.src+' did not lock');
      await until(`window.__szene.PR.P.asked===${i}&&!document.getElementById('panel').classList.contains('busy')`);
      const seen=(await ev('window.__seen')).slice(seenAt);for(const r of p.react)if(!seen.includes(r))throw Error(p.src+' missing reaction '+r);
      if(p.kind==='choice'&&p.options.length===3){
       const wrong=p.options.map((_,j)=>j).filter(j=>j!==p.right);const n=await ev('window.__seen.length');
       await ev(`document.querySelectorAll('#answers button')[${wrong[1]}].click()`);
       await until(`window.__szene.PR.P.asked>${i}`);
       const last=(await ev('window.__seen')).slice(n);for(const r of p.react)if(!last.includes(r))throw Error(p.src+' last wrong skipped '+r);
       report[lang].wrong.push({src:p.src,locked:true,reactions:seen,lastWrong:true});continue;
      }
      report[lang].wrong.push({src:p.src,locked:true,reactions:seen});
     }
     if(!wrongPass){const shown=await ev("JSON.stringify(window.__szene.props.boxes().map(b=>b.id))");(report[lang].shown||={})[p.src]=shown;}
     await answer(p,true);await until(`window.__szene.PR.P.asked>${i}`);if(!wrongPass&&p.kind==='order'&&await ev("!!document.querySelector('#strip .sb-clamp.on')"))throw Error(p.src+' shows a bracket');if(!wrongPass){await sleep(900/ +SPEED);await snap(p.src+'-2filled');}
     if(!wrongPass){await until("window.__seen.slice("+seenAt+").some(id=>['ok1','ok2','ok3'].includes(id))");await snap(p.src+'-3right');report[lang].right.push({src:p.src,reaction:true});}
    }
    await until("window.__szene.S.mode==='idle'",60000);
    await snap('finale-'+(wrongPass?'wrongpass':'rightpass'));
   }
   report[lang].errors=errors.splice(0);console.log(lang,JSON.stringify(report[lang]));
  }
 }finally{ws?.close();chrome.kill();setTimeout(()=>fs.rmSync(dir,{recursive:true,force:true}),500);fs.writeFileSync('.local/scenes/k87-long/practice-qa.json',JSON.stringify(report,null,2));}
})().catch(e=>{console.error(e);process.exitCode=1});
