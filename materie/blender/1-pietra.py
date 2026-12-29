# Genera la roccia a spacco (si ripete senza giunte): inclinazioni in R e G, chiaro/scuro in B, piu' l'altezza per il campione.
# Uso: Blender --background --factory-startup --python 1-pietra.py -- <cartella di uscita>
import bpy, numpy as np, sys, os
USCITA = sys.argv[sys.argv.index('--') + 1]
N = 1024; rng = np.random.default_rng(23)
fy = np.fft.fftfreq(N)[:, None] * N; fx = np.fft.fftfreq(N)[None, :] * N
def rumore(scala, beta, ang=0., allunga=1.):
    a = np.deg2rad(ang); u = (fx*np.cos(a) + fy*np.sin(a))*allunga; v = -fx*np.sin(a) + fy*np.cos(a)
    f = np.sqrt(u*u + v*v); s = 1/(scala**beta + f**beta); s[0, 0] = 0
    n = np.fft.ifft2(np.fft.fft2(rng.standard_normal((N, N)))*s).real; return (n - n.mean())/n.std()
def liscio(a, b, x): t = np.clip((x-a)/(b-a), 0, 1); return t*t*(3-2*t)
A = 68   # le lamine della roccia scendono quasi in verticale
grande = rumore(3, 2.6, A, 2.2)
def lamine(campo, passi, taglio):
    q = campo*passi; f = q - np.floor(q); return (np.floor(q) + liscio(0, taglio, f)*.82 + .18*f)/passi
h = lamine(grande + .10*rumore(12, 2.8, A, 3), 1.7, .13)*1.0
h += .34*lamine(rumore(6, 3.0, A, 2.6) + .05*rumore(24, 2.4, A, 2), 2.2, .16)
h += .12*lamine(rumore(14, 3.0, A, 2.4), 1.6, .14)
h += .050*rumore(22, 2.6, A, 3.2) + .009*rumore(70, 2.0, A, 2.0) - .03*np.abs(rumore(30, 2.6, A, 5))
gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0))/2; gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1))/2
k = 13.0; nx = np.tanh(-gx*k)*.5 + .5; ny = np.tanh(-gy*k)*.5 + .5
# le parti incassate restano scure, come se la luce non ci arrivasse
F = np.fft.fft2(h); media = np.fft.ifft2(F*np.exp(-(fx**2 + fy**2)/(2*9**2))).real
inc = liscio(-.55, .45, h - media)
b = np.clip(.18 + .52*inc + .10*rumore(5, 2, A, 2) + .035*rumore(90, 1.6), 0, 1)
im = bpy.data.images.new('m', N, N); im.colorspace_settings.name = 'Non-Color'
px = np.ones((N, N, 4), np.float32); px[..., 0] = nx; px[..., 1] = ny; px[..., 2] = b
im.pixels.foreach_set(px[::-1].ravel()); im.filepath_raw = os.path.join(USCITA, 'pietra-mappa.png'); im.file_format = 'PNG'; im.save()
np.save(os.path.join(USCITA, 'pietra-altezza.npy'), np.stack([h, b]))
