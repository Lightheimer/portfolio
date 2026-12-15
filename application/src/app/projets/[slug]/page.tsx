import { ProjectRoute, projectMetadata, projectParams } from "@/components/projet/project-route";

export const generateStaticParams = projectParams;
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return projectMetadata(slug, "fr");
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProjectRoute slug={slug} lang="fr" />;
}
