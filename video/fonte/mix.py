import numpy as np,subprocess
from scipy.io import wavfile
from scipy.signal import butter,sosfilt,resample_poly
SR=44100;D=44.75;N=int(SR*D);rg=np.random.default_rng(7);t=np.arange(N)/SR
def bp(x,a,b,o=2):return sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),x)
KO=[0,5.4,9.9,13.3,14.02,18.6,43];KN=[0,5.85,11.1,14.9,15.62,20.35,44.75]
def Wp(x):return float(np.interp(x,KO,KN))
def env(pts):return np.interp(t,[Wp(a) for a,_ in pts],[b for _,b in pts])
def stretch(f,out,tempo,pitch=1):subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-af',f'rubberband=tempo={tempo}:pitch={pitch}:formant=preserved',out],check=True)
def load(f):
    r,a=wavfile.read(f);a=a.astype(float)/32768;a=a if a.ndim==1 else a.mean(1);return resample_poly(a,SR,r)
def put(b,x,at,g=1):
    i=int(at*SR);x=x[:max(0,N-i)];b[i:i+len(x)]+=x*g
nar=np.zeros(N);last=0
V=[('tk/n1_2.wav',.12,1.09),('tk/n2_2.wav',5.95,1.10),('tk/n3_3.wav',11.35,1.07),('tk/n4a_1.wav',15.2,1.08),('tk/n4b_4.wav',16.55,1.23),('tk/n4c_2.wav',19.05,1.06),('gabi.wav',20.37,1.0),('G1.wav',0,1.0),
 ('tk/n6a_4.wav',25.0,1.08),('tk/n6b_3.wav',28.1,1.06),('tk/n6c_2.wav',29.72,1.22),('tk/n6d_1.wav',31.6,1.0),('bateu.wav',32.6,1.0),('G2.wav',33.0,1.0),('tk/n7_1.wav',36.02,1.05)]
for f,at,tp in V:
    if tp!=1:stretch(f,'_t.wav',tp);x=load('_t.wav')
    else:x=load(f)
    if f[0]=='G':at=max(at,last+.04)
    x/=np.sqrt((x[abs(x)>.02]**2).mean())/.24
    print(f,at,'->',round(at+len(x)/SR,2),'OVERLAP' if at<last-.02 else '');last=at+len(x)/SR
    x=sosfilt(butter(2,90,'high',fs=SR,output='sos'),x);x=np.tanh(x*1.5)/np.tanh(1.5);put(nar,x,at,.85)
# torcida: ruído com formantes + vozes sintetizadas ao longe
no=rg.standard_normal(N);bed=bp(no,250,900)*1.0+bp(rg.standard_normal(N),900,2400)*.45
lfo=1+.25*np.sin(2*np.pi*.7*t)*np.sin(2*np.pi*.23*t+1)
level=env([(0,.25),(1,.5),(1.7,.3),(6.9,.35),(7.35,.75),(9.4,.4),(9.9,.16),(13.2,.18),(15,.4),(17.5,.6),(18.4,.45),(18.8,1.5),(20.8,1.2),(23,.7),(24.5,.55),(27,.65),(29.2,.4),(29.7,.14),(30.9,.14),(31.12,.5),(31.25,1.9),(33.5,1.5),(34.9,1.2),(35,.35),(35.7,.35),(35.85,1.7),(37,1.3),(40,1.0),(43,.5)])
crowd=bed*lfo*level*.16
def roar(at,dur,g):
    n=int(dur*SR);tt=np.arange(n)/SR;o=np.zeros(n)
    for i in range(46):
        f=rg.uniform(150,420)*(1+.10*np.exp(-tt*1.5)-.10*tt/dur+.012*np.sin(2*np.pi*rg.uniform(4,7)*tt+i));ph=2*np.pi*np.cumsum(f)/SR
        o+=sum(np.sin(k*ph)/k for k in range(1,7))*np.clip((tt-rg.uniform(0,.25))/.15,0,1)
    o=bp(o,350,1500)*np.exp(-tt*1.1/dur*2);return o/abs(o).max()*g
