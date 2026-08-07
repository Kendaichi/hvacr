/**
 * Page registry for the "edit every text" CMS layer.
 *
 * Each `PageEntry` declares an editable route: its public `path`, in-code
 * `defaults` (the current copy, so the site renders identically before anything
 * is saved) and a `fields` schema that drives the generic admin editor.
 *
 * Public pages call `getPageContent(path, DEFAULT)` (DB override merged over the
 * default) and render from the returned object. The admin edits the same shape.
 */

export type SubField = {
  key: string;
  label: string;
  type: "text" | "textarea";
};

export type FieldSpec =
  | { key: string; label: string; type: "text" | "textarea"; hint?: string }
  | { key: string; label: string; type: "list"; item: SubField[]; hint?: string };

export type PageEntry = {
  key: string; // slug used in /admin/pages/[key]
  path: string; // public route
  label: string;
  group: string;
  fields: FieldSpec[];
  defaults: Record<string, unknown>;
};

/** SEO meta fields shared by every page. */
const SEO_FIELDS: FieldSpec[] = [
  { key: "metaTitle", label: "SEO Title", type: "text", hint: "Browser tab & search result title." },
  { key: "metaDescription", label: "SEO Description", type: "textarea", hint: "Search result snippet (~155 chars)." },
];

// ─── Home ──────────────────────────────────────────────────────────────────────

export type HomeContent = {
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryLabel: string;
  heroPrimaryHref: string;
  heroSecondaryLabel: string;
  heroSecondaryHref: string;
  stats: { value: string; label: string }[];
  brandsHeading: string;
  brandsIntro: string;
  industriesHeading: string;
  whyHeading: string;
  features: { title: string; desc: string }[];
  faqHeading: string;
  faqIntro: string;
  ctaHeading: string;
  ctaSubtitle: string;
  ctaPhoneLabel: string;
  ctaPhoneHref: string;
  ctaSecondaryLabel: string;
  ctaSecondaryHref: string;
};

export const HOME_DEFAULT: HomeContent = {
  metaTitle:
    "HVACR Group | Refrigeration & Air Conditioning Experts | Brisbane QLD",
  metaDescription:
    "Queensland's most trusted refrigeration and climate control group. Three specialist brands — Acro Refrigeration, Shelair & Koolacube — serving commercial and industrial clients since 1972.",
  heroEyebrow: "Trusted Trade Services Since 1972",
  heroTitle:
    "Queensland's Most Trusted Refrigeration & Climate Control Group",
  heroSubtitle:
    "Three specialist brands. One group. Serving commercial, industrial, healthcare and hospitality clients across QLD and NSW.",
  heroPrimaryLabel: "Explore Our Brands",
  heroPrimaryHref: "/brands",
  heroSecondaryLabel: "About Us",
  heroSecondaryHref: "/about",
  stats: [
    { value: "50+", label: "Years Experience" },
    { value: "3", label: "Specialist Brands" },
    { value: "1000s", label: "Projects Completed" },
    { value: "5-Year", label: "Workmanship Guarantee" },
  ],
  brandsHeading: "Three Brands. One Standard of Excellence.",
  brandsIntro:
    "Each brand is a specialist — united by HVACR Group's commitment to quality, compliance, and client relationships.",
  industriesHeading: "Industries We Serve",
  whyHeading: "Why Choose HVACR Group?",
  features: [
    { title: "Trusted Since 1972", desc: "Over five decades of trade excellence in Queensland." },
    { title: "5-Year Workmanship Guarantee", desc: "Industry-leading warranty on all installations." },
    { title: "ISO-Aligned Compliance", desc: "Rigorous quality and safety management systems." },
    { title: "End-to-End Service", desc: "From design and install to ongoing maintenance." },
    { title: "Australian Owned & Operated", desc: "Proudly local, serving QLD and NSW." },
    { title: "Veteran-Owned Business", desc: "Built on discipline, integrity and service." },
  ],
  faqHeading: "Frequently Asked Questions",
  faqIntro: "Common questions about our services, brands, and how we work.",
  ctaHeading: "Ready to speak with a specialist?",
  ctaSubtitle:
    "Our team is ready to help with refrigeration, air conditioning, or cold room solutions.",
  ctaPhoneLabel: "Call 1300 227 600",
  ctaPhoneHref: "tel:1300227600",
  ctaSecondaryLabel: "Send an Enquiry",
  ctaSecondaryHref: "/contact",
};

