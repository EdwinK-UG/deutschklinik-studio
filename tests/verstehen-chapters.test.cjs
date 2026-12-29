const {test}=require('node:test');
const assert=require('node:assert/strict');
const {JSDOM}=require('jsdom');
const {existsSync}=require('node:fs');
const {enhance}=require('../grammatik/a1.mjs');
const {createActivity}=require('../grammatik/activities/explore.mjs');
const {connect,inChapterSet}=require('../grammatik/verstehen/course.mjs');
const {mount}=require('../grammatik/verstehen/chapters/index.mjs');
const {lessons}=require('../grammatik/verstehen/chapters/lessons.mjs');
const {diagram}=require('../grammatik/verstehen/chapters/diagrams.mjs');
const {garden,place,trajectory}=require('../grammatik/verstehen/chapters/garden.mjs');

const course=new Map();
const counts={A2:[10,43],B1:[35,114],B2:[66,226],C1:[48,159]};
const clean=s=>s.replace(/[~[\]]/g,'');
for(const level of Object.keys(counts)){
  const data=require('../grammatik/activities/'+level.toLowerCase()+'.mjs').default;
  for(const [id,dataRow] of Object.entries(data)){
    if(inChapterSet(level,+id))course.set(+id,{level,dataRow});
  }
}

function setup(n,lang='de',start=mount){
  const {level,dataRow}=course.get(n);
  const {window}=new JSDOM(`<article><section id="grs-v">
    <div data-film-host><video src="sample.mp4"><source src="second.webm"></video><canvas></canvas></div>
    <div class="gr-cream">Lesson</div></section>
    <section id="grs-u"><input value="answer"><audio src="practice.wav"></audio></section></article>`);
  const doc=window.document,page=doc.querySelector('article');
  const q=s=>page.querySelector(s);
  const untouched=Array.from(page.querySelectorAll('video,source,canvas,#grs-u,input,audio'),node=>[node,node.outerHTML]);
  enhance(page,{n,lang,H:s=>s,fmt:s=>s,sayBtn:s=>'<button data-say="'+s+'"></button>',activity:createActivity(n,dataRow)});
  const lab=q('.gx-lab').explanation;
  const bridge=connect(page,{level,n,lang},start);
  const {host}=bridge;
  assert.ok(host,n);
  const checkOriginals=()=>{
    for(const [node,html] of untouched){
      assert.ok(page.contains(node));
      assert.equal(node.outerHTML,html);
    }
  };
  return {q,host,lab,window,bridge,checkOriginals,page};
}

test('every assigned ID has one plan and every example a distinct grammatical transformation',()=>{
  assert.deepEqual(Object.keys(lessons).map(Number),[...course.keys()].sort((a,b)=>a-b));
  assert.equal(course.size,159);
  for(const [n,{dataRow}] of course){
    const [kind,action,undo,rule,...pairs]=lessons[n];
    assert.equal(pairs.length,dataRow.length-1,n);
    assert.ok(kind&&action&&undo&&rule.length>20,n);
    for(const [i,[before,after]] of pairs.entries()){
      assert.notEqual(before,after,n+' / '+i);
      for(const part of [before,after])assert.ok(part.split('|').every(x=>x.trim()));
    }
  }
});

