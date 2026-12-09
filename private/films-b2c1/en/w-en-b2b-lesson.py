# scratch (w-en-b2b-): very short lesson dump: title, block titles, foot/merk/note texts (cut), exercise titles
import json, re, sys
s=lambda x: re.sub(r'<[^>]+>','',x) if isinstance(x,str) else ' | '.join(s(i) for i in x) if isinstance(x,list) else '; '.join(f'{k}={s(v)}' for k,v in x.items() if k not in('icon','id','source','scene')) if isinstance(x,dict) else str(x)
d=json.load(open(sys.argv[1])); n=int(sys.argv[2]) if len(sys.argv)>2 else 350
print('TITLE',d['title'],'|',d.get('kicker'))
for b in d['understand']:
    t=b.get('type'); print('##',t,s(b.get('title','')))
    for k in ('foot','text','p'):
        if k in b: print('  ',s(b[k])[:n])
    if t=='cards': [print('   ·',s(i.get('t','')),':',s(i.get('p',''))[:160]) for i in b.get('items',[])]
print('EX:',' / '.join(e.get('title','') for e in d['exercises']))
