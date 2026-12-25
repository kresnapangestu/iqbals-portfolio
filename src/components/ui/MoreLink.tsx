import { ArrowDisc } from "@/components/ui/ArrowDisc";
import { useTranslation } from "@/i18n/LocaleProvider";

interface MoreLinkProps {
  readonly href: string;
  readonly label: string;
}

export function MoreLink({ href, label }: MoreLinkProps) {
  const t = useTranslation();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex min-h-[2.75rem] items-center gap-3.5 font-semibold"
    >
      {label}
      <span className="sr-only">{t.a11y.opensInNewTab}</span>
      <ArrowDisc className="group-hover:bg-orange group-hover:text-white" />
    </a>
  );
}
