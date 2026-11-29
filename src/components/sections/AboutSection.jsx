import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';
import Container from '../ui/Container';
import { ASSETS } from '../../data/assets';

const SERVICE_LINKS = [
  {
    label: 'Income Tax Services',
    bold: 'Income Tax Services:',
    desc: ' Income Tax Consultancy and Taxation Services for tax filing, planning and related compliance matters.',
    to: '/income-tax-services-in-karachi-pakistan/',
  },
  {
    label: 'Sales Tax Services for Supplies',
    bold: 'Sales Tax on Supplies:',
    desc: ' Sales Tax Services for Supplies for businesses dealing in taxable goods.',
    to: '/sales-tax-on-supplies-services-in-karachi/',
  },
  {
    label: 'Sales Tax Services (SRB)',
    bold: 'Sales Tax on Services:',
    desc: ' Sales Tax Services for applicable provincial sales tax requirements.',
    to: '/sales-tax-services-srb-in-karachi/',
  },
  {
    label: 'Company Registration with SECP',
    bold: 'Company Registration:',
    desc: ' Company Registration with SECP for businesses planning to establish a legally registered company.',
    to: '/company-registration-in-secp/',
  },
  {
    label: 'Corporate Services',
    bold: 'Corporate Compliance:',
    desc: ' Corporate Services for company-related documentation and regulatory requirements.',
    to: '/corporate-services-in-karachi/',
  },
  {
    label: 'Business Advisory Services',
    bold: 'Business Advisory:',
    desc: ' Practical guidance to help businesses manage operational, financial and compliance challenges.',
    to: '/business-advisory-services-in-karachi/',
  },
];

const REGULATORY_LINKS = [
  { label: 'FBR', href: 'https://www.fbr.gov.pk/' },
  { label: 'SRB', href: 'https://www.srb.gos.pk/srb/' },
  { label: 'SECP', href: 'https://secp.gov.pk/' },
];

