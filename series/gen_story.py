import json, subprocess, re
V='/tmp/claude-0/s/266515401541/scratchpad/v/'
def dur(k): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',V+k+'.wav'],capture_output=True,text=True).stdout)
HEAD=open('ep2/index.html').read(); HEAD=HEAD[:HEAD.index('<script>\nconst {person')]
HEAD=re.sub(r'<title>[^<]*</title>','<title>نوتش برجر</title>',HEAD)
PRE='''<script>
const {person,cart,brand,burgerOpen,sparkle,bubble}=SC, ease=SC.ease, pr=SC.pr, street=K.street, DAY=K.DAY, DUSK=K.DUSK, NIGHT=K.NIGHT, burst=K.burst, N=(x,y,s,o={})=>person(x,y,s,Object.assign({notch:true},o));
const tri=(x,y,s,r)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><path d="M0,-60 L56,40 L-56,40 Z" fill="#ffc43d" stroke="#1b1a1b" stroke-width="9" stroke-linejoin="round"/><text y="26" text-anchor="middle" font-size="62" font-weight="900" fill="#1b1a1b" font-family="CairoL">!</text></g>`;
const win=(id,x,y,w,h,inner)=>`<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs><rect x="${x-14}" y="${y-14}" width="${w+28}" height="${h+28}" rx="10" fill="#7a5a3a" stroke="#1b1a1b" stroke-width="8"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#3d4466"/><g clip-path="url(#${id})">${inner}</g><rect x="${x}" y="${y+h-22}" width="${w}" height="22" fill="#6b4e30" stroke="#1b1a1b" stroke-width="6"/>`;
const stars=(t)=>{let s='';const r=NB.rand(5);for(let i=0;i<40;i++){s+=`<circle cx="${r()*1080}" cy="${r()*1100}" r="${2+r()*3}" fill="#fff" opacity="${.4+.6*Math.abs(Math.sin(t*2+i))}"/>`}return s};
const popv=(l,s)=>Math.max(0,NB.backOut(pr(l,s,s+.35)));
const qmark=(x,y,l)=>`<text x="${x}" y="${y-Math.abs(Math.sin(l*3))*20}" text-anchor="middle" font-size="190" font-weight="900" fill="#ffc43d" stroke="#1b1a1b" stroke-width="14" paint-order="stroke" font-family="CairoL">?</text>`;
'''
SCN={}
SCN['e2_p1']=("'sad'","street(t,DUSK,0)+cart(330,1500,1.25,{t,rot:0})+N(700,1560,1.75,{look:-1,aR:[20,0],aL:[20,0]})+qmark(780,820,l)")
SCN['e2_a2']=("'happy'","(()=>{const p=ease.out(pr(l,0,.6));return street(t,DAY,0)+brand(640+(1-p)*500,1500,1.55)+N(260,1560,1.75,{aR:[135,70],bob:Math.sin(l*9)*5})+`<g transform=\"translate(${360+Math.sin(l*9)*3},${1010+Math.sin(l*9)*5}) scale(.3)\">${NB.burger()}</g>`+(l>1?sparkle(500,980,22+Math.sin(l*6)*6,l*60):'')})()")
SCN['e2_a3']=("'sad'","(()=>{const w=150-80*ease.io(pr(l,.6,3.4)),w4=Math.sin(l*4)*30;return `<rect width=\"1080\" height=\"1920\" fill=\"#f2e7d3\"/><rect y=\"1300\" width=\"1080\" height=\"620\" fill=\"#c79a63\"/><rect y=\"1296\" width=\"1080\" height=\"12\" fill=\"#1b1a1b\"/>`+burgerOpen(540,1220,2.5,w,60*ease.io(pr(l,0,.5)))+`<g transform=\"translate(${760+Math.sin(l*3)*30},${820-Math.sin(l*3)*20}) rotate(-20)\"><circle r=\"120\" fill=\"rgba(190,230,255,.45)\" stroke=\"#1b1a1b\" stroke-width=\"16\"/><path d=\"M85,85 L190,190\" stroke=\"#1b1a1b\" stroke-width=\"26\" stroke-linecap=\"round\"/></g>`+N(190,1960,1.6,{look:1})+`<text x=\"250\" y=\"560\" font-size=\"58\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#1b1a1b\" font-family=\"Cairo\">الأسعار</text><path d=\"M250,${690-w4} L250,610 M216,${640-w4*.6} L250,600 L284,${640-w4*.6}\" stroke=\"#d6202e\" stroke-width=\"22\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"830\" y=\"560\" font-size=\"58\" font-weight=\"900\" text-anchor=\"middle\" fill=\"#1b1a1b\" font-family=\"Cairo\">الجودة</text><path d=\"M830,600 L830,${690+w4} M796,${650+w4*.6} L830,${700+w4*.6} L864,${650+w4*.6}\" stroke=\"#555\" stroke-width=\"22\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>`})()")
SCN['e2_a4']=("'fire'","burst(t,540,820)+N(540,1680+Math.sin(l*8)*6,2.2,{aR:[160,30],aL:[20,0]})+sparkle(190,500,40,l*80)+sparkle(900,640,32,-l*70)+sparkle(820,420,24,l*50)")
SCN['e2_a5']=("'happy'","(()=>{const z=1+.35*ease.io(pr(l,0,5)),bz=1.7-.55*ease.io(pr(l,0,5));return street(t,DAY,0)+brand(830,1500,bz,{shake:true,t})+cart(300,1500,1.3*z,{t,rot:0})+N(600,1560,1.6,{aR:[70,50],look:-1,bob:Math.sin(l*8)*5})+(()=>{let s='';for(let i=0;i<3;i++){const p=((l*.5+i/3)%1);s+=`<g transform=\"translate(${300+i*40},${1050-p*500}) scale(.25)\" opacity=\"${1-p}\">${NB.burger()}</g>`}return s})()+`<text x=\"540\" y=\"620\" text-anchor=\"middle\" font-size=\"150\" font-weight=\"900\" fill=\"#ffc43d\" stroke=\"#1b1a1b\" stroke-width=\"14\" paint-order=\"stroke\" font-family=\"CairoL\">VS</text>`})()")
SCN['e3_q1']=("'sad'","street(t,DUSK,0)+cart(330,1500,1.25,{t,rot:0})+N(700,1560,1.75,{look:-1,aR:[20,0],aL:[20,0]})+K.car(((l*180)%1500)-200,1470,.6,'#2a6bff',1,l)")
SCN['e3_q2']=("'sad'","(()=>{let c='';for(let i=0;i<2;i++){const d=i?-1:1,x=((l*330*d+i*700)%1700+1700)%1700-300;c+=K.car(x,1475,.7,i?'#d6202e':'#2a6bff',d,l)}let sw='';for(let i=0;i<3;i++){const p=((l*1.2+i/3)%1);sw+=`<path d=\"M${705+i*28},${935+p*110} q-9,-16 0,-26 q9,10 0,26\" fill=\"#7ec8ff\" stroke=\"#1b1a1b\" stroke-width=\"3\" opacity=\"${1-p}\"/>`}return street(t,DAY,l*10)+`<circle cx=\"860\" cy=\"260\" r=\"${120+8*Math.sin(l*3)}\" fill=\"#fff3b0\" stroke=\"#ffb300\" stroke-width=\"10\"/>`+c+cart(380,1500,1.5,{t,rot:0})+N(740,1560,1.75,{look:-1,aR:[110+Math.sin(l*5)*22,100]})+sw})()")
SCN['e3_q3']=("'happy'","(()=>{const dark=.5-.5*Math.cos(l*1.7),n=1+Math.floor(l*1.4),sc=Math.sin(l*15)*22,np=Math.min(6,1+Math.floor(l*1.5));let plates='';for(let i=0;i<np;i++)plates+=SC.plate(480,1110-i*16,1.1);return street(t,DAY,0)+`<rect width=\"1080\" height=\"1920\" fill=\"#14162b\" opacity=\"${dark*.65}\"/>`+`<rect x=\"190\" y=\"1108\" width=\"400\" height=\"22\" rx=\"6\" fill=\"#8b5a2b\" stroke=\"#1b1a1b\" stroke-width=\"7\"/><path d=\"M230,1130 V1500 M550,1130 V1500\" stroke=\"#1b1a1b\" stroke-width=\"14\"/>`+SC.bucket(300,1108,1.1,l)+plates+N(760,1560,1.75,{flip:-1,aR:[75,35+sc*.3],bob:Math.sin(l*15)*3})+SC.sponge(412+sc,1068,-20+sc,1)+`<text x=\"860\" y=\"640\" text-anchor=\"middle\" font-size=\"84\" font-weight=\"900\" fill=\"#fff\" stroke=\"#1b1a1b\" stroke-width=\"12\" paint-order=\"stroke\" font-family=\"Cairo\">اليوم ${n}</text>`})()")
SCN['e3_n1']=("'happy'","(()=>{let sp='';for(let i=0;i<6;i++){const q=((l*.9+i/6)%1);sp+=sparkle(250+i*100,1180-Math.sin(q*3.14)*60-i*18,10+22*Math.sin(q*3.14),q*200)}const sc=Math.sin(l*14)*28;return street(t,DAY,0)+cart(330,1500,1.5,{t,rot:0})+sp+SC.bucket(120,1560,1.0,l)+N(780,1560,1.75,{flip:-1,aR:[100,25+sc*.3],bob:Math.sin(l*14)*3})+SC.sponge(500+sc,1105,-10,1.1)})()")
SCN['e3_b4']=("'happy'","(()=>{const op=.5+.5*Math.sin(l*3);return street(t,DAY,0)+K.car(((l*300)%1600)-250,1475,.7,'#2a6bff',1,l)+cart(300,1500,1.3,{t,rot:0})+SC.fridge(640,1500,1.5,{open:op})+SC.fridge(790,1500,1.5)+person(((l*420)%1500)-200,1650,1.4,{shirt:'#2f9e6b',face:'flat',walk:l*9,bob:Math.abs(Math.sin(l*9))*6})+N(1000,1580,1.0,{flip:-1,aR:[20,0]})})()")
SCN['e3_b5']=("'sad'","(()=>{const s=1.25-.45*ease.io(pr(l,0,3));const lamp=`<rect x=\"130\" y=\"900\" width=\"18\" height=\"600\" fill=\"#3a3a44\" stroke=\"#1b1a1b\" stroke-width=\"6\"/><circle cx=\"139\" cy=\"880\" r=\"150\" fill=\"#ffd27a\" opacity=\".2\"/><circle cx=\"139\" cy=\"880\" r=\"34\" fill=\"#ffd27a\" stroke=\"#1b1a1b\" stroke-width=\"6\"/>`;const paper=`<g transform=\"translate(${((l*220)%1500)-200},${1560-Math.abs(Math.sin(l*4))*60}) rotate(${l*260})\"><rect x=\"-26\" y=\"-20\" width=\"52\" height=\"40\" fill=\"#fff\" stroke=\"#1b1a1b\" stroke-width=\"5\"/></g>`;return street(t,DUSK,0,false)+lamp+`<ellipse cx=\"540\" cy=\"1510\" rx=\"${300*s}\" ry=\"22\" fill=\"rgba(0,0,0,.25)\"/>`+`<g transform=\"translate(540,1500) scale(${s}) translate(-540,-1500)\">`+cart(400,1500,1.4,{t,rot:0})+N(700,1560,1.7,{look:-1})+`</g>`+paper})()")
SCN['e3_b6']=("'sad'","(()=>{const lean=Math.sin(l*3)*14,one=(x,y,id,dx,f)=>win(id,x,y,300,360,person(x+150+lean*dx,y+700,1.6,{face:f,shirt:['#8a4f7d','#4f8a6a','#c2563a'][dx+1],skin:['#c68e60','#e0b48a','#b57a4e'][dx+1],look:0,aL:[40+Math.sin(l*4)*20,40],aR:[0,0],bob:Math.sin(l*3+dx)*5}));return SC.sky('#a9b8d4','#e8dcc8')+`<rect y=\"110\" width=\"1080\" height=\"1250\" fill=\"#c9b79c\" stroke=\"#1b1a1b\" stroke-width=\"8\"/>`+one(70,330,'wa',-1,'frown')+one(710,330,'wb',1,'frown')+one(390,800,'wc',0,'frown')+`<rect y=\"1360\" width=\"1080\" height=\"560\" fill=\"#4a4a54\"/><rect y=\"1360\" width=\"1080\" height=\"16\" fill=\"#8d8d99\" stroke=\"#1b1a1b\" stroke-width=\"5\"/>`+cart(700,1590,1.15,{t,rot:0})+N(330,1690,1.5,{look:0})})()")
SCN['e3_b7']=("'fire'","(()=>{let f='';for(let i=0;i<10;i++){const left=i%2,x=left?110+(i*53)%170:800+(i*47)%170,p=((l*.75+i*.19)%1);f+=tri(x,-100+p*1300,.9,Math.sin(l*3+i)*18)}return burst(t,540,820)+f+N(540,1700+Math.sin(l*8)*5,2.15,{aL:[150,30],aR:[150,30]})+sparkle(260,620,36,l*80)+sparkle(850,560,30,-l*70)})()")
SCN['e4_r1']=("'happy'","SC.sky('#14162b','#3a2f5b')+stars(t)+SC.ground(1500,'#262630','#d8d8e0')+cart(330,1500,1.25,{t,rot:0})+N(700,1560,1.75,{aR:[155,20],look:0,bob:Math.sin(l*3)*4})")
SCN['e4_c2']=("'happy'","(()=>{const up=ease.io(pr(l,1.4,2.6));let pins='';SC.CITIES.forEach((c,i)=>{const p=popv(l,2.7+i*.35);if(p>0)pins+=SC.pin(SC.egX(c[0],900,90),SC.egY(c[1],760,560),p*.85)});return `<rect width=\"1080\" height=\"1920\" fill=\"#14162b\"/>`+stars(t)+`<g transform=\"translate(0,${up*1100})\">`+cart(540,1500,1.3,{t,rot:0})+N(840,1560,1.5,{aR:[150,20]})+`<use href=\"#logoimg\" transform=\"translate(540,${760+Math.sin(l*2)*14}) scale(${.55+.05*Math.sin(l*4)})\"/><circle cx=\"540\" cy=\"760\" r=\"${220+14*Math.sin(l*4)}\" fill=\"#ffc43d\" opacity=\".12\"/></g>`+`<g transform=\"translate(0,${(1-up)*1300})\">`+SC.egypt(90,560,900,760)+pins+`</g>`})()")
SCN['e4_c3']=("'happy'","(()=>{let pins='';[[-.9,.1],[.3,-.6],[1.0,.4],[-.4,.7],[.7,-.1],[-1.4,-.3],[.1,.2]].forEach((a,i)=>{const p=popv(l,.2+i*.2),ang=a[0]*2+l*.6;if(p>0&&Math.cos(ang)>-.2)pins+=SC.pin(540+Math.sin(ang)*330,860+a[1]*300,p*.8)});return `<rect width=\"1080\" height=\"1920\" fill=\"#14162b\"/>`+stars(t)+SC.globe(540,860,390,l*1.2)+pins})()")
SCN['e4_c4']=("'happy'","(()=>{const sunY=1500-520*ease.out(pr(l,0,4));let rays='';for(let i=0;i<14;i++){const a=i*Math.PI/7+t*.3;rays+=`<path d=\"M540,${sunY} L${540+Math.cos(a)*1500},${sunY+Math.sin(a)*1500} L${540+Math.cos(a+.1)*1500},${sunY+Math.sin(a+.1)*1500}Z\" fill=\"#ffe082\" opacity=\".18\"/>`}return SC.sky('#2d1b4e','#ff9f4a')+rays+`<circle cx=\"540\" cy=\"${sunY}\" r=\"190\" fill=\"#fff3b0\" stroke=\"#ffb300\" stroke-width=\"10\"/>`+SC.ground(1500,'#34343f','#d8d8e0')+cart(330,1500,1.4,{t,rot:0})+N(720,1560,1.8,{aL:[20,0],aR:[155,20],bob:Math.sin(l*3)*4})+sparkle(240,640,34,l*80)+sparkle(880,700,28,-l*60)})()")
SCN['e4_c5']=("'fire'","(()=>{const q=pr(l,0,5.5),ang=Math.PI*(1-q),sx=540+Math.cos(ang)*420,sy=1100-Math.sin(ang)*700,dark=(q>.45&&q<.75?.5:0);return street(t,DAY,0)+`<circle cx=\"${sx}\" cy=\"${sy}\" r=\"120\" fill=\"#fff3b0\" stroke=\"#ffb300\" stroke-width=\"10\"/>`+`<rect width=\"1080\" height=\"1920\" fill=\"#14162b\" opacity=\"${dark}\"/>`+cart(340,1500,1.4,{t,rot:0})+N(700,1560,1.75,{aL:[40,-95],aR:[40,-95]})})()")
SCN['e4_c6']=("'happy'","(()=>{const spots=[[240,0.1],[520,0.9],[800,1.7]];let ppl='';spots.forEach((s,i)=>{const q=ease.out(pr(l,s[1],s[1]+1.2)),x=(i%2?1250:-150)+(s[0]-(i%2?1250:-150))*q,arrived=q>=1,face=arrived?'wow':'smile';ppl+=person(x,1700,1.5,{shirt:['#2f9e6b','#8a4f7d','#c2563a'][i],skin:['#c68e60','#e0b48a','#b57a4e'][i],face,walk:arrived?null:l*10,flip:i%2?-1:1,bob:arrived?Math.sin(l*8+i)*4:Math.abs(Math.sin(l*10))*6,aR:arrived?[120,70]:[0,0]});if(arrived){ppl+=`<g transform=\"translate(${x+(i%2?-1:1)*90},${1180+Math.sin(l*8+i)*4}) scale(.26)\">${NB.burger()}</g>`+sparkle(x+(i%2?60:-60),760,28,l*100)+`<text x=\"${x}\" y=\"650\" text-anchor=\"middle\" font-size=\"110\" font-weight=\"900\" fill=\"#e8461e\" stroke=\"#1b1a1b\" stroke-width=\"10\" paint-order=\"stroke\" font-family=\"CairoL\">!</text>`}});return street(t,DAY,0)+cart(540,1500,1.15,{t,rot:0})+N(560,1500,1.15,{aR:[80,40],flip:-1,bob:Math.sin(l*8)*3})+ppl})()")
Q="'happy'","K.question(t,l)"
OUT="null","K.outro(l)"
# captions: line -> [(text,color,size,top,f0,f1)]
CAP={
'p1':[('كملت... وماسمعتش<br>كلامهم','#fff',84,260,0,.38),('بس إيه اللي خلاني<br>أبدأ أصلًا؟','#ffc43d',84,260,.4,.75),('تعالوا نرجع للأول','#fff',84,260,.77,1)],
'a2':[('كنت باكل من<br>براندات كبيرة','#fff',92,340,0,1)],
'a3':[('لقيت استغلال','#ffc43d',92,230,0,.42),('جودة اللحمة<br>بدأت تقل جدًا','#ffc43d',84,230,.45,1)],
'a4':[('فقررت','#fff',140,260,0,.35),('ده اللي هدخل فيه','#ffc43d',100,260,.38,1)],
'a5':[('هعمل فيه<br>أحسن حاجة','#fff',88,230,0,.5),('وأنافس البراندات<br>الكبيرة','#ffc43d',88,230,.52,1)],
'q1':[('ومن أول يوم وقفت فيه','#fff',84,260,0,.55),('الموضوع كان صعب','#ffc43d',92,260,.55,1)],
'q2':[('كنت بوقف بعربية<br>صغيرة في الشارع','#fff',88,330,0,1)],
'q3':[('كل يوم أفتح','#fff',96,240,0,.5),('وأغسل الحاجات كلها','#ffc43d',90,240,.52,1)],
'n1':[('أهم حاجة من أول يوم','#fff',84,240,0,.55),('النظافة','#ffc43d',140,240,.58,1)],
'b4':[('حتى التلاجات','#fff',92,240,0,.55),('كانت في الشارع','#ffc43d',92,240,.58,1)],
'b5':[('وكنت لوحدي','#fff',130,330,0,1)],
'b6':[('والسكان اللي حواليا','#fff',80,150,0,.45),('ما كانوش راضيين<br>عن الوقفة','#ffc43d',80,150,.48,1)],
'b7':[('كل يوم مشكلة','#fff',110,230,0,.5),('بس قررت أتحدى<br>كل ده','#ffc43d',92,230,.52,1)],
'q4':[('إيه أصعب حاجة واجهتها<br>في أول أي حاجة عملتها؟','#fff',70,300,0,.62),('اكتبوها لي في الكومنت','#ffc43d',64,640,.64,1)],
'r1':[('الحاجة الأكبر دي','#fff',92,230,0,.55),('كانت حلم','#ffc43d',110,230,.55,1)],
'c2':[('من أول يوم','#fff',84,260,0,.28),('اللوجو ده لازم<br>يفتح في مصر كلها','#ffc43d',78,210,.3,1)],
'c3':[('ويخرج برا<br>مصر كمان','#ffc43d',100,180,0,1)],
'c4':[('فقررت أقبل التحدي','#fff',96,240,0,.55),('بتوفيق من ربنا','#ffc43d',96,240,.58,1)],
'c5':[('وكنت مصمم','#fff',110,230,0,.25),('أفضل واقف على عربية<br>صغيرة في الشارع','#ffc43d',80,230,.27,.65),('وأفاجئ الناس بكواليتي','#fff',80,230,.67,1)],
'c6':[('والناس كانت بتيجي','#fff',96,230,0,.5),('وتتفاجئ من<br>الكواليتي','#ffc43d',92,230,.52,1)],
'r2':[('تفتكروا اللوجو ده<br>هيوصل لفين؟','#fff',78,330,0,.6),('اكتبولي في الكومنت','#ffc43d',64,640,.62,1)],
}
TEASE={'p2':'أول يوم وقفت فيه<br>في الشارع... إيه اللي حصل؟','q5':'كنت شايف حاجة<br>أكبر من العربية... إيه هي؟','r3':'والبوليس؟<br>في الحلقة الجاية'}
EPS={2:{'n':2,'lines':['p1','a2','a3','a4','a5','p2'],'scenes':[('e2_p1',['p1']),('e2_a2',['a2']),('e2_a3',['a3']),('e2_a4',['a4']),('e2_a5',['a5']),(None,['p2'])]},
     3:{'n':3,'lines':['q1','q2','q3','b4','b5','n1','b6','b7','q4','q5'],'scenes':[('e3_q1',['q1']),('e3_q2',['q2']),('e3_q3',['q3']),('e3_b4',['b4']),('e3_b5',['b5']),('e3_n1',['n1']),('e3_b6',['b6']),('e3_b7',['b7']),(Q,['q4']),(None,['q5'])]},
     4:{'n':4,'lines':['r1','c2','c3','c4','c5','c6','r2','r3'],'scenes':[('e4_r1',['r1']),('e4_c2',['c2']),('e4_c3',['c3']),('e4_c4',['c4']),('e4_c5',['c5']),('e4_c6',['c6']),(Q,['r2']),(None,['r3'])]}}
