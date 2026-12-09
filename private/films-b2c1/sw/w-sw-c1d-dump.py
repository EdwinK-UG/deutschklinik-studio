# scratch (w-sw-c1d-): compact text dump of a lesson json (understand + exercise titles/instructions)
import json, sys, re
def txt(x, depth=0, out=None):
    if out is None: out=[]
    if isinstance(x, str):
        s=re.sub(r'<[^>]+>','',x).strip()
        if s: out.append(s)
    elif isinstance(x, list):
        for y in x: txt(y, depth+1, out)
    elif isinstance(x, dict):
        for k,v in x.items():
            if k in ('id','type','kind','icon','img','audio','tts','image','svg','color','answers','accept','solution'): continue
            txt(v, depth+1, out)
    return out
d=json.load(open(sys.argv[1]))
print('TITLE', d.get('title'), '|', d.get('kicker'))
print('INTRO', ' '.join(txt(d.get('intro'))))
print('--- UNDERSTAND'); print('\n'.join(txt(d.get('understand'))))
print('--- EXERCISES')
for e in d.get('exercises',[]):
    print('*', e.get('title'), '|', ' '.join(txt(e.get('instruction') or e.get('task') or '')), '| items:', len(e.get('items',[])))
