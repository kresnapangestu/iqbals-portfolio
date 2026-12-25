import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { navigationItems, siteConfig } from "@/data/site";
import { useTranslation } from "@/i18n/LocaleProvider";
import { cn } from "@/lib/cn";
import { viewTransitionName } from "@/lib/viewTransition";
import type { SectionId } from "@/types";

interface NavbarProps {
  readonly activeSection: SectionId | undefined;
  /** Reading-position bar along the bottom edge. */
  readonly showProgress?: boolean;
}

export function Navbar({ activeSection, showProgress = true }: NavbarProps) {
  const t = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      ref={headerRef}
      style={viewTransitionName("site-header")}
      className="sticky top-0 z-50 border-b border-line bg-case"
    >
      <div className="wrap flex h-header items-center justify-between gap-6 max-[389px]:gap-3">
        <Link href="/#hero" className="shrink-0">
          <Image
            src="/images/logo-ink.webp"
            width={126}
            height={30}
            alt={t.meta.logoAlt(siteConfig.name)}
            priority
            className="h-auto w-[7.875rem] max-[389px]:w-[6.625rem]"
          />
        </Link>

        <div className="flex items-center gap-7 max-[389px]:gap-3">
          <nav
            id="primary-nav"
            aria-label={t.a11y.primaryNav}
            className={cn(
              "max-md:absolute max-md:inset-x-0 max-md:top-full max-md:border-b max-md:border-line max-md:bg-case max-md:px-5 max-md:pb-5 max-md:pt-1",
              "md:flex md:items-center md:gap-7",
              isMenuOpen
                ? "max-md:flex max-md:animate-tune-in max-md:flex-col"
                : "max-md:hidden",
            )}
          >
            {navigationItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "flex min-h-[2.75rem] items-center gap-[0.5625rem] text-small max-md:min-h-[3.25rem] max-md:border-b max-md:border-line max-md:text-note",
                    "before:h-[0.4375rem] before:w-[0.4375rem] before:rounded-full before:transition-[background-color,transform] before:duration-[180ms] before:ease-settle before:content-[''] hover:before:scale-[1.35] hover:before:bg-orange",
                    isActive ? "before:bg-orange" : "before:bg-[#B3B1A9]",
                  )}
                >
                  {t.nav.sections[item.id]}
                </a>
              );
            })}
            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="flex min-h-[2.75rem] items-center text-small transition-colors duration-[180ms] max-md:min-h-[3.25rem] max-md:text-note md:rounded-pill md:bg-ink md:px-5 md:font-medium md:text-paper md:hover:bg-ink-soft"
            >
              {t.nav.resume}
              <span className="sr-only">{t.a11y.opensInNewTab}</span>
            </a>
          </nav>

          <LanguageSwitcher />

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="primary-nav"
            aria-label={isMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-paper transition-colors duration-[180ms] hover:bg-ink-soft active:scale-[0.98] md:hidden"
          >
            <svg width="18" height="10" viewBox="0 0 18 10" aria-hidden>
              <path
                d="M0 1h18M0 9h18"
                stroke="currentColor"
                strokeWidth="1.8"
              />
            </svg>
          </button>
        </div>
      </div>

      {showProgress && (
        <span
          aria-hidden
          data-scroll-progress
          className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 bg-orange"
        />
      )}
    </header>
  );
}
