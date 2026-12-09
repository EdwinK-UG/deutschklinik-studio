# scratch (w-sw-b2c-): compare a sw script with its German film: ids, character lines, answers, reactions
import re, sys
base='/Users/edwin/woerterbuch/.local/films-b2c1/'
for i in sys.argv[1:]:
    de=open(base+f'de/k{i}.md').read(); sw=open(base+f'sw/k{i}.md').read()
    L=lambda t: {m.group(1):(m.group(2),m.group(3)) for m in re.finditer(r'^([a-z]{1,2}\d\d) ([A-ZÄÖÜ]+): (.*)$',t,re.M)}
    D,S=L(de),L(sw)
    print(f'k{i}: ids de-only', [k for k in D if k not in S], 'sw-only', [k for k in S if k not in D])
    for k,(c,t) in D.items():
        if c!='ERZÄHLER' and k in S:
            st=S[k][1].split(' ‖ sw:')[0]
            if st!=t: print('  CHAR DIFF',k,'\n   de:',t,'\n   sw:',st)
            if ' ‖ sw:' not in S[k][1]: print('  no subtitle',k)
    P=lambda t: {m.group(1):m.group(2) for m in re.finditer(r'^(p\d\d) (.*)$',t,re.M)}
    PD,PS=P(de),P(sw)
    for k in PD:
        if k not in PS: print('  missing',k); continue
        a=lambda s: re.search(r'→ Antwort: (.*?) \| (falsch|richtig)',s)
        ad,as_=a(PD[k]),a(PS[k])
        if not ad or not as_ or ad.group(1)!=as_.group(1): print('  ANSWER DIFF',k,'\n   de:',ad and ad.group(1),'\n   sw:',as_ and as_.group(1))
        o=lambda s: re.match(r'\(([^)]*)\)',s)
        if o(PD[k]) and o(PS[k]) and o(PD[k]).group(1)!=o(PS[k]).group(1): print('  OPTS DIFF',k,o(PD[k]).group(1),'|',o(PS[k]).group(1))
        rd=re.search(r'→ (r\d\d) ([A-ZÄÖÜ]+): (.*?)$',PD[k]); rs=re.search(r'→ (r\d\d) ([A-ZÄÖÜ]+): (.*?)(?: ‖ sw:| → |$)',PS[k])
        if rd and rs:
            first=re.split(r'(?<=[.!?…])\s+',rd.group(3))[0]
            if rd.group(2)!=rs.group(2): print('  REACT speaker',k,rd.group(2),rs.group(2))
            elif rd.group(2)!='ERZÄHLER' and rs.group(3).strip()!=first.strip(): print('  REACT line',k,'\n   de first:',first,'\n   sw:',rs.group(3))
    for m in re.finditer(r'[^\s{(\[]-[a-zäöü]|\s-[a-zäöü]|[a-zäöü]-\s',''.join(l for l in sw.split('\n') if re.match(r'^[a-z]{1,2}\d\d ',l))):
        print('  hyphen?',m.group(0))
