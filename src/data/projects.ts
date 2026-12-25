import type { Project } from "@/types";

/**
 * Selected work — structure only. Summaries, contributions, roles, years, and
 * the detail-page prose are translatable and live in `src/i18n/<locale>.ts`
 * under `content.projects`, keyed by the ids below.
 *
 * `url` is omitted where the product is not publicly viewable.
 *
 * Order matters: the landing page highlights the first `HIGHLIGHT_COUNT`
 * entries (see `sections/Projects`). Every entry keeps its own detail page.
 */
const entries = [
  {
    id: "artemis",
    name: "Artemis AI Studio",
    image: {
      src: "/images/artemis_brand.webp",
      width: 3500,
      height: 2000,
    },
    gallery: [
      [
        {
          src: "/images/artemis_brand_icon.webp",
          width: 1500,
          height: 1500,
        },
        {
          src: "/images/artemis_brand_wordmark.webp",
          width: 2625,
          height: 1500,
        },
      ],
      [
        {
          src: "/images/artemis_login.webp",
          width: 2560,
          height: 1357,
        },
      ],
      [
        {
          src: "/images/artemis_studio.webp",
          width: 1600,
          height: 846,
        },
      ],
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    // Self-hosted, frontend-only — not publicly deployed, so no `url`.
  },
  {
    id: "next_pmt_cmt",
    name: "XLSmart Next PMT/CMT",
    image: {
      src: "/images/next-pmt-cmt-v2.webp",
      width: 3588,
      height: 1778,
    },
    technologies: ["Next.js", "Zustand", "Recharts", "Leaflet"],
    company: "Huawei",
  },
  {
    id: "xl-axiata",
    name: "XLSmart PMT/CMT",
    image: {
      src: "/images/ui-pmt-cmt.webp",
      width: 13882,
      height: 7246,
    },
    technologies: ["React", "Material UI", "FusionCharts", "Leaflet"],
    company: "Huawei",
  },
  {
    id: "ourinvitation",
    name: "Ourinvitation.id",
    image: {
      src: "/images/ourinvitation.webp",
      width: 1440,
      height: 1033,
    },
    technologies: ["React", "Next.js", "Tailwind CSS", "SCSS"],
    url: "https://ourinvitation.id",
    cropFrom: "top",
  },
  {
    id: "bpdlh",
    name: "BPDLH Management System",
    image: {
      src: "/images/bpdlh.webp",
      width: 1440,
      height: 1024,
    },
    technologies: ["React", "Identity Server", "React Hook Form", "Redux"],
    company: "STARA",
    // Internal government system, so no `url`.
  },
  {
    id: "mybki",
    name: "myBKI",
    image: {
      src: "/images/bki.webp",
      width: 1600,
      height: 1034,
    },
    technologies: ["React", "Formik"],
    company: "Qtasnim",
  },
  {
    id: "masukbersama",
    name: "MasukBersama",
    image: {
      src: "/images/masukbersama_exam.webp",
      width: 1286,
      height: 832,
    },
    gallery: [
      [
        {
          src: "/images/masukbersama_landingpage.webp",
          width: 1440,
          height: 1034,
        },
      ],
    ],
    technologies: ["Next.js", "Tailwind CSS", "Figma"],
    url: "https://masukbersama.vercel.app",
    company: "Sama",
  },
  {
    id: "mubarokulhuda",
    name: "SPP Mubarokulhuda",
    image: {
      src: "/images/mubarokulhuda.webp",
      width: 1600,
      height: 1034,
    },
    technologies: ["React", "Figma"],
    company: "Self Employed",
  },
] as const satisfies readonly Project[];

/**
 * Ids that every dictionary must carry copy for. Derived rather than declared:
 * adding a project here turns every incomplete translation into a type error.
 */
export type ProjectId = (typeof entries)[number]["id"];

export type ProjectEntry = Project & { readonly id: ProjectId };

/**
 * Re-typed to the `Project` shape so optional fields stay addressable, while
 * `id` keeps its literal type — that is what lets a copy lookup be checked.
 */
export const projectItems: readonly ProjectEntry[] = entries;

/** Lookup by route param. */
export function findProject(id: string): ProjectEntry | undefined {
  return projectItems.find((project) => project.id === id);
}

/** Neighbours for the previous/next footer, wrapping at both ends. */
export function getAdjacentProjects(id: string): {
  previous: ProjectEntry;
  next: ProjectEntry;
} | null {
  const index = projectItems.findIndex((project) => project.id === id);
  if (index === -1 || projectItems.length < 2) return null;

  const previous =
    projectItems[(index - 1 + projectItems.length) % projectItems.length];
  const next = projectItems[(index + 1) % projectItems.length];
  if (!previous || !next) return null;

  return { previous, next };
}
