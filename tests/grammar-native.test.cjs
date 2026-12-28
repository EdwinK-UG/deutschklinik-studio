const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {JSDOM}=require('jsdom');
function setup(){const dom=new JSDOM('<main id="view"></main>',{url:'https://native.test/',runScripts:'outside-only'}),w=dom.window;w.V=()=>w.document.getElementById('view');w.crypto.randomUUID=require('node:crypto').randomUUID;w.matchMedia=()=>({matches:true});w.ACCT={user:()=>({id:'learner-fixture'})};w.eval(fs.readFileSync('grammatik/illustrations.js','utf8'));w.eval(fs.readFileSync('grammatik/grammatik.js','utf8'));return {dom,w};}
function lesson(x){return {n:437,title:'Satzstellung',level:'B2',group:'Satzbau',kicker:'Wörter verbinden',intro:'',hero:'',scene:{kind:'bridge',bubble:'Heute *komme* ich.'},understand:[{type:'grid',title:'Neu aufgebaute Tabelle',head:['Vorfeld','Verb'],rows:[['Heute','komme ich']],scene:{kind:'bridge',bubble:'Heute *komme* ich.'}}],examples:[],exercises:[x],speak:{title:'Weiter',intro:'',items:[]}};}
test('vocabulary levels show a plain word list and keep standard, extra and speaking exercises together',()=>{
 const {dom,w}=setup();
 try{
  const exercise={id:'word-practice',type:'type',title:'Wort ergänzen',instr:'Schreiben.',items:[{pre:'',end:'.',ok:['Name']}]};
  for(const [n,level] of [[201,'A1'],[221,'A2'],[241,'B1'],[251,'B2']]){
   w.GRAM._test.render({n,level,vocab:true,title:'Wörter',kicker:'Extra introduction',intro:'Extra example',tips:[{t:'Extra tip'}],
    words:[{w:'Name',ps:'n',ar:'der',en:['name']}],wordlist:[{h:'Person',rows:[['Name']],box:['Extra box']}],
    exercises:[exercise,{...exercise,id:'extra-practice',more:true}],
    speak:{intro:'Sprechen',items:[{who:'Ich',whom:'dir',what:'meinen Namen',say:'Ich sage dir meinen Namen.'}]}});
   const view=w.document.getElementById('view');
   assert.deepEqual([...view.querySelectorAll('article > [id]')].map(section=>section.id),level==='B2'?['grs-l','grs-u']:['grs-l','grs-k','grs-u']);
   const list=view.querySelector('details#grs-l');
   assert.equal(list.open,false);
   assert.match(list.querySelector('summary').textContent,/Aufklappen/);
   list.querySelector('summary').click();
   assert.equal(list.open,true);
   list.querySelector('summary').click();
   assert.equal(list.open,false);
   assert.ok(view.querySelector('#grs-l [data-vw="Name"]'));
   assert.equal(view.querySelector('#grs-u [data-ex="extra-practice"]')?.closest('section')?.id,'grs-u');
   assert.ok(view.querySelector('#grs-u #grs-s [data-spk]'));
   assert.equal(view.querySelector('.gr-play, #grs-t, #grs-m'),null);
   assert.deepEqual([...view.querySelectorAll('.gr-welt')].map(card=>card.getAttribute('aria-label')),n===201?['Willkommen in Seedorf']:[]);
   if(n===201)assert.ok(view.querySelector('.gr-welt + #grs-l') && view.querySelector('button[data-welt="201"] img[src="assets/seedorf/karte.webp"]'));
   assert.doesNotMatch(view.textContent,/Extra introduction|Extra example|Extra tip|Extra box/);
   const practice=view.querySelector('#vk-practice');
   if(level!=='B2'){
    assert.equal(practice.closest('details,[hidden]'),null);
    assert.equal(practice.parentElement.id,'grs-k');
    assert.equal(practice.practice.id,n);
    assert.ok(practice.src.includes('/wortlabor/'+level.toLowerCase()+'/'));
   }
  }
 }finally{dom.window.close()}
});
function vocabFixture(){
 const exercise={id:'first',type:'type',title:'Wort ergänzen',instr:'Schreiben.',items:[{pre:'',end:'.',ok:['Name']}]};
 return {n:221,level:'A2',vocab:true,title:'Testthema',
  words:[{w:'Name',ar:'der',ps:'n',pl:'Namen',en:['name'],ex:[]},{w:'Ort',ar:'der',ps:'n',pl:'Orte',en:['place'],ex:[]},{w:'Straße',ar:'die',ps:'n',pl:'Straßen',en:['street','road','lane'],ex:[]}],
  wordlist:[{h:'Gruppe A',rows:[['der Name','Ort']]},{h:'Gruppe B',rows:[['Straße']]}],
  exercises:[exercise,{...exercise,id:'second',more:true,title:'Wiederholen'}]};
}
test('known words, bilingual search and card selection stay independent',()=>{
 const {dom,w}=setup(),q=s=>w.document.querySelector(s);
 try{
  let sheet;
  w.openSheet=html=>sheet=html;
  w.GRAM._test.render(vocabFixture());
  const filter=value=>{q('[data-vfilter]').value=value;q('[data-vfilter]').dispatchEvent(new w.Event('input'))};
  assert.deepEqual([...w.document.querySelectorAll('.pair [data-vw]')].map(el=>el.dataset.vw),['Name','Ort']);
  const mark=q('button[data-mk="Name"]'),open=mark.nextElementSibling;
  assert.equal(open.tagName,'BUTTON');
  assert.equal(open.querySelector('[lang=en]').textContent,'name');
  assert.match(open.textContent,/der Name, -n/);
  mark.click();
  assert.equal(mark.getAttribute('aria-pressed'),'true');
  assert.equal(sheet,undefined);
  open.click();
  assert.match(sheet,/GRAM.voc.play/);
  filter('LANE');
  assert.equal(q('.vk-wg').hidden,true);
  assert.equal(q('[data-vw="Name"]').hidden,true);
  assert.equal(q('[data-vw="Straße"]').hidden,false);
  q('[data-vs="1"]').focus();
  q('[data-vs="1"]').click();
  assert.equal(w.document.activeElement,q('[data-vsa]'));
  q('[data-vsa]').click();
  filter('strasse');
  assert.equal(q('.vocab-results').textContent,'1 Treffer');
  assert.equal(q('[data-vw="Straße"] .vk-open').getAttribute('aria-pressed'),'true');
  assert.equal(open.getAttribute('aria-pressed'),'false');
  filter('absent');
  assert.equal(q('.vocab-results').textContent,'Keine Treffer');
  filter('');
  assert.equal(q('.vk-wg').hidden,false);
  assert.equal(q('.vk-seln b').textContent,'1');
  q('[data-vs="0"]').click();
  assert.equal(open.hasAttribute('aria-pressed'),false);
  assert.equal(mark.getAttribute('aria-pressed'),'true');
 }finally{dom.window.close()}
});
test('vocabulary exercise links select one round and section jumps preserve unfinished work',async()=>{
 const {dom,w}=setup(),q=s=>w.document.querySelector(s);
 try{
  w.APP_CONFIG={openAccess:true};
  w.ACCT.token=async()=>null;
  w.fetch=async()=>({ok:true,text:async()=>''});
  const chapter=vocabFixture();
  chapter.exercises.push({id:'free',type:'free',graded:false,title:'Schreiben',instr:'Schreiben.',items:[{q:'Ein Satz',ph:''}]});
  w.GRAM.add(chapter);
  w.history.replaceState(null,'','#/v/221/ue-second');
  w.GRAM.view('221/ue-second','v');
  await new Promise(resolve=>setImmediate(resolve));
  const field=q('#ue-second input');
  assert.equal(q('#ue-first').hidden,true);
  assert.equal(q('#ue-second').hidden,false);
  assert.equal(q('[data-round-select]').value,'1');
  field.value='Na';
  q('[data-vjump="grs-l"]').click();
  assert.equal(w.location.hash,'#/v/221/grs-l');
  assert.equal(w.document.activeElement,q('#grs-l'));
  assert.equal(q('#grs-l').open,true);
  q('[data-vjump="grs-u"]').click();
  assert.equal(w.location.hash,'#/v/221/grs-u');
  w.dispatchEvent(new w.Event('scroll'));
  assert.equal(q('.vocab-nav [aria-current]').dataset.vjump,'grs-u');
  q('[data-round-step="-1"]').click();
  assert.equal(q('#ue-second').hidden,true);
  q('[data-round-step="1"]').click();
  assert.equal(q('#ue-second input'),field);
  assert.equal(field.value,'Na');
  field.value='Name';
  q('#ue-second [data-act="check"]').click();
  assert.equal(w.GRAM._test.attempts().at(-1).score,1);
  assert.equal(q('[data-vjump="grs-u"] span').textContent,'3');
  assert.match(q('#grprog').textContent,/1 von 2 gewerteten Übungen bestanden/);
 }finally{dom.window.close()}
});
test('C1 shares the chapter links and search while retaining source order and exercise deep links',async()=>{
 const {dom,w}=setup(),q=s=>w.document.querySelector(s);
 try{
  w.APP_CONFIG={openAccess:true};
  w.loadVocabulary=async()=>{};
  w.eval(fs.readFileSync('grammatik/vocabulary.js','utf8'));
  const words=['A','B','A'].map((group,i)=>({id:'word-'+i,term:'Eintrag '+i,group,en:['entry '+i]}));
  const exercises=['a','b'].map(id=>({id,title:id,wordIds:words.map(x=>x.id)}));
  w.GRAM._test.render({n:262,level:'C1',vocab:true,vocabularyVersion:2,title:'Test',words,exercises},'ue-b');
  await Promise.resolve();
  assert.equal(q('[data-vexercise]').value,'b');
  assert.deepEqual([...w.document.querySelectorAll('.vk-wg h3')].map(h=>h.textContent),['A','B','A']);
  assert.deepEqual([...w.document.querySelectorAll('.vocab-nav a')].map(a=>a.hash),['#/v/262/grs-l','#/v/262/grs-k','#/v/262/grs-u']);
  q('[data-vjump="grs-l"]').click();
  assert.equal(w.document.activeElement,q('#grs-l'));
  assert.equal(q('#grs-l').open,true);
  q('[data-vfilter]').value='Entry 2';
  q('[data-vfilter]').dispatchEvent(new w.Event('input'));
  assert.equal(q('.vk-we:not([hidden]) [data-vopen]').dataset.vopen,'word-2');
  q('[data-vjump="grs-u"]').click();
  assert.equal(w.document.activeElement,q('#grs-u'));
  assert.equal(q('[data-vexercise]').value,'b');
  q('[data-vact="learn"]').click();
  q('[data-vact="leave-round"]').click();
  assert.equal(w.document.activeElement,q('#grs-u'));
  assert.equal(q('.vocab-nav [aria-current]').dataset.vjump,'grs-u');
 }finally{dom.window.close()}
});
test('Haus Linde returns to C1 Alltag and stays absent from the other C1 chapters',async()=>{
 const {dom,w}=setup();
 try{
  w.APP_CONFIG={openAccess:true};
  w.loadVocabulary=async()=>{};
  w.eval(fs.readFileSync('grammatik/vocabulary.js','utf8'));
  for(const [n,title] of [[261,'Alltag'],[262,'Eigenschaften und Gefühle']]){
   w.GRAM._test.render({n,level:'C1',vocab:true,vocabularyVersion:2,title,words:[],exercises:[]});
   await Promise.resolve();
   const chapter=w.document.querySelector('.vw-studio'), card=chapter.querySelector('.gr-welt');
   assert.equal(chapter.querySelector('h1').textContent,title);
   assert.ok(chapter.querySelector('#grs-u'));
   if(n===261){
    assert.ok(card.querySelector('button[data-welt="261"]'));
    assert.ok(card.querySelector('button[data-welt="261"] img[src="assets/haus-linde-preview.jpg"]'));
    assert.equal(card.nextElementSibling.id,'grs-l');
    assert.equal(chapter.querySelector('#grs-l').open,false);
    assert.ok(chapter.querySelector('#grs-l + #grs-k[data-vpractice] + #grs-u'));
   }else assert.equal(card,null);
  }
 }finally{dom.window.close()}
});
test('comma exercises reject an answer whose only error is the comma, then store a real submitted grade',()=>{const {dom,w}=setup();try{const x={id:'native-comma',type:'type',title:'Komma prüfen',commas:true,instr:'Korrigiere den Satz.',items:[{q:'Laut einer Umfrage, sind die Menschen zufrieden.',pre:'',end:'.',ok:['Laut einer Umfrage sind die Menschen zufrieden']}]};w.GRAM._test.render(lesson(x));const root=w.document.getElementById('ue-native-comma'),input=root.querySelector('input');input.value='Laut einer Umfrage, sind die Menschen zufrieden.';root.querySelector('[data-act=check]').click();let row=w.GRAM._test.attempts().at(-1);assert.equal(row.score,0);assert.equal(row.total,1);assert.equal(row.passed,false);input.value='Laut einer Umfrage sind die Menschen zufrieden.';root.querySelector('[data-act=check]').click();row=w.GRAM._test.attempts().at(-1);assert.equal(row.score,1);assert.equal(row.passed,true);assert.equal(row.uid,'learner-fixture');assert.equal(w.document.querySelectorAll('table').length,1);assert.ok(w.document.querySelectorAll('svg').length>=2);assert.equal(w.document.querySelectorAll('img').length,0);}finally{dom.window.close()}});
test('an editable email is submitted for grading and resets to the original task',()=>{const {dom,w}=setup();try{const x={id:'native-email',type:'type',commas:true,title:'Mail korrigieren',instr:'Ändere die Wortstellung.',items:[{q:'Eine kurze Mail',pre:'',end:'.',long:true,start:'Morgen ich komme.',ok:['Morgen komme ich']}]};w.GRAM._test.render(lesson(x));const root=w.document.getElementById('ue-native-email'),field=root.querySelector('textarea');assert.equal(field.value,'Morgen ich komme.');field.value='Morgen komme ich.';root.querySelector('[data-act=check]').click();assert.equal(w.GRAM._test.attempts().at(-1).score,1);root.querySelector('[data-act=reset]').click();assert.equal(root.querySelector('textarea').value,'Morgen ich komme.');}finally{dom.window.close()}});
test('multiple-answer marking requires every correct option and rejects extra choices',()=>{const {dom,w}=setup();try{const x={id:'native-select',type:'select',title:'Satzteile wählen',instr:'Wähle alle passenden Satzteile.',items:[{q:'Was darf nach vorn?',options:['heute','im Büro','sich'],ok:['heute','im Büro']}]};w.GRAM._test.render(lesson(x));const root=w.document.getElementById('ue-native-select'),inputs=root.querySelectorAll('input');inputs[0].click();root.querySelector('[data-act=check]').click();assert.equal(w.GRAM._test.attempts().at(-1).score,0);inputs[1].click();inputs[2].click();root.querySelector('[data-act=check]').click();assert.equal(w.GRAM._test.attempts().at(-1).score,0);inputs[2].click();root.querySelector('[data-act=check]').click();assert.equal(w.GRAM._test.attempts().at(-1).score,1);root.querySelector('[data-act=show]').click();assert.ok([...inputs].every(input=>input.disabled));const attempts=w.GRAM._test.attempts().length;root.querySelector('[data-act=check]').click();assert.equal(w.GRAM._test.attempts().length,attempts,'viewed solutions cannot earn a grade');root.querySelector('[data-act=reset]').click();assert.ok([...root.querySelectorAll('input')].every(input=>!input.checked&&!input.disabled));}finally{dom.window.close()}});
test('short practice rounds retain answers and grades while navigating a large appendix',()=>{const {dom,w}=setup();try{const x={id:'round-one',type:'type',title:'Präsens',instr:'Ergänze.',items:[{q:'gehen',pre:'',end:'',ok:['geht']}]},c=lesson(x);c.exercisePaging=true;c.exercises.push({...x,id:'round-two',title:'Präteritum',items:[{q:'gehen',pre:'',end:'',ok:['ging']}]});w.GRAM._test.render(c);const one=w.document.getElementById('ue-round-one'),two=w.document.getElementById('ue-round-two');assert.equal(one.hidden,false);assert.equal(two.hidden,true);one.querySelector('input').value='geht';one.querySelector('[data-act=check]').click();w.document.querySelector('[data-round-step="1"]').click();assert.equal(one.hidden,true);assert.equal(two.hidden,false);assert.equal(w.document.querySelector('[data-round-step="1"]').disabled,true);two.querySelector('input').value='ging';two.querySelector('[data-act=check]').click();w.document.querySelector('[data-round-step="-1"]').click();assert.equal(one.querySelector('input').value,'geht');assert.equal(w.GRAM._test.attempts().length,2);assert.equal(w.document.querySelector('#grs-b'),null);assert.equal(w.document.querySelector('#grs-s'),null);}finally{dom.window.close()}});
test('a missing scene fails explicitly and custom sentence diagrams preserve the supplied grammar',()=>{const {dom,w}=setup();try{const K={sky:()=>'',grad:()=>'',person:()=>'',bubble:()=>'',svg:s=>s};assert.throws(()=>w.GRAM_ART.draw(K,{kind:'missing-illustration'}),/Unknown grammar illustration/);assert.throws(()=>w.GRAM_ART.draw(K,{kind:'verb-cluster',tokens:['only','three','groups']}),/four token groups/);const svg=w.GRAM_ART.draw(K,{kind:'clause-compare',tokens:['als','würdest','du','lernen']});assert.match(svg,/würdest/);assert.match(svg,/lernen/);assert.doesNotMatch(svg,/das Wetter/);const x={id:'with-context',type:'type',title:'Satz',instr:'Ergänze.',before:{type:'note',title:'Aufgabenkontext',text:'Nur in dieser Runde sichtbar.'},items:[{q:'Morgen ich komme.',pre:'',end:'.',ok:['Morgen komme ich']}]},c=lesson(x);c.exercisePaging=true;c.exercises.push({...x,id:'other-context',before:{type:'note',title:'Anderer Kontext',text:'Eine andere Aufgabe.'}});w.GRAM._test.render(c);const first=w.document.getElementById('ue-with-context');assert.ok(first.querySelector('.gr-note'),'context stays inside its practice round');w.document.querySelector('[data-round-step="1"]').click();assert.equal(first.hidden,true);assert.equal(w.document.getElementById('ue-other-context').hidden,false);}finally{dom.window.close()}});

