/**
 * Version anglaise du contenu : mêmes objets que site.ts, textes traduits.
 * `contentFor(lang)` rend le contenu dans la bonne langue ; les composants ne lisent que ça.
 */
import type { Lang } from "@/lib/i18n";
import {
  capabilities as capabilitiesFr,
  chapters as chaptersFr,
  identity as identityFr,
  moments as momentsFr,
  portraits as portraitsFr,
  projects as projectsFr,
  stack as stackFr,
  type Chapter,
  type Moment,
  type Portrait,
  type Project,
} from "./site";

const chaptersEn: Chapter[] = [
  { n: "I", title: "Foundations", dates: "2022 — 2025" },
  { n: "II", title: "Impact", dates: "2025 — 2026" },
  { n: "III", title: "Paris", dates: "2026 — today" },
];

const momentsEnText: Pick<Moment, "chapter" | "title" | "body" | "tags">[] = [
  {
    chapter: "I. Foundations",
    title: "IAI-Togo",
    body: "Three years of software engineering in Lomé. Bachelor-level engineering degree in computer science, software engineering and information systems track, with honours.",
    tags: ["Software engineering", "With honours"],
  },
  {
    chapter: "I. Foundations",
    title: "Freelance",
    body: "First clients: online shops, showcase sites, business tools, in Togo and abroad. Where I learned to ship fast and to listen to the client.",
    tags: ["Shopify", "Laravel", "E-commerce"],
  },
  {
    chapter: "I. Foundations",
    title: "CEET",
    body: "Internship at Togo's national electricity company: an internal HR application for more than fifteen employees, from the data model to user training.",
    tags: ["Laravel", "MySQL"],
  },
  {
    chapter: "I. Foundations",
    title: "CAMEG · 18/20",
    body: "A medical order management platform for Togo's central medicine purchasing agency. Defended before the jury: 18/20.",
    tags: ["Laravel", "Livewire", "Thesis defence"],
  },
  {
    chapter: "II. Impact",
    title: "UNICEF Togo",
    body: "ICT4D internship at the country office: GFA, the National Assembly's mail system; configuring OpenCRVS for civil registration; AI agents; and U-Events, the office's events platform.",
    tags: ["ICT4D", "OpenCRVS", "AI agents"],
  },
  {
    chapter: "II. Impact",
    title: "Hack4Children",
    body: "UNICEF Togo's national early-childhood hackathon. I designed and ran the platform end to end: applications, prototype submissions, jury scoring, the final on 9 December. Now a United Nations Volunteer in innovation, working remotely.",
    tags: ["U-Events", "Next.js", "UNV"],
  },
  {
    chapter: "III. Paris",
    title: "ITIC Paris",
    body: "Master's degree, Expert Lead Full-Stack Developer. I took over the school's corporate relations platform: résumé library, Company space, job offers posted by companies and reviewed by the team.",
    tags: ["Spring Boot", "React", "PostgreSQL"],
  },
  {
    chapter: "III. Paris",
    title: "Serenity",
    body: "My studio. Shops, apps and tools for clients who want something beautiful that really works. Every project is signed From Serenity.",
    tags: ["Studio", "From Serenity"],
  },
];

const photoAltEn: Record<string, string> = {
  "/photos/15-fauteuil-ambiance.jpg": "Samuel sitting in an armchair",
  "/photos/06-au-bureau-ordinateur.jpg": "Samuel at his desk in front of a computer",
  "/photos/03-portrait-sherpa-cravate.jpg": "Portrait of Samuel in a sherpa jacket and tie",
  "/photos/04-portrait-face-naturel.jpg": "Front portrait, natural light",
  "/photos/10-echarpe-creme.jpg": "Cream scarf pulled up over the face",
  "/photos/11-tenue-pied-blanc.jpg": "Full-length outfit, white T-shirt and wide trousers",
  "/photos/07-dos-noir-et-blanc.jpg": "From behind, black and white",
  "/photos/08-gilet-gris.jpg": "Grey cardigan, hands in pockets",
  "/photos/17-detail-montre.jpg": "Close-up of a watch",
  "/photos/13-tenue-veste-kaki.jpg": "Oversized khaki jacket",
  "/photos/09-casquette-rouge.jpg": "Red cap and black puffer jacket",
  "/photos/12-tenue-pull-creme.jpg": "Cream jumper and pink tie",
  "/photos/19-sourire.jpg": "Smiling behind the phone",
  "/photos/14-tenue-doudoune-noire.jpg": "Black puffer jacket and cream turtleneck",
  "/photos/05-portrait-face-naturel-2.jpg": "Front portrait, looking straight ahead",
  "/photos/16-veste-kaki-mouvement.jpg": "Khaki jacket in motion",
  "/photos/18-detail-chaussures.jpg": "Close-up of black leather shoes",
  "/photos/20-dos-studio.jpg": "From behind in the studio",
};

