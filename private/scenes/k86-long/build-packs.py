from pathlib import Path
import re,json
root=Path('.local/scenes')
def dump(x):return json.dumps(x,ensure_ascii=False,indent=2)
hang=[['Wir','{v:pflanzen}','im April die Erdbeeren','{t:ein}'],['Heute','{v:schneidet}','Lena die Hecke',''],['Weil es gleich regnet,','{v:holen}','wir die Wäsche','{t:rein}'],['Leider','{v:hat}','er sich wieder','{t:verspätet}'],['am Montag','{v:bringe}','ich den Kuchen','{t:mit}'],['','{v:Hast}','du die Wäscheklammern schon','{t:weggeräumt}'],['Ich','{v:habe}','die Tomaten schon','{t:gegossen}'],['','{v:Mach}','bitte das Tor','{t:zu}'],['Der Kürbis','{v:ist}','dieses Jahr viel größer','{t:geworden}'],['nach dem Mittagessen','{v:kann}','ich die Wäsche','{t:abnehmen}']]
for lang in ['de','en']:
 en=lang=='en';md=Path(f'.local/films-b2c1/{lang}/k86.md').read_text();acts=re.findall(r'^## \d+ · (.+)$',md,re.M)
 cue={
 'e02':['Schau dir','Ein Teil','der andere','Dazwischen'] if not en else ['Look','one part','the other','Everything else'],
 'e05':['Position 2'] if not en else ['position two'], 'e06':['Ende'] if not en else ['end'],
 'e08':['trennbaren','Vorsilbe'] if not en else ['separable','prefix'],
 'e12':['Futur','Gewächshaus'] if not en else ['future','Gewächshaus'],
 'e13':['Fragewort'] if not en else ['question word'], 'e14':['Springt','direkt'] if not en else ['jumps in','right behind'],
 'e17':['direkt mit dem Verb'] if not en else ['straight with the verb'],
 'e18':['Was vorn steht'] if not en else ['What comes first'],
 'e19':['kein Komma','Ein Komma steht'] if not en else ['no comma','A comma only'],
 'e20':['zählen nicht mit','wieder bei Position 1'] if not en else ["don't count",'again at position one'],
 'e21':['Nomen','Pronomen'] if not en else ['a noun','a pronoun'],
 'e22':['hinter'] if not en else ['after the end'],
 'e26':['nur eine Sache'] if not en else ['one thing'], 'e27':['Ende'] if not en else ['belongs at the end'],
 'e29':['Eins','Verb','Mitte','Ende','klebt'] if not en else ['Eins','Verb','Mitte','Ende','sticks'],
 'e33':['Wind','Hilfst'] if not en else ['wind','Can you']}
 # Board values are written explicitly in the generated language's script.mjs.
 boards={};strips={}
 def rows(id,title,data):
  boards[id]={'title':title,'items':[{'rows':[{'c':[label,text],**({'at':at} if at else {})} for label,text,at in data]}]}
 def chips(id,title,data):boards[id]={'title':title,'items':[{'chips':[{'t':text,**({'at':at} if at else {})}for text,at in data]}]}
 def strip(id,title,items):
  its=[]
  for k,(text,when) in enumerate(items):
   key=id+'_'+str(k);parts=text.split(' | ')
   # a v or t wagon is styled by its role, so its word carries no mark; "Ja," sits on seat 0 (it does not count)
   strips[key]=[[re.sub(r'\{[vt]:([^{}]*)\}',r'\1',p),'c' if p=='Ja,' else 'v' if '{v:'in p else 't' if '{t:'in p else 'n' if '{n:'in p else 'x','p'+str(i)]for i,p in enumerate(parts) if p]
   closed=any('{t:'in p for p in parts)   # no second verb part, no bracket
   steps=[{'at':when,'mark':'p'+str(i),**({'clamp':True}if closed else {})}for i,p in enumerate(parts)if '{v:'in p or '{t:'in p]
   its.append({'strip':key,'steps':steps})
  boards[id]={'title':title,'items':its}
 def morphboard(id,title,before,after,when):boards[id]={'title':title,'items':[{'morph':[{'t':before,'to':after,'toAt':when,'fx':'flip','stamp':'✓'}]}]}
 strip('e02','Die Satzklammer' if not en else 'Die Satzklammer · sentence bracket', [('Nachher | {v:rufe} | ich dich | {t:zurück}.',cue['e02'][1]),('Der Wind | {v:hat} | meine Socke | {t:weggeweht}.',cue['e02'][1])])
 for item in boards['e02']['items']:item['steps']=[{'at':cue['e02'][1],'mark':'p1'},{'at':cue['e02'][2],'mark':'p3'},{'at':cue['e02'][3],'clamp':True}]
 boards['e03']={'items':[{'cards':[{'pic':pic,'t':t,'at':at}for pic,t,at in [('email','Ich {v:habe} Ihre Nachricht {t:erhalten}.'+(' · I’ve received your message.' if en else ''),'E-Mail' if not en else 'email'),('fahrplan','Der Zug {v:fährt} heute später {t:ab}.'+(' · The train leaves later today.' if en else ''),'Bahnsteig' if not en else 'station'),('anrufen','{v:Kannst} du mich {t:abholen}?'+(' · Can you pick me up?' if en else ''),'Telefon' if not en else 'phone')]]}]}
 rows('e04','Warum?' if not en else 'Why?', [('✓','Nachher {v:rufe} ich dich {t:zurück}.',None),('✗','Nachher ich rufe …','Warum' if not en else 'why not')])
 chips('e05','Zwei Pfosten' if not en else 'Two posts',[('{v:Position 2}',cue['e05'][0]),('konjugiertes Verb' if not en else 'konjugiertes Verb · conjugated',None)])
 chips('e06','Das Ende' if not en else 'The end',[('{t:zweiter Verbteil}' if not en else '{t:zweiter Verbteil} · verb part',cue['e06'][0])])
 strip('e07','Ende: leer' if not en else 'Ende: leer · end empty',[('Frau Huber | {v:gießt} | morgens die Tomaten.','nur ein Verb' if not en else 'only one verb')])
 chips('e08','Was wandert ans Ende?' if not en else 'What moves to the end?',[('die Vorsilbe' if not en else 'die Vorsilbe · prefix', 'Vorsilbe' if not en else 'prefix')])
 strip('e09','der Infinitiv',[('Frau Huber | {v:geht} | nachher noch | {t:einkaufen}.','Frau Huber')])
 boards['e09']['items'].insert(0,{'rows':[{'c':['nach','Modalverben · werden · würde · gehen · lernen · bleiben'],'at':'Modalverb' if not en else 'modal verb'}]})
 rows('e10','das Partizip II',[('','Perfekt · Plusquamperfekt · Passiv','Perfekt' if not en else 'In the Perfekt'),('','Der Wind {v:hat} meine Socke {t:weggeweht}.','Socke' if not en else 'sock')])
 rows('e11','das feste Paar',[('','Rad fahren · Klavier spielen · müde sein · krank werden','zusammen' if not en else 'like two socks'),('','Lena {v:fährt} jeden Tag {t:Rad}.'+(' · Lena cycles every day.' if en else ''),'Rad' if not en else 'jeden Tag')])
 rows('e12','Futur · Konjunktiv II',[('Futur','Der Kürbis {v:wird} noch {t:wachsen}.'+(' · The pumpkin will grow.' if en else ''),'Futur' if not en else 'future'),('Konjunktiv II','Ich {v:würde} gern ein Gewächshaus {t:bauen}.'+(' · I’d like to build a greenhouse.' if en else ''),'Konjunktiv' if not en else 'would form')])
 strip('e13','Position 1',[('Lena | {v:schneidet} | heute die Hecke.','Subjekt' if not en else 'subject'),('Wann | {v:erntest} | du die Kartoffeln?',cue['e13'][0])])
 morphboard('e14','Position 1','{n:Lena} {v:schneidet} heute die Hecke.','Heute {v:schneidet} {n:Lena} die Hecke.','direkt' if not en else 'right behind')
 strip('e15','Subjekt direkt am Verb' if not en else 'Subject next to the verb',[('Nachher | {v:rufe} | {n:ich} dich | {t:zurück}.','Antwort' if not en else 'answer')])
 chips('e16','Position 1 = eine Sache' if not en else 'Position 1 = eine Sache · one thing',[('Heute','ein Wort' if not en else 'one word'),('Wie fast jeden Samstag','Wortgruppe' if not en else 'group of words'),('Wenn die Hecke fertig ist,','Nebensatz' if not en else 'whole clause')])
 strip('e17','Komma + Verb',[('Wenn die Hecke fertig ist, | {v:helfe} | ich …',cue['e17'][0])])
 rows('e18','Fast alles darf nach vorn' if not en else 'Fast alles darf nach vorn · almost anything first',[('','Zeit · Ort · Grund · Objekt','Fast alles' if not en else 'Almost anything'),('Gewicht' if not en else 'Gewicht · weight','Diese Socke {v:hast} du … {t:gesucht}.',cue['e18'][0])])
 rows('e19','Kein Komma' if not en else 'Kein Komma · no comma',[('✗','Nach dem Mittagessen{e:,} backen wir.',cue['e19'][0]),('✓','Nach dem Mittagessen {v:backen} wir den Kuchen.',None),('✓','Wenn die Hecke fertig ist{e:,} {v:helfe} ich dir.',cue['e19'][1])])
 strip('e20','Ja, zählt nicht' if not en else 'Ja, zählt nicht · doesn’t count',[('Ja, | am Montag | {v:bringe} | ich … | {t:mit}.',cue['e20'][0])])
 boards['e20']['items'].append({'chips':[{'t':'Position 1: am Montag','at':cue['e20'][1]}]})
 strip('e21','sich',[('Gestern | {v:hat} | {e:sich} {n:der Bus} | {t:verspätet}.',cue['e21'][0]),('Gestern | {v:hat} | {n:er} {e:sich} | {t:verspätet}.',cue['e21'][1])])
 rows('e22','Nach dem Ende' if not en else 'Nach dem Ende · after the end',[('möglich' if not en else 'möglich · possible','Du {v:hast} mehr Äpfel als ich {t:gepflückt}.','möglich' if not en else 'possible'),('oft besser' if not en else 'oft besser · often better','Du {v:hast} mehr Äpfel {t:gepflückt} {e:als ich}.','besser' if not en else 'often better')])
 strip('e23b','Nebensatz' if not en else 'Nebensatz · dependent clause',[('…, dass Lena | mehr Äpfel | {t:gepflückt} | {v:hat} | {e:als sie}.','Nebensatz' if not en else 'dependent clause')])
 rows('e24','Im Gespräch' if not en else 'Im Gespräch · in speech',[('','Ich {v:habe} so lange {t:gewartet} {e:auf deinen Anruf}.'+(' · I waited so long for your call.' if en else ''),'Gespräch' if not en else 'In speech'),('','im Gespräch: normal · im Text: selten'+(' · speaking: normal · writing: rare' if en else ''),None)])
 rows('e25','Verb vorn' if not en else 'Verb vorn · verb first',[('Ja/Nein-Frage'+(' · yes/no question' if en else ''),'{v:Hast} du die Wäscheklammern {t:mitgebracht}?','Fragen' if not en else 'yes or no'),('Aufforderung'+(' · request' if en else ''),'{v:Mach} bitte das Tor {t:zu}!','Aufforderungen' if not en else 'in requests'),('mit Sie','{v:Rufen} Sie mich bitte morgen {t:an}.','Sie' if not en else 'polite form')])
 morphboard('e26','Position 1','✗ Morgen {e:ich komme} …','✓ Morgen {v:komme} {n:ich} etwas später ins Büro.','nur eine Sache' if not en else 'one thing')
 morphboard('e27','Partizip am Ende' if not en else 'Partizip at the end','✗ Ich habe {e:gegessen} schon drei Äpfel.','✓ Ich {v:habe} schon drei Äpfel {t:gegessen}.',cue['e27'][0])
 morphboard('e28','Höfliche Aufforderung' if not en else 'Polite request','✗ Sie schicken bitte einen Techniker vorbei.','✓ {v:Schicken} Sie bitte einen Techniker {t:vorbei}.','Aufforderung' if not en else 'polite request')
 rows('e29','Eselsbrücke',[('','Eins – Verb – Mitte – Ende.'+(' · One – verb – middle – end.' if en else ''),'Merksatz' if not en else 'rhythm'),('','Das Subjekt klebt am Verb.'+(' · The subject sticks to the verb.' if en else ''),'klebt' if not en else 'sticks')])
 rows('e30','Zusammenfassung' if not en else 'Summary',[(str(i+1),t,at)for i,(t,at)in enumerate(zip(['Position 2: konjugiertes Verb · Ende: Vorsilbe, Infinitiv, Partizip, festes Paar','Position 1: eine Sache · Subjekt am Verb · Komma nur nach Nebensatz · ja, nein, also zählen nicht','sich vor Nomen ja, nach Pronomen','lange Vergleiche hinter das Ende · Verb vorn: Ja/Nein-Frage, Aufforderung'],['Erstens','Zweitens','Drittens','viertens'] if not en else ['One','Two','Three','four']))])
 strip('e31','Erst die Klammer suchen' if not en else 'Erst die Klammer suchen · find the bracket',[('Ich | {v:habe} | Ihre Nachricht | {t:erhalten}.','Position 2' if not en else 'position two')])
 boards['e31']['items'][0]['steps']=[{'at':'Position 2' if not en else 'position two','mark':'p1','label':'Position 2','clamp':False},{'at':'Rest am Ende' if not en else 'rest at the end','mark':'p3','label':'Ende','clamp':True},{'at':'Mitte' if not en else 'middle','mark':'p2','label':'Mitte'}]
 chips('e32','So übst du weiter' if not en else 'Keep practising',[('Üben · Neu','Üben'),('Sprechen','Sprechen')])
 chips('e33','Mitspielen' if not en else 'Play along',[('▶ Mitspielen' if not en else '▶ Play along','Mitspielen' if not en else 'Play along')])
 # Sentence analysis uses strips; comparison phrases stay visibly outside the bracket.
 strip('e10','das Partizip II',[('Der Wind | {v:hat} | meine Socke | {t:weggeweht}.','Socke' if not en else 'sock')])
 boards['e10']['items'].insert(0,{'chips':[{'t':'Perfekt · Plusquamperfekt · Passiv','at':'Perfekt' if not en else 'In the Perfekt'}]})
 strip('e11','das feste Paar',[('Lena | {v:fährt} | jeden Tag | {t:Rad}.','Lena')])
 boards['e11']['items'].insert(0,{'rows':[{'c':['','Rad fahren · Klavier spielen · müde sein · krank werden'],'at':'zusammen' if not en else 'like two socks'}]})
 strip('e12','Futur · Konjunktiv II',[('Der Kürbis | {v:wird} | noch | {t:wachsen}.','Futur' if not en else 'future'),('Ich | {v:würde} | gern ein Gewächshaus | {t:bauen}.','Konjunktiv' if not en else 'would form')])
 # a dependent clause has no position 2, so no numbered strip
 strips={k:v for k,v in strips.items() if not k.startswith('e23b')}
 rows('e23b','Nebensatz' if not en else 'Nebensatz · dependent clause',[('','…, dass Lena mehr Äpfel {t:gepflückt} {v:hat}','Nebensatz' if not en else 'dependent clause'),('danach' if not en else 'danach · after it','{e:als sie}.','danach' if not en else 'after it')])
 strip('e24','Im Gespräch' if not en else 'Im Gespräch · in speech',[('Ich | {v:habe} | so lange | {t:gewartet}','Gespräch' if not en else 'In speech')])
 boards['e24']['items'].append({'rows':[{'c':['','{e:auf deinen Anruf}.']},{'c':['im Gespräch: normal','im Text: selten']}]})
 strip('e25','Verb vorn' if not en else 'Verb vorn · verb first',[('{v:Hast} | du die Wäscheklammern | {t:mitgebracht}?','Fragen' if not en else 'yes or no'),('{v:Mach} | bitte das Tor | {t:zu}!','Aufforderungen' if not en else 'in requests'),('{v:Rufen} | Sie mich bitte morgen | {t:an}.','Sie' if not en else 'polite form')])
 # Compact labelled examples and summary keep the phone's faces clear.
 rows('e25','Verb vorn' if not en else 'Verb first',[('Frage' if not en else 'Question','{v:Hast} du die Wäscheklammern {t:mitgebracht}?','Fragen' if not en else 'yes or no'),('Bitte' if not en else 'Request','{v:Mach} bitte das Tor {t:zu}!','Aufforderungen' if not en else 'in requests'),('Sie','{v:Rufen} Sie mich bitte morgen {t:an}.','Sie' if not en else 'polite form')])
 rows('e30','Zusammenfassung' if not en else 'Summary',[(str(i+1),t,at) for i,(t,at) in enumerate(zip(['Position 2: Verb · Ende: zweiter Verbteil','Position 1: eine Sache · Subjekt am Verb · Komma nur nach Nebensatz','sich: vor Nomen, nach Pronomen','Vergleich nach hinten · Frage / Bitte: Verb vorn'],['Erstens','Zweitens','Drittens','viertens'] if not en else ['One','Two','Three','four']))])
 practice=[]
 for l in md.splitlines():
  m=re.match(r'^(p\d\d) \((.*?)\) (.*?) → Antwort: (.*?)(?: \|| → r)',l)
  if not m:continue
  id,kind,prompt,ans=m.groups();base=ans.split(' (auch richtig:')[0].strip();extra=re.search(r'\(auch richtig: (.*?)\)',ans);answers=[base]+([extra[1]]if extra else[])
  rs=re.findall(r'→ (r\d\d[a-z]?) ',l);p={'src':id,'cue':prompt,'react':rs}   # no picture bubble: the sentence hangs on the line, a small sun over it
  if 'choice:' in kind:
   opts=kind.split('choice: ')[1].split(' / ');q=prompt if '___'in prompt else prompt+' ___';p.update(part='act'if kind.startswith('act')else'choice',kind='choice',q=q,options=opts,right=opts.index(base),why={str(i):('Schau auf die Satzklammer.'if not en else 'Look at the sentence bracket.') for i in range(len(opts)) if opts[i]!=base})
  elif kind.startswith('order:'):
   tiles=kind[7:].split(' · ');p.update(part='order',kind='order',tiles=tiles,roles=['n','v','x','t']if id=='p01'else['v','n','x','t'],ok=[a.rstrip('.?!')for a in answers],end=base[-1],**({'q':'yn'}if id=='p06'else{}))
  else:p.update(part='type',kind='type',q=prompt,ok=[a.rstrip('.?!')for a in answers],end=base[-1],hint=base,chips=[])
  practice.append(p)
 assert len(practice)==10
 extras={'i01':{'who':'huber','text':'Der Wind hat alles verweht. Hilfst du uns beim Aufhängen?'},'ok1':{'who':'huber','text':'Genau, das passt.'},'ok2':{'who':'lena','text':'Klick, hält fest.'},'ok3':{'who':'huber','text':'Gut aufgehängt.'},'fin':{'who':'huber','text':'Alles hängt wieder. Danke für deine Hilfe. Jetzt gibt es Pflaumenkuchen.'}}
 if en:
  for l,g in zip(extras.values(),['The wind has scattered everything. Will you help us hang it up?','Exactly, that fits.','Click, holding tight.','Nicely hung up.','Everything is hanging again. Thanks for your help. Time for plum cake.']):l['gloss']=g
 # Cues are checked against the spoken text by the audit; do not silently substitute a missing cue.
 folder=root/('k86-en-long'if en else'k86-long');imports="import { reuse, record, report } from '../en-audio.mjs';\n"if en else''
 source=f'''// k86 · {lang}: exact reviewed script + language-specific boards and practice.
import fs from 'node:fs';
import {{ film, readScript, STAGING }} from '{'../k86-long'if en else'.'}/staging.mjs';
import {{ compileScene, staging }} from '../../../tools/scene-compile.mjs';
{imports}const here=new URL('.',import.meta.url).pathname;
const old=fs.existsSync(here+'lines.json')?JSON.parse(fs.readFileSync(here+'lines.json','utf8')):{{lines:{{}}}};
const md=fs.readFileSync(here+'../../films-b2c1/{lang}/k86.md','utf8');
const lines={{...readScript(md,'{'narrator'if en else'elisa'}'),...{dump(extras)}}};
'''
 source+=("const deDir=here+'../k86-long/';\nreuse(lines,old,JSON.parse(fs.readFileSync(deDir+'lines.json','utf8')),deDir,here);\n"if en else"for(const[id,l]of Object.entries(lines)){const p=old.lines[id];if(p&&p.text===l.text&&p.who===l.who&&p.audio)Object.assign(l,{audio:p.audio,hash:p.hash});}\n")
 source+=f'const strips={dump(strips)};\nconst boards={dump(boards)};\nconst practice={dump(practice)};\nconst T={{lines,strips,boards,practice,acts:{dump(acts)},cue:{dump(cue)},hang:{dump(hang)}}};\n'
 title=md.splitlines()[0][2:].split(' — ')[0]
 source+=f'''const F=film(T);
const out={{chapter:86,level:'B2',lang:'{lang}',title:{dump(title)},start:{{title:{dump('Wäschetag'if not en else'Washing day')},text:{dump('Die Satzklammer im Hauptsatz. Danach hilfst du Frau Huber und Lena mit ihrer Wäsche.'if not en else'The sentence bracket in main clauses. Then help Frau Huber and Lena with the washing.')}}},lines,strips,boards,acts:F.acts,practice:F.practice,
parts:{dump({'order':'Tippe die Teile in der richtigen Reihenfolge an.','choice':'Tippe die passende Antwort an.','act':'Tippe an und schau, was passiert.','type':'Schreib den Satz.'}if not en else{'order':'Tap the pieces in the right order.','choice':'Tap the right answer.','act':'Tap an answer and watch what happens.','type':'Write the sentence.'})},why:{dump({'v_2':'Das konjugierte Verb steht auf Position 2.','v_1':'Das Verb steht ganz vorn.','t_end':'Der zweite Verbteil steht am Ende.','first':'Schau auf Position 1.','mid':'Schau noch einmal auf die Mitte.','type':'Prüfe Position 1, Verb und Ende.','caps':'Prüfe die Großschreibung.'}if not en else{'v_2':'The conjugated verb goes in position two.','v_1':'The verb goes first.','t_end':'The second verb part goes at the end.','first':'Look at position one.','mid':'Look at the middle again.','type':'Check position one, the verb and the end.','caps':'Check the capital letters.'})}}};
const v1=compileScene(out,'k86',staging({{...STAGING,practice:F.practiceStage}}));
fs.writeFileSync(here+'lines.json',JSON.stringify(v1,null,1)+'\\n');
'''
 source+=("if(process.argv.includes('--record'))await record(here,v1);\nreport(v1);\n"if en else"console.log(Object.keys(lines).length,'lines',F.acts.length,'acts');\n")
 (folder/'script.mjs').write_text(source)
 voices={'lena':'azure:de-DE-AmalaNeural','huber':'azure:de-DE-ElkeNeural'}
 if not en:voices={'elisa':'azure:de-DE-SeraphinaMultilingualNeural',**voices}
 (folder/'voices.json').write_text(dump(voices)+'\n')
