# Campione da studio: lastrina, spigolo smussato, luce morbida da sinistra.
# Uso: Blender --background --factory-startup --python 2-campione.py -- <lastra.png> <uscita.png> [rilievo.png]
# Senza rilievo e' il marmo lucidato; col rilievo la lastra e' presa intera e resta satinata (legno).
import bpy, sys, math
LASTRA, USCITA, *RILIEVO = sys.argv[sys.argv.index('--') + 1:]
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.object; o.scale = (1, 1, .12)
bpy.ops.object.transform_apply(scale=True)
b = o.modifiers.new('smusso', 'BEVEL'); b.width = .011; b.segments = 5
for p in o.data.polygons: p.use_smooth = True
o.modifiers.new('normali', 'WEIGHTED_NORMAL')
m = bpy.data.materials.new('marmo'); m.use_nodes = True; n = m.node_tree.nodes; k = m.node_tree.links
bs = next(x for x in n if x.type == 'BSDF_PRINCIPLED')
co = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping'); im = n.new('ShaderNodeTexImage')
im.image = bpy.data.images.load(LASTRA); im.interpolation = 'Cubic'
LATO, CX, CY = (1, .5, .5) if RILIEVO else (.44, .655, .30)   # riquadro della lastra (centro, dal basso)
mp.inputs['Scale'].default_value = (LATO, LATO, 1); mp.inputs['Location'].default_value = (CX, CY, 0)
k.new(co.outputs['Object'], mp.inputs[0]); k.new(mp.outputs[0], im.inputs[0]); k.new(im.outputs[0], bs.inputs['Base Color'])
# le vene sono appena meno lucide del fondo e la luce entra un filo nella pietra
rg = n.new('ShaderNodeRGBToBW'); mr = n.new('ShaderNodeMapRange')
mr.inputs['From Min'].default_value = .3; mr.inputs['From Max'].default_value = .85; mr.inputs['To Min'].default_value = .3; mr.inputs['To Max'].default_value = .16
k.new(im.outputs[0], rg.inputs[0]); k.new(rg.outputs[0], mr.inputs['Value']); k.new(mr.outputs[0], bs.inputs['Roughness'])
bs.inputs['IOR'].default_value = 1.5
bs.inputs['Subsurface Weight'].default_value = 0 if RILIEVO else .12; bs.inputs['Subsurface Scale'].default_value = .02
if RILIEVO:
    ri = n.new('ShaderNodeTexImage'); ri.image = bpy.data.images.load(RILIEVO[0]); ri.image.colorspace_settings.name = 'Non-Color'
    bu = n.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = .55; bu.inputs['Distance'].default_value = .006
    k.new(mp.outputs[0], ri.inputs[0]); k.new(ri.outputs[0], bu.inputs['Height']); k.new(bu.outputs[0], bs.inputs['Normal'])
    mr.inputs['To Min'].default_value = .55; mr.inputs['To Max'].default_value = .36
o.data.materials.clear(); o.data.materials.append(m)
def luce(pos, dim, forza, col=(1, 1, 1)):
    d = bpy.data.lights.new('l', 'AREA'); d.shape = 'RECTANGLE'; d.size, d.size_y = dim; d.energy = forza; d.color = col
    q = bpy.data.objects.new('l', d); sc.collection.objects.link(q); q.location = pos
    from mathutils import Vector
    q.rotation_euler = (-Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
luce((-1.9, 1.5, 1.7), (1.5, 1.5), 84, (1, .975, .94))
luce((2.2, -1.2, 1.6), (2.2, 2.2), 19, (.92, .96, 1))
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
bg = next(x for x in w.node_tree.nodes if x.type == 'BACKGROUND'); bg.inputs[0].default_value = (1, 1, 1, 1); bg.inputs[1].default_value = .42
c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = 1.0; q = bpy.data.objects.new('c', c); sc.collection.objects.link(q); q.location = (0, 0, 3); sc.camera = q
r = sc.render; r.engine = 'CYCLES'; r.resolution_x = r.resolution_y = 800; r.film_transparent = True; r.filepath = USCITA; r.image_settings.file_format = 'PNG'
sc.cycles.samples = 200; sc.cycles.use_denoising = True
sc.view_settings.view_transform = 'Standard'
try:
    pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'METAL'; pr.get_devices()
    for d in pr.devices: d.use = True
    sc.cycles.device = 'GPU'
except Exception as e: print('uso la CPU:', e)
bpy.ops.render.render(write_still=True)
