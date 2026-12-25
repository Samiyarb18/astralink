import Link from "next/link";

const features = [
  { icon: "◈", title: "حساب یکپارچه", text: "اطلاعات حساب و تنظیماتت را در یک محیط ساده مدیریت کن." },
  { icon: "✧", title: "اعلان‌های مهم", text: "خبرها و اطلاعیه‌های مرتبط با حساب را یک‌جا ببین." },
  { icon: "◎", title: "پشتیبانی", text: "درخواست پشتیبانی ثبت کن و پاسخ‌ها را پیگیری کن." },
];

export default function HomePage() {
  return (
    <main className="site-shell">
      <header className="container navbar">
        <Link href="/" className="brand"><span className="brand-mark">A</span><span>AstraLink</span></Link>
        <nav className="nav-links"><a href="#features">امکانات</a><a href="#about">درباره پنل</a><a href="#support">پشتیبانی</a></nav>
        <div className="nav-actions"><Link className="btn btn-ghost" href="/login">ورود</Link><Link className="btn btn-primary" href="/login">شروع کنید ↗</Link></div>
      </header>

      <section className="container hero">
        <div>
          <div className="eyebrow"><span className="pulse" /> فضای مدیریت یکپارچه</div>
          <h1>همه‌چیز برای مدیریت حساب،<br/><span className="gradient-text">در یک پنل ساده.</span></h1>
          <p className="hero-copy">AstraLink یک فضای مرتب برای مدیریت حساب کاربری، دریافت اعلان‌ها و ارتباط با پشتیبانی است؛ بدون پیچیدگی و با تمرکز روی تجربه‌ای سریع و امن.</p>
          <div className="hero-actions"><Link href="/login" className="btn btn-primary">ورود به پنل <span>←</span></Link><a href="#features" className="btn btn-ghost">مشاهده امکانات</a></div>
          <div className="hero-note"><span>✓</span> رابط فارسی و راست‌چین <span>·</span> طراحی واکنش‌گرا <span>·</span> دسترسی امن</div>
        </div>

        <div className="preview-wrap" aria-label="پیش‌نمایش پنل کاربری">
          <div className="glow"/>
          <div className="preview">
            <div className="preview-top"><div className="brand"><span className="brand-mark">A</span><span>AstraLink</span></div><span className="preview-status">● سیستم آماده</span></div>
            <div className="preview-title">سلام، خوش اومدی 👋</div>
            <div className="preview-sub">نمای کلی حساب کاربری شما</div>
            <div className="preview-balance"><small>وضعیت حساب</small><strong>فعال و امن</strong></div>
            <div className="preview-grid">
              <div className="preview-tile"><div className="tile-icon">◎</div><b>پروفایل</b><small>اطلاعات حساب</small></div>
              <div className="preview-tile"><div className="tile-icon">✧</div><b>اعلان‌ها</b><small>به‌روزرسانی‌ها</small></div>
              <div className="preview-tile"><div className="tile-icon">◌</div><b>پشتیبانی</b><small>ارتباط با تیم</small></div>
              <div className="preview-tile"><div className="tile-icon">⚙</div><b>تنظیمات</b><small>مدیریت حساب</small></div>
            </div>
          </div>
        </div>
      </section>

      <section className="container section" id="features">
        <div className="section-head"><div className="eyebrow">امکانات AstraLink</div><h2>همه‌چیز مرتب و در دسترس</h2><p>بخش‌های اصلی پنل طوری کنار هم قرار گرفته‌اند که کارهای روزمره را راحت‌تر انجام بدهی.</p></div>
        <div className="features">{features.map((feature) => <article className="feature-card" key={feature.title}><div className="feature-icon">{feature.icon}</div><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div>
      </section>

      <section className="container" id="about"><div className="cta"><div><h2>آماده‌ای وارد پنل بشی؟</h2><p>با شماره موبایلت وارد شو و حساب خودت را مدیریت کن.</p></div><Link href="/login" className="btn btn-primary">ورود به AstraLink ←</Link></div></section>

      <footer className="footer" id="support"><div className="container footer-inner"><span>© {new Date().getFullYear()} AstraLink</span><span>ساخته‌شده برای تجربه‌ای ساده‌تر ✦</span></div></footer>
    </main>
  );
}
