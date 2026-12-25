import { MoreLink } from "@/components/ui/MoreLink";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectItems } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { useReveal } from "@/hooks/useReveal";
import { useTranslation } from "@/i18n/LocaleProvider";

/** Two full rows of three. The rest stay reachable at `/projects/<id>`. */
const HIGHLIGHT_COUNT = 6;

export function Projects() {
  const t = useTranslation();
  const revealRef = useReveal<HTMLElement>();
  const highlights = projectItems.slice(0, HIGHLIGHT_COUNT);

  return (
    <section
      id="projects"
      ref={revealRef}
      aria-labelledby="projects-heading"
      className="relative py-16 md:py-[6.5rem]"
    >
      <SectionHeading
        id="projects-heading"
        index="03"
        title={t.projects.heading}
      />

      {highlights.length === 0 ? (
        <p>{t.projects.empty}</p>
      ) : (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((project) => (
            <li key={project.id} data-reveal-step className="group">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      )}

      <div className="mt-9">
        <MoreLink href={siteConfig.moreProjectsUrl} label={t.projects.seeMore} />
      </div>
    </section>
  );
}
