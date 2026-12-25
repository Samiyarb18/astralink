import { brand, principles } from "@/content/site";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function About() {
  return (
    <Section
      id="about"
      eyebrow={`دربارهٔ ${brand.nameFa}`}
      title="فناوری، وقتی خوب است که دیده نشود"
      description="باور داریم بهترین فناوری آن است که بی‌سروصدا کارش را درست انجام دهد و جا را برای خودِ کار باز بگذارد."
    >
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
        <Reveal className="space-y-5 text-base leading-9 text-muted-foreground sm:text-lg sm:leading-10">
          <p>
            <span dir="ltr" className="font-semibold text-foreground">
              {brand.name}
            </span>{" "}
            از دو واژه ساخته شده است: «آسترا» به معنای ستاره و «لینک» به معنای پیوند. این نام،
            نگاه ما را خلاصه می‌کند: ساختن پیوندهایی روشن و قابل‌اتکا میان آدم‌ها و ابزارهای
            دیجیتال.
          </p>
          <p>
            ما به جزئیات اهمیت می‌دهیم؛ از خوانایی یک متن تا رفتار یک صفحه روی کوچک‌ترین
            گوشی. هدف ساده است: فناوری‌ای که مرتب، سبک و قابل‌فهم باشد.
          </p>
        </Reveal>

        <ul className="grid gap-4">
          {principles.map((item, index) => (
            <li key={item.title}>
              <Reveal delay={index * 90}>
                <div className="glass-card flex items-start gap-4 rounded-2xl p-5 sm:p-6">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary-glow">
                    <item.icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold">{item.title}</h3>
                    <p className="mt-1 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}