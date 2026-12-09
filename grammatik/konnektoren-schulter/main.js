/* k87-shoulder · a private preview of the station film with an over-the-shoulder cut. */
import { playScene } from '../buehne/szene.js?v=10';

playScene({ base: 'k87-shoulder', set: 'bahnhof', cast: ['adler', 'berger'], cases: false, langs: ['de', 'en'],
  views: { berger: { front: 1, back: 1.65 } }, hook: '__konnektorenSchulter' });
