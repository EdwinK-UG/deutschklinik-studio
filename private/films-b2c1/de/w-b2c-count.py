import re,sys
for f in sys.argv[1:]:
    n=e=c=r=0
    inmit=False
    for line in open(f):
        if line.startswith('## Mitspielen'): inmit=True
        m=re.match(r'^([a-z]{1,2})(\d\d) ([A-ZÄÖÜ]+): (.*)$',line.strip())
        if not m:
            if inmit:
                mm=re.search(r'→ r\d\d [A-ZÄÖÜ]+: (.*)$',line.strip())
                if mm: r+=len(re.sub(r'\{[a-z]{1,2}:([^}]*)\}',r'\1',mm.group(1)).split())
            continue
        if inmit: continue
        t=re.sub(r'\{[a-z]{1,2}:([^}]*)\}',r'\1',m.group(4))
        k=len([w for w in t.split() if re.search(r'\w',w)])
        if m.group(1)=='e': e+=k
        else: c+=k
    print(f, 'total',e+c,'narr',e,'chars',c,'reactions',r)
