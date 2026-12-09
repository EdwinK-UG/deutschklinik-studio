# scratch (w-sw-c1a-): compare sw scripts with the German ones: ids, character lines identical, Mitspielen answers identical
import re, sys
for cid in sys.argv[1:]:
    de = open(f'de/k{cid}.md').read(); sw = open(f'sw/k{cid}.md').read()
    def lines(t, play=False):
        main, _, pl = t.partition('\n## Mitspielen')
        src = pl if play else main
        return {m.group(1): (m.group(2), m.group(3)) for m in re.finditer(r'^([a-z]\d\d) ([A-ZÄÖÜ]+): (.*)$', src, re.M)}
    d, s = lines(de), lines(sw)
    print(f'k{cid}: missing in sw:', [k for k in d if k not in s], ' extra in sw:', [k for k in s if k not in d])
    for k, (sp, tx) in d.items():
        if sp == 'ERZÄHLER' or k not in s: continue
        st = s[k][1].split(' ‖ sw:')[0]
        if ' ‖ sw:' not in s[k][1]: print('  no subtitle', k)
        if st != tx: print('  DIFF', k, '\n   de:', tx, '\n   sw:', st)
    pd = re.findall(r'^(p\d\d) .*?→ Antwort: (.*?) \|', de, re.M); ps = dict(re.findall(r'^(p\d\d) .*?→ Antwort: (.*?) \|', sw, re.M))
    for k, a in pd:
        if ps.get(k) != a: print('  ANSWER', k, '\n   de:', a, '\n   sw:', ps.get(k))
    tiles_d = dict(re.findall(r'^(p\d\d) .*?Kacheln: (.*?) →', de, re.M)); tiles_s = dict(re.findall(r'^(p\d\d) .*?Kacheln: (.*?) →', sw, re.M))
    for k in tiles_d:
        if tiles_d[k].split(' (')[0] != tiles_s.get(k, '').split(' (')[0]: print('  TILES', k, tiles_d[k], '|', tiles_s.get(k))
    for k in re.findall(r'^\[(Bild|Tafel)', de, re.M): pass
    print('  Bild/Tafel de/sw:', len(re.findall(r'^\[(?:Bild|Tafel)', de, re.M)), len(re.findall(r'^\[(?:Bild|Tafel)', sw, re.M)))
