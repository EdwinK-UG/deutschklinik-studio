import json,sys
d=json.load(open(sys.argv[1]))
print(d['title'],'|',d['kicker']);print('INTRO',d['intro']);print('HERO',d.get('hero'))
for b in d['understand']:
    print('\n###',b['type'],b.get('title',''))
    if b['type']=='grid':
        print(' HEAD',b.get('head'))
        for r in b['rows']: print(' -',' | '.join(r))
        if b.get('foot'): print(' FOOT',b['foot'])
    elif b['type']=='cards':
        for it in b['items']: print(' -',it.get('t'),'|',it.get('k'),'|',it.get('s'),'|',it.get('ex'))
    else:
        print(' ',b.get('text'))
        for k in ('items','rows'):
            if b.get(k): print(' ',b[k])
print('\nEXAMPLES');[print(' -',e) for e in d['examples']]
for ex in d['exercises']:
    print('\n##',ex['id'],ex['type'],ex['title'],'|',ex.get('instr'))
    for it in ex.get('items',[]):
        print(' -',it if isinstance(it,str) else {k:v for k,v in it.items() if k not in('spec',)})
print('\nSPEAK',d['speak'].get('title'),d['speak'].get('intro'))
for it in d['speak']['items']: print(' -',[c[2] for c in it['cue']],'=>',it['say'])
