# scratch (w-sw-b2b-): per chapter, the German reaction line per rNN: speaker, first sentence (word count); en choice if en exists
import re, sys, os
B = '/Users/edwin/woerterbuch/.local/films-b2c1/'
for cid in sys.argv[1:]:
    de = open(f'{B}de/k{cid}.md').read().split('## Mitspielen')[1]
    en = open(f'{B}en/k{cid}.md').read().split('## Mitspielen')[1] if os.path.exists(f'{B}en/k{cid}.md') else ''
    print(f'k{cid}')
    for m in re.finditer(r'→ (r\d\d) ([A-ZÄÖÜ]+): (.*)$', de, re.M):
        rid, sp, txt = m.groups()
        first = re.split(r'(?<=[.!?…])\s+', txt.strip())[0]
        e = re.search(rf'→ {rid} ([A-ZÄÖÜ]+): (.*?)(?: ‖| →|$)', en, re.M)
        print(f'  {rid} {sp}: {first} ({len(first.split())})' + (f'   | en: {e.group(1)}: {e.group(2)}' if e else ''))
