"use client";

import { FormEvent, ReactNode, useState } from "react";
import { BRAND_EMAIL } from "../site-data";

type FormData = {
  business_name: string; contact_name: string; role: string; email: string;
  phone: string; business_size: string; services: string[]; message: string; website: string;
};

function Field({ label, hint, error, wide = false, children }: {
  label: string; hint?: string; error?: string; wide?: boolean; children: ReactNode;
}) {
  return <label className={wide ? "wide" : ""}><span className="field-label"><span className="eyebrow">{label}</span>{hint && <small>{hint}</small>}</span>{children}{error && <span className="field-error">{error}</span>}</label>;
}

export default function ConsultForm() {
  const [form, setForm] = useState<FormData>({ business_name: "", contact_name: "", role: "", email: "", phone: "", business_size: "", services: [], message: "", website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const update = (key: keyof FormData, value: string | string[]) => setForm(current => ({ ...current, [key]: value }));
  const toggleService = (service: string) => update("services", form.services.includes(service) ? form.services.filter(item => item !== service) : [...form.services, service]);

  function validate() {
    const next: Record<string, string> = {};
    if (form.business_name.trim().length < 2) next.business_name = "Enter your business name";
    if (form.contact_name.trim().length < 2) next.contact_name = "Enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email";
    if (form.phone.trim().length < 7) next.phone = "Enter a phone number";
    if (!form.business_size) next.business_size = "Choose a business size";
    if (!form.services.length) next.services = "Pick at least one service";
    setErrors(next); return Object.keys(next).length === 0;
  }

  async function submit(event: FormEvent) {
    event.preventDefault(); if (!validate()) return;
    if (form.website) { setStatus("success"); return; }
    setStatus("submitting"); await new Promise(resolve => setTimeout(resolve, 600)); setStatus("success");
  }

  if (status === "success") return <div className="success"><p className="eyebrow">Received</p><h3 className="display">Thanks — we&apos;ll be in touch.</h3><p>A specialist will reply within one business day from <a href={`mailto:${BRAND_EMAIL}`}>{BRAND_EMAIL}</a>.</p></div>;

  return <form className="lead-form" onSubmit={submit} noValidate>
    <div className="honeypot" aria-hidden="true"><input tabIndex={-1} autoComplete="off" value={form.website} onChange={e => update("website", e.target.value)} /></div>
    <Field label="Business name" error={errors.business_name}><input className="input" value={form.business_name} onChange={e => update("business_name", e.target.value)} placeholder="e.g. Acme Consulting LLC" autoComplete="organization" /></Field>
    <Field label="Your name" error={errors.contact_name}><input className="input" value={form.contact_name} onChange={e => update("contact_name", e.target.value)} autoComplete="name" /></Field>
    <Field label="Role" hint="Optional"><input className="input" value={form.role} onChange={e => update("role", e.target.value)} placeholder="Owner, Office Manager, Partner…" /></Field>
    <Field label="Business size" error={errors.business_size}><select className="input" value={form.business_size} onChange={e => update("business_size", e.target.value)}><option value="" disabled>Select…</option><option value="solo">Solo</option><option value="2-5">2–5 employees</option><option value="6-20">6–20 employees</option><option value="20+">20+ employees</option></select></Field>
    <Field label="Email" error={errors.email}><input type="email" className="input" value={form.email} onChange={e => update("email", e.target.value)} autoComplete="email" /></Field>
    <Field label="Phone" error={errors.phone}><input type="tel" className="input" value={form.phone} onChange={e => update("phone", e.target.value)} autoComplete="tel" /></Field>
    <div className="wide"><span className="eyebrow">Services of interest</span><div className="checks">{[["bookkeeping", "Bookkeeping"], ["payroll", "Payroll"], ["tax", "Tax filing"]].map(([value, label]) => <label key={value}><input type="checkbox" checked={form.services.includes(value)} onChange={() => toggleService(value)} />{label}</label>)}</div>{errors.services && <p className="field-error">{errors.services}</p>}</div>
    <Field label="What's your biggest financial challenge right now?" hint="Optional" wide><textarea className="input" value={form.message} onChange={e => update("message", e.target.value)} placeholder="e.g. Behind on reconciliations, not sure our tax structure is optimal, catching up after a previous bookkeeper…" /></Field>
    <div className="form-submit wide"><p>Free 30-minute consultation to review your current setup. We reply within one business day.</p><button disabled={status === "submitting"}>{status === "submitting" ? "Sending…" : "Get my free analysis →"}</button></div>
  </form>;
}
