/**
 * Contenu du portfolio : tout ce qui se lit est ici, les composants ne font que le mettre en scène.
 * Faits repris de l'ancien portfolio (juin 2026) et mis à jour en décembre 2026.
 */

export const identity = {
  firstName: "Samuel",
  lastName: "Koudji",
  fullName: "Junior Samuel Koudji",
  role: "Développeur full-stack",
  cities: "Paris · Lomé",
  email: "koudjisamson@gmail.com",
  phone: "+33 6 66 66 83 24",
  phoneHref: "+33666668324",
  card: "/carte-de-visite-junior-samuel-koudji.pdf",
  /** Huit cartes, une photo chacune : le lien passe à la suivante à chaque téléchargement. */
  cards: Array.from({ length: 8 }, (_, i) => `/cartes/carte-${String(i + 1).padStart(2, "0")}.pdf`),
  /** Musique de fond (bouton « Son » de l'en-tête). null = pas de bouton. */
  music: "/musique/lumiere-lente.m4a" as string | null,
  github: "https://github.com/Lightheimer",
  linkedin: "https://www.linkedin.com/in/junior-samuel-koudji-9a4622279/",
  cv: "/CV-Junior-Samuel-KOUDJI.pdf",
  availability: "Ouvert aux missions freelance et aux nouvelles collaborations",
};

export type Chapter = { n: string; title: string; dates: string };

export const chapters: Chapter[] = [
  { n: "I", title: "Fondations", dates: "2022 — 2025" },
  { n: "II", title: "Impact", dates: "2025 — 2026" },
  { n: "III", title: "Paris", dates: "2026 — aujourd'hui" },
];

export type Tone = "paper" | "rouge" | "ink";

export type Moment = {
  year: string;
  chapter: string;
  title: string;
  body: string;
  tags: string[];
  photo?: { src: string; w: number; h: number; alt: string };
  tone: Tone;
};

export const moments: Moment[] = [
  {
    year: "2022",
    chapter: "I. Fondations",
    title: "IAI-Togo",
    body: "Trois ans d'ingénierie logicielle à Lomé. Diplôme d'ingénieur des travaux informatiques, option génie logiciel et systèmes d'information, mention Bien.",
    tags: ["Génie logiciel", "Mention Bien"],
    tone: "paper",
  },
  {
    year: "2023",
    chapter: "I. Fondations",
    title: "Freelance",
    body: "Premiers clients : boutiques en ligne, sites vitrines, outils métier, au Togo et à l'international. Là où j'apprends à livrer vite et à écouter le client.",
    tags: ["Shopify", "Laravel", "E-commerce"],
    photo: { src: "/photos/15-fauteuil-ambiance.jpg", w: 1086, h: 1448, alt: "Samuel assis dans un fauteuil" },
    tone: "paper",
  },
  {
    year: "2024",
    chapter: "I. Fondations",
    title: "CEET",
    body: "Stage à la Compagnie Énergie Électrique du Togo : une application RH interne pour plus de quinze employés, du modèle de données à la formation des utilisateurs.",
    tags: ["Laravel", "MySQL"],
    tone: "paper",
  },
  {
    year: "2025",
    chapter: "I. Fondations",
    title: "CAMEG · 18/20",
    body: "Plateforme de gestion des commandes médicales pour la Centrale d'achat des médicaments du Togo. Soutenue devant le jury : 18/20.",
    tags: ["Laravel", "Livewire", "Soutenance"],
    tone: "rouge",
  },
  {
    year: "2025",
    chapter: "II. Impact",
    title: "UNICEF Togo",
    body: "Stage ICT4D au bureau pays : GFA, le courrier de l'Assemblée nationale ; la configuration d'OpenCRVS pour l'état civil ; des agents IA ; et U-Events, la plateforme d'événements du bureau.",
    tags: ["ICT4D", "OpenCRVS", "Agents IA"],
    photo: { src: "/photos/06-au-bureau-ordinateur.jpg", w: 1086, h: 1448, alt: "Samuel à son bureau devant un ordinateur" },
    tone: "rouge",
  },
  {
    year: "2026",
    chapter: "II. Impact",
    title: "Hack4Children",
    body: "Hackathon national de l'UNICEF Togo pour la petite enfance. J'ai conçu et fait tourner la plateforme de bout en bout : candidatures, dépôt des prototypes, notation des jurys, finale du 9 décembre. Aujourd'hui Volontaire des Nations Unies, innovation, à distance.",
    tags: ["U-Events", "Next.js", "VNU"],
    tone: "ink",
  },
  {
    year: "2026",
    chapter: "III. Paris",
    title: "ITIC Paris",
    body: "Mastère Expert Lead Développeur Full Stack. Je reprends la plateforme de relations entreprises de l'école : CVthèque, Espace entreprise, offres déposées par les entreprises et validées par l'équipe.",
    tags: ["Spring Boot", "React", "PostgreSQL"],
    photo: { src: "/photos/03-portrait-sherpa-cravate.jpg", w: 1122, h: 1402, alt: "Portrait de Samuel en veste sherpa et cravate" },
    tone: "ink",
  },
  {
    year: "2026",
    chapter: "III. Paris",
    title: "Serenity",
    body: "Mon studio. Des boutiques, des applis et des outils pour des clients qui veulent quelque chose de beau qui tourne vraiment. Chaque projet est signé From Serenity.",
    tags: ["Studio", "From Serenity"],
    tone: "paper",
  },
];

