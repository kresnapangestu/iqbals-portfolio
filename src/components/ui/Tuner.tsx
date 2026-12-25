import { cn } from "@/lib/cn";

const TICKS = Array.from({ length: 31 }, (_, index) => index);

interface TunerScaleProps {
  /** Needle position along the scale, 0 to 100. */
  readonly position: number;
  /** Entrance the needle plays once on load. */
  readonly entrance: "animate-sweep" | "animate-hunt";
}

export function TunerScale({ position, entrance }: TunerScaleProps) {
  return (
    <div
      aria-hidden
      className="h-[3.625rem] flex-1 overflow-hidden rounded-chip bg-ink px-3"
    >
      <div className="relative h-full">
        {TICKS.map((tick) => (
          <i
            key={tick}
            style={{ left: `${(tick / (TICKS.length - 1)) * 100}%` }}
            className="absolute bottom-3 h-[0.5625rem] w-px bg-[#D8D6CE] [&:nth-child(3n+1)]:h-5"
          />
        ))}
        <span
          data-tuned
          style={{ transform: `translateX(${position}%)` }}
          className={cn(
            "absolute inset-0 transition-transform duration-[450ms] ease-dial before:absolute before:inset-y-0 before:-left-px before:w-[3px] before:bg-orange before:content-['']",
            entrance,
          )}
        />
      </div>
    </div>
  );
}

export const knobClass =
  "knob pressable group block h-[6.5rem] w-[6.5rem] flex-none rounded-full bg-[#E2E0DA] p-2.5";

export function KnobFace({ angle }: { readonly angle: number }) {
  return (
    <span
      data-tuned
      style={{ transform: `rotate(${angle}deg)` }}
      className="relative block h-full rounded-full bg-key shadow-[0_0_0_1px_#CFCDC5] transition-transform duration-[450ms] ease-dial after:absolute after:left-[2.375rem] after:top-[0.5625rem] after:h-2 after:w-2 after:rounded-full after:bg-orange after:content-[''] group-hover:bg-white"
    />
  );
}
