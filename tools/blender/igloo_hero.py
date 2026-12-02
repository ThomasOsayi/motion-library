import bpy, bmesh, math, random, sys
from mathutils import Vector, Euler
random.seed(4)
out = sys.argv[-1]
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

def mat_snow(name, base=(0.78,0.80,0.84), rough=0.85, bump=0.35, scale=6.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*base, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Subsurface Weight'].default_value = 0.15
    b.inputs['Subsurface Radius'].default_value = (0.4, 0.5, 0.7)
    tex = nt.nodes.new('ShaderNodeTexNoise'); tex.inputs['Scale'].default_value = scale; tex.inputs['Detail'].default_value = 12; tex.inputs['Roughness'].default_value = 0.65
    vor = nt.nodes.new('ShaderNodeTexVoronoi'); vor.inputs['Scale'].default_value = scale*4
    mix = nt.nodes.new('ShaderNodeMath'); mix.operation = 'ADD'
    nt.links.new(tex.outputs['Fac'], mix.inputs[0]); nt.links.new(vor.outputs['Distance'], mix.inputs[1])
    bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump
    nt.links.new(mix.outputs[0], bp.inputs['Height']); nt.links.new(bp.outputs['Normal'], b.inputs['Normal'])
    # subtle colour variation
    ramp = nt.nodes.new('ShaderNodeValToRGB'); ramp.color_ramp.elements[0].color = (base[0]*0.78, base[1]*0.8, base[2]*0.84, 1); ramp.color_ramp.elements[1].color = (*base, 1)
    nt.links.new(tex.outputs['Fac'], ramp.inputs['Fac']); nt.links.new(ramp.outputs['Color'], b.inputs['Base Color'])
    return m


import os
A = os.environ.get("ASSETS", os.path.join(os.path.dirname(__file__), "assets")) + "/"
def pbr_mat(name, tex, scale, tint=(1,1,1), rough_mul=1.0, nrm=1.0, base=(0.62,0.65,0.72), tex_amt=0.3, edge=None):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (scale, scale, scale)
    nt.links.new(tc.outputs['Object'], mp.inputs['Vector'])
    def img(file, noncolor=False):
        n = nt.nodes.new('ShaderNodeTexImage'); n.image = bpy.data.images.load(A + file)
        n.projection = 'BOX'; n.projection_blend = 0.35
        if noncolor: n.image.colorspace_settings.name = 'Non-Color'
        nt.links.new(mp.outputs['Vector'], n.inputs['Vector']); return n
    d = img(f'{tex}_diff_2k.jpg'); r = img(f'{tex}_rough_2k.jpg', True); n = img(f'{tex}_nor_2k.jpg', True)
    tintn = nt.nodes.new('ShaderNodeMix'); tintn.data_type = 'RGBA'; tintn.blend_type = 'MULTIPLY'; tintn.inputs['Factor'].default_value = 1.0
    tintn.inputs['B'].default_value = (*tint, 1)
    # monochrome: keep the scan's relief, mute its colour (dirt/grass) into a cool grey
    bw = nt.nodes.new('ShaderNodeRGBToBW'); nt.links.new(d.outputs['Color'], bw.inputs['Color'])
    mixc = nt.nodes.new('ShaderNodeMix'); mixc.data_type = 'RGBA'; mixc.blend_type = 'OVERLAY'; mixc.inputs['Factor'].default_value = tex_amt
    mixc.inputs['A'].default_value = (*base, 1)
    nt.links.new(bw.outputs['Val'], mixc.inputs['B'])
    last = mixc.outputs['Result']
    if edge:
        geo = nt.nodes.new('ShaderNodeNewGeometry'); ramp = nt.nodes.new('ShaderNodeValToRGB')
        ramp.color_ramp.elements[0].position = 0.5; ramp.color_ramp.elements[1].position = 0.56
        nt.links.new(geo.outputs['Pointiness'], ramp.inputs['Fac'])
        em = nt.nodes.new('ShaderNodeMix'); em.data_type = 'RGBA'; em.inputs['B'].default_value = (*edge, 1)
        nt.links.new(ramp.outputs['Color'], em.inputs['Factor']); nt.links.new(last, em.inputs['A']); last = em.outputs['Result']
    nt.links.new(last, tintn.inputs['A']); nt.links.new(tintn.outputs['Result'], b.inputs['Base Color'])
    rm = nt.nodes.new('ShaderNodeMath'); rm.operation = 'MULTIPLY'; rm.inputs[1].default_value = rough_mul
    nt.links.new(r.outputs['Color'], rm.inputs[0]); nt.links.new(rm.outputs[0], b.inputs['Roughness'])
    nm = nt.nodes.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = nrm
    nt.links.new(n.outputs['Color'], nm.inputs['Color']); nt.links.new(nm.outputs['Normal'], b.inputs['Normal'])
    b.inputs['Subsurface Weight'].default_value = 0.12; b.inputs['Subsurface Radius'].default_value = (0.4, 0.5, 0.7)
    return m

def mat_emit(name, col=(1.0,0.97,0.92), strength=16):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; nt.nodes.remove(nt.nodes['Principled BSDF'])
    e = nt.nodes.new('ShaderNodeEmission'); e.inputs['Color'].default_value = (*col,1); e.inputs['Strength'].default_value = strength
    nt.links.new(e.outputs[0], nt.nodes['Material Output'].inputs['Surface'])
    return m

block_mat = pbr_mat('block', 'snow_03', 0.55, tint=(1,1,1), nrm=1.4, base=(0.5,0.53,0.6), tex_amt=0.45, edge=(0.9,0.92,0.97))
ground_mat = pbr_mat('ground', 'snow_02', 0.25, tint=(1,1,1), nrm=1.3, base=(0.46,0.49,0.56), tex_amt=0.55)
glow_mat = mat_emit('glow')

DENT = bpy.data.textures.new('dent','CLOUDS'); DENT.noise_scale = 0.22; DENT.noise_depth = 2
def add_block(loc, rot, size, mat=block_mat):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.object; o.scale = size
    bev = o.modifiers.new('bev','BEVEL'); bev.width = min(size)*0.2; bev.segments = 3
    sub = o.modifiers.new('sub','SUBSURF'); sub.levels = 2; sub.render_levels = 2
    dsp = o.modifiers.new('dent','DISPLACE'); dsp.texture = DENT; dsp.strength = 0.05; dsp.texture_coords = 'GLOBAL'
    o.data.materials.append(mat)
    bpy.ops.object.shade_smooth()
    return o

# Igloo dome: rings of blocks on a hemisphere, each block oriented by its radial/tangent/meridian axes
from mathutils import Matrix
def orient(radial, tangent):
    radial = radial.normalized(); tangent = tangent.normalized(); merid = radial.cross(tangent).normalized()
    return Matrix((radial, tangent, merid)).transposed().to_euler()
R = 2.2
rings = 6
for i in range(rings):
    phi0 = (i / rings) * (math.pi/2) * 0.97
    phi1 = ((i+1) / rings) * (math.pi/2) * 0.97
    phi = (phi0+phi1)/2
    r = R*math.cos(phi)**0.55; z = R*math.sin(phi)*1.05
    circ = 2*math.pi*r
    n = max(4, int(circ / 0.9))
    off = random.random()*math.pi
    for k in range(n):
        th = off + k*2*math.pi/n
        front = abs(((th - math.radians(-28)) + math.pi) % (2*math.pi) - math.pi) < 0.42
        if i < 2 and front: continue
        radial = Vector((math.cos(th)*math.cos(phi), math.sin(th)*math.cos(phi), math.sin(phi)))
        tangent = Vector((-math.sin(th), math.cos(th), 0))
        loc = Vector((math.cos(th)*r, math.sin(th)*r, z))
        h = (phi1-phi0)*R*0.9*random.uniform(0.94,1.04); w = circ/n*0.9*random.uniform(0.93,1.03); d = 0.55*random.uniform(0.9,1.1)
        rot = orient(radial, tangent)
        exploded = i >= rings-2 and random.random() < 0.5
        if exploded:
            loc = loc + radial*random.uniform(0.15,0.45) + Vector((0,0,random.uniform(0.25,0.8)))
        o = add_block(loc, rot, (d, w, h))
        if exploded:
            o.rotation_euler.x += random.uniform(-0.35,0.35); o.rotation_euler.y += random.uniform(-0.35,0.35)
        else:
            o.rotation_euler.x += random.uniform(-0.05,0.05); o.rotation_euler.z += random.uniform(-0.05,0.05)
add_block((0.15,-0.1,R+0.75), (0.25,0.15,0.4), (0.42,0.85,0.75))

# Entrance tunnel: half-tube of blocks
tang = math.radians(-28)
tdir = Vector((math.cos(tang), math.sin(tang), 0)); side = Vector((-tdir.y, tdir.x, 0)); up = Vector((0,0,1))
for seg in range(3):
    base = tdir*(R*0.88 + seg*0.6)
    for a in range(6):
        ang = math.pi * (a+0.5)/6
        radial = side*math.cos(ang) + up*math.sin(ang)
        p = base + radial*1.0 + Vector((0,0,0.02))
        rot = orient(radial, tdir)
        add_block(p, rot, (0.46, 0.55, 0.5))

# Inner glow: emissive sphere inside the dome
bpy.ops.mesh.primitive_uv_sphere_add(radius=R*0.7, location=(0,0,0.45))
g = bpy.context.object; g.data.materials.append(glow_mat); g.scale.z = 0.95
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.5, location=tdir*(R*0.9+0.5)+Vector((0,0,0.5)))
bpy.context.object.data.materials.append(glow_mat)
pl = bpy.data.lights.new('in', 'POINT'); pl.energy = 400; pl.color = (1,0.95,0.88); pl.shadow_soft_size = 1.0
plo = bpy.data.objects.new('in', pl); plo.location = (0,0,1.0); sc.collection.objects.link(plo)

