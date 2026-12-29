// A1, lesson 1. Enhance only the explanation and examples. The lesson supplies
// the translated notes, examples and reference tables. No exercise state here.
const copy = {
  swap: ['Rollen wechseln', 'Swap roles', 'Changer de rôle', 'Badili nafasi'],
  choose: ['Wer spricht? Tippe auf eine Person.', 'Who’s speaking? Tap a person.', 'Qui parle ? Choisis une personne.', 'Nani anazungumza? Gusa mtu.'],
  expl: ['Die drei Rollen erklärt', 'The three roles explained', 'Les trois rôles en détail', 'Maelezo ya nafasi tatu'],
  more: ['Weitere Beispiele', 'More examples', 'Autres exemples', 'Mifano zaidi'],
  table: ['Zur Tabelle', 'See the table', 'Voir le tableau', 'Angalia jedwali'],
  who: ['Mit wem sprichst du?', 'Who are you talking to?', 'À qui parles-tu ?', 'Unazungumza na nani?'],
  group: ['Wer lernt zusammen? Wähle eine oder mehrere Personen.', 'Who’s studying together? Choose one or more people.', 'Qui étudie ensemble ? Choisis une ou plusieurs personnes.', 'Nani anasoma pamoja? Chagua mtu mmoja au zaidi.'],
  things: ['Welches Pronomen passt? Tippe auf ein Bild und wähle aus.', 'Which pronoun fits? Tap a picture and choose.', 'Quel pronom convient ? Choisis une image puis un pronom.', 'Kiwakilishi gani kinafaa? Gusa picha kisha uchague.'],
  article: ['Schau auf den Artikel', 'Look at the article', 'Regarde l’article', 'Angalia kibainishi'],
  plural: ['Plural', 'Plural', 'Pluriel', 'Wingi'],
  correct: ['Richtig!', 'Correct!', 'Bravo !', 'Sahihi!'],
  next: ['Weiter', 'Next', 'Suivant', 'Endelea'],
  with: ['Mit jemandem sprechen', 'Talking to someone', 'Parler à quelqu’un', 'Kuzungumza na mtu'],
  about: ['Über jemanden sprechen', 'Talking about someone', 'Parler de quelqu’un', 'Kuzungumza kuhusu mtu'],
  one: ['Eine Person', 'One person', 'Une personne', 'Mtu mmoja'],
  many: ['Mehrere Personen', 'Several people', 'Plusieurs personnes', 'Watu kadhaa'],
  hide: ['Pronomen verdecken', 'Hide pronouns', 'Cacher les pronoms', 'Ficha viwakilishi'],
  show: ['Alle anzeigen', 'Show all', 'Tout afficher', 'Onyesha vyote'],
  reveal: ['Pronomen aufdecken', 'Reveal the pronoun', 'Afficher le pronom', 'Onyesha kiwakilishi'],
  gaps: ['Ergänze das Pronomen im Kopf. Tippe auf die Lücke zum Vergleichen.', 'Think of the missing pronoun. Tap the gap to check.', 'Devine le pronom puis touche le blanc pour vérifier.', 'Fikiria kiwakilishi kisha gusa nafasi ili uangalie jibu.'],
  start: ['Wer spricht? Probier es aus', 'Who’s speaking? Try it', 'Qui parle ? À toi de jouer', 'Nani anazungumza? Jaribu'],
};
const people = [
  { id: 'lena', name: 'Lena', word: 'sie', verbs: ['koche', 'kochst', 'kocht'] },
  { id: 'mia', name: 'Mia', word: 'sie', verbs: ['decke den Tisch', 'deckst den Tisch', 'deckt den Tisch'] },
  { id: 'opa', name: 'Opa', word: 'er', verbs: ['hole das Brot', 'holst das Brot', 'holt das Brot'] }
];
const forms = { ich:'lerne', du:'lernst', er:'lernt', sie:'lernt', wir:'lernen', ihr:'lernt' };
const capitalize = text => text[0].toUpperCase() + text.slice(1);