put(crowd,roar(7.4,2,.18),Wp(7.4));put(crowd,roar(18.85,3.6,.36),Wp(18.85));put(crowd,roar(31.18,4.6,.46),Wp(31.18));put(crowd,roar(35.75,2.6,.32),Wp(35.75));put(crowd,roar(37.4,3.5,.25),Wp(37.4))
mus=np.zeros(N);sfx=np.zeros(N);_p=put
def put(b,x,at,g=1):_p(b,x,at if b is mus else Wp(at),g)
def tt_(d):return np.arange(int(d*SR))/SR
def thump(f0=150,f1=45,d=.28,c=.5):
    q=tt_(d);x=np.sin(2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-q*30))/SR)*np.exp(-q*14);return x+c*bp(rg.standard_normal(len(q)),800,4000)*np.exp(-q*90)
def whoosh(d=.45,a=400,b=3000):
    q=tt_(d);n=rg.standard_normal(len(q));return (bp(n,a,b)*np.sin(np.pi*q/d)**2)
def netfx():
    q=tt_(.6);return bp(rg.standard_normal(len(q)),1800,7000)*np.exp(-q*8)*(.6+.4*np.sin(2*np.pi*23*q))
for a,g in[(6.15,.35),(7.02,1),(14.02,.6),(16.23,.9),(17.31,.9),(18.60,1),(23.6,.4),(24.42,1.1),(27.27,.8),(28.25,.35),(28.5,.35),(30.27,1.4)]:put(sfx,thump(),a,.62*g)
for q in np.arange(15.0,16.2,.36):put(sfx,thump(110,60,.12),q,.3)
for a in(7.35,18.83,31.15):put(sfx,netfx(),a,.3);put(sfx,thump(90,32,.8,.1),a,.8)
for a in(1.5,5.2,8.0,9.7,11.0,13.1,14.6,16.3,17.4,20.65,23.0,24.45,26.4,32.8,36.7):put(sfx,whoosh(),a,.30)
put(sfx,whoosh(1.6,300,1600),24.95,.35);put(sfx,whoosh(.9,200,1200),30.3,.45)
def whistle(d):q=tt_(d);return np.sin(2*np.pi*(2850*q)+6*np.sin(2*np.pi*38*q))*np.clip(q/.02,0,1)*np.clip((d-q)/.05,0,1)
put(sfx,whistle(.45),.05,.10)
for q in(33.05,33.35):put(sfx,whistle(.2),q,.09)
put(sfx,whistle(.75),33.65-.05,.09)
for i,q in enumerate(np.linspace(9.95,10.9,14)):put(sfx,np.sin(2*np.pi*1200*tt_(.03))*np.exp(-tt_(.03)*120),q,.22)
for q in list(np.arange(11.2,13.1,.72))+list(np.arange(28.75,30.9,.6)):put(sfx,thump(75,42,.3,0),q,.8);put(sfx,thump(70,40,.3,0),q+.2,.55)
# música original: pad + baixo + percussão
hz=lambda m:440*2**((m-69)/12)
def pad(ms,a,d,g,br=1200):
    d=d*(1.17 if a<13.3 else 1.03)
    q=tt_(d);o=np.zeros(len(q))
    for m in ms:
        for de in(-.06,.05):
            f=hz(m+de);o+=sum(np.sin(2*np.pi*f*k*q+k*de*9)/k**1.3 for k in range(1,9))
    o=sosfilt(butter(2,br,'low',fs=SR,output='sos'),o)*np.clip(q/.35,0,1)*np.clip((d-q)/.4,0,1);put(mus,o,Wp(a),g/len(ms))
