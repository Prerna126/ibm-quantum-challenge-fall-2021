import json, numpy as np, soundfile as sf, sys
from kokoro_onnx import Kokoro
D="/tmp/claude-0/s/554314768546/scratchpad/"
k=Kokoro(D+"tts/kokoro-v1.0.onnx", D+"tts/voices-v1.0.bin")
lines=[
 ("A","What should you do if someone leaves you on read?"),
 ("B","Step one. Stay calm."),
 ("C","Step two. Make sure the message actually sent."),
 ("C","It did. They read it at 2:47."),
 ("D","Step three. Send a casual follow-up."),
 ("E","Still nothing? Time to go analog."),
 ("E","Write it on a giant sign."),
 ("F","Walk it over to their house."),
 ("G","Stand outside their window, and wait."),
 ("G","Patience is key."),
 ("H","Eventually, they'll reply."),
]
voice=sys.argv[1] if len(sys.argv)>1 else "am_michael"
sr=24000; out=[]; t=0.3; tl=[]
out.append(np.zeros(int(sr*0.3)))
for sc,txt in lines:
    a,sr=k.create(txt.replace("2:47","two forty seven"),voice=voice,speed=1.08,lang="en-us")
    # trim silence
    idx=np.where(np.abs(a)>0.01)[0]; a=a[max(idx[0]-200,0):idx[-1]+400]
    d=len(a)/sr; tl.append({"scene":sc,"text":txt,"start":round(t,3),"end":round(t+d,3)})
    out.append(a); gap=0.28; out.append(np.zeros(int(sr*gap))); t+=d+gap
out.append(np.zeros(int(sr*2.2))); t+=2.2
sf.write(D+"build/voice.wav",np.concatenate(out),sr)
json.dump({"duration":round(t,3),"lines":tl},open(D+"build/timeline.json","w"),indent=1)
print(round(t,2))
