import re,sys
for f in sys.argv[1:]:
  t=open(f).read().split('\n## Mitspielen')
  tot=nar=fig=0
  for ln in t[0].split('\n'):
    m=re.match(r'^([a-z]{1,2})\d+ ([A-ZÄÖÜ]+): (.*)$',ln)
    if not m: continue
    s=re.sub(r'\{[a-z]{1,2}:([^}]*)\}',r'\1',m.group(3)); s=re.sub(r'^\([^)]*\)\s*','',s)
    n=len([w for w in s.split() if re.search(r'\w',w)])
    tot+=n
    if m.group(2)=='ERZÄHLER': nar+=n
    else: fig+=n
  rw=0
  if len(t)>1:
    for ln in t[1].split('\n'):
      m=re.search(r'→ r\d+ [A-ZÄÖÜ]+: (.*)$',ln)
      if m: rw+=len(m.group(1).split())
  print(f,tot,'(Erzähler',nar,'Figuren',fig,'; Reaktionen',rw,')')
