import type {
  GetStaticPaths,
  GetStaticProps,
  InferGetStaticPropsType,
} from "next";
import Head from "next/head";
import Link from "next/link";

import { useState } from "react";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ArrowDisc } from "@/components/ui/ArrowDisc";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { LocaleFade } from "@/components/ui/LocaleFade";
import { SkipLink } from "@/components/ui/SkipLink";
import { TagList } from "@/components/ui/Tag";
import {
  findProject,
  getAdjacentProjects,
  projectItems,
  type ProjectEntry,
} from "@/data/projects";
import { siteConfig } from "@/data/site";
import { useReveal } from "@/hooks/useReveal";
import { projectCopy } from "@/i18n";
import { useTranslation } from "@/i18n/LocaleProvider";
import { cn } from "@/lib/cn";
import { buildProjectSchema } from "@/lib/schema";
import { isSafeExternalUrl } from "@/lib/url";
import { projectImageTransition } from "@/lib/viewTransition";

type ProjectLink = Pick<ProjectEntry, "id" | "name">;

interface ProjectPageProps {
  readonly project: ProjectEntry;
  readonly previous: ProjectLink | null;
  readonly next: ProjectLink | null;
}

const crumbClass =
  "flex min-h-[2.75rem] items-center text-ink transition-opacity duration-150 hover:opacity-[0.65]";

