# scratch (w-fr-c1d-): replace whole lines by id. usage: python3 w-fr-c1d-rep.py file patchfile
# patchfile: blocks "@@ <line-prefix>\n<new full line>\n" ; prefix matches the start of exactly one line
import sys
f, p = sys.argv[1], sys.argv[2]
lines = open(f).read().split('\n')
blocks = open(p).read().split('@@ ')[1:]
for b in blocks:
    pre, new = b.split('\n', 1)
    new = new.rstrip('\n')
    hits = [i for i, l in enumerate(lines) if l.startswith(pre)]
    if len(hits) != 1: print('!! prefix', repr(pre), 'hits', len(hits)); continue
    lines[hits[0]] = new
open(f, 'w').write('\n'.join(lines))
