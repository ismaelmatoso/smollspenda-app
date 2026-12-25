// Puts the texts of the system's permission questions, in every language of the app, inside a compiled App.app (before it is signed): node scripts/ios-strings.mjs <App.app>
import fs from 'fs';import path from 'path';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..'),app=process.argv[2];if(!app||!fs.existsSync(path.join(app,'Info.plist')))throw new Error('App.app not found: '+app);
const T=JSON.parse(fs.readFileSync(path.join(root,'ios-src/permissions.json'),'utf8')),q=s=>'"'+s.replace(/\\/g,'\\\\').replace(/"/g,'\\"')+'"';
for(const[l,o]of Object.entries(T)){const d=path.join(app,l+'.lproj');fs.mkdirSync(d,{recursive:true});fs.writeFileSync(path.join(d,'InfoPlist.strings'),Object.entries(o).map(([k,v])=>q(k)+' = '+q(v)+';').join('\n')+'\n')}
console.log('Permission texts: '+Object.keys(T).join(', '));
