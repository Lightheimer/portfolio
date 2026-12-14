"""Génère les cartes de visite PDF (recto / verso, 85 x 55 mm, une par photo, public/cartes/carte-NN.pdf) et les icônes de l'application.

Usage : python3 scripts/carte/generer.py [URL_DU_SITE]
Écrit public/carte-de-visite-junior-samuel-koudji.pdf, public/carte-de-visite.png,
public/icone-192.png, public/icone-512.png, public/icone-maskable-512.png et src/app/apple-icon.png.
Dépendances (hors du site) : segno, playwright (Chromium).
"""
import base64, pathlib, sys
import segno
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[2]
URL = sys.argv[1] if len(sys.argv) > 1 else "https://application-nine-henna.vercel.app"
FONTS = ROOT / "node_modules"

def font(path):
    return base64.b64encode((FONTS / path).read_bytes()).decode()

ANTON = font("@fontsource/anton/files/anton-latin-400-normal.woff2")
INTER = font("@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2")
FRAUNCES = font("@fontsource-variable/fraunces/files/fraunces-latin-wght-italic.woff2")

qr_svg = segno.make(URL, error="m").svg_inline(scale=1, dark="#0f0e0c", light=None, border=0, omitsize=True)
short = URL.replace("https://", "").replace("http://", "").rstrip("/")

CSS = f"""
@font-face{{font-family:Anton;src:url(data:font/woff2;base64,{ANTON}) format('woff2')}}
@font-face{{font-family:Inter Tight;src:url(data:font/woff2;base64,{INTER}) format('woff2');font-weight:100 900}}
@font-face{{font-family:Fraunces;font-style:italic;src:url(data:font/woff2;base64,{FRAUNCES}) format('woff2');font-weight:100 900}}
*{{margin:0;padding:0;box-sizing:border-box}}
body{{font-family:'Inter Tight',sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
.d{{font-family:Anton,sans-serif;text-transform:uppercase;line-height:.86}}
.it{{font-family:Fraunces,serif;font-style:italic}}
"""

PHOTOS = [
    "03-portrait-sherpa-cravate", "08-gilet-gris", "09-casquette-rouge", "13-tenue-veste-kaki",
    "10-echarpe-creme", "14-tenue-doudoune-noire", "12-tenue-pull-creme", "01-hero-capuche-echarpe",
]

def photo_b64(name):
    from PIL import Image
    import io
    im = Image.open(ROOT / "public/photos" / f"{name}.jpg").convert("RGB")
    im.thumbnail((900, 900))
    buf = io.BytesIO()
    im.save(buf, "JPEG", quality=80)
    return base64.b64encode(buf.getvalue()).decode()

GRAIN = ("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'>"
         "<filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/>"
         "<feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0'/></filter>"
         "<rect width='100%' height='100%' filter='url(%23n)'/></svg>")

