// Founder view. Report fields are untrusted and are always rendered as text.
// Two kinds of report: on any part of the course (context.v 2, grammatik/feedback.mjs) and on an explanation example.
const REASONS={hard:['Hard to understand','Schwer zu verstehen'],mistake:['Mistake','Fehler'],sound:['Sound','Ton'],
  picture:['Picture or film','Bild oder Film'],broken:['Broken','Geht nicht'],good:['Likes it','Gefällt']};
const AREAS={course:['A1 course','A1-Kurs'],page:['Chapter page','Kapitelseite'],film:['Film','Film'],preview3d:['3D preview','3D-Vorschau'],
  explain:['Explanation','Erklärung'],examples:['Examples','Beispiele'],practice:['Practice','Üben'],exercise:['Exercise','Übung'],
  speak:['Speaking','Sprechen'],words:['Word list','Wortliste'],cards:['Flashcards','Lernkarten'],lesson:['Lesson with Liv','Lektion mit Liv'],game:['Game','Spiel']};

// The link that reopens the place a report came from, built only from checked parts of it.
export function spotLink(c){
  if(c.v!==2)return Number.isInteger(c.n)?'#/g/'+c.n+'/grs-v':'';
  if(c.area==='course')return '#/g';
  if(!Number.isInteger(c.n)||c.n<1)return '';
  const base=(c.n>=201&&c.n<300?'#/v/':'#/g/')+c.n, spot=/^[\w.-]{1,80}$/.test(c.spot)?c.spot:'';
  if(c.area==='lesson')return (spot?'?spot='+spot:'')+base+'/liv';
  if(c.area==='preview3d')return (spot?'?spot='+spot:'')+base;
  return /^(grs-[a-z]|ue-[\w-]{1,40})$/.test(spot)?base+'/'+spot:base;
}
export function mountGrammarInbox(root,{endpoint,token,T}){
  const d=root.ownerDocument;
  function add(parent,tag,text){
    const el=d.createElement(tag);el.textContent=text;parent.append(el);return el;
  }
  const details=add(root,'details','');
  add(details,'summary',T('Learner feedback on the course','Feedback der Lernenden zum Kurs'));
  const filter=add(details,'select','');filter.className='input';
  filter.setAttribute('aria-label',T('Filter by chapter','Nach Kapitel filtern'));
  const reports=add(details,'div',''),status=add(details,'p',''),row=add(details,'div','');
  row.className='row';
  const button=add(row,'button','');
  button.className='btn';
  const download=add(row,'button',T('Download shown reports (JSON)','Angezeigte Rückmeldungen laden (JSON)'));
  download.className='btn';
  let before,all=[];
  const chapterKey=c=>c.level+' · '+(c.number?(c.n>200?T('Vocabulary ','Wortschatz ')+c.number:c.number)+' · ':'')+c.chapter;
  function show(){
    const chosen=filter.value;
    for(const article of reports.children)article.hidden=Boolean(chosen)&&article.dataset.chapter!==chosen;
    const keys=[...new Set(all.map(x=>chapterKey(x.context)))];
    filter.replaceChildren(...[['',T('All chapters','Alle Kapitel')],...keys.map(k=>[k,k])].map(([value,text])=>{
      const option=d.createElement('option');option.value=value;option.textContent=text;option.selected=value===chosen;return option;
    }));
    filter.hidden=download.hidden=!all.length;
  }
  filter.onchange=show;
  download.onclick=()=>{
    const chosen=filter.value,items=all.filter(x=>!chosen||chapterKey(x.context)===chosen)
      .map(x=>({...x,link:spotLink(x.context)?'https://deutschklinik.com/'+spotLink(x.context):''}));
    const a=d.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(items,null,2)],{type:'application/json'}));
    a.href=url;a.download='deutschklinik-course-feedback.json';details.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  function spotReport(article,{created,note},c){
    add(article,'h3',chapterKey(c));
    add(article,'p',[AREAS[c.area]?T(...AREAS[c.area]):c.area,c.section,c.item,c.label].filter((x,i,list)=>x&&list.indexOf(x)===i).join(' · '));
    if(c.text)add(article,'blockquote',c.text);
    const opinion=[c.rating?'★'.repeat(c.rating)+'☆'.repeat(5-c.rating):'',...c.reasons.map(k=>REASONS[k]?T(...REASONS[k]):k)].filter(Boolean).join(' · ');
    if(opinion)add(article,'strong',opinion);
    if(note)add(article,'p',note).style.whiteSpace='pre-wrap';
    const seconds=c.time==null?null:Math.floor(c.time/1000);
    add(article,'p',[created,seconds==null?'':T('film time ','Filmzeit ')+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'),c.lang,c.version,c.device,c.build].filter(Boolean).join(' · '));
  }
  function exampleReport(article,{created,topic,note},c){
    add(article,'h3',chapterKey(c));
    add(article,'p','Verstehen · '+c.title+' · #'+(c.index+1)+' · '+c.label+' · '+c.tab);
    add(article,'blockquote',c.caption);
    add(article,'p',c.part+' · '+c.selection);
    add(article,'strong',({scene:T('Image','Bild'),words:T('Rule','Regel'),tech:T('Controls','Bedienung')})[topic]);
    add(article,'p',note);
    add(article,'p',c.opened+' → '+created+' · '+c.lang+' · '+c.render+' · '+c.build);
  }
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
      if(!before){reports.replaceChildren();all=[];}
      for(const item of items){
        const c=item.context,article=add(reports,'article','');
        article.style.overflowWrap='anywhere';
        article.dataset.chapter=chapterKey(c);
        (c.v===2?spotReport:exampleReport)(article,item,c);
        const href=spotLink(c);
        if(href){
          const a=add(article,'a',c.v===2?T('Open this spot','Diese Stelle öffnen'):T('Open chapter','Kapitel öffnen')+' #'+c.n);
          a.href=href;a.target='_blank';a.rel='noopener';
        }
        add(article,'hr','');all.push(item);before=item.id;
      }
      show();
      status.textContent=reports.children.length?'':T('No reports yet.','Noch keine Rückmeldungen.');
      if(!more)before=null;
    }catch{status.textContent=T('Could not load feedback.','Feedback konnte nicht geladen werden.');}
    finally{
      button.textContent=before?T('Older reports','Ältere Rückmeldungen'):T('Reload','Neu laden');
      button.disabled=false;
    }
  }
  filter.hidden=download.hidden=true;
  button.onclick=load;
  details.ontoggle=()=>{if(details.open&&!reports.children.length)load();};
}
