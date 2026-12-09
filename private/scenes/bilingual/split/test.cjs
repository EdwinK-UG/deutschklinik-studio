const { splitSpeak } = require('../../../../tools/split-voice.cjs');
const V = 'WHaUUVTDq47Yqc9aDbkH', S = { stability: 0.55, similarity_boost: 0.75, style: 0, use_speaker_boost: true, speed: 0.95 };
const lines = {
  'k05-e02': 'Now Liv says the same thing with the modal verb {de:wollen} – to want.',
  'k05-e03': 'Look at the sentence. The modal verb, {v:will}, sits in position two. The second verb, {t:kochen}, goes all the way to the end – in its basic form, the infinitive. Together they hold the sentence like a clamp: the {de:Satzklammer}.',
  'k17-e02': '{n:Max} {de:sieht} {a:den Hund}. Who sees? Max – he is the subject, in the nominative. Whom does Max see? The dog – {a:den Hund} is the object, in the accusative.',
};
(async () => { for (const [k, t] of Object.entries(lines)) { await splitSpeak(t, V, S, __dirname + '/' + k + '.mp3'); console.log('made', k); } })();