GAP=.5
for e,cfg in EPS.items():
    T={}; t=.3
    for k in cfg['lines']: d=dur(k); T[k]=(t,t+d); t+=d+GAP
    total=round(T[cfg['lines'][-1]][1]+1.4,1)
    sc=[]; n=len(cfg['scenes'])
    for i,(key,names) in enumerate(cfg['scenes']):
        a=0 if i==0 else round(T[names[0]][0]-.3,2); b=total if i==n-1 else round(T[names[-1]][1]+.4,2)
        if key is None: hero="null"; draw="K.outro(l)"
        elif isinstance(key,tuple): hero,draw=key
        else: hero,draw=SCN[key]
        sc.append(f"{{a:{a},b:{b},hero:{hero},draw:(t,l)=>{draw}}}")
    caps=[]
    for k in cfg['lines']:
        s,en=T[k]; d=en-s+.25
        for (txt,col,size,top,f0,f1) in CAP.get(k,[]):
            caps.append(f"{{a:{round(s+f0*d,2)},b:{round(s+f1*d,2)},top:{top},size:{size},html:'{txt}',color:'{col}'}}")
    last=cfg['lines'][-1]; ls=T[last][0]
    caps.append(f"{{a:{round(ls-.1,2)},b:{total},top:1130,size:78,html:'الحلقة {e} من 30',color:'#e8461e'}}")
    caps.append(f"{{a:{round(ls+.2,2)},b:{total},top:1310,size:66,html:'{TEASE[last]}',color:'#fff'}}")
    html=HEAD+PRE+"const scenes=["+",\n ".join(sc)+"];\nconst caps=["+",\n ".join(caps)+f"];\nStory.init({{dur:{total},scenes,caps}});\n</script></body></html>\n"
    open(f'ep{e}/index.html','w').write(html)
    # cues + mix
    nsc=[round(max(0,T[names[0]][0]-.3),2) for _,names in cfg['scenes']]
    sfx=[[0.2,'boom',0.4]]+[[s,'whoosh'] for s in nsc[1:]]+[[round(s+.15,2),'pop'] for s in nsc]
    json.dump({'duration':total,'music_start':2.5,'calm_until':total-9,'music_end':total-0.8,'sfx':sfx},open(f'ep{e}/cues.json','w'))
    ins=[f'out/ep{e}_music.wav']+[V+k+'.wav' for k in cfg['lines']]
    fc='[0]volume=0.28[m];'+';'.join(f"[{i+1}]adelay={int(T[k][0]*1000)}|{int(T[k][0]*1000)},volume=1.8[v{i}]" for i,k in enumerate(cfg['lines']))
    fc+=';[m]'+''.join(f'[v{i}]' for i in range(len(cfg['lines'])))+f"amix=inputs={len(cfg['lines'])+1}:normalize=0:duration=longest[o]"
    cmd=['ffmpeg','-nostdin','-v','error','-y']
    for i in ins: cmd+=['-i',i]
    cmd+=['-filter_complex',fc,'-map','[o]','-t',str(total),f'out/ep{e}_mix.wav']
    open(f'mix{e}.sh','w').write(' '.join("'%s'"%c if (' ' in c or ';' in c or '[' in c) else c for c in cmd)+'\n')
    print(e,total,{k:(round(a,1),round(b,1)) for k,(a,b) in T.items()})
