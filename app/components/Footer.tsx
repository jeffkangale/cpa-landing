import Link from "next/link";
import { BRAND_ADDRESS, BRAND_EMAIL, BRAND_NAME, BRAND_PHONE, serviceCities } from "../site-data";

export default function Footer() {
  return <footer className="site-footer"><div className="container">
    <div className="footer-grid">
      <div className="footer-col"><span className="display footer-brand">{BRAND_NAME}</span><p className="footer-tagline">Financial care for caregivers</p></div>
      <div className="footer-col"><h4>Services</h4><ul><li><Link href="/pricing">Bookkeeping</Link></li><li><Link href="/pricing">Payroll</Link></li><li><Link href="/pricing">Tax filing</Link></li></ul></div>
      <div className="footer-col"><h4>Features</h4><ul><li>Direct deposit payroll</li><li>Business registration</li><li>Cash flow management</li><li>Client &amp; state billing</li><li>Document management</li><li>IRS representation</li><li>Bill pay services</li><li>Audit preparation</li></ul></div>
      <div className="footer-col"><h4>Support</h4><p className="footer-phone">{BRAND_PHONE}</p><h4>Mailing address</h4><p>{BRAND_ADDRESS}</p></div>
    </div>
    <div className="footer-bottom">
      <p className="footer-cities">{serviceCities.join(" | ")}</p>
      <small>Licensed professionals specializing in Washington caregiving facility operations.<br/>{BRAND_NAME} is an NSBC brand, providing professional accounting services.</small>
      <div className="footer-legal"><Link href="/terms">Terms and Conditions</Link><span>|</span><Link href="/privacy">Privacy</Link><span>|</span><a href={`mailto:${BRAND_EMAIL}`}>{BRAND_EMAIL}</a></div>
      <p>© {new Date().getFullYear()} NSBC, LLC</p>
    </div>
  </div></footer>;
}