# Ground with snow drifts, and far mountains
def terrain(size, sub, loc, amp, scale, mat):
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=sub, y_subdivisions=sub, size=size, location=loc)
    o = bpy.context.object
    tex = bpy.data.textures.new(f't{random.random()}', 'CLOUDS'); tex.noise_scale = scale; tex.noise_depth = 4
    dsp = o.modifiers.new('d', 'DISPLACE'); dsp.texture = tex; dsp.strength = amp; dsp.mid_level = 0.5
    o.data.materials.append(mat); bpy.ops.object.shade_smooth(); return o
gr = terrain(80, 300, (0,0,-0.5), 0.9, 2.6, ground_mat)
tex2 = bpy.data.textures.new('t2','CLOUDS'); tex2.noise_scale = 0.35; tex2.noise_depth = 3
d2 = gr.modifiers.new('d2','DISPLACE'); d2.texture = tex2; d2.strength = 0.12
tex3 = bpy.data.textures.new('t3','VORONOI'); tex3.noise_scale = 1.6; tex3.distance_metric = 'DISTANCE'
d3 = gr.modifiers.new('d3','DISPLACE'); d3.texture = tex3; d3.strength = -0.45; d3.mid_level = 0.0; d2.mid_level = 0.5
for (x,y,s,a) in [(-30,48,90,22),(34,60,110,30),(0,90,140,40),(-60,26,90,14),(55,30,90,12)]:
    m = terrain(s, 320, (x,y,-2), a, s/4, ground_mat)

