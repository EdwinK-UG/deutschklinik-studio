import re,sys
# renumber spoken line ids per prefix in order of appearance (outside Mitspielen)
for p in sys.argv[1:]:
    out=[];cnt={};mit=False
    for line in open(p):
        if line.startswith('## Mitspielen'): mit=True
        m=re.match(r'^([a-z]{1,2})(\d\d) ([A-ZÄÖÜ]+): ',line)
        if m and not mit:
            k=m.group(1); cnt[k]=cnt.get(k,0)+1
            line='%s%02d'%(k,cnt[k])+line[len(m.group(1))+2:]
        out.append(line)
    open(p,'w').write(''.join(out))