export const getStaticPaths: GetStaticPaths = () => ({
  paths: projectItems.map((project) => ({ params: { id: project.id } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<ProjectPageProps> = ({
  params,
}) => {
  const id = typeof params?.id === "string" ? params.id : undefined;
  const project = id ? findProject(id) : undefined;
  if (!project || !id) return { notFound: true };

  const adjacent = getAdjacentProjects(id);

  return {
    props: {
      project,
      previous: adjacent
        ? { id: adjacent.previous.id, name: adjacent.previous.name }
        : null,
      next: adjacent ? { id: adjacent.next.id, name: adjacent.next.name } : null,
    },
  };
};

function DetailSection({
  title,
  body,
  defaultOpen = false,
}: {
  readonly title: string;
  readonly body: string;
  readonly defaultOpen?: boolean;
}) {
  return (
    <details open={defaultOpen} className="group/detail border-b border-line">
      <summary className="group flex min-h-[4.25rem] cursor-pointer list-none items-center justify-between gap-4 text-title font-semibold [&::-webkit-details-marker]:hidden">
        {title}
        <ArrowDisc
          direction="up"
          className="rotate-180 group-open/detail:rotate-0"
        />
      </summary>
      <p className="max-w-prose pb-7 pt-1 text-prose text-ink-soft">{body}</p>
    </details>
  );
}

function PagerLink({
  project,
  label,
  className,
}: {
  readonly project: ProjectLink;
  readonly label: string;
  readonly className?: string;
}) {
  return (
    <div data-reveal-step>
      <Link
        href={`/projects/${project.id}`}
        className={cn(
          "pressable block rounded-frame bg-panel px-7 py-6 text-title font-semibold leading-[1.6] shadow-tile",
          className,
        )}
      >
        <span className="block text-small font-normal tracking-normal text-ink-muted">
          {label}
        </span>
        {project.name}
      </Link>
    </div>
  );
}

export default function ProjectDetailPage({
  project,
  previous,
  next,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const t = useTranslation();
  const copy = projectCopy(t, project.id);
  const revealRef = useReveal<HTMLElement>();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const rows = [[project.image], ...(project.gallery ?? [])];
  const images = rows.flat();
  const lightboxImages = images.map(({ src }, index) => ({
    src,
    alt: t.projectDetail.screenshotAlt(project.name, index + 1),
  }));
  const hasLiveUrl = isSafeExternalUrl(project.url);
  const attribution = [project.company, copy.role].filter(Boolean).join(" · ");

  // The full name rides on every page so the whole site reinforces one query.
  const pageTitle = `${project.name} | ${siteConfig.name}`;
  const pageUrl = `${siteConfig.url}/projects/${project.id}`;
  const ogImage = `${siteConfig.url}${project.image.src}`;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={copy.summary} />
        <meta name="author" content={siteConfig.name} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={copy.summary} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:site_name" content={siteConfig.name} />
        <meta property="og:image" content={ogImage} />
        <meta
          property="og:image:alt"
          content={t.meta.interfaceAlt(project.name)}
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={copy.summary} />
        <meta name="twitter:image" content={ogImage} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildProjectSchema(project, t)),
          }}
        />
      </Head>

      <SkipLink />

      <Navbar activeSection={undefined} />

      <LocaleFade>
        <main
          id="main"
          ref={revealRef}
          className="wrap pb-[6.5rem] pt-12"
        >
          <nav
            aria-label={t.projectDetail.breadcrumbLabel}
            className="mb-7 flex flex-wrap items-center gap-x-3 text-small text-ink-muted"
          >
            <Link href="/" className={crumbClass}>
              {t.projectDetail.home}
            </Link>
            <span aria-hidden>/</span>
            <Link href="/#projects" className={crumbClass}>
              {t.projectDetail.projects}
            </Link>
            <span aria-hidden>/</span>
            <span aria-current="page" className="font-semibold text-ink">
              {project.name}
            </span>
          </nav>

          <div className="grid grid-cols-1 items-start gap-x-14 gap-y-12 md:grid-cols-[minmax(0,1fr)_minmax(0,372px)]">
            <div>
              <div className="grid gap-4">
                {rows.map((row, rowIndex) => (
                  <div
                    key={row[0]?.src}
                    data-reveal-step
                    style={{
                      gridTemplateColumns: row
                        .map(({ width, height }) => `minmax(0, ${width / height}fr)`)
                        .join(" "),
                    }}
                    className="grid gap-4"
                  >
                    {row.map((image) => {
                      const index = images.indexOf(image);
                      return (
                        <button
                          key={image.src}
                          type="button"
                          onClick={() => setLightboxIndex(index)}
                          style={{
                            aspectRatio: `${image.width} / ${image.height}`,
                            ...(index === 0 && projectImageTransition(project, "full")),
                          }}
                          className="relative cursor-zoom-in overflow-hidden rounded-frame"
                        >
                          <ImageWithFallback
                            src={image.src}
                            alt={t.projectDetail.screenshotAlt(
                              project.name,
                              index + 1,
                            )}
                            sizes={
                              row.length > 1
                                ? "(min-width: 861px) 440px, 60vw"
                                : "(min-width: 861px) 692px, 100vw"
                            }
                            priority={rowIndex === 0}
                          />
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>

              <div className="mt-12 border-t border-line">
                {copy.problem && (
                  <DetailSection
                    title={t.projectDetail.problem}
                    body={copy.problem}
                    defaultOpen
                  />
                )}
                <DetailSection
                  title={t.projectDetail.contribution}
                  body={copy.contribution}
                  defaultOpen={!copy.problem}
                />
                {copy.outcome && (
                  <DetailSection
                    title={t.projectDetail.outcome}
                    body={copy.outcome}
                  />
                )}
              </div>
            </div>

            {/* The height cap keeps the buttons reachable on short viewports. */}
            <aside className="rounded-panel bg-panel p-8 shadow-raised max-[380px]:p-6 md:sticky md:top-[6.25rem] md:max-h-[calc(100vh-7.5rem)] md:overflow-y-auto">
              {attribution && (
                <p className="text-small text-ink-muted">{attribution}</p>
              )}

              <h1 className="mt-2 text-balance text-project font-medium max-[380px]:text-[2rem]">
                {project.name}
              </h1>

              {copy.year && (
                <p className="mt-3 text-small text-ink-muted">{copy.year}</p>
              )}

              <p className="mt-[1.375rem] text-ink-soft">{copy.summary}</p>

              <h2 className="mb-3 mt-7 border-t border-line-soft pt-[1.375rem] text-small font-semibold">
                {t.projectDetail.builtWith}
              </h2>
              <TagList
                items={project.technologies}
                label={t.projects.technologiesIn(project.name)}
              />

              {hasLiveUrl ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="key key-on pressable mt-8 w-full"
                >
                  {t.projectDetail.visitLiveSite}
                  <span className="sr-only">{t.a11y.opensInNewTab}</span>
                </a>
              ) : (
                <p className="mt-8 flex min-h-[3.25rem] items-center justify-center rounded-pill bg-[#DDDBD4] px-6 text-center text-small text-ink-muted shadow-recess">
                  {t.projectDetail.notPubliclyAvailable}
                </p>
              )}

              <Link
                href="/#projects"
                className={cn("key pressable mt-3 w-full", !hasLiveUrl && "key-on")}
              >
                {t.projectDetail.allProjects}
              </Link>
            </aside>
          </div>

          {(previous || next) && (
            <nav
              aria-label={t.projectDetail.moreProjects}
              className="mt-[5.5rem] grid gap-4 md:grid-cols-2"
            >
              {previous && (
                <PagerLink
                  project={previous}
                  label={t.projectDetail.previous}
                />
              )}
              {next && (
                <PagerLink
                  project={next}
                  label={t.projectDetail.next}
                  className="text-right"
                />
              )}
            </nav>
          )}
        </main>

        <Footer />
      </LocaleFade>

      {lightboxIndex !== null && (
        <ImageLightbox
          images={lightboxImages}
          index={lightboxIndex}
          onIndexChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
