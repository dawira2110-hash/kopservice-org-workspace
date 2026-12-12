import {readFile,mkdir,writeFile} from 'node:fs/promises';
const html=await readFile('ui.html','utf8'),server=await readFile('worker/server.mjs','utf8');await mkdir('dist/server',{recursive:true});await writeFile('dist/server/index.js','const HTML='+JSON.stringify(html)+';\n'+server);console.log('Independent Worker built');