const HOME_FIELDS: FieldSpec[] = [
  ...SEO_FIELDS,
  { key: "heroEyebrow", label: "Hero — Eyebrow", type: "text" },
  { key: "heroTitle", label: "Hero — Title", type: "textarea" },
  { key: "heroSubtitle", label: "Hero — Subtitle", type: "textarea" },
  { key: "heroPrimaryLabel", label: "Hero — Primary button label", type: "text" },
  { key: "heroPrimaryHref", label: "Hero — Primary button link", type: "text" },
  { key: "heroSecondaryLabel", label: "Hero — Secondary button label", type: "text" },
  { key: "heroSecondaryHref", label: "Hero — Secondary button link", type: "text" },
  {
    key: "stats",
    label: "Stats bar",
    type: "list",
    item: [
      { key: "value", label: "Value", type: "text" },
      { key: "label", label: "Label", type: "text" },
    ],
  },
  { key: "brandsHeading", label: "Brands — Heading", type: "text" },
  { key: "brandsIntro", label: "Brands — Intro", type: "textarea" },
  { key: "industriesHeading", label: "Industries — Heading", type: "text" },
  { key: "whyHeading", label: "Why Choose — Heading", type: "text" },
  {
    key: "features",
    label: "Why Choose — Feature cards",
    type: "list",
    item: [
      { key: "title", label: "Title", type: "text" },
      { key: "desc", label: "Description", type: "textarea" },
    ],
  },
  { key: "faqHeading", label: "FAQ — Heading", type: "text" },
  { key: "faqIntro", label: "FAQ — Intro", type: "textarea" },
  { key: "ctaHeading", label: "CTA — Heading", type: "text" },
  { key: "ctaSubtitle", label: "CTA — Subtitle", type: "textarea" },
  { key: "ctaPhoneLabel", label: "CTA — Phone button label", type: "text" },
  { key: "ctaPhoneHref", label: "CTA — Phone button link", type: "text" },
  { key: "ctaSecondaryLabel", label: "CTA — Secondary button label", type: "text" },
  { key: "ctaSecondaryHref", label: "CTA — Secondary button link", type: "text" },
];

// ─── About ─────────────────────────────────────────────────────────────────────

export type AboutContent = {
  metaTitle: string;
  metaDescription: string;
  heroPrefix: string;
  heroAccent: string;
  heroSuffix: string;
  milestones: { year: string; label: string }[];
  quote: string;
  valuesHeading: string;
  values: { title: string; desc: string }[];
  credentials: { text: string }[];
};

export const ABOUT_DEFAULT: AboutContent = {
  metaTitle: "About HVACR Group | Trusted Trade Services Since 1972",
  metaDescription:
    "Learn about HVACR Group — Queensland's most trusted refrigeration and air conditioning holding company. Three specialist brands united since 1972.",
  heroPrefix: "Built on ",
  heroAccent: "Experience",
  heroSuffix: ". Focused on the Future.",
  milestones: [
    { year: "1972", label: "Acro Refrigeration established" },
    { year: "1993", label: "Shelair founded" },
    { year: "2015", label: "Koolacube launched" },
    { year: "Today", label: "United under HVACR Group" },
  ],
  quote:
    "Our growth strategy is simple — acquire, strengthen, and grow specialist trade service businesses while maintaining the values that built them.",
  valuesHeading: "Our Values",
  values: [
    { title: "Quality Workmanship", desc: "Every project is delivered to the highest standard of trade excellence, backed by our 5-year guarantee." },
    { title: "Compliance Confidence", desc: "ISO-aligned systems, ARCtick and QBCC licensed — ensuring complete regulatory confidence." },
    { title: "Long-Term Relationships", desc: "We don't do one-off jobs. We build partnerships that last decades." },
  ],
  credentials: [
    { text: "ARCtick Licensed" },
    { text: "QBCC Certified" },
    { text: "NSW Contractor" },
    { text: "Veteran-Owned" },
  ],
};

