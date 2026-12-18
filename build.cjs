const fs = require('node:fs');
const vm = require('node:vm');
const seed = vm.runInNewContext(fs.readFileSync('data.js','utf8')+'\ninitialData');
if (seed.people.length || seed.projects.length) throw Error('Remove private profile and project records before publishing.');
const dir = fs.mkdtempSync('site-');
for (const file of ['index.html','data.js','study.webp']) fs.copyFileSync(file,dir+'/'+file);
fs.renameSync(dir,'dist');
