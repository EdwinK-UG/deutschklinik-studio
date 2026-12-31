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
