import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import Container from '../components/ui/Container';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import CallbackSection from '../components/sections/CallbackSection';
import { OFFICE_CONTACT } from '../data/news';

const CONTACT_CRUMBS = [
  { label: 'Home', to: '/' },
  { label: 'Contact Us' },
];

export default function ContactPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[var(--color-navy-900)] py-14 text-white">
        <Container>
          <Breadcrumbs crumbs={CONTACT_CRUMBS} dark />
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-3 text-3xl md:text-4xl font-bold font-[var(--font-primary)]"
          >
            Contact Us
          </motion.h1>
          <p className="mt-3 text-blue-200 max-w-2xl text-sm md:text-base leading-relaxed">
            Get in touch with our team of experts. We're available Monday – Saturday, 9 AM – 5 PM.
          </p>
        </Container>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-[#F4F6F9]">
        <Container>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center"
            >
              <div className="w-14 h-14 bg-[var(--color-brand-blue)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin size={24} className="text-[var(--color-brand-blue)]" />
              </div>
              <h3 className="font-bold text-[var(--color-navy-900)] mb-2 font-[var(--font-primary)]">Office Address</h3>
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">{OFFICE_CONTACT.address}</p>
              <a
                href={OFFICE_CONTACT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-3 text-xs font-semibold text-[var(--color-brand-blue)] hover:underline"
              >
                View on Google Maps →
              </a>
            </motion.div>

            {/* Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center"
            >
              <div className="w-14 h-14 bg-[var(--color-brand-blue)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock size={24} className="text-[var(--color-brand-blue)]" />
              </div>
              <h3 className="font-bold text-[var(--color-navy-900)] mb-2 font-[var(--font-primary)]">Office Hours</h3>
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">{OFFICE_CONTACT.hours}</p>
            </motion.div>

            {/* Phone */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center"
            >
              <div className="w-14 h-14 bg-[var(--color-brand-blue)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone size={24} className="text-[var(--color-brand-blue)]" />
              </div>
              <h3 className="font-bold text-[var(--color-navy-900)] mb-2 font-[var(--font-primary)]">Phone</h3>
              <div className="space-y-1">
                {OFFICE_CONTACT.contacts.map((c) => (
                  <div key={c.tel}>
                    <a
                      href={`tel:${c.tel}`}
                      className="text-sm text-[var(--color-brand-blue)] hover:underline font-medium"
                    >
                      {c.phone}
                    </a>
                    <p className="text-xs text-[var(--color-text-muted)]">{c.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Email */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center"
            >
              <div className="w-14 h-14 bg-[var(--color-brand-blue)]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail size={24} className="text-[var(--color-brand-blue)]" />
              </div>
              <h3 className="font-bold text-[var(--color-navy-900)] mb-2 font-[var(--font-primary)]">Email Us</h3>
              <a
                href="mailto:info@pbck.pk"
                className="text-sm text-[var(--color-brand-blue)] hover:underline font-medium"
              >
                info@pbck.pk
              </a>
              <p className="text-xs text-[var(--color-text-muted)] mt-1">We respond within 1 business day</p>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Callback form + Map (reuse existing section) */}
      <CallbackSection />
    </div>
  );
}
