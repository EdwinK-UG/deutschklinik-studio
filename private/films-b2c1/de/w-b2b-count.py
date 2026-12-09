import re,sys
for f in sys.argv[1:]:
    n=0; inmit=False; nm=0
    for line in open(f):
        if line.startswith('## Mitspielen'): inmit=True
        m=re.match(r'^([a-z]{1,2}\d\d) [A-ZÄÖÜ]+: (.*)$',line.strip())
        if m and not inmit:
            t=re.sub(r'\{[a-z]{1,2}:([^}]*)\}',r'\1',m.group(2))
            n+=len([w for w in re.split(r'\s+',t) if re.search(r'\w',w)])
    print(f,n)
