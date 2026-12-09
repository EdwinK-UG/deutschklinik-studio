import re,sys
W=r"[\wÄÖÜäöüß]+(?:[-'’][\wÄÖÜäöüß]+)*"
for f in sys.argv[1:]:
    film=0; play=0; inplay=False; per={}
    for ln in open(f,encoding='utf8'):
        if ln.startswith('## Mitspielen'): inplay=True; continue
        if inplay:
            for r in re.findall(r'(r\d\d) [A-ZÄÖÜ]+: (.*)$',ln.strip()):
                play+=len(re.findall(W,re.sub(r'\{\w+:([^}]*)\}',r'\1',r[1])))
            continue
        m=re.match(r'^([a-z]\d\d) ([A-ZÄÖÜ]+): (.*)$',ln.strip())
        if not m: continue
        n=len(re.findall(W,re.sub(r'\{\w+:([^}]*)\}',r'\1',m.group(3))))
        film+=n; per[m.group(2)]=per.get(m.group(2),0)+n
    nar=per.get('ERZÄHLER',0)
    print(f,'film',film,'Erzähler',nar,'Figuren',film-nar,per,'reactions',play)
