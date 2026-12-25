import Image from "next/image";

import { RichText } from "@/components/ui/RichText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";
import { useReveal } from "@/hooks/useReveal";
import { useTranslation } from "@/i18n/LocaleProvider";

export function About() {
  const t = useTranslation();
  const revealRef = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={revealRef}
      aria-labelledby="about-heading"
      className="relative py-16 md:py-[6.5rem]"
    >
      <SectionHeading id="about-heading" index="01" title={t.about.heading} />

      <div className="grid grid-cols-1 items-start gap-x-[4.5rem] gap-y-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div data-reveal-step className="overflow-clip rounded-frame">
          <Image
            src="/images/profile-portrait.webp"
            alt={t.meta.portraitAlt(siteConfig.name)}
            width={864}
            height={864}
            sizes="(min-width: 861px) 440px, 100vw"
            data-drift
            className="h-auto w-full"
          />
        </div>

        <div
          data-reveal-step
          className="grid max-w-prose gap-[1.375rem] text-prose text-ink-soft"
        >
          {t.about.paragraphs.map((paragraph, index) => (
            <p key={index}>
              <RichText parts={paragraph} />
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
