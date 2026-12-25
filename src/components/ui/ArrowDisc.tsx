import { cn } from "@/lib/cn";

interface ArrowDiscProps {
  readonly direction?: "right" | "up";
  readonly className?: string;
}

/** Follows the hover and press state of the nearest `group`. */
export function ArrowDisc({ direction = "right", className }: ArrowDiscProps) {
  const isRight = direction === "right";

  return (
    <span
      aria-hidden
      className={cn(
        "flex h-9 w-9 flex-none items-center justify-center rounded-full bg-ink text-paper transition-[background-color,transform] duration-[250ms] ease-settle group-active:scale-[0.92]",
        className,
      )}
    >
      <svg
        width="14"
        height={isRight ? 12 : 8}
        viewBox={isRight ? "0 0 14 12" : "0 0 14 8"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className={cn(
          isRight &&
            "transition-transform duration-200 ease-settle group-hover:translate-x-[3px]",
        )}
      >
        <path
          d={isRight ? "M0 6h12M7.5 1.2 12.3 6l-4.8 4.8" : "M1 7l6-5.5L13 7"}
        />
      </svg>
    </span>
  );
}
