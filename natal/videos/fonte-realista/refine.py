import torch
from PIL import Image
from diffusers import StableDiffusionImg2ImgPipeline, AutoencoderKL, LCMScheduler
torch.set_num_threads(4)
vae = AutoencoderKL.from_pretrained("stabilityai/sd-vae-ft-mse")
pipe = StableDiffusionImg2ImgPipeline.from_pretrained("SG161222/Realistic_Vision_V5.1_noVAE", vae=vae, safety_checker=None, requires_safety_checker=False)
pipe.scheduler = LCMScheduler.from_config(pipe.scheduler.config)
pipe.load_lora_weights("latent-consistency/lcm-lora-sdv1-5"); pipe.fuse_lora()
P = "RAW photo, portrait of friendly elderly Santa Claus with glasses, real white beard, red velvet hat, cozy living room, Christmas tree bokeh lights, natural skin texture, sharp focus, detailed"
NEG = "cartoon, illustration, painting, deformed, blurry, text, watermark, lowres"
img = Image.open("santa_33.png").convert("RGB").resize((720, 1280), Image.LANCZOS)
out = pipe(P, negative_prompt=NEG, image=img, strength=0.3, num_inference_steps=10, guidance_scale=1.5, generator=torch.Generator().manual_seed(5)).images[0]
out.save("base.png"); print("ok")
