import { useId } from "react";

import { cn } from "@/lib/utils";
import { brand } from "@/content/site";

/** The AstraLink star-and-orbit mark. Decorative: pair it with the wordmark. */
export function BrandMark({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("size-8", className)}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--primary-glow)" />
          <stop offset="1" stopColor="var(--primary)" />
        </linearGradient>
      </defs>
      <ellipse
        cx="32"
        cy="32"
        rx="27"
        ry="10"
        transform="rotate(-28 32 32)"
        fill="none"
        stroke="var(--primary)"
        strokeOpacity="0.75"
        strokeWidth="2"
      />
      <path
        d="M32 9c1.7 13.4 9.6 21.3 23 23-13.4 1.7-21.3 9.6-23 23-1.7-13.4-9.6-21.3-23-23 13.4-1.7 21.3-9.6 23-23Z"
        fill={`url(#${id})`}
      />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <BrandMark />
      <span dir="ltr" className="text-lg font-bold text-foreground">
        {brand.name}
      </span>
    </span>
  );
}