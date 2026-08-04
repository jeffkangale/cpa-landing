import type { Metadata } from "next";
import Link from "next/link";
import { credentials, pricingPlans } from "../site-data";

export const metadata: Metadata = {
  title: "Pricing — CarebearBooks",
  description: "Bookkeeping, payroll, and tax preparation pricing for Washington small businesses.",
};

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

export default function Pricing() {
  return <main>
    <section className="section"><div className="container"><div className="intro"><p className="eyebrow">Expertise</p><h2 className="display">Complete financial solutions built for your business.</h2><p>Everything your business needs in one expert team.</p></div><div className="pricing-grid">{pricingPlans.map(plan => <PricingCard key={plan.title} {...plan} />)}</div><div className="addon-card"><div><h3 className="display">S-Corp Payroll Compliance</h3><p>For solopreneurs and S-Corp owners needing payroll, S-Corp compliance support, and reasonable salary calculations.</p></div><div className="addon-actions"><span className="price">$149/month for owner-only payroll</span><Link className="button small" href="/contact">Get started</Link></div></div></div></section>

    <section id="credentials" className="section"><div className="container"><div className="intro"><p className="eyebrow">Licensed &amp; credentialed</p><h2 className="display">Licensed &amp; credentialed accountants you can trust.</h2></div><div className="badges-grid">{credentials.map(([mark, title, body]) => <BadgeCard key={title} mark={mark} title={title} body={body} />)}</div></div></section>

    <section className="section" style={{ borderBottom: "none" }}><div className="container" style={{ textAlign: "center" }}><h2 className="display" style={{ fontSize: "clamp(2rem,4vw,2.5rem)" }}>Not sure which plan fits your business?</h2><p style={{ color: "var(--slate)", margin: "1rem auto 2rem", maxWidth: "48ch" }}>Get a free 30-minute analysis and we&apos;ll recommend the right mix of bookkeeping, payroll, and tax services for you.</p><Link className="button" href="/contact">Get your free financial analysis →</Link></div></section>
  </main>;
}
