"""
CV de Junior Samuel Koudji, en français et en anglais, aux couleurs du portfolio.
Usage : python3 scripts/cv/generer.py  (depuis application/) -> public/CV-Junior-Samuel-KOUDJI.pdf et -EN.pdf
Les polices sont embarquées depuis node_modules (@fontsource), aucune requête réseau.
"""
import base64, pathlib, asyncio
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parents[2]
NM = ROOT / "node_modules"
SITE = "https://application-nine-henna.vercel.app"

def font(path):
    return base64.b64encode((NM / path).read_bytes()).decode()

FONTS = f"""
@font-face {{ font-family: Anton; src: url(data:font/woff2;base64,{font('@fontsource/anton/files/anton-latin-400-normal.woff2')}) format('woff2'); }}
@font-face {{ font-family: Inter; font-weight: 100 900; src: url(data:font/woff2;base64,{font('@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2')}) format('woff2'); }}
@font-face {{ font-family: Fraunces; font-style: italic; font-weight: 100 900; src: url(data:font/woff2;base64,{font('@fontsource-variable/fraunces/files/fraunces-latin-wght-italic.woff2')}) format('woff2'); }}
"""

PHOTO = base64.b64encode((ROOT / "public/photos/03-portrait-sherpa-cravate.jpg").read_bytes()).decode()

