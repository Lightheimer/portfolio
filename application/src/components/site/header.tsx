"use client";

import { MusicToggle } from "@/components/site/musique";
import Link from "next/link";
import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export const NAV = [
  { href: "/developpement", label: "Développement", n: "01" },
  { href: "/image", label: "Image", n: "02" },
  { href: "/creations", label: "Créations", n: "03" },
  { href: "/parcours", label: "Parcours", n: "04" },
  { href: "/contact", label: "Contact", n: "05" },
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
 * Barre fixe en mode « difference » (lisible sur toutes les couleurs) + menu plein écran
 * (focus piégé, Échap). Sur ordinateur, le menu s'ouvre aussi : c'est une scène à part entière.
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Le menu reste affiché le temps de son animation de fermeture, puis il est retiré (hidden).
  const [shown, setShown] = useState(false);
  if (open && !shown) setShown(true);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a,button")?.focus();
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
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-creme focus:px-4 focus:py-2 focus:text-ink"
      >
        Aller au contenu
      </a>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 text-white mix-blend-difference">
        <div className="flex items-center justify-between px-5 py-4 text-[0.8125rem] font-medium uppercase tracking-[0.08em] sm:px-8">
          <Link href="/" className="pointer-events-auto display text-2xl tracking-normal" aria-label="Accueil">
            S·K
          </Link>
          <nav aria-label="Pages" className="pointer-events-auto hidden gap-7 lg:flex">
            {NAV.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={pathname === l.href ? "page" : undefined}
                className={`transition-opacity hover:opacity-60 ${pathname === l.href ? "underline decoration-2 underline-offset-[6px]" : ""}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="pointer-events-auto flex items-center gap-5">
            <MusicToggle />
            <span className="hidden sm:inline">
              <ParisClock />
            </span>
            <button
              ref={buttonRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="menu-plein-ecran"
              className="min-h-11 uppercase lg:hidden"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      <motion.div
        id="menu-plein-ecran"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        hidden={!shown}
        initial={false}
        animate={open ? { clipPath: "inset(0 0 0% 0)" } : { clipPath: "inset(0 0 100% 0)" }}
        transition={{ duration: open ? 0.75 : 0.55, ease: [0.76, 0, 0.24, 1] }}
        onAnimationComplete={() => {
          if (!open) setShown(false);
        }}
        className="fixed inset-0 z-[75] flex flex-col bg-ink px-6 pb-10 pt-6 text-creme"
      >
        {/* Rideau rouge qui passe juste avant le noir, comme entre les pages. */}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-rouge"
          initial={false}
          animate={open ? { clipPath: "inset(100% 0 0 0)" } : { clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 0.7, delay: open ? 0.15 : 0, ease: [0.76, 0, 0.24, 1] }}
        />
        <div className="relative flex items-center justify-between">
          <Link href="/" onClick={() => setOpen(false)} className="display text-2xl">
            S·K
          </Link>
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
        <nav aria-label="Pages" className="relative mt-auto flex flex-col">
          {NAV.map((l, i) => (
            <div key={l.href} className="overflow-hidden border-t border-creme/15">
            <motion.div
              initial={false}
              animate={open ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
              transition={{ duration: 0.8, delay: open ? 0.35 + i * 0.07 : 0, ease: [0.16, 1, 0.3, 1] }}
            >
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={pathname === l.href ? "page" : undefined}
              className="display group flex items-baseline gap-4 py-2 text-[clamp(3rem,13vw,6rem)] transition-colors hover:text-rouge"
            >
              <span className="font-sans text-sm tracking-normal text-rouge">{l.n}</span>
              <span className="transition-transform duration-500 group-hover:translate-x-3">{l.label}</span>
            </Link>
            </motion.div>
            </div>
          ))}
        </nav>
        <p className="relative mt-8 text-sm text-muted-on-ink">
          <ParisClock />
        </p>
      </motion.div>
    </>
  );
}
