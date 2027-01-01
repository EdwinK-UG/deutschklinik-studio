// What Liv shows while she explains: the pictures, rule boards and film boards of the chapter (live-pack.mjs), one or two
// at a time. The row she is talking about lights up. German that stands on no board is written underneath.
const flat=s=>' '+(String(s).toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]).join(' ')+' ';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
// *der* in a lesson and {e:der} in a film mark what matters on the board.
const ink=s=>esc(s).replace(/\*([^*]+)\*/g,'<mark>$1</mark>').replace(/\{e:([^}]+)\}/g,'<mark>$1</mark>').replace(/\{[a-z]+:([^}]+)\}/g,'$1').replace(/\s*(→|↕|↔)\s*/g,' <i>$1</i> ');
export function teachingBoard(shell,el,button,notify,pack,{onPage=()=>false,leaks=()=>false}={}){
  const box=el('section',null,'lessonBoard');
  box.setAttribute('aria-label','Liv’s board');box.setAttribute('aria-live','polite');box.hidden=true;
  const close=button('×',()=>{hide();notify([],true)},'boardBack');
  close.setAttribute('aria-label','Close the board');close.title='Close the board';
  const place=el('div',null,'slides'),strip=el('p',null,'strip');strip.lang='de';strip.hidden=true;
  box.append(place,strip,close);
  shell.querySelector('.stage').after(box);
  let shown=[],parts=[];                          // parts: what can light up, {words, node}
  const open=()=>{box.hidden=false;shell.classList.add('showing');fit()};
  function hide(){shown=[];parts=[];box.hidden=true;shell.classList.remove('showing');place.replaceChildren();strip.hidden=true;strip.textContent=''}
  function picture(b){
    const slide=el('figure',null,'slide drawn'),frame=el('div',null,'framePicture'),canvas=el('canvas'),text=el('figcaption',null,'slideText'),de=el('strong',b.de);
    canvas.width=1040;canvas.height=585;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',b.shows||b.de);
    de.lang='de';text.append(de);if(b.en)text.append(el('span',b.en));frame.append(canvas);slide.append(frame,text);
    parts.push({words:flat(b.de),node:de});
    return [slide,()=>LivStep.picture(canvas,b.shot,{hold:1.35})];
  }
  function table(b){
    const slide=el('div',null,'slide ruled'),grid=el('div',null,'rows');grid.lang='de';
    if(b.title)slide.append(el('h3',b.title));
    const line=(html,words,cls)=>{const row=el('div',null,'row'+(cls?' '+cls:''));row.innerHTML=html;grid.append(row);parts.push({words:flat(words),node:row})};
    if(b.cells){
      for(const [a,key,c,en] of b.cells){const all=[a,key,c].join(' ').replaceAll('*','');
        line((a?'<span>'+ink(a)+'</span> ':'')+'<b>'+ink(key)+'</b>'+(c?' <span>'+ink(c)+'</span>':'')+(en?'<small lang="en">'+esc(en)+'</small>':''),all)}
    }else{
      // "Nominativ · der Fahrer": the name in front stands in a column of its own when every row has one.
      const rows=b.film.map(r=>r.replace(/\s*\|\s*/g,' ')),named=rows.length>1&&rows.every(r=>/^[^·→\n]{2,24} · /.test(r)),bare=s=>s.replace(/\{[a-z]+:([^}]+)\}/g,'$1');
      for(const r of rows){
        const [top,...under]=r.split('\n'),i=named?top.indexOf(' · '):-1;
        line((i>0?'<em>'+ink(top.slice(0,i))+'</em><span>'+ink(top.slice(i+3))+'</span>':'<span>'+ink(top)+'</span>')+(under.length?'<small>'+ink(under.join(' '))+'</small>':''),bare(r),i>0?'named':'');
      }
    }
    slide.append(grid);return [slide];
  }
  // Letters as large as the board allows, never smaller than one can read on a phone.
  function fit(){
    for(const grid of place.querySelectorAll('.rows,.slideText strong')){
      const most=grid.matches('.rows')?(shown.length>1?27:34):(shown.length>1?26:38);let size=most;
      grid.style.fontSize=size+'px';
      const wide=()=>grid.scrollWidth>grid.clientWidth+1||grid.matches('.rows')&&[...grid.children].some(r=>r.scrollWidth>r.clientWidth+1),
        lines=()=>grid.matches('.rows')?[...grid.children].some(r=>r.offsetHeight>size*2.1+22):grid.offsetHeight>size*2.5;
      // One line per row if the letters stay large enough, otherwise two.
      const tall=()=>grid.matches('.rows')&&[...grid.children].some(r=>!r.querySelector('small')&&r.offsetHeight>size*2.3);
      while(size>20&&tall()){size-=1;grid.style.fontSize=size+'px'}
      if(tall()){size=Math.min(most,26);grid.style.fontSize=size+'px'}
      while(size>17&&(wide()||lines())){size-=1;grid.style.fontSize=size+'px'}
    }
    const room=Math.min(innerHeight*(innerWidth<1060?.5:.72),innerWidth<1060?430:640);
    for(const grid of place.querySelectorAll('.rows'))for(let size=parseFloat(grid.style.fontSize);size>16&&place.offsetHeight>room;){size-=1;grid.style.fontSize=size+'px'}
  }
  function show(keys){
    const list=keys.map(k=>pack.boards.get(k)).filter(b=>b&&!leaks(b.kind==='picture'?b.de:b.rows.map(r=>r.join(' ')).join('. '))).slice(0,2);
    const ids=list.map(b=>b.k);
    if(!list.length){if(shown.length||!box.hidden){hide();notify([],false)}return}
    if(ids.join()===shown.join()&&!box.hidden)return;
    // The lesson itself shows this very picture: a second one in front of it would only hide it.
    if(list.length===1&&list[0].kind==='picture'&&onPage(list[0].de)){hide();notify(ids,false);return}
    parts=[];strip.hidden=true;strip.textContent='';shown=ids;
    const drawn=list.map(b=>b.kind==='picture'?picture(b):table(b));
    place.replaceChildren(...drawn.map(d=>d[0]));
    place.className='slides'+(list.length>1?' two':'')+(list.length>1&&list.some(b=>b.kind!=='picture')?' mixed':'');
    open();for(const d of drawn)d[1]?.();
    notify(ids,false);
  }
  // The German Liv is saying right now. A word that fits half the board points at nothing.
  function say(text){
    for(const p of parts)p.node.classList.remove('now');
    const w=flat(text);if(!w.trim())return;
    let hits=box.hidden?[]:parts.filter(p=>p.words.includes(w)||w.includes(p.words)&&p.words.trim().includes(' '));
    const full=hits.filter(p=>p.words===w);if(full.length)hits=full;
    if(hits.length&&hits.length<=2&&hits.length<Math.max(2,parts.length)||hits.length===1)for(const p of hits)p.node.classList.add('now');
    if(!hits.length&&w.trim().includes(' ')&&!leaks(text)){strip.textContent=text;strip.hidden=false;box.classList.toggle('alone',!shown.length);if(box.hidden)open()}
    else if(hits.length){strip.hidden=true;box.classList.remove('alone')}
  }
  // A new answer begins: words that stood alone go away, boards stay until Liv decides.
  function turn(){if(!shown.length)hide();else{strip.hidden=true;for(const p of parts)p.node.classList.remove('now')}}
  addEventListener('resize',()=>{if(!box.hidden)fit()});
  return {show,say,turn,hide,get keys(){return shown}};
}
