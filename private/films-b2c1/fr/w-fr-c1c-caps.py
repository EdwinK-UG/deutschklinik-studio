# scratch (w-fr-c1c-): capitalize a lowercase (German) word at the start of a sentence in narrator text (outside {de:}).
import re,sys
for p in sys.argv[1:]:
    t=open(p).read().split('\n'); out=[]
    for l in t:
        def fix(seg):
            # seg is narrator text; protect {…} groups
            parts=re.split(r'(\{[^}]*\})',seg)
            res=[];start=True
            for i,x in enumerate(parts):
                if x.startswith('{'): res.append(x); start=False; continue
                x=re.sub(r'((?:^|[.?!] ))([a-zäöü])',lambda m:m.group(1)+m.group(2).upper() if (m.group(1)!='' or start) else m.group(0),x)
                res.append(x); start=False
            return ''.join(res)
        m=re.match(r'^(e\d\d ERZÄHLER: )(.*)$',l)
        if m: l=m.group(1)+fix(m.group(2))
        elif re.match(r'^p\d\d',l):
            l=re.sub(r'(r\d\d[a-z]? ERZÄHLER: )(.*?)(?=( → r\d\d|$))',lambda m:m.group(1)+fix(m.group(2)),l)
        out.append(l)
    open(p,'w').write('\n'.join(out))