const ABOUT_FIELDS: FieldSpec[] = [
  ...SEO_FIELDS,
  { key: "heroPrefix", label: "Hero — Title (before highlight)", type: "text" },
  { key: "heroAccent", label: "Hero — Highlighted word", type: "text", hint: "Rendered with the accent underline." },
  { key: "heroSuffix", label: "Hero — Title (after highlight)", type: "text" },
  {
    key: "milestones",
    label: "Timeline milestones",
    type: "list",
    item: [
      { key: "year", label: "Year", type: "text" },
      { key: "label", label: "Label", type: "text" },
    ],
  },
  { key: "quote", label: "Pull quote", type: "textarea" },
  { key: "valuesHeading", label: "Values — Heading", type: "text" },
  {
    key: "values",
    label: "Values cards",
    type: "list",
    item: [
      { key: "title", label: "Title", type: "text" },
      { key: "desc", label: "Description", type: "textarea" },
    ],
  },
  {
    key: "credentials",
    label: "Credential badges",
    type: "list",
    item: [{ key: "text", label: "Badge", type: "text" }],
  },
];

// ─── Contact ───────────────────────────────────────────────────────────────────

export type ContactContent = {
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroPrefix: string;
  heroAccent: string;
  heroSuffix: string;
  heroSubtitle: string;
  formHeading: string;
  detailsHeading: string;
  note: string;
};

export const CONTACT_DEFAULT: ContactContent = {
  metaTitle: "Contact HVACR Group | 1300 227 600 | Kelvin Grove QLD",
  metaDescription:
    "Get in touch with HVACR Group for refrigeration, air conditioning and cold room enquiries. Call 1300 227 600 or visit us in Kelvin Grove, Brisbane.",
  heroEyebrow: "Got any more questions?",
  heroPrefix: "",
  heroAccent: "Contact",
  heroSuffix: " Us.",
  heroSubtitle:
    "We'd love to hear from you. Reach out for a quote, enquiry, or to discuss your project.",
  formHeading: "Get in Touch",
  detailsHeading: "Contact Details",
  note: "For brand-specific enquiries, please select the relevant option in the enquiry form.",
};

const CONTACT_FIELDS: FieldSpec[] = [
  ...SEO_FIELDS,
  { key: "heroEyebrow", label: "Hero — Eyebrow", type: "text" },
  { key: "heroPrefix", label: "Hero — Title (before highlight)", type: "text" },
  { key: "heroAccent", label: "Hero — Highlighted word", type: "text" },
  { key: "heroSuffix", label: "Hero — Title (after highlight)", type: "text" },
  { key: "heroSubtitle", label: "Hero — Subtitle", type: "textarea" },
  { key: "formHeading", label: "Form heading", type: "text" },
  { key: "detailsHeading", label: "Contact details heading", type: "text" },
  { key: "note", label: "Footnote under contact details", type: "textarea" },
];

// ─── Brands ────────────────────────────────────────────────────────────────────

export type BrandsContent = {
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroPrefix: string;
  heroAccent: string;
  heroSuffix: string;
  heroSubtitle: string;
};

export const BRANDS_DEFAULT: BrandsContent = {
  metaTitle: "Our Brands | Acro Refrigeration, Shelair & Koolacube",
  metaDescription:
    "Discover HVACR Group's three specialist brands: Acro Refrigeration, Shelair air conditioning, and Koolacube relocatable cold rooms. Trusted across QLD and NSW.",
  heroEyebrow: "See where we Excel",
  heroPrefix: "Our Brand ",
  heroAccent: "Portfolio",
  heroSuffix: ".",
  heroSubtitle:
    "Three specialist brands, each a leader in their field — united by HVACR Group's commitment to excellence.",
};

