"""Makes public/og-image.png (1200x630), the link-preview picture.

Typographic only: no photos of Janella or her family. Uses Windows' Georgia and
Segoe Print fonts as stand-ins for the site's fonts. Run with:
    python scripts/make-og-image.py
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = Path("C:/Windows/Fonts")

IVORY = (233, 230, 223)
BURGUNDY = (66, 32, 32)
BLUSHED = (117, 79, 77)
GOLD = (148, 123, 80)
ROSE = (155, 117, 110)
NIGHT = (14, 14, 15)

W, H = 1200, 630
img = Image.new("RGB", (W, H), IVORY)
d = ImageDraw.Draw(img)


def font(name, size):
    return ImageFont.truetype(str(FONTS / name), size)


def sparkle(cx, cy, r, fill):
    s = r * 0.12
    pts = []
    for i in range(16):
        import math

        ang = math.pi / 2 - i * math.pi / 8
        rad = r if i % 4 == 0 else (r * 0.45 if i % 2 == 0 else s)
        pts.append((cx + rad * math.cos(ang), cy - rad * math.sin(ang)))
    d.polygon(pts, fill=fill)


# swatch strip on the right
swatches = [BURGUNDY, BLUSHED, ROSE, (189, 164, 155), (162, 154, 144), GOLD, (123, 116, 91), (67, 63, 42), NIGHT]
x0 = 930
for i, c in enumerate(swatches):
    y = 40 + i * 62
    d.rounded_rectangle((x0, y, x0 + 230, y + 50), radius=14, fill=c)

d.text((70, 70), "the", font=font("georgiai.ttf", 64), fill=BLUSHED)
d.text((62, 125), "Janella", font=font("georgiab.ttf", 190), fill=BURGUNDY)
d.text((80, 345), "Diaries", font=font("segoepr.ttf", 120), fill=GOLD)
d.line((90, 505, 520, 498), fill=ROSE, width=6)
d.text((72, 540), "Family · motherhood · lifestyle  —  @janellaseiwa", font=font("georgia.ttf", 30), fill=NIGHT)

sparkle(560, 400, 38, GOLD)
sparkle(860, 90, 24, ROSE)

out = ROOT / "public" / "og-image.png"
img.save(out, optimize=True)
print("wrote", out)
