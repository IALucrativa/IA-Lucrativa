import numpy as np,subprocess
from scipy.io import wavfile
def go(i,out,total,pitch=1):
    r,a=wavfile.read(f'gol/{i}.wav');a=a/32768;e=np.convolve(abs(a),np.ones(480)/480,'same');k=np.where(e>.015)[0];a=a[max(0,k[0]-240):k[-1]+1200]
    n=len(a)/r;h=int(.16*r);t=int((n-.20)*r);seg=a[h-480:t+480]  # vogal
    wavfile.write('_s.wav',r,(seg*32767).astype('i2'));tempo=(len(seg)/r)/(total-n+len(seg)/r)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','_s.wav','-af',f'rubberband=tempo={tempo}:pitch={pitch}:transients=smooth:formant=preserved:window=long:pitchq=quality','_o.wav'],check=True)
    _,s=wavfile.read('_o.wav');s=s/32768;w=np.linspace(0,1,480);o=np.concatenate([a[:h-480],a[h-480:h]*(1-w)+s[:480]*w,s[480:-480],s[-480:]*(1-w)+a[t:t+480]*w,a[t+480:]])
    wavfile.write(out,r,(o/abs(o).max()*.95*32767).astype('i2'));print(out,round(len(o)/r,2),'tempo',round(tempo,2))
go(1,'G1.wav',2.0);go(9,'G2.wav',2.7,1.03)
for i,o in((4,'gabi.wav'),(6,'bateu.wav')):
    r,a=wavfile.read(f'gol/{i}.wav');e=np.convolve(abs(a/32768),np.ones(480)/480,'same');k=np.where(e>.015)[0];wavfile.write(o,r,a[max(0,k[0]-240):k[-1]+1400])
