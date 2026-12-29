# Campioni scolpiti davvero: pietra (roccia in rilievo), resina (colata bombata), metallo (lamiera forata).
# Uso: Blender --background --factory-startup --python 3-campioni.py -- <pietra|resina|metallo> <uscita.png> [pietra-altezza.npy]
import bpy, sys, math, numpy as np
from mathutils import Vector
QUALE, USCITA, *ALTRO = sys.argv[sys.argv.index('--') + 1:]
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
def oggetto(nome, vert, facce, morbido=True):
    me = bpy.data.meshes.new(nome); me.from_pydata(vert, [], facce); me.update()
    if morbido: me.polygons.foreach_set('use_smooth', [True]*len(me.polygons))
    o = bpy.data.objects.new(nome, me); sc.collection.objects.link(o); return o
def griglia(z, lato=1.):
    n = z.shape[0]; c = np.linspace(-lato/2, lato/2, n); X, Y = np.meshgrid(c, -c)
    v = np.stack([X, Y, z], -1).reshape(-1, 3).tolist(); i = np.arange(n*n).reshape(n, n)
    return v, np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4).tolist()
def materia(col, rug, **alt):
    m = bpy.data.materials.new('m'); m.use_nodes = True; b = next(x for x in m.node_tree.nodes if x.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rug
    for k, v in alt.items(): b.inputs[k.replace('_', ' ')].default_value = v
    return m, b
def luce(pos, dim, forza, col=(1, 1, 1)):
    d = bpy.data.lights.new('l', 'AREA'); d.shape = 'RECTANGLE'; d.size, d.size_y = dim; d.energy = forza; d.color = col
    q = bpy.data.objects.new('l', d); sc.collection.objects.link(q); q.location = pos; q.rotation_euler = (-Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
ambiente = .42
if QUALE == 'pietra':
    h, b = np.load(ALTRO[0]); h = h[180:820, 120:760]; b = b[180:820, 120:760]
    o = oggetto('p', *griglia((h - h.mean())*.060, 1.03)); m, bs = materia((.4, .28, .18), .82); o.data.materials.append(m)
    ca = o.data.color_attributes.new('col', 'FLOAT_COLOR', 'POINT'); t = np.clip(b*1.25, 0, 1)[..., None]
    c = np.array([.135, .075, .040])*(1-t) + np.array([.60, .40, .235])*t; px = np.ones((*b.shape, 4), np.float32); px[..., :3] = c
    ca.data.foreach_set('color', px.ravel()); n = m.node_tree.nodes.new('ShaderNodeVertexColor'); n.layer_name = 'col'; m.node_tree.links.new(n.outputs[0], bs.inputs['Base Color'])
    luce((-2.1, 1.5, .95), (.9, .9), 105, (1, .93, .82)); luce((2.2, -1.2, 1.6), (2.2, 2.2), 11, (.90, .95, 1)); ambiente = .20
elif QUALE == 'resina':
    n = 420; c = np.linspace(-1, 1, n); X, Y = np.meshgrid(c, -c)
    # bordo che si arrotonda da solo e pelo appena mosso, come una colata che si e' fermata
    d = np.minimum(1 - np.abs(X), 1 - np.abs(Y)); r = .10; q = np.clip(d/r, 0, 1); z = .05*np.sqrt(1 - (1 - q)**2)
    z += .003*np.sin(2.1*X + 1.3*Y + .6) + .002*np.sin(-1.7*X + 3.0*Y + 1.9) + .030*(1 - X*X)*(1 - Y*Y)
    o = oggetto('r', *griglia(z)); m, bs = materia((.80, .475, .400), .10, Coat_Weight=.6, Coat_Roughness=.03, Subsurface_Weight=.15, Subsurface_Scale=.03); o.data.materials.append(m)
    luce((-1.9, 1.5, 1.7), (1.5, 1.5), 62, (1, .975, .94)); luce((2.2, -1.2, 1.6), (2.2, 2.2), 14, (.92, .96, 1))
    luce((-.35, .45, 4.2), (.75, .75), 8)   # finestra che si specchia
else:
    p = .098; r = .031; fac = []; ver = []; K = 48
    ang = np.arange(K)*2*math.pi/K; ap = p/2/np.cos((ang + math.pi/6) % (math.pi/3) - math.pi/6)   # esagono attorno a ogni foro
    anelli = [(ap, 0), (np.full(K, r + .0035), 0), (np.full(K, r + .0012), -.0010), (np.full(K, r), -.0035), (np.full(K, r), -.034)]
    for j in range(-8, 9):
        for i in range(-8, 9):
            cx = (i + (j % 2)*.5)*p + .013; cy = j*p*math.sqrt(3)/2 + .02
            if abs(cx) > .6 or abs(cy) > .6: continue
            b0 = len(ver)
            for ra, z in anelli: ver += [(cx + float(a)*math.cos(t), cy + float(a)*math.sin(t), z) for a, t in zip(ra, ang)]
            for g in range(len(anelli) - 1):
                for s in range(K): a = b0 + g*K; fac.append((a + s, a + K + s, a + K + (s + 1) % K, a + (s + 1) % K))
    o = oggetto('l', ver, fac, False); m, bs = materia((.340, .640, .455), .34, Metallic=.0, Coat_Weight=.35, Coat_Roughness=.22); o.data.materials.append(m)
    f = oggetto('f', [(-1, -1, -.16), (1, -1, -.16), (1, 1, -.16), (-1, 1, -.16)], [(0, 1, 2, 3)]); m2, _ = materia((.085, .125, .085), .7); f.data.materials.append(m2)
    luce((-1.9, 1.5, 1.7), (1.5, 1.5), 78, (1, .975, .94)); luce((2.2, -1.2, 1.6), (2.2, 2.2), 14, (.92, .96, 1)); ambiente = .34
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
bg = next(x for x in w.node_tree.nodes if x.type == 'BACKGROUND'); bg.inputs[0].default_value = (1, 1, 1, 1); bg.inputs[1].default_value = ambiente
c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = 1.; q = bpy.data.objects.new('c', c); sc.collection.objects.link(q); q.location = (0, 0, 3); sc.camera = q
R = sc.render; R.engine = 'CYCLES'; R.resolution_x = R.resolution_y = 700; R.film_transparent = True; R.filepath = USCITA; R.image_settings.file_format = 'PNG'
sc.cycles.samples = 128; sc.cycles.use_denoising = True; sc.view_settings.view_transform = 'Standard'
try:
    pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'METAL'; pr.get_devices()
    for d in pr.devices: d.use = True
    sc.cycles.device = 'GPU'
except Exception as e: print('uso la CPU:', e)
bpy.ops.render.render(write_still=True)
