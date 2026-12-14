"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { portraits } from "@/content/site";
import { TornEdge } from "./torn-edge";

/**
 * « Hors écran » : la galerie de portraits, sobre. Une seule ligne d'information,
 * pas de mensurations ; clic = grande image (Échap, flèches, focus rendu au bouton).
 */
export function Portraits() {
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const close = useCallback(() => {
    const i = open;
    setOpen(null);
    dialogRef.current?.close();
    if (i !== null) triggerRefs.current[i]?.focus();
  }, [open]);

  const show = (i: number) => {
    setOpen(i);
    dialogRef.current?.showModal();
  };

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setOpen((v) => (v === null ? v : (v + 1) % portraits.length));
      if (e.key === "ArrowLeft") setOpen((v) => (v === null ? v : (v - 1 + portraits.length) % portraits.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = open === null ? null : portraits[open];

  return (
    <section id="portraits" aria-labelledby="portraits-titre" className="relative bg-paper px-5 pb-24 pt-24 sm:px-8 sm:pt-32">
      <TornEdge color="#ece6da" />
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="portraits-titre" className="display text-[clamp(4.5rem,17vw,17rem)]">
          Hors écran
        </h2>
        <p className="mb-4 max-w-xs text-sm uppercase tracking-[0.08em] text-muted">
          1,90 m · Paris ·{" "}
          <a href="#contact" className="underline decoration-rouge decoration-2 underline-offset-4">
            ouvert aux collaborations mode et image
          </a>
        </p>
      </div>

      <ul className="mt-10 columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
        {portraits.map((p, i) => (
          <li key={p.src} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              ref={(el) => {
                triggerRefs.current[i] = el;
              }}
              type="button"
              onClick={() => show(i)}
              className="group block w-full overflow-hidden"
              aria-label={`Agrandir : ${p.alt}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                width={p.w}
                height={p.h}
                sizes="(max-width: 768px) 48vw, (max-width: 1024px) 32vw, 24vw"
                className="h-auto w-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
        aria-label={current?.alt ?? "Portrait"}
        className="m-auto max-h-[100svh] max-w-[100vw] bg-transparent p-0 backdrop:bg-ink/90"
      >
        {current && (
          <div className="relative flex max-h-[100svh] flex-col items-center gap-3 p-4">
            <Image
              src={current.src}
              alt={current.alt}
              width={current.w}
              height={current.h}
              sizes="90vw"
              className="h-auto max-h-[82svh] w-auto max-w-[92vw] object-contain"
            />
            <div className="flex items-center gap-2 text-creme">
              <button type="button" onClick={() => setOpen((open! - 1 + portraits.length) % portraits.length)} className="min-h-11 min-w-11 px-3 text-sm uppercase">
                Précédente
              </button>
              <span className="text-sm tabular-nums">
                {open! + 1} / {portraits.length}
              </span>
              <button type="button" onClick={() => setOpen((open! + 1) % portraits.length)} className="min-h-11 min-w-11 px-3 text-sm uppercase">
                Suivante
              </button>
              <button type="button" onClick={close} className="ml-4 min-h-11 bg-creme px-4 text-sm font-semibold uppercase text-ink" autoFocus>
                Fermer
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
