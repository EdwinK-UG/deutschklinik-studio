import re,sys
p=sys.argv[1];t=open(p).read()
head,sep,mit=t.partition('\n## Mitspielen')
cnt={}
def f(m):
  k=m.group(1); cnt[k]=cnt.get(k,0)+1
  return '%s%02d %s:'%(k,cnt[k],m.group(2))
head=re.sub(r'^([a-z]{1,2})\d+[a-z]? ([A-ZÄÖÜ]+):',f,head,flags=re.M)
open(p,'w').write(head+sep+mit)
