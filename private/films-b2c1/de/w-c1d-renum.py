import re,sys
# renumber spoken-line ids per prefix in film order (not Mitspielen)
p=sys.argv[1]; lines=open(p).read().split('\n'); cnt={}; out=[]; inplay=False
for ln in lines:
    if ln.startswith('## Mitspielen'): inplay=True
    m=re.match(r'^([a-z])(\d\d[a-z]?) ([A-ZÄÖÜ]+): ',ln)
    if m and not inplay:
        k=m.group(1); cnt[k]=cnt.get(k,0)+1
        ln=f"{k}{cnt[k]:02d}"+ln[len(m.group(1)+m.group(2)):]
    out.append(ln)
open(p,'w').write('\n'.join(out))