T = {
 "fr": {
  "lang": "fr", "file": "CV-Junior-Samuel-KOUDJI.pdf",
  "folio": "Curriculum vitæ · décembre 2026",
  "role": "Développeur full-stack · Next.js, React, Spring Boot, Laravel",
  "badge": "Alternant à ITIC Paris · ouvert aux missions freelance",
  "city": "Paris, France",
  "h_exp": "Expérience", "h_edu": "Formation", "h_skills": "Compétences", "h_lang": "Langues", "h_soft": "Savoir-être",
  "now": "aujourd'hui",
  "exp": [
   ("ITIC Paris", "oct. 2026 → aujourd'hui", "Développeur full-stack · stage puis alternance (contrat d'apprentissage, 2 ans)",
    ["Seul développeur de la plateforme de relations entreprises de l'école (Spring Boot, React, PostgreSQL) : code, production, sauvegardes et mises en ligne.",
     "<b>Espace entreprise v2</b> : CVthèque anonyme pour les entreprises et dépôt d'offres relues par l'équipe avant publication. En production depuis le 15 décembre 2026.",
     "Générateur de CV à quatre modèles optimisés pour les logiciels de recrutement, messagerie, portfolio étudiant.",
     "138 commits en six semaines, 731 tests serveur et 287 tests d'interface, 7 migrations de base livrées sans perte de données."]),
   ("UNICEF Togo", "nov. 2026 → aujourd'hui", "Volontaire des Nations Unies · Associate Programme Innovation Officer, à distance",
    ["<b>Hack4Children</b>, hackathon national pour la petite enfance : plateforme conçue et opérée de bout en bout (candidatures, équipes, dépôt des prototypes, notation des jurys, finale du 9 décembre 2026).",
     "326 commits, recette complète à 130/130, deux tours de jury, envois d'e-mails aux participants et au staff."]),
   ("UNICEF Togo", "mars 2026 → sept. 2026", "Stagiaire ICT4D, section Digital Impact · Lomé",
    ["<b>GFA</b>, gestion du courrier de l'Assemblée nationale togolaise : démo validée par les parties prenantes.",
     "Configuration d'OpenCRVS (état civil numérique) pour le Togo ; agents IA intégrés aux projets de la section.",
     "Stage prolongé par décision officielle, en reconnaissance de l'engagement et du professionnalisme."]),
   ("ATANYS / CAMEG", "mai 2025 → août 2025", "Développeur full-stack · stage de fin d'études, Lomé",
    ["Plateforme web de gestion des commandes médicales de la Centrale d'achat des médicaments (Laravel, MySQL). Mémoire soutenu devant jury : <b>18/20</b>."]),
   ("Freelance · studio Serenity", "2023 → aujourd'hui", "Développeur full-stack et e-commerce · Togo et international",
    ["<b>Wesley World Shoes</b> : boutique de sneakers avec commande WhatsApp, livrée en 27 jours, en production et dupliquée pour un second client.",
     "Boutiques, salons, gestion locative : des produits livrés et utilisés au quotidien par leurs propriétaires."]),
   ("CEET", "juin 2024 → août 2024", "Développeur web, stagiaire · Compagnie Énergie Électrique du Togo",
    ["Application RH interne pour plus de 15 employés : recueil des besoins, développement (Laravel, MySQL), formation des utilisateurs."]),
  ],
  "edu": [
   ("Mastère Expert Lead Développeur Full Stack", "ITIC Paris · 2026 → 2028, en alternance"),
   ("Master 1 Architecture logicielle", "ESGIS Togo · 2025 → 2026"),
   ("Ingénieur des travaux informatiques (bac+3)", "IAI-Togo · 2022 → 2025 · génie logiciel et systèmes d'information · mention Bien"),
  ],
  "skills": [
   ("Backend", "Java / Spring Boot, PHP / Laravel, Node.js, API REST, Prisma, Flyway"),
   ("Frontend", "Next.js, React, TypeScript, Tailwind CSS, Motion, PWA hors ligne"),
   ("Données et production", "PostgreSQL, MySQL, Neon, Vercel, Linux / SSH, GitHub Actions"),
   ("Qualité", "Vitest, Playwright, JUnit, revue de code, recette navigateur"),
   ("IA", "Développement assisté par IA (Claude Code, Copilot), agents IA"),
   ("Méthodes", "UML / Merise, Agile, documentation, formation des utilisateurs"),
  ],
  "langs": [("Français", "langue maternelle"), ("Anglais", "B1, environnement de travail UNICEF")],
  "soft": "Calme sous pression · autonomie complète sur un produit, du cadrage à la production · communication interculturelle · apprentissage rapide",
  "p2_title": "Projets sélectionnés",
  "p2_lead": "Huit produits, chacun raconté en détail sur le portfolio, avec son histoire tirée de l'historique Git.",
  "foot1": "Junior Samuel Koudji · CV 2026", "foot2": "Page {n} / 2",
  "read": "Lire l'histoire",
 },
 "en": {
  "lang": "en", "file": "CV-Junior-Samuel-KOUDJI-EN.pdf",
  "folio": "Résumé · December 2026",
  "role": "Full-stack developer · Next.js, React, Spring Boot, Laravel",
  "badge": "Work-study developer at ITIC Paris · open to freelance work",
  "city": "Paris, France",
  "h_exp": "Experience", "h_edu": "Education", "h_skills": "Skills", "h_lang": "Languages", "h_soft": "Soft skills",
  "now": "present",
  "exp": [
   ("ITIC Paris", "Oct 2026 → present", "Full-stack developer · internship, then work-study (2-year apprenticeship contract)",
    ["Sole developer of the school's corporate relations platform (Spring Boot, React, PostgreSQL): code, production, backups and releases.",
     "<b>Company space v2</b>: an anonymous résumé library for companies and job offers reviewed by the team before publication. In production since 15 December 2026.",
     "Résumé builder with four templates optimised for applicant tracking systems, messaging, student portfolio.",
     "138 commits in six weeks, 731 server tests and 287 interface tests, 7 database migrations shipped with zero data loss."]),
   ("UNICEF Togo", "Nov 2026 → present", "United Nations Volunteer · Associate Programme Innovation Officer, remote",
    ["<b>Hack4Children</b>, a national early-childhood hackathon: platform designed and run end to end (applications, teams, prototype submissions, jury scoring, final on 9 December 2026).",
     "326 commits, full acceptance testing at 130/130, two jury rounds, e-mails to participants and staff."]),
   ("UNICEF Togo", "Mar 2026 → Sep 2026", "ICT4D intern, Digital Impact section · Lomé",
    ["<b>GFA</b>, mail management for the National Assembly of Togo: demo approved by stakeholders.",
     "Configured OpenCRVS (digital civil registration) for Togo; AI agents built into the section's projects.",
     "Internship officially extended in recognition of commitment and professionalism."]),
   ("ATANYS / CAMEG", "May 2025 → Aug 2025", "Full-stack developer · final-year internship, Lomé",
    ["Web platform managing medical orders for Togo's central medicine purchasing agency (Laravel, MySQL). Thesis defended before a jury: <b>18/20</b>."]),
   ("Freelance · Serenity studio", "2023 → present", "Full-stack and e-commerce developer · Togo and abroad",
    ["<b>Wesley World Shoes</b>: a sneaker shop with WhatsApp ordering, delivered in 27 days, in production and duplicated for a second client.",
     "Shops, salons, rental management: products delivered and used every day by their owners."]),
   ("CEET", "Jun 2024 → Aug 2024", "Web developer intern · Togo's national electricity company",
    ["Internal HR application for 15+ employees: requirements gathering, development (Laravel, MySQL), user training."]),
  ],
  "edu": [
   ("Master's, Expert Lead Full-Stack Developer", "ITIC Paris · 2026 → 2028, work-study"),
   ("Master 1, Software Architecture", "ESGIS Togo · 2025 → 2026"),
   ("Engineering degree in computer science (3 years)", "IAI-Togo · 2022 → 2025 · software engineering and information systems · with honours"),
  ],
  "skills": [
   ("Backend", "Java / Spring Boot, PHP / Laravel, Node.js, REST APIs, Prisma, Flyway"),
   ("Frontend", "Next.js, React, TypeScript, Tailwind CSS, Motion, offline PWA"),
   ("Data and production", "PostgreSQL, MySQL, Neon, Vercel, Linux / SSH, GitHub Actions"),
   ("Quality", "Vitest, Playwright, JUnit, code review, browser acceptance testing"),
   ("AI", "AI-assisted development (Claude Code, Copilot), AI agents"),
   ("Methods", "UML / Merise, Agile, documentation, user training"),
  ],
  "langs": [("French", "native"), ("English", "B1, UNICEF working environment")],
  "soft": "Calm under pressure · full ownership of a product, from scoping to production · cross-cultural communication · fast learner",
  "p2_title": "Selected projects",
  "p2_lead": "Eight products, each told in detail on the portfolio, with its story drawn from the Git history.",
  "foot1": "Junior Samuel Koudji · Résumé 2026", "foot2": "Page {n} / 2",
  "read": "Read the story",
 },
}

