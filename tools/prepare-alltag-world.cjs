// Prepare the private R2 upload lists from a verified deutschklinik-films package.
// Usage: node tools/prepare-alltag-world.cjs /path/to/result/paket <source-commit>
const fs = require('node:fs');
const path = require('node:path');

const [, , source, revision] = process.argv;
if (!source || !/^[0-9a-f]{40}$/.test(revision || '')) {
  throw Error('Supply the built package and its full source commit.');
}
const root = path.resolve(source);
const output = path.resolve('.local/alltag-world', revision);
const prefix = 'worlds/alltag';
const items = [];
let bytes = 0;

function collect(relative = '') {
  const files = fs.readdirSync(path.join(root, relative), { withFileTypes: true });
  for (const file of files) {
    const name = relative + file.name;
    if (!/^[\w-][\w.-]*$/.test(file.name)) throw Error('Unsupported package path: ' + name);
    if (file.isDirectory()) collect(name + '/');
    else if (file.isFile() && /\.(html|js|css|json|webp|woff2)$/.test(name)) {
      const full = path.join(root, name);
      items.push({ key: `${prefix}/${revision}/${name}`, file: full });
      bytes += fs.statSync(full).size;
    } else throw Error('Unsupported package file: ' + name);
  }
}

for (const name of ['index.html', 'kapitel/261/kapitel.json', 'kapitel/261/spiele.json', 'kapitel/261/riv/f-fest.json']) {
  if (!fs.statSync(path.join(root, name)).isFile()) throw Error('Missing package file: ' + name);
}
collect();
items.sort((a, b) => a.key.localeCompare(b.key));
fs.mkdirSync(output, { recursive: true });
const release = path.join(output, 'current.json');
fs.writeFileSync(path.join(output, 'files.json'), JSON.stringify(items));
fs.writeFileSync(release, JSON.stringify({ revision }));
fs.writeFileSync(path.join(output, 'release.json'), JSON.stringify([{ key: prefix + '/current.json', file: release }]));
console.log(`${items.length} files, ${(bytes / 1e6).toFixed(2)} MB. Upload files.json first and release.json last.`);
