# scratch (b2e): renumber line ids per prefix in order, main part and Mitspielen separately
import re,sys
for p in sys.argv[1:]:
    s=open(p).read()
    main,sep,play=s.partition('\n## Mitspielen')
    cnt={}
    def f(m):
        k=m.group(1); cnt[k]=cnt.get(k,0)+1
        return f"{k}{cnt[k]:02d} {m.group(3)}:"
    main=re.sub(r'^([a-z])(\d\d) ([A-ZÄÖÜ]+):',f,main,flags=re.M)
    cnt2={}
    def g(m):
        k=m.group(1); cnt2[k]=cnt2.get(k,0)+1
        return f"{k}{cnt2[k]:02d} "
    play=re.sub(r'^(p)(\d\d) ',g,play,flags=re.M)
    cnt3={'r':0}
    def h(m):
        cnt3['r']+=1; return f"→ r{cnt3['r']:02d} "
    play=re.sub(r'→ r\d\d ',h,play)
    open(p,'w').write(main+sep+play)
