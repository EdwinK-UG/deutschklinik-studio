import re,sys
# renumber line ids per speaker prefix in order of appearance (before ## Mitspielen)
p=sys.argv[1]; s=open(p).read()
head,sep,tail=s.partition('\n## Mitspielen')
cnt={}
def rep(m):
    k=m.group(1); cnt[k]=cnt.get(k,0)+1
    return f"{k}{cnt[k]:02d} {m.group(3)}:"
lines=[re.sub(r'^([a-z]{1,2})(\d+[a-z]?) ([A-ZÄÖÜ]+):',rep,l) for l in head.split('\n')]
open(p,'w').write('\n'.join(lines)+sep+tail)
