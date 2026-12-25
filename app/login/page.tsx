import LoginForm from "./login-form";
import Link from "next/link";

export default function LoginPage() {
  return <main className="auth-shell"><section className="auth-card">
    <div className="auth-brand"><Link href="/" className="brand"><span className="brand-mark">A</span><span>AstraLink</span></Link></div>
    <h1>ورود به حساب</h1>
    <p className="auth-description">شماره موبایلت را وارد کن تا کد تأیید برایت ارسال شود.</p>
    <LoginForm />
    <Link href="/" className="back-link">← بازگشت به صفحه اصلی</Link>
  </section></main>;
}
