/* Added to config.js of a test copy of the app (scripts/emulator-check.sh, ios.yml), never of a published one: runs inside the real app on an emulator and writes what it finds to Documents/probe.txt. */
setTimeout(async()=>{const P=Capacitor.Plugins,out=[],t=async(n,f)=>{let r;try{r=await Promise.race([Promise.resolve(f()),new Promise(z=>setTimeout(z,8000,'no answer in 8 s (waiting for the person?)'))])}catch(e){r='ERROR '+(e&&e.message||e)}out.push(n+'='+(typeof r==='string'?r:JSON.stringify(r)))};
 await t('version',()=>APPV);
 await t('keys',async()=>{const o=await CN.store.get('probe');if(o)return 'kept '+o.v+' '+o.big.length;await CN.store.set('probe',{v:'áé€漢',big:'x'.repeat(9000)});await CN.store.set('probe2',[1,2]);return 'written'});
 await t('keys2',()=>CN.store.get('probe2'));await t('never saved',()=>CN.store.get('probe-none'));await t('degraded',()=>CN.store.degraded||0);
 await t('crypto',()=>!!(crypto&&crypto.subtle));
 await t('unlock',()=>P.NativeBiometric.isAvailable({useFallback:true}));
 await t('files',async()=>{await P.Filesystem.writeFile({path:'p.txt',data:btoa('abc'),directory:'CACHE'});return(await P.Filesystem.readFile({path:'p.txt',directory:'CACHE'})).data.trim()});
 await t('reminder',async()=>{await P.LocalNotifications.schedule({notifications:[{id:7999,title:'t',body:'b',isExactNotification:typeof ntExact==='function'&&ntExact(),schedule:{at:new Date(Date.now()+36e5),allowWhileIdle:true}}]});return(await P.LocalNotifications.getPending()).notifications.filter(x=>x.id===7999).length});
 await t('insets',()=>{const d=document.createElement('div');d.style.setProperty('position','fixed');d.style.setProperty('height','env(safe-area-inset-top,0px)');d.style.setProperty('width','env(safe-area-inset-bottom,0px)');document.body.append(d);const r=[d.offsetHeight,d.offsetWidth,innerWidth,innerHeight];d.remove();return r});
 await t('bars',async()=>P.PhoneSystem&&Capacitor.getPlatform()==='android'?(await P.PhoneSystem.bars({bg:PCUR.bg,dark:false}),await P.PhoneSystem.lan(),await P.PhoneSystem.unmoved()):'none');
 await t('errors',()=>{try{return JSON.parse(localStorage.getItem('smollspenda-errors')||'[]').slice(-5)}catch(e){return String(e)}});
 await P.Filesystem.writeFile({path:'probe.txt',data:out.join('\n')+'\n',directory:'DOCUMENTS',encoding:'utf8'})},9000);
