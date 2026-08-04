export const BRAND_NAME = "CarebearBooks";
export const BRAND_EMAIL = "accounts@carebearbooks.com";
export const BRAND_PHONE = "(253) 544 5121";
export const BRAND_ADDRESS = "14401 Issaquah-Hobart Rd SE, Ste 205-A, Issaquah, WA 98027";

export const serviceCities = [
  "Seattle", "Renton", "Tacoma", "Vancouver", "Bellevue", "Everett", "Olympia", "Tri-Cities",
] as const;

export const stats = [
  ["150+", "Active WA facilities"],
  ["$2.1M+", "In annual tax savings"],
  ["18", "Years exclusively serving caregiving facilities"],
  ["98%", "Client retention rate"],
] as const;

export const industries = [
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

export const pricingPlans = [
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

export const credentials = [
  ["WA", "Washington State Licensed", "Officially certified to provide accounting and advisory services within the state. Demonstrates adherence to state regulations and professional ethics."],
  ["HIPAA", "HIPAA-Compliant", "Employs healthcare-grade encryption and data protection standards. Maintains strict confidentiality for all client and patient information."],
  ["DSHS", "DSHS-Familiar", "Experienced in meeting all Department of Social and Health Services facility standards. Ensures seamless compliance with required financial and operational procedures."],
  ["CPA", "Certified Public Accountant", "Recognized for excellence in financial reporting and compliance. Ensures accuracy, integrity, and transparency in every accounting process."],
  ["EA", "IRS Enrolled Agent", "Authorized by the U.S. Treasury to represent clients in all IRS tax issues. Trusted for handling audits, appeals, and complex filings with full authority."],
] as const;

export const virtualColumns = [
  ["Healthcare-Grade Security", ["HIPAA-compliant encryption", "Secure client portal", "Multi-factor authentication", "Better security, full stop"]],
  ["Faster & More Convenient", ["Dedicated facility specialist", "Video consultations", "Same-day response"]],
  ["Personal Service, Professional Results", ["Direct access to your specialist", "Clear monthly reporting", "Responsive, ongoing support"]],
] as const;

export const faqs = [
  ["What's included in the \"Full AP/AR management\" for caregiving facilities?", "Full accounts payable/receivable handling covers resident billing, DSHS and Medicaid claims tracking, vendor bill pay, and reconciliation — so nothing falls through the cracks between what's owed and what's paid."],
  ["Do you work with facilities outside Washington?", "No — we work exclusively with licensed caregiving facilities in Washington State. Staying focused on one state keeps our DSHS, Medicaid, and licensing expertise current and specific."],
  ["How do you ensure resident privacy with virtual service?", "Every document and conversation runs through HIPAA-compliant encryption, a secure client portal, and multi-factor authentication. Resident-identifying data is handled under the same safeguards as your own facility's compliance program."],
  ["What if our AFH books are a complete disaster from previous bookkeepers?", "Cleanup is one of our specialties. We start with a full financial review, reconcile prior periods, and get you current before moving you onto ongoing monthly bookkeeping — scoped as a fixed-fee project up front."],
] as const;
