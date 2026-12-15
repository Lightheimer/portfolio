import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { contentFor } from "@/content/i18n-content";
import { getStory, stories } from "@/content/stories";
import { ProjectStory } from "@/components/projet/project-story";
import type { Lang } from "@/lib/i18n";

/** Pages projet partagées entre /projets/[slug] et /en/projets/[slug]. */
export const projectParams = () => stories.map((s) => ({ slug: s.slug }));

export function projectMetadata(slug: string, lang: Lang): Metadata {
  const story = getStory(slug);
  const project = contentFor(lang).projects.find((p) => p.slug === slug);
  if (!story || !project) return {};
  const title = `${project.title} · ${lang === "fr" ? "Projet" : "Project"}`;
  return {
    title,
    description: story.hook[lang],
    alternates: { languages: { fr: `/projets/${slug}`, en: `/en/projets/${slug}` } },
    openGraph: { title, description: story.hook[lang], images: [story.shots[0].src] },
  };
}

export function ProjectRoute({ slug, lang }: { slug: string; lang: Lang }) {
  const story = getStory(slug);
  const projects = contentFor(lang).projects;
  const index = projects.findIndex((p) => p.slug === slug);
  if (!story || index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return <ProjectStory story={story} project={project} next={next} lang={lang} index={index} total={projects.length} />;
}
