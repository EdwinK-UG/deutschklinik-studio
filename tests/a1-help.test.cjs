// "How does this work?" explains an exercise with a made-up example. It must never give the learner's own answer away.
const {test}=require('node:test'), assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const dir=path.join(__dirname,'../grammatik/mit-liv');
const quiet=()=>({addEventListener(){},setAttribute(){},append(){},pause(){},querySelector:()=>null,querySelectorAll:()=>[],classList:{add(){},remove(){}},dataset:{}});
const box=vm.createContext({console,matchMedia:()=>({matches:false}),Image:class{},Audio:class{constructor(){return quiet()}},document:{addEventListener(){},createElement:quiet,body:quiet(),head:quiet()},performance,requestAnimationFrame(){},setTimeout,clearTimeout});
box.window=box;
const run=f=>vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),box);
run('steps-props.js');run('steps-scenes.js');vm.runInContext('window.LivStage=LivStage',box);
for(const f of ['tutor.js','guard.js','help.js','readings.js','schritte/hilfe-1.js','schritte/hilfe-mehr.js'])run(f);
for(let n=1;n<=30;n++){run('schritte/'+n+'.js');if(n>2)run('readings/'+n+'.js')}
const H=box.LivHelp,G=box.LivGuard,bare=s=>s.replace(/<[^>]*>|\*/g,'').replace(/ \/ /g,' ').trim();
const plain=x=>JSON.parse(JSON.stringify(x??null));

function stepTasks(n){
  return box.LivSteps[n].clips.flatMap((C,c)=>C.steps.map((s,i)=>{
    const at={chapter:n,scene:c+1,step:i,solved:false,shots:s.shot?[s.shot]:s.kind==='ear'&&s.opts?s.opts:[],name:`${n}: ${c+1}-${i+1}`};
    if(s.kind==='gap')return {...at,kind:'gap',sort:box.LivHelp.sortOf(n,s.de,s.right),answers:[s.right],line:s.de.replace('___',s.right),sentence:s.de};
    if(s.kind==='build')return {...at,kind:'build',answers:[bare(s.de)],line:bare(s.de)};
    if(s.kind==='ear')return {...at,kind:s.opts?'ear':'earText',answers:[s.say,...(s.text?[s.text[s.right]]:[])],line:s.say};
  }).filter(Boolean));
}
function readerTasks(n){
  const S=box.LivStories[n];
  return [...S.readings.map((r,i)=>{const [q,...a]=r.check;return {chapter:n,kind:'read',scenes:[i+1],answers:[bare(a[r.right])],line:'',sentence:/___/.test(q)?bare(q):null,name:`${n}: reading ${i+1}`}}),
    ...S.listening.flatMap((l,i)=>l.questions.map(([q,right],k)=>({chapter:n,kind:'listen',answers:[right],line:right,name:`${n}: listening ${i+1}, question ${k+1}`})))];
}
function check(task){
  const {examples,beats,scene,lines,how,secret,find}=H.test, hidden=secret(task), found=examples(task);
  assert.ok(how(task),task.name+': no explanation');
  assert.ok(!G.leaks(how(task),hidden),task.name+': the explanation gives the answer');
  for(const e of found){
    const at=`${task.name}, example „${e.de}“`;
    if(e.form==='gap'||e.form==='pick'){
      const own=e.form==='gap'?e.de.match(/\*([^*]+)\*/)[1]:e.answer;
      for(const a of task.answers)assert.notDeepEqual(plain(G.words(own)),plain(G.words(a)),at+' has the same answer');
    }
    assert.ok(!(task.shots||[]).includes(e.shot),at+' uses the picture of the exercise');
    for(const s of beats(task,e)){
      for(const l of lines(task))assert.ok(!(' '+G.words(s.de).join(' ')+' ').includes(' '+G.words(l).join(' ')+' '),at+' shows the solved line');
      if(s.note)assert.ok(!G.leaks(s.note,hidden),`${at}: „${s.note}“ gives the answer`);
      if(s.opts&&s.solved&&s.answer!=null)assert.ok(s.opts.includes(s.answer),at+': the answer is not among the choices');
    }
  }
  for(let n=1;n<=box.LivSteps[task.chapter].clips.length;n++)for(const s of scene(n,task)){
    const shown=s.table?s.table.map(r=>r.slice(0,3).join(' ')):[s.de];
    for(const x of shown)for(const l of lines(task))assert.ok(!(' '+G.words(x).join(' ')+' ').includes(' '+G.words(l).join(' ')+' '),`${task.name}: scene ${n} shows „${x}“`);
  }
  for(const s of find(task.line||task.answers[0],task))for(const l of lines(task))assert.notDeepEqual(plain(G.words(s.de)),plain(G.words(l)),task.name+': looking the answer up shows it');
  return found.length;
}

