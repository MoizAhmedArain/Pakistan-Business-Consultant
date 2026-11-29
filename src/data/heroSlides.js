/**
 * heroSlides.js — All 6 verified Hero Slider slides.
 * Content verified by live browser inspection of https://pbck.pk/
 * Note: The reference slider (SR7_7_1) has 6 published slides (not 8 as initially estimated).
 * Images: Unsplash temporary assets stored locally in public/images/temporary/
 * Each slide uses a dark scrim in HeroSlider for contrast; no dark-on-dark text issue.
 *
 * Sources (Unsplash — free for commercial use, attribution recommended):
 * hero-1: photo-1454165804606-c3d57bc86b40 (Helloquence / Unsplash)
 * hero-2: photo-1611974789855-9c2a0a7236a3 (ThisisEngineering / Unsplash)
 * hero-3: photo-1486406146926-c627a92ad1ab (Jose Lebron / Unsplash)
 * hero-4: photo-1497366216548-37526070297c (Adolfo Félix / Unsplash)
 * hero-5: photo-1507003211169-0a1dd7228f2d (Ben White / Unsplash)
 * hero-6: photo-1552664730-d307ca884978 (Jason Goodman / Unsplash)
 *
 * STATUS: TEMPORARY — replace with approved PBCK or licensed photography.
 */

export const HERO_SLIDES = [
  {
    id: 1,
    eyebrow: "We're More Than Just",
    headline: 'Business\nAdvisors',
    subtitle:
      "We're branching out beyond traditional practice areas such as strategy, organization, and operations to develop next-generation areas of expertise",
    cta: { label: 'Contact Us', to: '/contact-us/' },
    image: '/images/temporary/hero-1-business-advisors.jpg',
    align: 'right',
  },
  {
    id: 2,
    eyebrow: null,
    headline: 'Tax Consultants in Karachi\nIncome Tax, Sales Tax,\nFBR, SRB & SECP Consultants',
    subtitle:
      'Pakistan Business Consultants (PBCK) is a professional tax consultancy and business advisory firm in Karachi providing income tax, sales tax, FBR, SRB, SECP, corporate and business registration services to businesses, companies and individuals in Karachi and across Pakistan.',
    cta: { label: 'Contact Us', to: '/contact-us/' },
    image: '/images/temporary/hero-2-tax-consultants.jpg',
    align: 'right',
  },
  {
    id: 3,
    eyebrow: 'Industries',
    headline: 'We Cover',
    subtitle: null,
    industries: [
      'Oil and Gas Industry.',
      'Textile Industry.',
      'Construction Industry.',
      'IT Industry.',
      'Import & Export Industry.',
      'Automobile Industry.',
      'Cement Industry.',
      'Ghee & Oil Industry.',
      'Paper Industry.',
      'Food Industry.',
      'Service Industry.',
      'Manufacturing Industry.',
    ],
    cta: { label: 'Contact Us', to: '/contact-us/' },
    image: '/images/temporary/hero-3-industries.jpg',
    align: 'right',
  },
  {
    id: 4,
    eyebrow: 'We Build',
    headline: 'Consulting Practices\nOf The Future',
    subtitle:
      'Our Company has consistently embraced innovation to provide a superior level of excellence for our customers.',
    cta: { label: 'Contact Us', to: '/contact-us/' },
    image: '/images/temporary/hero-4-consulting-future.jpg',
    align: 'right',
  },
  {
    id: 5,
    eyebrow: null,
    headline: 'Giving Our Best\nFor Your Success',
    subtitle:
      'Streamline your tax compliance with our expert Business & Income Tax Consultants. We specialize in providing accurate tax planning, filing, & advisory solutions tailored to businesses and individuals. Our experienced consultants ensure you stay compliant with the latest tax regulations while maximizing savings and minimizing liabilities.',
    cta: { label: 'Contact Us', to: '/contact-us/' },
    image: '/images/temporary/hero-5-best-for-success.jpg',
    align: 'right',
  },
  {
    id: 6,
    eyebrow: null,
    headline: 'Our Business Consultants\nMove Your Business Forward',
    subtitle:
      'Trusted business income tax & sales tax consultants in Karachi, helping you stay compliant and grow your business with expert tax planning, registration, and corporate consultancy services.',
    cta: { label: 'Contact Us', to: '/contact-us/' },
    image: '/images/temporary/hero-6-move-business-forward.jpg',
    align: 'right',
  },
];
