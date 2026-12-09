import { playScene } from '../buehne/szene.js?v=10';

playScene({
  base: 'k125', set: 'lenaKueche', cast: ['lena', 'opa'], langs: ['de', 'en'], boardLayout: { cornerWidth: 140, fixedLayout: true }, hook: '__vergangenheitszeiten',
});
