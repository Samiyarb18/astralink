import { features } from "@/content/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Features() {
  return (
    <Section
      id="features"
      eyebrow="خدمات و ویژگی‌ها"
      title="آنچه بر آن تمرکز داریم"
      description="حوزه‌هایی که در هر کاری به آن‌ها توجه می‌کنیم، تا نتیجه مرتب، سبک و ماندگار باشد."
    >
      <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {features.map((feature, index) => (
          <li key={feature.title} className="flex">
            <Reveal delay={(index % 3) * 90} className="flex w-full">
              <article className="group glass-card relative w-full overflow-hidden rounded-2xl p-6 transition-[transform,border-color] duration-300 hover:border-primary/50 motion-safe:hover:-translate-y-1 sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -left-16 size-40 rounded-full bg-primary/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="relative flex size-12 items-center justify-center rounded-xl border border-border bg-accent/70 text-primary-glow transition-colors duration-300 group-hover:bg-accent">
                  <feature.icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="relative mt-5 text-lg font-bold">{feature.title}</h3>
                <p className="relative mt-2 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                  {feature.text}
                </p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}