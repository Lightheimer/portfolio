"use client";

import { usePathname } from "next/navigation";

export type Lang = "fr" | "en";
export type L = { fr: string; en: string };

/** Langue de la page : tout ce qui est sous /en est en anglais, le reste en français. */
export function useLang(): Lang {
  const p = usePathname() ?? "/";
  return p === "/en" || p.startsWith("/en/") ? "en" : "fr";
}

/** Lien interne dans la bonne langue (les chemins restent les mêmes, préfixés par /en). */
export function localHref(lang: Lang, path: string) {
  if (lang === "fr") return path;
  return path === "/" ? "/en" : `/en${path}`;
}

/** Même page dans l'autre langue. */
export function otherLangHref(pathname: string): string {
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3);
  return pathname === "/" ? "/en" : `/en${pathname}`;
}

export const tr = (l: L, lang: Lang) => l[lang];
