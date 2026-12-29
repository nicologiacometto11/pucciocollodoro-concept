# Genera la lastra di marmo (si ripete senza giunte): colore e mappa delle venature.
# Uso: Blender --background --factory-startup --python 1-marmo.py -- <cartella di uscita>
import bpy, numpy as np, sys, os
USCITA = sys.argv[sys.argv.index('--') + 1]
N = 2048
rng = np.random.default_rng(18)
fy = np.fft.fftfreq(N)[:, None] * N
fx = np.fft.fftfreq(N)[None, :] * N

def rumore(scala, beta=2.0, ang=0.0, allunga=1.0, seme=None):
    """rumore periodico: spettro 1/f^beta tagliato sotto `scala`, allungato lungo `ang`"""
    r = np.random.default_rng(seme) if seme is not None else rng
    a = np.deg2rad(ang)
    u = (fx * np.cos(a) + fy * np.sin(a)) * allunga
    v = -fx * np.sin(a) + fy * np.cos(a)
    f = np.sqrt(u * u + v * v)
    s = 1 / (scala ** beta + f ** beta)
    s[0, 0] = 0
    n = np.fft.ifft2(np.fft.fft2(r.standard_normal((N, N))) * s).real
    return (n - n.mean()) / n.std()

yy, xx = np.mgrid[0:N, 0:N].astype(np.float64)
def deforma(m, dx, dy):
    x = (xx + dx) % N; y = (yy + dy) % N
    x0 = x.astype(int); y0 = y.astype(int); a = x - x0; b = y - y0
    x1 = (x0 + 1) % N; y1 = (y0 + 1) % N; x0 %= N; y0 %= N
    return (m[y0, x0]*(1-a) + m[y0, x1]*a)*(1-b) + (m[y1, x0]*(1-a) + m[y1, x1]*a)*b

def liscio(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

def vena(campo, largo):
    """linea sottile dove il campo cambia segno, di spessore costante in pixel"""
    gy = (np.roll(campo, -1, 0) - np.roll(campo, 1, 0)) / 2
    gx = (np.roll(campo, -1, 1) - np.roll(campo, 1, 1)) / 2
    d = np.abs(campo) / (np.sqrt(gx*gx + gy*gy) + 1e-3)
    return np.exp(-(d / largo) ** 2), np.exp(-d / (largo * 9))

ANG = -38  # direzione delle venature
w1x, w1y = rumore(4, 3.2), rumore(4, 3.2)
w2x, w2y = rumore(22, 3), rumore(22, 3)
dx = w1x * 46 + w2x * 4.5; dy = w1y * 46 + w2y * 4.5

presenza = liscio(-.1, 1.2, deforma(rumore(3, 3, ANG, 2.2), dx, dy))
grandi = deforma(rumore(3.2, 4.4, ANG, 3.6), dx, dy)
medie = deforma(rumore(7, 4.4, ANG + 12, 3.2), dx * 1.1, dy * 1.1)
fini = deforma(rumore(12, 4.4, ANG - 16, 3.0), dx * .8, dy * .8)
spess = 1 + .75 * rumore(9, 2.5)
g, galo = vena(grandi, np.clip(3.4 * spess, .9, 9))
m, malo = vena(medie, np.clip(1.7 * spess, .7, 5))
f, falo = vena(fini, 1.0)
p2 = liscio(.1, 1.5, rumore(6, 3)); p3 = liscio(.5, 1.7, rumore(8, 3))
rotto = .55 + .45 * liscio(-1, .8, rumore(40, 2))   # le vene non sono mai continue
linee = np.clip(g * (.25 + .75 * presenza) * rotto + m * p2 * .62 * rotto + f * p3 * .34, 0, 1)
alone = np.clip(galo * (.12 + .88 * presenza) * .62 + malo * p2 * .3, 0, 1)
# fasce: fili quasi paralleli che accompagnano le vene grandi, come pennellate sfumate
fili = liscio(-.2, 1.7, deforma(rumore(16, 2.3, ANG, 6), dx * 1.2, dy * 1.2))
gy = (np.roll(grandi, -1, 0) - np.roll(grandi, 1, 0)) / 2; gx = (np.roll(grandi, -1, 1) - np.roll(grandi, 1, 1)) / 2
lato = grandi / (np.sqrt(gx*gx + gy*gy) + 2.5e-3)              # distanza con segno: la fascia sfuma da un lato solo
fascia = np.where(lato > 0, np.exp(-lato / 95), np.exp(lato / 16)) * liscio(-.35, 1.1, deforma(rumore(3, 3, ANG, 1.6), dx, dy))
fasce = np.clip(fascia * (.22 + .78 * fili), 0, 1)
nubi = liscio(-.6, 2.2, deforma(rumore(2.5, 2.8, ANG, 1.9), dx * 1.6, dy * 1.6))
grana = rumore(180, 1.2)

base = np.array([.905, .898, .882]); grigio = np.array([.43, .44, .455]); caldo = np.array([.74, .69, .61])
c = np.ones((N, N, 3)) * base
c = c * (1 - (nubi * .13)[..., None]) + np.array([.80, .81, .82]) * (nubi * .13)[..., None]
a = (alone * .36)[..., None]; c = c * (1 - a) + np.array([.66, .67, .685]) * a
b = (fasce * .62)[..., None]; c = c * (1 - b) + np.array([.60, .612, .63]) * b
o = (alone * liscio(.3, 1.8, rumore(7, 3)) * .24)[..., None]; c = c * (1 - o) + caldo * o
l = (linee * .8)[..., None]; c = c * (1 - l) + grigio * l
c = np.clip(c + (grana * .0055)[..., None], 0, 1)

def salva(nome, rgb, q):
    im = bpy.data.images.new(nome, N, N, alpha=False); im.colorspace_settings.name = 'sRGB'
    px = np.ones((N, N, 4), np.float32); px[..., :3] = rgb[::-1]; im.pixels.foreach_set(px.ravel())
    s = bpy.context.scene.render.image_settings
    im.filepath_raw = os.path.join(USCITA, nome); im.file_format = 'JPEG' if nome.endswith('jpg') else 'PNG'
    im.save(quality=q) if nome.endswith('jpg') else im.save()
salva('marmo-lastra.png', c, 95)
# R = venature nette, G = alone (le vene corrono avanti), B = nubi
salva('marmo-vene.png', np.stack([linee, np.clip(alone * .5 + fasce * .5 + linee * .5, 0, 1), nubi], -1), 95)
print('FATTO')
