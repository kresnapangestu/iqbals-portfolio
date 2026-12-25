import { SocialIcon } from "@/components/ui/SocialIcon";
import { siteConfig, socialLinks } from "@/data/site";
import { useReveal } from "@/hooks/useReveal";
import { useTranslation } from "@/i18n/LocaleProvider";

export function Footer() {
  const t = useTranslation();
  const revealRef = useReveal<HTMLElement>();

  return (
    <footer ref={revealRef} className="wrap pb-9">
      <div
        data-reveal-step
        className="flex flex-wrap items-end justify-between gap-11 rounded-slab bg-slab px-6 py-9 text-paper md:p-14"
      >
        <div className="min-w-0 flex-[1_1_300px] max-lg:basis-full">
          <p className="text-note">{t.footer.prompt}</p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="underline-draw mt-3 inline-block text-mail font-medium text-orange max-[389px]:text-[4.3vw] [overflow-wrap:anywhere] focus-visible:outline-orange"
          >
            {siteConfig.email}
          </a>
          <p className="mt-[1.125rem] max-w-[46ch] text-paper-muted">
            {t.footer.note}
          </p>
        </div>

        <ul aria-label={t.a11y.socialProfiles} className="flex gap-3.5">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-key pressable flex h-[3.75rem] w-[3.75rem] items-center justify-center rounded-full focus-visible:outline-orange"
              >
                <span className="sr-only">{link.label}</span>
                <SocialIcon icon={link.icon} className="h-[1.375rem] w-[1.375rem]" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-7 text-credit text-ink-muted">
        {t.footer.credit(siteConfig.name)}
      </p>
    </footer>
  );
}
