/**
 * Navigation, topbar social links, and footer links mapped from https://pbck.pk/.
 *
 * Placeholder mapping note (per Phase 1 audit & Phase 2 instructions):
 * - Reference `#` links with identifiable destinations (e.g., `NGO OR NPO`) map to their
 *   corresponding documented service route (`/licensing-of-npo-ngo-u-s-42/`).
 * - Reference `#` links without a known live destination (`Budgeting & Forecasting`, `Legal`,
 *   `Registration Of Firm (Partnership Deed)`, `Professional Tax`, `ISO Certification`, `EOBI`,
 *   `SESSI`) route to `/placeholder/:slug` so every menu link works without inventing fake copy.
 */

export const SOCIAL_LINKS = [
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/', external: true },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/', external: true },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/', external: true },
  { id: 'twitter', label: 'Twitter', href: 'https://twitter.com/', external: true },
  { id: 'mail', label: 'Email / Contact', href: '/contact-us/', external: false },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/', external: true },
];

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-business-consultants-in-karach/' },
  {
    label: 'Taxation',
    to: '/taxation-services/',
    children: [
      { label: 'Income Tax', to: '/income-tax-services-in-karachi-pakistan/' },
      { label: 'Sales Tax on Supplies', to: '/sales-tax-on-supplies-services-in-karachi/' },
      { label: 'Sales Tax Services', to: '/sales-tax-services-srb-in-karachi/' },
    ],
  },
  {
    label: 'Customs',
    to: '/customs-and-psw-services-in-karachi/',
    children: [
      { label: 'PSW Id Registration', to: '/weboc-id-registration/' },
      { label: 'Custom Duty Drawback', to: '/custom-duty-drawback/' },
      { label: 'Custom Duty Refund', to: '/custom-duty-refund/' },
      { label: 'Custom Audit', to: '/custom-audit/' },
      { label: 'DTRE Approval', to: '/dtre-registration/' },
      { label: 'EOU Approval', to: '/eou-approval/' },
    ],
  },
  {
    label: 'Corporate Services',
    to: '/corporate-services-in-karachi/',
    children: [
      { label: 'Company Registration in SECP', to: '/company-registration-in-secp/' },
      { label: 'Registration Of LLP', to: '/registration-of-llp/' },
      { label: 'Licensing Of NPO/NGO U/S 42', to: '/licensing-of-npo-ngo-u-s-42/' },
      {
        label: 'Business Registration & Tax Compliance Guide',
        to: '/business-registration-tax-compliance-guide/',
      },
      {
        label: 'Running A Company',
        to: '/secp-services-running-a-company-required-documents/',
      },
      { label: 'Winding Up A Company', to: '/winding-up-a-company/' },
      {
        label: 'Licensing',
        to: '/corporate-services-in-karachi/',
        children: [
          { label: 'Food & Trade License', to: '/food-trade-license/' },
          { label: 'PSEB Registration', to: '/pseb-registration/' },
        ],
      },
    ],
  },
  {
    label: 'Accounts',
    to: '/accounting-services/',
    children: [
      { label: 'Financial Audit', to: '/filing-of-annual-accounts/' },
      { label: 'Cost Audit', to: '/cost-audit/' },
      { label: 'Accounting Retainership', to: '/accounting-services/' },
      {
        label: 'Budgeting & Forecasting',
        to: '/placeholder/budgeting-and-forecasting',
        isPlaceholder: true,
      },
      { label: 'Financial Advisory', to: '/financial-advisory-services/' },
      { label: 'Business Feasibilities', to: '/business-feasibilities/' },
      { label: 'Investment Advisory', to: '/investment-advisory/' },
    ],
  },
  {
    label: 'Other Services',
    to: '/placeholder/other-services',
    isPlaceholder: true,
    children: [
      {
        label: 'Business Advisory Services in Karachi',
        to: '/business-advisory-services-in-karachi/',
      },
      { label: 'Legal', to: '/placeholder/legal', isPlaceholder: true },
      {
        label: 'Registration Of Firm (Partnership Deed)',
        to: '/placeholder/registration-of-firm',
        isPlaceholder: true,
      },
      {
        label: 'IPO Pakistan Registration Services in Karachi',
        to: '/ipo-pakistan-registration-services-in-karachi/',
      },
      {
        label: 'NGO OR NPO',
        to: '/licensing-of-npo-ngo-u-s-42/',
      },
      {
        label: 'Karachi Chamber of Commerce Registration',
        to: '/karachi-chamber-of-commerce-registration/',
      },
      {
        label: 'Pakistan Engineering Council Registration',
        to: '/pec-registration-in-karachi/',
      },
      { label: 'Food & Trade License', to: '/food-trade-license/' },
      { label: 'Professional Tax', to: '/placeholder/professional-tax', isPlaceholder: true },
      { label: 'ISO Certification', to: '/placeholder/iso-certification', isPlaceholder: true },
      { label: 'EOBI', to: '/placeholder/eobi', isPlaceholder: true },
      { label: 'SESSI', to: '/placeholder/sessi', isPlaceholder: true },
      { label: 'PSEB Registration', to: '/pseb-registration/' },
    ],
  },
  { label: 'Blog', to: '/blog/' },
  {
    label: 'Contact Us',
    to: '/contact-us/',
    children: [{ label: 'Career', to: '/career/' }],
  },
];

export const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Corporate Services', to: '/corporate-services-in-karachi/' },
  { label: 'Income Tax', to: '/income-tax-services-in-karachi-pakistan/' },
  { label: 'Customs', to: '/customs-and-psw-services-in-karachi/' },
];
