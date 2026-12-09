# scratch (w-sw-c1a-): set the short German reaction lines identical to en/, with Swahili subtitles
import re
NEW = {
 '401': {'r01': ('Fast, Lena.', 'Umekaribia, Lena.'), 'r03': ('Hoppla!', 'Lo!'), 'r04': ('Schau aufs Komma!', 'Angalia koma!'),
         'r06': ('Sollte nach vorn!', 'Sollte mbele!'), 'r08': ('Verb vorn, Komma, Verb vorn!', 'Kitenzi mbele, koma, kitenzi mbele!'),
         'r10': ('Das Verb springt nach vorn!', 'Kitenzi kinaruka mbele!')},
 '407': {'r01': ('Auch vor nicht!', 'Auch mbele ya nicht!'), 'r02': ('Wie bei nicht!', 'Kama ilivyo kwa nicht!'),
         'r05': ('Der Sonntag zählt!', 'Jumapili ndiyo muhimu!'), 'r06': ('Es geht um mich!', 'Ni kuhusu mimi!'),
         'r07': ('Nur dieser eine!', 'Hiki kimoja tu!'), 'r08': ('Ausgerechnet dann!', 'Wakati huo huo hasa!'),
         'r09': ('Sogar braucht Begleitung.', 'Sogar inahitaji mwenzake.'), 'r10': ('Sogar der Pfarrer!', 'Hata padri!')},
 '408': {'r01': ('Das ist neu!', 'Hilo ni jipya!'), 'r02': ('Das kennt ihr doch schon!', 'Hicho mnakijua tayari!'),
         'r04': ('Die Torte kennt ihr schon!', 'Keki hii mnaijua tayari!'), 'r05': ('Das Rezept ist neu!', 'Agizo la dawa ni jipya!'),
         'r06': ('Die Gerda nach vorn!', 'Gerda mbele!'), 'r08': ('Erst der Film, dann das Verb!', 'Kwanza filamu, kisha kitenzi!'),
         'r10': ('Erst das, dann das Verb!', 'Kwanza das, kisha kitenzi!')},
 '410': {'r01': ('Kein Modalverb, also sein!', 'Hakuna Modalverb, kwa hiyo sein!'), 'r03': ('Drei Wagen, feste Reihenfolge!', 'Mabehewa matatu, mpangilio maalum!'),
         'r05': ('Für gestern: wäre und worden!', 'Kwa jana: wäre na worden!'), 'r07': ('Hätte fährt nach vorn!', 'Hätte inakwenda mbele!'),
         'r08': ('Hätte vor anrufen!', 'Hätte kabla ya anrufen!')},
 '412': {'r01': ('Der Bus wäre trotzdem weg gewesen.', 'Basi lingaliondoka hata hivyo.'), 'r03': ('Mehr Kohle ändert nichts!', 'Makaa zaidi hayabadilishi kitu!'),
         'r04': ('Es geht um jetzt!', 'Ni kuhusu sasa!'), 'r07': ('Ich könnte trotzdem nicht gewinnen!', 'Hata hivyo nisingeweza kushinda!'),
         'r09': ('Mein Geheimnis bleibt in meinem Kopf.', 'Siri yangu inabaki kichwani mwangu.')},
}
for cid, rs in NEW.items():
    p = f'sw/k{cid}.md'; t = open(p).read()
    en = open(f'en/k{cid}.md').read()
    for rid, (de, sw) in rs.items():
        m = re.search(rf'→ {rid} ([A-ZÄÖÜ]+): ([^‖]*?) ‖', en)
        assert m and m.group(2) == de, (cid, rid, m and m.group(2))
        t, n = re.subn(rf'→ {rid} ([A-ZÄÖÜ]+): [^‖]*? ‖ sw: [^→]*?→', lambda mm: f'→ {rid} {m.group(1)}: {de} ‖ sw: {sw} →', t)
        assert n == 1, (cid, rid, n)
    open(p, 'w').write(t)
print('ok')
