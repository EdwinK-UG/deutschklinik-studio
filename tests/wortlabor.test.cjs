const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');

for (const [level, start, end, count, tracks] of [
  ['a1',201,216,626,4], ['a2',221,233,373,4], ['b1',241,250,279,5]
]) {
  test(level+' practice player, exercise coverage and local media', () => {
    const root = path.join(__dirname,'..','grammatik','wortlabor',level);
    const page = fs.readFileSync(path.join(root,'index.html'),'utf8');
    for (const code of page.matchAll(/<script>([\s\S]*?)<\/script>/g))
      new vm.Script(code[1],{filename:level+' practice player'});
    assert.match(page,/window\.frameElement/);
    assert.match(page,/choosePlan\(\)/);
    let n = 0;
    const images = new Set();
    for (let c=start; c<=end; ++c) {
      const {words,audio} = JSON.parse(fs.readFileSync(path.join(root,'sets',c+'.json'),'utf8'));
      assert.ok(words.length>=4);
      for (const w of words) {
        ++n;
        assert.equal(w.pair.length,3);
        assert.equal(w.story.length,4);
        assert.equal(w.talk.length,4);
        assert.match(w.talk[2],/\[[^\]]+\]/);
        assert.match(w.story[0],/\[[^\]]+\]/);
        assert.notEqual(w.story[2],w.story[3]);
        assert.equal(w.clips.length,tracks);
        const scripts=[w.pair.slice(0,2).join(' '),w.talk[0],w.talk[2].replace(/[\[\]]/g,'')];
        if (level==='b1') {
          assert.ok(w.note && w.tip);
          scripts.push(w.note);
        }
        const ids = scripts.map(t=>crypto.createHash('sha256').update(t).digest('hex').slice(0,18));
        assert.deepEqual(w.clips.slice(1),ids);
        for(const id of w.clips) assert.ok(audio[id]?.length>500);
        if (level!=='a1') {
          assert.ok(w.photo && w.by && w.url.startsWith('https://www.pexels.com/'));
          const bytes=fs.readFileSync(path.join(root,'photos',w.photo+'.jpeg'));
          assert.equal(bytes.readUInt16BE(0),0xffd8);
          assert.equal(bytes.readUInt16BE(bytes.length-2),0xffd9);
          images.add(w.photo);
        }
      }
    }
    assert.equal(n,count);
    if (level!=='a1') assert.equal(images.size,count);
  });
}