for(const [level,totals] of Object.entries(counts))test(level+' • every lesson, example and view through the real bridge',()=>{
  let chapters=0,examples=0;
  for(const [n,entry] of course){
    if(entry.level!==level)continue;
    chapters++;
    const {host,lab,q,window,bridge,checkOriginals}=setup(n);
    const [header,...rows]=entry.dataRow;
    assert.equal(q('.views button').textContent,header[2]);
    assert.ok(q('link').href.endsWith('/verstehen/chapters/garden.css'));
    for(const [index,[art,label,source,target]] of rows.entries()){
      examples++;
      const captions=[clean(source),clean(target)];
      const parts=new Set();
      for(const view of [0,1,2]){
        const where=[level,n,index,view].join(' / ');
        lab.select({index,view});
        const state=host.explanationContext();
        assert.deepEqual([state.level,state.n,state.index,state.view,state.art,state.label],[level,n,index,view,art,label],where);
        const caption=view===2?captions.join('\n'):captions[view];
        assert.equal(state.caption,caption,where);
        assert.equal([...q('.words').children].map(x=>x.textContent).join('\n'),caption,where);
        assert.equal(state.render,'2d');
        assert.ok(state.selection.includes(label));
        assert.equal(typeof state.part,'string');parts.add(state.part);
        assert.doesNotMatch(host.textContent+state.selection,/[[\]~]|undefined|NaN/);
        assert.equal(q('.views').children[view].getAttribute('aria-pressed'),'true');
        assert.ok(q('.reason').textContent.length>20);
        assert.ok(q('.drawing svg')&&!q('.picture').hidden,where);
        for(const img of host.querySelectorAll('image'))assert.ok(existsSync(new URL(img.getAttribute('href'))),where);
        if(view)assert.equal(q('.words strong').textContent,target.match(/\[([^\]]+)\]/)[1]);
        const board=diagram(state,lessons[n]);
        if(board){
          assert.deepEqual([...q('.board').children].map(b=>b.textContent),board.parts);
          if(view)assert.ok(board.active.some(Boolean));
          assert.ok(board.heading);
        }else assert.ok(q('.groups').textContent);
        const objects=[];
        const add=(...args)=>objects.push(args);
        const names=garden({box:add,ball:add},{...state,board});
        assert.ok(objects.length&&objects.every(o=>o.every(Number.isFinite)),where);
        assert.deepEqual([...q('.cast').children].map(b=>b.textContent),names);
        assert.ok(names.every(Boolean));
      }
      assert.equal(parts.size,3);
    }
    const before=host.explanationContext();
    q('.picker button:last-child').click();
    assert.equal(lab.state().index,0);
    q('.picker button').click();
    assert.equal(lab.state().index,rows.length-1);
    assert.equal(before.index,rows.length-1);
    q('.change').focus();q('.change').click();
    assert.equal(window.document.activeElement,q('.change'));
    assert.equal(lab.state().view,1);
    q('.gx-toggle').click();
    assert.ok(host.hidden);
    assert.equal(host.explanationContext().caption,'');
    assert.equal(q('.words').textContent+q('.groups').textContent+q('.board').textContent,'');
    q('.picker button:last-child').click();assert.equal(lab.state().index,rows.length-1);
    q('.a1-reset').click();
    assert.ok(!host.hidden);
    assert.equal(lab.state().index,0);assert.equal(lab.state().view,1);
    assert.equal(host.explanationContext().caption,clean(rows[0][3]));
    checkOriginals();
    bridge.stop();bridge.stop();
    assert.equal(host.childElementCount,0);
    assert.ok(bridge.signal.aborted);
    window.close();
  }
  assert.deepEqual([chapters,examples],totals);
});

test('native sliders, scene degrees, keyboard focus and reset agree in all four locales',()=>{
  for(const n of [131,443])for(const [lang,compare] of Object.entries({de:'Vergleichen',en:'Compare',fr:'Comparer',sw:'Linganisha'})){
    const {q,host,window,bridge}=setup(n,lang);
    const range=q('.gx-rank');
    assert.equal(q('.views button:last-child').textContent,compare);
    for(const [index,modal] of ['könnte','dürfte','muss'].entries()){
      const degree=q('.degree').children[index];
      degree.focus();degree.click();
      assert.equal(window.document.activeElement,degree);
      assert.equal(+range.value,index);
      assert.equal(q('.words strong').textContent,modal);
      assert.ok(!host.textContent.includes('%'));
      assert.equal(degree.textContent,range.getAttribute('aria-valuetext'));
      range.value=2-index;range.dispatchEvent(new window.Event('input'));
      assert.equal(host.explanationContext().index,2-index);
      assert.equal(q('.degree [aria-pressed="true"]').textContent,range.getAttribute('aria-valuetext'));
    }
    bridge.stop();window.close();
  }
});

