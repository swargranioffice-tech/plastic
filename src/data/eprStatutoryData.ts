export type PiboEntityType = 'producer' | 'importer' | 'brand_owner';

export type FinancialYearKey = 'FY2024-25' | 'FY2025-26' | 'FY2026-27' | 'FY2027-28';

export interface PlasticCategoryInfo {
  id: 'cat1' | 'cat2' | 'cat3' | 'cat4';
  code: string;
  name: string;
  shortName: string;
  definition: string;
  examples: string;
  recyclingRates: Record<FinancialYearKey, number>;
  pcrRates: Record<'FY2025-26' | 'FY2026-27' | 'FY2027-28' | 'FY2028-29', number | null>;
}

export const PLASTIC_CATEGORIES: PlasticCategoryInfo[] = [
  {
    id: 'cat1',
    code: 'Category I',
    name: 'Rigid Plastic Packaging',
    shortName: 'Rigid',
    definition:
      'Rigid plastic packaging containers, jars, bottles, drums, crates, and closures manufactured from PET, HDPE, PP, LDPE, or PS.',
    examples: 'Beverage PET bottles, cosmetic jars, HDPE drums, dairy tubs, thermoformed trays',
    recyclingRates: {
      'FY2024-25': 50,
      'FY2025-26': 60,
      'FY2026-27': 70,
      'FY2027-28': 80,
    },
    pcrRates: {
      'FY2025-26': 30,
      'FY2026-27': 40,
      'FY2027-28': 50,
      'FY2028-29': 60,
    },
  },
  {
    id: 'cat2',
    code: 'Category II',
    name: 'Flexible Plastic Packaging',
    shortName: 'Flexible',
    definition:
      'Single-layer or multi-layer (more than one layer of different types of plastic only) flexible packaging, plastic sheets, covers, and carry bags.',
    examples: 'Shrink wraps, stretch films, courier bags, mono-material pouches, carry bags, sachets',
    recyclingRates: {
      'FY2024-25': 30,
      'FY2025-26': 40,
      'FY2026-27': 50,
      'FY2027-28': 60,
    },
    pcrRates: {
      'FY2025-26': 10,
      'FY2026-27': 10,
      'FY2027-28': 20,
      'FY2028-29': 20,
    },
  },
  {
    id: 'cat3',
    code: 'Category III',
    name: 'Multi-Layered Plastic (MLP)',
    shortName: 'Multi-Layered',
    definition:
      'Multi-layered plastic packaging comprising at least one layer of plastic bonded with at least one layer of non-plastic material.',
    examples: 'Metallized snack wrappers, foil-lined pouches, aseptic beverage cartons, blister packs',
    recyclingRates: {
      'FY2024-25': 30,
      'FY2025-26': 40,
      'FY2026-27': 50,
      'FY2027-28': 60,
    },
    pcrRates: {
      'FY2025-26': 5,
      'FY2026-27': 5,
      'FY2027-28': 10,
      'FY2028-29': 10,
    },
  },
  {
    id: 'cat4',
    code: 'Category IV',
    name: 'Compostable Plastic Packaging',
    shortName: 'Compostable',
    definition:
      'Plastic sheets or packaging and carry bags made from CPCB-certified compostable plastics conforming to IS/ISO 17088 standards.',
    examples: 'Certified compostable carry bags, biodegradable produce wraps, compostable mailer bags',
    recyclingRates: {
      'FY2024-25': 50,
      'FY2025-26': 60,
      'FY2026-27': 70,
      'FY2027-28': 80,
    },
    pcrRates: {
      'FY2025-26': null,
      'FY2026-27': null,
      'FY2027-28': null,
      'FY2028-29': null,
    },
  },
];

export const REUSE_TARGETS_CAT_I = [
  {
    sizeBracket: '≥ 0.9 L and < 4.9 L (or ≥ 0.9 kg and < 4.9 kg)',
    fy2526: '10%',
    fy2627: '15%',
    fy2728: '20%',
    fy2829: '25%',
  },
  {
    sizeBracket: '≥ 4.9 L (or ≥ 4.9 kg)',
    fy2526: '70%',
    fy2627: '75%',
    fy2728: '80%',
    fy2829: '85%',
  },
];

export interface CpcbFeeSlab {
  rangeLabel: string;
  maxTonnes: number;
  registrationFeeInr: number;
  annualProcessingFeeInr: number;
}

