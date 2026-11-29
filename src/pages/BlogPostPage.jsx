import { useLocation, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, User, CheckCircle } from 'lucide-react';
import Container from '../components/ui/Container';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { NEWS_POSTS } from '../data/news';

const BLOG_ARTICLE_CONTENT = {
  '/business-registration-in-secp/': {
    summary:
      'Registering a business with the Securities and Exchange Commission of Pakistan (SECP) establishes legal identity, limited liability protection, and credibility with banks, suppliers, and corporate clients.',
    points: [
      'Choose the appropriate structure: Single Member Company (SMC), Private Limited Company, or Limited Liability Partnership (LLP).',
      'Reserve your company name through the SECP eZfile portal after checking availability.',
      'Prepare Memorandum of Association (MOA) and Articles of Association (AOA) defining business objects and shareholding.',
      'Submit incorporation forms along with CNIC copies of directors/subscribers and registered office details.',
      'Obtain the Certificate of Incorporation, followed by FBR NTN registration and corporate bank account opening.',
    ],
    relatedService: { label: 'Explore SECP Company Registration Services', to: '/company-registration-in-secp/' },
  },
  '/srb-sindh-revenue-board-registration-in-karachi/': {
    summary:
      'Service providers operating in Sindh are required to register with the Sindh Revenue Board (SRB) and file monthly Sales Tax on Services returns under the Sindh Sales Tax on Services Act, 2011.',
    points: [
      'CNIC copies of proprietor, partners, or directors and NTN certificate.',
      'Bank account maintenance certificate and IBAN verification.',
      'Electricity/gas utility bill and tenancy agreement or ownership proof of business premises.',
      'Company incorporation documents (Certificate of Incorporation, MOA/AOA, Form 29) if applicable.',
      'Monthly return filing and input-output tax reconciliation to stay compliant and avoid penalties.',
    ],
    relatedService: { label: 'Explore SRB Sales Tax Services', to: '/sales-tax-services-srb-in-karachi/' },
  },
  '/how-to-register-custom-psw-in-karachi/': {
    summary:
      'Pakistan Single Window (PSW) / WEBOC registration is mandatory for importers and exporters to clear commercial shipments, file Goods Declarations (GD), and process customs duties electronically.',
    points: [
      'Ensure active FBR NTN and Sales Tax Registration (STRN) where applicable.',
      'Complete biometric verification and online application on the PSW portal.',
      'Submit bank account verification, business premises documents, and chamber membership (KCCI) if required.',
      'Link authorized clearing agents or manage self-clearance credentials securely.',
      'Stay eligible for Duty Drawback, DTRE, and EOU export facilitation schemes.',
    ],
    relatedService: { label: 'Explore PSW & Customs Services', to: '/weboc-id-registration/' },
  },
};

export default function BlogPostPage() {
  const { pathname } = useLocation();
  const post = NEWS_POSTS.find((p) => p.to === pathname);

  if (!post) {
    return <Navigate to="/blog/" replace />;
  }

  const content = BLOG_ARTICLE_CONTENT[pathname];
  const crumbs = [
    { label: 'Home', to: '/' },
    { label: 'Blog', to: '/blog/' },
    { label: post.title },
  ];

  return (
    <div>
      <section className="bg-[var(--color-navy-900)] py-14 text-white">
        <Container>
          <Breadcrumbs crumbs={crumbs} dark />
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mt-3 text-2xl md:text-4xl font-bold font-[var(--font-primary)]"
          >
            {post.title}
          </motion.h1>
          <div className="mt-4 flex items-center gap-2 text-sm text-blue-200">
            <User size={15} aria-hidden="true" />
            <span>By {post.author}</span>
          </div>
        </Container>
      </section>

      <section className="py-14 bg-[#F4F6F9]">
        <Container>
          <article className="mx-auto max-w-3xl overflow-hidden rounded-xl bg-white shadow-sm border border-gray-100">
            <div className="aspect-[570/278] w-full overflow-hidden bg-gray-100">
              <img
                src={post.image}
                alt={post.alt || post.title}
                onError={(e) => {
                  if (post.remoteFallback && e.currentTarget.src !== post.remoteFallback) {
                    e.currentTarget.src = post.remoteFallback;
                  }
                }}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 md:p-10 space-y-6">
              <p className="text-base md:text-lg leading-relaxed text-[var(--color-navy-900)]">
                {content?.summary}
              </p>

              {content?.points && (
                <div>
                  <h2 className="text-xl font-bold text-[var(--color-navy-900)] mb-4 font-[var(--font-primary)]">
                    Key Requirements & Process
                  </h2>
                  <ul className="space-y-3">
                    {content.points.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm md:text-base text-[var(--color-text-muted)] leading-relaxed">
                        <CheckCircle size={18} className="mt-0.5 shrink-0 text-[var(--color-brand-blue)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/blog/"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-brand-blue)] transition-colors"
                >
                  <ArrowLeft size={15} />
                  Back to All Articles
                </Link>

                <div className="flex flex-wrap items-center gap-3">
                  {content?.relatedService && (
                    <Link
                      to={content.relatedService.to}
                      className="rounded-full border border-[var(--color-brand-blue)] px-5 py-2 text-sm font-semibold text-[var(--color-brand-blue)] hover:bg-[var(--color-brand-blue)] hover:text-white transition-colors"
                    >
                      {content.relatedService.label}
                    </Link>
                  )}
                  <Link
                    to="/contact-us/"
                    className="rounded-full bg-[var(--color-brand-blue)] px-5 py-2 text-sm font-semibold text-white hover:bg-[var(--color-brand-blue)]/90 transition-colors"
                  >
                    Consult Our Team
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </Container>
      </section>
    </div>
  );
}
