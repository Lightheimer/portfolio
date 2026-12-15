"use client";

import { useT } from "@/lib/lang";
import { useState } from "react";
import { motion } from "motion/react";
import { identity } from "@/content/site";
import { InstallButton } from "@/components/site/installer";
import { CarteLink } from "@/components/site/carte";

type Canal = {
  label: string;
  value: string;
  label_en?: string;
  value_en?: string;
  action_en?: string;
  copy?: string;
  href: string;
  action: string;
  external?: boolean;
  download?: boolean;
  install?: boolean;
  card?: boolean;
};

const canaux: Canal[] = [
  {
    label: "E-mail",
    value: identity.email,
    copy: identity.email,
    href: `mailto:${identity.email}?subject=${encodeURIComponent("Prise de contact")}`,
    action: "Écrire",
    action_en: "Write",
  },
  { label: "Téléphone", label_en: "Phone", value: identity.phone, copy: identity.phone, href: `tel:${identity.phoneHref}`, action: "Appeler", action_en: "Call" },
  {
    label: "WhatsApp",
    value: "Message direct",
    value_en: "Direct message",
    action_en: "Open",
    href: `https://wa.me/${identity.phoneHref.replace("+", "")}`,
    action: "Ouvrir",
    external: true,
  },
  { label: "LinkedIn", value: "Junior Samuel Koudji", href: identity.linkedin, action: "Ouvrir", action_en: "Open", external: true },
  { label: "GitHub", value: "Lightheimer", href: identity.github, action: "Ouvrir", action_en: "Open", external: true },
  { label: "CV", label_en: "Résumé", value: "Version PDF", value_en: "PDF version", href: identity.cv, action: "Télécharger", action_en: "Download", download: true },
  { label: "Carte", label_en: "Card", value: "Carte de visite + QR", value_en: "Business card + QR", href: identity.card, action: "Télécharger", action_en: "Download", card: true },
  { label: "Appli", label_en: "App", value: "Sur votre téléphone", value_en: "On your phone", href: "", action: "Installer", action_en: "Install", install: true },
];

