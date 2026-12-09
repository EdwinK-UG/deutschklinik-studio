import re,sys
# renumber line ids per prefix in order of appearance (before ## Mitspielen only)
for f in sys.argv[1:]:
  t=open(f).read()
  head,sep,tail=t.partition('\n## Mitspielen')
  cnt={}
  def rep(m):
    p=m.group(1); cnt[p]=cnt.get(p,0)+1
    return f"{p}{cnt[p]:02d} {m.group(3)}:"
  head=re.sub(r'^([a-z]{1,2})(\d+[a-z]?) ([A-ZÄÖÜ]+):',rep,head,flags=re.M)
  open(f,'w').write(head+sep+tail)
