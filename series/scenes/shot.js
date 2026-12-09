const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1080},deviceScaleFactor:1});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(400);
for(const id of ['A','B','C']){await (await p.$('#'+id)).screenshot({path:`scene_${id}.png`});}
await b.close();})();