export function conversation(index) {
  return people.map((person, i) => {
    const role = (i - index + people.length) % people.length;
    const word = ['ich', 'du', person.word][role];
    return { ...person, role, word, line: capitalize(word) + ' ' + person.verbs[role] + '.' };
  });
}
export function combine(words) {
  if (words.length === 1) return words[0];
  return words.includes('ich') ? 'wir' : words.includes('du') ? 'ihr' : 'sie';
}

const glyphs = {
  'arrow-down': 'M12 4v16m-7-7 7 7 7-7',
  'arrow-right': 'M4 12h16m-7-7 7 7-7 7',
  'refresh-cw': 'M3 11a9 9 0 0 1 16-5l2 3m0-6v6h-6M21 13a9 9 0 0 1-16 5l-2-3m0 6v-6h6',
  'sound': 'M11 4 5.5 9H2v6h3.5L11 20z M15 8a6 6 0 0 1 0 8 M18 4a11 11 0 0 1 0 16'
};
const icon = name => `<svg class="lic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true"><path d="${glyphs[name]}"/></svg>`;
const pic = name => `<img alt="" src="assets/grammar/roles/${name}.webp" width="220" height="220" decoding="async" draggable="false">`;
const portrait = ids => `<span class="pp-face${ids.includes('+') ? ' pp-pair' : ''}">${ids.split('+').map(id => pic(id)).join('')}</span>`;
const buttons = (node, callback) => node.querySelectorAll('button').forEach((b,i) => { b.onclick = () => callback(i); });
function select(node, index) {
  node.querySelectorAll('button').forEach((b,i) => b.setAttribute('aria-pressed', String(index === i)));
}
function reference(box, title, contents) {
  const document = box.ownerDocument;
  const details = document.createElement('details');
  details.className = 'pp-more';
  const summary = document.createElement('summary');
  summary.textContent = title;
  details.append(summary, ...contents);
  box.append(details);
}

