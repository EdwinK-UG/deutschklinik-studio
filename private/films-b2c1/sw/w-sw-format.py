# scratch (w-sw-): apply the fixed en/fr/sw format to the four sw scripts
import re
NOTE_OLD = re.compile(r'^Note for the team:.*$', re.M)
NOTE_NEW = ('Note for the team: the narrator speaks Kenyan Swahili; every {de:…} run is spoken by the German voice. '
            'Characters speak German exactly as in the German film; after " ‖ sw: " comes the Swahili subtitle of the line '
            '(shown, not spoken). Mitspielen reactions: the character says a short German line with its subtitle '
            '(rNN), then the Swahili explanation follows as a narrator line (rNNb), so character voices only speak German.')
# reactions: id -> (speaker, German line, Swahili subtitle, new Swahili narrator text or None to keep the old text)
R = {
 'k97': {
  'r01': ('OPA', 'Hm, fast.', 'Hm, umekaribia.', None),
  'r03': ('LENA', 'Da passiert ja nichts!', 'Hakuna kinachotokea!', 'Scheint ni ukweli, si tamanio. Na katika sentensi ya wenn, würde inakaa mwishoni kabisa.'),
  'r05': ('OPA', 'Mit sein, Lena!', 'Na sein, Lena!', None),
  'r07': ('OPA', 'Langsam!', 'Polepole!', 'Mabawa unayo tu katika mawazo. Kwa hiyo sehemu zote mbili ziko katika Konjunktiv II: hätte na würde.'),
  'r09': ('OPA', 'Erst die Wirklichkeit!', 'Kwanza ukweli!', None),
  'r10': ('LENA', 'Wir sind ja noch unterwegs.', 'Bado tuko njiani.', 'Kwa hiyo ni kuhusu sasa. Baada ya {de:ohne das Boot} kitenzi kinakuja mara moja, katika Konjunktiv II: {de:würden wir.} Na kommen inakaa mwishoni.'),
 },
 'k99': {
  'r01': ('ANTON', 'Die Bremsen, das sind mehrere.', 'Breki ni zaidi ya moja.', 'Kwa hiyo ni wingi: werden. Werdet inafaa tu kwa ihr, yaani nyinyi.'),
  'r02': ('ANTON', 'Halt, du rufst doch nicht an!', 'Ngoja, si wewe utakayepiga simu!', 'Werden pamoja na Partizip ni Passiv: {de:Du wirst angerufen.} Yaani, utapigiwa.'),
  'r04': ('ANTON', 'Ohne ge!', 'Bila ge!', None),
  'r05': ('HUBER', 'Mit sein, bitte!', 'Na sein, tafadhali!', None),
  'r07': ('ANTON', 'Der Ball ist kein Täter.', 'Mpira si mtendaji.', 'Mpira si mtu, wala si chombo. Ni sababu, kwa hiyo durch, pamoja na Akkusativ.'),
  'r09': ('LENA', 'Ist ja nur ein Traum!', 'Ni ndoto tu!', 'Kwa mambo ya kufikiria unahitaji Konjunktiv II: würden. Wurden ni wakati uliopita, na werden ni ukweli.'),
  'r10': ('HUBER', 'Hm, fast.', 'Hm, umekaribia.', None),
 },
 'k439': {
  'r01': ('HUBER', 'Denk ans Perfekt!', 'Kumbuka Perfekt!', None),
  'r03': ('LENA', 'Es geht um jetzt!', 'Ni kuhusu sasa!', 'Si kuhusu muda uliopita. Kwa sasa, Futur I inatosha: {de:wird … sein.}'),
  'r04': ('ANTON', 'Ja, ja, ich geb\'s zu.', 'Ndiyo, ndiyo, nakiri.', 'Lakini umbo ni hivi: wird nafasi ya pili, na mwishoni kabisa {de:vergessen haben,} kama katika Perfekt: {de:Er hat ihn vergessen.}'),
  'r06': ('ANTON', 'Zuerst das Partizip!', 'Kwanza Partizip!', None),
  'r07': ('LENA', 'Im Alltag reicht das Perfekt.', 'Katika maisha ya kila siku, Perfekt inatosha.', 'Haben nafasi ya pili, aufgehängt mwishoni. {de:Bis Freitag} tayari inaonyesha kwamba ni kuhusu baadaye.'),
  'r09': ('HUBER', 'Das gilt für jeden!', 'Inamhusu kila mtu!', None),
  'r10': ('ANTON', 'Werden ganz ans Ende!', 'Werden mwisho kabisa!', None),
 },
 'k482': {
  'r01': ('ADLER', 'Das Schiff sinkt von allein.', 'Meli inazama yenyewe.', None),
  'r03': ('LENA', 'Hoppla, jetzt rettet die Katze den Feuerwehrmann!', 'Lo, sasa paka anamwokoa mzimamoto!', 'Yambwa inakuwa Genitiv, na anayetenda anakuja na durch.'),
  'r04': ('ADLER', 'Hm, nicht ganz.', 'Hm, si kabisa.', None),
  'r06': ('BERGER', 'Gestern passt da nicht.', 'Gestern haifai hapo.', None),
  'r07': ('ADLER', 'Kaum darf nicht verschwinden.', 'Kaum haiwezi kupotea.', None),
  'r09': ('BERGER', 'Zweimal Nein ist Ja!', 'Hapana mara mbili ni ndiyo!', None),
  'r10': ('ADLER', 'Drei Dinge auf einmal.', 'Mambo matatu kwa pamoja.', 'Gründlich inakuwa gründliche, {de:der Park} inakuwa Genitiv, na von inakuwa durch: {de:durch Freiwillige.}'),
 },
}
for f, rs in R.items():
    p = f + '.md'; t = open(p).read()
    t = NOTE_OLD.sub(NOTE_NEW, t, count=1)
    t = re.sub(r'^([a-z]\d\d [A-ZÄÖÜ]+: .*?)  \(gloss: (.*)\)$', r'\1 ‖ sw: \2', t, flags=re.M)
    t = t.replace('(gloss: ', '(sw: ')
    t = t.replace('Vipande:', 'Kacheln:')
    for rid, (who, de, sw, new) in rs.items():
        m = re.search(r'→ ' + rid + r' ERZÄHLER: (.*)$', t, re.M)
        assert m, (f, rid)
        text = new or m.group(1)
        t = t[:m.start()] + f'→ {rid} {who}: {de} ‖ sw: {sw} → {rid}b ERZÄHLER: {text}' + t[m.end():]
    open(p, 'w').write(t)
    print(f, 'done')
