import numpy as np,soundfile as sf,os,sys,pyworld as pw
from kokoro_onnx import Kokoro
from lines import L
k=Kokoro('kokoro.onnx','voices.bin');os.makedirs('nb',exist_ok=True)
V=k.get_voice_style('pm_santa')*.7+k.get_voice_style('pm_alex')*.3
L=dict(L);L['n4a']='Prato perde a bola!'
# (velocidade, tom em semitons, expansão da entonação)
C={'n1':(1.12,0,1.15),'n2':(1.12,.5,1.2),'n3':(1.05,.5,1.25),'n4a':(1.1,3,1.35),'n4b':(1.25,3.2,1.35),'n4c':(1.15,4,1.4),'n4d':(1.0,5,1.5),'n6a':(1.1,2.5,1.35),'n6b':(1.15,3,1.35),'n6c':(1.15,3.3,1.35),'n6d':(1.0,4,1.4),'n6e':(1.0,5,1.4),'n7':(1.0,4,1.45)}
def fix(p):
    for a,b in(('ɡˈɔl','ɡˈoʊ'),('ɡˈoʊl','ɡˈoʊ')):p=p.replace(a,b)
    return p
def emo(a,sr,st,ex):
    a=a.astype('f8');f,t=pw.harvest(a,sr,f0_floor=65,f0_ceil=420);s=pw.cheaptrick(a,f,t,sr);d=pw.d4c(a,f,t,sr);v=f>0;m=np.exp(np.log(f[v]).mean());g=f.copy()
    g[v]=m*(f[v]/m)**ex*2**(st/12);r=2**(st*.12/12) # leve ajuste de timbre
    n=s.shape[1];ix=np.clip(np.arange(n)/r,0,n-1);s=np.array([np.interp(ix,np.arange(n),q) for q in s]);return pw.synthesize(g,np.ascontiguousarray(s),d,sr)
def trim(a,sr):
    e=np.convolve(abs(a),np.ones(480)/480,'same');i=np.where(e>.004*abs(a).max()/.5)[0];return a[max(0,i[0]-300):i[-1]+2000]

def fx(p):return fix(p).replace('pˈɛɾədʒj','pˈɛɾdʒj').replace('kwˌatˈoɾəzy','kwatˈoɾzy')
def split(a,sr,ps):
    w=np.array([len(p.replace(' ',''))+3 for p in ps],float);cs=np.cumsum(w)/w.sum();n=int(.04*sr);e=np.convolve(a**2,np.ones(n)/n,'same');o=[];last=0
    for c in cs[:-1]:
        lo,hi=int((c-.09)*len(a)),int((c+.09)*len(a));seg=e[lo:hi];q=np.where(seg<=max(seg.min()*3,1e-7))[0];j=lo+int(q[len(q)//2]);o.append(a[last:j]);last=j
    return o+[a[last:]]
def grp(ns,sp,st,ex):
    ps=[fx(k.tokenizer.phonemize(L[n],'pt-br')) for n in ns];a,sr=k.create(' '.join(ps),voice=V,speed=sp,is_phonemes=True,trim=False)
    if len(ns)>1:parts=split(emo(a,sr,st,ex),sr,ps)
    else:parts=[emo(a,sr,st,ex)]
    for n,x in zip(ns,parts):
        x=trim(x,sr);x[:120]*=np.linspace(0,1,120);sf.write(f'nb/{n}.wav',x/abs(x).max()*.95,sr,subtype='PCM_16');print(n,round(len(x)/sr,2))
def whole(o,ns,sp,st,ex):
    a,sr=k.create(' '.join(fx(k.tokenizer.phonemize(L[n],'pt-br')) for n in ns),voice=V,speed=sp,is_phonemes=True,trim=False);x=trim(emo(a,sr,st,ex),sr);sf.write(f'nb/{o}.wav',x/abs(x).max()*.95,sr,subtype='PCM_16');print(o,round(len(x)/sr,2))
    n=int(.04*sr);e=[x[i:i+n].std() for i in range(0,len(x)-n,n)];m=max(e);print('  ',''.join(' .:-=+*#%@'[min(9,int(q/m*9.9))] for q in e))
grp(['n1'],1.12,.3,1.15);grp(['n2'],1.0,.8,1.2);grp(['n3'],1.0,.8,1.25)
whole('A',['n4a','n4b'],1.08,2.8,1.3);whole('B',['n4c','n4d'],1.1,3.6,1.35);grp(['n6a','n6b'],1.05,2.8,1.35);whole('D',['n6c','n6d','n6e'],1.0,3.2,1.35);grp(['n7'],1.0,3.5,1.4)
a,sr=k.create('ɡˈoʊ! ɡˈoʊ! ɡˈoʊ!',voice=V,speed=.8,is_phonemes=True);a=a.astype('f8');a=split(a,sr,['x','x','x'])[1];a=trim(a,sr);sf.write('nb/g0.wav',a,sr)
f,t=pw.harvest(a,sr,f0_floor=65,f0_ceil=420);s=pw.cheaptrick(a,f,t,sr);d=pw.d4c(a,f,t,sr);v=np.where(f>0)[0];N=len(f)
en=np.array([s[i].sum() for i in range(N)]);pk=int(v[0]+np.argmax(en[v[0]:v[-1]]));print('gol frames',N,'voz',v[0],v[-1],'pico',pk)
on=max(v[0]+6,pk);of=min(N-1,pk+14)
for name,D,st in(('G1',2.0,6),('G2',2.7,7)):
    tail=N-of;mid=int(D/.005)-on-tail;j=np.arange(mid);src=on+(of-on)*np.linspace(0,1,mid)+1.2*np.sin(j*.21)
    ii=np.concatenate([np.arange(on),src.round().astype(int),np.arange(of,N)]).clip(0,N-1);tt=np.arange(len(ii))*.005;U=tt/tt[-1];m=np.median(f[v])
    c=m*2**(st/12)*2**((np.interp(U,[0,.1,.6,.85,1],[-4,0,1,-.5,-7])+.28*np.sin(2*np.pi*5.6*tt)*np.clip(tt-.35,0,.5)*2)/12);g=np.where((f[ii]>0)|((np.arange(len(ii))>=on)&(np.arange(len(ii))<on+mid)),c,0)
    S_=s[ii].copy();S_[on:on+mid]*=(en[pk]/en[ii[on:on+mid]])[:,None]
    y=pw.synthesize(g,np.ascontiguousarray(S_),np.ascontiguousarray(d[ii]),sr);y*=np.interp(np.arange(len(y))/len(y),[0,.05,.8,1],[1,1,.9,.5]);sf.write(f'nb/{name}.wav',y/abs(y).max()*.95,sr,subtype='PCM_16')
