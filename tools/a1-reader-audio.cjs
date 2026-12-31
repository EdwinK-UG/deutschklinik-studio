// Provider-independent recording script. Only the new, public A1 texts go in.
// Example: node tools/a1-reader-audio.cjs 3 4 > recording-script.json
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function recordingScript(chapters) {
  const scope = {window:{}};
  function read(name) {
    const file = path.join(__dirname,'../grammatik/mit-liv/',name+'.js');
    vm.runInNewContext(fs.readFileSync(file,'utf8'),scope,{filename:file});
  }
  read('readings');
  const tracks = {};
  for (const chapter of chapters) {
    if (!Number.isInteger(chapter) || chapter < 1 || chapter > 30) throw Error('Expected an A1 chapter number');
    if (chapter > 2) read('readings/'+chapter);
    const {readings,listening} = scope.window.LivStories[chapter];
    readings.forEach((item,i) => {
      tracks[chapter+'-r'+(i+1)] = item.lines;
    });
    listening.forEach((item,i) => {
      const key = chapter+'-l'+(i+1);
      tracks[key] = item.lines;
      item.questions.forEach(([question,answer],j) => {
        tracks[key+'q'+j] = [question];
        tracks[key+'a'+j] = [answer];
      });
    });
  }
  return tracks;
}

if (require.main === module) {
  const chapters = process.argv.slice(2).map(Number);
  const all = Array.from({length:28},(_,i)=>i+3);
  console.log(JSON.stringify(recordingScript(chapters.length ? chapters : all),null,2));
}
module.exports = {recordingScript};
