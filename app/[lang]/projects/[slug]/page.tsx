import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, projectSlugs } from "@/data/projects";
import { CaseStudy } from "@/components/projects/CaseStudy";
import { getDictionary, isLocale } from "@/lib/i18n";
import { localizedPageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

async function resolveParams(params: PageProps<"/[lang]/projects/[slug]">["params"]) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const project = getProject(slug, lang);
  if (!project) notFound();
  return { lang, project };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, project } = await resolveParams(params);
  const { openGraph, ...localized } = localizedPageMetadata(lang, `/projects/${project.slug}`);
  // Open Graph images need an absolute origin; they are only emitted when one is configured.
  const image = localized.metadataBase && project.heroImage;
  const images = image ? [{ url: image.src, width: image.width, height: image.height, alt: image.alt }] : undefined;
  return {
    ...localized,
    title: project.title,
    description: project.description,
    openGraph: { ...openGraph, title: `${project.title} | Juan Felipe García`, description: project.description, type: "article", images },
    twitter: { card: images ? "summary_large_image" : "summary", title: project.title, description: project.description, images },
  };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, project } = await resolveParams(params);
  return <CaseStudy project={project} locale={lang} dict={getDictionary(lang)} />;
}
