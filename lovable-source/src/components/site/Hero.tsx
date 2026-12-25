import type { CSSProperties } from "react";
import { ArrowDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { brand } from "@/content/site";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

function Orbit({ variant }: { variant: "a" | "b" }) {
  return (
    <>
      <div className={`orb-orbit orb-orbit-${variant}`}>
        <div className="orb-tilt">
          <div className="orb-ring" />
        </div>
      </div>
    </>
  );
}

function OrbitFront({ variant }: { variant: "a" | "b" }) {
  return (
    <div className={`orb-orbit orb-orbit-${variant}`}>
      <div className="orb-tilt orb-tilt-front">
        <div className="orb-ring" />
      </div>
    </div>
  );
}

/** Decorative glowing core with two satellites in orbit. */
function HeroOrb() {
  return (
    <div className="orb" aria-hidden="true">
      <div className="orb-halo" />
      <Orbit variant="a" />
      <Orbit variant="b" />
      <div className="orb-core" />
      <OrbitFront variant="a" />
      <OrbitFront variant="b" />
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-x-clip pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-8">
        <div className="text-center lg:text-start">
          <p
            className="hero-in mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-sm text-muted-foreground"
            style={delay(0)}
          >
            <span className="size-1.5 rounded-full bg-primary-glow" aria-hidden="true" />
            {brand.tagline}
          </p>
          <h1
            id="hero-title"
            className="hero-in text-4xl leading-[1.35] font-black text-balance sm:text-5xl sm:leading-[1.3] lg:text-6xl lg:leading-[1.28]"
            style={delay(90)}
          >
            پیوندی به روشنی ستاره‌ها،{" "}
            <span className="text-gradient">میان شما و فناوری</span>
          </h1>
          <p
            className="hero-in mx-auto mt-6 max-w-xl text-base leading-8 text-pretty text-muted-foreground sm:text-lg sm:leading-9 lg:mx-0"
            style={delay(180)}
          >
            <span dir="ltr">{brand.name}</span> برندی در حوزهٔ فناوری است که با تکیه بر سادگی،
            پایداری و طراحی دقیق، تجربه‌ای روان و قابل‌اتکا از دنیای دیجیتال می‌سازد.
          </p>
          <div
            className="hero-in mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start"
            style={delay(270)}
          >
            <Button asChild variant="cosmic" size="xl">
              <a href="#features">
                آشنایی با خدمات
                <ArrowDown aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="glass" size="xl">
              <a href="#about">
                دربارهٔ <span dir="ltr">{brand.name}</span>
              </a>
            </Button>
          </div>
        </div>

        <div className="hero-in flex justify-center" style={delay(200)}>
          <HeroOrb />
        </div>
      </div>
    </section>
  );
}