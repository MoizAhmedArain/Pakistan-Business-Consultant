/**
 * news.js — 3 Latest News / Blog post cards (verbatim from reference HTML dl-latest-post)
 */
export const NEWS_POSTS = [
  {
    id: 'business-registration-in-secp',
    title: 'Business Registration in SECP',
    to: '/business-registration-in-secp/',
    author: 'pakbusinessconsultants',
    image: 'https://pbck.pk/wp-content/uploads/2026/04/Business-Registration-in-SECP-570x278.webp',
    remoteFallback: '/images/temporary/about-compliance-office.jpg',
    alt: 'Business Registration in SECP',
  },
  {
    id: 'srb-sindh-revenue-board-registration-in-karachi',
    title: '(SRB) Sindh Revenue Board Registration in Karachi',
    to: '/srb-sindh-revenue-board-registration-in-karachi/',
    author: 'pakbusinessconsultants',
    image: 'https://pbck.pk/wp-content/uploads/2026/04/download-1-570x278.webp',
    remoteFallback: '/images/temporary/about-tax-consultant-desk.jpg',
    alt: 'Documents Required For Sales Tax (on Services) Registration',
  },
  {
    id: 'how-to-register-custom-psw-in-karachi',
    title: 'How to Register Custom & PSW in Karachi',
    to: '/how-to-register-custom-psw-in-karachi/',
    author: 'pakbusinessconsultants',
    image: 'https://pbck.pk/wp-content/uploads/2025/09/download-6-570x278.webp',
    remoteFallback: '/images/temporary/hero-3-industries.jpg',
    alt: 'How to Register Custom & PSW in Karachi',
  },
];

export const OFFICE_CONTACT = {
  address:
    'Al-Hamra Centre, 2nd Floor Office No. 12 to 14, Near Baloch Colony Flyover, Main Shaheed-E-Millat Road, Karachi 75350',
  coordinates: { lat: 24.8679, lng: 67.0782 },
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=24.8679,67.0782',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Pakistan%20Business%20Consultants&t=m&z=10&output=embed&iwloc=near',
  hours: 'Monday – Saturday, 09:00 AM – 05:00 PM',
  contacts: [
    { label: 'Mr. M Mazhar Rasheed (FCMA, AHC)', phone: '0334-0200347', tel: '+923340200347' },
    { label: 'Mr. Ali Faizan (Advocate High Court)', phone: '0300-2625205', tel: '+923002625205' },
    { label: 'Mr. Abdul Ghafoor (FCMA, APFA)', phone: '0332-2534876', tel: '+923322534876' },
    { label: 'Phone', phone: '+92-21-34302775-78', tel: '+922134302775' },
  ],
};
