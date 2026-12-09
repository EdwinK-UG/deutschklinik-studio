# Writes sw/<chapter>.json and fr/<chapter>.json from texts_k05.py and texts_k17.py (then run make.cjs).
# French gets its typography: a narrow no-break space before : ; ! ? » and after «, so no line starts with them.
import json, os, re, importlib.util
HERE = os.path.dirname(os.path.abspath(__file__))
def load(name):
    spec = importlib.util.spec_from_file_location(name, os.path.join(HERE, name + '.py')); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m
def fr_typo(s):
    if not isinstance(s, str): return s
    out, depth, i = [], 0, 0
    # leave German inside {…} alone
    for part in re.split(r'(\{[a-z]+:[^}]*\})', s):
        if part.startswith('{') and ':' in part[:5]: out.append(part); continue
        part = re.sub(r'\s+([:;!?»])', ' \\1', part)
        part = re.sub(r'«\s+', '« ', part)
        out.append(part)
    return ''.join(out)
for ch in ('k05', 'k17'):
    m = load('texts_' + ch)
    for lang, T in (('sw', m.SW), ('fr', m.FR)):
        T = json.loads(json.dumps(T))
        if lang == 'fr':
            T['lines'] = {k: fr_typo(v) for k, v in T['lines'].items()}
            T['strings'] = {k: fr_typo(v) for k, v in T['strings'].items()}
            T['at'] = {k: fr_typo(v) for k, v in T['at'].items()}
        os.makedirs(os.path.join(HERE, lang), exist_ok=True)
        json.dump(T, open(os.path.join(HERE, lang, ch + '.json'), 'w'), ensure_ascii=False, indent=1)
        print(lang, ch, len(T['lines']), 'lines', len(T['strings']), 'strings')
