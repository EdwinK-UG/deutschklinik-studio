const {test}=require('node:test');
const assert=require('node:assert/strict');
const {randomBytes}=require('node:crypto');

test('a malformed invite never opens the live service',async()=>{
  const {invitation}=await import('../grammatik/mit-liv/live-channel.mjs');
  await assert.rejects(invitation(''),/code/);
  await assert.rejects(invitation('sk-mistaken-api-key'),/code/);
});
test('the channel delivers authenticated messages without disclosing the invitation, voice or text on the wire',async()=>{
  const {invitation,joinRoom}=await import('../grammatik/mit-liv/live-channel.mjs');
  const code=randomBytes(6).toString('hex')+'.'+randomBytes(32).toString('base64url');
  const invite=await invitation(code);
  const frames=[],ends=[],received=[];
  function open(url){
    assert.ok(!url.includes(code));
    const ws=new EventTarget();
    ws.readyState=1; ends.push(ws);
    ws.close=()=>{ws.readyState=3};
    const message=(w,m)=>w.dispatchEvent(new MessageEvent('message',{data:JSON.stringify(m)}));
    ws.send=data=>{
      frames.push(data);
      const m=JSON.parse(data);
      if(m.event==='phx_join')message(ws,{...m,event:'phx_reply',payload:{status:'ok'}});
      if(m.event==='broadcast')for(const w of ends)if(w!==ws)message(w,m);
    };
    queueMicrotask(()=>ws.dispatchEvent(new Event('open')));
    return ws;
  }
  const config={invite,config:{supabaseUrl:'https://example.org',supabaseKey:'public'},open,closed(){},receive:m=>received.push(m)};
  const a=await joinRoom({...config,role:'tester'}),b=await joinRoom({...config,role:'tutor'});
  try{
    const session=crypto.randomUUID();
    const data={text:'private test message',audio:'private sound'};
    await a.send(session,1,data);
    for(let i=0;i<40&&!received.length;i++)await new Promise(r=>setTimeout(r,5));
    assert.deepEqual(received.map(m=>m.data),[data]);
    assert.equal(received[0].session,session);
    assert.ok(frames.every(f=>!f.includes('private')&&!f.includes(code.split('.')[1])));
  }finally{a.close();b.close()}
});
test('Chapter 1 animates the correct roles on the spoken timeline',async()=>{
  const {timedWords,lessonCue}=await import('../grammatik/mit-liv/live-speech.mjs');
  const words=['wir','spielen','mit','dem','ball'];
  assert.equal(lessonCue(words,0,'')[0],'team');
  assert.equal(lessonCue(words,2,'team')[0],'team');
  assert.equal(lessonCue(['ich','spiele'],0,'')[0],'solo');
  assert.equal(lessonCue(['du','spielst'],0,'')[0],'your');
  const times=timedWords(words,0,{lang:'de',gap:100,ms:2800,text:'Wir spielen mit dem Ball.'},1);
  assert.equal(times[0].at,1.1);
  assert.ok(times[4].at<3.8);
});

test('a delayed packet inside a word cannot break the phrase into separate sounds',async()=>{
  const {collectPhrase,openingWait,schedule}=await import('../grammatik/mit-liv/live-audio.mjs');
  const first=collectPhrase(742),piece=new Int16Array(6000).fill(12);
  assert.equal(first(piece),null);
  assert.equal(first(piece),null);
  const pcm=first(new Int16Array(5808).fill(23));
  assert.equal(pcm.length,17808);
  assert.equal(pcm[11999],12);
  assert.equal(pcm[12000],23);
  assert.throws(()=>collectPhrase(Infinity));
  assert.throws(()=>collectPhrase(1)(piece));
  // A short opening followed by a slower explanation, with measured
  // packet arrival times from a synthetic Chapter 1 call.
  assert.equal(openingWait(1.6),0);
  assert.equal(openingWait(.742),600);
  const opening=schedule(1.717+openingWait(.742)/1000,0,true,0);
  const next=opening.at+.742;
  assert.deepEqual(schedule(2.581,next,false,100),{at:next,skip:0});
  // Under higher jitter, reclaim only known server silence.
  assert.equal(schedule(next+.3,next,false,100).skip,2400);
  assert.equal(schedule(next+.3,next,false,0).skip,0);
});

test('device-rate capture preserves the voice pitch and time, rejecting aliases',async()=>{
  const {micSource}=await import('../grammatik/mit-liv/live-audio.mjs');
  const vm=require('node:vm');
  function record(sampleRate,hz){
    let Mic;
    const chunks=[];
    vm.runInNewContext(micSource,{
      sampleRate,registerProcessor:(_,m)=>{Mic=m;},
      AudioWorkletProcessor:class{port={postMessage:buf=>chunks.push(new Int16Array(buf))}}
    });
    const mic=new Mic();
    const count=sampleRate*.3;
    for(let off=0;off<count;off+=128){
      const a=Float32Array.from({length:Math.min(count-off,128)},(_,j)=>.5*Math.sin(2*Math.PI*hz*(off+j)/sampleRate));
      mic.process([[a]]);
    }
    assert.equal(chunks.length,5);
    assert.ok(chunks.every(x=>x.length===1440));
    return chunks.flatMap(c=>[...c]).slice(1200);
  }
  for(const rate of [24000,44100,48000,96000]){
    const y=record(rate,1000);
    const crossings=y.filter((v,i)=>v>=0&&y[i-1]<0);
    assert.ok(Math.abs(crossings.length-250)<=1);
    assert.ok(Math.max(...y)>15500);
    if(rate!==24000)assert.ok(Math.max(...record(rate,18000))<100);
  }
});

test('the tutor resolves examples only to real Chapter 1 shots',async()=>{
 const {scenes,pictureFor,isScene}=await import('../grammatik/mit-liv/live-scenes.mjs');
 const movie=require('node:fs').readFileSync('grammatik/mit-liv/movie.js','utf8').split('const lineById')[0];
 const shots=require('node:vm').runInNewContext(movie+';shots;');
 for(const [id,[clip,cue,n]] of Object.entries(scenes)){
   if(clip)assert.ok(shots[cue]?.[n]?.[1],id);
   else assert.ok(cue>0&&cue<60);
 }
 const shot=text=>pictureFor({lang:'de',text});
 assert.equal(shot('Du kommst!'),'du');
 assert.equal(shot('Ihr kommt.'),'ihr');
 assert.equal(shot('Wie heißen sie?'),'names');
 assert.equal(shot('Wie heißen Sie?'),'name');
 assert.equal(shot('das Mädchen'),'girl');
 assert.equal(shot('Sie lacht.'),'mia');
 assert.equal(shot('wir spielen'),'team');
 assert.equal(shot('sie'),undefined);
 assert.equal(pictureFor({lang:'en',text:'chair',board:'https://example.com'}),undefined);
 assert.equal(isScene('__proto__'),false);
 assert.equal(pictureFor({lang:'de',text:'sie',board:'she'}),'she');
});
test('the paused film supplies the current shot, even with subtitles off',async()=>{
 const {filmContext}=await import('../grammatik/mit-liv/live-scenes.mjs');
 const lines=[{start:1,end:15,id:'e05',caps:[[0,'one'],[3,'several'],[8,'future']]}];
 const shots={e05:[[0,'du','du kommst'],[3,'ihr','ihr kommt']]};
 const txt=filmContext({clip:1,frames:lines,t:4.5},[{}, {title:'Calling friends'}],shots,[]);
 assert.match(txt,/Clip 1 • Calling friends.*ihr kommt.*several.*one/);
 assert.doesNotMatch(txt,/future/);
});
