"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { faqs, services, serviceCities, stats, virtualColumns } from "./site-data";

function ServiceAreaStrip() {
  return <div className="ledger"><div className="ledger-track">
    {[...serviceCities, ...serviceCities].map((city, i) =>
      <span className="ledger-entry" key={`${city}-${i}`}><b>◆</b><span>{city}</span></span>)}
  </div></div>;
}

function ServiceCard({ index, title, body, accent = false }: {
  index: string; title: string; body: string; accent?: boolean;
}) {
  return <article className={`service-card${accent ? " accent" : ""}`}>
    <div className="card-meta"><span>{index}</span></div>
    <h3 className="display">{title}</h3><p>{body}</p>
  </article>;
}

function StatTile({ value, label }: { value: string; label: string }) {
  return <div className="stat-tile"><strong className="display">{value}</strong><p>{label}</p></div>;
}

function ServiceTabs() {
  const [active, setActive] = useState<typeof services[number]["id"]>("bookkeeping");
  const current = services.find(s => s.id === active) ?? services[0];
  return <>
    <div className="tabs-nav" role="tablist">
      {services.map(service =>
        <button key={service.id} role="tab" aria-selected={active === service.id}
          className={`tab-btn${active === service.id ? " active" : ""}`}
          onClick={() => setActive(service.id)}>{service.label}</button>)}
    </div>
    <div className="tab-panel">
      <ul>{current.points.map(([title, body]) => <li key={title}><span>→</span><span><strong>{title}</strong> — {body}</span></li>)}</ul>
      <div className="testimonial"><p className="display">&ldquo;{current.testimonial.quote}&rdquo;</p><strong>{current.testimonial.name}</strong></div>
    </div>
  </>;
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

export default function Home() {
  return <main>
    <section id="top" className="hero"><div className="container hero-grid"><div><p className="eyebrow">Washington&apos;s small business financial specialists</p><h1 className="display">Washington&apos;s most trusted financial partner for<br/><span>small businesses</span></h1><p className="hero-copy">Finally, a financial team that treats your bookkeeping, payroll, and taxes like they matter — because they do. Full-service accounting for Washington small businesses, without the generic, one-size-fits-all treatment.</p><div className="actions"><Link className="button" href="/contact">Get your free financial analysis →</Link></div></div><aside><p className="eyebrow">Our track record</p><strong className="display stat">150<span>+</span></strong><p>active Washington businesses trust us with their books.</p><small>18 years serving Washington small businesses with bookkeeping, payroll, and tax expertise.</small></aside></div></section>

    <ServiceAreaStrip />

    <section id="why" className="section"><div className="container"><div className="intro"><p className="eyebrow">Why us</p><h2 className="display">We&apos;re not just accountants, we&apos;re business owners too.</h2><p>We don&apos;t just serve small businesses — we&apos;ve run them too. Our team has started, scaled, and managed businesses of our own, so we understand your challenges from the inside out.</p></div><div className="services"><ServiceCard index="01" title="We've Been in Your Shoes" body="This isn't just a job for us; it's personal. Because our team has owned and operated small businesses, we have firsthand knowledge of the daily operational and financial challenges you're facing."/><ServiceCard index="02" title="More Than Accountants, We're Your Partners" accent body="Beyond the numbers, we offer strategic advice and make sure you're always supported. Clear communication and real security mean you get expert, dependable service."/><ServiceCard index="03" title="Full-Service Expertise" body="Bookkeeping, payroll, and tax — handled by one team that knows how the pieces fit together. That means fewer handoffs, fewer surprises, and a bigger impact on your bottom line."/></div></div></section>

    <section className="stats section"><div className="container"><div className="intro" style={{ margin: "0 auto", textAlign: "center", maxWidth: "48ch" }}><p className="eyebrow">Our proven track record in Washington</p></div><div className="stat-grid">{stats.map(([value, label]) => <StatTile key={label} value={value} label={label} />)}</div></div></section>

    <section id="services" className="section"><div className="container"><div className="intro"><p className="eyebrow">Full-service accounting</p><h2 className="display">One team for bookkeeping, payroll, and tax.</h2><p>Generic accountants hand you off between departments. We handle it all — under one roof, with one point of contact.</p></div><ServiceTabs /><div className="actions" style={{ marginTop: "3rem" }}><Link className="button" href="/contact">Get your free financial analysis →</Link><p style={{ fontSize: ".875rem", color: "var(--slate)", margin: ".75rem 0 0" }}>Free 30-minute consultation to review your current setup.</p></div></div></section>

    <section className="virtual section"><div className="container"><div className="intro"><p className="eyebrow">Virtual excellence — secure &amp; convenient</p><h2 className="display">Professional results without the office visit.</h2><p>Our virtual-first approach delivers better results while you focus on running your business.</p></div><div className="virtual-grid">{virtualColumns.map(([title, items]) => <VirtualColumn key={title} title={title} items={items} />)}</div><div className="actions" style={{ marginTop: "3rem" }}><Link className="button outline" style={{ borderColor: "var(--paper)", color: "var(--paper)" }} href="/contact">Experience virtual accounting services →</Link></div></div></section>

    <section id="faq" className="section"><div className="container"><div className="intro"><p className="eyebrow">Frequently asked questions</p><h2 className="display">Get started today.</h2></div><div className="faq-list">{faqs.map(([q, a]) => <FaqItem key={q} q={q} a={a} />)}</div></div></section>

    <div className="email-band"><div className="container"><h2 className="display">Running a business? Simplify your accounting today!</h2><EmailCaptureForm /></div></div>
  </main>;
}
