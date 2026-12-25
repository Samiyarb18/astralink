import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

async function createTicket(formData: FormData) {
  "use server";
  const subject = String(formData.get("subject") || "").trim();
  if (subject.length < 3 || subject.length > 150) return;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  await supabase.from("support_tickets").insert({ subject });
  redirect("/dashboard/support?created=1");
}

export default async function SupportPage({ searchParams }: { searchParams: Promise<{ created?: string }> }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const [{ data: tickets }, params] = await Promise.all([
    supabase.from("support_tickets").select("id,subject,status,created_at").order("created_at", { ascending: false }),
    searchParams,
  ]);
  return <main className="dashboard-shell"><header className="dash-top"><Link href="/dashboard" className="brand"><span className="brand-mark">A</span><span>AstraLink</span></Link><Link href="/dashboard" className="btn btn-ghost">بازگشت</Link></header><div className="dash-main"><div className="dash-welcome"><h1>پشتیبانی</h1><p>موضوع درخواستت را بنویس تا یک تیکت برایت ثبت شود.</p></div><section className="dash-card" style={{maxWidth:620}}><form action={createTicket}><label className="field-label" htmlFor="subject">موضوع درخواست</label><input id="subject" name="subject" className="field" minLength={3} maxLength={150} required placeholder="مثلاً راهنمایی درباره حساب کاربری"/><button className="btn btn-primary auth-submit">ثبت درخواست</button>{params.created === "1" && <div className="form-message">درخواست ثبت شد.</div>}</form></section><section className="table-card"><h3>درخواست‌های من</h3>{tickets?.length ? tickets.map((ticket) => <div key={ticket.id} className="dash-card" style={{marginTop:12}}><b>{ticket.subject}</b><p>وضعیت: {ticket.status}</p></div>) : <div className="empty-state">هنوز تیکتی ثبت نکردی.</div>}</section></div></main>;
}
