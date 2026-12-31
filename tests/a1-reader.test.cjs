const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {JSDOM}=require('jsdom');
const {recordingScript}=require('../tools/a1-reader-audio.cjs');

function fixture(n) {
  const {window:w}=new JSDOM('<main tabindex="-1"></main>',{runScripts:'outside-only',url:'https://example.test/grammatik/mit-liv/'});
  const players=[];
  w.HTMLElement.prototype.scrollIntoView=w.scrollTo=()=>{};
  w.Audio=class extends w.EventTarget {
    constructor(){super();players.push(this);this.paused=true;this.currentTime=0;this.duration=10;this.readyState=1}
    emit(name){this.dispatchEvent(new w.Event(name))}
    async play(){this.paused=false;this.emit('play')}
    pause(){if(!this.paused){this.paused=true;this.emit('pause')}}
    finish(){this.ended=true;this.paused=true;this.emit('ended')}
    removeAttribute(){}
    load(){}
  };
  w.eval(['art','readings','line-times','reader'].map(f=>fs.readFileSync('grammatik/mit-liv/'+f+'.js','utf8')).join('\n'));
  if(n>2)w.eval(fs.readFileSync('grammatik/mit-liv/readings/'+n+'.js','utf8'));
  const root=w.document.querySelector('main');
  const node=selector=>root.querySelector(selector);
  const state={part:1,reported:{u1:true},practice:{old:1},watched:{0:true}};
  const mount=()=>w.LivReader.mount(n,root,state,()=>{},()=>w.LivReader.leave());
  const tap=id=>{
    const el=node('[data-read="'+id+'"]');
    assert.ok(el,id);el.click();
  };
  return {w,node,state,tap,mount,players,data:w.LivStories[n]};
}

test('Every A1 teaching clip has a reading and each listening prompt and model has a recording',()=>{
  const {w}=fixture(1);
  const units=w.eval(fs.readFileSync('grammatik/mit-liv/units.js','utf8')+'\nLIV_UNITS');
  const chapters=Array.from({length:30},(_,i)=>i+1);
  const script=recordingScript(chapters);
  for (const n of chapters.slice(2)) w.eval(fs.readFileSync('grammatik/mit-liv/readings/'+n+'.js','utf8'));
  assert.deepEqual(Object.keys(w.LivStories),chapters.map(String));
  assert.equal(w.LivReader.links(31,1),'');
  const files=[];
  for(const [n,chapter] of Object.entries(w.LivStories)){
    assert.equal(chapter.readings.length,n==='1'?7:n==='2'?6:units[n].clips.length);
    assert.equal(new Set([...chapter.readings,...chapter.listening].map(x=>x.title)).size,chapter.readings.length+3);
    assert.equal(chapter.listening.length,3);
    for(const [type,list] of Object.entries(chapter)){
      list.forEach((item,i)=>{
        const key=n+'-'+type[0]+(i+1);
        files.push(key);
        assert.equal(item.lines.length,4,key);
        assert.ok(item.lines.every(line=>line.trim() && !/[<>]/.test(line)),key);
        assert.equal(script[key].join(' '),item.lines.join(' '),key);
        assert.ok(item.tip && item.title,key);
        assert.match(item.shot,/^[a-z+]+ \| /,key+' needs a picture');
        const times=w.LivLineTimes[key];
        assert.equal(times.length,item.lines.length);
        assert.equal(times[0],0);
        assert.ok(times.every((t,j)=>!j||t>times[j-1]));
        if(type==='readings') {
          assert.ok(w.LivReader.links(n,i+1).includes(item.title));
          assert.ok(item.focus && Number.isInteger(item.right) && item.right>=0 && item.right<3);
          assert.equal(item.check.length,4);
          assert.equal(new Set(item.check.slice(1)).size,3);
          assert.ok(item.check[item.right+1]);
          // Every wrong choice explains itself in its own words. The right one needs no hint.
          assert.equal(item.why.length,3,key);
          assert.equal(item.why[item.right],'',key);
          assert.equal(new Set(item.why.filter(Boolean)).size,2,key);
        } else {
          assert.ok(Number.isInteger(item.art) && chapter.readings[item.art-1],key);
          assert.equal(item.questions.length,2);
          assert.equal(item.clue.length,2,key);
          item.questions.forEach((q,j)=>{
            const [from,to]=item.clue[j];
            assert.ok(from>=0 && from<=to && to<item.lines.length,key);
            assert.equal(new Set(q.slice(1)).size,3);
            assert.deepEqual(Array.from(script[key+'q'+j]),[q[0]]);
            assert.deepEqual(Array.from(script[key+'a'+j]),[q[1]]);
            files.push(key+'q'+j,key+'a'+j);
          });
        }
      });
    }
  }
  assert.deepEqual(Object.keys(script).sort(),files.sort());
  assert.deepEqual(Object.keys(w.LivLineTimes).sort(),files.filter(k=>script[k].length>1).sort());
  const folder='assets/lesen-a1/';
  assert.deepEqual(fs.readdirSync(folder).sort(),files.map(k=>k+'.mp3').sort());
  for(const k of files)assert.ok(fs.statSync(folder+k+'.mp3').size>5000);
});

