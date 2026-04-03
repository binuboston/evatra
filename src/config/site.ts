/**
 * Single source of truth for marketing copy, nav, and section data.
 * Set `callBox.phone` when the client provides a number (E.164 for `tel:`).
 */

export const siteConfig = {
  name: "EVATRA",
  title: "EVATRA | UAE E-Invoicing Solution",
  description:
    "Turn compliance into a competitive advantage with a powerful e-invoicing platform built for real-time validation, intelligent reporting, and seamless system integration.",
  url: "https://evatra.example",
  links: {
    bookDemo: "#contact",
    insights: "/insights",
  },
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Features", href: "/#features" },
  { label: "Process", href: "/#process" },
  { label: "Insights", href: "/#insights" },
  { label: "Contact", href: "/#contact" },
];

export const heroContent = {
  eyebrow: "EVATRA UAE E-Invoicing Solution",
  titleBefore: "Real-Time ",
  titleAccent: "E-Invoicing Compliance",
  titleAfter: " for UAE Businesses",
  subhead:
    "Turn compliance into a competitive advantage with a powerful e-invoicing platform built for real-time validation, intelligent reporting, and seamless system integration.",
  primaryCta: { label: "Book a Demo", href: "#contact" },
  secondaryCta: { label: "Learn More", href: "#about" },
  image: {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjlWG70SUs8Zyf7Rc9jlt87pKC6KSord2dt9FTNHiBkzg_A2ebeAStGc14K1JZsDxj7AZUE-fSzotiyIDEI9bxeX6dcZ1GUH85fHE7U-CuD7hlBVKSRD0W3iVh-bh1ziuVPGQ2MtLwQ_f2ElObnRHBYQ2o85-qnNONsoF4fpdPz3L71bqvseSbymCjf5Y3JUZ5agYMa5J9vCSOMSSLErw9CxcXAeynC3tr6tx9IWozWbTz_UUJ6diarTqCnABGnpzeuceh_XxeHrA",
    alt: "Abstract visualization of digital invoices and secure financial data flow for UAE businesses",
  },
} as const;

export const aboutContent = {
  title: "EVATRA. Built for Seamless E-Invoicing",
  body: "EVATRA is not just an e-invoicing tool; it is a sophisticated e-invoicing solution specifically designed to ensure compliance, enhance processing speed, and facilitate seamless system-level integration.",
  image: {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBB0Ejh4T-N-MpJ7AeDy_sasueETDRnqCjZcayDSyL_NWXIIu-VMTGJcMKd290TG01P3Yq2o2HjUJ-BKP3-3-Anz3HABcouvH9i5RiDSNn9cjquwkFihrVFnsieAktncn_Ivl_rciCJwlsLpO32QPlurJxxsGx33bgDnayZKmv5XO71222dVXdb4Ga3-v1QMg_0U9y6fmOzdNw8WamCSZIYa8pGvZvgj0ycWpOW0K_KxRqyOvf60tFFqxepyAUIz6U7LQm5Pu9EfMk",
    alt: "Professional workspace with tablet showing financial analytics and e-invoice dashboards",
  },
} as const;

export const featuresSection = {
  id: "features",
  title: "Features",
  subtitle:
    "Everything you need to stay compliant and efficient — from standards alignment to secure storage.",
  bullets: [
    "Compliant with global e-invoicing standards.",
    "Automated invoice generation, sending & tracking.",
    "Smooth ERP & third-party integration.",
    "Inbuilt & customised ERP – e-invoice connectors.",
    "AR, AP and e-invoice solution.",
    "Gap assessment and evaluation.",
    "Secure cloud storage.",
  ],
} as const;

export const erpBridgeContent = {
  heading: "Our solution interfaces directly with your ERP system",
  body: "Transforming transaction data into structured electronic invoices. From invoice creation to compliance reporting, everything runs in sync.",
  closing: "No gaps. No rework. Just clean, automated, regulation-ready invoicing.",
} as const;

export type ProcessStep = {
  step: number;
  title: string;
  description: string;
};

