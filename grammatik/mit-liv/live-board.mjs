export function teachingBoard(shell,el,button,notify,available){
  const box=el('section',null,'lessonBoard');
  box.setAttribute('aria-label','Liv’s examples');
  const top=el('div',null,'boardTop');
  const title=el('strong','Look with Liv');
  const close=button('Back to lesson',()=>{hide();notify('',true)},'boardBack');
  top.append(title,close);
  const cards=el('div',null,'frames');
  cards.setAttribute('aria-live','polite');
  box.append(top,cards);
  box.hidden=true;
  shell.querySelector('.stage').after(box);
  let keys=[],turn=-1;
  function hide(){
    turn=-1;
    box.hidden=true;shell.classList.remove('showing');
    cards.replaceChildren();keys=[];
  }
  function card(id){
    const [i,line,shot,example,meaning,label]=available.get(id);
    const tile=el('article',null,'boardTile');
    tile.dataset.scene=id;
    const meta=el('div',null,'tileMeta');
    const frame=el('div',null,'framePicture');
    let sec=line;
    if(typeof shot==='string'){
      const canvas=el('canvas');canvas.width=1040;canvas.height=585;
      canvas.setAttribute('role','img');canvas.setAttribute('aria-label',LivStage.words(shot));
      frame.append(canvas);LivStep.picture(canvas,shot,{hold:1.35});
    }else if(i){
      const cue=CLIPS[i].lines.find(x=>x.id===line);
      const [offset,pose,heading]=shots[line][shot];
      const end=shots[line][shot+1]?.[0]??(cue.end-cue.start);
      sec=cue.start+Math.min(offset+.5,(offset+end)/2);
      let begin=shot;
      while(begin&&shots[line][begin-1][1]===pose)begin--;
      const canvas=el('canvas');canvas.width=1040;canvas.height=585;
      canvas.setAttribute('role','img');canvas.setAttribute('aria-label',label);
      frame.append(canvas);
      Stage.still(canvas,pose,sec-cue.start-shots[line][begin][0],heading);
    }else{
      const still=el('video');still.muted=true;still.playsInline=true;
      still.preload='auto';still.poster=CLIPS[0].poster;
      still.setAttribute('aria-label',label);
      still.onloadedmetadata=()=>{still.currentTime=sec};
      still.src=CLIPS[0].src;
      frame.append(still);
    }
    if(typeof shot==='string')meta.append(el('span',i?'Scene '+i:'Example'));
    else meta.append(el('span',i===0?'Welcome':CLIPS[i].bonus?'Challenge':'Clip '+i),el('span',fmt(sec)));
    const de=el('strong',example);de.lang='de';
    tile.append(meta,frame,el('small',label),de,el('span',meaning));
    return tile;
  }
  function present(id,reply){
    if(!available.has(id))return;
    if(reply!==turn){
      turn=reply;keys=[];cards.replaceChildren();
    }
    if(!keys.length)cards.replaceChildren();
    if(!keys.includes(id)){
      if(keys.length===2){cards.firstElementChild.remove();keys.shift()}
      keys.push(id);cards.append(card(id));
    }
    for(const node of cards.children)node.classList.toggle('current',node.dataset.scene===id);
    title.textContent=keys.length===1?'Look with Liv':'Spot the difference';
    close.textContent=video?'Back to clip':'Back to lesson';
    box.hidden=false;shell.classList.add('showing');
    notify(keys.join(' / '),false);
  }
  // Only when this reply has no picture: a picture always says more.
  function words(text,reply){
    if(reply===turn&&keys.length)return;
    if(reply!==turn){turn=reply;keys=[];}
    const tile=el('article',null,'boardTile words current'),de=el('strong',text);de.lang='de';tile.append(de);
    cards.replaceChildren(tile);
    title.textContent='Look with Liv';close.textContent=video?'Back to clip':'Back to lesson';
    box.hidden=false;shell.classList.add('showing');notify('',false);
  }
  return {present,words,hide};
}
