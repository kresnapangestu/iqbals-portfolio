import { useRef } from "react";

import { useLocale, useTranslation } from "@/i18n/LocaleProvider";
import { localeConfig, LOCALES, type Locale } from "@/i18n";

/** Arrow keys move focus and selection together, per the WAI-ARIA radio pattern. */
function nextIndexForKey(
  key: string,
  current: number,
  total: number,
): number | undefined {
  switch (key) {
    case "ArrowRight":
    case "ArrowDown":
      return (current + 1) % total;
    case "ArrowLeft":
    case "ArrowUp":
      return (current - 1 + total) % total;
    case "Home":
      return 0;
    case "End":
      return total - 1;
    default:
      return undefined;
  }
}

/** Radio semantics: the options are exclusive and one is always chosen. */
export function LanguageSwitcher() {
  const t = useTranslation();
  const { selected, setLocale } = useLocale();
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectedIndex = LOCALES.indexOf(selected);

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const next = nextIndexForKey(event.key, selectedIndex, LOCALES.length);
    if (next === undefined) return;

    event.preventDefault();
    const locale = LOCALES[next];
    if (!locale) return;

    setLocale(locale);
    optionRefs.current[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={t.nav.languageLabel}
      className="relative flex h-11 w-[6.5rem] rounded-pill bg-well shadow-recess"
    >
      <span
        aria-hidden
        style={{ transform: `translateX(${selectedIndex * 100}%)` }}
        className="pointer-events-none absolute left-1 top-1 h-9 w-12 rounded-pill bg-key shadow-thumb transition-transform duration-[180ms]"
      />

      {LOCALES.map((locale: Locale, index) => {
        const config = localeConfig[locale];
        const isSelected = locale === selected;

        return (
          <button
            key={locale}
            ref={(element) => {
              optionRefs.current[index] = element;
            }}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={t.nav.languageOption(config.nativeName)}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => setLocale(locale)}
            onKeyDown={onKeyDown}
            className="relative flex-1 rounded-pill text-chip font-semibold"
          >
            {config.label}
          </button>
        );
      })}
    </div>
  );
}
