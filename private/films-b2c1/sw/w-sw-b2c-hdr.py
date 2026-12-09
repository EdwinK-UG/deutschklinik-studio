# scratch (w-sw-b2c-): put the word counts into the header of sw scripts (replaces "Wörter: …" up to end of line)
import re, subprocess, sys
fmt=lambda n: f'{n:,}'.replace(',', '.')
for i in sys.argv[1:]:
    p=f'k{i}.md'
    out=subprocess.run(['node','w-sw-b2c-count.mjs',p],capture_output=True,text=True).stdout
    m=re.search(r'total (\d+) Erzähler (\d+) \(davon Deutsch (\d+)\) Figuren (\d+) Reaktionen (\d+)',out)
    tot,er,de,fig,re_=map(int,m.groups())
    s=f'Wörter: {fmt(tot)} (Erzähler {fmt(er)}, davon {de} deutsch; Figuren {fig}, deutsch; dazu Mitspielen-Reaktionen {re_})'
    t=open(p).read(); t=re.sub(r'Wörter: [^\n]*',s,t,count=1); open(p,'w').write(t)
    print(p,s); print(out)
