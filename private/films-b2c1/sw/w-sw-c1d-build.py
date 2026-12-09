# scratch (w-sw-c1d-): build sw/k<id>.md from de/k<id>.md + sw/w-sw-c1d-<id>.src
# src format (one item per line, blank lines ignored):
#   TITLE <swahili title in brackets>        NAMES Frau Huber=Bi Huber;Herr Berger=Bw. Berger   (added in brackets in the Ort line)
#   KERN <bullet text>   (repeatable)         A<n> <act title>
#   <id> <text>   narrator text / or the sw subtitle for a character line (German is copied from de)
#   T<k> <full [Tafel: …] line>  for the k-th Tafel line of the film (1-based, before Mitspielen)
#   B<k> <full [Bild: …] line>   optional override of the k-th Bild line
#   p01 <full Mitspielen line>; "[[BILD]]" is replaced by the inline [Bild: …] of the de p-line
import re, sys, subprocess
cid = sys.argv[1]
de = open(f'de/k{cid}.md').read().split('\n')
src = {}; kern = []; acts = {}; T = {}; B = {}; title = ''; names = []
for line in open(f'sw/w-sw-c1d-{cid}.src').read().split('\n'):
    if not line.strip(): continue
    k, _, v = line.partition(' ')
    if k == 'TITLE': title = v
    elif k == 'NAMES': names = [x.split('=') for x in v.split(';')]
    elif k == 'KERN': kern.append('- ' + v)
    elif re.fullmatch(r'A\d+', k): acts[int(k[1:])] = v
    elif re.fullmatch(r'T\d+', k): T[int(k[1:])] = v
    elif re.fullmatch(r'B\d+', k): B[int(k[1:])] = v
    else:
        assert k not in src, 'dup ' + k
        src[k] = v
out = []; used = set(); tn = bn = 0; inplay = False; inkern = False; act = 0; errs = []
NOTE = 'Note for the team: the narrator speaks Kenyan Swahili; every {de:…} run is spoken by the German voice. Characters speak German exactly as in the German film; after " ‖ sw: " comes the Swahili subtitle of the line (shown, not spoken). Mitspielen reactions: the character says a short German line with its subtitle (rNN), then the Swahili explanation follows as a narrator line (rNNb), so character voices only speak German.'
for line in de:
    if line.startswith('# '):
        t = re.sub(r' — (C1|B2) · id (\d+) · de$', '', line)
        out.append(f'{t} ({title}) — C1 · id {cid} · sw'); continue
    if line.startswith('Ort:'):
        for a, b in names:
            fig = line.find('Figuren:')
            i = line.find(a, fig)
            if i < 0: continue
            j = i + len(a)
            line = line[:j] + (f' ({b}, ' + line[j+2:] if line[j:j+2] == ' (' else f' ({b})' + line[j:])
        out.append(line); out.append(NOTE); continue
    if line.startswith('Kern:'):
        out.append('Kern:'); out += kern; inkern = True; continue
    if inkern:
        if line.startswith('- '): continue
        inkern = False
    if line.startswith('## Mitspielen'):
        inplay = True; out.append(line); continue
    m = re.match(r'## (\d+) · ', line)
    if m:
        n = int(m.group(1)); out.append(f'## {n} · {acts.get(n, "??")}')
        if n not in acts: errs.append(f'act {n}')
        continue
    if inplay:
        m = re.match(r'^(p\d\d) ', line)
        if m:
            pid = m.group(1); s = src.get(pid)
            if s is None: errs.append('missing ' + pid); out.append(line); continue
            used.add(pid)
            if '[[BILD]]' in s:
                bm = re.search(r'\[Bild: [^\]]*\]', line)
                if not bm: errs.append('no inline Bild in de ' + pid)
                else: s = s.replace('[[BILD]]', bm.group(0))
            out.append(f'{pid} {s}'); continue
        out.append(line); continue
    if line.startswith('[Tafel'):
        tn += 1
        if tn not in T: errs.append(f'T{tn} missing'); out.append(line)
        else: out.append(T[tn])
        continue
    if line.startswith('[Bild'):
        bn += 1; out.append(B.get(bn, line)); continue
    m = re.match(r'^([a-z]{1,2}\d\d[a-z]?) ([A-ZÄÖÜ]+): (.*)$', line)
    if m:
        lid, who, txt = m.groups(); s = src.get(lid)
        if s is None: errs.append('missing ' + lid); out.append(line); continue
        used.add(lid)
        out.append(f'{lid} ERZÄHLER: {s}' if who == 'ERZÄHLER' else f'{lid} {who}: {txt} ‖ sw: {s}')
        continue
    out.append(line)
extra = [k for k in src if k not in used]
if extra: errs.append('unused ' + ' '.join(extra))
extraT = [k for k in T if k > tn]
if extraT: errs.append(f'extra T {extraT} (film has {tn})')
text = '\n'.join(out)
open(f'sw/k{cid}.md', 'w').write(text)
r = subprocess.run(['node', 'sw/w-sw-c1d-count.mjs', f'sw/k{cid}.md'], capture_output=True, text=True).stdout
m = re.search(r'total (\d+) Erzähler (\d+) \(davon Deutsch (\d+)\) Figuren (\d+) Reaktionen (\d+)', r)
f = lambda n: f'{int(n):,}'.replace(',', '.')
w = f'Wörter: {f(m[1])} (Erzähler {f(m[2])}, davon {m[3]} deutsch; Figuren {f(m[4])}, deutsch; dazu Mitspielen-Reaktionen {m[5]})'
text = re.sub(r'Wörter: [^·\n]*?(?=( ·|\n))', w, text, count=1)
open(f'sw/k{cid}.md', 'w').write(text)
print(r.strip()); print('ERR', errs) if errs else print('build ok')
