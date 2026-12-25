import { useRef, useState, type KeyboardEvent } from "react";

import { MoreLink } from "@/components/ui/MoreLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TagList } from "@/components/ui/Tag";
import { experienceData } from "@/data/experience";
import { siteConfig } from "@/data/site";
import { useReveal } from "@/hooks/useReveal";
import { localeConfig } from "@/i18n";
import { useLocale, useTranslation } from "@/i18n/LocaleProvider";
import { cn } from "@/lib/cn";
import { formatDuration } from "@/lib/duration";
import { formatPeriod } from "@/lib/period";

const TICKS_PER_STATION = 10;
const TICK_COUNT = experienceData.length * TICKS_PER_STATION;

/** Minor ticks only: each station's centre tick belongs to its own tab. */
const MINOR_TICKS = Array.from(
  { length: TICK_COUNT - 1 },
  (_, index) => index + 1,
).filter((tick) => tick % TICKS_PER_STATION !== TICKS_PER_STATION / 2);

/** Moves focus and selection with the arrow keys, per the WAI-ARIA tabs pattern. */
function nextIndexForKey(
  key: string,
  current: number,
  total: number,
): number | undefined {
  switch (key) {
    case "ArrowRight":
      return (current + 1) % total;
    case "ArrowLeft":
      return (current - 1 + total) % total;
    case "Home":
      return 0;
    case "End":
      return total - 1;
    default:
      return undefined;
  }
}

export function Experience() {
  const t = useTranslation();
  const { locale } = useLocale();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const revealRef = useReveal<HTMLElement>();

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const next = nextIndexForKey(
      event.key,
      selectedIndex,
      experienceData.length,
    );
    if (next === undefined) return;

    event.preventDefault();
    setSelectedIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      id="experience"
      ref={revealRef}
      aria-labelledby="experience-heading"
      className="relative py-16 md:py-[6.5rem]"
    >
      <SectionHeading
        id="experience-heading"
        index="02"
        title={t.experience.heading}
      />

      <div className="relative h-28 overflow-hidden rounded-frame bg-ink">
        <div aria-hidden>
          {MINOR_TICKS.map((tick) => (
            <i
              key={tick}
              style={{ left: `${(tick / TICK_COUNT) * 100}%` }}
              className="absolute bottom-[1.125rem] h-3 w-px bg-[#8B8982]"
            />
          ))}
        </div>

        <div
          role="tablist"
          aria-label={t.experience.companiesLabel}
          className="grid h-full auto-cols-fr grid-flow-col"
        >
          {experienceData.map((experience, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={experience.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`tab-${experience.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${experience.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedIndex(index)}
                onKeyDown={onKeyDown}
                className={cn(
                  "relative min-w-0 pb-[2.125rem] text-prose font-medium transition-colors duration-[180ms] hover:text-white focus-visible:-outline-offset-[6px] focus-visible:outline-orange active:text-orange max-sm:text-chip max-sm:tracking-[-0.01em]",
                  "after:absolute after:bottom-[1.125rem] after:left-1/2 after:h-6 after:w-px after:bg-paper after:content-['']",
                  isSelected ? "text-white" : "text-[#B9B7AF]",
                )}
              >
                {experience.company}
              </button>
            );
          })}
        </div>

        <span
          aria-hidden
          data-reveal-step="needle"
          style={{
            transform: `translateX(${((selectedIndex + 0.5) / experienceData.length) * 100}%)`,
          }}
          className="pointer-events-none absolute inset-0 before:absolute before:-left-px before:bottom-0 before:h-[3.25rem] before:w-[3px] before:bg-orange before:content-['']"
        />
      </div>

      {experienceData.map((experience, index) => {
        const copy = t.content.experience[experience.id];
        return (
          <div
            key={experience.id}
            role="tabpanel"
            id={`panel-${experience.id}`}
            aria-labelledby={`tab-${experience.id}`}
            tabIndex={0}
            hidden={index !== selectedIndex}
            className="animate-appear pt-11"
          >
            <div className="grid grid-cols-1 gap-x-14 gap-y-8 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
              <div>
                <h3 className="text-role font-semibold">
                  {copy.role}{" "}
                  <span className="font-light">· {experience.company}</span>
                </h3>

                <p className="mt-2.5 text-small text-ink-muted">
                  {t.experience.employmentType[experience.employmentType]}
                  <br />
                  {formatPeriod(
                    experience.startedAt,
                    experience.endedAt,
                    localeConfig[locale].intlLocale,
                    t.experience.present,
                  )}{" "}
                  ·{" "}
                  {formatDuration(
                    experience.startedAt,
                    experience.endedAt,
                    t.experience.duration,
                  )}
                </p>

                <div className="mt-[1.625rem]">
                  <TagList
                    items={experience.technologies}
                    label={t.experience.technologiesAt(experience.company)}
                  />
                </div>
              </div>

              <ul>
                {copy.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="mb-4 border-b border-well pb-4 text-ink-soft"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}

      <div className="mt-7">
        <MoreLink href={siteConfig.resumeUrl} label={t.experience.viewResume} />
      </div>
    </section>
  );
}
