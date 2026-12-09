# scratch (w-sw-c1d-): compare sw scripts with de: ids, character lines, answers, options, tiles, acts, hyphens,
# reaction lines (first sentence of the German character reaction, or the line used in en/ fr/ REACTIONS file)
# usage (from films-b2c1/): python3 sw/w-sw-c1d-check.py 449 453 ...
import re, sys, os
def first_sentence(s):
    m = re.match(r'(.+?[.!?…])(\s|$)', s.strip())
    return (m.group(1) if m else s.strip())
for cid in sys.argv[1:]:
    de=open(f'de/k{cid}.md').read(); sw=open(f'sw/k{cid}.md').read()
    L=lambda t: dict(re.findall(r'^([a-z]{1,2}\d\d[a-z]?) ([A-ZÄÖÜ]+: .*)$', t, re.M))
    dl, sl = L(de), L(sw)
    probs=[]
    for k,v in dl.items():
        if k.startswith('p'): continue
        if k not in sl: probs.append('missing '+k); continue
        if not v.startswith('ERZÄHLER'):
            s=sl[k].split(' ‖ sw: ')[0]
            if s!=v: probs.append(f'char diff {k}:\n   de {v}\n   sw {s}')
            if ' ‖ sw: ' not in sl[k]: probs.append('no sub '+k)
        elif not sl[k].startswith('ERZÄHLER'): probs.append('speaker '+k)
    for k in sl:
        if k not in dl: probs.append('extra '+k)
    pat=r'^(p\d\d) \((\w+).*?→ Antwort: (.*?) \|'
    da=re.findall(pat, de, re.M); sa=re.findall(pat, sw, re.M)
    if da!=sa: probs.append(f'answers differ:\n {da}\n {sa}')
    dv=re.findall(r'^(p\d\d).*?(\(auch richtig: [^)]*\))', de, re.M); sv=re.findall(r'^(p\d\d).*?(\(auch richtig: [^)]*\))', sw, re.M)
    if [x[0] for x in dv]!=[x[0] for x in sv]: probs.append(f'auch richtig ids differ {dv} | {sv}')
    dopts=re.findall(r'^(p\d\d) \(([^)]*)\)', de, re.M); sopts=re.findall(r'^(p\d\d) \(([^)]*)\)', sw, re.M)
    for a,b in zip(dopts,sopts):
        if a!=b: probs.append(f'opts {a} | {b}')
    dk=re.findall(r'Kacheln: ([^→]*?)(?: \(| →)', de); sk=re.findall(r'Kacheln: ([^→]*?)(?: \(| →)', sw)
    if dk!=sk: probs.append(f'tiles {dk} | {sk}')
    na=len(re.findall(r'^## ', de, re.M)); nb=len(re.findall(r'^## ', sw, re.M))
    if na!=nb: probs.append(f'acts {na} vs {nb}')
    for m in re.finditer(r'^([a-z]{1,2}\d\d[a-z]?) [A-ZÄÖÜ]+: (.*)$', sw.split('## Mitspielen')[0], re.M):
        txt=re.sub(r'\{[a-z]+:','',m.group(2))
        for h in re.findall(r'(?:(?<=\s)|^)-\w+|\w+-(?=\s|$|[,.])', txt): probs.append(f'hyphen {m.group(1)}: {h}')
    # reactions
    others={}
    for lang in ('en','fr'):
        p=f'{lang}/k{cid}.md'
        if os.path.exists(p):
            for rid,ch,line in re.findall(r'→ (r\d\d) ([A-ZÄÖÜ]+): ([^‖]*?) ‖', open(p).read()): others.setdefault(rid,set()).add((lang,ch,line.strip()))
    rx=f'../films-b2c1/review/REACTIONS-{cid}.md'
    if os.path.exists(f'review/REACTIONS-{cid}.md'): probs.append('NOTE: review/REACTIONS-%s.md exists, read it' % cid)
    dre=dict((r,(ch,txt)) for r,ch,txt in re.findall(r'→ (r\d\d) ([A-ZÄÖÜ]+): (.*?)$', de, re.M))
    sre={}
    for r,ch,txt in re.findall(r'→ (r\d\d) ([A-ZÄÖÜ]+): (.*?)(?= → r\d\db |$)', sw, re.M): sre[r]=(ch,txt)
    for r,(ch,txt) in dre.items():
        if r not in sre: probs.append('reaction missing '+r); continue
        sch,stxt=sre[r]
        if ch=='ERZÄHLER':
            if sch!='ERZÄHLER': probs.append(f'{r}: de narrator, sw {sch}')
            continue
        if sch!=ch: probs.append(f'{r}: speaker {ch} vs {sch}')
        line=stxt.split(' ‖ sw: ')[0].strip()
        if ' ‖ sw: ' not in stxt: probs.append(f'{r}: no subtitle')
        if f'→ {r}b ERZÄHLER:' not in sw: probs.append(f'{r}: no {r}b narrator line')
        fs=first_sentence(txt)
        if r in others:
            for lang,och,oline in others[r]:
                if oline!=line: probs.append(f'{r}: {lang} uses "{oline}", sw "{line}"')
        elif line!=fs:
            probs.append(f'{r}: shortened? de first sentence "{fs}" ({len(fs.split())} w) | sw "{line}"')
    print(cid, 'OK' if not probs else '\n  '+'\n  '.join(probs))
