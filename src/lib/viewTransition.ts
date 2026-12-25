import type { CSSProperties } from "react";

import type { ProjectEntry } from "@/data/projects";
import { cn } from "@/lib/cn";

/**
 * Names an element for the View Transitions API.
 *
 * A name must be unique in the document and identical on both pages for the two
 * elements to be treated as the same thing. React's CSSProperties has no entry
 * for the property yet, so the cast is contained here instead of at each call.
 */
export function viewTransitionName(name: string): CSSProperties {
  return { viewTransitionName: name } as CSSProperties;
}

/**
 * Pairs a project's card thumbnail with its detail image.
 *
 * The class tells the stylesheet which side is the cropped one, so both
 * pictures can be held at the same scale while they cross-fade.
 */
export function projectImageTransition(
  { id, cropFrom }: Pick<ProjectEntry, "id" | "cropFrom">,
  role: "thumbnail" | "full",
): CSSProperties {
  return {
    ...viewTransitionName(`project-image-${id}`),
    viewTransitionClass: cn(
      `project-${role}`,
      cropFrom === "top" && "project-crop-top",
    ),
  } as CSSProperties;
}
