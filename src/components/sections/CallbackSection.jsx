import { useState } from 'react';
import { MapPin, ExternalLink, Phone, Clock, CheckCircle2 } from 'lucide-react';
import Container from '../ui/Container';
import { OFFICE_CONTACT } from '../../data/news';
import { ASSETS } from '../../data/assets';

/**
 * CallbackSection — REQUEST A CALL BACK & Office Map (Phase 5, Section 9)
 *
 * - Dark architectural backdrop with high-contrast navy/black overlay
 * - Left column: Official Google Maps embed + visually consistent Karachi office location card
 *   with working external Google Maps link (handles sandbox/blocked embeds cleanly)
 * - Right column: Contact numbers + Request a Call Back form with high-contrast #FFFFFF labels
 *   and #FCA5A5 validation error messages (fixes reference dark-on-dark readability defect)
 */
export default function CallbackSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'This field is required.';
    if (!formData.email.trim()) {
      nextErrors.email = 'This field is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) nextErrors.phone = 'This field is required.';
    if (!formData.message.trim()) nextErrors.message = 'This field is required.';
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      className="relative overflow-hidden bg-navy-900 py-14 text-white md:py-20"
      aria-label="Request a Call Back"
    >
      {/* Architectural background image + dark overlay for guaranteed contrast */}
      <img
        src={ASSETS.callback.backdrop.src}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div
        className="absolute inset-0 bg-gradient-to-br from-navy-900/95 via-navy-900/85 to-black/90"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column — Google Maps Embed + Fallback Location Card */}
          <div className="flex flex-col overflow-hidden rounded-md border border-white/15 bg-navy-800/80 shadow-xl lg:col-span-6">
            <div className="relative min-h-[340px] flex-1 bg-navy-900/70 sm:min-h-[420px]">
              <iframe
                src={OFFICE_CONTACT.googleMapsEmbedUrl}
                title="Pakistan Business Consultants — Karachi Office Location"
                aria-label="Pakistan Business Consultants Map"
                loading="lazy"
                className="h-full min-h-[340px] w-full border-0 sm:min-h-[420px]"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Visually consistent location card (always visible fallback & quick action) */}
            <div className="border-t border-white/15 bg-navy-900/95 p-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <MapPin className="h-4 w-4 shrink-0 text-cyan-rail" />
                    <span>Pakistan Business Consultants (Karachi Office)</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-200">
                    {OFFICE_CONTACT.address}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-cyan-rail" />
                    <span>{OFFICE_CONTACT.hours}</span>
                  </div>
                </div>

                <a
                  href={OFFICE_CONTACT.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded bg-brand-blue px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-blue-hover"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column — Contact Details & Request a Call Back Form */}
          <div className="lg:col-span-6">
            <h3
              className="mb-3 font-extrabold uppercase tracking-tight text-white"
              style={{ fontSize: '36px', fontWeight: 700, lineHeight: 1.2 }}
            >
              REQUEST A CALL BACK
            </h3>

            <p className="mb-4 text-sm leading-relaxed text-slate-100">
              If you required any Service, Please meet our Consultants during office timing or
              contact us during working Hours
            </p>

            <ul className="mb-6 space-y-1.5 text-sm text-slate-100">
              {OFFICE_CONTACT.contacts.map((c) => (
                <li key={c.label} className="flex flex-wrap items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-cyan-rail" aria-hidden="true" />
                  <span>{c.label}:</span>
                  <a
                    href={`tel:${c.tel}`}
                    className="font-semibold text-white underline-offset-2 hover:text-cyan-rail hover:underline"
                  >
                    {c.phone}
                  </a>
                </li>
              ))}
            </ul>

            {submitted ? (
              <div
                role="status"
                className="rounded-md border border-cyan-rail/40 bg-navy-800/90 p-6 text-white"
              >
                <div className="mb-2 flex items-center gap-2 text-lg font-semibold text-cyan-rail">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Callback Details Ready</span>
                </div>
                <p className="mb-4 text-sm leading-relaxed text-slate-200">
                  Thank you, <strong>{formData.name}</strong>. This static preview does not send
                  form submissions to a backend server. Please send your inquiry directly via
                  WhatsApp or email, or call our consultants on{' '}
                  <a href="tel:+922134302775" className="font-semibold text-white underline">
                    +92-21-34302775-78
                  </a>{' '}
                  during working hours.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`https://wa.me/923340200347?text=${encodeURIComponent(
                      `Hello PBCK, my name is ${formData.name} (${formData.phone}, ${formData.email}). Subject: ${formData.subject || 'Callback Request'}. ${formData.message}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded bg-whatsapp px-4 py-2 text-xs font-semibold text-navy-900 transition hover:opacity-90"
                  >
                    Send via WhatsApp
                  </a>
                  <a
                    href={`mailto:mazhar@pbck.pk?subject=${encodeURIComponent(
                      formData.subject || `Callback Request from ${formData.name}`
                    )}&body=${encodeURIComponent(
                      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`
                    )}`}
                    className="inline-flex items-center rounded bg-brand-blue px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-blue-hover"
                  >
                    Send via Email
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center rounded border border-white/30 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
                  >
                    Edit / Reset Form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="callback-name"
                      className="mb-1.5 block text-sm font-medium text-white"
                    >
                      Name <span className="text-red-300">*</span>
                    </label>
                    <input
                      id="callback-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full rounded bg-white px-3.5 py-2.5 text-sm text-text-primary placeholder:text-gray-400 focus:outline-none focus:ring-2 ${
                        errors.name
                          ? 'border-2 border-red-400 focus:ring-red-300'
                          : 'border border-white/20 focus:ring-brand-blue'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-red-300" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="callback-email"
                      className="mb-1.5 block text-sm font-medium text-white"
                    >
                      Email <span className="text-red-300">*</span>
                    </label>
                    <input
                      id="callback-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your Email"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full rounded bg-white px-3.5 py-2.5 text-sm text-text-primary placeholder:text-gray-400 focus:outline-none focus:ring-2 ${
                        errors.email
                          ? 'border-2 border-red-400 focus:ring-red-300'
                          : 'border border-white/20 focus:ring-brand-blue'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-red-300" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="callback-phone"
                      className="mb-1.5 block text-sm font-medium text-white"
                    >
                      Phone <span className="text-red-300">*</span>
                    </label>
                    <input
                      id="callback-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone Number"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full rounded bg-white px-3.5 py-2.5 text-sm text-text-primary placeholder:text-gray-400 focus:outline-none focus:ring-2 ${
                        errors.phone
                          ? 'border-2 border-red-400 focus:ring-red-300'
                          : 'border border-white/20 focus:ring-brand-blue'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-red-300" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="callback-subject"
                      className="mb-1.5 block text-sm font-medium text-white"
                    >
                      Subject
                    </label>
                    <input
                      id="callback-subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Subject (Optional)"
                      className="w-full rounded border border-white/20 bg-white px-3.5 py-2.5 text-sm text-text-primary placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-blue"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="callback-message"
                    className="mb-1.5 block text-sm font-medium text-white"
                  >
                    Message <span className="text-red-300">*</span>
                  </label>
                  <textarea
                    id="callback-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full rounded bg-white px-3.5 py-2.5 text-sm text-text-primary placeholder:text-gray-400 focus:outline-none focus:ring-2 ${
                      errors.message
                        ? 'border-2 border-red-400 focus:ring-red-300'
                        : 'border border-white/20 focus:ring-brand-blue'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-red-300" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center rounded bg-brand-blue px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-blue-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
