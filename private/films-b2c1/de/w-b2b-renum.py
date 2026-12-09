import re,sys
for f in sys.argv[1:]:
    out=[];cnt={}
    for line in open(f):
        m=re.match(r'^([a-oq-z])(\d\d[a-z]?) ([A-ZÄÖÜ]+): ',line)
        if m:
            k=m.group(1); cnt[k]=cnt.get(k,0)+1
            line='%s%02d %s'%(k,cnt[k],line[len(m.group(1)+m.group(2))+1:])
        out.append(line)
    open(f,'w').write(''.join(out))
