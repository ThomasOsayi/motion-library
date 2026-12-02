# Blender tools

Headless Blender (Python `bpy`) scripts for building 3D scenes in code.

## igloo_hero.py

Procedural igloo hero scene (reference: igloo.inc): rings of hand-cut snow blocks with
light glowing through the gaps, loose blocks mid-assembly, an entrance tunnel, snowy terrain,
misty mountains, overcast HDRI lighting, distance fog via the compositor mist pass.

Assets (CC0, Poly Haven; not committed): `snow_field_2_puresky` HDRI (2k) and the `snow_02` /
`snow_03` texture sets (diff, nor_gl, rough at 2k), saved in `tools/blender/assets/` as
`sky_2k.hdr`, `snow_02_diff_2k.jpg`, `snow_02_nor_2k.jpg`, `snow_02_rough_2k.jpg`, and the same for snow_03.

```
pip install bpy==5.3.0          # in a Python 3.13 venv
ASSETS=path/to/assets python igloo_hero.py -- out.png
```

Renders at 960x600, 64 samples on CPU in about 3 minutes.
