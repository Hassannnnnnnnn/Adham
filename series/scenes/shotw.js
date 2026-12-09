const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:1});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(400);
await (await p.$('#W')).screenshot({path:'scene_woman.png'});
await p.evaluate(()=>{document.getElementById('bgl').style.display='none';document.body.style.background='transparent'});
await (await p.$('#W')).screenshot({path:'woman_cutout.png',omitBackground:true});
await b.close();})();
