import { Fragment } from "react";

import type { RichText as RichTextParts } from "@/i18n/types";

interface RichTextProps {
  readonly parts: RichTextParts;
  readonly tone?: "default" | "accent";
}

const emphasisClass = {
  default: "font-semibold text-ink",
  accent: "font-semibold text-orange-ink",
} as const;

/**
 * Renders a translated paragraph that carries inline emphasis or a link, so a
 * translator can move the emphasised part wherever their grammar puts it.
 */
export function RichText({ parts, tone = "default" }: RichTextProps) {
  return (
    <>
      {parts.map((part, index) => {
        if (typeof part === "string") {
          return <Fragment key={index}>{part}</Fragment>;
        }
        if ("emphasis" in part) {
          return (
            <strong key={index} className={emphasisClass[tone]}>
              {part.emphasis}
            </strong>
          );
        }
        return (
          <a
            key={index}
            href={part.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ink underline decoration-orange decoration-2 underline-offset-4 transition-[text-decoration-thickness] duration-150 hover:decoration-4"
          >
            {part.link}
          </a>
        );
      })}
    </>
  );
}