export const processSection = {
  id: "process",
  title: "EVATRA E-Invoicing Process",
  steps: [
    {
      step: 1,
      title: "Secure Access and Company Setup",
      description:
        "Users gain entry to the EVATRA platform through a secure login that incorporates role-based access control and optional 2FA. Companies set up their profiles with essential compliance information, including address and jurisdiction specifics. The system also facilitates the configuration of invoice formats, numbering logic, and email settings for secure data transfer.",
    },
    {
      step: 2,
      title: "ERP Integration",
      description:
        "EVATRA offers seamless integration with enterprise systems through either a built-in connector or a customized connector, allowing for automated data ingestion. Financial information can also be synchronized via bank account integrations. Furthermore, third-party platforms, such as e-commerce and payment systems, can be integrated to maintain a continuous and accurate flow.",
    },
    {
      step: 3,
      title: "Invoice Creation and Processing",
      description:
        "Invoices can be generated through various methods, including manual entry, Excel uploads, document-based creation, or AI-driven OCR extraction. The system organizes invoice data into compliant formats and enforces UAE-specific validation rules.",
    },
    {
      step: 4,
      title: "Transmission and Tracking",
      description:
        "Validated invoices are securely transmitted through compliant channels. EVATRA manages the complete lifecycle of both outgoing and incoming invoices. A centralized dashboard provides real-time insights into invoice performance, usage, and financial summaries.",
    },
    {
      step: 5,
      title: "Reporting and Compliance Control",
      description:
        "The platform offers sophisticated reporting features, including financial summaries, VAT reports, AR/AP analysis, and monthly income-expense insights. These features guarantee precise VAT reporting, enhanced audit preparedness, and total financial transparency.",
    },
    {
      step: 6,
      title: "Audit Trail & Ongoing Enhancement",
      description:
        "All transactions, invoices, and financial records are securely maintained with comprehensive audit trails, guaranteeing traceability and adherence to UAE regulations. EVATRA facilitates ongoing system enhancement through analytics, customizable settings, and scalable infrastructure.",
    },
  ] satisfies ProcessStep[],
} as const;

export const demoSection = {
  title: "Explore EVATRA Before You Make Your Choice",
  body: "Experience the solution in action with a personalized demo designed around your business needs. See how EVATRA fits seamlessly into your business process. Our experts are here to guide you every step of the way. Get free advisory support on your e-invoicing setup, compliance requirements, and system integration.",
  cta: "Get Free Advisory Support",
  image: {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGAv3ndyRREsI3hvkJrfT0hg0kDbaJE7E04vWPtv_L50h2TQd2PYBqnJ9KAr7SVt1-PQehuJRickExNCeyvj5eljEzcwRL4KgkhJgC0bxOzbct-uVHetS0bvNtu2nZnvtOtT44sL2YSvsutdCJTDKTxBoY4TCB04kqh7_d8hba4uIr4yFA3uAlWW1cs63OdS8aYDmo-2uHYcq8wIwfOROljjFH6UffQVqKOFT8rjV1EeMnGDxao7-AKZFiMBhuPS49ggKgs4ofqnY",
    alt: "Photo or video preview: e-invoicing software and compliance workflow on a large display",
  },
} as const;

export type InsightPost = {
  category: string;
  categoryVariant: "primary" | "tertiary" | "secondary";
  title: string;
  excerpt: string;
  image: { src: string; alt: string };
  href: string;
};

