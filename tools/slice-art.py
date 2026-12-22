# Cuts the Google Flow sheets (objects on flat magenta) into transparent webp files in public/art/.
#   python tools/slice-art.py <folder with town.jpg kitchen.jpg and the sheets below as jpg>
# Needs opencv-python, numpy, pillow.
import os, sys, cv2, numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps

src, out = sys.argv[1], 'public/art'
SHEETS = {
    'cats': (3, 3, ['cat-0', 'cat-1', 'cat-2', 'cat-3', 'cat-4', 'cat-5', 'cat-6', None, None]),
    'objA': (4, 3, 'apple strawberry watermelon cherry orange carrot iceCream flower sun star ball balloon'.split()),
    'objB': (4, 3, 'fish butterfly dog bunny frog owl car rocket dino plane palette'.split() + [None]),
    'pizza': (3, 3, ['dough', 'dough-baked', 'sauce-tomato', 'sauce-cream', 'sauce-pesto', 'cheese-raw', 'cheese-baked', 'cheese', None]),
    'objC': (4, 3, ['pepperoni', 'mushroom', 'olive', 'pepper', 'corn', 'tomatoSlice', None, None, 'jar-r', 'jar-y', 'jar-b', 'jar-w']),
    'bowl': (1, 1, ['bowl']),
    'boards': (3, 2, [f'board-{i}' for i in range(6)]),
    'backs': (4, 3, [f'back-{i}' for i in range(12)]),
}
# outlines of the four sails and the hub, in pixels of the 768 px wide town
SAILS = [
    [(460.0, 549.0), (451.5, 560.0), (485.5, 590.0), (495.5, 597.5), (498.0, 595.5), (492.5, 585.5)],
    [(534.5, 548.0), (545.5, 556.0), (513.0, 591.5), (499.0, 599.0), (496.0, 596.0), (505.0, 587.0)],
    [(492.5, 599.0), (497.0, 601.5), (488.0, 612.0), (460.0, 647.5), (449.0, 637.5), (483.0, 606.0)],
    [(499.0, 598.0), (504.0, 608.0), (541.0, 635.0), (534.0, 647.5), (501.5, 613.0), (495.0, 601.0)],
    [(491.0, 595.8), (494.3, 592.5), (498.7, 592.5), (502.0, 595.8), (502.0, 600.2), (498.7, 603.5), (494.3, 603.5), (491.0, 600.2)],
]

def key(path):
    """Loads a picture on flat magenta; returns it as float rgb, the rgb without magenta, and its alpha (0..1)."""
    im = np.asarray(Image.open(path).convert('RGB')).astype(float)
    bg = np.median(im[:12].reshape(-1, 3), axis=0)
    # share of magenta in each pixel; removing it also clears the pink fringe
    m = np.clip((np.minimum(im[..., 0], im[..., 2]) - im[..., 1]) / (min(bg[0], bg[2]) - bg[1]), 0, 1)
    a = np.clip((.72 - m) / .6, 0, 1)  # trims the blended edge pixels
    rgb = np.clip((im - m[..., None] * bg) / np.maximum(1 - m, .15)[..., None], 0, 255)
    return im, rgb, a

