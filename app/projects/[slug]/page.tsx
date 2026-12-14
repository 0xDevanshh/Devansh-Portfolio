import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Code, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ProjectCover from "@/components/projects/ProjectCover";
import { Separator } from "@/components/ui/separator";
import {
  getProjectBySlug,
  getProjectCaseStudy,
  getProjects,
} from "@/lib/content";

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/projects/${project.slug}`,
      type: "article",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const CaseStudy = await getProjectCaseStudy(slug);
  if (!project || !CaseStudy) notFound();

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-5 py-10 sm:px-8 sm:py-16">
      <nav className="print:hidden">
        <Button asChild variant="ghost" size="sm" className="-ml-2.5">
          <Link href="/resume">
            <ArrowLeft aria-hidden />
            Back
          </Link>
        </Button>
      </nav>

      <main className="flex flex-col gap-8">
        <header className="flex flex-col gap-4">
          <ProjectCover project={project} priority className="mb-2" />
          <p className="text-sm text-muted-foreground">
            {project.year} · {project.role}
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            {project.title}
          </h1>
          <p className="text-lg leading-8 text-muted-foreground">
            {project.summary}
          </p>
          <div className="my-2 flex flex-col gap-1">
            <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
              Headline result
            </p>
            <p className="text-5xl font-semibold tracking-tight tabular-nums">
              {project.heroMetric}
            </p>
          </div>
          <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
            {project.tech.map((tech) => (
              <li key={tech}>
                <Badge variant="secondary">{tech}</Badge>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2 print:hidden">
            {project.links.live && (
              <Button asChild size="sm">
                <a href={project.links.live} target="_blank" rel="noreferrer">
                  <ExternalLink aria-hidden />
                  Live
                </a>
              </Button>
            )}
            {project.links.github && (
              <Button asChild size="sm" variant="outline">
                <a href={project.links.github} target="_blank" rel="noreferrer">
                  <Code aria-hidden />
                  GitHub
                </a>
              </Button>
            )}
          </div>
        </header>

        <Separator />

        <article>
          <CaseStudy />
        </article>
      </main>
    </div>
  );
}
