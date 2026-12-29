import torch,soundfile as sf,time,os
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4);os.makedirs('take',exist_ok=True)
m=Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-Base',device_map='cpu',dtype=torch.bfloat16)
p=m.create_voice_clone_prompt(ref_audio='qt/1b.wav',ref_text="Pinola divide com Gabigol! A bola sobra para o camisa nove! De canhota! Bateu! Gooooooooool!")
L={"n1":"Vinte e três de novembro de dois mil e dezenove. O Flamengo esperava por esse momento havia trinta e oito anos.",
"n2":"Aos quatorze minutos, Borré abre o placar. O sonho rubro-negro parecia escapar.",
"n3":"Faltavam poucos minutos. Mas o Flamengo ainda acreditava!",
"n4a":"Pratto perde a bola!","n4b":"Bruno Henrique avança, encontra Arrascaeta!","n4c":"Cruzamento rasteiro!",
"n4d":"Gabigol! Gooooooooooool!","n6a":"Diego lança lá de trás!","n6b":"Pinola divide com Gabigol!","n6c":"A bola sobra para o camisa nove!","n6d":"De canhota!","n6e":"Bateu! Gooooooooooooool!",
"n7":"Gabigol de novo! O Flamengo é campeão da América!"}
K=list(L);print('ok',flush=True)
for s in range(1,5):
  torch.manual_seed(s);t=time.time()
  w,sr=m.generate_voice_clone(text=[L[k] for k in K],language=['Portuguese']*len(K),voice_clone_prompt=p*len(K),max_new_tokens=130)
  for k,a in zip(K,w):sf.write(f'take/{k}_{s}.wav',a,sr,subtype='PCM_16')
  print('take',s,round(time.time()-t),flush=True)
print('FIM',flush=True)
