import { useTranslation } from "@/i18n/LocaleProvider";

export function SkipLink() {
  const t = useTranslation();

  return (
    <a
      href="#main"
      className="absolute left-5 top-4 z-[70] -translate-y-24 rounded-pill bg-orange px-5 py-3 font-semibold text-white focus:translate-y-0"
    >
      {t.a11y.skipToContent}
    </a>
  );
}
