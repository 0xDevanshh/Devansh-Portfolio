import Link from "next/link";
import { ArrowRight, Code, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ProjectCover from "@/components/projects/ProjectCover";
import type { Project } from "@/content/types";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="h-full break-inside-avoid pt-0">
      <ProjectCover project={project} caption={project.heroMetric} className="rounded-none" />
      <CardHeader>
        <CardTitle>
          <h3>{project.title}</h3>
        </CardTitle>
        <CardDescription>{project.summary}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        <ul className="ml-5 list-disc space-y-1 text-sm text-muted-foreground">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <ul className="mt-auto flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.tech.map((tech) => (
            <li key={tech}>
              <Badge variant="secondary">{tech}</Badge>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2 print:hidden">
        <Button asChild size="sm">
          <Link href={`/projects/${project.slug}`}>
            Read case study
            <ArrowRight aria-hidden />
          </Link>
        </Button>
        {project.links.live && (
          <Button asChild size="sm" variant="ghost">
            <a href={project.links.live} target="_blank" rel="noreferrer">
              <ExternalLink aria-hidden />
              Live
            </a>
          </Button>
        )}
        {project.links.github && (
          <Button asChild size="sm" variant="ghost">
            <a href={project.links.github} target="_blank" rel="noreferrer">
              <Code aria-hidden />
              Code
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
