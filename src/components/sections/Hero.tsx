import { useEffect, useState } from "react";

import { RichText } from "@/components/ui/RichText";
import { KnobFace, knobClass, TunerScale } from "@/components/ui/Tuner";
import { huaweiStartedAt } from "@/data/experience";
import { heroGreetings, siteConfig } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useTranslation } from "@/i18n/LocaleProvider";
import { yearsSince } from "@/lib/duration";

const GREETING_INTERVAL_MS = 2800;

export function Hero() {
  const t = useTranslation();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [turn, setTurn] = useState(0);

  const greetings = [t.hero.greeting, ...heroGreetings];
  const greetingIndex = turn % greetings.length;
  const tuneNext = () => setTurn((current) => current + 1);

  // Keyed on `turn`, so turning the knob by hand restarts the wait.
  useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = window.setTimeout(tuneNext, GREETING_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion, turn]);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="grid grid-cols-1 items-center gap-x-[4.5rem] gap-y-14 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,400px)] md:pb-[6.5rem] md:pt-[5.5rem]"
    >
      <div>
        <p className="mb-[1.125rem] animate-rise text-lead text-ink-muted">
          <strong
            key={turn}
            aria-hidden
            className="inline-block animate-tune-in font-semibold text-ink"
          >
            {greetings[greetingIndex]}
          </strong>
          <span className="sr-only">{t.hero.greeting}</span>
          {t.hero.introSuffix}
        </p>

        <h1
          id="hero-heading"
          className="animate-rise text-balance text-display font-medium [animation-delay:60ms]"
        >
          {siteConfig.name}
        </h1>

        <p className="mt-[1.375rem] animate-rise text-tagline font-light [animation-delay:120ms]">
          {t.hero.roleLine}
        </p>

        <p className="mt-7 max-w-[60ch] animate-rise text-ink-mid [animation-delay:180ms]">
          <RichText
            parts={t.hero.bio(yearsSince(huaweiStartedAt))}
            tone="accent"
          />
        </p>

        <div className="mt-10 flex animate-rise flex-wrap gap-3 [animation-delay:240ms]">
          <a href="#projects" className="key key-on pressable">
            {t.hero.ctaWork}
          </a>
          <a
            href={siteConfig.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="key pressable"
          >
            {t.hero.ctaResume}
            <span className="sr-only">{t.a11y.opensInNewTab}</span>
          </a>
        </div>
      </div>

      <div
        data-sink
        className="radio hidden rounded-panel bg-panel p-7 shadow-raised md:block"
      >
        <div aria-hidden className="grille h-[15.75rem]" />

        <div className="mt-8 flex items-center gap-7">
          <TunerScale
            position={(greetingIndex / (greetings.length - 1)) * 100}
            entrance="animate-sweep"
          />

          <button
            type="button"
            onClick={tuneNext}
            aria-label={t.hero.nextGreeting}
            className={knobClass}
          >
            <KnobFace angle={(turn * 360) / greetings.length} />
          </button>
        </div>
      </div>
    </section>
  );
}
