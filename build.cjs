const fs = require('node:fs');
for (const path of ['data.js','index.html']) {
 const source=fs.readFileSync(path,'utf8');
 if (/sb_secret_|service_role|eyJ[\w-]+\.eyJ|@example\.invalid|initialData/.test(source)) throw Error('Remove secrets or test records before deploying.');
}
const dir = fs.mkdtempSync('site-');
for (const file of ['index.html','data.js','study.webp']) fs.copyFileSync(file,dir+'/'+file);
fs.renameSync(dir,'dist');
