import torch,soundfile as sf,time,os
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4);os.makedirs('gol',exist_ok=True)
m=Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-Base',device_map='cpu',dtype=torch.bfloat16)
p=m.create_voice_clone_prompt(ref_audio='take/n7_1.wav',ref_text="Gabigol de novo! O Flamengo é campeão da América!")
T=["Gol!","Goool!","É gol!","É gol do Flamengo!","Gabigol!","Gabigol!","Bateu!","Bateu!","Gol!","Goool!"]
torch.manual_seed(11);w,sr=m.generate_voice_clone(text=T,language=['Portuguese']*len(T),voice_clone_prompt=p*len(T),max_new_tokens=45)
for i,(t,a) in enumerate(zip(T,w)):sf.write(f'gol/{i}.wav',a,sr,subtype='PCM_16')
