import numpy as np,os
from scipy.io import wavfile
from piper import PiperVoice,SynthesisConfig as SC
p=PiperVoice.load('cadu.onnx');os.makedirs('try',exist_ok=True)
V={"gabi1":("[[ɡˌabiɡˈɔw]]!",1.1),"gabi2":("Gabigol!",1.1),"gabi3":("É do Gabigol!",1.0),"gol1":("[[ɡˈoːːw]]!",2.2),"gol2":("Gol!",3),"gol3":("É gol! Gooool!",2),"gol4":("[[ɡˈoːːːːːw]]!",1.3),"pr1":("Pratto pérde a bola!",.9),"pr2":("[[pɾˈatʊ pˈɛɾdʒɪ a bˈɔlɐ]]!",.95),
"n7b":("[[ɡˌabiɡˈɔw]] de novo! O Flamengo é campeão da América!",.88),"n6bb":("[[pinˈɔlɐ]] divide com [[ɡˌabiɡˈɔw]]!",.9),"bh":("Bruno Henrique avança! Encontra Arrascaeta!",.82)}
for k,(t,l) in V.items():
    a=np.concatenate([c.audio_float_array for c in p.synthesize(t,syn_config=SC(length_scale=l,noise_scale=.6,noise_w_scale=.6))]);i=np.where(abs(a)>.015)[0];a=a[max(0,i[0]-300):i[-1]+900]
    wavfile.write(f'try/{k}.wav',22050,(a/abs(a).max()*.95*32767).astype('i2'));print(k,round(len(a)/22050,2))
