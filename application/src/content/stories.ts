/**
 * Histoire de chaque projet, tirée de l'historique Git des dépôts (dates des commits, étapes, nombre de commits,
 * tests). Les chiffres viennent des dépôts ; aucun chiffre commercial n'est inventé.
 */
export type L = { fr: string; en: string };
export type Shot = { src: string; w: number; h: number; alt: L; mobile?: boolean };
export type Story = {
  slug: string;
  accent: string;
  role: L;
  client: L;
  period: L;
  hook: L;
  problem: L;
  context: L;
  built: { title: L; text: L }[];
  timeline: { date: L; label: L }[];
  numbers: { value: number; suffix?: L; label: L }[];
  result: L;
  stack: string[];
  shots: Shot[];
  live?: string;
  privacy?: L;
};

const d = (fr: string, en: string): L => ({ fr, en });

export const stories: Story[] = [
  {
    slug: "espace-entreprise",
    accent: "#3f74ff",
    role: d("Développeur full-stack, seul sur la plateforme", "Full-stack developer, sole engineer on the platform"),
    client: d("ITIC Paris · plateforme CRE", "ITIC Paris · CRE platform"),
    period: d("Novembre — décembre 2026", "November — December 2026"),
    hook: d("Un annuaire de talents que les entreprises utilisent seules.", "A talent directory companies use on their own."),
    problem: d(
      "Pour trouver un alternant, une entreprise devait écrire à l'école, attendre des CV par e-mail, puis renvoyer son offre à la main. Rien n'était suivi, rien n'était mesuré.",
      "To find an apprentice, a company had to email the school, wait for CVs, then send its job offer by hand. Nothing was tracked, nothing was measured.",
    ),
    context: d(
      "ITIC Paris suit les stages et les alternances de toute l'école sur sa plateforme CRE. J'ai repris ce code en novembre, en stage puis en alternance, avec une règle : rien en production sans la validation de l'équipe.",
      "ITIC Paris tracks every internship and apprenticeship on its CRE platform. I took over the codebase in November, first as an intern then as an apprentice, with one rule: nothing reaches production without the team's sign-off.",
    ),
    built: [
      { title: d("Annuaire anonyme", "Anonymous directory"), text: d("Les profils par formation, filtrés par rythme, disponibilité, département et compétence. Initiales seulement, jusqu'à la demande d'accès.", "Profiles by programme, filtered by schedule, availability, area and skill. Initials only, until access is requested.") },
      { title: d("Dépôt d'offre direct", "Direct job posting"), text: d("Un formulaire complet en trois étapes, des formations suggérées d'après l'intitulé, un aperçu et un délai de relecture annoncé.", "A complete three-step form, programmes suggested from the job title, a preview and an announced review time.") },
      { title: d("« Mes offres » sans compte", "“My offers” without an account"), text: d("Le statut de chaque offre, modifier, dupliquer, « poste pourvu », et un lien d'accès renvoyé par e-mail.", "Each offer's status, edit, duplicate, “position filled”, and an access link sent again by email.") },
      { title: d("Back-office de relecture", "Review back office"), text: d("Validation des offres, messagerie avec les entreprises, blocage, réglages de l'espace.", "Offer validation, messaging with companies, blocking, space settings.") },
      { title: d("Design « Monument »", "“Monument” design"), text: d("Titres condensés géants, rail bleu, photos du campus, transitions entre pages, version anglaise.", "Giant condensed titles, blue rail, campus photos, page transitions, English version.") },
    ],
    timeline: [
      { date: d("3 nov.", "Nov 3"), label: d("Premier commit : le générateur de CV des étudiants", "First commit: the students' CV builder") },
      { date: d("18 nov.", "Nov 18"), label: d("Inscription étudiante revue, adresse obligatoire", "Student sign-up reworked") },
      { date: d("8 déc.", "Dec 8"), label: d("Annuaire de la CVthèque par formation", "CV directory by programme") },
      { date: d("10 déc.", "Dec 10"), label: d("Offres, accès et messagerie des entreprises", "Company offers, access and messaging") },
      { date: d("14 déc.", "Dec 14"), label: d("Dépôt direct, « Mes offres », design Monument", "Direct posting, “My offers”, Monument design") },
      { date: d("15 déc.", "Dec 15"), label: d("Mise en production : 7 migrations d'un coup", "Production release: 7 migrations at once") },
    ],
    numbers: [
      { value: 138, label: d("commits en six semaines", "commits in six weeks") },
      { value: 731, label: d("tests serveur au vert", "passing server tests") },
      { value: 287, label: d("tests de l'interface", "interface tests") },
      { value: 7, label: d("migrations livrées sans perte", "migrations shipped, zero data loss") },
    ],
    result: d(
      "En production depuis le 15 décembre 2026. L'école ouvre l'espace aux entreprises quand elle le décide, depuis le back-office.",
      "In production since 15 December 2026. The school opens the space to companies whenever it chooses, from the back office.",
    ),
    stack: ["Spring Boot", "Java 21", "React 19", "TypeScript", "PostgreSQL", "Flyway", "GitHub Actions"],
    shots: [
      { src: "/projets/cre-accueil.jpg", w: 1280, h: 800, alt: d("Accueil de l'Espace entreprise", "Company space home") },
      { src: "/projets/cre-candidats.jpg", w: 1280, h: 793, alt: d("Annuaire des candidats", "Candidate directory") },
      { src: "/projets/cre-accueil-mobile.jpg", w: 390, h: 780, alt: d("Accueil sur téléphone", "Home on mobile"), mobile: true },
      { src: "/projets/cre-formation.jpg", w: 1280, h: 793, alt: d("Une formation et ses filtres", "A programme and its filters") },
      { src: "/projets/cre-deposer-une-offre.jpg", w: 1280, h: 793, alt: d("Déposer une offre", "Posting an offer") },
      { src: "/projets/cre-deposer-une-offre-mobile.jpg", w: 390, h: 780, alt: d("Dépôt d'offre sur téléphone", "Posting on mobile"), mobile: true },
      { src: "/projets/cre-mes-offres.jpg", w: 1280, h: 793, alt: d("Mes offres", "My offers") },
    ],
    privacy: d("Captures faites avec des données fictives.", "Screenshots use fictitious data."),
  },
  {
    slug: "wesley",
    accent: "#4aa8e8",
    role: d("Conception, développement et mise en ligne", "Design, development and launch"),
    client: d("Wesley World Shoes · Lomé", "Wesley World Shoes · Lomé"),
    period: d("Août 2026", "August 2026"),
    hook: d("Une boutique de sneakers où la commande part sur WhatsApp.", "A sneaker shop where orders go straight to WhatsApp."),
    problem: d(
      "Wesley vendait ses paires sur les réseaux, à la main : photos dans les statuts, commandes en message privé, stock dans sa tête. Impossible de suivre qui a commandé quoi.",
      "Wesley sold his pairs on social media by hand: photos in stories, orders in DMs, stock in his head. No way to track who ordered what.",
    ),
    context: d(
      "Il fallait garder WhatsApp, que ses clients utilisent déjà, mais mettre derrière une vraie boutique : un catalogue, un suivi de commande et une caisse pour la vente en direct.",
      "WhatsApp had to stay, since his customers already use it, but with a real shop behind it: a catalogue, order tracking and a till for in-person sales.",
    ),
    built: [
      { title: d("Catalogue et fiche produit", "Catalogue and product page"), text: d("Recherche par marque, couleurs qui se retournent, pointures, photos plein écran.", "Search by brand, flipping colourways, sizes, full-screen photos.") },
      { title: d("Commande WhatsApp suivie", "Tracked WhatsApp orders"), text: d("La commande part sur WhatsApp avec un numéro ; le client suit son colis et recommande en un clic.", "The order goes to WhatsApp with a number; customers track it and reorder in one tap.") },
      { title: d("Back-office et caisse", "Back office and till"), text: d("Commandes, clients, livraisons, journal d'activité, création express d'une paire depuis la caisse.", "Orders, customers, deliveries, activity log, express product creation from the till.") },
      { title: d("Statistiques et reels", "Stats and reels"), text: d("Ventes par période, vidéos produits, import de catalogue automatisé.", "Sales by period, product videos, automated catalogue import.") },
    ],
    timeline: [
      { date: d("4 août", "Aug 4"), label: d("Analyse, socle et backend complet le même jour", "Analysis, foundation and full backend the same day") },
      { date: d("5 août", "Aug 5"), label: d("Boutique et administration complètes", "Complete storefront and admin") },
      { date: d("20 août", "Aug 20"), label: d("Remise au propriétaire", "Handover to the owner") },
      { date: d("27 août", "Aug 27"), label: d("Caisse en boutique et statistiques", "In-store till and statistics") },
      { date: d("31 août", "Aug 31"), label: d("24 nouveaux modèles importés", "24 new models imported") },
    ],
    numbers: [
      { value: 95, label: d("commits", "commits") },
      { value: 27, suffix: d(" jours", " days"), label: d("de l'analyse à la boutique complète", "from analysis to full shop") },
      { value: 24, label: d("modèles importés d'un coup", "models imported in one go") },
      { value: 2, label: d("boutiques construites sur cette base", "shops built on this base") },
    ],
    result: d(
      "En ligne et utilisée par le propriétaire. La même base sert déjà une deuxième boutique, recommandée par Wesley.",
      "Live and run by the owner. The same codebase already powers a second shop, referred by Wesley.",
    ),
    stack: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL (Neon)", "Vercel"],
    shots: [
      { src: "/projets/wesley-accueil-d.jpg", w: 1440, h: 900, alt: d("Accueil de la boutique", "Shop home") },
      { src: "/projets/wesley-accueil-m.jpg", w: 739, h: 1600, alt: d("Accueil sur téléphone", "Home on mobile"), mobile: true },
      { src: "/projets/wesley-catalogue-d.jpg", w: 1440, h: 900, alt: d("Catalogue des paires", "Pairs catalogue") },
      { src: "/projets/wesley-catalogue-m.jpg", w: 739, h: 1600, alt: d("Catalogue sur téléphone", "Catalogue on mobile"), mobile: true },
    ],
    live: "https://kicks-store-iota.vercel.app",
  },
  {
    slug: "hack4children",
    accent: "#1cabe2",
    role: d("Développeur de la plateforme, de l'appel à candidatures à la finale", "Platform developer, from the call for applications to the final"),
    client: d("UNICEF Togo · Journée mondiale de l'enfance", "UNICEF Togo · World Children's Day"),
    period: d("Septembre — décembre 2026", "September — December 2026"),
    hook: d("Tout un hackathon national sur une seule plateforme.", "A whole national hackathon on one platform."),
    problem: d(
      "Un hackathon national, ce sont des centaines de candidatures, des équipes à former, deux tours de jury, des e-mails à chaque étape. Sur des tableurs, c'est l'erreur assurée.",
      "A national hackathon means hundreds of applications, teams to form, two jury rounds and emails at every step. On spreadsheets, mistakes are guaranteed.",
    ),
    context: d(
      "Hack4Children est le hackathon de l'UNICEF au Togo sur le thème « Un enfant, un parcours ». J'ai construit la plateforme pendant mon stage, puis comme volontaire des Nations unies.",
      "Hack4Children is UNICEF Togo's hackathon on the theme “One child, one journey”. I built the platform during my internship, then as a UN Volunteer.",
    ),
    built: [
      { title: d("Parcours candidat", "Applicant journey"), text: d("Inscription, équipe, cinq jalons, dépôt des projets puis des prototypes.", "Sign-up, team, five milestones, project then prototype submission.") },
      { title: d("Notation des jurys", "Jury scoring"), text: d("Grille UNICEF sur 100 points, notes bornées, jurés récusés, classement automatique.", "UNICEF grid out of 100, bounded scores, recused jurors, automatic ranking.") },
      { title: d("Espace staff", "Staff space"), text: d("Suivi des équipes, relances, envois groupés d'e-mails, configuration de chaque tour en 15 minutes.", "Team tracking, reminders, bulk emails, each round configured in 15 minutes.") },
      { title: d("Finale hybride", "Hybrid final"), text: d("Pitchs sur place et équipes de l'intérieur du pays en ligne.", "On-site pitches and up-country teams online.") },
    ],
    timeline: [
      { date: d("31 août", "Aug 31"), label: d("Premier commit", "First commit") },
      { date: d("1er sept.", "Sep 1"), label: d("Jury, administration et notation", "Jury, admin and scoring") },
      { date: d("6 sept.", "Sep 6"), label: d("Charte UNICEF et espace candidat", "UNICEF branding and applicant space") },
      { date: d("6 nov.", "Nov 6"), label: d("Recette de production : 130 sur 130", "Production acceptance: 130 out of 130") },
      { date: d("25 nov.", "Nov 25"), label: d("Jour du pitch, deuxième tour", "Pitch day, second round") },
      { date: d("9 déc.", "Dec 9"), label: d("Finale", "Final") },
    ],
    numbers: [
      { value: 326, label: d("commits", "commits") },
      { value: 121, label: d("fichiers de tests", "test files") },
      { value: 130, suffix: d("/130", "/130"), label: d("points de recette validés", "acceptance checks passed") },
      { value: 2, label: d("tours de jury notés en ligne", "jury rounds scored online") },
    ],
    result: d(
      "Le hackathon a tourné de bout en bout sur la plateforme, jusqu'à la finale du 9 décembre 2026.",
      "The hackathon ran end to end on the platform, up to the final on 9 December 2026.",
    ),
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL (Neon)", "Vercel", "E-mails transactionnels"],
    shots: [
      { src: "/projets/h4c-desktop.jpg", w: 1600, h: 1000, alt: d("Page Ressources de la plateforme", "Platform resources page") },
      { src: "/projets/h4c-mobile.jpg", w: 739, h: 1600, alt: d("Plateforme sur téléphone", "Platform on mobile"), mobile: true },
    ],
    privacy: d("Les pages avec des photos d'enfants ne sont pas montrées ici.", "Pages showing children are not displayed here."),
  },
  {
    slug: "the-book",
    accent: "#d2231b",
    role: d("Auteur et développeur", "Author and developer"),
    client: d("Projet personnel · RADIANCE", "Personal project · RADIANCE"),
    period: d("Septembre 2026 — aujourd'hui", "September 2026 — today"),
    hook: d("L'atelier où j'écris mon roman, et bientôt où on l'écoute.", "The workshop where I write my novel, and soon where you hear it."),
    problem: d(
      "Écrire un roman de 54 chapitres dans des fichiers épars, c'est perdre des versions, des notes et des illustrations. Il me fallait un seul endroit, même hors connexion.",
      "Writing a 54-chapter novel across scattered files means losing drafts, notes and illustrations. I needed one place, even offline.",
    ),
    context: d(
      "RADIANCE est mon roman shōnen. The Book est mon atelier privé pour l'écrire, le lire, l'annoter et le publier en versions figées.",
      "RADIANCE is my shōnen novel. The Book is my private workshop to write, read, annotate and publish it in frozen versions.",
    ),
    built: [
      { title: d("Écriture et lecture", "Writing and reading"), text: d("Chapitres en Markdown, annotations ancrées au paragraphe, versions publiées.", "Markdown chapters, paragraph-anchored notes, published versions.") },
      { title: d("Hors connexion", "Offline"), text: d("Le livre s'ouvre et se lit sans réseau, avec sauvegardes téléchargeables.", "The book opens and reads without a network, with downloadable backups.") },
      { title: d("Illustrations et dédicaces", "Illustrations and dedications"), text: d("Des dizaines d'illustrations par chapitre, un atelier de dédicaces.", "Dozens of illustrations per chapter, a dedication workshop.") },
      { title: d("Lecture cinématique", "Cinematic reading"), text: d("Voix, musique sous licence et vibrations synchronisées : la prochaine étape.", "Voices, licensed music and synced vibrations: the next step.") },
    ],
    timeline: [
      { date: d("7 sept.", "Sep 7"), label: d("Premier commit", "First commit") },
      { date: d("7 oct.", "Oct 7"), label: d("Atelier de dédicaces", "Dedication workshop") },
      { date: d("Nov.", "Nov"), label: d("Illustrations, chapitre par chapitre", "Illustrations, chapter by chapter") },
      { date: d("11 déc.", "Dec 11"), label: d("Lecture cinématique : vibrations synchronisées", "Cinematic reading: synced vibrations") },
    ],
    numbers: [
      { value: 132, label: d("commits", "commits") },
      { value: 54, label: d("chapitres dans l'édition Golden", "chapters in the Golden edition") },
      { value: 57, label: d("fichiers de tests", "test files") },
    ],
    result: d("Mon outil de travail quotidien. La lecture cinématique avance étape par étape.", "My daily working tool. Cinematic reading is progressing step by step."),
    stack: ["Next.js", "TypeScript", "PostgreSQL (Neon)", "Hors-ligne (PWA)", "Vercel"],
    shots: [
      { src: "/projets/thebook-desktop.jpg", w: 1600, h: 1000, alt: d("Accueil de The Book", "The Book home") },
      { src: "/projets/thebook-mobile.jpg", w: 739, h: 1600, alt: d("The Book sur téléphone", "The Book on mobile"), mobile: true },
    ],
    privacy: d("Accès privé : le livre n'est pas encore public.", "Private access: the book is not public yet."),
  },
  {
    slug: "walletmind",
    accent: "#e8743b",
    role: d("Conception, IA et développement", "Design, AI and development"),
    client: d("Projet personnel · Afrique de l'Ouest", "Personal project · West Africa"),
    period: d("Juin 2026", "June 2026"),
    hook: d("Friday, une coach financière qui parle FCFA.", "Friday, a money coach who speaks CFA francs."),
    problem: d(
      "Les applis de budget sont pensées pour l'euro et les cartes bancaires. Ici, l'argent passe par le mobile money, les tontines et les dettes entre proches.",
      "Budget apps are built for euros and bank cards. Here, money moves through mobile money, tontines and debts between relatives.",
    ),
    context: d("On parle à Friday comme à une amie organisée : elle classe, rappelle à l'ordre et conseille.", "You talk to Friday like an organised friend: she files, reminds and advises."),
    built: [
      { title: d("Conversation", "Conversation"), text: d("Friday lit et écrit dans les comptes : « j'ai payé 5 000 de taxi » suffit. Saisie à la voix.", "Friday reads and writes the accounts: “I paid 5,000 for a taxi” is enough. Voice input.") },
      { title: d("Enveloppes et tontines", "Envelopes and tontines"), text: d("Budgets, objectifs, dettes, tontines, liste d'envies.", "Budgets, goals, debts, tontines, wishlist.") },
      { title: d("Score et académie", "Score and academy"), text: d("Score financier, badges, défis, rapports et export CSV.", "Financial score, badges, challenges, reports and CSV export.") },
    ],
    timeline: [
      { date: d("11 juin", "Jun 11"), label: d("Socle, modules financiers, chat IA", "Foundation, finance modules, AI chat") },
      { date: d("12 juin", "Jun 12"), label: d("Écrans complets, page d'accueil animée, appli installable", "Full screens, animated landing, installable app") },
      { date: d("13 juin", "Jun 13"), label: d("Historique, voix, garde-fous", "History, voice, guardrails") },
    ],
    numbers: [
      { value: 23, label: d("commits", "commits") },
      { value: 3, suffix: d(" jours", " days"), label: d("de la première ligne à la version en ligne", "from first line to live version") },
    ],
    result: d("En ligne, installable sur téléphone.", "Live and installable on mobile."),
    stack: ["Next.js 16", "TypeScript", "IA (Groq)", "PostgreSQL", "GSAP", "PWA"],
    shots: [
      { src: "/projets/walletmind-accueil-d.jpg", w: 1440, h: 900, alt: d("Page d'accueil de WalletMind", "WalletMind landing") },
      { src: "/projets/walletmind-accueil-m.jpg", w: 739, h: 1600, alt: d("WalletMind sur téléphone", "WalletMind on mobile"), mobile: true },
      { src: "/projets/walletmind.jpg", w: 960, h: 600, alt: d("Friday, l'assistante", "Friday, the assistant") },
    ],
    live: "https://walletmind-theta.vercel.app",
  },
  {
    slug: "the-cut",
    accent: "#8a6a4f",
    role: d("Conception et développement", "Design and development"),
    client: d("The Cut · maison de coiffure, Lomé", "The Cut · hair studio, Lomé"),
    period: d("Juin 2026", "June 2026"),
    hook: d("Le salon tient dans une seule application.", "The whole salon fits in one app."),
    problem: d(
      "Rendez-vous au téléphone, file d'attente au jugé, caisse sur un cahier : le salon perdait du temps et des clients.",
      "Bookings by phone, a guessed queue, a notebook for a till: the salon was losing time and customers.",
    ),
    context: d("Une vitrine pour les clients, et derrière, tout l'outil du salon.", "A storefront for customers, and behind it, the salon's whole toolkit."),
    built: [
      { title: d("Réservations et file en direct", "Bookings and live queue"), text: d("Créneaux intelligents, rappels automatiques, suivi de la coupe en temps réel.", "Smart slots, automatic reminders, live cut tracking.") },
      { title: d("Caisse", "Till"), text: d("Caisse en écran partagé, reçu 80 mm, clôture de journée, fonctionne hors connexion.", "Split-screen till, 80 mm receipt, end-of-day close, works offline.") },
      { title: d("Fidélité et statistiques", "Loyalty and stats"), text: d("Programme de fidélité, performances des coiffeurs, photos avant/après.", "Loyalty programme, stylist performance, before/after photos.") },
    ],
    timeline: [
      { date: d("10 juin", "Jun 10"), label: d("17 modèles de données, vitrine, espaces métier", "17 data models, storefront, staff spaces") },
      { date: d("11 juin", "Jun 11"), label: d("Refonte, caisse hors ligne, base PostgreSQL", "Redesign, offline till, PostgreSQL") },
    ],
    numbers: [
      { value: 14, label: d("commits", "commits") },
      { value: 17, label: d("modèles de données", "data models") },
      { value: 2, suffix: d(" jours", " days"), label: d("pour la première version complète", "for the first complete version") },
    ],
    result: d("Livrée au client, en production.", "Delivered to the client, in production."),
    stack: ["Next.js 16", "Prisma", "PostgreSQL", "Vercel Blob", "PWA"],
    shots: [{ src: "/projets/thecut.jpg", w: 960, h: 600, alt: d("Vitrine de The Cut", "The Cut storefront") }],
  },
  {
    slug: "suzy",
    accent: "#c4612f",
    role: d("Analyse, conception et développement", "Analysis, design and development"),
    client: d("Suzy · friperie premium, Lomé", "Suzy · premium thrift store, Lomé"),
    period: d("Juin 2026", "June 2026"),
    hook: d("Chaque pièce n'existe qu'une fois.", "Every piece exists only once."),
    problem: d(
      "Une friperie vend des pièces uniques : si deux clients commandent la même robe sur WhatsApp, l'un des deux repart déçu.",
      "A thrift store sells one-offs: if two customers order the same dress on WhatsApp, one of them leaves disappointed.",
    ),
    context: d("Le site réserve la pièce dès la commande, puis la conversation continue sur WhatsApp.", "The site reserves the piece at checkout, then the conversation continues on WhatsApp."),
    built: [
      { title: d("Vitrine éditoriale", "Editorial storefront"), text: d("Une page d'accueil pensée comme une couverture de magazine.", "A home page designed like a magazine cover.") },
      { title: d("Réservation de stock", "Stock reservation"), text: d("Commande WhatsApp avec la pièce bloquée, suivi de commande.", "WhatsApp order with the piece held, order tracking.") },
      { title: d("Boutique sur téléphone", "Mobile back office"), text: d("Rôles propriétaire, superviseur et vendeur, pensés pour le téléphone.", "Owner, supervisor and seller roles, designed for the phone.") },
    ],
    timeline: [
      { date: d("9 juin", "Jun 9"), label: d("Analyse complète : personas, parcours, modèle", "Full analysis: personas, journeys, model") },
      { date: d("11 juin", "Jun 11"), label: d("Vitrine, panier, administration", "Storefront, cart, admin") },
      { date: d("12 juin", "Jun 12"), label: d("Accueil façon magazine", "Magazine-style home") },
    ],
    numbers: [
      { value: 13, label: d("commits", "commits") },
      { value: 13, label: d("modèles de données", "data models") },
      { value: 31, label: d("pièces au catalogue de départ", "pieces in the launch catalogue") },
    ],
    result: d("En ligne.", "Live."),
    stack: ["Next.js 16", "Prisma", "PostgreSQL", "Vercel Blob"],
    shots: [
      { src: "/projets/suzy-accueil-d.jpg", w: 1440, h: 900, alt: d("Accueil de Suzy", "Suzy home") },
      { src: "/projets/suzy-accueil-m.jpg", w: 739, h: 1600, alt: d("Suzy sur téléphone", "Suzy on mobile"), mobile: true },
      { src: "/projets/suzy-catalogue-d.jpg", w: 1440, h: 900, alt: d("Catalogue des pièces", "Pieces catalogue") },
      { src: "/projets/suzy-catalogue-m.jpg", w: 739, h: 1600, alt: d("Catalogue sur téléphone", "Catalogue on mobile"), mobile: true },
    ],
    live: "https://suzy-theta.vercel.app",
  },
  {
    slug: "gfa",
    accent: "#2f7a4f",
    role: d("Développeur, pendant le stage à l'UNICEF Togo", "Developer, during my UNICEF Togo internship"),
    client: d("Assemblée nationale du Togo", "National Assembly of Togo"),
    period: d("Avril — juillet 2026", "April — July 2026"),
    hook: d("Le courrier parlementaire, du dépôt à l'archive.", "Parliamentary mail, from intake to archive."),
    problem: d(
      "Chaque courrier qui arrive au Parlement passe par plusieurs bureaux. Sur papier, on perd la trace, les délais et les réponses.",
      "Every letter reaching Parliament goes through several offices. On paper, you lose track of it, its deadlines and its replies.",
    ),
    context: d(
      "J'ai reproduit le circuit réel du Parlement togolais, avec des agents IA qui proposent un tri, une synthèse et une réponse.",
      "I reproduced the Togolese Parliament's real workflow, with AI agents that suggest routing, a summary and a reply.",
    ),
    built: [
      { title: d("Circuit réel", "Real workflow"), text: d("Étapes, affectations, accusé de réception automatique, échéances et rappels.", "Steps, assignments, automatic acknowledgement, deadlines and reminders.") },
      { title: d("Agents IA", "AI agents"), text: d("Propositions de tri, synthèse, réponse ; corrections retenues d'une fois sur l'autre.", "Routing suggestions, summary, reply; corrections remembered over time.") },
      { title: d("Recherche et rapports", "Search and reports"), text: d("Recherche plein texte, pièces jointes, modèles de réponse, rapports en PDF.", "Full-text search, attachments, reply templates, PDF reports.") },
    ],
    timeline: [
      { date: d("22 avr.", "Apr 22"), label: d("Premier commit", "First commit") },
      { date: d("4 mai", "May 4"), label: d("Circuit V3, fidèle au Parlement", "V3 workflow, true to Parliament") },
      { date: d("6 juil.", "Jul 6"), label: d("IA optimisée, recherche, rapports, appli installable", "Optimised AI, search, reports, installable app") },
    ],
    numbers: [
      { value: 25, label: d("commits", "commits") },
      { value: 4, label: d("agents IA dans le circuit", "AI agents in the workflow") },
    ],
    result: d("Démonstration validée par les parties prenantes ; mise en production en préparation.", "Demo approved by stakeholders; production rollout in preparation."),
    stack: ["Laravel", "Vue", "PostgreSQL", "IA (Groq)", "PWA"],
    shots: [
      { src: "/projets/gfa-welcome.jpg", w: 1918, h: 972, alt: d("Accueil de GFA", "GFA home") },
      { src: "/projets/gfa-login.jpg", w: 1918, h: 973, alt: d("Connexion à GFA", "GFA sign-in") },
    ],
  },
];

export const getStory = (slug: string) => stories.find((s) => s.slug === slug);
