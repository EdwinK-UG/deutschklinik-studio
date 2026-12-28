const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.join(__dirname, '../grammatik/wortlabor/c1');
test('C1 practice has a matching player, complete media and no private catalogue fields', () => {
  const version = crypto.createHash('sha256').update(fs.readFileSync(path.join(root,'index.html')));
  const photos = new Set(), clips = new Set();
  let total=0;
  for(let n=261;n<=273;n++){
    const bytes=fs.readFileSync(path.join(root,'sets',n+'.json'));
    version.update(bytes);
    const {fingerprint,words}=JSON.parse(bytes);
    assert.match(fingerprint,/^[a-f0-9]{64}$/);
    for(const w of words){
      total++;
      for(const key of ['id','w','h','term','examples','sourceEntries','raw','sources','answers']) assert.ok(!(key in w));
      assert.equal(w.clips.length,5);
      const lines=[w.pair.slice(0,2).join(' '),w.talk[0],w.talk[2].replace(/[\[\]]/g,''),w.note];
      assert.deepEqual(w.clips.slice(1),lines.map(line=>crypto.createHash('sha256').update(line).digest('hex').slice(0,18)));
      for(const k of w.clips) clips.add(k);
      photos.add(w.photo);
      assert.notEqual(w.story[2],w.story[3]);
      assert.ok(w.tip && w.note && w.by && w.url.startsWith('https://www.pexels.com/'));
    }
  }
  assert.equal(total,1268);
  assert.equal(photos.size,total);
  for(const [keys,folder,ext] of [[photos,'photos','.jpeg'],[clips,'audio','.mp3']]){
    assert.equal(fs.readdirSync(path.join(root,folder)).length,keys.size);
    for(const key of keys) assert.ok(fs.statSync(path.join(root,folder,key+ext)).size>500);
  }
  assert.ok(fs.readFileSync(path.join(root,'../../grammatik.js'),'utf8').includes(version.digest('hex').slice(0,12)));
});
