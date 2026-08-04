import Link from "next/link";
import { BRAND_NAME, BRAND_TAGLINE } from "../site-data";

export default function Header() {
  return <header><div className="container nav">
    <Link href="/" className="brand"><span className="display">{BRAND_NAME}</span><small className="eyebrow">{BRAND_TAGLINE}</small></Link>
    <nav><Link href="/">Home</Link><Link href="/pricing">Pricing</Link><Link href="/login">Login</Link></nav>
    <Link className="button small" href="/contact">Get Free Analysis</Link>
  </div></header>;
}
