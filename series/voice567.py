import json,urllib.request,subprocess,os,sys
V='/tmp/claude-0/s/266515401541/scratchpad/v/'
L={
'e5_1':"[steady] الحي كان بييجي... ومش موافق على وقفة العربية.",
'e5_2':"[calm] وكل ما الناس تكتر على العربية، الحمد لله... الضغط كان بيزيد.",
'e5_3':"[steady] والناس بدأت تشتكي.",
'e5_4':"[steady] وبدأ الحي يشيل العربية... مرة.",
'e5_5':"[calm] واتنين... وتلاتة.",
'e5_6':"[calm] وكل مرة... كنت بروح أدفع الميزانية كلها اللي معايا، عشان أطلّع العربية.",
'e5_7':"[quietly] واضطريت أبدأ من جديد.",
'e5_8':"[steady] بس الحي مكانش لوحده اللي بيجي الشارع... تفتكروا مين التاني؟ في الحلقة الجاية.",
'e6_1':"[warmly] وكان بييجي الشارع كمان... بتوع الصحة.",
'e6_2':"[playful] والحمد لله... عمرهم ما قالولي حاجة خالص.",
'e6_3':"[calm] لأني دايمًا واقفة لابسة الجلوفز... ولابسة الهيرنت.",
'e6_4':"[chuckles] وكانوا بييجوا... [laughs] ياكلوا مننا! ههههه",
'e6_5':"[warmly] وكانوا مبسوطين جدًا من اللي بنعمله، حتى وهم في الشارع.",
'e6_6':"[steady] بس لسه في ناس مش راضية... السكان. وقررت أعمل حاجة. في الحلقة الجاية.",
'e7_1':"[steady] وطلعت للسكان كلهم... أدّوقهم من طعم الأكل.",
'e7_2':"[calm] وقلتلهم إني مش هعمل لهم إزعاج تاني.",
'e7_3':"[warmly] وبدأت أدّوقهم من الأكل اللي بنعمله.",
'e7_4':"[warmly] وبدأوا يحبّونا جدًا.",
'e7_5':"[warmly] حتى بقوا دايمًا يسألوني: محتاجة حاجة؟ نساعدك في حاجة؟",
'e7_6':"[determined] ولما الشرطة تيجي، أو الحي علشان يرفعوا العربية... السكان هم اللي بيقفوا جنبنا.",
'e7_7':"[steady] ومن هنا... الحكاية بدأت تكبر. في الحلقة الجاية.",
'e8_1':"[steady] ووسط كل المشاكل دي... وصعوبة الوقفة في الشارع...",
'e8_2':"[determined] كنت دايمًا مركّزة على أعلى كواليتي... وبالذات في اللحمة.",
'e8_3':"[warmly] لأن الفكرة كلها من الأول... إن الزبون اللي يجي ياكل عندنا، يحس إنه بياكل في البيت.",
'e8_4':"[calm] وكانت من أكبر الصعوبات... إن الطعم يفضل زي الأول... في كل مرة.",
'e8_5':"[steady] تفتكروا عملت إيه عشان الطعم يفضل زي ما هو؟ في الحلقة الجاية.",
}
only=sys.argv[1:] 
for k,t in L.items():
    if only and k not in only: continue
    b=json.dumps({"text":t,"model_id":"eleven_v3","voice_settings":{"stability":0.15,"similarity_boost":0.8,"style":0.55}}).encode()
    r=urllib.request.Request("https://api.elevenlabs.io/v1/text-to-speech/pFZP5JQG7iQjIQuC4Bku?output_format=mp3_44100_128",b,{"xi-api-key":os.environ["XI"],"Content-Type":"application/json"})
    open(V+k+'.mp3','wb').write(urllib.request.urlopen(r,timeout=90).read())
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',V+k+'.mp3','-ar','44100','-ac','1',V+k+'.wav'],check=True)
    print(k,subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',V+k+'.wav'],capture_output=True,text=True).stdout.strip(),flush=True)
