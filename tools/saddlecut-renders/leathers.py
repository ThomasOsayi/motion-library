# Generates the 14 sample leather swatch textures (public/saddlecut/leathers/*.webp): multi-scale value noise for
# tonal drift, a fine pebble grain from blurred noise, and a soft light-to-dark lean. Run: python3 leathers.py <outdir>
import sys, numpy as np
from PIL import Image, ImageFilter
L = [("SAND","#d3a874"),("TOFFEE","#9a5b2e"),("CONKER","#6c4227"),("PEAT","#4b3324"),("SLATE","#18181b"),("BONE","#e6e0d4"),("GORSE","#dca322"),("EMBER","#c0581b"),("ROSEHIP","#a62f27"),("SLOE","#5c222d"),("MOSS","#61623b"),("FIR","#2b5646"),("TIDE","#294663"),("HEATHER","#56476b")]
N = 320
rng = np.random.default_rng(7)
def noise(scale, seed):
    r = np.random.default_rng(seed).random((N // scale + 2, N // scale + 2))
    im = Image.fromarray((r * 255).astype(np.uint8)).resize((N + 2 * scale, N + 2 * scale), Image.BICUBIC)
    return np.asarray(im, dtype=np.float32)[scale:scale + N, scale:scale + N] / 255
out = sys.argv[1]
for k, (nm, hx) in enumerate(L):
    base = np.array([int(hx[i:i + 2], 16) for i in (1, 3, 5)], dtype=np.float32)
    drift = noise(80, k) * .55 + noise(30, k + 50) * .3 + noise(10, k + 99) * .15
    g = Image.fromarray((np.random.default_rng(k + 7).random((N, N)) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.1))
    grain = np.asarray(g, dtype=np.float32) / 255
    grain = (grain - grain.mean()) * 3.2
    yy, xx = np.mgrid[0:N, 0:N] / N
    lean = .08 - (xx + yy) * .08
    lum = 1 + (drift - .5) * .22 + grain * .09 + lean
    dark = base.mean() < 60
    if dark: lum = 1 + (lum - 1) * 2.2
    rgb = np.clip(base[None, None, :] * lum[..., None] + (12 if dark else 0) * grain[..., None], 0, 255).astype(np.uint8)
    Image.fromarray(rgb).save(f"{out}/{nm.lower()}.webp", quality=82)
print("ok")