test('locations, destination paths, object sizes and participant roles',()=>{
  const loc=setup(36);
  for(let index=0;index<9;index++){
    loc.lab.select({index,view:0});
    assert.equal(loc.host.explanationContext().part,'place.location');
    const scene=loc.q('.drawing').innerHTML;
    loc.q('.change').click();
    assert.notEqual(loc.q('.drawing').innerHTML,scene);
    assert.equal(loc.host.explanationContext().part,'place.destination');
    assert.match(loc.q('.reason').textContent,/auch bei Bewegung/);
  }
  assert.ok(place(5,true)[2]>0&&place(6,true)[2]<0);
  loc.bridge.stop();loc.window.close();
  const sizes=setup(42);
  for(const [i,sign] of [1,0,-1].entries()){
    sizes.lab.select({index:i,view:1});
    const widths=[...sizes.q('.drawing').querySelectorAll('ellipse[ry="2"]')].map(x=>+x.getAttribute('rx'));
    assert.equal(widths.length,2);
    assert.equal(Math.sign(widths[0]-widths[1]),sign);
  }
  sizes.bridge.stop();sizes.window.close();
  for(const [n,expected] of [[76,['der Mann → den','das Kind → dem','Lena → mit der']],
    [419,['der Entwurf','Es','kein Passiv']],[482,['Prüfung','späten Ankunft','ausbleibenden','notwendigen Sicherung']]]){
    const {q,lab,bridge,window}=setup(n);
    for(const [index,word] of expected.entries()){
      lab.select({index,view:1});
      assert.ok(q('.groups').textContent.includes(word));
      if(n===76)assert.ok(q('.words em')&&q('.portraits image'));
    }
    bridge.stop();window.close();
  }
});

test('navigation aborts queued loading and disconnects the observer, even on repeated cleanup',async()=>{
  let disconnects=0,intersect,count=0;
  const {host,bridge,page,window}=setup(36,'de',(el,options)=>{
    el.ownerDocument.defaultView.IntersectionObserver=class{
      constructor(fn){intersect=fn;}
      observe(){}
      disconnect(){disconnects++;}
    };
    return mount(el,{...options,report(data){count++;options.report(data);}});
  });
  assert.equal(count,1);
  intersect([{isIntersecting:true}]);
  page.remove();
  await new Promise(resolve=>setImmediate(resolve));
  assert.ok(bridge.signal.aborted);
  assert.equal(host.childElementCount,0);
  intersect([{isIntersecting:false}]);bridge.stop();
  assert.equal(disconnects,1);assert.equal(count,1);
  window.close();
});

test('every trajectory ends at its destination and the jump clears the table',()=>{
  for(let i=0;i<9;i++){
    assert.deepEqual(trajectory(i,1),place(i,true));
    assert.notDeepEqual(trajectory(i,0),trajectory(i,1));
  }
  assert.ok(trajectory(8,0)[0]<-13&&trajectory(8,1)[0]>69);
  for(let j=0;j<=100;j++){
    const [x,y]=trajectory(8,j/100);
    if(x>=-13&&x<=69)assert.ok(y>=49);
  }
});

test('lazy WebGL failure leaves the latest scene usable and preserves the four plain feedback fields',async()=>{
  let enter,reads=0,updates=[];
  const {q,host,lab,window,bridge}=setup(42,'de',(el,options)=>{
    el.ownerDocument.defaultView.IntersectionObserver=class{
      constructor(fn){enter=fn;}
      observe(){}
      disconnect(){}
    };
    el.ownerDocument.defaultView.HTMLCanvasElement.prototype.getContext=()=>{reads++;return null;};
    return mount(el,{...options,report(fields){updates.push(fields);options.report(fields);}});
  });
  assert.equal(reads,0);
  enter([{isIntersecting:true}]);
  lab.select({index:2,view:1});
  // The renderer is an optional dynamic import. Wait for its failure report.
  for(let i=0;i<50&&!reads;i++)await new Promise(resolve=>setTimeout(resolve,10));
  assert.ok(reads>0);
  assert.ok(updates.length>=3);
  for(const record of updates){
    assert.deepEqual(Object.keys(record).sort(),['caption','part','render','selection']);
    assert.ok(Object.values(record).every(x=>typeof x==='string'));
    assert.equal(record.render,'2d');
  }
  assert.equal(updates.at(-1).caption,'Buch A ist kleiner als Buch B.');
  assert.ok(q('.drawing svg')&&!q('.picture').classList.contains('ready'));
  q('.picker button:last-child').click();
  assert.equal(host.explanationContext().caption,'Apfel A ist größer als Apfel B.');
  const count=updates.length;
  bridge.stop();
  enter([{isIntersecting:true}]);
  assert.equal(updates.length,count);
  window.close();
});
