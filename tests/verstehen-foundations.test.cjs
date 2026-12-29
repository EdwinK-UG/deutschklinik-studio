const {test}=require('node:test');
const assert=require('node:assert/strict');
const {JSDOM}=require('jsdom');
const {enhance,lessons}=require('../grammatik/a1.mjs');
const {describe,mount}=require('../grammatik/verstehen/foundations.mjs');
const {createActivity}=require('../grammatik/activities/explore.mjs');
const {connect,inChapterSet}=require('../grammatik/verstehen/course.mjs');
const {line,changeSpeaker}=require('../grammatik/verstehen/roles.mjs');
const {attach,capture}=require('../grammatik/verstehen/feedback.mjs');
const {readContext}=require('../worker/src/grammar-feedback.js');
const a2=require('../grammatik/activities/a2.mjs').default;

test('third person always has its own visible player, independent from speaker and listener',()=>{
  for (const speaker of [0,1]){
    const third=line(speaker,'sie');
    assert.equal(new Set([third.player,speaker,line(speaker,'du').player]).size,3);
    assert.equal(changeSpeaker(third,1-speaker).player,2);
    assert.equal(changeSpeaker(third,1-speaker).form,'sie');
    assert.equal(line(speaker,'wir').player,3);
  }
});
test('all control combinations of the 29 remaining A1 labs have an action and legible word groups',()=>{
  assert.equal(lessons.size,29);
  for(const [n,lesson] of lessons){
    const options=lesson.controls.map(r=>r.map(p=>p.label));
    const cases=options.reduce((acc,row)=>acc.flatMap(a=>row.map((_,i)=>[...a,i])),[[]]);
    for(const indices of [lesson.initial,...cases]){
      const labels=options.map((r,i)=>r[indices[i]]);
      const state={n,level:'A1',indices,options,labels,...lesson.render(...indices)};
      state.after=state.line.replace(/\{[a-z]:([^}]+)\}/g,'$1');
      const spec=describe(state);
      assert.ok(spec.why&&spec.kind&&spec.action&&spec.parts.length>=1&&spec.parts.length<=3,String(n));
      assert.equal(spec.caption,state.after);
      assert.ok(!/[{}]|undefined|NaN/.test(spec.parts.join(' ')),n+' '+spec.parts.join(' '));
      assert.notEqual(indices[spec.select.row],spec.select.index);
    }
  }
});
test('the 39 labs integrate with native reset, feedback, speaker controls and 2D fallback',async t=>{
  const {window}=new JSDOM('<body></body>',{url:'https://example.test/'});
  t.after(()=>window.close());
  global.IntersectionObserver=class{observe(){}disconnect(){}};
  t.after(()=>delete global.IntersectionObserver);
  const ids=[...lessons.keys(),...Object.keys(a2).map(Number).filter(n=>!inChapterSet('A2',n))];
  assert.equal(ids.length,39);
  for(const n of ids){
    const level=a2[n]?'A2':'A1',d=window.document,lang='de';
    const page=d.createElement('article');d.body.append(page);
    page.innerHTML='<section id="grs-v"><div class="gr-cream">Explanation</div><div data-film-host><video></video></div></section><section id="grs-u"></section>';
    const video=page.querySelector('video'),exercise=page.querySelector('#grs-u');
    const activity=a2[n]?createActivity(n,a2[n]):null;
    enhance(page,{n,lang,H:s=>s,fmt:s=>s,sayBtn:()=>'<button data-say></button>',activity});
    const result=connect(page,{n,level,lang},mount);
    const host=result.host,first=host.explanationContext();
    const info={lang,chapter:'Example',number:n,build:'preview'};
    attach(host,info,{readOnly:true});
    const find=q=>page.querySelector(q);
    assert.equal(first.render,'2d');
    find('.lv-report').click();
    const saved=find('.lv-note form b').textContent;
    find('.lv-next').click();
    assert.equal(find('.lv-note form b').textContent,saved);
    assert.notDeepEqual(host.explanationContext(),first);
    find('.lv-note textarea').value='Example';
    find('.lv-note form').dispatchEvent(new window.Event('submit',{cancelable:true}));
    const receipt=JSON.parse(window.localStorage.getItem('grammar.preview.notes'))[0];
    assert.equal(receipt.caption,first.caption);
    assert.ok(readContext(receipt),JSON.stringify(receipt));
    if(activity){
      for(const button of page.querySelectorAll('.gx-choices button')){
        button.click();
        for(const view of page.querySelectorAll('.gx-tabs button')){
          view.click();
          const c=capture(host,info);
          assert.ok(readContext(c),JSON.stringify(c));
          assert.ok(!/[{}~\[\]]|undefined/.test(c.caption));
        }
      }
      find('.gx-toggle').click();assert.ok(host.hidden);
    }
    find('.a1-reset').click();
    assert.equal(host.explanationContext().caption,first.caption);
    assert.equal(find('video'),video);assert.equal(find('#grs-u'),exercise);
    result.stop();page.remove();
  }
});
