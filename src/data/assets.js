/**
 * assets.js — Centralized asset paths & source documentation.
 * All temporary images must be replaced with approved assets before production launch.
 *
 * TEMPORARY IMAGES (Unsplash — free for commercial use):
 * - hero-1 → photo-1454165804606-c3d57bc86b40 (Helloquence)
 * - hero-2 → photo-1611974789855-9c2a0a7236a3 (ThisisEngineering)
 * - hero-3 → photo-1486406146926-c627a92ad1ab (Jose Lebron)
 * - hero-4 → photo-1497366216548-37526070297c (Adolfo Félix)
 * - hero-5 → photo-1507003211169-0a1dd7228f2d (Ben White)
 * - hero-6 → photo-1552664730-d307ca884978 (Jason Goodman)
 * - about-desk → photo-1554224155-6726b3ff858f (Nataliya Vaitkevich / Pexels fallback)
 * - about-compliance → photo-1521737604893-d14cc237f11d (Marvin Meyer)
 * - why-choose → photo-1600880292203-757bb62b4baf (LinkedIn Sales Solutions)
 */
export const ASSETS = {
  logo: {
    src: '/images/temporary/pbck-logo.png',
    remoteFallback: 'https://pbck.pk/wp-content/uploads/2025/10/new-main_logo-color-png.png',
    alt: 'Pakistan Business Consultants (PBCK)',
    source: 'https://pbck.pk/',
  },
  about: {
    deskPhoto: {
      src: '/images/temporary/about-tax-consultant-desk.jpg',
      alt: 'Income Tax & Sales Tax Consultants in Karachi — Pakistan Business Consultants',
      source: 'https://unsplash.com/photos/photo-1554224155-6726b3ff858f',
    },
    secp: {
      src: '/images/temporary/about-compliance-office.jpg',
      alt: 'FBR, SRB & SECP Compliance — Pakistan Business Consultants',
      source: 'https://unsplash.com/photos/photo-1521737604893-d14cc237f11d',
    },
  },
  whyChoose: {
    team: {
      src: '/images/temporary/why-choose-pbc-team.jpg',
      alt: 'Pakistan Business Consultants Team',
      source: 'https://unsplash.com/photos/photo-1600880292203-757bb62b4baf',
    },
  },
  /**
   * Phase 4 — Client logos use remote URLs from pbck.pk (see src/data/clients.js).
   * Consultant avatars use remote URLs from pbck.pk (see src/data/consultants.js).
   * Muhammad Waqas uses local PBC logo (/images/temporary/pbck-logo.png).
   * Service cards have no images (icon-based design).
   */
  faq: {
    illustration: {
      src: 'https://pbck.pk/wp-content/uploads/2026/10/business-consultants-faq.webp',
      fallbackSrc: '/images/temporary/about-compliance-office.jpg',
      alt: 'Business Consultants FAQ — Pakistan Business Consultants',
      source: 'https://pbck.pk/ (with local Phase 3 fallback)',
    },
  },
  news: {
    secp: {
      src: 'https://pbck.pk/wp-content/uploads/2026/04/Business-Registration-in-SECP-570x278.webp',
      fallbackSrc: '/images/temporary/about-compliance-office.jpg',
      alt: 'Business Registration in SECP',
      source: 'https://pbck.pk/ (with local Phase 3 fallback)',
    },
    srb: {
      src: 'https://pbck.pk/wp-content/uploads/2026/04/download-1-570x278.webp',
      fallbackSrc: '/images/temporary/about-tax-consultant-desk.jpg',
      alt: 'Documents Required For Sales Tax (on Services) Registration',
      source: 'https://pbck.pk/ (with local Phase 3 fallback)',
    },
    customsPsw: {
      src: 'https://pbck.pk/wp-content/uploads/2025/09/download-6-570x278.webp',
      fallbackSrc: '/images/temporary/hero-3-industries.jpg',
      alt: 'How to Register Custom & PSW in Karachi',
      source: 'https://pbck.pk/ (with local Phase 3 fallback)',
    },
  },
  callback: {
    backdrop: {
      src: '/images/temporary/hero-3-industries.jpg',
      alt: 'Pakistan Business Consultants Office Architectural Backdrop',
      source: 'Local Phase 3 asset (Unsplash photo-1486406146926-c627a92ad1ab)',
    },
  },
};
