import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [{ data: profile }, { data: tickets }, { data: notifications }] = await Promise.all([
    supabase.from("profiles").select("full_name,phone").eq("id", user.id).maybeSingle(),
    supabase.from("support_tickets").select("id,subject,status,created_at").order("created_at", { ascending: false }).limit(5),
    supabase.from("notifications").select("id,title,body,created_at").order("created_at", { ascending: false }).limit(5),
  ]);

  return <main className="dashboard-shell">
    <header className="dash-top"><Link href="/" className="brand"><span className="brand-mark">A</span><span>AstraLink</span></Link><form action="/auth/signout" method="post"><button className="btn btn-ghost">خروج از حساب</button></form></header>
    <div className="dash-main">
      <div className="dash-welcome"><h1>سلام {profile?.full_name || "خوش اومدی"} 👋</h1><p>به پنل کاربری AstraLink خوش آمدی. از اینجا می‌تونی حساب و درخواست‌هات رو مدیریت کنی.</p></div>
      <div className="dash-grid">
        <section className="dash-card"><h3>پروفایل من</h3><p>شماره: {profile?.phone || user.phone || "ثبت نشده"}<br/>نام: {profile?.full_name || "هنوز ثبت نشده"}</p><Link className="dash-link" href="/dashboard/profile">مدیریت پروفایل ←</Link></section>
        <section className="dash-card"><h3>پشتیبانی</h3><p>درخواست‌های پشتیبانی خودت را ثبت و پیگیری کن.</p><Link className="dash-link" href="/dashboard/support">رفتن به پشتیبانی ←</Link></section>
        <section className="dash-card"><h3>اعلان‌ها</h3><p>آخرین اطلاعیه‌ها و پیام‌های مهم حساب را ببین.</p><Link className="dash-link" href="/dashboard/notifications">مشاهده اعلان‌ها ←</Link></section>
      </div>
      <section className="table-card"><h3>آخرین درخواست‌های پشتیبانی</h3>{tickets?.length ? tickets.map((ticket) => <p key={ticket.id} className="empty-state">{ticket.subject} — {ticket.status}</p>) : <div className="empty-state">هنوز درخواستی ثبت نکردی.</div>}</section>
      <section className="table-card"><h3>آخرین اعلان‌ها</h3>{notifications?.length ? notifications.map((item) => <p key={item.id} className="empty-state">{item.title} — {item.body}</p>) : <div className="empty-state">فعلاً اعلان جدیدی وجود نداره.</div>}</section>
    </div>
  </main>;
}
