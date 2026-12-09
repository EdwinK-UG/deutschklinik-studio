import re,sys,subprocess
for f in sys.argv[1:]:
    s=open(f).read()
    main,play=s.split('\n## Mitspielen',1)
    cnt={}
    def ren(m):
        p=m.group(1); cnt[p]=cnt.get(p,0)+1
        return f"{p}{cnt[p]:02d} {m.group(3)}:"
    main=re.sub(r'^([a-z]{1,2})(\d\d[a-z]?) ([A-ZÄÖÜ]+):',ren,main,flags=re.M)
    s=main+'\n## Mitspielen'+play
    open(f,'w').write(s)
    out=subprocess.run(['node','w-b2d-count.mjs',f],capture_output=True,text=True).stdout
    tot=int(re.search(r'total (\d+)',out).group(1)); er=int(re.search(r'Erzähler (\d+)',out).group(1)); fi=int(re.search(r'Figuren (\d+)',out).group(1)); re_=int(re.search(r'Reaktionen (\d+)',out).group(1))
    fmt=lambda n: f"{n:,}".replace(',','.')
    s=re.sub(r'Wörter: [^\n]*?(?=\nKern:)', f"Wörter: {fmt(tot)} (Erzähler {er}, Figuren {fi}; dazu Mitspielen-Reaktionen {re_})", s, count=1)
    open(f,'w').write(s)
    print(f, out.strip())
