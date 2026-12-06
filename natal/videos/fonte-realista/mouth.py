import torch, numpy as np
from PIL import Image, ImageFilter, ImageDraw
from diffusers import StableDiffusionImg2ImgPipeline, AutoencoderKL, LCMScheduler
torch.set_num_threads(4)
vae = AutoencoderKL.from_pretrained("stabilityai/sd-vae-ft-mse")
pipe = StableDiffusionImg2ImgPipeline.from_pretrained("SG161222/Realistic_Vision_V5.1_noVAE", vae=vae, safety_checker=None, requires_safety_checker=False)
pipe.scheduler = LCMScheduler.from_config(pipe.scheduler.config)
pipe.load_lora_weights("latent-consistency/lcm-lora-sdv1-5"); pipe.fuse_lora()
NEG = "cartoon, deformed, blurry, extra teeth, text, lowres"
base = Image.open("base.png").convert("RGB")
BOX = (264, 384, 456, 576)  # 192x192 ao redor da boca
crop = base.crop(BOX).resize((512, 512), Image.LANCZOS)
# máscara elíptica suave (coordenadas do recorte)
m = Image.new("L", (192, 192), 0); ImageDraw.Draw(m).ellipse((34, 70, 168, 128), fill=255)
m = m.filter(ImageFilter.GaussianBlur(9))
V = {"mid": "extreme close-up photo of elderly man's mouth slightly open while talking, white mustache over upper lip, white beard, teeth slightly visible, natural skin",
     "open": "extreme close-up photo of elderly man laughing with mouth wide open, white mustache, white beard, upper teeth visible, dark open mouth, natural skin"}
for k, prompt in V.items():
    for seed in (1,):
        out = pipe(prompt, negative_prompt=NEG, image=crop, strength=0.6 if k == "mid" else 0.7, num_inference_steps=8,
                   guidance_scale=1.5, generator=torch.Generator().manual_seed(seed)).images[0].resize((192, 192), Image.LANCZOS)
        full = base.copy(); full.paste(out, BOX[:2], m)
        full.save(f"m_{k}_{seed}.png"); print(k, seed, flush=True)
