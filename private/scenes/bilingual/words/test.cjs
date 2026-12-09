const fs = require('fs'), { speak } = require('../../../../tools/elevenlabs.cjs');
const V = 'WHaUUVTDq47Yqc9aDbkH', S = { stability: 0.55, similarity_boost: 0.75, style: 0, use_speaker_boost: true, speed: 0.95 };
const cases = { 'will-ctx': ['will', { previous_text: 'Look at the sentence. The modal verb,', next_text: ', sits in position two.' }], 'will-alone': ['will', {}], 'ichwill-alone': ['ich will', {}],
  'man-alone': ['man', {}], 'mandarf-alone': ['man darf', {}], 'kann-alone': ['kann', {}] };
(async () => { for (const [k, [t, ctx]] of Object.entries(cases)) { const { bytes } = await speak(t, V, 'eleven_turbo_v2_5', { voice_settings: S, language_code: 'de', ...ctx }); fs.writeFileSync(__dirname + '/' + k + '.mp3', bytes); console.log('made', k); } })();