const HERO_ONLY_FIELDS: FieldSpec[] = [
  ...SEO_FIELDS,
  { key: "heroEyebrow", label: "Hero — Eyebrow", type: "text" },
  { key: "heroPrefix", label: "Hero — Title (before highlight)", type: "text" },
  { key: "heroAccent", label: "Hero — Highlighted word", type: "text" },
  { key: "heroSuffix", label: "Hero — Title (after highlight)", type: "text" },
  { key: "heroSubtitle", label: "Hero — Subtitle", type: "textarea" },
];

// ─── Careers ───────────────────────────────────────────────────────────────────

export type CareersContent = {
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroPrefix: string;
  heroAccent: string;
  heroSuffix: string;
  heroSubtitle: string;
  whyHeading: string;
  whyIntro: string;
  reasons: { title: string; desc: string }[];
  openingsHeading: string;
  openingsIntro: string;
  noOpenings: string;
  ctaHeading: string;
  ctaIntro: string;
  ctaButton: string;
};

export const CAREERS_DEFAULT: CareersContent = {
  metaTitle: "Careers at HVACR Group | HVAC Jobs in QLD & NSW",
  metaDescription:
    "Join HVACR Group — one of Queensland's leading refrigeration and air conditioning employers. Explore career opportunities across Acro Refrigeration, Shelair and Koolacube.",
  heroEyebrow: "Grow your career with us",
  heroPrefix: "Join the ",
  heroAccent: "HVACR Group Family",
  heroSuffix: ".",
  heroSubtitle:
    "Build your career with one of Queensland's most respected trade services groups.",
  whyHeading: "Why Work With Us",
  whyIntro:
    "We invest in our people because they're the foundation of everything we do.",
  reasons: [
    { title: "Family Culture", desc: "We're a tight-knit group that values respect, collaboration and looking after our people." },
    { title: "Career Growth", desc: "Structured pathways for apprentices, tradespeople and managers across three specialist brands." },
    { title: "Industry Leaders", desc: "Work with the best equipment, systems and clients in the refrigeration and HVAC sector." },
  ],
  openingsHeading: "Current Openings",
  openingsIntro: "Explore available positions across our three specialist brands.",
  noOpenings:
    "No positions are currently listed. Check back soon or send a speculative application below.",
  ctaHeading: "Ready to Apply?",
  ctaIntro: "Send your resume and a cover letter to our recruitment team.",
  ctaButton: "Submit Your Application",
};

const CAREERS_FIELDS: FieldSpec[] = [
  ...SEO_FIELDS,
  { key: "heroEyebrow", label: "Hero — Eyebrow", type: "text" },
  { key: "heroPrefix", label: "Hero — Title (before highlight)", type: "text" },
  { key: "heroAccent", label: "Hero — Highlighted word", type: "text" },
  { key: "heroSuffix", label: "Hero — Title (after highlight)", type: "text" },
  { key: "heroSubtitle", label: "Hero — Subtitle", type: "textarea" },
  { key: "whyHeading", label: "Why Work — Heading", type: "text" },
  { key: "whyIntro", label: "Why Work — Intro", type: "textarea" },
  {
    key: "reasons",
    label: "Why Work — Reason cards",
    type: "list",
    item: [
      { key: "title", label: "Title", type: "text" },
      { key: "desc", label: "Description", type: "textarea" },
    ],
  },
  { key: "openingsHeading", label: "Openings — Heading", type: "text" },
  { key: "openingsIntro", label: "Openings — Intro", type: "textarea" },
  { key: "noOpenings", label: "Openings — Empty state text", type: "textarea" },
  { key: "ctaHeading", label: "CTA — Heading", type: "text" },
  { key: "ctaIntro", label: "CTA — Intro", type: "textarea" },
  { key: "ctaButton", label: "CTA — Button label", type: "text" },
];

// ─── FAQs ──────────────────────────────────────────────────────────────────────

export type FaqsContent = {
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroPrefix: string;
  heroAccent: string;
  heroSuffix: string;
  heroSubtitle: string;
  listEyebrow: string;
  listHeading: string;
  listIntro: string;
  emptyHeading: string;
  emptyText: string;
  ctaEyebrow: string;
  ctaHeading: string;
  ctaIntro: string;
};

