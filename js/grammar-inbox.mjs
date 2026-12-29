// Founder view. Report fields are untrusted and are always rendered as text.
export function mountGrammarInbox(root,{endpoint,token,T}){
  const d=root.ownerDocument;
  function add(parent,tag,text){
    const el=d.createElement(tag);el.textContent=text;parent.append(el);return el;
  }
  const details=add(root,'details','');
  add(details,'summary',T('Feedback on grammar explanations','Feedback zu den Grammatikerklärungen'));
  const reports=add(details,'div',''),status=add(details,'p',''),button=add(details,'button','');
  button.className='btn';
  let before;
  async function load(){
    if(button.disabled)return;
    button.disabled=true;
    status.textContent=T('Loading…','Wird geladen…');
    try{
      const suffix=before?'?before='+before:'';
      const res=await fetch(endpoint.replace(/\/$/,'')+'/grammar-feedback/owner'+suffix,
        {headers:{Authorization:'Bearer '+await token()},cache:'no-store',redirect:'error'});
      if(!res.ok)throw Error('reports');
      const {items,more}=await res.json();
      if(!before)reports.replaceChildren();
      for(const {id,created,topic,context:c,note} of items){
        const row=add(reports,'article','');
        row.style.overflowWrap='anywhere';
        add(row,'h3',c.level+' · '+c.number+' · '+c.chapter);
        add(row,'p','Verstehen · '+c.title+' · #'+(c.index+1)+' · '+c.label+' · '+c.tab);
        add(row,'blockquote',c.caption);
        add(row,'p',c.part+' · '+c.selection);
        add(row,'strong',({scene:T('Image','Bild'),words:T('Rule','Regel'),tech:T('Controls','Bedienung')})[topic]);
        add(row,'p',note);
        add(row,'p',c.opened+' → '+created+' · '+c.lang+' · '+c.render+' · '+c.build);
        add(row,'a',T('Open chapter','Kapitel öffnen')+' #'+c.n).href='#/g/'+c.n+'/grs-v';
        add(row,'hr','');before=id;
      }
      status.textContent=reports.children.length?'':T('No reports yet.','Noch keine Rückmeldungen.');
      if(!more)before=null;
    }catch{status.textContent=T('Could not load feedback.','Feedback konnte nicht geladen werden.');}
    finally{
      button.textContent=before?T('Older reports','Ältere Rückmeldungen'):T('Reload','Neu laden');
      button.disabled=false;
    }
  }
  button.onclick=load;
  details.ontoggle=()=>{if(details.open&&!reports.children.length)load();};
}
