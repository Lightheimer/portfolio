import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Footer } from "@/components/fin";
import { BoutonsFlottants, HautDePage } from "@/components/site/flottants";
import { Progression } from "@/components/site/progression";
import { Cursor } from "@/components/site/cursor";
import { Header } from "@/components/site/header";
import { MotionRoot } from "@/components/site/motion-root";

const SITE_URL = "https://application-nine-henna.vercel.app";
const TITLE = "Junior Samuel Koudji · Développement, image, récit";
const DESCRIPTION =
  "Développeur full-stack entre Paris et Lomé, aussi devant l'objectif et derrière un roman. Produits, boutiques en ligne, outils métier : UNICEF Togo, ITIC Paris, studio Serenity.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s · Junior Samuel Koudji" },
  description: DESCRIPTION,
  applicationName: "Portfolio Junior Samuel Koudji",
  authors: [{ name: "Junior Samuel Koudji", url: SITE_URL }],
  creator: "Junior Samuel Koudji",
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "profile", locale: "fr_FR", siteName: "Junior Samuel Koudji", url: SITE_URL },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
  appleWebApp: { capable: true, title: "Samuel Koudji", statusBarStyle: "default" },
};

export const viewport: Viewport = { themeColor: "#ece6da" };

const PERSON_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Junior Samuel Koudji",
  jobTitle: "Développeur full-stack",
  url: SITE_URL,
  email: "mailto:koudjisamson@gmail.com",
  description: DESCRIPTION,
  address: [
    { "@type": "PostalAddress", addressLocality: "Paris", addressCountry: "FR" },
    { "@type": "PostalAddress", addressLocality: "Lomé", addressCountry: "TG" },
  ],
  sameAs: ["https://github.com/Lightheimer", "https://www.linkedin.com/in/junior-samuel-koudji-9a4622279/"],
  knowsAbout: ["Next.js", "React", "TypeScript", "Laravel", "Spring Boot", "PostgreSQL", "E-commerce", "ICT4D"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className="grain min-h-screen">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSONLD) }} />
        <MotionRoot>
          <Header />
          <Cursor />
          <main id="contenu">{children}</main>
          <Footer />
          <BoutonsFlottants />
          <Progression />
          <HautDePage />
        </MotionRoot>
      </body>
    </html>
  );
}
