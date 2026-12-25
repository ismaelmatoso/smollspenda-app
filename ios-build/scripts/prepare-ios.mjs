// After "npx cap add ios": the app's own Swift files, icon, opening picture, permissions and access through the Files app. Can be run more than once.
import fs from 'fs';import path from 'path';
const root=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..'),app=path.join(root,'ios/App/App'),src=path.join(root,'ios-src'),pl=path.join(app,'Info.plist');
if(!fs.existsSync(pl))throw new Error('Run first: npx cap add ios');
// same file names as Capacitor's template, so they are already part of the Xcode project
for(const f of ['App.swift','CapacitorView.swift']){if(!fs.existsSync(path.join(app,f)))throw new Error('Capacitor changed its template: '+f+' is gone');fs.copyFileSync(path.join(src,f),path.join(app,f))}
fs.copyFileSync(path.join(src,'AppIcon.png'),path.join(app,'Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png'));
const sp=path.join(app,'Assets.xcassets/Splash.imageset');fs.rmSync(sp,{recursive:true,force:true});fs.mkdirSync(sp,{recursive:true});
for(const f of ['splash.png','splash-dark.png'])fs.copyFileSync(path.join(src,f),path.join(sp,f));
fs.writeFileSync(path.join(sp,'Contents.json'),JSON.stringify({images:[{idiom:'universal',filename:'splash.png'},{idiom:'universal',filename:'splash-dark.png',appearances:[{appearance:'luminosity',value:'dark'}]}],info:{version:1,author:'xcode'}},null,2));
let x=fs.readFileSync(pl,'utf8');const put=(k,v)=>{if(!x.includes('<key>'+k+'</key>'))x=x.replace(/<\/dict>\s*<\/plist>\s*$/,`\t<key>${k}</key>\n\t${v}\n</dict>\n</plist>\n`)};
// what the system shows when it asks; the other languages are next to it (scripts/ios-strings.mjs)
const T=JSON.parse(fs.readFileSync(path.join(src,'permissions.json'),'utf8'));
for(const[k,v]of Object.entries(T.en))put(k,`<string>${v}</string>`);
put('CFBundleLocalizations','<array>'+Object.keys(T).map(l=>`<string>${l}</string>`).join('')+'</array>');
put('UIFileSharingEnabled','<true/>');put('LSSupportsOpeningDocumentsInPlace','<true/>');
// sign-in return for every cloud, as on Android
put('CFBundleURLTypes','<array><dict><key>CFBundleURLSchemes</key><array><string>app.smollspenda.family</string></array></dict></array>');
// the update button hands the new file over to SideStore or AltStore
put('LSApplicationQueriesSchemes','<array><string>sidestore</string><string>altstore</string></array>');
fs.writeFileSync(pl,x);console.log('iOS prepared.');
