"use client";

import { FormEvent, ReactNode, useState } from "react";

const BRAND_NAME = "CarebearBooks";
const BRAND_EMAIL = "accounts@carebearbooks.com";
const BRAND_PHONE = "(253) 544 5121";
const BRAND_ADDRESS = "14401 Issaquah-Hobart Rd SE, Ste 205-A, Issaquah, WA 98027";

const serviceCities = [
  "Seattle", "Renton", "Tacoma", "Vancouver", "Bellevue", "Everett", "Olympia", "Tri-Cities",
] as const;

const stats = [
  ["150+", "Active WA facilities"],
  ["$2.1M+", "In annual tax savings"],
  ["18", "Years exclusively serving caregiving facilities"],
  ["98%", "Client retention rate"],
] as const;

const industries = [
  {
    id: "afh",
    label: "Adult Family Homes",
    points: [
      ["Section 131 Foster Care rules", "Optimized for compliance and funding."],
      ["Medicaid payment optimization", "Proper classification saves thousands."],
      ["Caregiver expense maximization", "We know every deductible cost."],
      ["DSHS payment coordination", "Seamless reporting and compliance."],
      ["Resident trust fund management", "Proper segregation and documentation."],
    ],
    testimonial: { quote: "Saved $12,400 through Section 131 optimization.", name: "Patricia, Adult Family Home owner" },
  },
  {
    id: "al",
    label: "Assisted Living",
    points: [
      ["Census-based revenue tracking", "See profitability by unit and care level."],
      ["Medicaid/Medicare billing support", "Fewer denied claims, faster reimbursement."],
      ["Staffing cost management", "Labor is your largest expense — we watch it closely."],
      ["State licensing compliance", "Financial reporting that matches survey requirements."],
      ["Resident trust fund management", "Proper segregation and documentation."],
    ],
    testimonial: { quote: "Finally, financials that match what our surveyors ask for.", name: "AL facility administrator, Bellevue" },
  },
  {
    id: "nh",
    label: "Nursing Homes",
    points: [
      ["Skilled nursing cost reporting", "Built for Medicare cost report requirements."],
      ["Multi-payer reconciliation", "Medicaid, Medicare, and private pay, tracked separately."],
      ["Payroll for clinical staff", "Shift differentials, overtime, and certifications handled correctly."],
      ["Resident trust fund management", "Proper segregation and documentation."],
      ["Audit-ready documentation", "Workpapers structured for state and federal review."],
    ],
    testimonial: { quote: "The first bookkeeping team that actually understood cost reports.", name: "Nursing home operator, Tacoma" },
  },
] as const;

const pricingPlans = [
  {
    title: "Adult Family Home Bookkeeping Services",
    price: "$25/resident",
    unit: "Max $200/mo",
    body: "Perfect for: understanding which residents are most profitable and optimizing your payer mix.",
  },
  {
    title: "AFH Payroll — Payroll Compliance",
    price: "$80",
    unit: "Monthly base",
    body: "Perfect for: ensuring your caregivers are always paid correctly and on time.",
  },
  {
    title: "AFH Essential — Tax Planning & Preparation",
    price: "$500",
    unit: "Annually",
    body: "Perfect for: minimizing taxes while staying 100% compliant with healthcare regulations.",
  },
] as const;

const credentials = [
  ["WA", "Washington State Licensed", "Officially certified to provide accounting and advisory services within the state. Demonstrates adherence to state regulations and professional ethics."],
  ["HIPAA", "HIPAA-Compliant", "Employs healthcare-grade encryption and data protection standards. Maintains strict confidentiality for all client and patient information."],
  ["DSHS", "DSHS-Familiar", "Experienced in meeting all Department of Social and Health Services facility standards. Ensures seamless compliance with required financial and operational procedures."],
  ["CPA", "Certified Public Accountant", "Recognized for excellence in financial reporting and compliance. Ensures accuracy, integrity, and transparency in every accounting process."],
  ["EA", "IRS Enrolled Agent", "Authorized by the U.S. Treasury to represent clients in all IRS tax issues. Trusted for handling audits, appeals, and complex filings with full authority."],
] as const;

