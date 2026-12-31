// The place where a tutor (a person or an AI) plugs into the step lessons.
//
// A tutor registers once:
//   const leave = LivTutor.attach({
//     name: 'Liv',
//     ask(at) {},                    // the learner pressed "Ask Liv"; at = LivTutor.here
//     async listen(at) {},           // the learner speaks now; return {ok, note}. note is shown under the sentence
//     onEvent(event) {},             // step · solved · mistake · spoken · scene
//   });
// Without a tutor the lesson looks and works exactly as before.
//
// LivTutor.here says where the learner is: chapter, scene, step, the German sentence, its English, who speaks,
// what the picture shows and the rule of the scene. For an open exercise it holds the choices, never the solution,
// and it never holds the learner's name or saved results.
//
// LivTutor.lesson() gives the whole chapter as {cards, rows}, the form live-scenes.mjs already hands to the voice call:
//   cards: key -> [scene, recording, picture, German, English, speaker]
//   rows:  [topic, title, [[key, German], …], rule, 'scene']
// The tutor can then steer the lesson: show('c2s1'), play(), slowly(), next(), back(), scene(3), home(), hint('…').
'use strict';
window.LivTutor=(()=>{
  let guest=null, page=null;
  const ears=new Set(), safe=(f,e)=>{try{f(e)}catch(x){console.warn('tutor',x)}};
  const does=name=>(...a)=>page?.[name](...a);
  return {
    connect(p){page=p},
    tell(type,detail){const e={type,...detail};if(guest?.onEvent)safe(x=>guest.onEvent(x),e);for(const f of ears)safe(f,e)},
    get guest(){return guest},
    get here(){return page?.context()??null},
    lesson:()=>page?.script()??null,
    on(f){ears.add(f);return ()=>ears.delete(f)},
    attach(t){guest=t;page?.refresh();return ()=>{if(guest===t){guest=null;page?.refresh()}}},
    show:does('show'),play:does('play'),slowly:does('slowly'),next:does('next'),back:does('back'),scene:does('scene'),home:does('home'),hint:does('hint'),
  };
})();
