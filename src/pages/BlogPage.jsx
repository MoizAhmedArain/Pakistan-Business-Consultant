import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Container from '../components/ui/Container';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import BlogCard from '../components/ui/BlogCard';
import { NEWS_POSTS } from '../data/news';

const BLOG_CRUMBS = [
  { label: 'Home', to: '/' },
  { label: 'Blog' },
];

const stagger = { show: { transition: { staggerChildren: 0.12 } } };
const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export default function BlogPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[var(--color-navy-900)] py-14 text-white">
        <Container>
          <Breadcrumbs crumbs={BLOG_CRUMBS} dark />
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-3 text-3xl md:text-4xl font-bold font-[var(--font-primary)]"
          >
            Latest News & Insights
          </motion.h1>
          <p className="mt-3 text-blue-200 max-w-2xl text-sm md:text-base leading-relaxed">
            Stay up to date with the latest updates on taxation, corporate law, and business compliance in Pakistan.
          </p>
        </Container>
      </section>

      {/* Blog Grid */}
      <section className="py-16 bg-[#F4F6F9]">
        <Container>
          {NEWS_POSTS.length > 0 ? (
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {NEWS_POSTS.map((post) => (
                <motion.div key={post.id} variants={fadeUp}>
                  <BlogCard
                    title={post.title}
                    to={post.to}
                    author={post.author}
                    image={post.image}
                    remoteFallback={post.remoteFallback}
                    alt={post.alt}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-24 text-[var(--color-text-muted)]">
              <p className="text-lg">No posts available yet. Check back soon.</p>
            </div>
          )}

          {/* Coming soon notice */}
          <div className="mt-12 text-center">
            <p className="text-sm text-[var(--color-text-muted)]">
              More articles coming soon. Subscribe to our newsletter or{' '}
              <Link to="/contact-us/" className="text-[var(--color-brand-blue)] hover:underline">
                contact us
              </Link>{' '}
              for expert insights on Pakistani tax and business law.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