PROJECTS = [
 # slug, titre fr, titre en, type fr, type en, résumé fr, résumé en, stack, statut fr, statut en, lien
 ("espace-entreprise", "Espace entreprise", "Company space", "ITIC Paris · CVthèque", "ITIC Paris · Résumé library",
  "Les entreprises parcourent des profils anonymes et déposent leurs offres ; l'équipe les relit avant qu'elles n'arrivent aux étudiants.",
  "Companies browse anonymous profiles and post job offers; the team reviews them before they reach students.",
  "Spring Boot · React · PostgreSQL", "En production", "In production"),
 ("wesley", "Wesley World Shoes", "Wesley World Shoes", "E-commerce · Lomé", "E-commerce · Lomé",
  "Boutique de sneakers où la commande part sur WhatsApp. Livrée en 27 jours, dupliquée pour un second client.",
  "A sneaker shop where orders go out on WhatsApp. Delivered in 27 days, duplicated for a second client.",
  "Next.js · Prisma · PostgreSQL", "En ligne", "Live"),
 ("hack4children", "Hack4Children", "Hack4Children", "UNICEF Togo · hackathon", "UNICEF Togo · hackathon",
  "Plateforme d'un hackathon national : candidatures, équipes, prototypes, notation des jurys et finale.",
  "The platform of a national hackathon: applications, teams, prototypes, jury scoring and the final.",
  "Next.js · Neon · Vercel", "Finale le 9 déc. 2026", "Final on 9 Dec 2026"),
 ("the-book", "The Book", "The Book", "Atelier d'écriture · RADIANCE", "Writing workshop · RADIANCE",
  "Atelier privé pour écrire, lire et annoter mon roman, même hors ligne. 54 chapitres.",
  "A private workshop to write, read and annotate my novel, even offline. 54 chapters.",
  "Next.js · Neon · PWA", "En cours", "In progress"),
 ("walletmind", "WalletMind", "WalletMind", "Assistant financier IA", "AI money assistant",
  "Un assistant qui comprend ton argent en FCFA. Construit en trois jours.",
  "An assistant that understands your money in CFA francs. Built in three days.",
  "Next.js · IA · PostgreSQL", "En ligne", "Live"),
 ("the-cut", "The Cut", "The Cut", "Maison de coiffure · Lomé", "Hair salon · Lomé",
  "Réservations, prestations et vitrine pour un salon de coiffure.",
  "Bookings, services and a showcase for a hair salon.",
  "Next.js · Prisma · PostgreSQL", "En production", "In production"),
 ("suzy", "Suzy", "Suzy", "Friperie premium · Lomé", "Premium thrift store · Lomé",
  "Friperie haut de gamme en ligne, pensée comme un magazine : catalogue, commande, administration.",
  "A high-end online thrift store designed like a magazine: catalogue, ordering, admin.",
  "Next.js · Prisma · PostgreSQL", "En ligne", "Live"),
 ("gfa", "GFA", "GFA", "Assemblée nationale du Togo", "National Assembly of Togo",
  "Gestion du courrier parlementaire, du dépôt à l'archivage, avec quatre agents IA.",
  "Parliamentary mail management, from filing to archiving, with four AI agents.",
  "Laravel · Vue · PostgreSQL · IA", "Démo validée", "Demo approved"),
]

