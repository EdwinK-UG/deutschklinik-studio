const {test}=require('node:test');
const assert=require('node:assert/strict');
const {JSDOM}=require('jsdom');
const {connect,inChapterSet}=require('../grammatik/verstehen/course.mjs');
const {enhance}=require('../grammatik/a1.mjs');
const {createActivity}=require('../grammatik/activities/explore.mjs');

test('the second set is exactly 159 chapters and 542 examples',()=>{
  let chapters=0,examples=0;
  for(const level of ['A2','B1','B2','C1']){
    const data=require('../grammatik/activities/'+level.toLowerCase()+'.mjs').default;
    for(const [n,rows] of Object.entries(data))if(inChapterSet(level,+n)){
      chapters++;examples+=rows.length-1;
    }
  }
  assert.deepEqual([chapters,examples],[159,542]);
  assert.ok(!inChapterSet('ref',101)&&!inChapterSet('A1',1)&&!inChapterSet('A2',13));
});

test('a scene and the native lesson stay synchronized without manipulating other sections',async()=>{
  const {window}=new JSDOM('<article><section id="grs-v"><div data-film-host><video></video></div><div class="gr-cream">Lesson</div></section><section id="grs-u"><input value="answer"></section></article>');
  const doc=window.document,page=doc.querySelector('article');
  const activity=createActivity(36,require('../grammatik/activities/a2.mjs').default[36]);
  enhance(page,{n:36,lang:'de',H:s=>s,fmt:s=>s,sayBtn:()=>'<button data-say></button>',activity});
  const media=doc.querySelector('video'),exercise=doc.querySelector('#grs-u input');
  let api,view,cleaned=0;
  const result=connect(page,{n:36,level:'A2'},(el,options)=>{
    api=options;
    return {update(state){view=state;},dispose(){cleaned++;}};
  });
  assert.equal(view.after,'Die Katze springt auf den Tisch.');
  api.select({index:1,view:0});
  assert.equal(view.before,'Die Katze ist im Karton.');
  assert.equal(view.view,0);
  api.report({part:'box',caption:view.before,render:'3d',selection:'in'});
  const context=result.host.explanationContext();
  doc.querySelectorAll('.gx-tabs button')[2].click();
  assert.equal(view.view,2);
  assert.equal(context.view,0);
  assert.equal(context.part,'box');
  doc.querySelector('.gx-toggle').click();
  assert.ok(result.host.hidden);
  api.select({index:2});
  assert.equal(view.index,1);
  doc.querySelector('.a1-reset').click();
  assert.equal(view.index,0);
  assert.ok(!result.host.hidden);
  assert.equal(doc.querySelector('video'),media);
  assert.equal(doc.querySelector('#grs-u input'),exercise);
  page.remove();
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(cleaned,1);
  assert.ok(api.signal.aborted);
  window.close();
});
