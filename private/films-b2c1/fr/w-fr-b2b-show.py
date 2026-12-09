# scratch (w-fr-b2b-): compact view of de/k<id>.md (Bild numbered + shortened, Tafel numbered),
# plus the lesson's understand titles/foot notes and exercise titles/instructions (local only).
import json, re, sys
base = '/Users/edwin/woerterbuch/.local/'
for id in sys.argv[1:]:
    b = t = 0
    for line in open(base + 'films-b2c1/de/k%s.md' % id, encoding='utf8'):
        line = line.rstrip('\n')
        if line.startswith('[Bild:'):
            b += 1; print('=B%d %s' % (b, line[7:200] + ('…' if len(line) > 200 else '')))
        elif line.startswith('[Tafel:'):
            t += 1; print('=T%d %s' % (t, line))
        else:
            print(line)
    d = json.load(open(base + 'grammar-b2c1/chapters/k%s.json' % id, encoding='utf8'))
    print('\n### LESSON', d['title'], '|', d.get('kicker', ''))
    for u in d['understand']:
        s = json.dumps({k: u[k] for k in u if k not in ('scene',)}, ensure_ascii=False)
        print('-', s[:700])
    for e in d['exercises']:
        print('* EX', e.get('type'), '|', e.get('title'), '|', e.get('instr', '')[:200], '| items', len(e.get('items', [])))
