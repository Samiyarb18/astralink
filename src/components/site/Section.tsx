import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

/** A page section with a consistent heading block and anchor target. */
export function Section({ id, eyebrow, title, description, children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("py-20 sm:py-28", className)}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <p className="mb-3 text-sm font-medium text-primary-glow">{eyebrow}</p>
          <h2
            id={`${id}-title`}
            className="text-3xl leading-snug font-extrabold text-balance sm:text-4xl sm:leading-snug"
          >
            {title}
          </h2>
          {description ? (
            <p className="mt-4 text-base leading-8 text-pretty text-muted-foreground sm:text-lg sm:leading-9">
              {description}
            </p>
          ) : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}