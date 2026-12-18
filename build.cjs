const fs = require('node:fs');
const files=['data.js','index.html','study.webp','qr.js'];
const dir=fs.mkdtempSync('site-');
for(const path of files){
 if(path!=='study.webp' && /sb_secret_|service_role|eyJ[\w-]+\.eyJ|@example\.invalid|initialData/.test(fs.readFileSync(path,'utf8')))throw Error('Remove secrets or test records before deploying.');
 fs.copyFileSync(path,dir+'/'+path)
}
// Crawlers receive static metadata without putting student names or invite codes in build artifacts.
const previews={
 tutors:['Be a founding tutor','List your profile for free. Set your rate or join a company and share the classes you can teach.','apply'],
 tutor:['Meet your peer tutor','See subjects, grades, rates and weekly availability. Pick a free hour and request a session.','profile'],
 school:['Your tutor had your teacher.','Find tutors who took your classes, check teachers and rates, or be the first tutor at this school.','school'],
 company:['Meet the tutoring team','Compare this group’s tutors, meeting options and rates. Members can also see their shared schedule.','company']
};
for(const [path,[title,description,route]] of Object.entries(previews)){
 fs.mkdirSync(dir+'/'+path);
 fs.writeFileSync(dir+'/'+path+'/index.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="referrer" content="no-referrer"><meta name="robots" content="noindex"><title>${title}</title><meta name="description" content="${description}"><meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta name="twitter:card" content="summary"></head><body><h1>${title}</h1><p>${description}</p><a href="../">Open tutoring</a><script>
const id=new URLSearchParams(location.search).get('id');
location.replace('../#${route}'+(id?'/'+encodeURIComponent(id):''));
</script></body></html>`)
}
fs.renameSync(dir,'dist');
