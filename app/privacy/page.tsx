import type { Metadata } from "next";
import { BRAND_EMAIL, BRAND_NAME } from "../site-data";

export const metadata: Metadata = {
  title: "Privacy Policy — CarebearBooks",
  description: "How CarebearBooks handles client information.",
};

export default function Privacy() {
  return <main>
    <section className="section" style={{ borderBottom: "none" }}><div className="container" style={{ maxWidth: "42rem" }}>
      <p className="eyebrow">Legal</p>
      <h1 className="display" style={{ fontSize: "clamp(2rem,4vw,2.75rem)", margin: "1rem 0" }}>Privacy Policy</h1>
      <p style={{ color: "var(--slate)" }}>This page is a placeholder. {BRAND_NAME} handles client data under encrypted, confidential safeguards, with a full privacy policy to be published here.</p>
      <p style={{ color: "var(--slate)" }}>Questions about how we handle your data? Email <a className="text-link" href={`mailto:${BRAND_EMAIL}`}>{BRAND_EMAIL}</a>.</p>
    </div></section>
  </main>;
}