export type Project = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  stack: string;
  summary: string;
  image: string;
  imageMobile?: string;
  href?: string;
  status: string;
  poster?: { bg: string; fg: string; word: string };
};

export const projects: Project[] = [
  {
    slug: "espace-entreprise",
    title: "Espace entreprise",
    kind: "ITIC Paris · CVthèque",
    year: "2026",
    stack: "Spring Boot · React · PostgreSQL",
    summary: "Les entreprises parcourent des profils anonymes, déposent leurs offres en quelques minutes, et l'équipe les relit avant qu'elles n'arrivent aux étudiants.",
    image: "/projets/cre-accueil.jpg",
    imageMobile: "/projets/cre-accueil-mobile.jpg",
    status: "En production",
  },
  {
    slug: "wesley",
    title: "Wesley World Shoes",
    kind: "E-commerce · Lomé",
    year: "2026",
    stack: "Next.js · Prisma · PostgreSQL",
    summary: "Une boutique de sneakers où la commande part sur WhatsApp. En production, et déjà dupliquée pour un deuxième client.",
    image: "/projets/wesley-desktop.jpg",
    imageMobile: "/projets/wesley-mobile.jpg",
    href: "https://kicks-store-iota.vercel.app",
    status: "En ligne",
  },
  {
    slug: "hack4children",
    title: "Hack4Children",
    kind: "UNICEF Togo · Hackathon",
    year: "2026",
    stack: "Next.js · Neon · Vercel",
    summary: "La plateforme d'un hackathon national : candidatures, équipes, dépôt des prototypes, notation des jurys et finale.",
    image: "/projets/h4c-desktop.jpg",
    status: "Finale le 9 déc. 2026",
  },
  {
    slug: "the-book",
    title: "The Book",
    kind: "Atelier d'écriture · RADIANCE",
    year: "2026",
    stack: "Next.js · Neon · Hors-ligne",
    summary: "Mon atelier privé pour écrire, lire et annoter RADIANCE, mon roman. Prochaine étape : une lecture cinématique, avec des voix et de la musique.",
    image: "/projets/thebook-desktop.jpg",
    imageMobile: "/projets/thebook-mobile.jpg",
    status: "En cours",
  },
  {
    slug: "walletmind",
    title: "WalletMind",
    kind: "Assistant financier IA",
    year: "2026",
    stack: "Next.js · IA · PostgreSQL",
    summary: "Un assistant qui comprend ton argent en FCFA et te répond comme un ami bien organisé.",
    image: "/projets/walletmind.jpg",
    href: "https://walletmind-theta.vercel.app",
    status: "En ligne",
  },
  {
    slug: "the-cut",
    title: "The Cut",
    kind: "Maison de coiffure · Lomé",
    year: "2026",
    stack: "Next.js · Prisma · PostgreSQL",
    summary: "Réservations, prestations et vitrine pour un salon de coiffure.",
    image: "/projets/thecut.jpg",
    status: "En production",
  },
  {
    slug: "suzy",
    title: "Suzy",
    kind: "Friperie premium · Lomé",
    year: "2026",
    stack: "Next.js · Prisma · PostgreSQL",
    summary: "Une friperie haut de gamme en ligne, pensée comme un magazine.",
    image: "/projets/suzy.jpg",
    href: "https://suzy-theta.vercel.app",
    status: "En ligne",
  },
  {
    slug: "gfa",
    title: "GFA",
    kind: "Assemblée nationale du Togo",
    year: "2026",
    stack: "Laravel · Vue · PostgreSQL · IA",
    summary: "La gestion du courrier parlementaire, du dépôt à l'archivage.",
    image: "/projets/gfa-welcome.jpg",
    status: "Démo validée",
  },
];

