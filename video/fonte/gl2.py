import numpy as np,subprocess
from scipy.io import wavfile
r,a=wavfile.read('tk/n4d_3.wav');a=a/32768
n=int(.01*r);e=np.array([a[i:i+n].std() for i in range(0,len(a)-n,n)]);m=e.max()
print('env10ms',' '.join(f'{int(x/m*99)}' for x in e[225:275]))
lo,hi=235,270;k=lo+int(np.argmin(e[lo:hi]));print('corte',k*.01,'de',len(a)/r)
g=a[max(0,k*n-int(.01*r)):];g[:200]*=np.linspace(0,1,200);wavfile.write('_g.wav',r,(g/abs(g).max()*.95*32767).astype('i2'))
for o,tp,p in(('G1.wav',.80,1.0),('G2.wav',.60,1.05)):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','_g.wav','-af',f'rubberband=tempo={tp}:pitch={p}:formant=preserved:pitchq=quality',o],check=True);x=wavfile.read(o);print(o,len(x[1])/x[0])
