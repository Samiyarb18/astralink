import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

async function saveProfile(formData: FormData) {
  "use server";
  const name = String(formData.get("full_name") || "").trim();
  if (name.length > 80) return;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  await supabase.from("profiles").update({ full_name: name || null }).eq("id", user.id);
  redirect("/dashboard/profile?saved=1");
}

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await supabase.from("profiles").select("full_name,phone").eq("id", user.id).maybeSingle();
  const params = await searchParams;
  return <main className="dashboard-shell"><header className="dash-top"><Link href="/dashboard" className="brand"><span className="brand-mark">A</span><span>AstraLink</span></Link><Link href="/dashboard" className="btn btn-ghost">بازگشت به داشبورد</Link></header><div className="dash-main"><div className="dash-welcome"><h1>پروفایل من</h1><p>اطلاعات پایه حساب خودت را مدیریت کن.</p></div><section className="dash-card" style={{maxWidth:560}}><form action={saveProfile}><label className="field-label">شماره موبایل</label><input className="field" value={profile?.phone || user.phone || ""} readOnly/><label className="field-label" htmlFor="full_name">نام نمایشی</label><input id="full_name" name="full_name" className="field" defaultValue={profile?.full_name || ""} maxLength={80} placeholder="نام شما"/><button className="btn btn-primary auth-submit">ذخیره تغییرات</button>{params.saved === "1" && <div className="form-message">تغییرات ذخیره شد.</div>}</form></section></div></main>;
}
