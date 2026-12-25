import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: role } = await supabase.from("user_roles").select("role").eq("user_id", user.id).maybeSingle();
  if (role?.role !== "admin") redirect("/dashboard");

  const [users, tickets, openTickets, notices] = await Promise.all([
    supabase.from("profiles").select("id", { count: "exact", head: true }),
    supabase.from("support_tickets").select("id", { count: "exact", head: true }),
    supabase.from("support_tickets").select("id", { count: "exact", head: true }).eq("status", "open"),
    supabase.from("notifications").select("id,title,body,created_at").order("created_at", { ascending: false }).limit(5),
  ]);
  return <main className="dashboard-shell"><header className="dash-top"><Link href="/" className="brand"><span className="brand-mark">A</span><span>AstraLink Admin</span></Link><Link href="/dashboard" className="btn btn-ghost">پنل کاربری</Link></header><div className="dash-main"><div className="dash-welcome"><h1>پنل مدیریت</h1><p>نمای کلی وضعیت کاربران و پشتیبانی.</p></div><div className="dash-grid"><section className="dash-card"><h3>تعداد کاربران</h3><strong style={{fontSize:30}}>{users.count ?? 0}</strong></section><section className="dash-card"><h3>کل درخواست‌ها</h3><strong style={{fontSize:30}}>{tickets.count ?? 0}</strong></section><section className="dash-card"><h3>درخواست‌های باز</h3><strong style={{fontSize:30}}>{openTickets.count ?? 0}</strong></section></div><section className="table-card"><h3>ابزارهای مدیریت</h3><p className="empty-state">مدیریت کاربران، اعلان‌ها و درخواست‌های پشتیبانی در مراحل بعدی به این بخش اضافه می‌شود.</p></section><section className="table-card"><h3>آخرین اعلان‌ها</h3>{notices.data?.length ? notices.data.map((notice) => <p className="empty-state" key={notice.id}>{notice.title} — {notice.body}</p>) : <div className="empty-state">اعلانی ثبت نشده است.</div>}</section></div></main>;
}
