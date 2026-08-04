import type { Metadata } from "next";
import { BRAND_EMAIL } from "../site-data";
import ConsultForm from "./ConsultForm";

export const metadata: Metadata = {
  title: "Get Your Free Financial Analysis — CarebearBooks",
  description: "Request a free 30-minute financial analysis for your Washington small business.",
};

export default function Contact() {
  return <main>
    <section className="section"><div className="container contact"><div><p className="eyebrow">Request a briefing</p><h2 className="display">Tell us where your business needs help.</h2><p>A specialist will reply within one business day with next steps for your free 30-minute financial analysis.</p><p>Prefer email? <a className="text-link" href={`mailto:${BRAND_EMAIL}`}>{BRAND_EMAIL}</a>.</p></div><ConsultForm/></div></section>
  </main>;
}