const problems=[], safe=t=>{try{return check(t)}catch(e){problems.push(e.message);return 1}};
test('Help for every lesson step, reading and listening question explains without giving the answer away',()=>{
  let steps=0,questions=0;const without=[];
  for(let n=1;n<=30;n++){
    H.setup({chapter:n,esc:s=>s,icon:()=>'',lines:{}});
    for(const t of stepTasks(n)){steps++;if(!safe(t))without.push(t.name)}
    for(const t of readerTasks(n)){questions++;if(!safe(t))without.push(t.name)}
  }
  assert.deepEqual(problems,[]);assert.deepEqual(without,[]);
  assert.ok(steps>=600&&questions>=300,steps+' '+questions);
});

test('The help follows a lesson that was changed: other order, other sentences, a new chapter',()=>{
  const old=box.LivSteps[1], next=plain(old);
  next.clips.reverse();
  const chair=next.clips.flatMap(C=>C.steps).find(s=>s.kind==='gap'&&/Der Stuhl/.test(s.de));
  chair.de='Der Hund. ___ schläft.';chair.en='The dog. It’s asleep.';
  box.LivSteps[1]=next;box.LivSteps[31]={...plain(old),title:'Neu'};
  try{
    H.setup({chapter:1,esc:s=>s,icon:()=>'',lines:{}});
    assert.equal(H.sortOf(1,chair.de,chair.right),'thing');
    const at=H.test.sceneFor({chapter:1,sort:'thing',line:'Das Foto. Es ist klein.'});
    assert.ok(next.clips[at-1].steps.some(s=>/Fenster/.test(s.de||'')),'the scene about things is found in its new place');
    for(const n of [1,31])for(const t of stepTasks(n))check(t);
  }finally{box.LivSteps[1]=old;delete box.LivSteps[31]}
});

test('The made-up examples of Chapter 1 can be drawn, played and solved',()=>{
  const seen=new Set();
  for(const e of box.LivBank[1].examples){
    assert.ok(!seen.has(e.id),e.id);seen.add(e.id);
    box.LivStage.compile(e.shot);
    assert.ok(e.au.length===1&&e.en&&e.clue,e.id);
    if(e.form==='gap'){const w=e.de.match(/\*([^*]+)\*/)[1];assert.ok(e.opts.some(o=>o.toLowerCase()===w.toLowerCase()),e.id)}
    if(e.form==='pick')assert.ok(e.opts.includes(e.answer),e.id);
    if(e.form==='order')assert.deepEqual(plain(e.order).sort(),e.de.split(' / ').map((_,i)=>i));
  }
});

test('The guard hears an answer in a reply, and lets normal teaching pass',()=>{
  const s=G.secretOf('Der Stuhl. ___ wackelt.',['Er']);
  for(const t of ['Er wackelt.','The answer is er.','Take “Er”!','Er!','Der Stuhl. Er wackelt.','It’s er, so pick that.','Pick er, or you will miss it.','Choose er, sie or es. The answer is er.'])assert.ok(G.leaks(t,s),t);
  for(const t of ['Look at the little word in front: der.','Die Lampe ist neu. Sie ist sehr hell.','Der, die and das decide which word comes next.','For a man you can say: Er ist hier.','Choose er, sie or es.'])assert.ok(!G.leaks(t,s),t);
  assert.ok(!G.leaks('anything at all',null));
});

