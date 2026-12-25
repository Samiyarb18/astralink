import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/content/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Faq() {
  return (
    <Section
      id="faq"
      eyebrow="پرسش‌های پرتکرار"
      title="پاسخ کوتاه به پرسش‌های شما"
      description="اگر پاسخ پرسش خود را این‌جا پیدا نکردید، از بخش تماس برایمان بنویسید."
    >
      <Reveal className="mx-auto max-w-3xl">
        <Accordion type="single" collapsible dir="rtl" className="grid gap-3">
          {faqs.map((item, index) => (
            <AccordionItem
              key={item.q}
              value={`faq-${index}`}
              className="glass-card rounded-2xl border-b px-5 transition-colors data-[state=open]:border-primary/50 sm:px-6"
            >
              <AccordionTrigger className="gap-4 py-5 text-start text-base leading-8 font-semibold hover:text-primary-glow hover:no-underline sm:text-lg [&>svg]:size-5 [&>svg]:text-primary-glow">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-8 text-muted-foreground sm:text-base sm:leading-9">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  );
}