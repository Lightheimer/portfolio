"use client";

import { useEffect, useRef, useState } from "react";

const LINKS = [
  { href: "#parcours", label: "Parcours" },
  { href: "#projets", label: "Projets" },
  { href: "#portraits", label: "Portraits" },
  { href: "#contact", label: "Contact" },
];

function ParisClock() {
  const [time, setTime] = useState<string>("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Paris" });
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time ? `Paris ${time}` : "Paris"}</span>;
}

/**
 * Barre fixe en mode « difference » : lisible sur le papier, le rouge et l'encre
 * sans changer de couleur selon la section.
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = menuRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
      if (e.key === "Tab" && menuRef.current) {
        const items = Array.from(menuRef.current.querySelectorAll<HTMLElement>("a,button"));
        const i = items.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          items[items.length - 1]?.focus();
        } else if (!e.shiftKey && i === items.length - 1) {
          e.preventDefault();
          items[0]?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-creme focus:px-4 focus:py-2 focus:text-ink"
      >
        Aller au contenu
      </a>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 text-white mix-blend-difference">
        <div className="flex items-center justify-between px-5 py-4 text-[0.8125rem] font-medium uppercase tracking-[0.08em] sm:px-8">
          <a href="#haut" className="pointer-events-auto display text-2xl tracking-normal" aria-label="Retour en haut">
            S·K
          </a>
          <nav aria-label="Sections" className="pointer-events-auto hidden gap-8 md:flex">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="transition-opacity hover:opacity-60">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="pointer-events-auto flex items-center gap-5">
            <span className="hidden sm:inline">
              <ParisClock />
            </span>
            <button
              ref={buttonRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="menu-plein-ecran"
              className="min-h-11 uppercase md:hidden"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      <div
        id="menu-plein-ecran"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!open}
        className="fixed inset-0 z-[65] flex flex-col bg-ink px-6 pb-10 pt-6 text-creme"
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              buttonRef.current?.focus();
            }}
            className="min-h-11 text-[0.8125rem] font-medium uppercase tracking-[0.08em]"
          >
            Fermer
          </button>
        </div>
        <nav aria-label="Sections" className="mt-auto flex flex-col">
          {LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="display flex items-baseline gap-4 border-t border-creme/15 py-3 text-[clamp(3.5rem,16vw,6rem)]"
            >
              <span className="font-sans text-sm tracking-normal text-rouge">0{i + 1}</span>
              {l.label}
            </a>
          ))}
        </nav>
        <p className="mt-8 text-sm text-muted-on-ink">
          <ParisClock />
        </p>
      </div>
    </>
  );
}
