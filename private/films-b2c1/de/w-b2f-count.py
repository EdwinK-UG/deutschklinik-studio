import re,sys
for f in sys.argv[1:]:
  t=open(f).read().split('\n## Mitspielen')[0]
  tot=0;nar=0;fig=0
  for ln in t.split('\n'):
    m=re.match(r'^([a-z]{1,2})\d+ ([A-ZÄÖÜ]+): (.*)$',ln)
    if not m: continue
    s=re.sub(r'\{[a-z]{1,2}:([^}]*)\}',r'\1',m.group(3))
    n=len([w for w in re.split(r'\s+',s) if re.search(r'\w',w)])
    tot+=n
    if m.group(2)=='ERZÄHLER': nar+=n
    else: fig+=n
  r=open(f).read().split('\n## Mitspielen')
  rw=0
  if len(r)>1:
    for ln in r[1].split('\n'):
      m=re.search(r'→ r\d+ [A-ZÄÖÜ]+: (.*)$',ln)
      if m: rw+=len(re.sub(r'\{[a-z]{1,2}:([^}]*)\}',r'\1',m.group(1)).split())
  print(f,tot,'(Erzähler',nar,'Figuren',fig,'; Reaktionen',rw,')')
