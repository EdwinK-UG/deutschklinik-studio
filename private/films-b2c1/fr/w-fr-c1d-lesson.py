# scratch (w-fr-c1d-): compact view of a lesson JSON (no scene data)
import json,sys
d=json.load(open(sys.argv[1]))
def s(x):
    if isinstance(x,str): return x
    if isinstance(x,list): return ' | '.join(s(i) for i in x)
    if isinstance(x,dict): return '{'+'; '.join(f'{k}: {s(v)}' for k,v in x.items() if k not in ('scene','hero','source','id'))+'}'
    return str(x)
print('TITLE', d['title'], '| KICKER', d.get('kicker'))
print('INTRO', s(d.get('intro')))
for b in d['understand']:
    print('\n##', b.get('type'), b.get('title'))
    for k,v in b.items():
        if k in ('type','title','scene'): continue
        print(' ',k,':',s(v))
print('\nEXAMPLES', s(d.get('examples'))[:1500])
for e in d['exercises']:
    print('\nEX', e.get('type'), e.get('title'), '|', e.get('instr'))
    for it in e.get('items',[])[:3]: print('   -', s(it)[:200])
print('\nSPEAK', s(d.get('speak'))[:800])
