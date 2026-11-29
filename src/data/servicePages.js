/**
 * servicePages.js — Structured content for every service route.
 * Each key corresponds to the route path exactly as defined in navigation.js.
 * Used by ServicePage.jsx to render page-specific content.
 */

export const SERVICE_PAGES = {
  /* ─────────────── TAXATION ─────────────── */
  '/taxation-services/': {
    title: 'Taxation Services',
    subtitle: 'Complete Tax Solutions for Individuals & Businesses in Pakistan',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro:
      'Pakistan Business Consultants (PBC) offers comprehensive taxation services to help individuals and corporations remain fully compliant with FBR (Federal Board of Revenue) regulations. Our team of Chartered Management Accountants, Advocates, and tax professionals ensures timely filings, accurate documentation, and optimal tax planning.',
    services: [
      { title: 'Income Tax Return Filing', desc: 'Preparation and filing of annual income tax returns for salaried individuals, businesses, and companies under FBR regulations.' },
      { title: 'Sales Tax Registration & Filing', desc: 'Complete sales tax registration with FBR and monthly return filing for supply-chain businesses.' },
      { title: 'SRB Sales Tax (Services)', desc: 'Registration and return filing under Sindh Revenue Board for service-based businesses.' },
      { title: 'Tax Planning & Advisory', desc: 'Strategic tax planning to minimise liability while maintaining full legal compliance.' },
      { title: 'Withholding Tax Compliance', desc: 'Calculation, deduction, deposit, and reconciliation of withholding taxes.' },
      { title: 'Tax Audits & Assessments', desc: 'Representation before tax authorities, handling notices, audits, and assessment orders.' },
    ],
    relatedLinks: [
      { label: 'Income Tax', to: '/income-tax-services-in-karachi-pakistan/' },
      { label: 'Sales Tax on Supplies', to: '/sales-tax-on-supplies-services-in-karachi/' },
      { label: 'Sales Tax Services (SRB)', to: '/sales-tax-services-srb-in-karachi/' },
    ],
    ctaText: 'Get a Free Consultation',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Taxation Services' }],
  },

  '/income-tax-services-in-karachi-pakistan/': {
    title: 'Income Tax Services in Karachi, Pakistan',
    subtitle: 'Professional FBR Income Tax Filing & Compliance Experts',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro:
      'We provide professional Income Tax services in Pakistan to help individuals and businesses stay compliant with FBR regulations. Our experts handle tax filing, return submission, and tax planning efficiently. Avoid penalties and maximise your tax savings with our expert guidance. We ensure accurate documentation and timely submissions every time.',
    services: [
      { title: 'Individual Tax Returns', desc: 'Complete preparation and e-filing of individual income tax returns (IT-1, IT-2) with FBR.' },
      { title: 'Company Tax Returns', desc: 'Corporate income tax return filing for private limited, SMC, and public companies.' },
      { title: 'AOP & Partnership Returns', desc: 'Tax returns for Associations of Persons (AOP) and partnership firms.' },
      { title: 'NTN Registration', desc: 'Obtaining National Tax Number (NTN) for new taxpayers quickly and accurately.' },
      { title: 'Tax Notices & Representations', desc: 'Handling FBR notices, audit queries, and assessments on your behalf.' },
      { title: 'Tax Refund Claims', desc: 'Preparation and follow-up of income tax refund applications.' },
    ],
    relatedLinks: [
      { label: 'Taxation Services', to: '/taxation-services/' },
      { label: 'Sales Tax on Supplies', to: '/sales-tax-on-supplies-services-in-karachi/' },
      { label: 'Sales Tax Services (SRB)', to: '/sales-tax-services-srb-in-karachi/' },
    ],
    ctaText: 'Request Income Tax Consultation',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Taxation', to: '/taxation-services/' }, { label: 'Income Tax Services' }],
  },

  '/sales-tax-on-supplies-services-in-karachi/': {
    title: 'Sales Tax on Supplies Services in Karachi',
    subtitle: 'FBR Sales Tax Registration, Filing & Compliance for Supply Businesses',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro:
      'Our Sales Tax on Supplies services ensure your business remains fully compliant with FBR laws. We assist with sales tax registration, filing, and proper invoice management. Our team helps reduce errors and avoid costly penalties. We manage your monthly and annual sales tax returns with accuracy.',
    services: [
      { title: 'Sales Tax Registration', desc: 'Registration with FBR as a registered supplier including STN issuance.' },
      { title: 'Monthly ST-3 Return Filing', desc: 'Preparation and submission of monthly sales tax returns.' },
      { title: 'Input-Output Tax Reconciliation', desc: 'Matching input and output tax to avoid excess liabilities.' },
      { title: 'Sales Tax Invoicing Compliance', desc: 'Guidance on proper sales tax invoice formats and record-keeping.' },
      { title: 'Audit Representation', desc: 'Representation before FBR during sales tax audits.' },
      { title: 'De-Registration', desc: 'Assistance with sales tax de-registration when required.' },
    ],
    relatedLinks: [
      { label: 'Taxation Services', to: '/taxation-services/' },
      { label: 'Income Tax', to: '/income-tax-services-in-karachi-pakistan/' },
      { label: 'Sales Tax Services (SRB)', to: '/sales-tax-services-srb-in-karachi/' },
    ],
    ctaText: 'Request Sales Tax Consultation',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Taxation', to: '/taxation-services/' }, { label: 'Sales Tax on Supplies' }],
  },

  '/sales-tax-services-srb-in-karachi/': {
    title: 'Sales Tax Services (SRB) in Karachi',
    subtitle: 'Sindh Revenue Board Sales Tax Registration & Filing Experts',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro:
      'We offer complete Sales Tax on Services solutions under provincial authorities like SRB (Sindh Revenue Board). Our services include registration, return filing, and compliance management for service-based businesses.',
    services: [
      { title: 'SRB Registration', desc: 'Sindh Revenue Board registration for service providers operating in Sindh.' },
      { title: 'Monthly SRB Return Filing', desc: 'Timely monthly return filing under SRB to avoid penalties.' },
      { title: 'Tax Invoice Compliance', desc: 'Guidance on SRB-compliant invoice formats and filing requirements.' },
      { title: 'SRB Audit Assistance', desc: 'Support during SRB audit proceedings and representation before authorities.' },
      { title: 'Penalty Waiver Applications', desc: 'Drafting and filing applications for waiver of penalties.' },
      { title: 'Input Adjustment Claims', desc: 'Claiming admissible input tax adjustments under SRB laws.' },
    ],
    relatedLinks: [
      { label: 'Taxation Services', to: '/taxation-services/' },
      { label: 'Income Tax', to: '/income-tax-services-in-karachi-pakistan/' },
      { label: 'Sales Tax on Supplies', to: '/sales-tax-on-supplies-services-in-karachi/' },
    ],
    ctaText: 'Request SRB Tax Consultation',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Taxation', to: '/taxation-services/' }, { label: 'Sales Tax Services (SRB)' }],
  },

  /* ─────────────── CUSTOMS ─────────────── */
  '/customs-and-psw-services-in-karachi/': {
    title: 'Customs & PSW Services in Karachi',
    subtitle: 'Reliable Customs Clearance, Documentation & Trade Compliance Experts',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro:
      'We provide reliable Customs Services for import and export businesses in Pakistan. Our team assists with customs clearance, documentation, and duty calculations. Avoid delays and extra costs with our expert handling of shipments through WEBOC/PSW.',
    services: [
      { title: 'PSW / WEBOC Registration', desc: 'Registration on Pakistan Single Window (PSW) / WEBOC for traders and clearing agents.' },
      { title: 'Import & Export Clearance', desc: 'End-to-end customs clearance for all types of commercial goods.' },
      { title: 'Duty Drawback', desc: 'Claiming customs duty drawback on exported manufactured goods.' },
      { title: 'Duty Refund', desc: 'Refund of excess customs duty paid due to errors or over-valuation.' },
      { title: 'DTRE Approval', desc: 'Duty & Tax Remission for Exporters (DTRE) scheme application and management.' },
      { title: 'EOU Approval', desc: 'Export-Oriented Unit (EOU) approval processing and compliance.' },
      { title: 'Custom Audit', desc: 'Representation during customs post-clearance audit proceedings.' },
    ],
    relatedLinks: [
      { label: 'PSW Id Registration', to: '/weboc-id-registration/' },
      { label: 'Custom Duty Drawback', to: '/custom-duty-drawback/' },
      { label: 'Custom Duty Refund', to: '/custom-duty-refund/' },
      { label: 'DTRE Approval', to: '/dtre-registration/' },
      { label: 'EOU Approval', to: '/eou-approval/' },
    ],
    ctaText: 'Request Customs Consultation',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Customs & PSW Services' }],
  },

  '/weboc-id-registration/': {
    title: 'PSW / WEBOC Id Registration',
    subtitle: 'Register on Pakistan Single Window for Seamless Trade',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'We assist importers and exporters in obtaining their WEBOC / PSW User ID and completing all registration requirements to operate seamlessly through Pakistan\'s single-window clearance system.',
    services: [
      { title: 'WEBOC User ID', desc: 'Complete registration on WEBOC for customs clearance.' },
      { title: 'PSW Registration', desc: 'Pakistan Single Window registration for traders.' },
      { title: 'Digital Certificate Setup', desc: 'Setup of digital certificates for secure WEBOC access.' },
      { title: 'Profile Management', desc: 'Updating and managing WEBOC / PSW profiles.' },
    ],
    relatedLinks: [{ label: 'Customs Services', to: '/customs-and-psw-services-in-karachi/' }],
    ctaText: 'Register Now',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Customs', to: '/customs-and-psw-services-in-karachi/' }, { label: 'PSW Id Registration' }],
  },

  '/custom-duty-drawback/': {
    title: 'Custom Duty Drawback',
    subtitle: 'Reclaim Customs Duties Paid on Exported Manufactured Goods',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'Our team helps exporters claim customs duty drawback on raw materials and inputs used in manufactured goods that are subsequently exported, maximising your export profitability.',
    services: [
      { title: 'Drawback Eligibility Assessment', desc: 'Reviewing your export documentation to determine drawback eligibility.' },
      { title: 'Drawback Application Filing', desc: 'Preparation and submission of duty drawback claims with customs authorities.' },
      { title: 'Follow-up & Collection', desc: 'Tracking drawback claims and ensuring timely receipt.' },
    ],
    relatedLinks: [{ label: 'Customs Services', to: '/customs-and-psw-services-in-karachi/' }, { label: 'Custom Duty Refund', to: '/custom-duty-refund/' }],
    ctaText: 'Claim Your Drawback',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Customs', to: '/customs-and-psw-services-in-karachi/' }, { label: 'Duty Drawback' }],
  },

  '/custom-duty-refund/': {
    title: 'Custom Duty Refund',
    subtitle: 'Recover Excess Customs Duties Paid',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'We assist importers in filing duty refund claims where excess customs duty has been paid due to valuation errors, classification disputes, or other reasons.',
    services: [
      { title: 'Refund Eligibility Review', desc: 'Assessing whether paid duties qualify for refund.' },
      { title: 'Refund Application', desc: 'Filing refund applications with customs authorities.' },
      { title: 'Appeals Assistance', desc: 'Representation before the Collector of Customs on refund disputes.' },
    ],
    relatedLinks: [{ label: 'Customs Services', to: '/customs-and-psw-services-in-karachi/' }, { label: 'Duty Drawback', to: '/custom-duty-drawback/' }],
    ctaText: 'Request Duty Refund Help',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Customs', to: '/customs-and-psw-services-in-karachi/' }, { label: 'Duty Refund' }],
  },

  '/custom-audit/': {
    title: 'Custom Audit',
    subtitle: 'Expert Representation During Customs Post-Clearance Audit',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'We provide expert representation and documentation support during customs post-clearance audits, ensuring your business remains compliant and protected.',
    services: [
      { title: 'Pre-Audit Preparation', desc: 'Reviewing declarations and import records before the audit.' },
      { title: 'Audit Representation', desc: 'Attending and responding to customs audit teams on your behalf.' },
      { title: 'Objection Responses', desc: 'Drafting and filing responses to audit objections.' },
    ],
    relatedLinks: [{ label: 'Customs Services', to: '/customs-and-psw-services-in-karachi/' }],
    ctaText: 'Get Audit Support',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Customs', to: '/customs-and-psw-services-in-karachi/' }, { label: 'Custom Audit' }],
  },

  '/dtre-registration/': {
    title: 'DTRE Approval',
    subtitle: 'Duty & Tax Remission for Exporters — Scheme Registration',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'The DTRE scheme allows exporters to import inputs without paying customs duty or taxes, with remission granted upon export of the finished product. We manage the entire registration and compliance process.',
    services: [
      { title: 'DTRE Application', desc: 'Filing DTRE registration applications with Customs authorities.' },
      { title: 'Input-Output Norms', desc: 'Establishing approved input-output norms for manufacturing.' },
      { title: 'DTRE Account Maintenance', desc: 'Maintaining DTRE accounts and ensuring utilisation within timelines.' },
      { title: 'Export Compliance', desc: 'Ensuring timely export and submission of proof of export.' },
    ],
    relatedLinks: [{ label: 'Customs Services', to: '/customs-and-psw-services-in-karachi/' }, { label: 'EOU Approval', to: '/eou-approval/' }],
    ctaText: 'Apply for DTRE',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Customs', to: '/customs-and-psw-services-in-karachi/' }, { label: 'DTRE Approval' }],
  },

  '/eou-approval/': {
    title: 'EOU Approval',
    subtitle: 'Export-Oriented Unit Approval & Compliance Management',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'Export-Oriented Units (EOU) benefit from significant duty and tax exemptions. We handle all aspects of EOU approval from EPZA and customs, as well as ongoing compliance.',
    services: [
      { title: 'EOU Registration', desc: 'Filing EOU approval applications with the relevant authority.' },
      { title: 'Factory Inspection Coordination', desc: 'Coordinating customs and EPZA inspections for EOU certification.' },
      { title: 'Duty Exemption Management', desc: 'Managing duty-free import permissions for EOU inputs.' },
      { title: 'Annual EOU Compliance', desc: 'Ensuring annual accounts and returns are filed as per EOU conditions.' },
    ],
    relatedLinks: [{ label: 'Customs Services', to: '/customs-and-psw-services-in-karachi/' }, { label: 'DTRE Approval', to: '/dtre-registration/' }],
    ctaText: 'Apply for EOU',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Customs', to: '/customs-and-psw-services-in-karachi/' }, { label: 'EOU Approval' }],
  },

  /* ─────────────── CORPORATE SERVICES ─────────────── */
  '/corporate-services-in-karachi/': {
    title: 'Corporate Services in Karachi',
    subtitle: 'Company Registration, SECP Compliance & Corporate Legal Solutions',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro:
      'Our Corporate Services cover company registration, compliance, and legal documentation. We help you register your business with SECP quickly and efficiently. From SMC to Private Limited, we manage all corporate requirements. Our experts ensure your business meets all legal obligations.',
    services: [
      { title: 'Company Registration (SECP)', desc: 'Registration of private limited, SMC, public limited companies with SECP.' },
      { title: 'LLP Registration', desc: 'Formation and registration of Limited Liability Partnerships.' },
      { title: 'NPO/NGO Licensing (Section 42)', desc: 'Licensing of non-profit organisations under Section 42 of the Companies Act.' },
      { title: 'Post-Incorporation Compliance', desc: 'Annual returns, statutory registers, board resolutions, and regulatory filings.' },
      { title: 'Company Winding Up', desc: 'Voluntary winding-up procedures for companies ceasing operations.' },
      { title: 'Trade & Food Licenses', desc: 'Obtaining trade licenses and food authority registrations.' },
      { title: 'PSEB Registration', desc: 'Registration with Pakistan Software Export Board for IT companies.' },
    ],
    relatedLinks: [
      { label: 'Company Registration (SECP)', to: '/company-registration-in-secp/' },
      { label: 'LLP Registration', to: '/registration-of-llp/' },
      { label: 'NPO/NGO Licensing', to: '/licensing-of-npo-ngo-u-s-42/' },
      { label: 'Winding Up', to: '/winding-up-a-company/' },
    ],
    ctaText: 'Register Your Company',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Corporate Services' }],
  },

  '/corporate-services/': {
    title: 'Corporate Services',
    subtitle: 'Company Registration, SECP Compliance & Corporate Legal Solutions',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro:
      'Our Corporate Services cover company registration, compliance, and legal documentation for businesses of all sizes. We help you register your business with SECP quickly and efficiently, from SMC to Private Limited companies.',
    services: [
      { title: 'Company Registration (SECP)', desc: 'Registration of private limited, SMC, public limited companies with SECP.' },
      { title: 'LLP Registration', desc: 'Formation and registration of Limited Liability Partnerships.' },
      { title: 'NPO/NGO Licensing', desc: 'Licensing of non-profit organisations under Section 42.' },
      { title: 'Post-Incorporation Compliance', desc: 'Annual returns, statutory registers, board resolutions, and regulatory filings.' },
      { title: 'Company Winding Up', desc: 'Voluntary winding-up procedures for companies ceasing operations.' },
      { title: 'PSEB Registration', desc: 'Registration with Pakistan Software Export Board for IT companies.' },
    ],
    relatedLinks: [
      { label: 'Corporate Services in Karachi', to: '/corporate-services-in-karachi/' },
      { label: 'Company Registration (SECP)', to: '/company-registration-in-secp/' },
    ],
    ctaText: 'Register Your Company',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Corporate Services' }],
  },

  '/company-registration-in-secp/': {
    title: 'Company Registration in SECP',
    subtitle: 'Fast & Accurate Company Incorporation with SECP in Pakistan',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'We handle all aspects of company registration with the Securities and Exchange Commission of Pakistan (SECP), from name reservation to final Certificate of Incorporation.',
    services: [
      { title: 'Name Availability Search', desc: 'Checking proposed company names for availability on SECP portal.' },
      { title: 'Memorandum & Articles of Association', desc: 'Drafting MOA & AOA in line with Companies Act 2017.' },
      { title: 'SECP Filing', desc: 'Submitting Form I, Form 29 and other incorporation documents online.' },
      { title: 'Certificate of Incorporation', desc: 'Obtaining and delivering Certificate of Incorporation.' },
      { title: 'NTN & Bank Account Setup', desc: 'Post-incorporation NTN registration and bank account guidance.' },
    ],
    relatedLinks: [{ label: 'Corporate Services', to: '/corporate-services-in-karachi/' }, { label: 'LLP Registration', to: '/registration-of-llp/' }],
    ctaText: 'Incorporate Your Company',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Corporate Services', to: '/corporate-services-in-karachi/' }, { label: 'Company Registration' }],
  },

  '/registration-of-llp/': {
    title: 'Registration of LLP',
    subtitle: 'Limited Liability Partnership Registration in Pakistan',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'A Limited Liability Partnership (LLP) combines the flexibility of a partnership with the limited liability protection of a company. We manage the full registration process.',
    services: [
      { title: 'LLP Name Reservation', desc: 'Reserving LLP name through SECP\'s online portal.' },
      { title: 'LLP Agreement Drafting', desc: 'Preparing a comprehensive LLP agreement.' },
      { title: 'SECP Filing', desc: 'Filing registration documents and completing SECP formalities.' },
      { title: 'Post-Registration Compliance', desc: 'Annual filing and regulatory compliance for LLPs.' },
    ],
    relatedLinks: [{ label: 'Corporate Services', to: '/corporate-services-in-karachi/' }, { label: 'Company Registration', to: '/company-registration-in-secp/' }],
    ctaText: 'Register Your LLP',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Corporate Services', to: '/corporate-services-in-karachi/' }, { label: 'LLP Registration' }],
  },

  '/licensing-of-npo-ngo-u-s-42/': {
    title: 'Licensing of NPO/NGO Under Section 42',
    subtitle: 'Non-Profit Organisation Registration & Licensing Experts',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'Section 42 of the Companies Act 2017 allows non-profit organisations (NPOs/NGOs) to be incorporated as companies. We assist with the full licensing and compliance process.',
    services: [
      { title: 'NPO Eligibility Assessment', desc: 'Reviewing your organisation\'s objectives to confirm Section 42 eligibility.' },
      { title: 'MOA & AOA Drafting', desc: 'Preparing constitutional documents for the NPO.' },
      { title: 'SECP Licensing Application', desc: 'Filing the licence application with SECP.' },
      { title: 'Post-Licensing Compliance', desc: 'Annual accounts, audit, and regulatory filings for NPOs.' },
    ],
    relatedLinks: [{ label: 'Corporate Services', to: '/corporate-services-in-karachi/' }],
    ctaText: 'License Your NPO/NGO',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Corporate Services', to: '/corporate-services-in-karachi/' }, { label: 'NPO/NGO Licensing' }],
  },

  '/business-registration-tax-compliance-guide/': {
    title: 'Business Registration & Tax Compliance Guide',
    subtitle: 'Your Complete Roadmap to Starting & Running a Compliant Business in Pakistan',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'Starting a business in Pakistan involves multiple registrations and compliance steps. This guide walks you through the essential requirements and how our team can simplify the process.',
    services: [
      { title: 'Business Structure Selection', desc: 'Choosing between sole proprietorship, partnership, LLP, SMC, or private limited company.' },
      { title: 'SECP / FBR Registration', desc: 'Company registration with SECP and NTN with FBR.' },
      { title: 'Tax Compliance Setup', desc: 'Setting up income tax, sales tax, and withholding tax obligations from day one.' },
      { title: 'Provincial Registrations', desc: 'SRB, PRA, KPRA registrations as applicable.' },
      { title: 'Labour & HR Compliance', desc: 'EOBI, SESSI, minimum wage, and labour law compliance.' },
    ],
    relatedLinks: [{ label: 'Corporate Services', to: '/corporate-services-in-karachi/' }, { label: 'Taxation Services', to: '/taxation-services/' }],
    ctaText: 'Get Started Today',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Corporate Services', to: '/corporate-services-in-karachi/' }, { label: 'Business Registration Guide' }],
  },

  '/secp-services-running-a-company-required-documents/': {
    title: 'Running a Company — SECP Required Documents',
    subtitle: 'Post-Incorporation Statutory Compliance for Pakistan Companies',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'Once incorporated, companies must maintain statutory registers and file returns with SECP regularly. We manage ongoing compliance so you can focus on your business.',
    services: [
      { title: 'Annual Returns (Form A)', desc: 'Preparation and filing of annual return with SECP.' },
      { title: 'Financial Statements', desc: 'Preparation of annual accounts and their filing with SECP.' },
      { title: 'Board Resolutions', desc: 'Drafting board resolutions for key corporate decisions.' },
      { title: 'Director Change Notifications', desc: 'Filing Form 29 for changes in directorship.' },
      { title: 'Registered Office Changes', desc: 'Processing changes to registered office address.' },
    ],
    relatedLinks: [{ label: 'Corporate Services', to: '/corporate-services-in-karachi/' }, { label: 'Winding Up', to: '/winding-up-a-company/' }],
    ctaText: 'Manage Your Compliance',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Corporate Services', to: '/corporate-services-in-karachi/' }, { label: 'Running a Company' }],
  },

  '/winding-up-a-company/': {
    title: 'Winding Up a Company',
    subtitle: 'Voluntary Winding-Up & Strike-Off Services in Pakistan',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'When a company needs to cease operations, proper legal winding-up is essential to avoid future liabilities. We manage the complete process from board resolution to final strike-off from SECP register.',
    services: [
      { title: 'Members\' Voluntary Winding Up', desc: 'Solvent company winding-up through members\' resolution.' },
      { title: 'SECP Strike-Off', desc: 'Application for strike-off for dormant companies under Section 426.' },
      { title: 'Tax Clearances', desc: 'Obtaining FBR tax clearance certificates required during winding up.' },
      { title: 'Asset Distribution', desc: 'Guidance on distributing remaining assets to shareholders.' },
    ],
    relatedLinks: [{ label: 'Corporate Services', to: '/corporate-services-in-karachi/' }],
    ctaText: 'Start Winding Up Process',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Corporate Services', to: '/corporate-services-in-karachi/' }, { label: 'Winding Up a Company' }],
  },

  '/food-trade-license/': {
    title: 'Food & Trade License',
    subtitle: 'Obtain Trade & Food Authority Licenses in Karachi',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'Operating a food business or retail outlet in Karachi requires specific trade and food authority licenses. We handle applications to Karachi Metropolitan Corporation (KMC) and Sindh Food Authority (SFA).',
    services: [
      { title: 'KMC Trade License', desc: 'Application for trade/business license from Karachi Metropolitan Corporation.' },
      { title: 'Sindh Food Authority Registration', desc: 'SFA registration and food safety compliance for restaurants, bakeries, and food manufacturers.' },
      { title: 'License Renewal', desc: 'Annual renewal of trade and food licenses.' },
      { title: 'Inspection Coordination', desc: 'Coordinating KMC or SFA inspections for new licensees.' },
    ],
    relatedLinks: [{ label: 'Corporate Services', to: '/corporate-services-in-karachi/' }, { label: 'PSEB Registration', to: '/pseb-registration/' }],
    ctaText: 'Get Your License',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Corporate Services', to: '/corporate-services-in-karachi/' }, { label: 'Food & Trade License' }],
  },

  '/pseb-registration/': {
    title: 'PSEB Registration',
    subtitle: 'Pakistan Software Export Board Registration for IT Companies',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'IT and software companies registered with PSEB benefit from tax exemptions and export facilitation. We manage the complete PSEB registration process.',
    services: [
      { title: 'PSEB Eligibility Check', desc: 'Assessing whether your IT company qualifies for PSEB registration.' },
      { title: 'Application Filing', desc: 'Preparing and filing PSEB registration application with supporting documents.' },
      { title: 'Tax Exemption Benefits', desc: 'Advising on income tax exemptions available to PSEB-registered companies.' },
      { title: 'Annual Renewal', desc: 'Managing annual PSEB registration renewal.' },
    ],
    relatedLinks: [{ label: 'Corporate Services', to: '/corporate-services-in-karachi/' }],
    ctaText: 'Register with PSEB',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Corporate Services', to: '/corporate-services-in-karachi/' }, { label: 'PSEB Registration' }],
  },

  /* ─────────────── ACCOUNTS ─────────────── */
  '/accounting-services/': {
    title: 'Accounting Services in Karachi',
    subtitle: 'Professional Accounting, Audit & Financial Advisory Solutions',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro:
      'Pakistan Business Consultants provides a full range of accounting and financial services designed to keep your business financially sound and regulatory compliant. From bookkeeping to full financial audits, our CMAs and accounting professionals are ready to help.',
    services: [
      { title: 'Bookkeeping & Accounting', desc: 'Monthly bookkeeping, general ledger maintenance, and management accounts.' },
      { title: 'Financial Statements', desc: 'Preparation of IFRS-compliant financial statements for companies and AOP.' },
      { title: 'Financial Audit', desc: 'Statutory audit of annual accounts in accordance with ISA standards.' },
      { title: 'Cost Audit', desc: 'Cost audit services for manufacturing companies as required by SECP.' },
      { title: 'Financial Advisory', desc: 'Strategic financial advice, investment guidance, and profitability analysis.' },
      { title: 'Business Feasibilities', desc: 'Feasibility studies for new ventures and expansion projects.' },
    ],
    relatedLinks: [
      { label: 'Financial Audit', to: '/filing-of-annual-accounts/' },
      { label: 'Cost Audit', to: '/cost-audit/' },
      { label: 'Financial Advisory', to: '/financial-advisory-services/' },
      { label: 'Business Feasibilities', to: '/business-feasibilities/' },
      { label: 'Investment Advisory', to: '/investment-advisory/' },
    ],
    ctaText: 'Request Accounting Consultation',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Accounting Services' }],
  },

  '/filing-of-annual-accounts/': {
    title: 'Financial Audit',
    subtitle: 'Statutory Audit & Annual Accounts Filing',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'We conduct statutory financial audits in accordance with International Standards on Auditing (ISA) and prepare audited accounts ready for SECP and FBR submission.',
    services: [
      { title: 'Annual Audit', desc: 'Full statutory audit of company financial statements.' },
      { title: 'Audit Report Issuance', desc: 'Issuing independent auditor\'s report as per ISA.' },
      { title: 'SECP Filing', desc: 'Filing of audited accounts with SECP.' },
      { title: 'Tax Account Reconciliation', desc: 'Reconciling book profits with taxable income.' },
    ],
    relatedLinks: [{ label: 'Accounting Services', to: '/accounting-services/' }, { label: 'Cost Audit', to: '/cost-audit/' }],
    ctaText: 'Request Audit Services',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Accounts', to: '/accounting-services/' }, { label: 'Financial Audit' }],
  },

  '/cost-audit/': {
    title: 'Cost Audit',
    subtitle: 'Cost Audit Services for Manufacturing Companies',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'The Companies Act 2017 requires certain manufacturing companies to conduct a cost audit. Our CMAs are qualified to conduct and certify cost audits in compliance with SECP rules.',
    services: [
      { title: 'Cost Audit Report', desc: 'Preparation of cost audit report as per Cost Audit Rules.' },
      { title: 'Cost Accounting Records', desc: 'Review and maintenance of cost accounting records.' },
      { title: 'SECP Filing', desc: 'Filing cost audit report with SECP within prescribed time.' },
    ],
    relatedLinks: [{ label: 'Accounting Services', to: '/accounting-services/' }, { label: 'Financial Audit', to: '/filing-of-annual-accounts/' }],
    ctaText: 'Request Cost Audit',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Accounts', to: '/accounting-services/' }, { label: 'Cost Audit' }],
  },

  '/financial-advisory-services/': {
    title: 'Financial Advisory Services',
    subtitle: 'Strategic Financial Planning & Business Growth Advisory',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'Our financial advisory team provides strategic guidance on business expansion, profitability improvement, risk management, and investment decisions.',
    services: [
      { title: 'Business Financial Analysis', desc: 'Detailed analysis of your financial position and profitability drivers.' },
      { title: 'Profitability Improvement', desc: 'Identifying cost reduction and revenue enhancement opportunities.' },
      { title: 'Risk Assessment', desc: 'Financial risk identification and mitigation strategies.' },
      { title: 'Growth Planning', desc: 'Financial modelling and planning for business growth.' },
    ],
    relatedLinks: [{ label: 'Accounting Services', to: '/accounting-services/' }, { label: 'Business Feasibilities', to: '/business-feasibilities/' }],
    ctaText: 'Request Financial Advisory',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Accounts', to: '/accounting-services/' }, { label: 'Financial Advisory' }],
  },

  '/business-feasibilities/': {
    title: 'Business Feasibilities',
    subtitle: 'Comprehensive Feasibility Studies for New & Expanding Businesses',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'Before investing in a new business or expansion, a thorough feasibility study is essential. Our team prepares detailed financial and market feasibility reports to support your decision-making.',
    services: [
      { title: 'Market Feasibility', desc: 'Market size, competition, and demand analysis for your business idea.' },
      { title: 'Financial Feasibility', desc: 'Revenue projections, cost modelling, and break-even analysis.' },
      { title: 'Technical Feasibility', desc: 'Assessment of technical requirements and resource availability.' },
      { title: 'Investment Return Analysis', desc: 'NPV, IRR, and payback period calculations.' },
    ],
    relatedLinks: [{ label: 'Accounting Services', to: '/accounting-services/' }, { label: 'Investment Advisory', to: '/investment-advisory/' }],
    ctaText: 'Request Feasibility Study',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Accounts', to: '/accounting-services/' }, { label: 'Business Feasibilities' }],
  },

  '/investment-advisory/': {
    title: 'Investment Advisory',
    subtitle: 'Expert Investment Planning & Portfolio Advisory in Pakistan',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'Our investment advisory services help individuals and businesses make informed decisions about allocating capital for maximum returns within acceptable risk parameters.',
    services: [
      { title: 'Investment Planning', desc: 'Developing a personalised investment strategy based on goals and risk tolerance.' },
      { title: 'Portfolio Review', desc: 'Reviewing existing investment portfolios for optimisation.' },
      { title: 'Real Estate Advisory', desc: 'Investment guidance for commercial and residential real estate in Pakistan.' },
      { title: 'Business Investment', desc: 'Advisory on investing in new or existing businesses.' },
    ],
    relatedLinks: [{ label: 'Accounting Services', to: '/accounting-services/' }, { label: 'Financial Advisory', to: '/financial-advisory-services/' }],
    ctaText: 'Request Investment Advisory',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Accounts', to: '/accounting-services/' }, { label: 'Investment Advisory' }],
  },

  /* ─────────────── OTHER SERVICES ─────────────── */
  '/business-advisory-services-in-karachi/': {
    title: 'Business Advisory Services in Karachi',
    subtitle: 'Strategic Business Consulting for Growth & Profitability',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'We provide expert Business Advisory services to help you grow and scale your business. Our consultants offer strategic planning, financial guidance, and risk management tailored to Pakistani market conditions.',
    services: [
      { title: 'Strategic Planning', desc: 'Business strategy development and execution roadmaps.' },
      { title: 'Process Improvement', desc: 'Business process analysis and efficiency improvements.' },
      { title: 'Market Entry Strategy', desc: 'Guidance for businesses entering new markets or sectors.' },
      { title: 'Business Restructuring', desc: 'Organisational and financial restructuring advice.' },
    ],
    relatedLinks: [{ label: 'Financial Advisory', to: '/financial-advisory-services/' }, { label: 'Business Feasibilities', to: '/business-feasibilities/' }],
    ctaText: 'Request Business Advisory',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'Business Advisory Services' }],
  },

  '/ipo-pakistan-registration-services-in-karachi/': {
    title: 'IPO Pakistan Registration Services in Karachi',
    subtitle: 'Intellectual Property Registration — Trademarks, Copyrights & Patents',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'We assist businesses in registering their intellectual property with the Intellectual Property Organization of Pakistan (IPO-Pakistan), protecting trademarks, copyrights, and patents.',
    services: [
      { title: 'Trademark Registration', desc: 'Application and registration of trademarks with IPO-Pakistan.' },
      { title: 'Copyright Registration', desc: 'Copyright registration for creative works and software.' },
      { title: 'Patent Registration', desc: 'Patent application filing and prosecution.' },
      { title: 'IP Enforcement Advisory', desc: 'Guidance on protecting registered intellectual property rights.' },
    ],
    relatedLinks: [{ label: 'Corporate Services', to: '/corporate-services-in-karachi/' }],
    ctaText: 'Protect Your IP',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'IPO Pakistan Registration' }],
  },

  '/karachi-chamber-of-commerce-registration/': {
    title: 'Karachi Chamber of Commerce Registration',
    subtitle: 'KCCI Membership Registration Services',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'Membership of the Karachi Chamber of Commerce & Industry (KCCI) is essential for many business activities, including import/export and government tenders. We handle the full registration process.',
    services: [
      { title: 'KCCI Membership Application', desc: 'Preparing and filing KCCI membership application.' },
      { title: 'Trade Certificate', desc: 'Obtaining trade membership certificate from KCCI.' },
      { title: 'Annual Renewal', desc: 'Managing annual KCCI membership renewal.' },
    ],
    relatedLinks: [{ label: 'Corporate Services', to: '/corporate-services-in-karachi/' }],
    ctaText: 'Register with KCCI',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'KCCI Registration' }],
  },

  '/pec-registration-in-karachi/': {
    title: 'Pakistan Engineering Council Registration',
    subtitle: 'PEC Registration for Engineering Firms & Professionals',
    heroImage: 'https://pbck.pk/wp-content/uploads/2024/01/income-tax.jpg',
    intro: 'Engineering companies and professionals in Pakistan must be registered with the Pakistan Engineering Council (PEC) to legally undertake engineering projects. We manage the full registration process.',
    services: [
      { title: 'Company PEC Registration', desc: 'Registering engineering companies with PEC.' },
      { title: 'Individual Engineer Registration', desc: 'Registration of professional engineers with PEC.' },
      { title: 'PEC Licence Renewal', desc: 'Annual renewal of PEC registration and licences.' },
    ],
    relatedLinks: [{ label: 'Corporate Services', to: '/corporate-services-in-karachi/' }],
    ctaText: 'Register with PEC',
    breadcrumbs: [{ label: 'Home', to: '/' }, { label: 'PEC Registration' }],
  },
};
