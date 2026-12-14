import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://application-nine-henna.vercel.app";
const TITLE = "Junior Samuel Koudji · Développeur full-stack";
const DESCRIPTION =
  "Développeur full-stack entre Paris et Lomé. Produits, boutiques en ligne et outils métier : UNICEF Togo, ITIC Paris, studio Serenity.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s · Junior Samuel Koudji" },
  description: DESCRIPTION,
  applicationName: "Portfolio Junior Samuel Koudji",
  authors: [{ name: "Junior Samuel Koudji", url: SITE_URL }],
  creator: "Junior Samuel Koudji",
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "profile",
    locale: "fr_FR",
    siteName: "Junior Samuel Koudji",
    url: SITE_URL,
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: "#ece6da",
};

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
        {children}
      </body>
    </html>
  );
}