for(const n of [1,2,3,11,30]) {
  test('Chapter '+n+' supports reading at both speeds, line replay, progress and teardown',()=>{
    const {w,node,tap,mount,state,players,data}=fixture(n);
    w.LivReader.select(n,state,'read');
    mount();tap('play');
    const track=players[0];
    assert.equal(track.paused,false);
    tap('speed');assert.equal(track.playbackRate,.8);
    tap('line:2');assert.equal(track.currentTime,w.LivLineTimes[n+'-r1'][2]);
    track.emit('timeupdate');
    assert.equal(node('.lr-active').textContent,data.readings[0].lines[2]);
    tap('play');assert.ok(track.paused);
    tap('replay');assert.equal(track.currentTime,0);
    for(const [i,item] of data.readings.entries()) {
      tap('pick:'+((item.right+1)%3));
      assert.ok(node('.lr-miss'));
      tap('pick:'+item.right);
      assert.equal(state.reader['r'+(i+1)].done,true);
      tap('next');
    }
    assert.equal(state.reader.active,'l1');
    assert.ok(track.paused);
    assert.deepEqual(state.reported,{u1:true});assert.deepEqual(state.practice,{old:1});
    w.LivReader.leave();
  });

  test('Chapter '+n+' unlocks speaking only after listening and keeps transcript and model optional',()=>{
    const {w,node,tap,mount,state,players,data}=fixture(n);
    w.LivReader.select(n,state,'listen');
    mount();
    for(const [i,item] of data.listening.entries()){
      assert.equal(node('.lr-question'),null);
      assert.equal(node('details'),null);
      tap('play');tap('play');
      assert.equal(node('.lr-question'),null);
      tap('play');players.at(-2).finish();
      assert.equal(node('details').open,false);
      assert.equal(node('.lr-line').textContent,item.lines[0]);
      for(const [j,[prompt,answer]] of item.questions.entries()){
        assert.equal(node('.lr-question h2').textContent,prompt);
        assert.equal(node('.lr-choice'),null);
        assert.equal(node('.lr-correct'),null);
        tap('question');assert.ok(players.at(-1).src.endsWith('q'+j+'.mp3'));
        assert.match(node('[data-read="reveal"]').textContent,/Show choices/);
        tap('reveal');
        const right=[...w.document.querySelectorAll('.lr-choice')].findIndex(b=>b.textContent===answer);
        tap('pick:'+((right+1)%3));
        assert.equal(node('.lr-correct'),null);
        // The hint plays the very sentence that holds the answer. The second time it can be read, too.
        const [from,to]=item.clue[j];
        assert.equal(node('.lr-feedback q'),null);
        tap('clue');assert.equal(players.at(-2).currentTime,w.LivLineTimes[n+'-l'+(i+1)][from]);
        tap('pick:'+((right+2)%3));
        assert.equal(node('.lr-feedback q').textContent,item.lines.slice(from,to+1).join(' '));
        tap('pick:'+right);
        assert.equal(node('.lr-correct [lang]').textContent,answer);
        tap('answer');assert.ok(players.at(-1).src.endsWith('a'+j+'.mp3'));
        if(!j) {
          assert.ok(!state.reader['l'+(i+1)].done);
          tap('next');mount();
        }
      }
      assert.ok(state.reader['l'+(i+1)].done);
      tap('next');
    }
    assert.ok(players.every(p=>p.paused));
    assert.deepEqual(state.watched,{0:true});
  });
}