export const CPCB_FEE_SLABS: CpcbFeeSlab[] = [
  {
    rangeLabel: 'Up to 1,000 TPA',
    maxTonnes: 1000,
    registrationFeeInr: 10000,
    annualProcessingFeeInr: 2500,
  },
  {
    rangeLabel: '1,000 to 10,000 TPA',
    maxTonnes: 10000,
    registrationFeeInr: 20000,
    annualProcessingFeeInr: 5000,
  },
  {
    rangeLabel: 'Above 10,000 TPA',
    maxTonnes: Infinity,
    registrationFeeInr: 50000,
    annualProcessingFeeInr: 12500,
  },
];

export function getCpcbFeeSlab(totalTonnes: number): CpcbFeeSlab {
  if (totalTonnes <= 1000) return CPCB_FEE_SLABS[0];
  if (totalTonnes <= 10000) return CPCB_FEE_SLABS[1];
  return CPCB_FEE_SLABS[2];
}

export const EC_REFUND_SCHEDULE = [
  {
    window: 'Within 1 year of default',
    refundPercent: '75%',
    note: 'Carried-forward EPR shortfall fulfilled via verified PWP certificates in Year +1',
  },
  {
    window: 'Within 2 years of default',
    refundPercent: '60%',
    note: 'Carried-forward EPR shortfall fulfilled within Year +2 on the CPCB portal',
  },
  {
    window: 'Within 3 years of default',
    refundPercent: '40%',
    note: 'Final refund window before forfeiture under CPCB EC Guidelines',
  },
  {
    window: 'Beyond 3 years',
    refundPercent: '0%',
    note: 'Deposited Environmental Compensation is forfeited; legal action may continue',
  },
];

export const COMPLIANCE_PROCESS_STEPS = [
  {
    number: '01',
    title: 'Entity Audit & Category Classification',
    description:
      'Audit two financial years of purchase, import, and sales invoices to classify packaging across Categories I–IV and apply Q1, Q2, and Q3 deductions.',
    deliverable: 'Audited Category I–IV Tonnage Ledger',
  },
  {
    number: '02',
    title: 'CPCB / SPCB Centralized Portal Registration',
    description:
      'Prepare GST, PAN, IEC, CIN, DIC/MSME, and Consent to Operate documents and file the PIBO application on the centralized CPCB EPR portal.',
    deliverable: 'Official EPR Registration Certificate',
  },
  {
    number: '03',
    title: 'Verified EPR Certificate & PCR Procurement',
    description:
      'Source category-matched recycling and end-of-life EPR certificates from 490+ vetted, CPCB-authorized Plastic Waste Processors (PWPs) with full invoice traceability.',
    deliverable: 'Transferred Portal EPR Credits',
  },
  {
    number: '04',
    title: 'Rule 11(1A) Labelling & June 30 Annual Return',
    description:
      'Align packaging QR/barcode disclosures under Rule 11(1A), reconcile quarterly transactions, and file your statutory Annual Return ahead of June 30.',
    deliverable: 'CPCB Annual Return Acknowledgement',
  },
];

export const TRUST_METRICS = [
  { value: '500+', label: 'Clients Served', detail: 'PIBOs across FMCG, Pharma, Retail & Industrial' },
  { value: '490+', label: 'Verified Recyclers & PROs', detail: 'CPCB-authorized PWP partner network' },
  { value: '100%', label: 'Compliance Rate', detail: 'Zero defaulted Annual Returns on CPCB portal' },
  { value: 'Pan-India', label: 'CPCB & SPCB Coverage', detail: 'All 28 States & 8 Union Territories' },
];

export interface CaseOutcome {
  id: string;
  sector: string;
  entityType: string;
  headlineMetric: string;
  quote: string;
  authorName: string;
  authorRole: string;
  companyName: string;
  location: string;
}

