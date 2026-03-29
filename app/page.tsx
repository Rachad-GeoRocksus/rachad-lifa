import { Header } from '@/components/sections/header';
import { HeroSection } from '@/components/sections/hero';
import { SocialProofSection } from '@/components/sections/social-proof';
import { ServicesSection } from '@/components/sections/services';
import { OperationalCapacitySection } from '@/components/sections/operational-capacity';
import { PortfolioSection } from '@/components/sections/portfolio';
import { ContactFormSection } from '@/components/sections/contact-form';
import { Footer } from '@/components/sections/footer';

export default function Home() {
  return (
    <main>
      <Header />
      <HeroSection />
      <SocialProofSection />
      <ServicesSection />
      <OperationalCapacitySection />
      <PortfolioSection />
      <ContactFormSection />
      <Footer />
    </main>
  );
}