def card(i, name):
    ph = photo_b64(name)
    n = f"{i + 1:02d}"
    total = f"{len(PHOTOS):02d}"
    return f"""<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><style>{CSS}
@page{{size:85mm 55mm;margin:0}}
.p{{width:85mm;height:55mm;position:relative;overflow:hidden;page-break-after:always}}
.p:last-child{{page-break-after:auto}}
.grain{{position:absolute;inset:0;background:url("{GRAIN}");background-size:120px;opacity:.16;mix-blend-mode:overlay;pointer-events:none}}
.recto{{background:#0f0e0c;color:#f5f0e6}}
.photo{{position:absolute;top:0;right:0;width:58%;height:100%;overflow:hidden;
  -webkit-mask-image:linear-gradient(to right,transparent 0%,#000 42%);mask-image:linear-gradient(to right,transparent 0%,#000 42%)}}
.photo img{{width:100%;height:100%;object-fit:cover;object-position:50% 16%;filter:grayscale(1) contrast(1.22) brightness(.82)}}
.photo .teinte{{position:absolute;inset:0;background:linear-gradient(200deg,rgba(150,20,15,.12) 0%,rgba(210,35,27,.55) 100%);mix-blend-mode:multiply}}
.photo .lueur{{position:absolute;inset:0;background:radial-gradient(circle at 85% 105%,rgba(210,35,27,.55),transparent 55%);mix-blend-mode:screen}}
.verso{{background:#ece6da;color:#0f0e0c}}
.stamp{{position:absolute;right:4.5mm;top:4.5mm;width:15mm;height:19mm;background:#f5f0e6;padding:.9mm;outline:.3mm solid #d2231b;transform:rotate(4deg);box-shadow:1.2mm 1.2mm 0 #0f0e0c}}
.stamp img{{width:100%;height:100%;object-fit:cover;object-position:50% 14%;filter:grayscale(1) contrast(1.1)}}
</style></head><body>
<section class="p recto">
  <div class="photo"><img src="data:image/jpeg;base64,{ph}"><div class="teinte"></div><div class="lueur"></div></div>
  <div style="position:absolute;left:5mm;top:5mm;bottom:5mm;width:.5mm;background:#d2231b"></div>
  <p style="position:absolute;left:8mm;top:5mm;font-size:5.2pt;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#d2231b">Développement · Image · Récit</p>
  <p class="d" style="position:absolute;left:7.6mm;top:14.5mm;font-size:27pt;text-shadow:0 .4mm 1.4mm rgba(0,0,0,.45)">Samuel<br><span style="color:#d2231b">Koudji</span></p>
  <p class="it" style="position:absolute;left:8mm;bottom:5mm;font-size:6.6pt;color:#e6ded0">Junior Samuel Koudji · From Serenity</p>
  <p style="position:absolute;right:4mm;bottom:4mm;font-size:5pt;font-weight:600;letter-spacing:.14em;color:#f5f0e6;opacity:.85">N° {n}/{total}</p>
  <div class="grain"></div>
</section>
<section class="p verso">
  <div style="position:absolute;left:5mm;top:5mm;width:25mm;height:25mm;background:#f5f0e6;padding:1.8mm;box-shadow:1.4mm 1.4mm 0 #d2231b">{qr_svg.replace('<svg', '<svg style="width:100%;height:100%"')}</div>
  <p style="position:absolute;left:5mm;top:33.5mm;width:27mm;font-size:4.8pt;line-height:1.3;color:#5f584d">Scannez : le portfolio s'ouvre</p>
  <div style="position:absolute;left:36mm;top:6mm;right:21mm">
    <p class="d" style="font-size:12.5pt">Écrivez-moi</p>
    <div style="margin-top:2.6mm;display:flex;flex-direction:column;gap:1.4mm;font-size:6.2pt;line-height:1.2">
      <p>koudjisamson@gmail.com</p>
      <p>+33 6 66 66 83 24</p>
      <p>in/junior-samuel-koudji</p>
      <p>github.com/Lightheimer</p>
    </div>
  </div>
  <div class="stamp"><img src="data:image/jpeg;base64,{ph}"></div>
  <p style="position:absolute;left:36mm;bottom:9mm;font-size:5.8pt;font-weight:600;letter-spacing:.05em;color:#d2231b">{short}</p>
  <svg style="position:absolute;left:0;right:0;bottom:-.2mm;height:4.4mm;width:100%" viewBox="0 0 340 16" preserveAspectRatio="none"><path fill="#0f0e0c" d="M0 9 L14 4 L27 10 L41 3 L56 9 L70 5 L83 11 L98 4 L112 9 L126 2 L141 8 L155 4 L170 10 L184 3 L198 9 L213 5 L227 11 L241 4 L256 8 L270 3 L284 9 L299 5 L313 10 L327 4 L340 8 L340 16 L0 16 Z"/></svg>
  <p style="position:absolute;right:4mm;bottom:5.6mm;font-size:4.6pt;font-weight:600;letter-spacing:.14em;color:#5f584d">S·K · {n}/{total}</p>
  <div class="grain" style="opacity:.1;mix-blend-mode:multiply"></div>
</section>
</body></html>"""

ICON = """<!DOCTYPE html><html><head><meta charset="utf-8"><style>{css}
html,body{{width:{s}px;height:{s}px}}
body{{background:#d2231b;display:flex;align-items:center;justify-content:center}}
p{{color:#f5f0e6;font-size:{f}px;transform:translateY({dy}px)}}
</style></head><body><p class="d">S·K</p></body></html>"""

out = ROOT / "public"
with sync_playwright() as p:
    b = p.chromium.launch()
    (out / "cartes").mkdir(exist_ok=True)
    pg = b.new_page()
    for i, name in enumerate(PHOTOS):
        html = card(i, name)
        pg.set_content(html, wait_until="networkidle")
        pg.evaluate("document.fonts.ready")
        pg.wait_for_timeout(400)
        target = out / "cartes" / f"carte-{i + 1:02d}.pdf"
        pg.pdf(path=str(target), width="85mm", height="55mm", print_background=True, prefer_css_page_size=True)
        if i == 0:
            pg.pdf(path=str(out / "carte-de-visite-junior-samuel-koudji.pdf"), width="85mm", height="55mm", print_background=True, prefer_css_page_size=True)
            prev = b.new_page(viewport={"width": 322, "height": 416}, device_scale_factor=3)
            prev.set_content(html.replace("page-break-after:always", ""), wait_until="networkidle")
            prev.evaluate("document.fonts.ready")
            prev.wait_for_timeout(400)
            prev.screenshot(path=str(out / "carte-de-visite.png"), full_page=True)
    for name, size, font_px, dy in [("icone-192.png", 192, 92, 4), ("icone-512.png", 512, 246, 10), ("icone-maskable-512.png", 512, 170, 7), ("apple", 180, 86, 4)]:
        ip = b.new_page(viewport={"width": size, "height": size})
        ip.set_content(ICON.format(css=CSS, s=size, f=font_px, dy=dy), wait_until="networkidle")
        ip.wait_for_timeout(200)
        target = ROOT / "src/app/apple-icon.png" if name == "apple" else out / name
        ip.screenshot(path=str(target))
    b.close()
print("ok", URL)
