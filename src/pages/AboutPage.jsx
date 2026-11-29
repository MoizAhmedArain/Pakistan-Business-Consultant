import { motion } from 'framer-motion';
import { Award, Users, Target, Shield, Building2, CheckCircle } from 'lucide-react';
import Container from '../components/ui/Container';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import CallbackSection from '../components/sections/CallbackSection';

const ABOUT_CRUMBS = [
  { label: 'Home', to: '/' },
  { label: 'About Us' },
];

const VALUES = [
  { icon: Award, title: 'Expertise', desc: 'Our team consists of FCMAs, Advocates (High Court), APFAs, and seasoned consultants with decades of combined experience.' },
  { icon: Shield, title: 'Integrity', desc: 'We uphold the highest ethical standards in every client engagement, ensuring confidentiality and transparency at all times.' },
  { icon: Target, title: 'Results-Driven', desc: 'We focus on delivering measurable outcomes — whether minimising tax liabilities, expediting registrations, or structuring optimal solutions.' },
  { icon: Users, title: 'Client-Centric', desc: "Every client's situation is unique. We tailor our services to your specific needs rather than applying a one-size-fits-all approach." },
];

const REGULATORS = [
  'Federal Board of Revenue (FBR)',
  'Securities & Exchange Commission of Pakistan (SECP)',
  'Sindh Revenue Board (SRB)',
  'Pakistan Single Window / WEBOC',
  'Karachi Chamber of Commerce & Industry (KCCI)',
  'Pakistan Engineering Council (PEC)',
  'Pakistan Software Export Board (PSEB)',
  'Intellectual Property Organization of Pakistan (IPO)',
  'Sindh Food Authority (SFA)',
  'Export Promotion Bureau (EPB)',
];

const TEAM = [
  {
    name: 'Mr. M Mazhar Rasheed',
    title: 'FCMA, AHC — Senior Consultant',
    desc: 'Fellow Chartered Management Accountant and Advocate High Court with over two decades of experience in taxation, corporate law, and financial advisory.',
    avatar: 'https://pbck.pk/wp-content/uploads/2024/01/team-1.jpg',
    initials: 'MR',
  },
  {
    name: 'Mr. Ali Faizan',
    title: 'Advocate High Court',
    desc: 'Expert in corporate legal matters, customs disputes, and commercial litigation. Specialises in company law and regulatory compliance.',
    avatar: 'https://pbck.pk/wp-content/uploads/2024/01/team-2.jpg',
    initials: 'AF',
  },
  {
    name: 'Mr. Abdul Ghafoor',
    title: 'FCMA, APFA — Accounts Lead',
    desc: 'Fellow CMA and Associate Pakistan Finance Accountant with expertise in audit, cost management, and accounting retainerships.',
    avatar: 'https://pbck.pk/wp-content/uploads/2024/01/team-3.jpg',
    initials: 'AG',
  },
];

const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

export default function AboutPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[var(--color-navy-900)] py-14 text-white">
        <Container>
          <Breadcrumbs crumbs={ABOUT_CRUMBS} dark />
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-3 text-3xl md:text-4xl font-bold font-[var(--font-primary)]"
          >
            About Pakistan Business Consultants
          </motion.h1>
          <p className="mt-3 text-blue-200 max-w-2xl text-sm md:text-base leading-relaxed">
            Your trusted partner for taxation, corporate, customs, and accounting services in Karachi, Pakistan.
          </p>
        </Container>
      </section>

      {/* Company Story */}
      <section className="py-16 bg-white">
        <Container>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-brand-blue)] mb-3 block">
                Who We Are
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-navy-900)] mb-5 font-[var(--font-primary)]">
                Pakistan's Leading Business Consultancy Firm
              </h2>
              <div className="space-y-4 text-[var(--color-text-muted)] leading-relaxed text-sm md:text-base">
                <p>
                  Pakistan Business Consultants (PBC) is a premier consultancy firm based in Karachi, Pakistan. We offer a comprehensive range of professional services encompassing taxation, corporate law, customs, and accounting to businesses of all sizes — from startups to large corporations.
                </p>
                <p>
                  Our firm is founded and led by qualified professionals including Fellow Chartered Management Accountants (FCMA), Advocates of the High Court (AHC), and Associate Pakistan Finance Accountants (APFA). This multidisciplinary team enables us to provide integrated solutions that address the full spectrum of business compliance and advisory needs.
                </p>
                <p>
                  Located at Al-Hamra Centre on Shaheed-E-Millat Road in Karachi, we serve clients across Pakistan and assist foreign companies with establishing operations in the country.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-xl overflow-hidden shadow-lg"
            >
              <img
                src="https://pbck.pk/wp-content/uploads/2024/01/about-pbck.jpg"
                alt="Pakistan Business Consultants office"
                className="w-full h-72 md:h-80 object-cover"
                onError={(e) => {
                  e.currentTarget.src = '/images/temporary/about-tax-consultant-desk.jpg';
                }}
              />
              {/* Overlay badge */}
              <div className="absolute bottom-4 left-4 bg-[var(--color-brand-blue)] text-white rounded-lg px-4 py-2 shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-wide">Est. in Karachi</p>
                <p className="text-sm font-bold">Trusted by 100+ Businesses</p>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-16 bg-[#F4F6F9]">
        <Container>
          <div className="text-center mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-brand-blue)] mb-3 block">
              Our Principles
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-navy-900)] font-[var(--font-primary)]">
              What Drives Us
            </h2>
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-center"
              >
                <div className="w-14 h-14 bg-[var(--color-brand-blue)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon size={24} className="text-[var(--color-brand-blue)]" />
                </div>
                <h3 className="font-bold text-[var(--color-navy-900)] mb-2 font-[var(--font-primary)]">{title}</h3>
                <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* Team */}
      <section className="py-16 bg-white">
        <Container>
          <div className="text-center mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-brand-blue)] mb-3 block">
              Our People
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-navy-900)] font-[var(--font-primary)]">
              Meet Our Leadership Team
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {TEAM.map((member) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center group"
              >
                <div className="relative mx-auto w-28 h-28 mb-4">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover border-4 border-[var(--color-brand-blue)]/20 group-hover:border-[var(--color-brand-blue)] transition-colors"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div
                    className="w-full h-full rounded-full bg-[var(--color-navy-900)] text-white text-xl font-bold items-center justify-center border-4 border-[var(--color-brand-blue)]/20 hidden"
                    aria-hidden="true"
                  >
                    {member.initials}
                  </div>
                </div>
                <h3 className="font-bold text-[var(--color-navy-900)] font-[var(--font-primary)]">{member.name}</h3>
                <p className="text-[var(--color-brand-blue)] text-xs font-semibold uppercase tracking-wide mb-2">{member.title}</p>
                <p className="text-[var(--color-text-muted)] text-sm leading-relaxed max-w-xs mx-auto">{member.desc}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Regulatory Bodies */}
      <section className="py-16 bg-[#F4F6F9]">
        <Container>
          <div className="text-center mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-brand-blue)] mb-3 block">
              Our Reach
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-navy-900)] font-[var(--font-primary)]">
              Regulatory Bodies We Work With
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {REGULATORS.map((reg) => (
              <div
                key={reg}
                className="flex items-center gap-2 bg-white rounded-lg px-4 py-3 shadow-sm border border-gray-100"
              >
                <CheckCircle size={16} className="text-[var(--color-brand-blue)] shrink-0" />
                <span className="text-xs font-medium text-[var(--color-navy-900)]">{reg}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Reuse Callback CTA */}
      <CallbackSection />
    </div>
  );
}
