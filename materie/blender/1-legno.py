# Genera otto tavole di rovere (come tagliate dal tronco) e il campione a spina ungherese.
# Uso: Blender --background --factory-startup --python 1-legno.py -- <cartella di uscita>
import bpy, numpy as np, sys, os
USCITA = sys.argv[sys.argv.index('--') + 1]
W, H, T = 2048, 256, 8           # tavola: lunga W, alta H; T tavole una sotto l'altra
rng = np.random.default_rng(7)

def rumore(h, w, sx, sy):
    """rumore morbido: sx e sy sono le dimensioni medie delle macchie in pixel"""
    fy = np.fft.fftfreq(h)[:, None]; fx = np.fft.fftfreq(w)[None, :]
    s = np.exp(-2 * ((fx * sx) ** 2 + (fy * sy) ** 2) * 2.2)
    n = np.fft.ifft2(np.fft.fft2(rng.standard_normal((h, w))) * s).real
    return (n - n.mean()) / n.std()

def liscio(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

y, x = np.mgrid[0:H, 0:W].astype(float); y = (y - H / 2) / H; x = x / W
tavole = []; rilievi = []
# centro del tronco rispetto alla tavola: 0 = fiammata, lontano = rigatino
centri = [.05, .95, -.18, 1.6, .22, -1.2, -.02, .7]
for i in range(T):
    prof = .10 + .55 * (x - rng.uniform(.1, .9)) ** 2 * rng.uniform(1.2, 2.4) + .22 * abs(rng.normal()) * x
    ond = .055 * rumore(H, W, 700, 90) + .016 * rumore(H, W, 260, 34) + .0035 * rumore(H, W, 90, 8)
    r = np.sqrt((y - centri[i]) ** 2 + (prof + .10 * rumore(H, W, 900, 400)) ** 2) + ond
    anelli = r * rng.uniform(15, 21) + .5 * rumore(H, W, 1400, 200)
    f = anelli % 1
    # legno primaverile: scuro e poroso, attacco netto e coda sfumata
    scuro = liscio(0, .10, f) * (1 - liscio(.12, .75, f))
    forza = .55 + .45 * liscio(-1, 1.2, rumore(H, W, 1100, 60))
    fibra = rumore(H, W, 240, 1.7); fine = rumore(H, W, 90, 1.0)
    pori = liscio(1.0, 2.3, rumore(H, W, 46, 1.1)) * (.25 + .75 * scuro)
    raggi = liscio(1.7, 2.7, rumore(H, W, 34, 5)) * .5
    v = .34 * scuro * forza + .055 * fibra + .03 * fine + .30 * pori - .05 * raggi + .05 * rumore(H, W, 800, 120)
    chiaro = np.array([.775, .630, .465]); cupo = np.array([.375, .262, .165])
    k = np.clip(v + .10, 0, 1)[..., None]
    c = chiaro * (1 - k) + cupo * k
    c *= 1 + .02 * rumore(H, W, 1200, 300)[..., None] * np.array([1, .6, .1])
    tavole.append(c); rilievi.append(-(.5 * pori + .25 * scuro * forza + .06 * fibra))
A = np.clip(np.concatenate(tavole), 0, 1); R = np.concatenate(rilievi)

def salva(nome, a):
    h, w = a.shape[:2]
    im = bpy.data.images.new(nome, w, h); px = np.ones((h, w, 4), np.float32); px[..., :3] = a[::-1]
    im.pixels.foreach_set(px.ravel()); im.filepath_raw = os.path.join(USCITA, nome); im.file_format = 'PNG'; im.save()

salva('legno-tavole.png', A)
# campione: 1400 px, colonne verticali di doghe a 45 gradi
N = 1400; col = 860; passo = 350; ss = 2
Y, X = np.mgrid[0:N * ss, 0:N * ss].astype(float) / ss
X = X + 300; Y = Y + 60
c = np.floor(X / col).astype(int); xl = X - c * col
segno = np.where(c % 2 == 0, 1, -1)
yl = Y + segno * xl                        # lungo la doga yl e' costante
q = np.floor(yl / passo).astype(int); v = yl - q * passo
largo = passo / np.sqrt(2)
lung = xl * np.sqrt(2) + np.where(segno > 0, -1, 1) * v / np.sqrt(2)
u = v / passo
h = (c * 7349 + q * 9151 + 5) % 9973
quale = np.array([0, 3, 2, 5, 4, 1, 6, 7])[(q * 3 + c * 5) % 8]
tu = (lung * (H / largo) * .98 + (h * 37) % 560 + 30).astype(int) % W
tv = quale * H + np.clip((6 + u * (H - 12)).astype(int), 0, H - 1)
tono = (.86 + .26 * ((h * 13) % 97) / 97)
C = A[tv, tu] * tono[..., None] * np.stack([np.ones_like(tono), 1 - .012 * ((h * 7) % 11) / 11, 1 - .05 * ((h * 5) % 13) / 13], -1)
Z = R[tv, tu] * .10
bordo = np.minimum(np.minimum(v, passo - v) / np.sqrt(2), np.minimum(xl, col - xl))
fuga = 1 - liscio(.3, 2.2, bordo); smusso = liscio(0, 7, bordo)
C = C * (1 - .60 * fuga[..., None]); Z = Z + .9 * smusso
rid = lambda a: a.reshape(N, ss, N, ss, -1).mean((1, 3))
C = C * np.array([.74, .70, .66])   # campione piu' scuro della pagina, come il parquet in foto
C = rid(C); Z = rid(Z)[..., 0]
salva('legno-lastra.png', np.clip(C, 0, 1))
salva('legno-rilievo.png', np.repeat(((Z - Z.min()) / (Z.max() - Z.min()))[..., None], 3, -1))
