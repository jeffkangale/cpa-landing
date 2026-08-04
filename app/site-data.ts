export const BRAND_NAME = "CarebearBooks";
export const BRAND_TAGLINE = "Accounting built for Washington small businesses";
export const BRAND_EMAIL = "accounts@carebearbooks.com";
export const BRAND_PHONE = "(253) 544 5121";
export const BRAND_ADDRESS = "14401 Issaquah-Hobart Rd SE, Ste 205-A, Issaquah, WA 98027";

export const serviceCities = [
  "Seattle", "Renton", "Tacoma", "Vancouver", "Bellevue", "Everett", "Olympia", "Tri-Cities",
] as const;

export const stats = [
  ["150+", "Active Washington business clients"],
  ["$2.1M+", "In annual tax savings for clients"],
  ["18", "Years serving Washington small businesses"],
  ["98%", "Client retention rate"],
] as const;

export const services = [
  {
    id: "bookkeeping",
    label: "Bookkeeping",
    points: [
      ["Monthly close & reconciliations", "Accurate books, delivered on a schedule you can count on."],
      ["QuickBooks & Xero setup or cleanup", "Get current, or get started right, on the platform you already use."],
      ["Accounts payable & receivable", "Bills paid on time, invoices tracked, nothing falling through the cracks."],
      ["Cash flow reporting", "See what's actually happening in your business, not just what happened last quarter."],
      ["Lender & investor-ready statements", "Financials formatted for the people who'll actually be reading them."],
    ],
    testimonial: { quote: "Finally, books that are accurate and delivered on time, every month.", name: "Retail business owner, Seattle" },
  },
  {
    id: "payroll",
    label: "Payroll",
    points: [
      ["Multi-state payroll filings", "Employees across state lines, handled correctly the first time."],
      ["Direct deposit & pay stubs", "On time, every pay period, with no manual work on your end."],
      ["New hire reporting & compliance", "State and federal requirements handled automatically."],
      ["W-2 & 1099 preparation", "Year-end filings done right, without the scramble in January."],
      ["Workers' comp & benefits coordination", "Payroll that stays in sync with your other obligations."],
    ],
    testimonial: { quote: "Payroll used to eat up a whole afternoon. Now it takes five minutes.", name: "Contractor & business owner, Tacoma" },
  },
  {
    id: "tax",
    label: "Tax Preparation",
    points: [
      ["Business & personal returns", "1040, 1120, 1120-S, 1065, and related state filings."],
      ["Quarterly estimated tax planning", "No more surprises when the deadline hits."],
      ["Entity structure optimization", "The right structure can save thousands — we make sure you're on it."],
      ["IRS notice & audit response", "You're never handling the IRS alone."],
      ["Multi-state filings", "For businesses that operate — or sell — across state lines."],
    ],
    testimonial: { quote: "Saved us $9,800 by restructuring as an S-Corp at the right time.", name: "Small business owner, Bellevue" },
  },
] as const;

export const pricingPlans = [
  {
    title: "Bookkeeping",
    price: "$250",
    unit: "Starting monthly",
    body: "Perfect for: business owners who want accurate books and clear financial reporting, without doing it themselves.",
  },
  {
    title: "Payroll",
    price: "$80",
    unit: "Monthly base",
    body: "Perfect for: ensuring your employees are always paid correctly and on time.",
  },
  {
    title: "Tax Planning & Preparation",
    price: "$500",
    unit: "Annually",
    body: "Perfect for: minimizing your tax bill while staying fully compliant.",
  },
] as const;

export const credentials = [
  ["WA", "Washington State Licensed", "Officially certified to provide accounting and advisory services within the state. Demonstrates adherence to state regulations and professional ethics."],
  ["SEC", "Secure & Confidential", "Bank-grade encryption and strict confidentiality standards protect every client's financial information."],
  ["CPA", "Certified Public Accountant", "Recognized for excellence in financial reporting and compliance. Ensures accuracy, integrity, and transparency in every accounting process."],
  ["EA", "IRS Enrolled Agent", "Authorized by the U.S. Treasury to represent clients in all IRS tax issues. Trusted for handling audits, appeals, and complex filings with full authority."],
  ["QB", "QuickBooks & Xero Certified", "Certified expertise across the platforms most small businesses already run on."],
] as const;

export const virtualColumns = [
  ["Bank-Grade Security", ["End-to-end encrypted document sharing", "Secure client portal", "Multi-factor authentication", "Better security, full stop"]],
  ["Faster & More Convenient", ["Dedicated account specialist", "Video consultations", "Same-day response"]],
  ["Personal Service, Professional Results", ["Direct access to your specialist", "Clear monthly reporting", "Responsive, ongoing support"]],
] as const;

export const faqs = [
  ["What's included in full-service bookkeeping?", "Full-service bookkeeping covers monthly reconciliations, accounts payable/receivable, categorized transactions, and financial statements — so your books are accurate and ready whenever you need them."],
  ["Do you work with businesses outside Washington?", "No — we work exclusively with businesses based in Washington State. Staying focused on one state keeps our state tax and compliance expertise current and specific."],
  ["How do you keep our financial data secure with virtual service?", "Every document and conversation runs through bank-grade encryption, a secure client portal, and multi-factor authentication. Your financial data is protected with the same safeguards banks use."],
  ["What if our books are a complete disaster from a previous bookkeeper?", "Cleanup is one of our specialties. We start with a full financial review, reconcile prior periods, and get you current before moving you onto ongoing monthly bookkeeping — scoped as a fixed-fee project up front."],
] as const;
