import json, numpy as np, soundfile as sf, sys
from kokoro_onnx import Kokoro
D="/tmp/claude-0/s/554314768546/scratchpad/"
ep=sys.argv[1]
k=Kokoro(D+"tts/kokoro-v1.0.onnx", D+"tts/voices-v1.0.bin")
spec=json.load(open(f"ep/{ep}.lines.json"))
sr=24000; out=[np.zeros(int(sr*0.3))]; t=0.3; tl=[]
for ln in spec["lines"]:
    a,sr=k.create(ln.get("say",ln["text"]),voice=ln.get("voice","am_michael"),speed=ln.get("speed",1.08),lang=ln.get("lang","en-us"))
    idx=np.where(np.abs(a)>0.01)[0]; a=a[max(idx[0]-200,0):idx[-1]+400]
    d=len(a)/sr; tl.append({"text":ln["text"],"start":round(t,3),"end":round(t+d,3)})
    gap=ln.get("gap",0.28); out+= [a,np.zeros(int(sr*gap))]; t+=d+gap
tail=spec.get("tail",2.2); out.append(np.zeros(int(sr*tail))); t+=tail
sf.write(f"ep/{ep}.voice.wav",np.concatenate(out),sr)
json.dump({"duration":round(t,3),"lines":tl},open(f"ep/{ep}.timeline.json","w"),indent=1)
print(ep,round(t,2),[ (l['start'],l['text'][:20]) for l in tl])