export function enhance(page, { lang, fmt, H, sayBtn }) {
  const document = page.ownerDocument;
  const section = page.querySelector('#grs-v');
  if (!section || section.dataset.pronouns) return;
  const panels = [...section.querySelectorAll(':scope > .gr-cream')];
  const [roles, all, single, plural, address, together, things, meanings] = panels;
  // If later editions change the lesson structure, leave the original lesson intact.
  const cards = el => [...el.querySelectorAll('.gr-cards2 .gr-c2')];
  const titles = el => cards(el).map(c => c.querySelector('.tt')?.textContent.trim()).join(' ');
  if (panels.length !== 8 || cards(roles).length !== 3 || cards(address).length !== 2 ||
      titles(single) !== 'ich du Sie er sie es' || titles(plural) !== 'wir ihr Sie sie' ||
      ![...cards(roles),...cards(address)].every(c=>c.querySelector('.tt')) ||
      ![...cards(single),...cards(plural)].every(c=>c.querySelector('.ex')) ||
      !cards(address).every(c=>c.querySelector('p:not(.ex)')) ||
      ![all,together,things,meanings].every(el => el.querySelector('.gr-tblw')) ||
      !panels.every(el => el.querySelector('h3'))) return;
  const language = ['de','en','fr','sw'].indexOf(lang);
  const t = key => copy[key][language] || copy[key][0];
  const q = (el, selector) => el.querySelector(selector);
  const prep = (el, cls, html) => {
    el.classList.add('pp', cls);
    const part = document.createElement('div');
    part.className = 'pp-interact';
    part.innerHTML = html;
    q(el, 'h3').after(part);
    return part;
  };
  const table = el => reference(el, t('table'), [q(el, '.gr-tblw')]);
  const label = (key, cls = 'pp-prompt') => `<p class="${cls}" lang="${lang}">${t(key)}</p>`;
  // Keep the existing audio and dictionary event delegation.
  function sentence(box, text, html = fmt(text)) {
    let line = q(box,'.pp-line');
    if (!line) {
      box.innerHTML = `<span class="pp-line" lang="de" aria-live="polite" aria-atomic="true"></span>${sayBtn(text)}`;
      line = q(box,'.pp-line');
      q(box,'[data-say]').innerHTML = icon('sound');
    }
    line.innerHTML = html;
    q(box,'[data-say]').dataset.say = text;
  }
  function example(box, card) {
    const line = q(card,'.ex');
    if (line) sentence(box, line.textContent.trim(), line.innerHTML);
  }

  section.dataset.pronouns = '1';
  const intro = q(page, '.gr-hero .gr-intro');
  if (intro) intro.insertAdjacentHTML('afterend', `<a class="pp-start" href="#grs-v" data-jump>
    <span>${people.map(p => pic(p.id)).join('')}</span><b lang="${lang}">${t('start')}</b>${icon('arrow-down')}</a>`);
  q(page,'.pp-start')?.addEventListener('click', () => section.classList.remove('closed'));

  // The people stay in place. Their words and grammatical roles change together.
  const roleCards = cards(roles);
  const scene = prep(roles, 'pp-scene', `
    <div class="pp-cue">${label('choose')}<button class="pp-action" type="button" lang="${lang}">${icon('refresh-cw')}${t('swap')}</button></div>
    <div class="pp-quote"></div>
    <div class="pp-cast">${people.map(p => `<button type="button" class="pp-actor">
      <span class="pp-bust">${pic(p.id)}<span class="pp-name">${p.name}</span></span>
      <b></b><span class="pp-person"></span><span class="pp-question"></span>
    </button>`).join('')}</div>`);
  reference(roles, t('expl'), [q(roles,'.gr-cards2')]);
  const actors = q(scene, '.pp-cast');
  let speaker = 0;
  function speakAs(index) {
    speaker = index;
    const parts = conversation(index);
    scene.style.setProperty('--speaker', index);
    select(actors, index);
    actors.querySelectorAll('button').forEach((button, i) => {
      const {role, word} = parts[i];
      button.dataset.role = role;
      q(button,'b').textContent = word;
      q(button,'.pp-person').textContent = q(roleCards[role],'.tt').textContent;
      q(button,'.pp-person').lang = lang;
      q(button,'.pp-question').innerHTML = q(roleCards[role],'.s')?.innerHTML || '';
    });
    const byRole = parts.sort((a,b) => a.role - b.role);
    const chunks = byRole.map(({role, line, word}) =>
      `<span><strong data-role="${role}">${capitalize(word)}</strong>${fmt(line.slice(word.length))}</span>`);
    sentence(q(scene,'.pp-quote'), byRole.map(p=>p.line).join(' '), chunks.join(' '));
  }
  buttons(actors, i => i === speaker ? q(scene,'.pp-quote [data-say]').click() : speakAs(i));
  q(scene,'.pp-action').onclick = () => speakAs((speaker + 1) % people.length);
  speakAs(0);

  // A single portrait index connects the singular & plural reference to its examples.
  const sets = [single, plural].map(cards);
  const pictures = [['wanjiru','jonas','haddad','kato','lena','baby'], ['lena+jonas','mia+baby','ito','kids']];
  const deck = prep(all, 'pp-deck', `
    <div class="pp-tabs pp-numbers">${[single,plural].map(el=>`<button type="button">${q(el,'h3').innerHTML}</button>`).join('')}</div>
    <div class="pp-choices">${sets.map((set,n) => `<div class="pp-picker pp-n${n}">${set.map((card,i)=>
      `<button type="button">${portrait(pictures[n][i])}<b>${q(card,'.tt').innerHTML}</b></button>`).join('')}</div>`).join('')}</div>
    <div class="pp-description"><div><b></b><p></p></div><div class="pp-audio"></div></div>`);
  const pickers = [...deck.querySelectorAll('.pp-picker')];
  const chosen = [0,0];
  function pick(n,i) {
    chosen[n] = i;
    select(q(deck,'.pp-numbers'), n);
    pickers.forEach((row,k) => row.hidden = k !== n);
    select(pickers[n], i);
    const card = sets[n][i];
    q(deck,'.pp-description b').innerHTML = q(card,'.s')?.innerHTML || '';
    q(deck,'.pp-description p').innerHTML = q(card,'p:not(.ex)')?.innerHTML || '';
    example(q(deck,'.pp-audio'), card);
  }
  buttons(q(deck,'.pp-numbers'), n => pick(n, chosen[n]));
  pickers.forEach((row,n) => buttons(row, i => pick(n,i)));
  pick(0,0);
  single.remove(); plural.remove(); table(all);

  const contacts = [
    ['mia','Mia',0,'Kommst {e:du} auch?'],
    ['mia+jonas','Mia & Jonas',0,'Kommt {e:ihr} auch?'],
    ['berger','Herr Berger',1,'Kommen {e:Sie} auch?'],
    ['ito','Herr & Frau Ito',1,'Kommen {e:Sie} auch?']
  ];
  const register = prep(address, 'pp-register', `${label('who')}
    <div class="pp-picker">${contacts.map(([id,name])=>`<button type="button">${portrait(id)}<b>${name}</b></button>`).join('')}</div>
    <div class="pp-description"><div><b></b><p></p></div><div class="pp-audio"></div></div>`);
  const rules = cards(address);
  function ask(i) {
    select(q(register,'.pp-picker'),i);
    const [,name,rule,text]=contacts[i];
    q(register,'.pp-description b').innerHTML = q(rules[rule],'.tt').innerHTML;
    q(register,'.pp-description p').innerHTML = q(rules[rule],'p:not(.ex)').innerHTML;
    const question = name.replace(' & ',' und ') + ', ' + text[0].toLowerCase() + text.slice(1);
    sentence(q(register,'.pp-audio'), question.replace(/\{e:(\w+)\}/,'$1'), fmt(question));
  }
  buttons(q(register,'.pp-picker'),ask); ask(0);
  reference(address, t('more'), [q(address,'.gr-cards2')]);

  const students = [['lena','ich'],['mia','du'],['opa','er'],['ana','sie']];
  const group = prep(together, 'pp-group', `${label('group')}
    <div class="pp-picker">${students.map(([id,word])=>`<button type="button">${portrait(id)}<b>${word}</b><span class="pp-check" aria-hidden="true"></span></button>`).join('')}</div>
    <div class="pp-equation"><div></div><div class="pp-audio"></div></div>`);
  const picked = new Set([0,1]);
  function sum() {
    q(group,'.pp-picker').querySelectorAll('button').forEach((button,i)=>{
      button.setAttribute('aria-pressed',String(picked.has(i)));
      button.setAttribute('aria-disabled',String(picked.size===1 && picked.has(i)));
    });
    const words=students.filter((_,i)=>picked.has(i)).map(([,word])=>word);
    const result=combine(words);
    const text = capitalize(result) + ' ' + (words.length>1 && result==='sie' ? 'lernen' : forms[result]) + (words.length>1?' zusammen.':' allein.');
    q(group,'.pp-equation>div').innerHTML = `${words.join(' + ')} <span>→</span> <b>${result}</b>`;
    sentence(q(group,'.pp-audio'),text,fmt(`{e:${capitalize(result)}}${text.slice(result.length)}`));
  }
  buttons(q(group,'.pp-picker'), i=>{
    if (!picked.has(i)) picked.add(i);
    else if (picked.size>1) picked.delete(i);
    else return;
    sum();
  });
  sum(); table(together);

  // Article practice is ungraded. Keep the noun visible when giving a hint.
  const objects = [
    ['cat','die Katze','sie','Die Katze ist müde.','schläft.'],
    ['chair','der Stuhl','er','Hier ist der Stuhl.','ist aus Holz.'],
    ['bag','die Tasche','sie','Das ist die Tasche.','ist grün.'],
    ['window','das Fenster','es','Wo ist das Fenster?','ist offen.'],
    ['shoes','die Schuhe','sie','Das sind die Schuhe.','sind rot.',true],
    ['phone','das Handy','es','Hörst du das Handy?','klingelt.']
  ];
  const quiz = prep(things,'pp-things',`${label('things')}
    <div class="pp-objects">${objects.map(([id,noun])=>`<button type="button" aria-label="${noun}">${pic(id)}<span>${noun}</span></button>`).join('')}</div>
    <div class="pp-task">
      <div class="pp-tasktext"><b></b><div class="pp-audio"></div></div>
      <div class="pp-fill"><div class="pp-tabs">${['er','sie','es'].map(x=>`<button type="button">${x}</button>`).join('')}</div></div>
      <div class="pp-result"><div class="pp-hint" lang="${lang}" role="status"></div>
      <button type="button" class="pp-action pp-next" lang="${lang}" hidden>${t('next')}${icon('arrow-right')}</button></div>
    </div>`);
  const choices=q(quiz,'.pp-tabs'), next=q(quiz,'.pp-next'), hint=q(quiz,'.pp-hint');
  let current=0, attempts=0;
  function chooseObject(i) {
    current=i; attempts=0; select(q(quiz,'.pp-objects'),i);
    const [,noun,,first,last] = objects[i];
    q(quiz,'.pp-tasktext b').textContent = noun;
    choices.querySelectorAll('button').forEach(b=>{b.removeAttribute('aria-pressed'); b.removeAttribute('data-result'); b.removeAttribute('aria-disabled');});
    next.hidden=true;
    const line=q(quiz,'.pp-audio');
    sentence(line, first, `${fmt(first)} <span class="pp-gap">…</span> ${fmt(last)}`);
    hint.textContent='';
  }
  function answer(i) {
    if (!next.hidden) return;
    const [,noun,word,first,last,many]=objects[current];
    const chosen=choices.children[i], correct=chosen.textContent===word;
    select(choices, i);
    chosen.dataset.result = correct?'yes':'no';
    const article = many ? 'die ('+t('plural')+')' : noun.split(' ')[0];
    if (!correct) {
      attempts++;
      hint.textContent = t('article') + ' · ' + article + ' → ' + (attempts>1 ? word : '?');
      return;
    }
    hint.textContent = t('correct')+' '+article+' → '+word;
    const phrase = capitalize(word)+' '+last;
    sentence(q(quiz,'.pp-audio'), first+' '+phrase, fmt(first+' {e:'+capitalize(word)+'} '+last));
    choices.querySelectorAll('button').forEach(b=>b.setAttribute('aria-disabled','true'));
    next.hidden=false;
  }
  buttons(q(quiz,'.pp-objects'), chooseObject);
  buttons(choices, answer); chooseObject(0);
  next.onclick=()=>{
    chooseObject((current+1)%objects.length);
    q(quiz,'.pp-objects').children[current].focus({preventScroll:true});
  };
  table(things);

  // Each switch selects a row of the published comparison table.
  const variants=[...meanings.querySelectorAll('tbody tr')].map(row=>[...row.cells]);
  if (variants.length===4 && variants.every(row=>row.length===4)) {
    const switches=prep(meanings,'pp-contrast',`
      <div class="pp-switches">${[['about','with'],['one','many']].map(pair=>
        `<div class="pp-tabs" lang="${lang}">${pair.map(key=>`<button type="button">${t(key)}</button>`).join('')}</div>`).join('')}</div>
      <div class="pp-reading"><div class="pp-identity"></div><div><div class="pp-audio"></div><p></p></div></div>`);
    const modes=[...switches.querySelectorAll('.pp-tabs')], active=[0,0];
    function contrast() {
      modes.forEach((m,i)=>select(m,active[i]));
      const [direct,many]=active;
      const [word,meaning,verb]=variants[2*direct+many];
      const name=many?'Herr und Frau Ruiz':'Frau Ruiz';
      const line=direct ? name+', wo wohnen {e:Sie}?' :
        (many?'Da sind ':'Da ist ')+name+'. Wo '+(many?'wohnen':'wohnt')+' {e:sie}?';
      q(switches,'.pp-identity').innerHTML=portrait(many?'ruiz+tom':'ruiz');
      q(switches,'.pp-reading p').innerHTML=`<b>${H(word.textContent)}</b> · ${meaning.innerHTML} · ${verb.innerHTML}`;
      sentence(q(switches,'.pp-audio'),line.replace(/\{e:(\w+)\}/,'$1'),fmt(line));
    }
    modes.forEach((m,i)=>buttons(m,j=>{active[i]=j;contrast();}));
    contrast(); table(meanings);
  }

  const notes=section.querySelectorAll(':scope > .gr-note');
  if (notes.length===2) {
    const names=document.createElement('div');
    names.className='pp pp-names';
    names.innerHTML=`${portrait('mia')}<div><div class="pp-tabs"><button type="button">das Mädchen</button><button type="button">Mia</button></div><div class="pp-audio"></div></div>`;
    notes[0].before(names);
    const nameTabs=q(names,'.pp-tabs');
    function changeName(i) {
      select(nameTabs,i);
      const who=i?'Mia':'Das Mädchen', w=i?'Sie':'Es';
      sentence(q(names,'.pp-audio'),who+' malt. '+w+' malt ein Haus.',fmt(who+' malt. {e:'+w+'} malt ein Haus.'));
    }
    buttons(nameTabs,changeName); changeName(0);
  }

  // Optional recall mode preserves the original examples, audio and lookup targets.
  const examples=q(page,'#grs-b .gr-exs');
  if (examples) {
    const original = [...examples.querySelectorAll('li .s .cs.e')].filter(el=>/^(ich|du|sie|er|es|wir|ihr)$/i.test(el.textContent));
    if (original.length) {
      const bar = document.createElement('div');
      bar.className='pp pp-recall';
      bar.innerHTML=`<button class="pp-action" lang="${lang}" aria-pressed="false" type="button">${t('hide')}</button><span lang="${lang}" hidden>${t('gaps')}</span>`;
      examples.before(bar);
      const toggle=q(bar,'button'), instruction=q(bar,'span');
      const pairs=original.map(el=>{
        const blank=document.createElement('button');
        blank.type='button'; blank.className='pp-blank'; blank.textContent='…';
        blank.setAttribute('aria-label',t('reveal'));
        blank.onclick=()=>{
          blank.replaceWith(el);
          const target=el.closest('li').querySelector('.pp-blank, .gr-say');
          target?.focus({preventScroll:true});
          if (!q(examples,'.pp-blank')) mask(false);
        };
        return {el,blank};
      });
      function mask(on) {
        toggle.setAttribute('aria-pressed',String(on));
        toggle.textContent=t(on?'show':'hide');instruction.hidden=!on;
        pairs.forEach(({el,blank})=>on ? el.replaceWith(blank) : blank.replaceWith(el));
      }
      toggle.onclick=()=>mask(toggle.getAttribute('aria-pressed')!=='true');
      const images=['kato','achieng','brother','lena+jonas','kids','okoro','phone','bananas'];
      const list=[...examples.querySelectorAll('li')];
      if(list.length===images.length) list.forEach((li,i)=>{
        li.insertAdjacentHTML('afterbegin',`<span class="pp-mini">${portrait(images[i])}</span>`);
      });
    }
  }
  examples?.querySelectorAll('.gr-say i[data-lucide="volume-2"]').forEach(el => el.outerHTML = icon('sound'));
}
