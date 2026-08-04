import type { Metadata } from "next";
import { BRAND_EMAIL, BRAND_NAME } from "../site-data";

export const metadata: Metadata = {
  title: "Terms and Conditions — CarebearBooks",
  description: "Terms and conditions for CarebearBooks services.",
};

export default function Terms() {
  return <main>
    <section className="section" style={{ borderBottom: "none" }}><div className="container" style={{ maxWidth: "42rem" }}>
      <p className="eyebrow">Legal</p>
      <h1 className="display" style={{ fontSize: "clamp(2rem,4vw,2.75rem)", margin: "1rem 0" }}>Terms and Conditions</h1>
      <p style={{ color: "var(--slate)" }}>This page is a placeholder. {BRAND_NAME}&apos;s full terms of service will be published here before any engagement begins — every client relationship is governed by a signed services agreement in the meantime.</p>
      <p style={{ color: "var(--slate)" }}>Questions about our terms? Email <a className="text-link" href={`mailto:${BRAND_EMAIL}`}>{BRAND_EMAIL}</a>.</p>
    </div></section>
  </main>;
}
