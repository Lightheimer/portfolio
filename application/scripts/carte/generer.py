"""Génère la carte de visite PDF (recto / verso, 85 x 55 mm) et les icônes de l'application.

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

CARD = f"""<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><style>{CSS}
@page{{size:85mm 55mm;margin:0}}
.p{{width:85mm;height:55mm;position:relative;overflow:hidden;page-break-after:always}}
.p:last-child{{page-break-after:auto}}
.recto{{background:#ece6da;color:#0f0e0c}}
.verso{{background:#d2231b;color:#f5f0e6}}
.edge{{position:absolute;left:0;right:0;bottom:-0.2mm;height:4mm}}
</style></head><body>
<section class="p recto">
  <p style="position:absolute;top:5mm;left:5.5mm;font-size:5.6pt;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#d2231b">Développement · Image · Récit</p>
  <p class="d" style="position:absolute;left:5mm;top:13mm;font-size:30pt">Samuel<br>Koudji</p>
  <p class="it" style="position:absolute;left:5.5mm;bottom:9mm;font-size:7.2pt">Junior Samuel Koudji · From Serenity</p>
  <p class="d" style="position:absolute;right:5mm;top:4.2mm;font-size:11pt;color:#d2231b">S·K</p>
  <svg class="edge" viewBox="0 0 340 16" preserveAspectRatio="none"><path fill="#d2231b" d="M0 9 L14 4 L27 10 L41 3 L56 9 L70 5 L83 11 L98 4 L112 9 L126 2 L141 8 L155 4 L170 10 L184 3 L198 9 L213 5 L227 11 L241 4 L256 8 L270 3 L284 9 L299 5 L313 10 L327 4 L340 8 L340 16 L0 16 Z"/></svg>
</section>
<section class="p verso">
  <div style="position:absolute;left:5mm;top:5mm;width:27mm;height:27mm;background:#f5f0e6;padding:2mm">{qr_svg.replace('<svg', '<svg style="width:100%;height:100%"')}</div>
  <p style="position:absolute;left:5mm;top:34mm;width:27mm;font-size:5pt;line-height:1.3;opacity:.9">Scannez pour ouvrir le portfolio</p>
  <div style="position:absolute;left:37mm;top:5.5mm;right:4mm">
    <p class="d" style="font-size:13pt">Écrivez-moi</p>
    <div style="margin-top:3mm;display:flex;flex-direction:column;gap:1.6mm;font-size:6.6pt;line-height:1.2">
      <p>koudjisamson@gmail.com</p>
      <p>+33 6 66 66 83 24</p>
      <p>in/junior-samuel-koudji</p>
      <p>github.com/Lightheimer</p>
    </div>
  </div>
  <p style="position:absolute;left:5mm;right:4mm;bottom:4.5mm;font-size:6pt;font-weight:600;letter-spacing:.06em">{short}</p>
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
    pg = b.new_page()
    pg.set_content(CARD, wait_until="networkidle")
    pg.wait_for_timeout(300)
    pg.pdf(path=str(out / "carte-de-visite-junior-samuel-koudji.pdf"), width="85mm", height="55mm", print_background=True, prefer_css_page_size=True)
    # Aperçu PNG (recto au-dessus du verso) pour contrôle visuel.
    pg2 = b.new_page(viewport={"width": 322, "height": 208 * 2}, device_scale_factor=3)
    pg2.set_content(CARD.replace("page-break-after:always", ""), wait_until="networkidle")
    pg2.wait_for_timeout(300)
    pg2.screenshot(path=str(out / "carte-de-visite.png"), full_page=True)
    for name, size, font_px, dy in [("icone-192.png", 192, 92, 4), ("icone-512.png", 512, 246, 10), ("icone-maskable-512.png", 512, 170, 7), ("apple", 180, 86, 4)]:
        ip = b.new_page(viewport={"width": size, "height": size})
        ip.set_content(ICON.format(css=CSS, s=size, f=font_px, dy=dy), wait_until="networkidle")
        ip.wait_for_timeout(200)
        target = ROOT / "src/app/apple-icon.png" if name == "apple" else out / name
        ip.screenshot(path=str(target))
    b.close()
print("ok", URL)
