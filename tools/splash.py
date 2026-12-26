# Draws the launch screen from the art in the repo: the kitten in front of the town, in a round frame, and the wordmark.
#   python tools/splash.py [preview.png]      (the preview shows both on a 1080x2400 phone)
# Needs pillow, fonttools.
import io, sys
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont

RES, SKY, INK, CREAM = 'android/app/src/main/res/drawable-nodpi', '#6FC1BC', '#17343a', '#fff6e2'
ICON = 1152  # Android draws the icon at 288dp and shows only the middle circle, 192dp wide
DISC, RING = 752, 16

def round_mask(d):
    m = Image.new('L', (d * 4, d * 4))
    ImageDraw.Draw(m).ellipse((0, 0, d * 4 - 1, d * 4 - 1), fill=255)
    return m.resize((d, d), Image.LANCZOS)

inner = DISC - 2 * RING
scene = Image.open('src/assets/town.webp').convert('RGB').crop((226, 506, 766, 1046)).resize((inner, inner), Image.LANCZOS)
cat = Image.open('store/art/cat.webp').convert('RGBA')
cw = round(inner * .66)
cat = cat.resize((cw, round(cw * cat.height / cat.width)), Image.LANCZOS)
scene.paste(cat, ((inner - cw) // 2, round(inner * .33)), cat)
icon = Image.new('RGBA', (ICON, ICON), SKY)
o = (ICON - DISC) // 2
icon.paste(CREAM, (o, o, o + DISC, o + DISC), round_mask(DISC))
icon.paste(scene, (o + RING, o + RING), round_mask(inner))
icon.convert('RGB').save(f'{RES}/splash_icon.webp', quality=90)

font = TTFont('node_modules/@fontsource/grandstander/files/grandstander-latin-800-normal.woff')
font.flavor = None
ttf = io.BytesIO()
font.save(ttf)
ttf.seek(0)
name = Image.new('RGBA', (800, 320), INK + '00')  # 200x80dp, the size Android gives this picture
ImageDraw.Draw(name).text((400, 160), 'Purrville', INK, ImageFont.truetype(ttf, 172), anchor='mm')
name.save(f'{RES}/splash_name.webp', lossless=True)

if len(sys.argv) > 1:
    k = 1080 / 412  # px per dp
    phone = Image.new('RGB', (1080, 2400), SKY)
    n = round(288 * k)
    pic = icon.convert('RGB').resize((n, n), Image.LANCZOS)
    s = round(192 * k)
    e = (n - s) // 2
    phone.paste(pic.crop((e, e, e + s, e + s)), ((1080 - s) // 2, (2400 - s) // 2), round_mask(s))
    b = name.resize((round(200 * k), round(80 * k)), Image.LANCZOS)
    phone.paste(b, ((1080 - b.width) // 2, 2400 - round(60 * k) - b.height), b)
    phone.save(sys.argv[1])
