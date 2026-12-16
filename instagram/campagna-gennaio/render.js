// Uso: node render.js            -> rifà tutte le creatività in out/
//      node render.js A1 A4      -> solo quelle
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const dir=__dirname;const all=JSON.parse(fs.readFileSync(path.join(dir,'creativita.json')));
const only=process.argv.slice(2);const b=await chromium.launch();
for(const c of all.filter(x=>!only.length||only.includes(x.id)))for(const fm of ['916','45']){
 const p=await b.newPage({viewport:{width:1080,height:fm==='916'?1920:1350}});
 await p.goto('file://'+path.join(dir,'kit.html')+'#'+encodeURIComponent(JSON.stringify({...c,formato:fm})));
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
 await p.locator('#f').screenshot({path:path.join(dir,'out',`${c.id}_${fm==='916'?'9x16':'4x5'}.png`)});await p.close();}
await b.close();})();
