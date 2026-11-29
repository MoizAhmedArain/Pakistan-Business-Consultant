import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import Container from '../ui/Container';
import NavBar from './NavBar';
import MobileDrawer from './MobileDrawer';
import { ASSETS } from '../../data/assets';

function BrandLogo({ mobile = false }) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-navy-900 text-sm font-extrabold tracking-tight text-white">
          PBC
        </div>
        <div className="leading-tight">
          <span className="block text-base font-extrabold tracking-tight text-navy-900 sm:text-lg">
            PAKISTAN BUSINESS
          </span>
          <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-blue">
            Consultants (PBCK)
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={ASSETS.logo.src}
      alt={ASSETS.logo.alt}
      onError={(e) => {
        if (e.currentTarget.src !== ASSETS.logo.remoteFallback && !e.currentTarget.dataset.triedFallback) {
          e.currentTarget.dataset.triedFallback = 'true';
          e.currentTarget.src = ASSETS.logo.remoteFallback;
        } else {
          setImgError(true);
        }
      }}
      className={
        mobile
          ? 'h-auto w-[220px] max-w-[70vw] object-contain sm:w-[282px]'
          : 'h-auto w-[340px] max-w-full object-contain lg:w-[456px]'
      }
    />
  );
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white">
      {/* Desktop Logo Row */}
      <div className="hidden min-[992px]:block py-5">
        <Container className="flex items-center justify-start">
          <Link to="/" aria-label="Pakistan Business Consultants Home" className="inline-block">
            <BrandLogo />
          </Link>
        </Container>
      </div>

      {/* Mobile / Tablet Header Row (< 992px) */}
      <div className="min-[992px]:hidden border-b border-gray-200 bg-white">
        <Container className="flex min-h-[88px] items-center justify-between gap-4 py-3 sm:min-h-[104px]">
          <Link to="/" aria-label="Pakistan Business Consultants Home" className="inline-block">
            <BrandLogo mobile />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-gray-200 text-navy-900 transition-colors hover:bg-gray-50 cursor-pointer"
          >
            <Menu className="h-6 w-6" />
          </button>
        </Container>
      </div>

      {/* Desktop Primary Nav Strip */}
      <NavBar />

      {/* Mobile Slide-Out Drawer */}
      <MobileDrawer open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </header>
  );
}
