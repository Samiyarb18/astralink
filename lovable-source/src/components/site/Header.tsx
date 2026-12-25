import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { brand, navLinks } from "@/content/site";
import { Wordmark } from "./BrandMark";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: Escape closes it, and so does growing to desktop width.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => {
      if (desktop.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled || open
          ? "border-border bg-background/80 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" onClick={close} aria-label={`${brand.name} — بازگشت به بالای صفحه`}>
          <Wordmark />
        </a>

        <nav aria-label="ناوبری اصلی" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Button asChild variant="cosmic" size="pill" className="hidden md:inline-flex">
          <a href="#contact">تماس با ما</a>
        </Button>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card/50 text-foreground transition-colors hover:bg-accent/60 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "بستن منو" : "باز کردن منو"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="menu-in absolute inset-x-0 top-full border-b border-border bg-background/95 backdrop-blur-md md:hidden"
      >
        <nav aria-label="ناوبری موبایل" className="mx-auto max-w-6xl px-5 pt-2 pb-6">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-border last:border-b-0">
                <a
                  href={link.href}
                  onClick={close}
                  className="block py-4 text-base font-medium text-foreground transition-colors hover:text-primary-glow"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button asChild variant="cosmic" size="xl" className="mt-4 w-full">
            <a href="#contact" onClick={close}>
              تماس با ما
            </a>
          </Button>
        </nav>
      </div>
    </header>
  );
}