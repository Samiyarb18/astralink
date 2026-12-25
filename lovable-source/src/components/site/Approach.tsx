import { stepNumbers, steps } from "@/content/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Approach() {
  return (
    <Section
      id="approach"
      eyebrow="رویکرد ما"
      title="چهار گام، از ایده تا نتیجه"
      description="مسیری روشن و مرحله‌به‌مرحله که کمک می‌کند هیچ چیز به حدس و گمان سپرده نشود."
    >
      <ol className="relative grid gap-5 lg:grid-cols-4 lg:gap-6">
        {/* Connecting line: vertical on phones, horizontal on desktop. */}
        <div
          aria-hidden="true"
          className="absolute top-6 bottom-6 w-px bg-linear-to-b from-primary/70 via-primary/30 to-transparent start-6 lg:inset-x-[12.5%] lg:top-6 lg:bottom-auto lg:h-px lg:w-auto lg:bg-linear-to-l lg:from-primary/70 lg:via-primary/40 lg:to-primary/70"
        />
        {steps.map((step, index) => (
          <li key={step.title} className="relative">
            <Reveal
              delay={index * 110}
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 lg:block lg:text-center"
            >
              <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-primary/50 bg-background text-sm font-bold text-primary-glow shadow-glow lg:mx-auto">
                {stepNumbers[index]}
              </span>
              <div className="glass-card min-w-0 rounded-2xl p-5 lg:mt-6 lg:p-6">
                <step.icon
                  className="mb-3 size-6 text-primary-glow lg:mx-auto"
                  aria-hidden="true"
                />
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                  {step.text}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}