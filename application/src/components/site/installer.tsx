"use client";

import { useT } from "@/lib/lang";

import { useEffect, useState, useSyncExternalStore } from "react";

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };

// L'événement « beforeinstallprompt » peut arriver avant que le bouton soit affiché : on l'écoute dès le
// chargement du module et on le garde pour le moment où le visiteur clique.
let deferred: InstallEvent | null = null;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e as InstallEvent;
    notify();
  });
  window.addEventListener("appinstalled", () => {
    deferred = null;
    notify();
  });
}
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

function useStandalone() {
  const [standalone, setStandalone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(display-mode: standalone)");
    const update = () =>
      setStandalone(mq.matches || (navigator as Navigator & { standalone?: boolean }).standalone === true);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return standalone;
}

const isIos = () => typeof navigator !== "undefined" && /iphone|ipad|ipod/i.test(navigator.userAgent);

/**
 * « Installer » : sur Android et sur ordinateur (Chrome, Edge), ouvre la fenêtre d'installation du navigateur ;
 * sur iPhone, où elle n'existe pas, explique le geste (Partager, puis « Sur l'écran d'accueil »).
 * Masqué quand le site est déjà ouvert comme application.
 */
export function InstallButton({ className = "", label = "Installer" }: { className?: string; label?: string }) {
  const prompt = useSyncExternalStore(subscribe, () => deferred, () => null);
  const standalone = useStandalone();
  const [help, setHelp] = useState(false);
  const t = useT();

  if (standalone) return null;

  async function onClick() {
    if (prompt) {
      await prompt.prompt();
      await prompt.userChoice.catch(() => undefined);
      deferred = null;
      notify();
      return;
    }
    setHelp(true);
    window.setTimeout(() => setHelp(false), 9000);
  }

  return (
    <span className="relative flex">
      <button type="button" onClick={onClick} className={className} aria-expanded={prompt ? undefined : help}>
        {label}
        <span className="sr-only"> {t("le portfolio sur cet appareil", "the portfolio on this device")}</span>
      </button>
      {help && (
        <span
          role="status"
          className="fixed inset-x-4 bottom-4 z-[80] mx-auto max-w-sm bg-ink p-4 text-left text-base normal-case leading-snug tracking-normal text-creme shadow-[8px_8px_0_#d2231b]"
        >
          {isIos()
            ? t("Sur iPhone : touchez le bouton Partager de Safari, puis « Sur l’écran d’accueil ».", "On iPhone: tap Safari’s Share button, then “Add to Home Screen”.")
            : t("Dans le menu du navigateur, choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil ».", "In your browser menu, choose “Install app” or “Add to Home screen”.")}
          <button type="button" onClick={() => setHelp(false)} className="mt-3 block text-sm font-semibold uppercase tracking-[0.1em] text-rouge">
            {t("Compris", "Got it")}
          </button>
        </span>
      )}
    </span>
  );
}
