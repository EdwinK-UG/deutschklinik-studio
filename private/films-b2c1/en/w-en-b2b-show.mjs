// scratch (w-en-b2b-): print a German script with [Bild]/[Tafel] lines numbered B1.., T1.. (for =Bn copies)
import fs from 'node:fs';
const t = fs.readFileSync(process.argv[2], 'utf8').split('\n'); let b = 0, k = 0;
for (const l of t) { if (l.startsWith('[Bild:')) console.log('B' + (++b) + ' ' + l); else if (l.startsWith('[Tafel:')) console.log('T' + (++k) + ' ' + l); else if (l.trim()) console.log(l); }