const virtualColumns = [
  ["Healthcare-Grade Security", ["HIPAA-compliant encryption", "Secure client portal", "Multi-factor authentication", "Better security, full stop"]],
  ["Faster & More Convenient", ["Dedicated facility specialist", "Video consultations", "Same-day response"]],
  ["Personal Service, Professional Results", ["Direct access to your specialist", "Clear monthly reporting", "Responsive, ongoing support"]],
] as const;

const faqs = [
  ["What's included in the \"Full AP/AR management\" for caregiving facilities?", "Full accounts payable/receivable handling covers resident billing, DSHS and Medicaid claims tracking, vendor bill pay, and reconciliation — so nothing falls through the cracks between what's owed and what's paid."],
  ["Do you work with facilities outside Washington?", "No — we work exclusively with licensed caregiving facilities in Washington State. Staying focused on one state keeps our DSHS, Medicaid, and licensing expertise current and specific."],
  ["How do you ensure resident privacy with virtual service?", "Every document and conversation runs through HIPAA-compliant encryption, a secure client portal, and multi-factor authentication. Resident-identifying data is handled under the same safeguards as your own facility's compliance program."],
  ["What if our AFH books are a complete disaster from previous bookkeepers?", "Cleanup is one of our specialties. We start with a full financial review, reconcile prior periods, and get you current before moving you onto ongoing monthly bookkeeping — scoped as a fixed-fee project up front."],
] as const;

type FormData = {
  facility_name: string; contact_name: string; role: string; email: string;
  phone: string; facility_type: string; services: string[]; message: string; website: string;
};

function ServiceAreaStrip() {
  return <div className="ledger"><div className="ledger-track">
    {[...serviceCities, ...serviceCities].map((city, i) =>
      <span className="ledger-entry" key={`${city}-${i}`}><b>◆</b><span>{city}</span></span>)}
  </div></div>;
}

function ServiceCard({ index, title, subtitle, body, points, accent = false }: {
  index: string; title: string; subtitle?: string; body: string; points: string[]; accent?: boolean;
}) {
  return <article className={`service-card${accent ? " accent" : ""}`}>
    <div className="card-meta"><span>{index}</span>{subtitle && <span>{subtitle}</span>}</div>
    <h3 className="display">{title}</h3><p>{body}</p>
    {points.length > 0 && <ul>{points.map(point => <li key={point}><span>→</span>{point}</li>)}</ul>}
  </article>;
}

function StatTile({ value, label }: { value: string; label: string }) {
  return <div className="stat-tile"><strong className="display">{value}</strong><p>{label}</p></div>;
}

function IndustryTabs() {
  const [active, setActive] = useState<typeof industries[number]["id"]>("afh");
  const current = industries.find(i => i.id === active) ?? industries[0];
  return <>
    <div className="tabs-nav" role="tablist">
      {industries.map(industry =>
        <button key={industry.id} role="tab" aria-selected={active === industry.id}
          className={`tab-btn${active === industry.id ? " active" : ""}`}
          onClick={() => setActive(industry.id)}>{industry.label}</button>)}
    </div>
    <div className="tab-panel">
      <ul>{current.points.map(([title, body]) => <li key={title}><span>→</span><span><strong>{title}</strong> — {body}</span></li>)}</ul>
      <div className="testimonial"><p className="display">&ldquo;{current.testimonial.quote}&rdquo;</p><strong>{current.testimonial.name}</strong></div>
    </div>
  </>;
}

function PricingCard({ title, price, unit, body }: { title: string; price: string; unit: string; body: string }) {
  return <article className="pricing-card">
    <h3 className="display">{title}</h3>
    <div className="price">{price}<small>{unit}</small></div>
    <p>{body}</p>
  </article>;
}

function BadgeCard({ mark, title, body }: { mark: string; title: string; body: string }) {
  return <article className="badge-card"><span className="badge-icon">{mark}</span><h3>{title}</h3><p>{body}</p></article>;
}

