import type { LucideIcon } from "lucide-react";
import {
  Compass,
  Gauge,
  Layers,
  LifeBuoy,
  Orbit,
  PenTool,
  Rocket,
  ShieldCheck,
  Sparkles,
  Telescope,
  Waypoints,
  Wrench,
} from "lucide-react";

/** All site copy and contact details live here so they can be edited in one place. */

export const brand = {
  name: "AstraLink",
  nameFa: "آسترالینک",
  tagline: "فناوری، با نگاهی به افق‌های دورتر",
};

/**
 * PLACEHOLDER contact details: replace with the real ones.
 * The site has no backend, so nothing is submitted; these are shown as-is.
 */
export const contact = {
  email: "hello@astralink.example",
  hours: "شنبه تا چهارشنبه، ۹ تا ۱۷",
};

export const navLinks = [
  { href: "#about", label: "درباره" },
  { href: "#features", label: "خدمات" },
  { href: "#approach", label: "رویکرد ما" },
  { href: "#faq", label: "پرسش‌ها" },
  { href: "#contact", label: "تماس" },
] as const;

export interface IconItem {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const principles: IconItem[] = [
  {
    icon: Sparkles,
    title: "سادگی",
    text: "پیچیدگی را پشت صحنه نگه می‌داریم تا استفاده از فناوری آسان بماند.",
  },
  {
    icon: Orbit,
    title: "پایداری",
    text: "به راهکارهایی فکر می‌کنیم که در گذر زمان هم درست کار کنند.",
  },
  {
    icon: Telescope,
    title: "شفافیت",
    text: "روشن و بی‌ابهام حرف می‌زنیم؛ بدون وعده‌های بزرگ و نامشخص.",
  },
];

export const features: IconItem[] = [
  {
    icon: Waypoints,
    title: "ارتباط یکپارچه",
    text: "تمرکز بر پیوند دادن ابزارها و سرویس‌ها، تا اجزای مختلف هماهنگ با هم کار کنند.",
  },
  {
    icon: ShieldCheck,
    title: "امنیت در طراحی",
    text: "ایمنی و حریم خصوصی از نخستین گام‌های طراحی در نظر گرفته می‌شود، نه در پایان کار.",
  },
  {
    icon: Sparkles,
    title: "تجربهٔ کاربری روان",
    text: "رابط‌هایی خوانا و خوش‌دست که روی موبایل و دسکتاپ به یک اندازه راحت باشند.",
  },
  {
    icon: Gauge,
    title: "سرعت و کارایی",
    text: "توجه به سبکی و کارایی، تا زمان و توان دستگاه کاربر بیهوده مصرف نشود.",
  },
  {
    icon: Layers,
    title: "معماری مقیاس‌پذیر",
    text: "ساختارهایی منعطف که بتوانند همراه با نیازهای تازه رشد کنند.",
  },
  {
    icon: LifeBuoy,
    title: "همراهی و پشتیبانی",
    text: "پاسخ‌گویی روشن و همراهی در مسیر، برای آن‌که هیچ پرسشی بی‌جواب نماند.",
  },
];

export const steps: IconItem[] = [
  {
    icon: Compass,
    title: "شناخت",
    text: "با شنیدن نیازها و هدف‌ها آغاز می‌کنیم تا تصویر درستی از مسئله داشته باشیم.",
  },
  {
    icon: PenTool,
    title: "طراحی",
    text: "مسیر و ساختار راهکار را ساده، دقیق و قابل‌فهم ترسیم می‌کنیم.",
  },
  {
    icon: Wrench,
    title: "ساخت",
    text: "با توجه به جزئیات می‌سازیم و در هر گام کیفیت را می‌سنجیم.",
  },
  {
    icon: Rocket,
    title: "بهبود پیوسته",
    text: "پس از ارائه هم بازخوردها را می‌شنویم و نتیجه را بهتر می‌کنیم.",
  },
];

export const stepNumbers = ["۰۱", "۰۲", "۰۳", "۰۴"] as const;

export const faqs = [
  {
    q: "AstraLink چیست؟",
    a: "AstraLink یک برند در حوزهٔ فناوری است که بر سادگی، پایداری و طراحی دقیق تمرکز دارد. این وب‌سایت برای معرفی کلی برند و رویکرد آن ساخته شده است.",
  },
  {
    q: "این وب‌سایت چه کاربردی دارد؟",
    a: "این وب‌سایت صرفاً اطلاع‌رسانی است. در آن می‌توانید با AstraLink، حوزه‌های تمرکز و شیوهٔ کار ما آشنا شوید و راه ارتباط با ما را پیدا کنید.",
  },
  {
    q: "آیا برای استفاده از سایت باید حساب کاربری بسازم؟",
    a: "خیر. همهٔ بخش‌های این وب‌سایت بدون ثبت‌نام و به‌صورت آزاد در دسترس است.",
  },
  {
    q: "آیا از طریق این سایت خرید یا پرداختی انجام می‌شود؟",
    a: "خیر. در این وب‌سایت هیچ فروش، پرداخت یا اشتراکی وجود ندارد و تنها برای معرفی برند است.",
  },
  {
    q: "چطور می‌توانم با AstraLink در ارتباط باشم؟",
    a: "از بخش «تماس» در پایین همین صفحه می‌توانید نشانی ایمیل ما را ببینید و برایمان بنویسید.",
  },
] as const;