export const CLIENT_OUTCOMES: CaseOutcome[] = [
  {
    id: 'fmcg-rigid-flexible',
    sector: 'Packaged Foods & Beverages',
    entityType: 'Brand Owner (CPCB Multi-State)',
    headlineMetric: '1,420 MT Cat I & II Fulfilled · 18 Days Ahead of June 30',
    quote:
      'Our previous vendor left us with unverified recycler invoices and a Cat II shortfall two weeks before filing. EPR Bazaar reconciled our Q1/Q2 ledgers, transferred verified PWP certificates across 4 states, and closed our CPCB Annual Return with zero EC liability.',
    authorName: 'Rajeshwar Kulkarni',
    authorRole: 'Head of Regulatory Affairs',
    companyName: 'Vindhya Agro Foods Pvt. Ltd.',
    location: 'Pune, Maharashtra',
  },
  {
    id: 'pharma-importer',
    sector: 'Pharmaceuticals & Medical Devices',
    entityType: 'Importer & Brand Owner',
    headlineMetric: '100% Custom-Cleared Import Compliance · Zero EC Notices',
    quote:
      'Navigating Importer EPR registration alongside Cat III blister-pack obligations required precise separation of registered Brand Owner supplies (Q3). EPR Bazaar structured our CPCB dossier and onboarded Rule 11(1A) QR disclosures across 64 SKUs.',
    authorName: 'Ananya Chatterjee',
    authorRole: 'VP Supply Chain & Quality',
    companyName: 'Medivance Formulations Ltd.',
    location: 'Kolkata, West Bengal',
  },
  {
    id: 'industrial-producer',
    sector: 'Polymer Converters & Packaging',
    entityType: 'Producer (Cat I & Cat II)',
    headlineMetric: '38% Reduction in Net Obligation via Validated Q3 Deductions',
    quote:
      'Before working with Nyanvi Ecoclean, we were over-reporting plastic supplied to already-registered Brand Owners. Their audit of our B2B sales register cut our net Producer EPR target accurately and unlocked predictable quarterly credit procurement.',
    authorName: 'Vikramjit Singh Gill',
    authorRole: 'Director — Operations',
    companyName: 'Shivalik Polyfilms India Pvt. Ltd.',
    location: 'Baddi, Himachal Pradesh',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
  reference: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Who is legally required to obtain Plastic Waste EPR Registration in India?',
    answer:
      'Under the Plastic Waste Management (PWM) Rules, 2016 (amended up to 2025), four classes of entities must register on the centralized CPCB EPR portal: Producers (P) manufacturing plastic packaging, Importers (I) bringing in plastic packaging or packaged goods, Brand Owners (BO) selling products under a registered brand/trademark (excluding micro and small enterprises where statutorily exempted), and Plastic Waste Processors (PWPs). Entities operating in 1–2 States register with the respective SPCB/PCC, while operations across more than 2 States require CPCB registration.',
    reference: 'PWM (Amendment) Rules, Schedule II — Clause 4 & 6',
  },
  {
    question: 'How are Category I–IV EPR targets calculated using the Q1, Q2, and Q3 formula?',
    answer:
      'For Producers and Importers, the Eligible Quantity Q = Q1 + Q2 − Q3, where Q1 is the average plastic packaging sold/imported over the preceding two financial years, Q2 is the average pre-consumer plastic packaging waste generated in those two years, and Q3 is the quantity supplied to registered Brand Owners in the previous financial year. For Brand Owners, Q = Q1 + Q2 (virgin plastic packaging purchased and introduced plus pre-consumer waste). From FY 2023–24 onwards, the annual EPR obligation is 100% of Q.',
    reference: 'Schedule II — Clause 7.1, 7.2 & 7.3',
  },
  {
    question: 'What are the mandatory Annual Return filing deadlines for PIBOs and PWPs?',
    answer:
      'Plastic Waste Processors (PWPs) must file their Annual Return for the preceding financial year by April 30. Producers, Importers, and Brand Owners (PIBOs) must acquire sufficient category-wise EPR certificates from registered PWPs and submit their Annual Return on the centralized CPCB portal by June 30 every year.',
    reference: 'CPCB Centralized EPR Portal SOP',
  },
  {
    question: 'What is the Rule 11(1A) packaging labelling and QR/barcode requirement?',
    answer:
      'Effective July 1, 2025 under the PWM (Amendment) Rules, 2025, PIBOs must disclose their EPR Registration Number and statutory plastic packaging details on rigid, multi-layered, and flexible packaging either via direct printing, a scannable Barcode, a QR Code, a Product Information Brochure, or a CPCB-issued Unique Number—enabling real-time regulatory traceability across the supply chain.',
    reference: 'PWM (Amendment) Rules, 2025 — Rule 11(1A)',
  },
  {
    question: 'What happens if a PIBO misses its EPR target, and can Environmental Compensation (EC) be refunded?',
    answer:
      'Unfulfilled EPR targets attract Environmental Compensation (EC) levied per Metric Tonne of shortfall (escalating across 1st, 2nd, and 3rd defaults) and the shortfall is carried forward—paying EC does not extinguish the obligation. However, if the PIBO fulfills the carried-forward target via verified EPR certificates within 1 year, 75% of the EC is refunded; within 2 years, 60% is refunded; and within 3 years, 40% is refunded. After 3 years, the entire EC is forfeited.',
    reference: 'CPCB EC Guidelines — Clause 9',
  },
  {
    question: 'Can EPR certificates from one category be used to offset another category?',
    answer:
      'No. EPR targets are strictly category-specific across Categories I (Rigid), II (Flexible), III (Multi-Layered Plastic), and IV (Compostable). Surplus certificates in one category cannot be cross-adjusted against a shortfall in another category, though surplus certificates within the same category can be carried forward or traded within statutory portal limits.',
    reference: 'Schedule II — Clause 8.5',
  },
];
