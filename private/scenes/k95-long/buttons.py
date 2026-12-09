# Boards that reach under the player's corner buttons (they take about 140 px at the top right; the player keeps only 96 clear).
# usage: buttons.py <capture folder>…   (reads report.json)
import json, sys
for d in sys.argv[1:]:
    try: r = json.load(open(d + '/report.json'))
    except Exception as e: print(d, 'no report'); continue
    hits = {}
    for f in r:
        b = f['board']
        if b and b['y'] < 48 and b['x'] + b['w'] > f['stage'][0] - 142: hits[f['line']] = round(b['x'] + b['w'] - (f['stage'][0] - 142))
    print(d.split('/')[-2] + '/' + d.split('/')[-1], len(r), 'frames;', 'under the buttons (px):', hits or 'none', '; faces covered:', {f['line']: [c['who'] for c in f['board']['cover'] if c['face'] > 0.05] for f in r if f['board'] and any(c['face'] > 0.05 for c in f['board']['cover'])} or 'none', '; edge', sum(len(f['edge']) for f in r), 'waiting', [f['line'] for f in r if f['waiting']], 'missing', sum(len(f['missing']) for f in r))
