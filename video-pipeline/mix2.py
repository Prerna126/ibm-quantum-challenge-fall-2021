import numpy as np, soundfile as sf, json, sys
ep=sys.argv[1]; rs=np.random.RandomState(1)
v,sr=sf.read(f'ep/{ep}.voice.wav'); n=len(v); T=n/sr
f=lambda m:440*2**((m-69)/12)
progs={'ep2':[[57,60,64,67],[53,57,60,64],[48,52,55,59],[55,59,62,65]],
       'ep3':[[50,53,57,60],[55,59,62,65],[48,52,55,59],[53,57,60,64]],
       'ep4':[[52,55,59,62],[48,52,55,59],[55,59,62,66],[50,54,57,60]]}
chords=progs.get(ep,progs['ep2']); bar={'ep2':2.0,'ep3':1.8,'ep4':1.7}.get(ep,2.0)
music=np.zeros(n)
for i,st in enumerate(np.arange(0,T,bar)):
    ch=chords[i%4]; s=int(st*sr); L=min(int((bar+.2)*sr),n-s); x=np.arange(L)/sr
    for m in ch: music[s:s+L]+=0.05*np.sin(2*np.pi*f(m)*x)*np.minimum(1,x/.3)*np.exp(-x/1.6)
    for j,m in enumerate([ch[3]+12,ch[2]+12,ch[1]+12,ch[2]+12]):
        ps=s+int(j*bar/4*sr); PL=min(int(bar/4*sr),n-ps)
        if PL>0: xx=np.arange(PL)/sr; music[ps:ps+PL]+=0.035*np.sin(2*np.pi*f(m)*xx)*np.exp(-xx/.15)
    for j in range(4):
        ks=s+int(j*bar/4*sr); KL=min(int(.25*sr),n-ks)
        if KL>0:
            xx=np.arange(KL)/sr
            if j%2==0: music[ks:ks+KL]+=0.12*np.sin(2*np.pi*(55+60*np.exp(-xx/.03))*xx)*np.exp(-xx/.09)
            else: music[ks:ks+KL]+=0.03*rs.randn(KL)*np.exp(-xx/.02)
music=np.convolve(music,np.ones(6)/6,'same')
fade=np.ones(n); fe=int(1.5*sr); fade[-fe:]=np.linspace(1,0,fe)
def X(d): return np.arange(int(d*sr))/sr
def S(kind):
    if kind=='pop': x=X(.12); return .35*np.sin(2*np.pi*(900+900*np.exp(-x/.02))*x)*np.exp(-x/.035)
    if kind=='pop2': x=X(.1); return .22*np.sin(2*np.pi*(1400+500*np.exp(-x/.015))*x)*np.exp(-x/.03)
    if kind=='ding': x=X(.6); return .22*(np.sin(2*np.pi*1318*x)+.5*np.sin(2*np.pi*1760*x))*np.exp(-x/.18)
    if kind=='boom': x=X(1.2); return .5*np.sin(2*np.pi*(45+80*np.exp(-x/.08))*x)*np.exp(-x/.45)+.15*np.sin(2*np.pi*220*x)*np.exp(-x/.3)
    if kind=='whoosh':
        x=X(.6); nz=rs.randn(len(x)); nz=np.convolve(nz,np.ones(12)/12,'same'); return .5*nz*np.sin(np.pi*x/.6)**2
    if kind=='type': x=X(.03); return .25*rs.randn(len(x))*np.exp(-x/.005)
    if kind=='step': x=X(.12); return .45*np.sin(2*np.pi*(90+60*np.exp(-x/.02))*x)*np.exp(-x/.04)
    if kind=='slap': x=X(.08); return .5*rs.randn(len(x))*np.exp(-x/.012)
    if kind=='chew': x=X(.12); nz=np.convolve(rs.randn(len(x)),np.ones(4)/4,'same'); return .35*nz*np.exp(-x/.03)*(1+np.sin(2*np.pi*30*x))
    if kind=='squish': x=X(.3); nz=np.convolve(rs.randn(len(x)),np.ones(20)/20,'same'); return .9*nz*np.sin(np.pi*x/.3)*(1+.5*np.sin(2*np.pi*(8+30*x)*x))
    if kind=='sparkle':
        out=np.zeros(int(1.0*sr))
        for j,m in enumerate([84,88,91,96,100]):
            x=X(.4); s=int(j*.07*sr); out[s:s+len(x)]+=.12*np.sin(2*np.pi*f(m)*x)*np.exp(-x/.1)
        return out
    if kind=='drone': x=X(1.8); return .25*(np.sin(2*np.pi*55*x)+.6*np.sin(2*np.pi*58.3*x)+.3*np.sin(2*np.pi*233*x))*np.minimum(1,x/.3)*np.minimum(1,(1.8-x)/.4)
    if kind=='thud': x=X(.4); return .7*np.sin(2*np.pi*(50+70*np.exp(-x/.03))*x)*np.exp(-x/.08)+.2*rs.randn(len(x))*np.exp(-x/.02)
    if kind=='plane': x=X(2.3); return .12*np.sign(np.sin(2*np.pi*(95+10*np.sin(2*np.pi*.4*x))*x))*np.minimum(1,x/.5)*np.minimum(1,(2.3-x)/.6)*(np.convolve(np.ones(len(x)),[1],'same'))
    if kind in('laugh','scream'): w,_=sf.read(f'sfx_{kind}.wav'); return w
    if kind=='tick': # clock ticking for 2.5s
        out=np.zeros(int(2.8*sr))
        for i in range(6):
            x=X(.03); s=int(i*.5*sr); out[s:s+len(x)]+=.25*np.sin(2*np.pi*2500*x)*np.exp(-x/.006)
        return out
    if kind=='ring': # marimba-ish ringtone, repeating
        out=np.zeros(int(4.0*sr)); mel=[76,83,81,76,79,83]
        for r in range(2):
            for j,m in enumerate(mel):
                x=X(.35); s=int((r*1.4+j*.14)*sr)
                if s+len(x)<len(out): out[s:s+len(x)]+=.16*(np.sin(2*np.pi*f(m)*x)+.3*np.sin(2*np.pi*f(m)*4*x))*np.exp(-x/.12)
        return out
sfx=np.zeros(n)
for at,kind,g in json.load(open(f'ep/{ep}.sfx.json')):
    sig=S(kind)*g; s=int(at*sr); L=min(len(sig),n-s)
    if L>0: sfx[s:s+L]+=sig[:L]
duck=1.0
out=v+music*0.5*fade+sfx
out=out/np.max(np.abs(out))*0.95
sf.write(f'ep/{ep}.mix.wav',out,sr); print(ep,'mixed')
