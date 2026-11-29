import HeroSlider from '../components/sections/HeroSlider';
import AboutSection from '../components/sections/AboutSection';
import WhyChooseSection from '../components/sections/WhyChooseSection';
import ServicesSection from '../components/sections/ServicesSection';
import ClientsSection from '../components/sections/ClientsSection';
import ConsultantsSection from '../components/sections/ConsultantsSection';
import FaqSection from '../components/sections/FaqSection';
import LatestNewsSection from '../components/sections/LatestNewsSection';
import CallbackSection from '../components/sections/CallbackSection';

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* Phase 3 — Sections 1-3 */}
      <HeroSlider />
      <AboutSection />
      <WhyChooseSection />

      {/* Phase 4 — Sections 4-6 */}
      <ServicesSection />
      <ClientsSection />
      <ConsultantsSection />

      {/* Phase 5 — Sections 7-9 */}
      <FaqSection />
      <LatestNewsSection />
      <CallbackSection />
    </div>
  );
}
