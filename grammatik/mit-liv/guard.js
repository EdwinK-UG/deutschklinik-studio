// Does a text give away the answer of an open exercise? Used by the page and by a tutor service.
// The secret {answers, sentences} is only for this check. Never hand it to a model.
(root=>{
  const words=s=>String(s??'').replace(/[*_{}[\]|]/g,' ').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
  const places=(all,part)=>part.length?all.flatMap((_,i)=>part.every((w,k)=>all[i+k]===w)?[i]:[]):[];
  const POINTERS=new Set(('answer answers correct right choose pick tap take select type write fill put gap blank goes belongs fits solution need '+
    'antwort lösung richtig richtige wähle nimm tippe schreib lücke passt').split(' '));
  const CASES=[['nominativ','nominative','subject','subjekt'],['akkusativ','accusative'],['dativ','dative']];
  const LIST=/\p{L}+(?:, \p{L}+)+,? (?:or|oder) \p{L}+/gu;
  function leaks(text,secret){
    if(!secret)return false;
    const all=words(text);
    // Marked words and their case: the pair is the answer, not the name of a case. Naming two cases asks, it does not tell.
    for(const part of secret.pairs?String(text).split(/(?<=[.!?;])\s+/):[]){
      const said=words(part),named=CASES.filter(c=>c.some(x=>said.includes(x)));
      if(named.length===1&&secret.pairs.some(([w,name])=>named[0].includes(name.toLowerCase())&&places(said,words(w)).length))return true;
    }
    if((secret.sentences||[]).some(s=>words(s).length>1&&places(all,words(s)).length))return true;
    // naming every choice ("er, sie or es") gives nothing away
    const rest=words(String(text).replace(/\*/g,'').replace(LIST,' … '));
    return (secret.answers||[]).some(a=>{
      const w=words(a);
      if(w.length>2||all.length<=w.length+2)return places(all,w).length>0;
      return places(rest,w).some(i=>rest.slice(Math.max(0,i-5),i).concat(rest.slice(i+w.length,i+w.length+4)).some(x=>POINTERS.has(x)));
    });
  }
  // The solved line and every pair of neighbouring words that contains the answer.
  function secretOf(line,answers){
    const sentences=[];let k=0;
    const parts=String(line).split('___');
    const full=parts.reduce((t,p)=>t+(answers[k++]??'')+p);
    parts.slice(0,-1).forEach((before,i)=>{
      const b=words(before).at(-1),a=words(parts[i+1])[0];
      if(b&&!/[.!?–)]\s*$/.test(before))sentences.push(b+' '+answers[i]);
      if(a&&!/^\s*[.!?–(]/.test(parts[i+1]))sentences.push(answers[i]+' '+a);
      sentences.push((before.split(/[.!?–)]\s/).at(-1)+answers[i]+parts[i+1].split(/[.!?–(]/)[0]).trim());
    });
    if(parts.length<2)sentences.push(full);
    return {answers:[...new Set(answers.filter(Boolean))],sentences:[...new Set(sentences.filter(s=>words(s).length>1))]};
  }
  const api={words,leaks,secretOf};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.LivGuard=api;
})(typeof window==='object'?window:globalThis);