A=[(0,[45,52,57,60]),(2.7,[41,53,57,60]),(5.4,[38,50,53,57]),(7.35,[40,52,56,59]),(9.9,[45,52,57,59]),(11.6,[41,48,53,60])]
for i,(a,m) in enumerate(A):pad(m,a,(A[i+1][0] if i+1<len(A) else 13.4)-a+.3,.16)
for a,m in[(13.3,[45,57,60,64]),(15,[41,57,60,65]),(16.6,[43,59,62,67]),(23.2,[45,57,60,64]),(25,[41,57,60,65]),(26.6,[43,55,59,62])]:pad(m,a,1.8,.15,1800)
for a,m in[(18.85,[48,60,64,67,72]),(20.8,[43,59,62,67,71]),(22,[45,57,60,64,69])]:pad(m,a,2.0 if a<20 else 1.3,.18,3000)
pad([33,45,52],28.4,2.8,.2,700)
seq=[[48,60,64,67,72],[43,59,62,67,74],[45,60,64,69,72],[41,60,65,69,72]]
for i in range(7):pad(seq[i%4] if i<6 else [48,60,64,67,76],31.18+i*1.75,2.05 if i<6 else 1.4,.2,3600)
def mel(m,a,d,g=.09):
    q=tt_(d);f=hz(m)*(1+.004*np.sin(2*np.pi*5.5*q)*np.clip(q*3,0,1));ph=2*np.pi*np.cumsum(f)/SR;o=sum(np.sin(k*ph)/k for k in range(1,9))*np.clip(q/.03,0,1)*np.clip((d-q)/.12,0,1);put(mus,sosfilt(butter(1,2600,'low',fs=SR,output='sos'),o),Wp(a),g)
for i in range(6):
    b=31.18+i*1.75
    for m,o,d in[[(76,0,.8),(79,.875,.8)],[(83,0,1.2),(79,1.3,.42)],[(81,0,.8),(84,.875,.8)],[(84,0,1.1),(81,1.3,.42)]][i%4]:mel(m,b+o,d,.055)
def shk(a,g):q=tt_(.06);put(mus,bp(rg.standard_normal(len(q)),5000,11000)*np.exp(-q*60),a,g)
def snr(a,g):q=tt_(.16);put(mus,(bp(rg.standard_normal(len(q)),900,6000)+.5*np.sin(2*np.pi*190*q))*np.exp(-q*24),a,g)
def groove(a,b,st,g):
    i=0;q=Wp(a);b=Wp(b)
    while q<b-.02:
        k=i%16;shk(q,(.14 if k%4 else .22)*g)
        if k in(0,8):put(mus,thump(95,48,.35,.1),q,.55*g)
        if k in(4,12):put(mus,thump(120,62,.3,.15),q,.42*g)
        if k in(3,6,10,12,15):snr(q,.16*g)
        q+=st;i+=1
groove(13.3,18.2,.109375,.9);groove(18.85,23.1,.109375,1.1);groove(23.2,28.3,.109375,.85);groove(31.18,41.7,.109375,1.15)
for a in np.arange(.0,5.2,1.35):put(mus,thump(70,36,.7,.05),Wp(a),.5)
for i,a in enumerate(np.linspace(17.6,18.55,14)):snr(Wp(a),.04+.012*i)
music_env=env([(0,.8),(29,1),(41.5,1),(42.9,0),(43,0)]);mus*=music_env
# ducking
e=np.sqrt(np.convolve(nar**2,np.ones(4410)/4410,'same'));duck=1/(1+4.2*np.clip(e,0,.35)/.35*.55)
crowd*=env([(0,1),(41.8,1),(42.95,0),(43,0)])
def st(x,d):y=np.roll(x,d);y[:d]=0;return np.stack([x,y],1)
crowd2=np.stack([crowd,np.roll(crowd,900)],1)
rv=np.zeros(N)
for d,g in((.09,.16),(.17,.10),(.29,.06)):k=int(d*SR);rv[k:]+=nar[:-k]*g
mx=st(nar,0)+st(rv,300)+(crowd2*1.3+st(mus*.76,260))*duck[:,None]+st(sfx,0)*.7*(.4+.6*duck[:,None])
mx=np.tanh(mx*.95);mx/=abs(mx).max()/.93
wavfile.write('mix.wav',SR,(mx*32767).astype('i2'))
bg=crowd*duck;print('voz/fundo dB',round(20*np.log10(np.sqrt((nar[abs(nar)>.02]**2).mean())/np.sqrt((((bg+mus*.62*duck))[abs(nar)>.02]**2).mean())),1))