export const FAQS_DEFAULT: FaqsContent = {
  metaTitle: "FAQs | HVACR Group",
  metaDescription:
    "Answers to the most common questions about HVACR Group's services, licensing, coverage, and trade processes.",
  heroEyebrow: "Got Questions?",
  heroPrefix: "Frequently Asked ",
  heroAccent: "Questions",
  heroSuffix: ".",
  heroSubtitle:
    "Can't find what you're looking for? Call us on 1300 227 600 and we'll be happy to help.",
  listEyebrow: "All Answers",
  listHeading: "Common Questions",
  listIntro:
    "Everything you need to know about working with HVACR Group — from first enquiry to ongoing support.",
  emptyHeading: "No FAQs published yet",
  emptyText:
    "Check back soon — or reach out directly and we'll answer your question personally.",
  ctaEyebrow: "Still Unsure?",
  ctaHeading: "Talk to Our Team Directly",
  ctaIntro:
    "Our trade specialists are available Monday to Friday, 7am – 5pm. For emergencies, we're available 24/7.",
};

const FAQS_FIELDS: FieldSpec[] = [
  ...SEO_FIELDS,
  { key: "heroEyebrow", label: "Hero — Eyebrow", type: "text" },
  { key: "heroPrefix", label: "Hero — Title (before highlight)", type: "text" },
  { key: "heroAccent", label: "Hero — Highlighted word", type: "text" },
  { key: "heroSuffix", label: "Hero — Title (after highlight)", type: "text" },
  { key: "heroSubtitle", label: "Hero — Subtitle", type: "textarea" },
  { key: "listEyebrow", label: "List — Eyebrow", type: "text" },
  { key: "listHeading", label: "List — Heading", type: "text" },
  { key: "listIntro", label: "List — Intro", type: "textarea" },
  { key: "emptyHeading", label: "Empty state — Heading", type: "text" },
  { key: "emptyText", label: "Empty state — Text", type: "textarea" },
  { key: "ctaEyebrow", label: "CTA — Eyebrow", type: "text" },
  { key: "ctaHeading", label: "CTA — Heading", type: "text" },
  { key: "ctaIntro", label: "CTA — Intro", type: "textarea" },
];

// ─── Services ──────────────────────────────────────────────────────────────────

export type ServicesContent = {
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroPrefix: string;
  heroAccent: string;
  heroSuffix: string;
  heroSubtitle: string;
  capabilitiesEyebrow: string;
  capabilitiesHeading: string;
  capabilitiesIntro: string;
  whyEyebrow: string;
  whyHeading: string;
  whyIntro: string;
  whyChoose: { text: string }[];
  statBigNumber: string;
  statBigText: string;
  stat1Number: string;
  stat1Text: string;
  stat2Number: string;
  stat2Text: string;
  ctaEyebrow: string;
  ctaHeading: string;
  ctaIntro: string;
};

export const SERVICES_DEFAULT: ServicesContent = {
  metaTitle: "Our Services | HVACR Group",
  metaDescription:
    "Comprehensive HVAC and refrigeration services across Queensland — commercial air conditioning, cold room construction, industrial cooling, and 24/7 emergency repairs.",
  heroEyebrow: "What We Do",
  heroPrefix: "Trade Services Built for ",
  heroAccent: "Business",
  heroSuffix: ".",
  heroSubtitle:
    "From commercial air conditioning to industrial refrigeration — we deliver end-to-end HVAC solutions across Queensland and New South Wales.",
  capabilitiesEyebrow: "Our Capabilities",
  capabilitiesHeading: "Specialist Services, Every Trade",
  capabilitiesIntro:
    "Three specialist brands operating as one. Whatever the scope, our teams have the licensing, equipment, and experience to deliver.",
  whyEyebrow: "Why HVACR Group",
  whyHeading: "The Credentials That Matter",
  whyIntro:
    "When you engage HVACR Group, you get the backing of three specialist brands — combined experience, shared resources, and a single point of accountability.",
  whyChoose: [
    { text: "50+ years of combined trade experience" },
    { text: "ARCtick & QBCC licensed technicians" },
    { text: "ISO-aligned quality management" },
    { text: "Serving QLD & NSW" },
    { text: "Dedicated account management" },
    { text: "Transparent, fixed-price quoting" },
  ],
  statBigNumber: "50+",
  statBigText: "Years of combined trade experience across our three brands.",
  stat1Number: "QLD",
  stat1Text: "& NSW coverage",
  stat2Number: "24/7",
  stat2Text: "Emergency response",
  ctaEyebrow: "Ready to Start?",
  ctaHeading: "Speak to a Trade Specialist Today",
  ctaIntro:
    "Get a no-obligation quote for your next project. Our team responds within one business day.",
};

