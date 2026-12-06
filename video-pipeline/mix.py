import numpy as np, soundfile as sf, json
v,sr=sf.read('voice.wav'); n=len(v); t=np.arange(n)/sr
def env(x,a,d): e=np.minimum(1,x/a)*np.exp(-x/d); return e
music=np.zeros(n)
# lo-fi chord loop: Fmaj7 - Em7 - Dm7 - Cmaj7, 2s each at 60bpm-ish
chords=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]]
f=lambda m:440*2**((m-69)/12)
for i,st in enumerate(np.arange(0,t[-1],2.0)):
    ch=chords[i%4]; s=int(st*sr); L=min(int(2.2*sr),n-s); x=np.arange(L)/sr
    for m in ch: music[s:s+L]+=0.05*np.sin(2*np.pi*f(m)*x)*(np.minimum(1,x/.3))*np.exp(-x/1.6)
    # pluck melody
    for j,m in enumerate([ch[3]+12,ch[2]+12,ch[1]+12,ch[2]+12]):
        ps=s+int(j*.5*sr); PL=min(int(.5*sr),n-ps)
        if PL>0: xx=np.arange(PL)/sr; music[ps:ps+PL]+=0.035*np.sin(2*np.pi*f(m)*xx)*np.exp(-xx/.15)
    # soft kick + hat
    for j in range(4):
        ks=s+int(j*.5*sr); KL=min(int(.25*sr),n-ks)
        if KL>0:
            xx=np.arange(KL)/sr
            if j%2==0: music[ks:ks+KL]+=0.12*np.sin(2*np.pi*(55+60*np.exp(-xx/.03))*xx)*np.exp(-xx/.09)
            else: music[ks:ks+KL]+=0.03*np.random.randn(KL)*np.exp(-xx/.02)
music=np.convolve(music,np.ones(6)/6,'same')
fade=np.ones(n); fe=int(1.5*sr); fade[-fe:]=np.linspace(1,0,fe)
sfx=np.zeros(n)
def add(at,sig):
    s=int(at*sr); L=min(len(sig),n-s); sfx[s:s+L]+=sig[:L]
x=np.arange(int(.12*sr))/sr
pop=0.35*np.sin(2*np.pi*(900+900*np.exp(-x/.02))*x)*np.exp(-x/.035)
x2=np.arange(int(.6*sr))/sr
ding=0.22*(np.sin(2*np.pi*1318*x2)+.5*np.sin(2*np.pi*1760*x2))*np.exp(-x2/.18)
x3=np.arange(int(1.2*sr))/sr
boom=0.5*np.sin(2*np.pi*(45+80*np.exp(-x3/.08))*x3)*np.exp(-x3/.45)+0.15*np.sin(2*np.pi*220*x3*(1+.02*np.sin(30*x3)))*np.exp(-x3/.3)
TL=json.load(open('timeline.json'))['lines']; st=lambda i:TL[i]['start']-.12
add(st(4)+1.05,pop); add(st(4)+1.7,pop*.4)
add(st(5)+.9,boom)
add(st(10)+.9,ding)
out=v*1.0+music*0.55*fade+sfx
out=out/np.max(np.abs(out))*0.95
sf.write('mix.wav',out,sr)
