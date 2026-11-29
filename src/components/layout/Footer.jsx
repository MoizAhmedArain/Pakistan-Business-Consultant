import { Link } from 'react-router-dom';
import Container from '../ui/Container';
import { FOOTER_LINKS } from '../../data/navigation';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-white">
      <Container className="flex flex-col items-center justify-between gap-4 pt-7 pb-44 text-center md:flex-row md:pt-7 md:pb-32 md:text-left">
        <p className="text-[13px] leading-relaxed text-white/90">
          Copyright &copy; {currentYear}. Pakistan Business Consultants. All Rights Reserved.
        </p>

        <nav aria-label="Footer Navigation">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px]">
            {FOOTER_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-white/90 transition-colors duration-200 hover:text-cyan-rail"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