const SERVICES_FIELDS: FieldSpec[] = [
  ...SEO_FIELDS,
  { key: "heroEyebrow", label: "Hero — Eyebrow", type: "text" },
  { key: "heroPrefix", label: "Hero — Title (before highlight)", type: "text" },
  { key: "heroAccent", label: "Hero — Highlighted word", type: "text" },
  { key: "heroSuffix", label: "Hero — Title (after highlight)", type: "text" },
  { key: "heroSubtitle", label: "Hero — Subtitle", type: "textarea" },
  { key: "capabilitiesEyebrow", label: "Capabilities — Eyebrow", type: "text" },
  { key: "capabilitiesHeading", label: "Capabilities — Heading", type: "text" },
  { key: "capabilitiesIntro", label: "Capabilities — Intro", type: "textarea" },
  { key: "whyEyebrow", label: "Why — Eyebrow", type: "text" },
  { key: "whyHeading", label: "Why — Heading", type: "text" },
  { key: "whyIntro", label: "Why — Intro", type: "textarea" },
  {
    key: "whyChoose",
    label: "Why — Checklist",
    type: "list",
    item: [{ key: "text", label: "Item", type: "text" }],
  },
  { key: "statBigNumber", label: "Stat box — Big number", type: "text" },
  { key: "statBigText", label: "Stat box — Big text", type: "textarea" },
  { key: "stat1Number", label: "Stat box — Stat 1 number", type: "text" },
  { key: "stat1Text", label: "Stat box — Stat 1 text", type: "text" },
  { key: "stat2Number", label: "Stat box — Stat 2 number", type: "text" },
  { key: "stat2Text", label: "Stat box — Stat 2 text", type: "text" },
  { key: "ctaEyebrow", label: "CTA — Eyebrow", type: "text" },
  { key: "ctaHeading", label: "CTA — Heading", type: "text" },
  { key: "ctaIntro", label: "CTA — Intro", type: "textarea" },
];

// ─── Registry ──────────────────────────────────────────────────────────────────

export const PAGES: PageEntry[] = [
  { key: "home", path: "/", label: "Home", group: "Main pages", fields: HOME_FIELDS, defaults: HOME_DEFAULT },
  { key: "about", path: "/about", label: "About", group: "Main pages", fields: ABOUT_FIELDS, defaults: ABOUT_DEFAULT },
  { key: "contact", path: "/contact", label: "Contact", group: "Main pages", fields: CONTACT_FIELDS, defaults: CONTACT_DEFAULT },
  { key: "services", path: "/services", label: "Services", group: "Main pages", fields: SERVICES_FIELDS, defaults: SERVICES_DEFAULT },
  { key: "brands", path: "/brands", label: "Brands", group: "Collections", fields: HERO_ONLY_FIELDS, defaults: BRANDS_DEFAULT },
  { key: "careers", path: "/careers", label: "Careers", group: "Collections", fields: CAREERS_FIELDS, defaults: CAREERS_DEFAULT },
  { key: "faqs", path: "/faqs", label: "FAQs", group: "Collections", fields: FAQS_FIELDS, defaults: FAQS_DEFAULT },
];

export function pageByKey(key: string): PageEntry | undefined {
  return PAGES.find((p) => p.key === key);
}
