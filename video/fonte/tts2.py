import json,numpy as np
from scipy.io import wavfile
from piper import PiperVoice,SynthesisConfig as SC
p=PiperVoice.load('cadu.onnx')
T={"n1":("Vinte e três de novembro de dois mil e dezenove. O Flamengo esperava por esse momento havia trinta e oito anos.",.8),
"n2":("Aos quatorze minutos, Borré abre o placar. O sonho rubro-négro parecia escapar.",.78),
"n3":("Faltavam poucos minutos. Mas o Flamengo ainda acreditava!",.8),
"n4a":("Prato perde a bola!",.8),"n4b":("Bruno Henrique avança, encontra Arrascaeta!",.8),"n4c":("Cruzamento rasteiro!",.85),"n4d":("Gabi gol!",.9),"n4e":("Goool!",3.6),
"n6a":("Diego lança lá de trás!",.85),"n6b":("Pinola divide com Gabi gol!",.85),"n6c":("A bola sobra para o camisa nove!",.85),"n6d":("De canhota!",1.0),"n6e":("Bateu!",1.05),"n6f":("Goool!",4.4),
"n7":("Gabi gol de novo! O Flamengo é campeão da América!",.85)}
import os;os.makedirs('nar',exist_ok=True)
for k,(t,l) in T.items():
    a=np.concatenate([c.audio_float_array for c in p.synthesize(t,syn_config=SC(length_scale=l,noise_scale=.7,noise_w_scale=.8))])
    i=np.where(abs(a)>.015)[0];a=a[max(0,i[0]-300):i[-1]+900];wavfile.write(f'nar/{k}.wav',p.config.sample_rate,(a/abs(a).max()*.95*32767).astype('i2'));print(k,round(len(a)/p.config.sample_rate,2))
