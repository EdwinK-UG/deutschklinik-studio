# scratch (w-sw-b2a-): compare sw script with de: line ids, character German, Mitspielen answers/options; hyphens in spoken lines
import re, sys
B = '/Users/edwin/woerterbuch/.local/films-b2c1/'
for cid in sys.argv[1:]:
    de = open(f'{B}de/k{cid}.md').read(); sw = open(f'{B}sw/k{cid}.md').read()
    L = lambda t: re.findall(r'^([a-z]{1,2}\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$', t.split('## Mitspielen')[0], re.M)
    d = {i: (s, x) for i, s, x in L(de)}; w = {i: (s, x) for i, s, x in L(sw)}
    probs = []
    if list(d) != list(w): probs.append(f'ids differ: only de {set(d)-set(w)} only sw {set(w)-set(d)} order {list(d)==list(w)}')
    for i, (s, x) in d.items():
        if s != 'ERZÄHLER' and i in w:
            g = w[i][1].split(' ‖ sw:')[0]
            if g.strip() != x.strip(): probs.append(f'{i} German differs:\n   de {x}\n   sw {g}')
            if ' ‖ sw:' not in w[i][1]: probs.append(f'{i} no subtitle')
    for i, (s, x) in w.items():
        sp = x.split(' ‖ sw:')[0]
        if re.search(r'(?<![\w])-\w|\w-(?![\w])', re.sub(r'\{de:[^}]*\}', '', sp)): probs.append(f'{i} hyphen? {sp[:80]}')
    P = lambda t: {m[0]: m[1] for m in re.findall(r'^(p\d\d) \(([^)]*)\)', t.split('## Mitspielen')[1], re.M)}
    A = lambda t: {m[0]: m[1].strip() for m in re.findall(r'^(p\d\d) .*?→ Antwort: (.*?)(?: \| falsch| \| richtig|$)', t.split('## Mitspielen')[1], re.M)}
    if P(de) != P(sw): probs.append(f'options differ: {[(k, P(de).get(k), P(sw).get(k)) for k in P(de) if P(de).get(k) != P(sw).get(k)]}')
    ad, aw = A(de), A(sw)
    for k in ad:
        if ad[k] != aw.get(k): probs.append(f'{k} answer differs:\n   de {ad[k]}\n   sw {aw.get(k)}')
    print(f'k{cid}:', 'OK' if not probs else ''); [print('  ', p) for p in probs]
