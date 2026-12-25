import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AstraLink | پنل یکپارچه خدمات",
  description: "مدیریت حساب، اعلان‌ها و پشتیبانی در یک فضای ساده و امن.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
