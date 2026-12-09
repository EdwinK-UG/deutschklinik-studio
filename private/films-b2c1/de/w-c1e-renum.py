import re,sys
p=sys.argv[1]; t=open(p).read()
film,sep,mit=t.partition('## Mitspielen')
cnt={}
def rep(m):
    pre=m.group(1)[0]
    cnt[pre]=cnt.get(pre,0)+1
    return f"{pre}{cnt[pre]:02d} "
film=re.sub(r'^([a-z]X?\d\d) ',rep,film,flags=re.M)
open(p,'w').write(film+sep+mit)
print(cnt)
