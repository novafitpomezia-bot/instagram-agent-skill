const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();for(const [k,n,h] of [['s45','4x5',1350],['s916','9x16',1920]]){
const p=await b.newPage({viewport:{width:1080,height:h}});await p.goto('file://'+path.join(__dirname,'doccia-due-meta.html')+'#'+k);
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
console.log(n,await p.evaluate(()=>[document.fonts.check('800 72px Montserrat'),[...document.fonts].filter(x=>x.status=='loaded').length,document.querySelector('.b').getBoundingClientRect().bottom,[...document.querySelectorAll('.n')].map(e=>[e.scrollWidth,e.clientWidth])]));
await p.locator('#f').screenshot({path:path.join(__dirname,'out','DOCCIA2_'+n+'.png')});await p.close()}await b.close()})();