const projectsEnText: Record<string, Pick<Project, "title" | "kind" | "summary" | "status">> = {
  "espace-entreprise": {
    title: "Company space",
    kind: "ITIC Paris · Résumé library",
    summary: "Companies browse anonymous profiles, post their job offers in minutes, and the team reviews them before they reach students.",
    status: "In production",
  },
  wesley: {
    title: "Wesley World Shoes",
    kind: "E-commerce · Lomé",
    summary: "A sneaker shop where orders go out on WhatsApp. In production, and already duplicated for a second client.",
    status: "Live",
  },
  hack4children: {
    title: "Hack4Children",
    kind: "UNICEF Togo · Hackathon",
    summary: "The platform of a national hackathon: applications, teams, prototype submissions, jury scoring and the final.",
    status: "Final on 9 Dec 2026",
  },
  "the-book": {
    title: "The Book",
    kind: "Writing workshop · RADIANCE",
    summary: "My private workshop to write, read and annotate RADIANCE, my novel. Next step: a cinematic reading, with voices and music.",
    status: "In progress",
  },
  walletmind: {
    title: "WalletMind",
    kind: "AI money assistant",
    summary: "An assistant that understands your money in CFA francs and answers like a well-organised friend.",
    status: "Live",
  },
  "the-cut": {
    title: "The Cut",
    kind: "Hair salon · Lomé",
    summary: "Bookings, services and a showcase for a hair salon.",
    status: "In production",
  },
  suzy: {
    title: "Suzy",
    kind: "Premium thrift store · Lomé",
    summary: "A high-end online thrift store, designed like a magazine.",
    status: "Live",
  },
  gfa: {
    title: "GFA",
    kind: "National Assembly of Togo",
    summary: "Parliamentary mail management, from filing to archiving.",
    status: "Demo approved",
  },
};

const capabilitiesEn = [
  { word: "Products", line: "From idea to live product: needs, mock-up, code, release." },
  { word: "Shops", line: "E-commerce that actually sells, WhatsApp orders, mobile payment." },
  { word: "Business tools", line: "Internal apps, roles, approvals, audit log, clean data." },
  { word: "Interfaces", line: "Careful design, controlled motion, accessible and fast on phones." },
];

export function contentFor(lang: Lang) {
  if (lang === "fr") {
    return {
      identity: identityFr,
      chapters: chaptersFr,
      moments: momentsFr,
      projects: projectsFr,
      portraits: portraitsFr,
      capabilities: capabilitiesFr,
      stack: stackFr,
    };
  }
  const altEn = <T extends { src: string; alt: string }>(p: T): T => ({ ...p, alt: photoAltEn[p.src] ?? p.alt });
  return {
    identity: {
      ...identityFr,
      role: "Full-stack developer",
      cv: "/CV-Junior-Samuel-KOUDJI-EN.pdf",
      availability: "Open to freelance work and new collaborations",
    },
    chapters: chaptersEn,
    moments: momentsFr.map((m, i) => ({ ...m, ...momentsEnText[i], photo: m.photo ? altEn(m.photo) : undefined })),
    projects: projectsFr.map((p) => ({ ...p, ...projectsEnText[p.slug] })),
    portraits: portraitsFr.map((p) => altEn(p) as Portrait),
    capabilities: capabilitiesEn,
    stack: stackFr.map((s) => (s === "IA appliquée" ? "Applied AI" : s)),
  };
}
