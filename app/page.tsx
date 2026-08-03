"use client";

import { FormEvent, ReactNode, useState } from "react";

const BRAND_NAME = "Ledgerworks";
const BRAND_EMAIL = "partners@yourdomain.com";

const ledgerEntries = [
  ["Seattle", 346], ["Bellevue", 137], ["Kirkland", 61], ["Renton", 40],
  ["Federal Way", 35], ["Redmond", 31], ["Kent", 27], ["Bothell", 23],
  ["Issaquah", 21], ["Mercer Island", 20], ["Sammamish", 18], ["Shoreline", 17],
  ["Woodinville", 17], ["Auburn", 16], ["Kenmore", 12], ["Tukwila", 10],
] as const;

type FormData = {
  firm_name: string; contact_name: string; role: string; email: string;
  phone: string; city: string; firm_size: string; services: string[];
  bottleneck: string; website: string;
};

function LedgerStrip() {
  return <div className="ledger"><div className="ledger-track">
    {[...ledgerEntries, ...ledgerEntries].map(([city, firms], i) =>
      <span className="ledger-entry" key={`${city}-${i}`}><b>◆</b><span>{city}</span><strong>{String(firms).padStart(3, "0")} firms</strong></span>)}
  </div></div>;
}

function ServiceCard({ index, title, subtitle, body, points, accent = false }: {
  index: string; title: string; subtitle?: string; body: string; points: string[]; accent?: boolean;
}) {
  return <article className={`service-card${accent ? " accent" : ""}`}>
    <div className="card-meta"><span>{index}</span>{subtitle && <span>{subtitle}</span>}</div>
    <h3 className="display">{title}</h3><p>{body}</p>
    <ul>{points.map(point => <li key={point}><span>→</span>{point}</li>)}</ul>
  </article>;
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return <li className="step"><span>{n}</span><h3 className="display">{title}</h3><p>{body}</p></li>;
}

function TrustRow({ q, a }: { q: string; a: string }) {
  return <div className="trust-row"><dt>{q}</dt><dd>{a}</dd></div>;
}

function Field({ label, hint, error, wide = false, children }: {
  label: string; hint?: string; error?: string; wide?: boolean; children: ReactNode;
}) {
  return <label className={wide ? "wide" : ""}><span className="field-label"><span className="eyebrow">{label}</span>{hint && <small>{hint}</small>}</span>{children}{error && <span className="field-error">{error}</span>}</label>;
}

