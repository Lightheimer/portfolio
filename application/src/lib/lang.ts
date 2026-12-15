"use client";

import { usePathname } from "next/navigation";
import { localHref, type Lang } from "./i18n";

/** Langue de la page : tout ce qui est sous /en est en anglais, le reste en français. */
export function useLang(): Lang {
  const p = usePathname() ?? "/";
  return p === "/en" || p.startsWith("/en/") ? "en" : "fr";
}

/** Petit traducteur pour les composants client : t("Bonjour", "Hello"). `t.lang` donne la langue. */
export function useT() {
  const lang = useLang();
  const t = (fr: string, en: string) => (lang === "en" ? en : fr);
  return Object.assign(t, { lang, href: (path: string) => localHref(lang, path) });
}
