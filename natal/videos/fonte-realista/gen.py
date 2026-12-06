import sys, json, torch, time
from diffusers import StableDiffusionPipeline, AutoencoderKL, LCMScheduler
torch.set_num_threads(4)
vae = AutoencoderKL.from_pretrained("stabilityai/sd-vae-ft-mse")
pipe = StableDiffusionPipeline.from_pretrained("SG161222/Realistic_Vision_V5.1_noVAE", vae=vae, safety_checker=None, requires_safety_checker=False)
pipe.scheduler = LCMScheduler.from_config(pipe.scheduler.config)
pipe.load_lora_weights("latent-consistency/lcm-lora-sdv1-5"); pipe.fuse_lora()
NEG = "cartoon, illustration, 3d render, painting, deformed, blurry face, extra fingers, bad anatomy, text, watermark, logo, lowres, ugly, disfigured"
jobs = json.load(open(sys.argv[1]))
for j in jobs:
    for seed in j["seeds"]:
        t = time.time()
        img = pipe(j["prompt"], negative_prompt=NEG, num_inference_steps=j.get("steps", 6), guidance_scale=1.5,
                   width=j.get("w", 512), height=j.get("h", 896), generator=torch.Generator().manual_seed(seed)).images[0]
        img.save(f"{j['name']}_{seed}.png"); print(j['name'], seed, round(time.time()-t, 1), 's', flush=True)
