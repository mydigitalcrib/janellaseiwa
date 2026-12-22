# Renders the binder's materials (chrome rings and their shadows, the metal rail,
# leather, cotton paper, the window light and the leaves in front of it) for
# src/assets/materials/. Everything is computed here: no stock images.
#
#   python scripts/render-materials.py [name,name]
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import gaussian_filter, map_coordinates
from scipy.spatial import cKDTree

OUT = 'src/assets/materials/'
rng = np.random.default_rng(8)

def smooth(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)

def save(name, rgba, q=86, **kw):
    a = np.clip(rgba, 0, 1)
    im = Image.fromarray((a * 255 + 0.5).astype(np.uint8), 'RGBA' if a.shape[2] == 4 else 'RGB')
    im.save(OUT + name + '.webp', quality=q, method=6, **kw)
    print(name, im.size)

def shrink(a, k):
    h, w, c = a.shape
    return a.reshape(h // k, k, w // k, k, c).mean((1, 3))

# What polished metal sees: a plum room, a big soft window up on the left, a thin
# strip light on the right, and the paper / the dark board below.
def studio(R, ground):
    x, y, z = R[..., 0], R[..., 1], R[..., 2]
    room = np.array([0.42, 0.37, 0.375])
    col = room * (0.35 + 0.9 * smooth(-0.2, 1.0, z))[..., None]
    window = smooth(-0.92, -0.74, x) * (1 - smooth(-0.28, -0.12, x)) * smooth(-0.9, -0.5, -np.abs(y)) * smooth(-0.1, 0.15, z)
    col = col + window[..., None] * np.array([1.75, 1.7, 1.64])
    strip = smooth(0.52, 0.6, x) * (1 - smooth(0.7, 0.78, x)) * smooth(-0.05, 0.2, z)
    col = col + strip[..., None] * np.array([0.75, 0.72, 0.7])
    top = np.exp(-((x - 0.12) ** 2) / 0.012) * smooth(0.75, 0.98, z)
    col = col + top[..., None] * 0.35
    down = smooth(0.12, -0.12, z)[..., None]
    return col * (1 - down) + ground * down * (0.22 + 0.78 * np.clip(-z, 0, 1) ** 0.7)[..., None]

def ring():
    k, W, H = 4, 120, 260           # canvas; the ring is 34 wide in it, the rest is its shadow
    r, cx = 17.0, 34.0
    yy, xx = np.mgrid[0:H * k, 0:W * k] / k
    m = 9.0                          # the ends go down into the holes here
    L = (H - 2 * m) / 2
    t = (yy - H / 2) / L             # -1 … 1 along the ring
    p = 2.6                          # a squarish arch: flat on top, steep at both ends
    at = np.clip(np.abs(t), 0, 0.9999)
    height = (1 - at ** p) ** (1 / p)
    slope = -np.sign(t) * at ** (p - 1) * (1 - at ** p) ** (1 / p - 1) * 0.62
    inv = 1 / np.sqrt(1 + slope ** 2)
    N = np.stack([np.zeros_like(t), -slope * inv, inv], -1)
    u = (xx - cx) / r
    c = np.sqrt(np.clip(1 - u ** 2, 0, 1))
    n = c[..., None] * N
    n[..., 0] += u
    # hammer the reflections a hair, so they are not computer-perfect
    wob = gaussian_filter(rng.standard_normal(t.shape), 9 * k); wob /= np.abs(wob).max()
    n[..., 0] += wob * 0.02
    n /= np.linalg.norm(n, axis=-1, keepdims=True)
    R = 2 * n[..., 2:3] * n - np.array([0, 0, 1.0])
    near = smooth(0.45, 0.8, np.abs(t))[..., None]
    ground = np.array([0.04, 0.036, 0.036]) * (1 - near) + np.array([0.62, 0.6, 0.56]) * near
    col = studio(R, ground)
    fres = (1 - np.clip(n[..., 2], 0, 1)) ** 4
    col = col * (0.9 + 0.25 * fres[..., None])
    # the joint where the two halves close
    j = np.abs(yy - H / 2 - 1.1 * np.sign(xx - cx))
    col = col * (1 - 0.72 * np.exp(-(j / 0.75) ** 2))[..., None]
    col = col + (0.18 * np.exp(-((j - 1.6) / 0.6) ** 2))[..., None]
    col = col * (1 - 0.88 * smooth(0.84, 0.99, np.abs(t)))[..., None]
    a = smooth(1.02, 0.97, np.abs(u)) * (np.abs(t) < 1)
    # rounded where it enters the hole
    end = np.hypot(u, np.clip((np.abs(t) - (1 - r / L * 0.8)) / (r / L * 0.8), 0, None))
    a = a * smooth(1.03, 0.97, end)
    col = np.clip(col, 0, None); col = col / (1 + 0.18 * col)   # soft highlights
    # shadow: the higher the ring, the farther and softer its shadow
    sh = np.zeros((H * k, W * k))
    for soft, amt in ((3.2 * k, 0.5), (7.5 * k, 0.42)):
        s = (np.abs(xx - cx - height * 34 - 2) < r * 0.62) & (np.abs(t) < 0.985)
        sh += gaussian_filter(s.astype(float), soft) * amt
    sh = np.clip(sh, 0, 0.62)
    alpha = a + sh * (1 - a)
    rgb = col * a[..., None] / np.maximum(alpha, 1e-4)[..., None]
    save('ring', shrink(np.dstack([rgb, alpha]), k), 92)

def rail():
    k, W, H = 3, 1200, 44
    yy, xx = np.mgrid[0:H * k, 0:W * k] / k
    r = 13.0; cy = 19.0
    v = (yy - cy) / r
    # the ends: rounded plates
    e = np.maximum(np.maximum(14 + r - xx, xx - (W - 14 - r)), 0) / r
    d = np.hypot(np.where(e > 0, e, 0), v)
    a = smooth(1.02, 0.96, d)
    flat = np.clip((np.abs(v) - 0.35) / 0.65, 0, 1) * np.sign(v)     # a flat top with rolled edges
    ny = flat ** 3 * 0.92; nx = np.sign(xx - W / 2) * np.clip(e, 0, 1) ** 3 * 0.8
    nz = np.sqrt(np.clip(1 - ny ** 2 - nx ** 2, 0.02, 1))
    streak = gaussian_filter(rng.standard_normal(xx.shape), (0.35 * k, 60 * k)); streak /= np.abs(streak).max()
    light = 0.30 + 0.62 * np.exp(-((v + 0.55) / 0.26) ** 2) + 0.16 * np.exp(-((v - 0.72) / 0.16) ** 2) - 0.22 * smooth(0.0, 1.0, v)
    light = light * (0.75 + 0.35 * nz) + streak * 0.05
    # slow bands of the room along the length
    light *= 1 + 0.16 * np.sin(xx / W * 9.0 + 0.7) + 0.10 * np.sin(xx / W * 23.0 + 2.1)
    for x0 in (44, W - 44):                                         # rivets
        q = np.hypot(xx - x0, yy - cy) / 6.4
        dome = np.clip(0.42 - 0.6 * ((xx - x0) * 0.4 + (yy - cy)) / 6.4, 0.06, 1.0)
        light = np.where(q < 1, dome, light * (1 - 0.5 * np.exp(-((q - 1.12) / 0.16) ** 2)))
    col = np.clip(light, 0, 1.2)[..., None] * np.array([1.0, 0.975, 0.95])
    sh = gaussian_filter((np.hypot(np.where(e > 0, e, 0), (yy - cy - 6) / r) < 1).astype(float), 3.2 * k) * 0.8
    alpha = a + sh * (1 - a)
    save('rail', shrink(np.dstack([col * a[..., None] / np.maximum(alpha, 1e-4)[..., None], alpha]), k), 88)

def leather(name, base, spec, S=560, cells=5200, q=74, bump=1.15):
    # grain: rounded cells with creases between them (seamless)
    pts = rng.random((cells, 2)) * S
    for _ in range(2):   # even them out a little
        tree = cKDTree(pts, boxsize=S)
        g = np.stack(np.meshgrid(np.arange(0, S, 2.0), np.arange(0, S, 2.0)), -1).reshape(-1, 2)
        own = tree.query(g)[1]
        d = (g - pts[own] + S / 2) % S - S / 2
        cnt = np.maximum(np.bincount(own, minlength=cells), 1)
        pts = (pts + 0.7 * np.stack([np.bincount(own, d[:, i], cells) / cnt for i in (0, 1)], -1)) % S
    k = 2
    g = np.stack(np.meshgrid(np.arange(S * k) / k, np.arange(S * k) / k), -1)
    warp = np.stack([gaussian_filter(rng.standard_normal((S * k, S * k)), 7 * k, mode='wrap') for _ in range(2)], -1)
    g = (g + warp / np.abs(warp).max() * 5) % S
    dist = cKDTree(pts, boxsize=S).query(g.reshape(-1, 2), k=2)[0].reshape(S * k, S * k, 2)
    h = smooth(0, 3.4, dist[..., 1] - dist[..., 0])
    size = gaussian_filter(rng.standard_normal(h.shape), 26 * k, mode='wrap'); size /= np.abs(size).max()
    h = h * (0.8 + 0.35 * size) + 0.10 * gaussian_filter(rng.standard_normal(h.shape), 1.1, mode='wrap')
    h = gaussian_filter(h, 1.3, mode='wrap')
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)); dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0))
    n = np.dstack([-dx * bump, -dy * bump, np.ones_like(h)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
    l = np.array([-0.45, -0.62, 0.64]); l /= np.linalg.norm(l)
    diff = np.clip((n * l).sum(2), 0, 1) / l[2]
    half = l + np.array([0, 0, 1.0]); half /= np.linalg.norm(half)
    gl = np.clip((n * half).sum(2), 0, 1) ** 34
    col = np.array(base) * (diff * (0.86 + 0.14 * h))[..., None] + spec * gl[..., None] * np.array([1, 0.95, 0.92])
    save(name, shrink(col, k), q)

def paper():
    S, k = 640, 2
    n = S * k
    f = lambda s: (lambda x: x / x.std())(gaussian_filter(rng.standard_normal((n, n)), s, mode='wrap'))
    h = 0.55 * f(1.2) + 0.7 * f(3.0) + 0.5 * f(8) + 0.35 * f(26)
    # cotton fibres
    im = Image.new('L', (n, n), 0); dr = ImageDraw.Draw(im)
    for _ in range(420):
        x, y = rng.random(2) * n; ang = rng.random() * 6.28; bend = rng.normal() * 0.05
        pts = []
        for _ in range(int(rng.integers(14, 42))):
            pts.append((x, y)); x += 3 * np.cos(ang); y += 3 * np.sin(ang); ang += bend
        for ox in (-n, 0, n):
            for oy in (-n, 0, n):
                dr.line([(a + ox, b + oy) for a, b in pts], fill=int(rng.integers(70, 200)), width=1)
    fib = gaussian_filter(np.asarray(im, float) / 255, 0.8, mode='wrap')
    h = h + fib * 5
    dx = np.roll(h, -1, 1) - np.roll(h, 1, 1); dy = np.roll(h, -1, 0) - np.roll(h, 1, 0)
    shade = 1 - 0.016 * (dx * 0.6 + dy * 0.8) + 0.0045 * f(60) - fib * 0.012
    base = np.array([0xE9, 0xE6, 0xDF]) / 255
    save('paper', shrink(base * shade[..., None], k), 82)

# The light of the room, black or warm white with transparency
def leaves():
    W, H = 1500, 900
    im = Image.new('L', (W, H), 0); dr = ImageDraw.Draw(im)
    def leaf(x, y, ang, ln, wd):
        t = np.linspace(0, 1, 26)
        w = wd * np.sin(np.pi * t ** 0.8) * (1 - 0.25 * t)
        ca, sa = np.cos(ang), np.sin(ang)
        side = [(x + ca * ln * a - sa * b, y + sa * ln * a + ca * b) for a, b in zip(t, w)]
        back = [(x + ca * ln * a + sa * b, y + sa * ln * a - ca * b) for a, b in zip(t[::-1], w[::-1])]
        dr.polygon(side + back, fill=255)
    def branch(x, y, ang, n, step, ln, curve):
        for i in range(n):
            s = 1 - 0.5 * i / n
            x2, y2 = x + step * np.cos(ang), y + step * np.sin(ang)
            dr.line([(x, y), (x2, y2)], fill=255, width=max(2, int(7 * s)))
            for side in (-1, 1):
                leaf(x2, y2, ang + side * (0.75 + rng.normal() * 0.12), ln * s * (0.9 + rng.random() * 0.25), ln * 0.13 * s)
            x, y, ang = x2, y2, ang + curve
        leaf(x, y, ang, ln * 0.6, ln * 0.1)
    branch(-60, 60, 0.42, 11, 62, 190, 0.035)
    branch(120, -90, 0.95, 8, 58, 170, -0.05)
    branch(-80, 420, 0.05, 8, 56, 160, 0.06)
    a = np.asarray(im, float) / 255
    # sharper near the wall it hangs from, softer far away
    soft, softer = gaussian_filter(a, 9), gaussian_filter(a, 20)
    m = np.linspace(0, 1, W)[None, :]
    a = soft * (1 - m) + softer * m
    a = np.asarray(Image.fromarray((a * 255).astype(np.uint8)).resize((750, 450), Image.LANCZOS), float) / 255
    save('leaves', np.dstack([np.ones((450, 750, 3)) * [0.12, 0.05, 0.06], a * 0.15]), 72)

def window():
    W, H = 960, 540
    yy, xx = np.mgrid[0:H, 0:W].astype(float)
    # slanting panes of afternoon light
    u = (xx - 0.62 * yy) / 210.0 - 0.15
    v = (yy + 0.10 * xx) / 205.0 + 0.10
    pane = lambda t: smooth(0.045, 0.085, t % 1) * (1 - smooth(0.915, 0.955, t % 1))
    lit = pane(u) * pane(v) * (np.floor(u) >= 0) * (np.floor(u) <= 1) * (np.floor(v) >= 0) * (np.floor(v) <= 2)
    lit = gaussian_filter(lit, 5.5) * 0.65 + gaussian_filter(lit, 17) * 0.35
    lit = lit / lit.max()
    # the room is a little darker than the light on the desk
    dark, warm = (1 - lit) * 0.08, lit * 0.08
    a = dark + warm
    rgb = (dark[..., None] * np.array([0.12, 0.05, 0.06]) + warm[..., None] * np.array([1.0, 0.92, 0.8])) / a[..., None]
    save('window', np.dstack([rgb, a]), 76)

ALL = {
    'ring': ring, 'rail': rail, 'paper': paper, 'leaves': leaves, 'window': window,
    'board': lambda: leather('board', (0.078, 0.070, 0.072), 0.05, S=420, cells=3000, q=78),
    'cover': lambda: leather('cover', (0.262, 0.122, 0.132), 0.07, cells=5600, q=82),
}
for name in (sys.argv[1].split(',') if len(sys.argv) > 1 else ALL):
    ALL[name]()
