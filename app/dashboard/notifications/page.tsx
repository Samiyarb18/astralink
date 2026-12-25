import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function NotificationsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: notifications } = await supabase.from("notifications").select("id,title,body,created_at").order("created_at", { ascending: false }).limit(50);
  return <main className="dashboard-shell"><header className="dash-top"><Link href="/dashboard" className="brand"><span className="brand-mark">A</span><span>AstraLink</span></Link><Link href="/dashboard" className="btn btn-ghost">بازگشت</Link></header><div className="dash-main"><div className="dash-welcome"><h1>اعلان‌ها</h1><p>آخرین اطلاعیه‌های حساب کاربری.</p></div>{notifications?.length ? notifications.map((item) => <section key={item.id} className="dash-card" style={{marginBottom:12}}><h3>{item.title}</h3><p>{item.body}</p></section>) : <div className="table-card empty-state">اعلان جدیدی وجود ندارد.</div>}</div></main>;
}