CSS = """
:root { --paper:#f7f3ea; --ink:#0f0e0c; --rouge:#d2231b; --muted:#5f584d; --rule:rgba(15,14,12,.16); }
* { margin:0; padding:0; box-sizing:border-box; }
@page { size:A4; margin:0; }
html,body { background:var(--paper); color:var(--ink); font-family:Inter,sans-serif; font-size:8.6pt; line-height:1.42; -webkit-print-color-adjust:exact; print-color-adjust:exact; }
.page { width:210mm; height:297mm; padding:11mm 14mm 9mm; display:flex; flex-direction:column; overflow:hidden; position:relative; }
.page + .page { break-before:page; }
.anton { font-family:Anton,sans-serif; font-weight:400; text-transform:uppercase; letter-spacing:.005em; line-height:.92; }
.it { font-family:Fraunces,serif; font-style:italic; }
.folio { display:flex; justify-content:space-between; font-size:6.8pt; letter-spacing:.16em; text-transform:uppercase; font-weight:600; color:var(--muted); padding-bottom:3mm; border-bottom:.6pt solid var(--rule); }
.folio b { color:var(--rouge); font-weight:600; }
header { display:flex; gap:7mm; align-items:flex-end; padding:5mm 0 4.5mm; border-bottom:.6pt solid var(--rule); }
header .id { flex:1; }
h1 { font-size:41pt; }
h1 .r { color:var(--rouge); }
.role { font-size:13pt; margin-top:2mm; }
.contacts { display:flex; flex-wrap:wrap; gap:1mm 5mm; margin-top:2.6mm; font-size:7.8pt; color:var(--muted); }
.contacts b { color:var(--ink); font-weight:500; }
.badge { display:inline-block; margin-top:3mm; background:var(--ink); color:var(--paper); padding:1.4mm 3.2mm; font-size:6.8pt; letter-spacing:.12em; text-transform:uppercase; font-weight:600; box-shadow:1.4mm 1.4mm 0 var(--rouge); }
.photo { width:30mm; height:37mm; object-fit:cover; border:1.6mm solid #fff; box-shadow:0 0 0 .4pt var(--rule); transform:rotate(2deg); }
.cols { display:flex; gap:8mm; flex:1; min-height:0; padding-top:4.5mm; }
.main { flex:1.9; } .side { flex:1; }
h2 { display:flex; align-items:baseline; gap:2mm; font-size:15pt; padding-bottom:1.4mm; margin-bottom:2.6mm; border-bottom:.6pt solid var(--rule); }
h2 .n { font-family:Fraunces,serif; font-style:italic; font-size:10pt; color:var(--rouge); text-transform:none; }
section { margin-bottom:4mm; }
.e { margin-bottom:3.1mm; }
.eh { display:flex; justify-content:space-between; align-items:baseline; gap:3mm; }
.eh h3 { font-size:10.4pt; font-weight:700; letter-spacing:-.005em; }
.eh .d { font-size:6.8pt; letter-spacing:.1em; text-transform:uppercase; font-weight:600; color:var(--rouge); white-space:nowrap; }
.er { font-size:8.6pt; color:var(--muted); margin:.3mm 0 1mm; }
ul { list-style:none; }
li { position:relative; padding-left:3.4mm; margin-bottom:.7mm; }
li::before { content:""; position:absolute; left:0; top:1.55mm; width:1.6mm; height:.6mm; background:var(--rouge); }
li b, .side b { font-weight:650; }
.k { margin-bottom:2.3mm; }
.k .t { font-weight:650; font-size:8.6pt; }
.k .v { color:var(--muted); font-size:8.2pt; }
.soft { font-size:8.6pt; }
footer { display:flex; justify-content:space-between; font-size:6.6pt; letter-spacing:.14em; text-transform:uppercase; font-weight:600; color:var(--muted); padding-top:2.6mm; border-top:.6pt solid var(--rule); }
.p2h { padding:6mm 0 4mm; border-bottom:.6pt solid var(--rule); }
.p2h h2 { font-size:30pt; border:0; padding:0; margin:0; }
.p2h p { font-size:10.5pt; margin-top:2mm; }
.grid { display:grid; grid-template-columns:1fr 1fr; gap:0 8mm; padding-top:2mm; align-content:start; }
.soft2 { margin-top:5mm; display:grid; grid-template-columns:auto 1fr; gap:6mm; align-items:baseline; }
.soft2 h2 { border:0; margin:0; padding:0; }
.pj { padding:3.4mm 0; border-bottom:.6pt solid var(--rule); }
.pjh { display:flex; justify-content:space-between; align-items:baseline; gap:2mm; }
.pjh h3 { font-size:15pt; }
.st { font-size:6.4pt; letter-spacing:.12em; text-transform:uppercase; font-weight:600; color:var(--rouge); white-space:nowrap; }
.kind { font-size:8.2pt; color:var(--muted); margin-top:.6mm; }
.sum { margin-top:1.4mm; font-size:8.6pt; }
.stk { margin-top:1.4mm; font-size:6.6pt; letter-spacing:.12em; text-transform:uppercase; font-weight:600; }
.lnk { margin-top:1mm; font-size:7.6pt; color:var(--rouge); text-decoration:none; display:inline-block; }
.end { margin-top:4mm; display:flex; justify-content:space-between; align-items:flex-end; }
.end .big { font-size:24pt; }
.end .big .r { color:var(--rouge); }
"""