export type Portrait = { src: string; w: number; h: number; alt: string; span?: "tall" | "wide" };

export const portraits: Portrait[] = [
  { src: "/photos/04-portrait-face-naturel.jpg", w: 1122, h: 1402, alt: "Portrait de face, lumière naturelle", span: "tall" },
  { src: "/photos/10-echarpe-creme.jpg", w: 1122, h: 1402, alt: "Écharpe crème remontée sur le visage" },
  { src: "/photos/11-tenue-pied-blanc.jpg", w: 1089, h: 1445, alt: "Tenue en pied, t-shirt blanc et pantalon large", span: "tall" },
  { src: "/photos/07-dos-noir-et-blanc.jpg", w: 1086, h: 1448, alt: "De dos, noir et blanc" },
  { src: "/photos/08-gilet-gris.jpg", w: 1122, h: 1402, alt: "Gilet gris, mains dans les poches" },
  { src: "/photos/17-detail-montre.jpg", w: 1445, h: 1088, alt: "Détail d'une montre", span: "wide" },
  { src: "/photos/13-tenue-veste-kaki.jpg", w: 1089, h: 1445, alt: "Veste kaki oversize" },
  { src: "/photos/09-casquette-rouge.jpg", w: 1122, h: 1402, alt: "Casquette rouge et doudoune noire" },
  { src: "/photos/12-tenue-pull-creme.jpg", w: 1122, h: 1402, alt: "Pull crème et cravate rose", span: "tall" },
  { src: "/photos/19-sourire.jpg", w: 1088, h: 1445, alt: "Sourire derrière le téléphone" },
  { src: "/photos/14-tenue-doudoune-noire.jpg", w: 1089, h: 1445, alt: "Doudoune noire et col roulé crème" },
  { src: "/photos/05-portrait-face-naturel-2.jpg", w: 1122, h: 1189, alt: "Portrait de face, regard droit" },
  { src: "/photos/16-veste-kaki-mouvement.jpg", w: 1089, h: 1445, alt: "Veste kaki en mouvement" },
  { src: "/photos/18-detail-chaussures.jpg", w: 1088, h: 1445, alt: "Détail de chaussures en cuir noir" },
  { src: "/photos/15-fauteuil-ambiance.jpg", w: 1086, h: 1448, alt: "Assis dans un fauteuil, ambiance" },
  { src: "/photos/20-dos-studio.jpg", w: 1060, h: 976, alt: "De dos en studio" },
];

export const capabilities = [
  { word: "Produits", line: "De l'idée au produit en ligne : besoin, maquette, code, mise en production." },
  { word: "Boutiques", line: "E-commerce qui vend vraiment, commandes WhatsApp, paiement mobile." },
  { word: "Outils métier", line: "Applications internes, rôles, validation, journal d'audit, données propres." },
  { word: "Interfaces", line: "Design soigné, animations maîtrisées, accessible et rapide sur téléphone." },
];

export const stack = [
  "Next.js", "React", "TypeScript", "Laravel", "Livewire", "Spring Boot", "Java", "PostgreSQL",
  "Prisma", "Neon", "Tailwind", "Shopify", "Vercel", "Playwright", "Vitest", "IA appliquée",
];
