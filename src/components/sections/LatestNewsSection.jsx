import { Link } from 'react-router-dom';
import Container from '../ui/Container';
import BlogCard from '../ui/BlogCard';
import { NEWS_POSTS } from '../../data/news';

/**
 * LatestNewsSection — LATEST NEWS (Phase 5, Section 8)
 *
 * - Heading: LATEST NEWS (36px, font-weight 800, uppercase)
 * - 2 intro paragraphs with inline links (/pseb-registration/, /sale-tax-supplies/)
 * - 3-column grid of shadowed BlogCards
 */
export default function LatestNewsSection() {
  return (
    <section className="bg-nav-surface/50 py-12 md:py-16 lg:py-20" aria-label="Latest News">
      <Container>
        <h2
          className="mb-6 font-extrabold uppercase tracking-tight text-text-primary"
          style={{ fontSize: '36px', fontWeight: 800 }}
        >
          LATEST NEWS
        </h2>

        <div className="mb-10 max-w-4xl space-y-3 text-sm leading-relaxed text-text-muted md:text-base">
          <p>
            Welcome to our Latest News section — your go-to source for important updates on business
            regulations, tax policies, SECP notifications,{' '}
            <Link
              to="/pseb-registration/"
              className="font-semibold text-text-primary underline hover:text-brand-blue"
            >
              PSEB
            </Link>{' '}
            requirements, and changes in FBR/SRB procedures. We bring you timely and relevant news
            that impacts startups, freelancers, SMEs, and corporate businesses in Pakistan,
            especially those based in Karachi.
          </p>
          <p>
            Our team of expert business income tax and{' '}
            <strong>
              <Link
                to="/sale-tax-supplies/"
                className="text-text-primary underline hover:text-brand-blue"
              >
                sales tax
              </Link>{' '}
              consultants
            </strong>{' '}
            ensures that every update we share is accurate, practical, and helpful for businesses
            looking to stay fully compliant with tax and corporate regulations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {NEWS_POSTS.map((post) => (
            <BlogCard
              key={post.id}
              title={post.title}
              to={post.to}
              author={post.author}
              image={post.image}
              remoteFallback={post.remoteFallback}
              alt={post.alt}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
