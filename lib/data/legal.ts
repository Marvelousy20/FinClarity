export const legalEntityPlaceholder = "[Legal entity name]";
export const legalAddressPlaceholder = "[Registered address]";
export const legalEmailPlaceholder = "[Contact email]";

export const privacySections = [
  {
    heading: "Status of this page",
    paragraphs: [
      "This is a product draft, not a finished privacy policy. It has not been reviewed by a lawyer. Replace the bracketed placeholders before anyone relies on it.",
      `${legalEntityPlaceholder}, ${legalAddressPlaceholder} and ${legalEmailPlaceholder} are not supplied yet. Do not treat this page as notice from a registered company.`,
    ],
  },
  {
    heading: "What the product is for",
    paragraphs: [
      "FinClarity is designed to analyse financial records that a business chooses to provide: bank statements, receipts, invoices and spreadsheets. The intended result is a set of structured transactions, calculated totals and plain-language explanations.",
      "The product is not a bank. It is not designed to hold customer funds, move money, lend, invest or execute trades.",
    ],
  },
  {
    heading: "This demo",
    paragraphs: [
      "The site you are using stores a demo session in this browser only. Files you select are not uploaded. Questions you ask are answered from a fixed sample, not from a connected model. A deletion control on the settings page can clear that local demo data. It does not delete anything on a server.",
    ],
  },
  {
    heading: "What a live service would be designed to do",
    paragraphs: [
      "A production version is intended to authenticate users, encrypt stored documents, keep one customer records separate from another, ask before records are shared, keep access logs and provide a way to request deletion.",
      "Those controls are design intentions. This page does not claim that they are in place, certified, audited or approved.",
    ],
  },
  {
    heading: "Nigeria data protection",
    paragraphs: [
      "The Nigeria Data Protection Act and the requirements of the Nigeria Data Protection Commission are relevant considerations for a live service that processes personal and financial records.",
      "Mentioning them is not a claim that FinClarity has been assessed, registered or found compliant. That work belongs to the business once a legal entity and a real processing setup exist.",
    ],
  },
  {
    heading: "Records you should not upload",
    paragraphs: [
      "Upload only records you have a right to use. A live service would need a defined retention period, a defined purpose and a defined list of subprocessors. None of those are established in this demo.",
    ],
  },
];

export const termsSections = [
  {
    heading: "Status of these terms",
    paragraphs: [
      "These terms are a readable draft for the product prototype. They are not legal advice and they have not been reviewed by counsel. Governing law, the contracting entity, liability and contact details still have to be supplied.",
      `Placeholders still open: ${legalEntityPlaceholder}, ${legalAddressPlaceholder}, ${legalEmailPlaceholder}.`,
    ],
  },
  {
    heading: "What you can do here",
    paragraphs: [
      "You can explore a demo of FinClarity: create a browser-only session, walk through business setup, review sample transactions, read sample reports and try a scenario calculator.",
      "Signing in does not create a secured account. Payment is not collected. Choosing a plan does not start a subscription.",
    ],
  },
  {
    heading: "No money movement",
    paragraphs: [
      "FinClarity does not transfer, hold, lend, invest or trade funds. Nothing in the interface is an instruction to a bank.",
    ],
  },
  {
    heading: "Figures are estimates",
    paragraphs: [
      "Sample and calculated figures are illustrative. Estimated profit depends on the records supplied and on the categories confirmed. The prototype does not produce audited financial statements. A formal statement needs accounting records beyond a bank export.",
      "The decision simulator applies a published formula to the numbers you enter. It is a scenario, not a promise of future profit.",
    ],
  },
  {
    heading: "Pricing",
    paragraphs: [
      "The Free, Business and Pro prices shown on the site are a hypothesis for customer interviews. They are not an offer capable of being accepted, and no invoice is issued.",
    ],
  },
  {
    heading: "Your records",
    paragraphs: [
      "Do not upload documents you do not have permission to use. In this demo, selected files are not sent to a server. Do not rely on the demo as a place to store real customer or financial records.",
    ],
  },
  {
    heading: "Experts",
    paragraphs: [
      "The expert services list shows proposed services and hypothetical prices. It does not introduce you to a named professional, and it does not create a booking. No commission arrangement is active.",
    ],
  },
];