async function copier(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Repli pour les navigateurs qui refusent l'API presse-papiers (contexte non sécurisé, ancien Safari).
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

/**
 * Tous les moyens de me joindre, en grandes lignes d'affiche : un bouton pour copier (e-mail, numéro)
 * et un bouton pour agir (écrire, appeler, ouvrir). Au survol, la ligne se remplit d'encre.
 */
export function Canaux({ tone = "rouge" }: { tone?: "rouge" | "ink" }) {
  const [copie, setCopie] = useState<string | null>(null);
  const t = useT();
  const en = t.lang === "en";

  async function onCopy(c: Canal) {
    if (!c.copy) return;
    if (await copier(c.copy)) {
      setCopie(c.label);
      window.setTimeout(() => setCopie((v) => (v === c.label ? null : v)), 2200);
    }
  }

  const fill = tone === "rouge" ? "bg-ink" : "bg-rouge";
  const line = tone === "rouge" ? "border-creme/35" : "border-creme/20";

  return (
    <div>
      <p className="sr-only" aria-live="polite">
        {copie ? t(`${copie} copié dans le presse-papiers`, `${copie} copied to the clipboard`) : ""}
      </p>
      <ul className={`border-t ${line}`}>
        {canaux.map((c, i) => (
          <motion.li
            key={c.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className={`group relative overflow-hidden border-b ${line}`}
          >
            <span
              aria-hidden="true"
              className={`absolute inset-0 origin-bottom scale-y-0 ${fill} transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100 motion-reduce:transition-none`}
            />
            <div className="relative flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:gap-6 sm:py-6">
              <span className="w-28 shrink-0 text-xs font-semibold uppercase tracking-[0.14em] opacity-80">{en ? (c.label_en ?? c.label) : c.label}</span>
              <span className="display min-w-0 flex-1 break-words text-[clamp(1.6rem,4.4vw,3.75rem)] leading-[0.95] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 motion-reduce:transition-none">
                {en ? (c.value_en ?? c.value) : c.value}
              </span>
              <span className="flex shrink-0 gap-2">
                {c.copy && (
                  <button
                    type="button"
                    onClick={() => onCopy(c)}
                    className="inline-flex min-h-11 min-w-24 items-center justify-center border border-current px-4 text-xs font-semibold uppercase tracking-[0.1em] transition-colors hover:bg-creme hover:text-ink"
                  >
                    {copie === c.label ? t("Copié ✓", "Copied ✓") : t("Copier", "Copy")}
                    <span className="sr-only"> {c.label === "E-mail" ? t("l’adresse e-mail", "the e-mail address") : t("le numéro", "the number")}</span>
                  </button>
                )}
                {c.card ? (
                  <CarteLink className="inline-flex min-h-11 min-w-28 items-center justify-center bg-creme px-4 text-xs font-semibold uppercase tracking-[0.1em] text-ink transition-transform hover:-translate-y-0.5">
                    {en ? (c.action_en ?? c.action) : c.action}
                    <span className="sr-only"> {t("la carte de visite", "the business card")}</span>
                  </CarteLink>
                ) : c.install ? (
                  <InstallButton label={t("Installer", "Install")} className="inline-flex min-h-11 min-w-28 items-center justify-center bg-creme px-4 text-xs font-semibold uppercase tracking-[0.1em] text-ink transition-transform hover:-translate-y-0.5" />
                ) : (
                <a
                  href={c.label === "CV" && en ? "/CV-Junior-Samuel-KOUDJI-EN.pdf" : c.href}
                  {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  {...(c.download ? { download: true } : {})}
                  className="inline-flex min-h-11 min-w-28 items-center justify-center bg-creme px-4 text-xs font-semibold uppercase tracking-[0.1em] text-ink transition-transform hover:-translate-y-0.5"
                >
                  {en ? (c.action_en ?? c.action) : c.action}
                  <span className="sr-only">
                    {" "}
                    {c.label}
                    {c.external ? t(" (nouvel onglet)", " (new tab)") : ""}
                  </span>
                </a>
                )}
              </span>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/** Version compacte, en pied de chaque page : copier l'e-mail ou le numéro sans aller jusqu'au Contact. */
export function CanauxCompacts() {
  const [copie, setCopie] = useState<string | null>(null);
  async function onCopy(label: string, text: string) {
    if (await copier(text)) {
      setCopie(label);
      window.setTimeout(() => setCopie((v) => (v === label ? null : v)), 2200);
    }
  }
  const btn = "inline-flex min-h-11 items-center gap-2 text-creme underline-offset-4 hover:underline";
  const t = useT();
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
      <p className="sr-only" aria-live="polite">
        {copie ? t(`${copie} copié dans le presse-papiers`, `${copie} copied to the clipboard`) : ""}
      </p>
      <button type="button" className={btn} onClick={() => onCopy("E-mail", identity.email)}>
        {copie === "E-mail" ? t("E-mail copié ✓", "E-mail copied ✓") : identity.email}
        <span className="sr-only"> {t("(copier)", "(copy)")}</span>
      </button>
      <button type="button" className={btn} onClick={() => onCopy("Numéro", identity.phone)}>
        {copie === "Numéro" ? t("Numéro copié ✓", "Number copied ✓") : identity.phone}
        <span className="sr-only"> {t("(copier)", "(copy)")}</span>
      </button>
      <a className={btn} href={identity.linkedin} target="_blank" rel="noreferrer">
        LinkedIn<span className="sr-only"> {t("(nouvel onglet)", "(new tab)")}</span>
      </a>
      <a className={btn} href={identity.github} target="_blank" rel="noreferrer">
        GitHub<span className="sr-only"> {t("(nouvel onglet)", "(new tab)")}</span>
      </a>
      <CarteLink className={btn}>{t("Carte de visite (PDF)", "Business card (PDF)")}</CarteLink>
      <InstallButton className={btn} label={t("Installer l’appli", "Install the app")} />
    </div>
  );
}