export default function AboutSection() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-14">

          {/* ── LEFT COLUMN: Text Content ── */}
          <div className="flex-1">
            {/* Section eyebrow label with underline accent (from reference .dl-text-box) */}
            <div className="mb-5 inline-block border-b-2 border-brand-blue pb-1.5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-blue">
                About Company
              </span>
            </div>

            <h2 className="text-2xl font-extrabold leading-tight text-black sm:text-3xl lg:text-4xl">
              Income Tax &amp; Sales Tax Consultants in Karachi
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-text-muted sm:text-base">
              Pakistan Business Consultants (PBCK) is a professional consultancy firm in Karachi
              providing income tax, sales tax, company registration, corporate compliance and
              business advisory services to individuals, startups and established businesses across
              Pakistan.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
              Our experienced consultants help businesses manage tax filing, registration and
              regulatory requirements with a focus on accuracy, professional guidance and timely
              compliance.
            </p>

            {/* Services sub-heading */}
            <h3 className="mt-7 text-base font-bold text-black sm:text-lg">
              <Link
                to="/income-tax-services-in-karachi-pakistan/"
                className="text-black underline-offset-2 hover:text-brand-blue hover:underline"
              >
                Our Income Tax &amp; Sales Tax Services
              </Link>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">
              We provide practical support for businesses and individuals who need assistance with
              tax registration, return filing and ongoing compliance.
            </p>

            {/* Service links list */}
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-text-muted">
              {SERVICE_LINKS.map((item) => (
                <li key={item.label} className="flex gap-1.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue" />
                  <span>
                    <strong className="font-semibold text-black">{item.bold}</strong>
                    {item.desc.includes('Income Tax Consultancy') ? (
                      <>
                        {' '}
                        <Link
                          to={item.to}
                          className="text-brand-blue-hover underline underline-offset-2 hover:text-brand-blue-dark"
                        >
                          Income Tax Consultancy
                        </Link>
                        {' and Taxation Services for tax filing, planning and related compliance matters.'}
                      </>
                    ) : item.desc.includes('Sales Tax Services for Supplies') ? (
                      <>
                        {' '}
                        <Link
                          to={item.to}
                          className="text-brand-blue-hover underline underline-offset-2 hover:text-brand-blue-dark"
                        >
                          Sales Tax Services for Supplies
                        </Link>
                        {' for businesses dealing in taxable goods.'}
                      </>
                    ) : item.desc.includes('Sales Tax Services for applicable') ? (
                      <>
                        {' '}
                        <Link
                          to={item.to}
                          className="text-brand-blue-hover underline underline-offset-2 hover:text-brand-blue-dark"
                        >
                          Sales Tax Services
                        </Link>
                        {' for applicable provincial sales tax requirements.'}
                      </>
                    ) : item.desc.includes('Company Registration with SECP') ? (
                      <>
                        {' '}
                        <Link
                          to={item.to}
                          className="text-brand-blue-hover underline underline-offset-2 hover:text-brand-blue-dark"
                        >
                          Company Registration with SECP
                        </Link>
                        {' for businesses planning to establish a legally registered company.'}
                      </>
                    ) : item.desc.includes('company-related') ? (
                      <>
                        {' '}
                        <Link
                          to={item.to}
                          className="text-brand-blue-hover underline underline-offset-2 hover:text-brand-blue-dark"
                        >
                          Corporate Services
                        </Link>
                        {' for company-related documentation and regulatory requirements.'}
                      </>
                    ) : (
                      <>
                        {' '}
                        <Link
                          to={item.to}
                          className="text-brand-blue-hover underline underline-offset-2 hover:text-brand-blue-dark"
                        >
                          Business Advisory:
                        </Link>
                        {' Practical guidance to help businesses manage operational, financial and compliance challenges.'}
                      </>
                    )}
                  </span>
                </li>
              ))}
            </ul>

            {/* FBR, SRB & SECP */}
            <h4 className="mt-7 text-sm font-bold text-black sm:text-base">
              FBR, SRB &amp; SECP Compliance
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">
              Our team assists clients with relevant Federal Board of Revenue (FBR) income tax and
              sales tax matters, Sindh Revenue Board (SRB) sales tax compliance, and Securities and
              Exchange Commission of Pakistan (SECP) company registration and corporate requirements.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">
              We help clients understand their applicable obligations, prepare documentation and
              manage registration and filing processes. Requirements vary according to business
              activities and the relevant laws.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">
              You can refer to the official websites of{' '}
              {REGULATORY_LINKS.map((link, i) => (
                <span key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-blue-hover underline underline-offset-2 hover:text-brand-blue-dark"
                  >
                    {link.label}
                  </a>
                  {i < REGULATORY_LINKS.length - 1 ? ', ' : ' '}
                </span>
              ))}
              for regulatory information.
            </p>

            {/* Download CTA */}
            <a
              href="https://pbck.pk/wp-content/uploads/2025/09/Pakistan-Business-Consultants_Company-Profile-1.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded bg-brand-blue px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-brand-blue-hover"
            >
              <FileText className="h-4 w-4" />
              Download Company Profile
            </a>
          </div>

          {/* ── RIGHT COLUMN: Images ── */}
          <div className="flex flex-col gap-5 md:w-[46%] lg:w-[42%]">
            {/* Top image — portrait, 528x740 aspect ratio */}
            <div className="overflow-hidden rounded-sm shadow-lg">
              <img
                src={ASSETS.about.deskPhoto.src}
                alt={ASSETS.about.deskPhoto.alt}
                className="h-auto w-full object-cover"
                style={{ aspectRatio: '528/740' }}
              />
            </div>
            {/* Bottom image — landscape, 1000x600 aspect ratio */}
            <div className="overflow-hidden rounded-sm shadow-lg">
              <img
                src={ASSETS.about.secp.src}
                alt={ASSETS.about.secp.alt}
                className="h-auto w-full object-cover"
                style={{ aspectRatio: '1000/600' }}
              />
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}
