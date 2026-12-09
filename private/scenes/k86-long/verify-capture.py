import sys,json,re,hashlib
from pathlib import Path
lang,out=sys.argv[1:3]
tag='k86-long' if lang=='de' else 'k86-en-long'
data=json.loads(Path('.local/scenes',tag,'lines.json').read_text())
expected=set(data['lines'])-{'i01','ok1','ok2','ok3','fin'}
expected={i for i in expected if not i.startswith('r')}
r=json.loads((Path(out)/'report.json').read_text())
ids=[f['line'] for f in r]
missing=sorted(expected-set(ids));extra=sorted(set(ids)-expected)
edge=[f['file'] for f in r if f.get('edge')]
active=[];overlaps=[]
for f in r:
 for key in ['board','bubble']:
  if not f.get(key):continue
  for c in f[key].get('cover',[]):
   if c.get('face',0)>.25:
    entry={'frame':f['file'],'overlay':key,'who':c['who'],'face':c['face']}
    overlaps.append(entry)
    if c['who'] in data['lines'][f['line']]['who'].split('+'):active.append(entry)
result={'lang':lang,'folder':out,'expected':len(expected),'frames':len(r),'uniqueLines':len(set(ids)),'missing':missing,'extra':extra,'edgeFrames':edge,'speakingFaceOverlaps':active,'allFaceOverlapWarnings':overlaps,'dataSha256':hashlib.sha256(Path('.local/scenes',tag,'lines.json').read_bytes()).hexdigest(),'accepted':len(r)==len(expected) and len(set(ids))==len(expected) and not missing and not extra and not edge and not active}
Path(out+'-verification.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(result,ensure_ascii=False))
sys.exit(0 if result['accepted'] else 1)
