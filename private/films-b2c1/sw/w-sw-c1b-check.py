# scratch (w-sw-c1b-): compare a sw script with its de script: ids, character lines, answers, acts
import re, sys
for cid in sys.argv[1:]:
    de=open(f'de/k{cid}.md').read(); sw=open(f'sw/k{cid}.md').read()
    L=lambda t: dict(re.findall(r'^([a-z]{1,2}\d\d) ([A-ZÄÖÜ]+: .*)$', t, re.M))
    dl, sl = L(de), L(sw)
    probs=[]
    for k,v in dl.items():
        if k.startswith('p'): continue
        if k not in sl: probs.append('missing '+k); continue
        if not v.startswith('ERZÄHLER'):
            s=sl[k].split(' ‖ sw: ')[0]
            if s!=v: probs.append(f'char diff {k}:\n   de {v}\n   sw {s}')
            if ' ‖ sw: ' not in sl[k]: probs.append('no sub '+k)
    for k in sl:
        if k not in dl: probs.append('extra '+k)
    da=re.findall(r'^(p\d\d) \((\w+).*?→ Antwort: (.*?) \|', de, re.M); sa=re.findall(r'^(p\d\d) \((\w+).*?→ Antwort: (.*?) \|', sw, re.M)
    if da!=sa: probs.append(f'answers differ:\n {da}\n {sa}')
    dopts=re.findall(r'^(p\d\d) \(([^)]*)\)', de, re.M); sopts=re.findall(r'^(p\d\d) \(([^)]*)\)', sw, re.M)
    for a,b in zip(dopts,sopts):
        if a!=b: probs.append(f'opts {a} | {b}')
    dk=re.findall(r'Kacheln: ([^→]*?)(?: \(| →)', de); sk=re.findall(r'Kacheln: ([^→]*?)(?: \(| →)', sw)
    if dk!=sk: probs.append(f'tiles {dk} | {sk}')
    na=len(re.findall(r'^## ', de, re.M)); nb=len(re.findall(r'^## ', sw, re.M))
    if na!=nb: probs.append(f'acts {na} vs {nb}')
    if re.search(r'^[a-z]\d\d [A-ZÄÖÜ]+: .*(?<![\w{])-\w', sw, re.M): probs.append('hyphen? '+str(re.findall(r'^([a-z]\d\d) [A-ZÄÖÜ]+: .*?(\S*-\w+)', sw, re.M)))
    print(cid, 'OK' if not probs else '\n'.join(probs))
