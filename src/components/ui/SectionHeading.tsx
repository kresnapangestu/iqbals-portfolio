interface SectionHeadingProps {
  readonly id: string;
  readonly index: string;
  readonly title: string;
}

/** Section title, plus the rule drawn along the top edge of its section. */
export function SectionHeading({ id, index, title }: SectionHeadingProps) {
  return (
    <>
      <span
        aria-hidden
        data-reveal-step="rule"
        className="absolute inset-x-0 top-0 h-px bg-line"
      />
      <h2
        id={id}
        data-reveal-step
        className="mb-[3.25rem] flex items-baseline gap-4 text-heading font-medium"
      >
        <span
          aria-hidden
          className="text-small leading-none tracking-normal text-ink-muted"
        >
          {index}
        </span>
        {title}
      </h2>
    </>
  );
}
