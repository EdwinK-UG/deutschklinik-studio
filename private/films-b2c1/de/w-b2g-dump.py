import json,sys
d=json.load(open(sys.argv[1]))
d.pop('source',None)
def c(x): return json.dumps(x,ensure_ascii=False)
print(d['title'],'|',d.get('kicker'),'|',d.get('intro'))
for u in d['understand']: print('U:',c(u))
print('EX:',c(d.get('examples')))
for e in d['exercises']:
  print('\n== EX',e.get('id'),e.get('type'),e.get('title'),'|',e.get('instr'))
  for k in e:
    if k not in ('id','type','title','instr','items'): print('  ',k,':',c(e[k]))
  for it in e.get('items',[]): print('  -',c(it))
print('SPEAK:',c(d.get('speak')))
