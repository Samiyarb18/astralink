import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { Approach } from "@/components/site/Approach";
import { Contact } from "@/components/site/Contact";
import { CosmicBackground } from "@/components/site/CosmicBackground";
import { Faq } from "@/components/site/Faq";
import { Features } from "@/components/site/Features";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";

const title = "AstraLink | آسترالینک — پیوندی روشن میان شما و فناوری";
const description =
  "AstraLink برندی در حوزهٔ فناوری است که با تکیه بر سادگی، پایداری و طراحی دقیق، تجربه‌ای روان و قابل‌اتکا از دنیای دیجیتال می‌سازد.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        پرش به محتوای اصلی
      </a>
      <CosmicBackground />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Features />
        <Approach />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}