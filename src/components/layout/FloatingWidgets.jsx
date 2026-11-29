import { useEffect, useState } from 'react';
import { ChevronUp, Send, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const COOKIE_STORAGE_KEY = 'pbck_cookie_consent_accepted';
const WHATSAPP_NUMBER = '923340200347';

export default function FloatingWidgets() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [cookieAccepted, setCookieAccepted] = useState(() => {
    try {
      return localStorage.getItem(COOKIE_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 200);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAcceptCookies = () => {
    setCookieAccepted(true);
    try {
      localStorage.setItem(COOKIE_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage failures in restricted modes
    }
  };

  const handleResetCookies = () => {
    setCookieAccepted(false);
    try {
      localStorage.removeItem(COOKIE_STORAGE_KEY);
    } catch {
      // Ignore storage failures
    }
  };

  const handleWhatsAppSend = (e) => {
    e.preventDefault();
    const encoded = encodeURIComponent(
      chatMessage.trim() || 'Hello Pakistan Business Consultants, I would like to inquire about your services.'
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Bottom-left WhatsApp Widget */}
      <div className="pointer-events-none fixed bottom-5 left-4 z-40 sm:bottom-6 sm:left-6">
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto mb-3 w-[300px] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl"
              role="dialog"
              aria-label="WhatsApp Chat Widget"
            >
              <div className="flex items-center justify-between bg-[#075E54] px-4 py-3 text-white">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-white/80">
                    Let&apos;s chat on WhatsApp
                  </p>
                  <p className="text-sm font-bold">Pakistan Business Consultants</p>
                </div>
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  aria-label="Close WhatsApp chat"
                  className="rounded-full p-1 text-white/80 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="bg-[#ECE5DD] p-4">
                <div className="inline-block rounded-lg rounded-tl-none bg-white px-3.5 py-2.5 text-[13px] text-gray-800 shadow-sm">
                  How can I help you? :)
                </div>
              </div>

              <form onSubmit={handleWhatsAppSend} className="flex items-center gap-2 bg-white p-3">
                <input
                  type="text"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="Write your message..."
                  aria-label="WhatsApp message"
                  className="w-full rounded-full border border-gray-300 px-3.5 py-2 text-xs text-gray-900 placeholder:text-gray-400 focus:border-[#49E670] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send WhatsApp message"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-whatsapp-cta text-white transition-opacity hover:opacity-90 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="pointer-events-auto flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setChatOpen((prev) => !prev)}
            aria-label={chatOpen ? 'Close WhatsApp chat' : 'Contact us on WhatsApp'}
            aria-expanded={chatOpen}
            className="relative flex h-13 w-13 items-center justify-center rounded-full bg-whatsapp text-white shadow-widget transition-transform duration-200 hover:scale-105 cursor-pointer"
          >
            <svg viewBox="0 0 32 32" className="h-7 w-7 fill-current" aria-hidden="true">
              <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.6 4.46 1.73 6.4L3.1 28.8l6.58-1.72a12.75 12.75 0 0 0 6.33 1.68h.01c7.06 0 12.8-5.73 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.01 3.2zm7.46 18.2c-.32.9-1.84 1.72-2.55 1.82-.65.1-1.48.14-2.39-.15-.55-.18-1.26-.41-2.16-.8-3.8-1.64-6.28-5.47-6.47-5.72-.19-.26-1.55-2.06-1.55-3.93 0-1.87.98-2.79 1.33-3.17.35-.38.76-.48 1.02-.48h.73c.24 0 .56-.09.87.66.32.77 1.09 2.66 1.18 2.85.1.19.16.41.03.67-.13.26-.19.41-.38.64-.19.22-.4.5-.57.67-.19.19-.39.4-.17.78.22.38.98 1.62 2.1 2.62 1.45 1.29 2.67 1.69 3.05 1.88.38.19.6.16.82-.1.22-.26.95-1.11 1.2-1.49.25-.38.51-.32.86-.19.35.13 2.23 1.05 2.61 1.24.38.19.63.29.72.45.1.16.1.94-.22 1.84z" />
            </svg>
            {!chatOpen && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-badge-alert text-[11px] font-bold text-white shadow">
                1
              </span>
            )}
          </button>

          {!chatOpen && (
            <button
              type="button"
              onClick={() => setChatOpen(true)}
              className="hidden sm:inline-flex items-center rounded-md bg-white px-3 py-1.5 text-xs font-medium text-[#333333] shadow-md border border-gray-100 transition-colors hover:bg-gray-50 cursor-pointer"
            >
              Contact us
            </button>
          )}
        </div>
      </div>

      {/* Bottom-right Scroll-to-Top & Cookie Consent */}
      <div className="pointer-events-none fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-md bg-navy-900 text-white shadow-lg transition-colors hover:bg-brand-blue cursor-pointer"
            >
              <ChevronUp className="h-5 w-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {cookieAccepted ? (
          <button
            type="button"
            onClick={handleResetCookies}
            className="pointer-events-auto rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 shadow-md transition-colors hover:bg-gray-50 cursor-pointer"
          >
            Cookie Settings
          </button>
        ) : (
          <div
            role="region"
            aria-label="Cookie Consent"
            className="pointer-events-auto flex max-w-[calc(100vw-112px)] items-center justify-between gap-3 rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs text-gray-700 shadow-xl sm:max-w-[340px] sm:px-4 sm:py-3"
          >
            <p className="leading-snug">
              We use cookies to enhance your browsing experience on Pakistan Business Consultants.
            </p>
            <button
              type="button"
              onClick={handleAcceptCookies}
              className="shrink-0 rounded bg-brand-blue px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-blue-hover cursor-pointer"
            >
              Accept
            </button>
          </div>
        )}
      </div>
    </>
  );
}
