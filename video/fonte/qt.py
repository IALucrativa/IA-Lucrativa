import torch,soundfile as sf,sys,time,os
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4);os.makedirs('qt',exist_ok=True)
m=Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign',device_map='cpu',dtype=torch.bfloat16)
print('loaded',flush=True)
I="Narrador esportivo brasileiro, homem de uns 40 anos, nativo do Rio de Janeiro, sotaque carioca natural, português do Brasil. Voz grave, quente, encorpada e carismática, cheia de emoção e energia, ritmo envolvente de transmissão de final de futebol."
T=["Gabigol de novo! O Flamengo é campeão da América!","Pinola divide com Gabigol! A bola sobra para o camisa nove! De canhota! Bateu! Gooooooooool!"]
for s in (1,2):
  torch.manual_seed(s);t=time.time()
  w,sr=m.generate_voice_design(text=T,language=['Portuguese']*2,instruct=[I]*2)
  for i,a in enumerate(w):sf.write(f'qt/{s}{"ab"[i]}.wav',a,sr,subtype='PCM_16');print(s,i,round(len(a)/sr,2),round(time.time()-t),flush=True)
