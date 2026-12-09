#!/bin/sh
# scratch (w-en-b2b-): compare all line ids and character lines (German part) between de and en
D=/Users/edwin/woerterbuch/.local/films-b2c1
python3 -I - "$D/de/k$1.md" "$D/en/k$1.md" <<'PY'
import re,sys
def load(p):
    t=open(p).read(); main=t.split('## Mitspielen')[0]
    ids=re.findall(r'^([a-z]{1,2}\d\d[a-z]?) ',t,re.M)+re.findall(r'→ (r\d\d) ',t)
    ch=[(m.group(1),m.group(2),m.group(3).split(' ‖ ')[0].strip()) for m in re.finditer(r'^([a-z]{1,2}\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$',main,re.M) if m.group(2)!='ERZÄHLER']
    p=re.findall(r'^(p\d\d) \(([^)]*)\)',t,re.M); ans=re.findall(r'Antwort: ([^|]*)',t)
    return ids,ch,p,ans
a,b=load(sys.argv[1]),load(sys.argv[2])
print('ids missing:',[i for i in a[0] if i not in b[0]],'extra:',[i for i in b[0] if i not in a[0] and not re.match(r'r\d\db',i)])
print('char diffs:',[(x,y) for x,y in zip(a[1],b[1]) if x!=y], len(a[1]),len(b[1]))
print('kinds diff:',[(x,y) for x,y in zip(a[2],b[2]) if x!=y]); print('answers diff:',[(x,y) for x,y in zip(a[3],b[3]) if x.strip()!=y.strip()])
PY