test('an illustrated location task keeps its text alternative and grades the submitted spatial relation',()=>{const {dom,w}=setup();try{const prompt='Eine Joggerin läuft bereits zwischen den Bäumen im Park. Verwende Sie / joggen / in / Park.',x={id:'native-location',type:'type',title:'Ort oder Ziel?',instr:'Schreibe den ganzen Satz.',items:[{q:prompt,pre:'',end:'.',scene:{kind:'route',place:'park',moving:false,alt:prompt},ok:['Sie joggt im Park']}]};w.GRAM._test.render(lesson(x));const root=w.document.getElementById('ue-native-location');assert.equal(root.querySelector('svg').getAttribute('aria-label'),prompt);assert.ok(root.querySelector('.gr-q').textContent.includes('zwischen den Bäumen'));assert.equal(root.querySelector('input').value,'');root.querySelector('input').value='Sie joggt in den Park';root.querySelector('[data-act=check]').click();assert.equal(w.GRAM._test.attempts().at(-1).score,0);root.querySelector('input').value='Sie joggt im Park';root.querySelector('[data-act=check]').click();assert.equal(w.GRAM._test.attempts().at(-1).score,1);root.querySelector('[data-act=reset]').click();assert.ok(root.querySelector('svg'),'reset retains the question illustration');assert.equal(root.querySelector('input').value,'');}finally{dom.window.close()}});
test('native gap grading gives credit per answer while legacy exercises retain their scoring',()=>{const {dom,w}=setup();try{const x={id:'native-partial',type:'fill',perGap:true,title:'Hilfsverben und Formen',instr:'Ergänze.',items:['Ich [[habe]] [[gelernt]].','Er [[ist]] gekommen.']};w.GRAM._test.render(lesson(x));let root=w.document.getElementById('ue-native-partial'),fields=root.querySelectorAll('input');assert.deepEqual([...fields].map(f=>f.getAttribute('aria-label')),['Antwort 1, Lücke 1','Antwort 1, Lücke 2','Antwort 2, Lücke 1']);fields[0].value='habe';fields[1].value='lernte';fields[2].value='ist';root.querySelector('[data-act=check]').click();let result=w.GRAM._test.attempts().at(-1);assert.equal(result.score,2);assert.equal(result.total,3);assert.equal(result.passed,false);fields[1].value='gelernt';root.querySelector('[data-act=check]').click();result=w.GRAM._test.attempts().at(-1);assert.equal(result.score,3);assert.equal(result.total,3);assert.equal(result.passed,true);root.querySelector('[data-act=show]').click();const saved=w.GRAM._test.attempts().length;root.querySelector('[data-act=check]').click();assert.equal(w.GRAM._test.attempts().length,saved);w.GRAM._test.render(lesson({...x,id:'legacy-partial',perGap:false}));root=w.document.getElementById('ue-legacy-partial');fields=root.querySelectorAll('input');assert.deepEqual([...fields].map(f=>f.getAttribute('aria-label')),['Antwort 1, Lücke 1','Antwort 1, Lücke 2','Antwort 2, Lücke 1']);fields[0].value='habe';fields[1].value='lernte';fields[2].value='ist';root.querySelector('[data-act=check]').click();result=w.GRAM._test.attempts().at(-1);assert.equal(result.score,1);assert.equal(result.total,2);}finally{dom.window.close()}});
