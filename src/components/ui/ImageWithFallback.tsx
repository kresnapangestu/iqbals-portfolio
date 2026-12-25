import Image from "next/image";
import { useState } from "react";

import { useTranslation } from "@/i18n/LocaleProvider";
import { cn } from "@/lib/cn";

interface ImageWithFallbackProps {
  readonly src: string;
  readonly alt: string;
  readonly sizes: string;
  readonly priority?: boolean;
  readonly className?: string;
  readonly fit?: "cover" | "contain";
}

/**
 * Fills its positioned parent, falling back to a label if the file is missing.
 *
 * Loading only tints the background: gating opacity on `onLoad` would leave the
 * image invisible whenever the event fires before hydration.
 */
export function ImageWithFallback({
  src,
  alt,
  sizes,
  priority = false,
  className,
  fit = "cover",
}: ImageWithFallbackProps) {
  const t = useTranslation();
  const [status, setStatus] = useState<"loading" | "loaded" | "failed">(
    "loading",
  );

  if (status === "failed") {
    return (
      <span className="absolute inset-0 grid place-items-center bg-well px-4 text-center text-chip text-ink">
        {t.media.previewUnavailable}
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onLoad={() => setStatus("loaded")}
      onError={() => setStatus("failed")}
      className={cn(
        fit === "contain" ? "object-contain" : "object-cover",
        fit === "cover" && status === "loading" && "animate-wait bg-well",
        className,
      )}
    />
  );
}
