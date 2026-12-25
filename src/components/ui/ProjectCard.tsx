import Link from "next/link";

import { ArrowDisc } from "@/components/ui/ArrowDisc";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { TagList } from "@/components/ui/Tag";
import type { ProjectEntry } from "@/data/projects";
import { useTranslation } from "@/i18n/LocaleProvider";
import { cn } from "@/lib/cn";
import { projectImageTransition } from "@/lib/viewTransition";

interface ProjectCardProps {
  readonly project: ProjectEntry;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const t = useTranslation();
  const copy = t.content.projects[project.id];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden bg-panel shadow-card transition-[transform,box-shadow] duration-[250ms] ease-settle hover:-translate-y-1 hover:shadow-card-lift active:translate-y-0 active:shadow-tile">
      <div
        style={projectImageTransition(project.id)}
        className="relative aspect-[16/10] overflow-hidden"
      >
        <ImageWithFallback
          src={project.image.src}
          alt={t.meta.interfaceAlt(project.name)}
          sizes="(min-width: 1001px) 360px, (min-width: 681px) 50vw, 100vw"
          className={cn(
            "transition-transform duration-500 ease-settle group-hover:scale-[1.035]",
            project.cropFrom === "top" && "object-top",
          )}
        />
      </div>

      <div className="flex flex-1 flex-col px-6 pb-[1.375rem] pt-6 text-small leading-[1.55]">
        <h3 className="text-title font-semibold">
          <Link
            href={`/projects/${project.id}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:-outline-offset-[3px] focus-visible:after:outline-ink"
          >
            {project.name}
          </Link>
        </h3>

        <p className="mt-3 text-ink-muted">{copy.summary}</p>
        <p className="mt-3">{copy.contribution}</p>

        <div className="mt-auto pt-6">
          <TagList
            items={project.technologies}
            label={t.projects.technologiesIn(project.name)}
          />
        </div>

        <div
          aria-hidden
          className="mt-[1.375rem] flex items-center justify-between border-t border-line-soft pt-4 font-semibold"
        >
          {t.projects.viewProject}
          <ArrowDisc className="group-hover:bg-orange group-hover:text-ink" />
        </div>
      </div>
    </article>
  );
}
