import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectPage } from "@/components/ProjectPage";
import { ogImage } from "@/components/RootShell";
import { getProject, projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const images = p.images[0] ? [p.images[0]] : [ogImage];
  return {
    title: p.name,
    description: p.summary.id,
    openGraph: { title: p.name, description: p.summary.id, images },
    twitter: { card: "summary_large_image", images },
  };
}

export default async function Page({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  return <ProjectPage project={p} lang="id" />;
}