test('Reading and listening layouts load in both Liv players',()=>{
  const css=fs.readFileSync('grammatik/mit-liv/reader.css','utf8');
  const {window:w}=new JSDOM('<style>'+css+'</style><main class="lr-columns"></main>');
  assert.equal(w.getComputedStyle(w.document.querySelector('main')).display,'grid');
  for(const page of ['index','verbs']){
    const html=fs.readFileSync('grammatik/mit-liv/'+page+'.html','utf8');
    assert.match(html,/href="reader\.css/);
  }
  w.close();
});

test('The place of the right answer follows no pattern',()=>{
  const {w}=fixture(1);
  const spots=[];
  for(let n=3;n<=30;n++)w.eval(fs.readFileSync('grammatik/mit-liv/readings/'+n+'.js','utf8'));
  for(let n=1;n<=30;n++){
    const root=w.document.querySelector('main'),data=w.LivStories[n];
    data.listening.forEach((item,i)=>item.questions.forEach((q,j)=>{
      const state={reader:{active:'l'+(i+1),['l'+(i+1)]:{heard:true,second:!!j,first:!!j}}};
      w.LivReader.mount(n,root,state,()=>{},()=>{});
      root.querySelector('[data-read="reveal"]').click();
      spots.push([...root.querySelectorAll('.lr-choice')].findIndex(b=>b.textContent===q[1]));
    }));
  }
  assert.equal(spots.length,180);
  for(const at of [0,1,2])assert.ok(spots.filter(x=>x===at).length>40,'place '+at);
  assert.ok(spots.slice(1).filter((x,i)=>x===(spots[i]+1)%3).length<90,'not simply one further each time');
  const texts=Object.values(w.LivStories).flatMap(s=>s.readings.map(r=>r.right));
  for(const at of [0,1,2])assert.ok(texts.filter(x=>x===at).length>50,'text place '+at);
  w.LivReader.leave();
});

test('Without sound the story can be read and the questions can be answered',()=>{
  const {w,node,state,mount,players}=fixture(4);
  w.LivReader.select(4,state,'listen');mount();
  assert.equal(node('.lr-question'),null);
  players[0].emit('error');
  assert.ok(node('details .lr-line'));
  assert.ok(node('.lr-question h2'));
  assert.match(node('.lr-notice').textContent,/read the story/);
  assert.ok(!state.reader.l1.heard,'the story still counts as not heard');
  w.LivReader.leave();
});

test('Leaving a text returns to its own scene and English choices are not read as German',()=>{
  const {w,node,state,tap}=fixture(3),back=[];
  const root=w.document.querySelector('main');
  state.reader={active:'r5'};
  w.LivReader.mount(3,root,state,()=>{},k=>back.push(k));
  assert.equal(node('.lr-choice').lang,'');
  tap('exit');assert.deepEqual(back,[5]);
  state.reader.active='r3';
  w.LivReader.mount(3,root,state,()=>{},k=>back.push(k));
  assert.equal(node('.lr-choice').lang,'de');
  w.LivReader.leave();
});

test('A tutor sees where the learner is, never the solution of an open question',()=>{
  const {w,state,tap,mount,data}=fixture(3);
  for(const f of ['tutor','guard','help'])w.eval(fs.readFileSync('grammatik/mit-liv/'+f+'.js','utf8'));
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
  w.HTMLDialogElement.prototype.close=function(){this.open=false};
  w.LivHelp.setup({chapter:3,esc:s=>String(s),icon:()=>'',lines:{}});
  const seen=[],asked=[];
  const leave=w.LivTutor.attach({name:'Liv',ask:async(at,question)=>{asked.push([at,question]);return {say:'Look at the first line again.'}},onEvent:e=>seen.push(e)});
  w.LivReader.select(3,state,'read');mount();
  const at=w.LivTutor.here,item=data.readings[0];
  assert.equal(at.practice,'r1');assert.deepEqual([...at.choices],[...item.check.slice(1)]);
  assert.ok(!('right' in at));assert.equal(at.solved,false);
  const board=()=>w.document.querySelector('#livBoard');
  w.document.querySelector('[data-ask-liv="how"]').click();
  assert.ok(board().open);assert.match(board().textContent,/How it works/);
  assert.ok(!w.LivGuard.leaks(board().querySelector('.lh-lead').textContent,w.LivHelp.secret));
  w.LivHelp.close();w.document.querySelector('[data-ask-liv]').click();
  board().querySelector('#lhAsk').value='Who is it about?';
  board().querySelector('form').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
  assert.equal(asked.length,1);assert.equal(asked[0][1],'Who is it about?');assert.ok(!('right' in asked[0][0]));
  w.LivHelp.close();
  tap('pick:'+((item.right+1)%3));tap('pick:'+item.right);
  assert.deepEqual(seen.map(e=>e.type),['help','mistake','solved']);
  assert.equal(seen[2].first,false);
  w.LivTutor.next();assert.equal(state.reader.active,'r2');
  w.LivReader.select(3,state,'l1');mount();
  assert.equal(w.LivTutor.here.german,null,'the story stays hidden until it was heard');
  leave();w.LivReader.leave();
});