export const insightsSection = {
  id: "insights",
  title: "Explore The Latest News On E-Invoice",
  subtitle: "Attach the latest insights.",
  viewAllLabel: "View all insights",
  posts: [
    {
      category: "Regulations",
      categoryVariant: "primary",
      title: "UAE E-Invoicing Phase 2: What You Need to Know",
      excerpt: "A comprehensive guide to the upcoming mandates from the FTA for mid-sized businesses.",
      image: {
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD7pvGyRlaEAjOqBhvSiJJkyG0xkQ5rqNIvq1Ehdg_l7W5E6L7yosXKlyAXebPQ6ap07WSPbldnlpIokLBCopYJpngHwy8Mb9ZFmfFAtqAumq164rVxRvZg3yV-1Wr7ZfogdBPNFnOp2JJ5iyHumkJ_q3znAGWmf9aKleShBRt5x_m8wN52CgeOx-b6oUMYVNn8Z_TNBrshMklmeriXOlAvxGAhyL36YdbtDR2Gs5HIXxLSJ7R1O6JPiQa6W4T4lVKcv7B3yLIcZOc",
        alt: "Contract signing representing legal compliance and business agreements",
      },
      href: "/insights/uae-phase-2",
    },
    {
      category: "Technology",
      categoryVariant: "tertiary",
      title: "How AI is Transforming AR/AP Automation",
      excerpt: "Discover the efficiency gains from implementing intelligent OCR in your invoicing workflow.",
      image: {
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBagEIQe_WaONiYvYm65iL_VQns01wGUW6Kd0oGVzbe5tN2fUeEiffILG0iK3FPfMIXKrrOOJEO-alSfRgplHMx7e2V_cc7oUZYuVQ-Fg9AAXiOTiACIFqTToytmqN9XDJKJT6-jvT6pPsrMKGvjJ3SFBP7pbxJdshoZDVW8FUP3Z3ZlVccCdZGJ2tlSIGWaz02ZTJRMKvaoC6CZjadDdFv8jLMc32vVPzN5odrVHH4bsi2KEVKQTlmPxXs0Ivpm0n9tZXFHxySizI",
        alt: "Team collaborating in a modern office with laptops",
      },
      href: "/insights/ai-ar-ap",
    },
    {
      category: "Security",
      categoryVariant: "secondary",
      title: "Data Residency in the UAE for Financial SaaS",
      excerpt: "Understanding where your financial data sits and why it matters for regional compliance.",
      image: {
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGCvAJSZeuVFrijKHU0W8ruu0OHwBWRE8j4_8vc2aMgxFW2oIX4CLzI-is8CQ3tk2mf_cjRdrMlgjISjxy_PBSqy94pUloHo2pxL7gjnZxK_ljlo10TroUE-4E2ku6sSIoPkTi2TK1WL_P81SN4jszjf6-GIz2CHVrrsoLFBlAPNYn3JStxJ0TKfgfhxzTHlgO8x52ZOXgwZCTHPMAVny1Eq0Dc7tZTnjJFvditald7w4pH1uY4eQio_iNEABiP4gCgyAdScUIsho",
        alt: "Digital security and financial data concept",
      },
      href: "/insights/data-residency",
    },
  ] satisfies InsightPost[],
} as const;

/** Optional block — client heading; supporting lines map to stated capabilities. */
export const impactSection = {
  id: "impact",
  title: "The real impact of our services",
  lead: "How EVATRA supports your finance and compliance priorities.",
  highlights: [
    {
      title: "Standards and validation",
      text: "Global e-invoicing alignment with UAE-specific rules, gap assessment, and evaluation support.",
    },
    {
      title: "Automation and integration",
      text: "Automated generation, sending, and tracking with ERP, bank, and third-party connectivity.",
    },
    {
      title: "Trust and continuity",
      text: "Secure cloud storage, audit trails, and scalable infrastructure for ongoing improvement.",
    },
  ],
} as const;

export const logoCloudSection = {
  id: "logos",
  title: "Trusted by teams who take compliance seriously",
  names: [
    "Enterprise UAE",
    "Retail Group",
    "Industrial Co.",
    "Professional Services",
    "Holding Corp.",
  ],
} as const;

export const finalCtaSection = {
  id: "contact",
  title: "Let's Build Your Compliance-Ready Invoicing System",
  body: "Our experts will guide you through setup, integration, and compliance.",
  primaryCta: { label: "Get Started Now", href: "#contact" },
  secondaryCta: { label: "Speak to an Expert", href: "#contact" },
  callBox: {
    title: "Prefer a phone call?",
    description: "Reach our team directly for e-invoicing, compliance, and integration questions.",
    /** E.g. `tel:+97141234567` — leave empty to show only “Request a call back”. */
    phoneHref: "",
    /** Human-readable number for display, e.g. +971 4 123 4567 */
    phoneLabel: "",
    fallbackCta: { label: "Request a call back", href: "#contact" },
  },
} as const;

export const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Process", href: "/#process" },
      { label: "Compliance", href: "/#process" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Latest Insights", href: "/#insights" },
      { label: "Documentation", href: "#" },
      { label: "Support Center", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Compliance", href: "#" },
      { label: "Contact Us", href: "/#contact" },
    ],
  },
] as const;

export const footerTagline =
  "UAE e-invoicing solution for enterprises that need compliant, intelligent, and integrated invoicing.";

export const footerLegal = "© 2026 EVATRA UAE. All rights reserved. FTA Compliant E-Invoicing.";
