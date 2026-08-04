import type { Metadata } from "next";
import Link from "next/link";
import { BRAND_EMAIL } from "../site-data";

export const metadata: Metadata = {
  title: "Client Login — CarebearBooks",
  description: "Access your secure CarebearBooks client portal.",
};

export default function Login() {
  return <main>
    <section className="section" style={{ borderBottom: "none" }}><div className="container" style={{ maxWidth: "36rem" }}>
      <p className="eyebrow">Client portal</p>
      <h1 className="display" style={{ fontSize: "clamp(2rem,4vw,2.75rem)", margin: "1rem 0" }}>Log in to your account</h1>
      <p style={{ color: "var(--slate)" }}>Your dedicated portal link and credentials are provided directly by your account specialist once onboarding is complete. There&apos;s no self-serve sign-in yet — reach out and we&apos;ll get you set up.</p>
      <div className="actions" style={{ marginTop: "2rem" }}><Link className="button" href="/contact">Get your free financial analysis →</Link></div>
      <p style={{ color: "var(--slate)", fontSize: ".875rem", marginTop: "1.5rem" }}>Already a client? Email <a className="text-link" href={`mailto:${BRAND_EMAIL}`}>{BRAND_EMAIL}</a> for portal access.</p>
    </div></section>
  </main>;
}
