import { HomePage, pageMeta } from "@/components/pages/pages";

export const metadata = pageMeta(
  "fr",
  "/",
  { description: "Développeur full-stack entre Paris et Lomé, aussi devant l'objectif et derrière un roman." },
  { description: "Full-stack developer between Paris and Lomé, also in front of the camera and behind a novel." },
);

export default function Page() {
  return <HomePage lang="fr" />;
}
