// Preview-only bridge. The original lab owns the German sentences, examples,
// audio, compare state and practice. The 3D view is another input to that lab.
export const laterA2 = Object.freeze([29,30,36,37,38,39,40,41,42,51]);
export function inChapterSet(level,n) {
  return level==='A2' ? laterA2.includes(n) : ['B1','B2','C1'].includes(level);
}
export function connect(page,{n,level,lang='de'},mount) {
  const root=page.querySelector('#grs-v .a1-lab[data-lesson="'+n+'"]');
  if(!root?.explanation || root.querySelector('.lv-course'))return;
  const doc=root.ownerDocument,win=doc.defaultView;
  const abort=new win.AbortController();
  const host=doc.createElement('div');
  host.className='lv-course';
  root.querySelector('.a1-head').after(host);
  let controller,details={},stopped=false;
  const snapshot=()=>({...root.explanation.state(),level});
  // Read the following on feedback open, never later at submission time.
  host.explanationContext=()=>({...snapshot(),...details});
  function report({part,caption,render,selection=''}) {
    if(!stopped)details={part,caption,render,selection};
  }
  function update() {
    const state=snapshot();
    host.hidden=state.practising;
    try{controller?.update(state);}catch{stop();}
  }
  const watch=new win.MutationObserver(()=>{
    if(!host.isConnected)stop();
  });
  function stop() {
    if(stopped)return;
    stopped=true;watch.disconnect();abort.abort();
    root.removeEventListener('explanationchange',update);
    host.remove();
    try{controller?.dispose();}catch{}
  }
  try {
    controller=mount(host,{state:snapshot(),lang,select:root.explanation.select,report,signal:abort.signal});
    if(!controller){stop();return;}
    root.addEventListener('explanationchange',update);
    watch.observe(doc.body,{childList:true,subtree:true});
    update();
    return {host,stop,signal:abort.signal};
  } catch { stop(); }
}
export async function mount(page,options) {
  const {level,n,lang}=options;
  const assigned=inChapterSet(level,n);
  if(!assigned&&level!=='A1'&&level!=='A2')return;
  const chapters=assigned?await import('./chapters/index.mjs'):await import('./foundations.mjs');
  if(page.isConnected)return connect(page,options,chapters.mount);
}
