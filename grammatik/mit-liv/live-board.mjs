// One slide at a time, large: the picture of the sentence Liv is explaining right now.
export function teachingBoard(shell,el,button,notify,available,onPage=()=>false){
  const box=el('section',null,'lessonBoard');
  box.setAttribute('aria-label','Liv’s example');box.setAttribute('aria-live','polite');box.hidden=true;
  const close=button('×',()=>{hide();notify('',true)},'boardBack');
  close.setAttribute('aria-label','Close the picture');close.title='Close the picture';
  const place=el('div',null,'slide');
  box.append(place,close);
  shell.querySelector('.stage').after(box);
  let shown='',line='',turn=-1,pictured=false;
  function hide(){shown=line='';turn=-1;pictured=false;box.hidden=true;shell.classList.remove('showing');place.replaceChildren()}
  function draw(id){
    const [i,cue,shot,,,label]=available.get(id),frame=el('div',null,'framePicture');
    if(!i&&typeof shot!=='string'){
      const still=el('video');still.muted=true;still.playsInline=true;still.preload='auto';still.poster=CLIPS[0].poster;
      still.setAttribute('aria-label',label);still.onloadedmetadata=()=>{still.currentTime=cue};still.src=CLIPS[0].src;
      frame.append(still);return frame;
    }
    const canvas=el('canvas');canvas.width=1040;canvas.height=585;canvas.setAttribute('role','img');
    if(typeof shot==='string'){canvas.setAttribute('aria-label',LivStage.words(shot).join(', '));frame.append(canvas);LivStep.picture(canvas,shot,{hold:1.35});return frame}
    const [,pose,heading]=shots[cue][shot],start=shots[cue][shot][0],to=CLIPS[i].lines.find(x=>x.id===cue);
    const end=shots[cue][shot+1]?.[0]??(to.end-to.start);let begin=shot;
    while(begin&&shots[cue][begin-1][1]===pose)begin--;
    canvas.setAttribute('aria-label',label);frame.append(canvas);
    Stage.still(canvas,pose,Math.min(start+.5,(start+end)/2)-shots[cue][begin][0],heading);
    return frame;
  }
  function open(...parts){place.replaceChildren(...parts);box.classList.toggle('words',parts.length===1);box.hidden=false;shell.classList.add('showing')}
  const german=text=>{const de=el('strong',text);de.lang='de';return de};
  function present(id,reply){
    if(!available.has(id))return;
    const [,,,de,en]=available.get(id);
    // The lesson itself shows this very picture: a second one in front of it would only hide it.
    if(onPage(de)){hide();turn=reply;pictured=true;line=de;notify(id,false);return}
    turn=reply;pictured=true;
    if(id===shown)return;
    shown=id;line=de;
    const text=el('div',null,'slideText');text.append(german(de),el('span',en));
    open(draw(id),text);notify(id,false);
  }
  // German without a picture of its own. The picture of this reply stays, and so does one that already has these words.
  function words(text,reply){
    const flat=s=>' '+(s.toLowerCase().match(/\p{L}+/gu)||[]).join(' ')+' ';
    if(line&&flat(line).includes(flat(text))||reply===turn&&(pictured||!/\S\s+\S/.test(text)))return;
    turn=reply;pictured=false;shown='';line=text;
    const de=el('div',null,'slideText');de.append(german(text));open(de);notify('',false);
  }
  return {present,words,hide};
}
