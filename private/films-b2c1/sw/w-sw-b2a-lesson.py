# scratch (w-sw-b2a-): condensed view of a lesson json: understand blocks, exercise titles/instr, speak
import json, sys
d = json.load(open(f'/Users/edwin/woerterbuch/.local/grammar-b2c1/chapters/k{sys.argv[1]}.json'))
full = len(sys.argv) > 2
print(d['title'], '|', d['kicker']); print('INTRO', d['intro'])
for b in d['understand']:
    s = json.dumps({k: v for k, v in b.items() if k != 'type'}, ensure_ascii=False)
    print('U', b['type'], s if full else s[:700])
for e in d['exercises']:
    print('X', e['type'], e['title'], '|', e.get('instr', '')[:200])
sp = d['speak']; print('SPEAK', sp['title'], '|', sp['intro']); print('  e.g.', sp['items'][0]['say'])