function VirtualColumn({ title, items }: { title: string; items: readonly string[] }) {
  return <div className="virtual-col"><h3 className="display">{title}</h3><ul>{items.map(item => <li key={item}><span>✓</span>{item}</li>)}</ul></div>;
}

function FaqItem({ q, a }: { q: string; a: string }) {
  return <details className="faq-item"><summary>{q}</summary><p>{a}</p></details>;
}

function EmailCaptureForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    setStatus("success");
  }
  if (status === "success") return <p>Thanks — we&apos;ll be in touch shortly.</p>;
  return <form className="email-form" onSubmit={submit}>
    <input type="email" required placeholder="Enter your email…" value={email} onChange={e => setEmail(e.target.value)} aria-label="Email address" />
    <button type="submit">Get started</button>
  </form>;
}

function Field({ label, hint, error, wide = false, children }: {
  label: string; hint?: string; error?: string; wide?: boolean; children: ReactNode;
}) {
  return <label className={wide ? "wide" : ""}><span className="field-label"><span className="eyebrow">{label}</span>{hint && <small>{hint}</small>}</span>{children}{error && <span className="field-error">{error}</span>}</label>;
}

function ConsultForm() {
  const [form, setForm] = useState<FormData>({ facility_name: "", contact_name: "", role: "", email: "", phone: "", facility_type: "", services: [], message: "", website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const update = (key: keyof FormData, value: string | string[]) => setForm(current => ({ ...current, [key]: value }));
  const toggleService = (service: string) => update("services", form.services.includes(service) ? form.services.filter(item => item !== service) : [...form.services, service]);

  function validate() {
    const next: Record<string, string> = {};
    if (form.facility_name.trim().length < 2) next.facility_name = "Enter your facility name";
    if (form.contact_name.trim().length < 2) next.contact_name = "Enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email";
    if (form.phone.trim().length < 7) next.phone = "Enter a phone number";
    if (!form.facility_type) next.facility_type = "Choose a facility type";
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
    <Field label="Facility name" error={errors.facility_name}><input className="input" value={form.facility_name} onChange={e => update("facility_name", e.target.value)} placeholder="e.g. Sunrise Adult Family Home" autoComplete="organization" /></Field>
    <Field label="Your name" error={errors.contact_name}><input className="input" value={form.contact_name} onChange={e => update("contact_name", e.target.value)} autoComplete="name" /></Field>
    <Field label="Role" hint="Optional"><input className="input" value={form.role} onChange={e => update("role", e.target.value)} placeholder="Owner, Administrator, Office Manager…" /></Field>
    <Field label="Facility type" error={errors.facility_type}><select className="input" value={form.facility_type} onChange={e => update("facility_type", e.target.value)}><option value="" disabled>Select…</option><option value="afh">Adult Family Home</option><option value="al">Assisted Living</option><option value="nh">Nursing Home</option></select></Field>
    <Field label="Email" error={errors.email}><input type="email" className="input" value={form.email} onChange={e => update("email", e.target.value)} autoComplete="email" /></Field>
    <Field label="Phone" error={errors.phone}><input type="tel" className="input" value={form.phone} onChange={e => update("phone", e.target.value)} autoComplete="tel" /></Field>
    <div className="wide"><span className="eyebrow">Services of interest</span><div className="checks">{[["bookkeeping", "Bookkeeping"], ["payroll", "Payroll"], ["tax", "Tax filing"]].map(([value, label]) => <label key={value}><input type="checkbox" checked={form.services.includes(value)} onChange={() => toggleService(value)} />{label}</label>)}</div>{errors.services && <p className="field-error">{errors.services}</p>}</div>
    <Field label="What's your biggest financial challenge right now?" hint="Optional" wide><textarea className="input" value={form.message} onChange={e => update("message", e.target.value)} placeholder="e.g. Behind on reconciliations, not sure our payer mix is optimized, catching up after a previous bookkeeper…" /></Field>
    <div className="form-submit wide"><p>Free 30-minute consultation to review your current setup. We reply within one business day.</p><button disabled={status === "submitting"}>{status === "submitting" ? "Sending…" : "Get my free analysis →"}</button></div>
  </form>;
}

export default function Home() {
  return <main>
    <header><div className="container nav"><a href="#top" className="brand"><span className="display">{BRAND_NAME}</span><small className="eyebrow">Financial care for caregivers</small></a><nav><a href="#top">Home</a><a href="#pricing">Pricing</a><a href="#login">Login</a></nav><a className="button small" href="#contact">Get Free Analysis</a></div></header>

    <section id="top" className="hero"><div className="container hero-grid"><div><p className="eyebrow">Washington&apos;s caregiving financial specialists</p><h1 className="display">Washington&apos;s most trusted financial partner for<br/><span>caregiving facilities</span></h1><p className="hero-copy">Finally, a financial team that truly understands Adult Family Homes, Assisted Living Facilities, and Nursing Homes. Washington&apos;s only caregiving-specialized financial experts working exclusively for your success.</p><div className="actions"><a className="button" href="#contact">Get your free facility financial analysis →</a></div></div><aside><p className="eyebrow">Our track record</p><strong className="display stat">150<span>+</span></strong><p>active caregiving facilities across Washington trust us with their books.</p><small>18 years exclusively serving Adult Family Homes, Assisted Living, and Nursing Homes.</small></aside></div></section>

    <ServiceAreaStrip />

    <section id="why" className="section"><div className="container"><div className="intro"><p className="eyebrow">Why us</p><h2 className="display">We&apos;re not just accountants, we&apos;re caregiving facility owners too.</h2><p>We don&apos;t just serve the caregiving industry — we ARE the caregiving industry. Our team members own and operate their own Adult Family Homes, so we understand your challenges from the inside out.</p></div><div className="services"><ServiceCard index="01" title="We're Facility Owners, Too" body="This isn't just a job for us; it's personal. Because members of our team own and operate Adult Family Homes, we have firsthand, intimate knowledge of your daily operational and financial challenges — from staffing to DSHS rules." points={[]}/><ServiceCard index="02" title="More Than Accountants, We're Your Partners" accent body="Beyond the numbers, we offer strategic advice and ensure you're always supported. Our DSHS familiarity and HIPAA compliance mean you get expert, secure service tailored to caregiving." points={[]}/><ServiceCard index="03" title="Unmatched Caregiving Expertise" body="Forget generic accounting. We master the specifics crucial for your success: Section 131 Foster Care rules, DSHS compliance, Medicaid/Medicare optimization, and resident trust fund management — knowledge that directly boosts your bottom line and protects your compliance." points={[]}/></div></div></section>

    <section className="stats section"><div className="container"><div className="intro" style={{ margin: "0 auto", textAlign: "center", maxWidth: "48ch" }}><p className="eyebrow">Our proven track record in Washington</p></div><div className="stat-grid">{stats.map(([value, label]) => <StatTile key={label} value={value} label={label} />)}</div></div></section>

    <section id="industries" className="section"><div className="container"><div className="intro"><p className="eyebrow">Unlike generic accountants</p><h2 className="display">We know every dollar that flows through your facility.</h2><p>Generic accountants see numbers. We see your facility&apos;s financial health, growth potential, and profit optimization opportunities.</p></div><IndustryTabs /><div className="actions" style={{ marginTop: "3rem" }}><a className="button" href="#contact">Get your facility financial analysis →</a><p style={{ fontSize: ".875rem", color: "var(--slate)", margin: ".75rem 0 0" }}>Free 30-minute consultation to review your current setup.</p></div></div></section>

    <section id="pricing" className="section"><div className="container"><div className="intro"><p className="eyebrow">Expertise</p><h2 className="display">Complete financial solutions built for caregiving.</h2><p>Everything your facility needs in one expert team.</p></div><div className="pricing-grid">{pricingPlans.map(plan => <PricingCard key={plan.title} {...plan} />)}</div><div className="addon-card"><div><h3 className="display">S-Corp Payroll Compliance</h3><p>For solopreneurs and S-Corp owners needing payroll, S-Corp compliance support, and reasonable salary calculations.</p></div><div className="addon-actions"><span className="price">$149/month for owner-only payroll</span><a className="button small" href="#contact">Get started</a></div></div></div></section>

    <section id="credentials" className="section"><div className="container"><div className="intro"><p className="eyebrow">Licensed & credentialed</p><h2 className="display">Licensed &amp; credentialed exclusively for caregiving.</h2></div><div className="badges-grid">{credentials.map(([mark, title, body]) => <BadgeCard key={title} mark={mark} title={title} body={body} />)}</div></div></section>

    <section className="virtual section"><div className="container"><div className="intro"><p className="eyebrow">Virtual excellence — HIPAA-compliant &amp; convenient</p><h2 className="display">Professional results without leaving your facility.</h2><p>Our virtual-first approach delivers better results while you focus on your residents.</p></div><div className="virtual-grid">{virtualColumns.map(([title, items]) => <VirtualColumn key={title} title={title} items={items} />)}</div><div className="actions" style={{ marginTop: "3rem" }}><a className="button outline" style={{ borderColor: "var(--paper)", color: "var(--paper)" }} href="#contact">Experience virtual caregiving services →</a></div></div></section>

    <section id="faq" className="section"><div className="container"><div className="intro"><p className="eyebrow">Frequently asked questions</p><h2 className="display">Get started today.</h2></div><div className="faq-list">{faqs.map(([q, a]) => <FaqItem key={q} q={q} a={a} />)}</div></div></section>

    <div className="email-band"><div className="container"><h2 className="display">Running a care home? Simplify your accounting today!</h2><EmailCaptureForm /></div></div>

    <section id="contact" className="section"><div className="container contact"><div><p className="eyebrow">Request a briefing</p><h2 className="display">Tell us where your facility needs help.</h2><p>A specialist will reply within one business day with next steps for your free 30-minute facility financial analysis.</p><p>Prefer email? <a className="text-link" href={`mailto:${BRAND_EMAIL}`}>{BRAND_EMAIL}</a>.</p></div><ConsultForm/></div></section>

    <footer><div className="container">
      <div className="footer-grid">
        <div className="footer-col"><span className="display" style={{ fontSize: "1.375rem" }}>{BRAND_NAME}</span><p style={{ marginTop: ".5rem", color: "var(--slate)", fontSize: ".875rem" }}>Financial care for caregivers</p></div>
        <div className="footer-col"><h4>Services</h4><ul><li><a href="#pricing">Bookkeeping</a></li><li><a href="#pricing">Payroll</a></li><li><a href="#pricing">Tax filing</a></li></ul></div>
        <div className="footer-col"><h4>Features</h4><ul><li>Direct deposit payroll</li><li>Business registration</li><li>Cash flow management</li><li>Client &amp; state billing</li><li>Document management</li><li>IRS representation</li><li>Bill pay services</li><li>Audit preparation</li></ul></div>
        <div className="footer-col"><h4>Contact</h4><ul><li><a href={`mailto:${BRAND_EMAIL}`}>{BRAND_EMAIL}</a></li><li><a href={`tel:${BRAND_PHONE.replace(/[^0-9+]/g, "")}`}>{BRAND_PHONE}</a></li><li>{BRAND_ADDRESS}</li></ul></div>
      </div>
      <div className="footer-bottom">
        <p className="footer-cities">{serviceCities.join(" | ")}</p>
        <small>Licensed professionals specializing in Washington caregiving facility operations.<br/>{BRAND_NAME} is an NSBC brand, providing professional accounting services.</small>
        <div className="footer-legal"><a href="#">Terms and Conditions</a><span>|</span><a href="#">Privacy</a></div>
        <p>© {new Date().getFullYear()} NSBC, LLC</p>
      </div>
    </div></footer>
  </main>;
}
