const messages={
  open:['Feedback zu diesem Beispiel','Feedback on this example','Avis sur cet exemple','Maoni kuhusu mfano huu'],
  scene:['Bild oder Bewegung','Illustration or movement','Image ou mouvement','Picha au mwendo'],
  words:['Satz oder Regel','Sentence or rule','Phrase ou règle','Sentensi au kanuni'],
  tech:['Bedienung','Controls','Commandes','Vidhibiti'],
  type:['Thema','Topic','Sujet','Mada'],
  ask:['Was fällt dir auf? Bitte keine persönlichen Daten.','What did you notice? Please leave out personal information.','Que remarques-tu ? Sans données personnelles.','Umegundua nini? Usiandike taarifa binafsi.'],
  close:['Abbrechen','Cancel','Annuler','Ghairi'],
  send:['Senden','Send','Envoyer','Tuma'],
  save:['Vorschau speichern','Save preview','Enregistrer un aperçu','Hifadhi hakikisho'],
  sent:['Danke, dein Feedback ist eingegangen.','Thanks, your feedback was received.','Merci, ton avis a été reçu.','Asante, tumepokea maoni yako.'],
  local:['Vorschau · Nur auf diesem Gerät gespeichert.','Preview · Saved on this device only.','Aperçu · Enregistré sur cet appareil uniquement.','Hakikisho · Imehifadhiwa kwenye kifaa hiki tu.'],
  view:['Gespeicherte Vorschau ansehen','See saved preview','Voir l’aperçu enregistré','Tazama hakikisho'],
  fail:['Speichern fehlgeschlagen. Versuche es erneut.','Could not save. Please try again.','Échec de l’enregistrement. Réessaie.','Haikuhifadhiwa. Jaribu tena.']
};
export function capture(host,{lang,number,chapter,build}){
  const {n,level,title,index,label,view,first,second,part,caption,render,selection}=host.explanationContext();
  return {n,level,number,chapter,title,index,label,view,part,caption,render,selection,lang,build,
    tab:[first,second,'Vergleich'][view]||label,opened:new Date().toISOString()};
}
export function attach(host,info,config){
  const d=host.ownerDocument;
  const local=config.readOnly||!config.workerUrl;
  const t=k=>messages[k][Math.max(0,['de','en','fr','sw'].indexOf(info.lang))];
  const box=d.createElement('div');box.className='lv-note';
  box.innerHTML=`<button class="lv-report" type="button" aria-expanded="false">✎ ${t('open')}</button>
   <form hidden>
     <b lang="de"></b>
     <label>${t('type')}<select>${['scene','words','tech'].map(k=>'<option value="'+k+'">'+t(k)+'</option>').join('')}</select></label>
     <label>${t('ask')}<textarea rows="3" maxlength="1200" required></textarea></label>
     <div><button type="submit">${t(local?'save':'send')}</button> <button type="button">${t('close')}</button></div>
   </form><div role="status"></div><details hidden><summary>${t('view')}</summary><div></div></details>`;
  host.append(box);
  const find=s=>box.querySelector(s),open=find('button'),form=find('form'),note=find('textarea'),receipt=find('details'),status=find('[role=status]');
  let source;
  const describe=s=>[s.level+' · '+s.number+' · '+s.chapter,'Verstehen · '+s.title,'#'+(s.index+1)+' · '+s.tab,s.caption].join(' · ');
  function close(){
    form.hidden=true;open.hidden=false;open.setAttribute('aria-expanded','false');
    form.reset();open.focus({preventScroll:true});
  }
  open.onclick=()=>{
    source=capture(host,info);
    find('form b').textContent=describe(source);
    open.hidden=true;form.hidden=false;open.setAttribute('aria-expanded','true');
    status.textContent='';receipt.hidden=true;find('select').focus({preventScroll:true});
  };
  find('form [type=button]').onclick=close;
  form.onsubmit=async e=>{
    e.preventDefault();
    const button=find('[type=submit]'),cancel=find('form [type=button]');
    if(button.disabled||!note.value.trim()){note.focus();return;}
    button.disabled=cancel.disabled=note.disabled=find('select').disabled=true;
    const body={...source,topic:find('select').value,note:note.value.trim()};
    try{
      if(local){
        const store=d.defaultView.localStorage;
        const previous=JSON.parse(store.getItem('grammar.preview.notes')||'[]');
        store.setItem('grammar.preview.notes',JSON.stringify([body,...previous].slice(0,30)));
        find('details div').textContent=[describe(body),body.part,body.selection,body.render,body.opened,body.note].join('\n');
        receipt.hidden=false;
      }else{
        const response=await fetch(config.workerUrl.replace(/\/$/,'')+'/grammar-feedback',{
          method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(12000)
        });
        if(!response.ok||!(await response.json()).saved)throw Error('save');
      }
      close();status.textContent=t(local?'local':'sent');
    }catch{status.textContent=t('fail');}
    finally{button.disabled=cancel.disabled=note.disabled=find('select').disabled=false;}
  };
}
