import type { MetadataRoute } from "next";

/** Le portfolio s'installe comme une application (écran d'accueil du téléphone, ordinateur). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Samuel Koudji · Développement, image, récit",
    short_name: "Samuel Koudji",
    description: "Le portfolio de Junior Samuel Koudji : développement, image et récit.",
    lang: "fr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ece6da",
    theme_color: "#d2231b",
    icons: [
      { src: "/icone-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icone-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icone-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
