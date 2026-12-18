#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif (PIL, deterministic)."""
import math, os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ACC = (52, 211, 153)
ACC2 = (245, 158, 11)
BG, PANEL, LINE, TXT, MUT = (11,15,23), (22,32,47), (38,52,76), (232,237,245), (159,176,199)
TITLE = 'Northeast Brazil Flavors Notebook'
SUB = 'Acarajé, baião and sertão ingredients, scaled in a clay-pot notebook.'
STATS = [('Servings', 6), ('Total (g)', 1548), ('Pot (L)', 2.5), ('Time (min)', 55)]
N = 1945

def font(size, bold=False):
    name = "DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"
    for base in ("/usr/share/fonts/truetype/dejavu/", "/usr/share/fonts/"):
        p = base + name
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

def motif(d, cx, cy, s, phase=0.0):
    for dx in (-46, 0, 46):
        pts = [(cx+(dx+10*math.sin((yy+phase*26)/13))*s, cy-(66+yy)*s) for yy in range(0, 52, 4)]
        d.line(pts, fill=ACC, width=max(2, int(6*s)))
    d.ellipse([cx-104*s, cy-72*s, cx+104*s, cy-40*s], fill=ACC)
    d.polygon([(cx-96*s, cy-56*s), (cx+96*s, cy-56*s), (cx+72*s, cy+62*s), (cx-72*s, cy+62*s)], fill=(28,20,16), outline=ACC, width=4)
    for yy in (-8, 26):
        d.arc([cx-84*s, cy+(yy-26)*s, cx+84*s, cy+(yy+26)*s], 15, 165, fill=ACC2, width=max(2, int(5*s)))
    for dx in (-44, 0, 44):
        d.ellipse([cx+(dx-8)*s, cy+2*s, cx+(dx+8)*s, cy+18*s], fill=ACC)

def frame(wpx, hpx, phase=0.0, full=True):
    img = Image.new("RGB", (wpx, hpx), BG)
    d = ImageDraw.Draw(img)
    for i in range(160):
        d.line([(wpx-i*3, 0), (wpx, i*2)], fill=tuple(int(BG[c]+(ACC[c]-BG[c])*0.10*(1-i/160)) for c in range(3)))
    d.text((48, 40), f"ara{N}", font=font(30, True), fill=ACC)
    d.text((48, 82), TITLE, font=font(42 if full else 32, True), fill=TXT)
    d.text((48, 140 if full else 128), SUB[:76], font=font(20), fill=MUT)
    for i, lab in enumerate(("EN", "PT", "ES")):
        x = wpx-250+i*66
        d.rounded_rectangle([x, 44, x+56, 84], radius=20, fill=ACC if i == 0 else PANEL, outline=LINE)
        d.text((x+14, 54), lab, font=font(19, True), fill=BG if i == 0 else MUT)
    motif(d, wpx//2, int(hpx*0.54), 1.4 if full else 1.0, phase)
    if full:
        cw = (wpx-96-3*16)//4
        for i, (lab, val) in enumerate(STATS[:4]):
            x = 48+i*(cw+16); y = hpx-168
            d.rounded_rectangle([x, y, x+cw, y+118], radius=18, fill=PANEL, outline=LINE, width=2)
            d.text((x+20, y+18), str(val), font=font(38, True), fill=ACC)
            d.text((x+20, y+72), lab.upper()[:26], font=font(16, True), fill=MUT)
    return img

def main():
    os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
    frame(1280, 800).save(os.path.join(ROOT, "assets", "print.png"))
    frames = [frame(800, 500, phase=i*0.45, full=False) for i in range(14)]
    frames[0].save(os.path.join(ROOT, "assets", "demo.gif"), save_all=True,
                   append_images=frames[1:], duration=110, loop=0)
    print("assets ok")

if __name__ == "__main__":
    main()
