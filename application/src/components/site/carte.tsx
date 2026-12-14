"use client";

import { identity } from "@/content/site";

const KEY = "sk-carte";

/** Prochaine carte : une photo différente à chaque téléchargement (rotation gardée dans le navigateur). */
function prochaine(): string {
  let i = 0;
  try {
    i = (Number(localStorage.getItem(KEY) ?? -1) + 1) % identity.cards.length;
    localStorage.setItem(KEY, String(i));
  } catch {
    i = Math.floor(Math.random() * identity.cards.length);
  }
  return identity.cards[i];
}

/** Lien « carte de visite » : le fichier change à chaque clic (le href est mis à jour juste avant le téléchargement). */
export function CarteLink({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <a
      href={identity.card}
      download="carte-de-visite-junior-samuel-koudji.pdf"
      onClick={(e) => {
        e.currentTarget.href = prochaine();
      }}
      className={className}
    >
      {children}
    </a>
  );
}
