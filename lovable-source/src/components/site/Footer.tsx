import { ArrowUp } from "lucide-react";

import { brand, navLinks } from "@/content/site";
import { Wordmark } from "./BrandMark";

export function Footer() {
  // Persian-calendar year in Persian digits, e.g. ۱۴۰۵.
  const year = new Intl.DateTimeFormat("fa-IR-u-ca-persian-nu-arabext", {
    year: "numeric",
  }).format(new Date());

  return (
    <footer className="border-t border-border bg-background/60">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-16">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">
              {brand.tagline}. پیوندی روشن و قابل‌اتکا میان شما و دنیای دیجیتال.
            </p>
          </div>

          <nav aria-label="ناوبری پاورقی">
            <h2 className="mb-4 text-sm font-bold">دسترسی سریع</h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-3 md:grid-cols-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-primary-glow"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col-reverse items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>
            © {year} <span dir="ltr">{brand.name}</span>. همهٔ حقوق محفوظ است.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 transition-colors hover:border-primary/50 hover:text-foreground"
          >
            بازگشت به بالا
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}