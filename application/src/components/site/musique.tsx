"use client";

import { useLang } from "@/lib/lang";

import { useEffect, useRef, useState } from "react";
import { identity } from "@/content/site";

/**
 * Musique de fond, coupée par défaut (les navigateurs interdisent le son sans geste du visiteur).
 * Un clic sur « Son » la lance en boucle à volume normal ; un second clic la coupe.
 * Le lecteur vit dans l'en-tête, qui reste monté d'une page à l'autre : la musique ne s'arrête pas en naviguant.
 * Le choix est gardé pour la session (onglet) ; il faut toujours un clic pour relancer après un rechargement.
 */
export function MusicToggle() {
  const lang = useLang();
  const audio = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false);
  const src = identity.music;

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    a.volume = 0.8;
    const sync = () => setOn(!a.paused);
    a.addEventListener("play", sync);
    a.addEventListener("pause", sync);
    return () => {
      a.removeEventListener("play", sync);
      a.removeEventListener("pause", sync);
    };
  }, []);

  if (!src) return null;

  async function toggle() {
    const a = audio.current;
    if (!a) return;
    if (a.paused) {
      try {
        await a.play();
      } catch {
        setOn(false);
      }
    } else {
      a.pause();
    }
  }

  const en = lang === "en";
  return (
    <>
      <audio ref={audio} src={src} loop preload="none" />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={on}
        className="flex min-h-11 items-center gap-2 uppercase"
        title={on ? (en ? "Mute the music" : "Couper la musique") : en ? "Play the music" : "Lancer la musique"}
      >
        <span aria-hidden="true" className="flex h-3.5 items-end gap-[2px]">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={`block w-[2px] origin-bottom bg-current ${on ? "animate-[son_0.5s_ease-in-out_infinite_alternate] motion-reduce:animate-none" : ""}`}
              style={{ height: on ? `${[100, 60, 85, 45][i]}%` : "25%", animationDelay: `${i * 0.12}s` }}
            />
          ))}
        </span>
        <span>{en ? "Sound" : "Son"}</span>
        <span className="sr-only">{on ? (en ? ": on, click to mute" : " : activé, cliquer pour couper") : en ? ": off, click to play the music" : " : coupé, cliquer pour lancer la musique"}</span>
      </button>
    </>
  );
}
