# Portfolio — Junior Samuel KOUDJI

Portfolio personnel. Software engineer · Laravel · Next.js · ICT4D.

## Structure

- `Analyse/` — brief, recherches, sources, dogmes appliqués.
- `application/` — Next.js 16 + TypeScript + Tailwind v4. App Router.

## Direction artistique (refonte déc. 2026)

Édition cinématique : papier `#ECE6DA`, encre `#0F0E0C`, rouge `#D2231B`, crème `#F5F0E6`.
Polices libres auto-hébergées (@fontsource) : Anton (titres d'affiche), Inter Tight (texte), Fraunces italique (accents).
Références analysées dans `Lightheimer/design-library` : `daddyyankee` (chapitres, années géantes, bords déchirés, photos encadrées),
`premotio` (liste à flèche, affiches en anneau), `monument` (transitions franches).

Contenu : `application/src/content/site.ts`. Photos (étalonnées, 1600 px max) : `application/public/photos`, captures de projets : `application/public/projets`.
Mouvement : `motion` (défilement), coupé ou réduit à des fondus avec « réduire les animations ».

## Démarrer

```bash
cd application
pnpm install
pnpm dev
```

Puis http://localhost:3000.

## Stack

| Couche | Choix |
|---|---|
| Framework | Next.js 16.2.7 (Turbopack, App Router) |
| Langage | TypeScript 5 strict |
| Styles | Tailwind v4 + `@theme` tokens |
| Polices | next/font (Fraunces opsz, Inter) |
| Package manager | pnpm 11 |
| Runtime | Node 24 |

## Statut

v0.1 — Édition continue.