test('A tutor sees the exercise without its solution, and its boards leave the solved line out',()=>{
  const open={chapter:1,scene:6,step:5,kind:'gap',sort:'thing',answers:['Er'],line:'Der Stuhl. Er wackelt.',sentence:'Der Stuhl. ___ wackelt.',choices:['Es','Er','Sie'],shots:[],solved:false};
  H.setup({chapter:1,esc:s=>s,icon:()=>'',lines:{}},()=>open);
  const seen=plain(H.exercise);
  assert.equal(seen.sentence,'Der Stuhl. ___ wackelt.');
  assert.ok(seen.example.german&&seen.task&&!('answers' in seen)&&!('line' in seen));
  assert.ok(!G.leaks(JSON.stringify(seen.example),H.secret));
  assert.equal(box.LivTutor.leaks('Er wackelt.'),true);
  H.from(()=>({...open,solved:true}));
  assert.equal(box.LivTutor.leaks('Er wackelt.'),false);
});

test('Matching and case exercises get an example with a picture, and never one of their own lines',()=>{
  const open=n=>H.setup({chapter:n,esc:s=>s,icon:()=>'',lines:{}}), {examples,beats,secret}=H.test;
  const pack=(n,rows)=>rows.map(([,r])=>({chapter:n,kind:'match',name:n+': '+r,answers:[r],line:r,pool:rows.flat()}));
  const sets={2:[['Wie heißt dein Hund?','Er heißt Bello.'],['Kocht ihr?','Ja, wir kochen.']],5:[['Wann kommt ihr?','Am Montag.'],['Wo ist Opa?','Im Garten.']],6:[['Hast du Zeit?','Nein, heute nicht.'],['Kommst du nicht?','Doch, gleich.']],
    12:[['Damit gehst du in den Regen.','der Regenschirm']],16:[['Welcher Tisch?','Dieser.'],['Welche Lampe?','Diese.'],['Welches Bett?','Dieses.'],['Mit welcher Katze?','Mit Minka.']],17:[['Siehst du Lena?','Ja, ich sehe sie.'],['Rufst du mich an?','Ja, ich rufe dich an.']],20:[['Ein Ball, durchgestrichen','Hier darf man nicht Ball spielen.']]};
  for(const n in sets){open(+n);for(const t of pack(+n,sets[n])){
    assert.ok(check(t),t.name+': no example');
    for(const e of examples(t)){assert.ok(!t.pool.some(x=>bare(x)===bare(e.de)),t.name+' shows a question of the same page');assert.ok(e.opts.includes(e.answer),e.id);assert.equal(beats(t,e).length,3)}
  }}
  open(5);assert.deepEqual(plain(examples({chapter:5,kind:'match',answers:['Im Garten.'],line:'Im Garten.',pool:['Wann kommt ihr?','Am Montag.']}).map(e=>e.id)),['wo']);
  assert.ok(examples({chapter:5,kind:'match',answers:['Im Garten.'],pool:[]}).every(e=>e.shot&&e.au),'the lesson lends its picture and its sound');
  for(const n of [13,14,17]){open(n);
    const t={chapter:n,kind:'cases',name:n+': cases',answers:['Mia Nominativ','den Ball Akkusativ'],pairs:[['Mia','Nominativ'],['den Ball','Akkusativ']],line:'',sentence:'Mia sucht den Ball.',pool:['Mia sucht den Ball.']};
    assert.equal(check(t),2);
    for(const e of examples(t)){assert.equal(e.parts.length,e.de.match(/\*[^*]+\*/g).length,e.id);assert.equal(beats(t,e).at(-1).table.length,e.parts.length)}
    assert.ok(examples({...t,pairs:[['Lena','Nominativ'],['Opa','Nominativ'],['Anton','Nominativ'],['der Maler','Nominativ']]}).length<2);
    const hidden=secret(t);
    for(const [x,want] of [['Mia is the Nominativ.',true],['Den Ball is the accusative here.',true],['Is Mia Nominativ or Akkusativ?',false],['Look at den Ball. Is something done to it?',false],['The Nominativ is who does something.',false],['Mia sucht den Ball.',false]])assert.equal(G.leaks(x,hidden),want,x);
  }
});