for sheet, (cols, rows, names) in SHEETS.items():
    im, rgb, a = key(f'{src}/{sheet}.jpg')
    h, w = im.shape[:2]
    n, lab, st, cen = cv2.connectedComponentsWithStats((a > .12).astype('uint8'))
    cells = {}
    for i in range(1, n):
        if st[i, 4] > 25:
            cells.setdefault(int(cen[i][1] * rows / h) * cols + int(cen[i][0] * cols / w), []).append(i)
    assert len(cells) == cols * rows, f'{sheet}: {len(cells)} objects found'
    for k, name in enumerate(names):
        if not name: continue
        mask = cv2.dilate(np.isin(lab, cells[k]).astype('uint8'), np.ones((3, 3)))
        ys, xs = np.where(mask)
        x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
        if sheet in ('boards', 'backs'):
            # pink paint would be keyed out with the magenta, so these are cut by shape: a disc or a square, trimmed inside the edge
            t = round((x1 - x0) * (.012 if sheet == 'boards' else .035))
            cut = Image.fromarray(im[y0 + t:y1 - t, x0 + t:x1 - t].astype('uint8')).resize((480, 480) if sheet == 'boards' else (320, 320), Image.LANCZOS)
            if sheet == 'boards':
                yy, xx = np.mgrid[:480, :480]
                cut.putalpha(Image.fromarray((np.clip(239 - np.hypot(xx - 239.5, yy - 239.5), 0, 1) * 255).astype('uint8')))
            cut.save(f'{out}/{name}.webp', quality=86)
            continue
        cut = np.dstack([rgb, a * 255 * mask])[y0:y1, x0:x1].astype('uint8')
        if name == 'dough': cut[..., :3] = cut[..., :3] * [.95, .85, .68]  # wheat tone, so white cream sauce shows on it
        # small and red on a pizza, sucuk and tomato look alike: sucuk goes dark, tomato becomes a half slice
        if name == 'pepperoni': cut[..., :3] = cut[..., :3] * [.7, .52, .52]
        if name == 'tomatoSlice': cut = cut[:round(cut.shape[0] * .54)]
        # cats keep one scale and sit on the bottom edge, so changing outfits never resizes the kitten
        side = round(w / cols * 1.04) if sheet == 'cats' else round(max(cut.shape[:2]) * 1.04)
        side = max(side, *cut.shape[:2])
        if name == 'cat-0': Image.fromarray(cut).resize((320, round(320 * cut.shape[0] / cut.shape[1])), Image.LANCZOS).save(f'{out}/cat.webp', quality=88)  # tight crop for cards
        sq = Image.new('RGBA', (side, side))
        ch, cw = cut.shape[:2]
        sq.paste(Image.fromarray(cut), ((side - cw) // 2, side - ch if sheet == 'cats' else (side - ch) // 2))
        px = 640 if name == 'bowl' else 320
        sq.resize((px, px), Image.LANCZOS).save(f'{out}/{name}.webp', quality=88)
for name in ('town', 'kitchen'):
    Image.open(f'{src}/{name}.jpg').convert('RGB').save(f'src/assets/{name}.webp', quality=84)

# ---- home screen windmill: the sails cut out of the town, and a patch of the town without them ----
# style.css (body[data-scene=home]::before / ::after) holds the same centre and size
CX, CY, R = 496.5, 598, 80
town = np.asarray(Image.open(f'{src}/town.jpg').convert('RGB').resize((768, 1376), Image.LANCZOS))
sails = np.zeros((1376, 768, 3), 'uint8')
for poly in SAILS:
    cv2.fillPoly(sails, [np.round(np.array(poly) * 4).astype('int32')], (255,) * 3, cv2.LINE_AA, 2)
box = np.s_[round(CY - R):round(CY + R), round(CX - R):round(CX + R)]
hole = cv2.dilate(sails[..., 0], np.ones((5, 5)))[box]
# behind the sails: sky, roof and wall are each filled from their own paint only, then the ink outline is drawn back
roof, wall = [(86.5, 48.5), (74, 67), (63.5, 83), (86, 87), (110, 84), (99, 67)], [(69.5, 85), (86, 87), (107.5, 85), (114.5, 135), (56.5, 135)]
def area(poly): return cv2.fillPoly(np.zeros((2 * R, 2 * R), 'uint8'), [np.round(np.array(poly) * 4).astype('int32')], 255, cv2.LINE_8, 2)
def fill(mask): return cv2.inpaint(town[box], mask, 4, cv2.INPAINT_TELEA)
pic = town[box].copy()
inner = [area(q) for q in (roof, wall)]
pic[hole > 0] = fill(cv2.dilate(hole | inner[0] | inner[1], np.ones((5, 5))))[hole > 0]
for q, m in zip((wall, roof), inner[::-1]):
    core = cv2.erode(m, np.ones((11, 11)))
    pic[(hole > 0) & (m > 0)] = fill(hole | (255 - core))[(hole > 0) & (m > 0)]
ink = pic.copy()
for q in (wall, roof):
    cv2.polylines(ink, [np.round(np.array(q if q is roof else [q[4], q[0], q[1], q[2], q[3]]) * 4).astype('int32')], q is roof, (92, 48, 30), 1, cv2.LINE_AA, 2)
still = np.where(hole[..., None] > 0, ink, pic)
yy, xx = np.mgrid[:2 * R, :2 * R] - R + .5
fade = np.clip((R - 1 - np.maximum(abs(xx), abs(yy))) / 5, 0, 1) * 255  # soft edge, so the patch has no seam
Image.fromarray(np.dstack([still, fade]).astype('uint8')).save('src/assets/mill.webp', quality=92)
Image.fromarray(np.dstack([town[box], sails[box][..., 0]])).save('src/assets/sails.webp', quality=92)

# ---- brand: launcher icons, launch screen, notification picture, store icon ----
RES, SKY = 'android/app/src/main/res', '#6FC1BC'
_, rgb, a = key(f'{src}/portrait.jpg')
cat = Image.fromarray(np.dstack([rgb, a * 255]).astype('uint8'))
cat = cat.crop(cat.getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox())
cat.putalpha(cat.getchannel('A').filter(ImageFilter.MinFilter(9)).filter(ImageFilter.GaussianBlur(1)))  # trims the pink rim
wide = Image.open(f'{src}/town-wide.jpg').convert('RGB')
tall = Image.open(f'{src}/town.jpg').convert('RGB')
os.makedirs('store/art', exist_ok=True)
cat.save('store/art/cat.webp', quality=90)
wide.save('store/art/town-wide.webp', quality=86)

def with_cat(base, width, top):
    c = cat.resize((round(width), round(width * cat.height / cat.width)), Image.LANCZOS)
    base.paste(c, (round((base.width - c.width) / 2), round(top)), c)
    return base

def icon(px):  # the visible 72dp of the adaptive icon, as one flat square
    return with_cat(Image.new('RGBA', (px, px), SKY), px * .88, px * .13)

icon(512).convert('RGB').save('store/play-icon-512.png')
for dpi, k in {'mdpi': 1, 'hdpi': 1.5, 'xhdpi': 2, 'xxhdpi': 3, 'xxxhdpi': 4}.items():
    d = f'{RES}/mipmap-{dpi}'
    n = round(108 * k)
    with_cat(Image.new('RGBA', (n, n)), n * .59, n * .255).save(f'{d}/ic_launcher_foreground.png')
    for name, radius in (('ic_launcher', .22), ('ic_launcher_round', .5)):
        m = Image.new('L', (512, 512))
        ImageDraw.Draw(m).rounded_rectangle((0, 0, 511, 511), 512 * radius, fill=255)
        im = icon(512)
        im.putalpha(m)
        im.resize((round(48 * k),) * 2, Image.LANCZOS).save(f'{d}/{name}.png')
for folder, size in {
    'drawable': (480, 320), 'drawable-land-mdpi': (480, 320), 'drawable-land-hdpi': (800, 480), 'drawable-land-xhdpi': (1280, 720),
    'drawable-land-xxhdpi': (1600, 960), 'drawable-land-xxxhdpi': (1920, 1280), 'drawable-port-mdpi': (320, 480), 'drawable-port-hdpi': (480, 800),
    'drawable-port-xhdpi': (720, 1280), 'drawable-port-xxhdpi': (960, 1600), 'drawable-port-xxxhdpi': (1280, 1920)}.items():
    w, h = size
    cw = min(w * .56, h * .5)
    os.makedirs(f'{RES}/{folder}', exist_ok=True)
    with_cat(ImageOps.fit(tall if h > w else wide, size, Image.LANCZOS), cw, h - cw * cat.height / cat.width * .93).save(f'{RES}/{folder}/splash.webp', quality=84)
os.makedirs(f'{RES}/drawable-nodpi', exist_ok=True)
icon(256).convert('RGB').save(f'{RES}/drawable-nodpi/notif_cat.webp', quality=88)
