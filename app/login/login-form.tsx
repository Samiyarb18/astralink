"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginForm() {
  const [phone, setPhone] = useState("");
  const [token, setToken] = useState("");
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function sendCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setMessage(""); setError(false);
    try {
      const normalized = phone.replace(/[\s()-]/g, "");
      if (!/^\+[1-9]\d{7,14}$/.test(normalized)) {
        throw new Error("شماره را با کد کشور وارد کن؛ مثل +989121234567");
      }
      const supabase = createClient();
      const { error: sendError } = await supabase.auth.signInWithOtp({ phone: normalized });
      if (sendError) throw sendError;
      setPhone(normalized);
      setStep("otp");
      setMessage("کد تأیید ارسال شد. پیامک را بررسی کن.");
    } catch (e) {
      setError(true);
      setMessage(e instanceof Error ? e.message : "ارسال کد انجام نشد. تنظیمات پیامک را بررسی کن.");
    } finally { setBusy(false); }
  }

  async function verifyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setMessage(""); setError(false);
    try {
      const supabase = createClient();
      const { error: verifyError } = await supabase.auth.verifyOtp({ phone, token: token.trim(), type: "sms" });
      if (verifyError) throw verifyError;
      router.push("/dashboard");
      router.refresh();
    } catch (e) {
      setError(true);
      setMessage(e instanceof Error ? e.message : "کد تأیید معتبر نیست.");
    } finally { setBusy(false); }
  }

  return <form onSubmit={step === "phone" ? sendCode : verifyCode}>
    {step === "phone" ? <>
      <label className="field-label" htmlFor="phone">شماره موبایل</label>
      <input id="phone" className="field" inputMode="tel" autoComplete="tel" placeholder="+989121234567" value={phone} onChange={(e) => setPhone(e.target.value)} required />
      <button className="btn btn-primary auth-submit" disabled={busy}>{busy ? "در حال ارسال..." : "ارسال کد تأیید ←"}</button>
    </> : <>
      <label className="field-label" htmlFor="otp">کد تأیید پیامک‌شده</label>
      <input id="otp" className="field" inputMode="numeric" autoComplete="one-time-code" maxLength={8} placeholder="کد پیامک‌شده" value={token} onChange={(e) => setToken(e.target.value)} required />
      <button className="btn btn-primary auth-submit" disabled={busy}>{busy ? "در حال بررسی..." : "تأیید و ورود ←"}</button>
      <button type="button" className="back-link" onClick={() => { setStep("phone"); setMessage(""); }}>تغییر شماره موبایل</button>
    </>}
    {message && <div role="status" className={error ? "form-message form-error" : "form-message"}>{message}</div>}
  </form>;
}
