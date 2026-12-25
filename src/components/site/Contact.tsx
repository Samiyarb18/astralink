import { useEffect, useState } from "react";
import { Check, Clock, Copy, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { contact } from "@/content/site";
import { Reveal } from "./Reveal";

export function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
    } catch {
      // Clipboard unavailable: the address stays visible and selectable.
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="glass-card relative overflow-hidden rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 left-1/2 size-80 -translate-x-1/2 rounded-full bg-primary/30 blur-3xl"
            />
            <div className="relative mx-auto max-w-2xl">
              <p className="mb-3 text-sm font-medium text-primary-glow">تماس با ما</p>
              <h2
                id="contact-title"
                className="text-3xl leading-snug font-extrabold text-balance sm:text-4xl sm:leading-snug"
              >
                حرفی، پرسشی یا ایده‌ای دارید؟
              </h2>
              <p className="mt-4 text-base leading-8 text-pretty text-muted-foreground sm:text-lg sm:leading-9">
                خوشحال می‌شویم از شما بشنویم. برای ارتباط با ما کافی است به نشانی زیر ایمیل
                بفرستید.
              </p>

              <dl className="mt-8 grid gap-3 text-start sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl border border-border bg-background/50 p-4">
                  <Mail className="size-5 shrink-0 text-primary-glow" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-xs text-muted-foreground">ایمیل</dt>
                    <dd dir="ltr" className="truncate text-end text-sm font-medium sm:text-base">
                      {contact.email}
                    </dd>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-border bg-background/50 p-4">
                  <Clock className="size-5 shrink-0 text-primary-glow" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-xs text-muted-foreground">ساعت پاسخ‌گویی</dt>
                    <dd className="text-sm font-medium sm:text-base">{contact.hours}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <Button asChild variant="cosmic" size="xl">
                  <a href={`mailto:${contact.email}`}>
                    <Mail aria-hidden="true" />
                    نوشتن ایمیل
                  </a>
                </Button>
                <Button type="button" variant="glass" size="xl" onClick={copyEmail}>
                  {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                  {copied ? "کپی شد" : "کپی نشانی ایمیل"}
                </Button>
              </div>
              <p className="sr-only" role="status" aria-live="polite">
                {copied ? "نشانی ایمیل کپی شد" : ""}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}