# World: cool overcast sky + volumetric haze
w = bpy.data.worlds.new('w'); w.use_nodes = True; sc.world = w
bg = w.node_tree.nodes['Background']; env = w.node_tree.nodes.new('ShaderNodeTexEnvironment'); env.image = bpy.data.images.load(A + 'sky_2k.hdr')
w.node_tree.links.new(env.outputs['Color'], bg.inputs['Color']); bg.inputs['Strength'].default_value = 0.85
vol = w.node_tree.nodes.new('ShaderNodeVolumePrincipled'); vol.inputs['Density'].default_value = 0.018; vol.inputs['Color'].default_value = (0.8,0.83,0.9,1)

sun = bpy.data.lights.new('sun','SUN'); sun.energy = 1.6; sun.angle = math.radians(8); sun.color = (0.86,0.9,1.0)
so = bpy.data.objects.new('sun', sun); so.rotation_euler = (math.radians(70), 0, math.radians(115)); sc.collection.objects.link(so)

# Camera framed like the reference (slightly above, igloo centre-right)
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.lens = 40
cam.location = (3.8, -14.0, 4.4)
cam.rotation_euler = (Vector((0.4,0,1.2)) - cam.location).to_track_quat('-Z','Y').to_euler()

sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 64
sc.cycles.use_denoising = True
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - High Contrast'; sc.view_settings.exposure = -0.75
sc.render.resolution_x = 960; sc.render.resolution_y = 600; sc.render.resolution_percentage = 100

# Distance fog via the mist pass (cheaper and cleaner than a world volume)
vl = sc.view_layers[0]; vl.use_pass_mist = True
sc.world.mist_settings.start = 9; sc.world.mist_settings.depth = 60; sc.world.mist_settings.falloff = 'QUADRATIC'
ng = bpy.data.node_groups.new('Comp', 'CompositorNodeTree')
ng.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
sc.compositing_node_group = ng
rl = ng.nodes.new('CompositorNodeRLayers'); go = ng.nodes.new('NodeGroupOutput')
mx = ng.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'
mx.inputs['B'].default_value = (0.6,0.63,0.71,1)
ng.links.new(rl.outputs['Mist'], mx.inputs['Factor'])
ng.links.new(rl.outputs['Image'], mx.inputs['A'])
ng.links.new(mx.outputs['Result'], go.inputs[0])
sc.render.filepath = out
bpy.ops.render.render(write_still=True)
print('done')
