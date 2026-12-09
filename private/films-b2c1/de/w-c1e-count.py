import re,sys
for f in sys.argv[1:]:
    t=open(f).read()
    film,_,mit=t.partition('## Mitspielen')
    def words(s):
        s=re.sub(r'\{[a-z]+:([^}]*)\}',r'\1',s)
        return len(re.findall(r"[0-9A-Za-zÄÖÜäöüß][\w'’\-]*",s))
    e=c=0
    for line in film.splitlines():
        m=re.match(r'^([a-z]\d\d) ([A-ZÄÖÜ]+)(?: \([^)]*\))?: (.*)$',line)
        if not m: continue
        n=words(m.group(3))
        if m.group(2)=='ERZÄHLER': e+=n
        else: c+=n
    r=0
    for m in re.finditer(r'→ r\d\d [A-ZÄÖÜ]+: (.*)$',mit,re.M): r+=words(m.group(1))
    print(f, 'total',e+c,'erz',e,'fig',c,'reakt',r)
