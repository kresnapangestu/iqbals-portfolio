import Head from "next/head";
import Link from "next/link";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { LocaleFade } from "@/components/ui/LocaleFade";
import { NotFoundMatrix } from "@/components/ui/NotFoundMatrix";
import { SkipLink } from "@/components/ui/SkipLink";
import { KnobFace, knobClass, TunerScale } from "@/components/ui/Tuner";
import { siteConfig } from "@/data/site";
import { useTranslation } from "@/i18n/LocaleProvider";

export default function NotFoundPage() {
  const t = useTranslation();

  return (
    <>
      <Head>
        <title>{`${t.notFound.title} | ${siteConfig.name}`}</title>
        <meta name="description" content={t.notFound.body} />
        <meta name="robots" content="noindex" />
      </Head>

      <SkipLink />

      <Navbar activeSection={undefined} showProgress={false} />

      <LocaleFade>
        <main id="main" className="wrap">
          <section
            aria-labelledby="not-found-heading"
            className="lost grid grid-cols-1 items-center gap-x-[4.5rem] gap-y-14 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,400px)] md:pb-[6.5rem] md:pt-[5.5rem]"
          >
            <div>
              <p className="mb-[1.125rem] animate-rise text-lead text-ink-muted">
                404
              </p>

              <h1
                id="not-found-heading"
                className="animate-rise text-balance text-display font-medium [animation-delay:60ms]"
              >
                {t.notFound.heading}
              </h1>

              <p className="mt-7 max-w-[60ch] animate-rise text-ink-mid [animation-delay:120ms]">
                {t.notFound.body}
              </p>

              <div className="mt-10 animate-rise [animation-delay:180ms]">
                <Link href="/" className="key key-on pressable">
                  {t.notFound.cta}
                </Link>
              </div>
            </div>

            <div
              aria-hidden
              data-sink
              className="hidden rounded-panel bg-panel p-7 shadow-raised md:block"
            >
              <NotFoundMatrix />

              <div className="mt-8 flex items-center gap-7">
                <TunerScale position={71.7} entrance="animate-hunt" />
                <Link href="/" tabIndex={-1} className={knobClass}>
                  <KnobFace angle={258} />
                </Link>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </LocaleFade>
    </>
  );
}
