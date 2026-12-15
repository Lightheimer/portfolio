/**
 * Document commun aux deux langues : chaque groupe de routes ((fr) et (en)) a sa propre mise en page racine,
 * ce qui permet un vrai <html lang="…"> par langue.
 */
import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/fin";
import { BoutonsFlottants, HautDePage } from "@/components/site/flottants";
import { Progression } from "@/components/site/progression";
import { Cursor } from "@/components/site/cursor";
import { Header } from "@/components/site/header";
import { MotionRoot } from "@/components/site/motion-root";
import type { Lang } from "@/lib/i18n";

export const SITE_URL = "https://application-nine-henna.vercel.app";

const TEXT = {
  fr: {
    title: "Junior Samuel Koudji · Développement, image, récit",
    description:
      "Développeur full-stack entre Paris et Lomé, aussi devant l'objectif et derrière un roman. Produits, boutiques en ligne, outils métier : UNICEF Togo, ITIC Paris, studio Serenity.",
    job: "Développeur full-stack",
    locale: "fr_FR",
  },
  en: {
    title: "Junior Samuel Koudji · Development, image, story",
    description:
      "Full-stack developer between Paris and Lomé, also in front of the camera and behind a novel. Products, online shops, business tools: UNICEF Togo, ITIC Paris, Serenity studio.",
    job: "Full-stack developer",
    locale: "en_GB",
  },
};

export function rootMetadata(lang: Lang): Metadata {
  const t = TEXT[lang];
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.title, template: "%s · Junior Samuel Koudji" },
    description: t.description,
    applicationName: "Portfolio Junior Samuel Koudji",
    authors: [{ name: "Junior Samuel Koudji", url: SITE_URL }],
    creator: "Junior Samuel Koudji",
    alternates: { canonical: lang === "en" ? "/en" : "/", languages: { fr: "/", en: "/en", "x-default": "/" } },
    openGraph: {
      title: t.title,
      description: t.description,
      type: "profile",
      locale: t.locale,
      alternateLocale: lang === "en" ? ["fr_FR"] : ["en_GB"],
      siteName: "Junior Samuel Koudji",
      url: lang === "en" ? `${SITE_URL}/en` : SITE_URL,
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.description },
    robots: { index: true, follow: true },
    icons: { icon: "/favicon.ico" },
    appleWebApp: { capable: true, title: "Samuel Koudji", statusBarStyle: "default" },
  };
}

export const rootViewport: Viewport = { themeColor: "#ece6da" };

export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = TEXT[lang];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Junior Samuel Koudji",
    jobTitle: t.job,
    url: SITE_URL,
    email: "mailto:koudjisamson@gmail.com",
    description: t.description,
    address: [
      { "@type": "PostalAddress", addressLocality: "Paris", addressCountry: "FR" },
      { "@type": "PostalAddress", addressLocality: "Lomé", addressCountry: "TG" },
    ],
    sameAs: ["https://github.com/Lightheimer", "https://www.linkedin.com/in/junior-samuel-koudji-9a4622279/"],
    knowsAbout: ["Next.js", "React", "TypeScript", "Laravel", "Spring Boot", "PostgreSQL", "E-commerce", "ICT4D"],
  };
  return (
    <html lang={lang}>
      <body className="grain min-h-screen">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <MotionRoot>
          <Header />
          <Cursor />
          <main id="contenu">{children}</main>
          <Footer lang={lang} />
          <BoutonsFlottants />
          <Progression />
          <HautDePage />
        </MotionRoot>
      </body>
    </html>
  );
}
