# scratch (w-en-b2a-): compact dump of a lesson page (title, intro, explanation blocks, exercise titles/instructions, speak)
import json, re, sys
def s(x):
    if isinstance(x, str): return re.sub(r'<[^>]+>', '', x)
    if isinstance(x, list): return ' | '.join(s(i) for i in x)
    if isinstance(x, dict): return '; '.join(f'{k}={s(v)}' for k, v in x.items() if k not in ('icon','id','source'))
    return str(x)
d = json.load(open(sys.argv[1]))
print('TITLE', d['title'], '| KICKER', d.get('kicker')); print('INTRO', s(d.get('intro','')))
for b in d['understand']:
    print('\n##', b.get('type'), s(b.get('title','')))
    for k, v in b.items():
        if k in ('type','title'): continue
        print(' ', k, ':', s(v)[:1500])
print('\n## EXAMPLES'); [print(' -', s(e)[:200]) for e in d.get('examples', [])]
for e in d['exercises']:
    print('\n## EX', e.get('type'), e.get('title'), '::', s(e.get('instr','')))
    for it in e.get('items', [])[:int(sys.argv[2]) if len(sys.argv)>2 else 3]: print('   ·', s(it)[:260])
sp = d.get('speak') or {}
print('\n## SPEAK', sp.get('title'), '::', s(sp.get('intro','')))
for it in sp.get('items', [])[:3]: print('   ·', s(it.get('say','')))
