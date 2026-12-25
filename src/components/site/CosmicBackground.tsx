import { useEffect, useRef } from "react";

/** Fixed star field and nebula behind the whole page, with a restrained scroll parallax. */
export function CosmicBackground() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      el.style.setProperty("--sy", String(Math.min(window.scrollY, 6000)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="cosmos" aria-hidden="true">
      <div className="cosmos-layer cosmos-nebula" />
      <div className="cosmos-layer cosmos-stars cosmos-stars-far" />
      <div className="cosmos-twinkle absolute inset-0">
        <div className="cosmos-layer cosmos-stars cosmos-stars-near" />
      </div>
      <div className="cosmos-vignette" />
    </div>
  );
}