function LeadForm() {
  const [form, setForm] = useState<FormData>({ firm_name: "", contact_name: "", role: "", email: "", phone: "", city: "", firm_size: "", services: [], bottleneck: "", website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const update = (key: keyof FormData, value: string | string[]) => setForm(current => ({ ...current, [key]: value }));
  const toggleService = (service: string) => update("services", form.services.includes(service) ? form.services.filter(item => item !== service) : [...form.services, service]);

  function validate() {
    const next: Record<string, string> = {};
    if (form.firm_name.trim().length < 2) next.firm_name = "Enter your firm name";
    if (form.contact_name.trim().length < 2) next.contact_name = "Enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email";
    if (form.phone.trim().length < 7) next.phone = "Enter a phone number";
    if (!form.city.trim()) next.city = "Which King County city?";
    if (!form.firm_size) next.firm_size = "Choose a firm size";
    if (!form.services.length) next.services = "Pick at least one service";
    setErrors(next); return Object.keys(next).length === 0;
  }

  async function submit(event: FormEvent) {
    event.preventDefault(); if (!validate()) return;
    if (form.website) { setStatus("success"); return; }
    setStatus("submitting"); await new Promise(resolve => setTimeout(resolve, 600)); setStatus("success");
  }

  if (status === "success") return <div className="success"><p className="eyebrow">Received</p><h3 className="display">Thanks — we&apos;ll be in touch.</h3><p>A partner will reply within one business day from <a href={`mailto:${BRAND_EMAIL}`}>{BRAND_EMAIL}</a>.</p></div>;

  return <form className="lead-form" onSubmit={submit} noValidate>
    <div className="honeypot" aria-hidden="true"><input tabIndex={-1} autoComplete="off" value={form.website} onChange={e => update("website", e.target.value)} /></div>
    <Field label="Firm name" error={errors.firm_name}><input className="input" value={form.firm_name} onChange={e => update("firm_name", e.target.value)} placeholder="e.g. Bolson CPA PS" autoComplete="organization" /></Field>
    <Field label="Your name" error={errors.contact_name}><input className="input" value={form.contact_name} onChange={e => update("contact_name", e.target.value)} autoComplete="name" /></Field>
    <Field label="Role" hint="Optional"><input className="input" value={form.role} onChange={e => update("role", e.target.value)} placeholder="Partner, Owner, Office Manager…" /></Field>
    <Field label="Firm size" error={errors.firm_size}><select className="input" value={form.firm_size} onChange={e => update("firm_size", e.target.value)}><option value="" disabled>Select…</option><option value="solo">Solo</option><option value="2-5">2–5</option><option value="6-20">6–20</option><option value="20+">20+</option></select></Field>
    <Field label="Email" error={errors.email}><input type="email" className="input" value={form.email} onChange={e => update("email", e.target.value)} autoComplete="email" /></Field>
    <Field label="Phone" error={errors.phone}><input type="tel" className="input" value={form.phone} onChange={e => update("phone", e.target.value)} autoComplete="tel" /></Field>
    <Field label="City" error={errors.city}><input className="input" value={form.city} onChange={e => update("city", e.target.value)} placeholder="Bellevue, Seattle, Kirkland…" /></Field>
    <div className="wide"><span className="eyebrow">Services of interest</span><div className="checks">{[["bookkeeping", "Bookkeeping & monthly close"], ["payroll", "Payroll (our platform)"], ["tax", "Tax preparation"]].map(([value, label]) => <label key={value}><input type="checkbox" checked={form.services.includes(value)} onChange={() => toggleService(value)} />{label}</label>)}</div>{errors.services && <p className="field-error">{errors.services}</p>}</div>
    <Field label="What's the biggest bottleneck in your back office right now?" hint="Optional" wide><textarea className="input" value={form.bottleneck} onChange={e => update("bottleneck", e.target.value)} placeholder="e.g. Q1 crunch on 1040s; can't find a bookkeeper who understands construction clients…" /></Field>
    <div className="form-submit wide"><p>We reply within one business day. We&apos;ll sign an NDA before you send any client-identifying data.</p><button disabled={status === "submitting"}>{status === "submitting" ? "Sending…" : "Request briefing →"}</button></div>
    <p className="demo-note wide"><strong>Demo mode:</strong> Connect the form to Supabase before publishing to collect submissions.</p>
  </form>;
}

export default function Home() {
  return <main>
    <header><div className="container nav"><a href="#top" className="brand"><span className="display">{BRAND_NAME}</span><small className="eyebrow">King County · WA</small></a><nav><a href="#services">Services</a><a href="#process">How we work</a><a href="#trust">Trust</a></nav><a className="button small" href="#contact">Request briefing</a></div></header>
    <section id="top" className="hero"><div className="container hero-grid"><div><p className="eyebrow">For licensed CPA firms · King County, WA</p><h1 className="display">Your firm&apos;s name on the deliverable.<br/><span>Our team behind it.</span></h1><p className="hero-copy">White-label bookkeeping, tax preparation, and payroll on a platform we built ourselves — for licensed CPA firms across King County. You keep the client relationship. We handle the volume that&apos;s crowding out the work only you can do.</p><div className="actions"><a className="button" href="#contact">Request briefing →</a><a className="button outline" href="#services">See what we handle</a></div></div><aside><p className="eyebrow">The King County market</p><strong className="display stat">900<span>+</span></strong><p>licensed CPA firms across 30+ cities, from Auburn to Woodinville.</p><small>Source: Washington State Board of Accountancy licensee registry.</small></aside></div></section>
    <LedgerStrip />
    <section id="services" className="section"><div className="container"><div className="intro"><p className="eyebrow">What we handle</p><h2 className="display">Three things, done to CPA-firm standard.</h2><p>Not a marketplace. Not a plugin. A back-office team that works to your firm&apos;s standards, on your timeline, under your NDA and engagement letter.</p></div><div className="services"><ServiceCard index="01" title="Bookkeeping" body="Monthly close, catch-up and cleanup, reconciliations, and workpaper delivery in the format your reviewers already use. QuickBooks Online, Xero, and Sage. Client-of-record stays with your firm." points={["Monthly close within 10 business days", "Cleanup engagements scoped fixed-fee", "Workpapers structured for your review"]}/><ServiceCard index="02" title="Payroll" subtitle="On our own platform" accent body="We built the payroll rails ourselves — no reselling Gusto or ADP. That means your firm gets direct control over run cadence, filings, and client communications, plus reporting that matches how your engagements are actually priced." points={["Multi-state filings handled in-house", "White-label client portal", "API access for firms that want it"]}/><ServiceCard index="03" title="Tax preparation" body="Return prep and workpaper build for 1040, 1120, 1120-S, 1065, and related state filings. You review and sign. We handle the hours that don't require your license." points={["Individual and entity returns", "Extension-season surge capacity", "Notice response support"]}/></div></div></section>
    <section id="process" className="process section"><div className="container"><div className="intro"><p className="eyebrow">How engagements start</p><h2 className="display">Nobody hands over a book of business on a landing page.</h2><p>We start small on purpose. A paid pilot on one engagement proves the fit before either of us commits to more.</p></div><ol><Step n="01" title="Intro call" body="30 minutes. Your workload, your target client type, where the bottleneck is."/><Step n="02" title="NDA + scope" body="Mutual NDA. You share one sanitized file. We come back with fixed-fee scope and timeline."/><Step n="03" title="Paid pilot" body="One engagement, one month. Delivered to your reviewers, in your firm's format."/><Step n="04" title="Ongoing" body="Monthly retainer or per-engagement pricing. Weekly touchpoint. Cancel with 30 days."/></ol></div></section>
    <section id="trust" className="section"><div className="container trust"><div><p className="eyebrow">Trust</p><h2 className="display">The questions we know you&apos;ll ask.</h2><p>We&apos;re not a licensed CPA firm and we don&apos;t provide attest services. We&apos;re the back-office team that partners with the firm that does.</p></div><dl><TrustRow q="Where is the team?" a="Fill in your actual answer here — US-based, offshore, hybrid — and name the review layer that touches every deliverable before it reaches your firm."/><TrustRow q="How is client data protected?" a="Encrypted-in-transit and at-rest storage. Single-tenant workspaces per firm. Access is role-based, logged, and revocable. Background checks on all staff who touch client files."/><TrustRow q="Is there insurance in place?" a="Fill in the specific policies you carry — E&O, cyber liability, general liability — with carriers and limits available on request."/><TrustRow q="Who signs the engagement?" a="A mutual NDA before any client file changes hands, followed by a firm-to-firm services agreement. Templates available on request."/><TrustRow q="What if it doesn't work out?" a="30-day off-boarding. All workpapers and access are returned or transferred. No hostage data."/></dl></div></section>
    <section id="contact" className="section"><div className="container contact"><div><p className="eyebrow">Request a briefing</p><h2 className="display">Tell us where the bottleneck is.</h2><p>A partner will reply within one business day with next steps and a short PDF that covers pricing shape, security posture, and sample workpapers.</p><p>Prefer email? <a className="text-link" href={`mailto:${BRAND_EMAIL}`}>{BRAND_EMAIL}</a>.</p></div><LeadForm/></div></section>
    <footer><div className="container"><p>© {new Date().getFullYear()} {BRAND_NAME}. Serving licensed CPA firms in King County, WA.</p><small>{BRAND_NAME} is not a licensed CPA firm and does not provide attest services. Bookkeeping, payroll processing, and tax preparation are delivered as back-office services to licensed firms under contract.</small></div></footer>
  </main>;
}