def html(lang):
    t = T[lang]
    url = SITE + ("/en" if lang == "en" else "")
    exp = "".join(
        f'<div class="e"><div class="eh"><h3>{o}</h3><span class="d">{d}</span></div><p class="er it">{r}</p><ul>{"".join(f"<li>{b}</li>" for b in bs)}</ul></div>'
        for o, d, r, bs in t["exp"])
    edu = "".join(f'<div class="k"><p class="t">{a}</p><p class="v">{b}</p></div>' for a, b in t["edu"])
    sk = "".join(f'<div class="k"><p class="t">{a}</p><p class="v">{b}</p></div>' for a, b in t["skills"])
    lg = "".join(f'<div class="k"><p class="t">{a}</p><p class="v">{b}</p></div>' for a, b in t["langs"])
    i = 0 if lang == "fr" else 1
    pj = ""
    for p in PROJECTS:
        slug = p[0]; title = p[1 + i]; kind = p[3 + i]; summ = p[5 + i]; stack = p[7]; st = p[8 + i]
        link = f'{url}/projets/{slug}'
        pj += (f'<div class="pj"><div class="pjh"><h3 class="anton">{title}</h3><span class="st">{st}</span></div>'
               f'<p class="kind it">{kind}</p><p class="sum">{summ}</p><p class="stk">{stack}</p>'
               f'<a class="lnk" href="{link}">{t["read"]} → {link.replace("https://", "")}</a></div>')
    contacts = (f'<span><b>koudjisamson@gmail.com</b></span><span><b>+33 6 66 66 83 24</b></span>'
                f'<span>github.com/Lightheimer</span><span>linkedin.com/in/junior-samuel-koudji-9a4622279</span>'
                f'<span>{url.replace("https://", "")}</span><span>{t["city"]}</span>')
    return f"""<!DOCTYPE html><html lang="{t['lang']}"><head><meta charset="utf-8"><title>CV · Junior Samuel Koudji</title>
<style>{FONTS}{CSS}</style></head><body>
<div class="page">
 <div class="folio"><span>{t['folio']}</span><span><b>From Serenity</b> · Paris · Lomé</span></div>
 <header><div class="id"><h1 class="anton">Junior Samuel <span class="r">Koudji</span></h1>
  <p class="role it">{t['role']}</p><div class="contacts">{contacts}</div><span class="badge">{t['badge']}</span></div>
  <img class="photo" src="data:image/jpeg;base64,{PHOTO}" alt=""></header>
 <div class="cols">
  <div class="main"><section><h2 class="anton"><span class="n">I.</span>{t['h_exp']}</h2>{exp}</section></div>
  <div class="side">
   <section><h2 class="anton"><span class="n">II.</span>{t['h_edu']}</h2>{edu}</section>
   <section><h2 class="anton"><span class="n">III.</span>{t['h_skills']}</h2>{sk}</section>
   <section><h2 class="anton"><span class="n">IV.</span>{t['h_lang']}</h2>{lg}</section>
  </div>
 </div>
 <footer><span>{t['foot1']}</span><span>{t['foot2'].format(n=1)}</span></footer>
</div>
<div class="page">
 <div class="folio"><span>{t['folio']}</span><span><b>From Serenity</b> · Paris · Lomé</span></div>
 <div class="p2h"><h2 class="anton">{t['p2_title']} <span class="n">(8)</span></h2><p class="it">{t['p2_lead']}</p></div>
 <div class="grid">{pj}</div>
 <section class="soft2"><h2 class="anton"><span class="n">V.</span>{t['h_soft']}</h2><p class="soft it" style="font-size:10.5pt">{t['soft']}</p></section>
 <div style="flex:1"></div>
 <div class="end"><p class="anton big">Junior Samuel <span class="r">Koudji</span></p><p class="it" style="font-size:10pt">{url.replace('https://','')}</p></div>
 <footer style="margin-top:3mm"><span>{t['foot1']}</span><span>{t['foot2'].format(n=2)}</span></footer>
</div>
</body></html>"""

async def main():
    out = ROOT / "public"
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page()
        for lang in ("fr", "en"):
            h = html(lang)
            (pathlib.Path("/tmp") / f"cv-{lang}.html").write_text(h, encoding="utf-8")
            await pg.set_content(h, wait_until="load")
            await pg.evaluate("document.fonts.ready")
            await pg.wait_for_timeout(400)
            over = await pg.evaluate("[...document.querySelectorAll('.page')].map(p => p.scrollHeight - p.clientHeight)")
            await pg.pdf(path=str(out / T[lang]["file"]), format="A4", print_background=True, prefer_css_page_size=True)
            print(lang, "débordement par page (px):", over)
        await b.close()

asyncio.run(main())
