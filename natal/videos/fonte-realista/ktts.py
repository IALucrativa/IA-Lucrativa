import sys, types
sys.modules.setdefault('spacy', types.ModuleType('spacy'))  # só o módulo inglês usa spaCy
from kokoro import KPipeline
import numpy as np
_p = None
def say(text, voice, speed=1.0):
    global _p
    if _p is None: _p = KPipeline(lang_code='p')
    return np.concatenate([r.audio.numpy() for r in _p(text, voice=voice, speed=speed)])
