import glob,numpy as np,os
from scipy.io import wavfile
os.makedirs('tk',exist_ok=True)
for f in glob.glob('take/*.wav'):
    r,a=wavfile.read(f);x=abs(a/32768);e=np.convolve(x,np.ones(240)/240,'same');i=np.where(e>.012)[0];wavfile.write('tk/'+os.path.basename(f),r,a[max(0,i[0]-480):i[-1]+1400])
