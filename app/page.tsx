import Navbar from '@/components/navigation/navbar';
import HeroSection from '@/components/sections/hero-section';
import AboutSection from '@/components/sections/about-smartmatch';
import FeaturesSection from '@/components/sections/features-section';
import BenefitsSection from '@/components/sections/benefits-section';
import TeamSection from '@/components/sections/team-section';
import CTASection from '@/components/sections/cta-section';
import Footer from '@/components/footer/footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      {/* AppShowcase Removed as requested */}
      <BenefitsSection />
      <TeamSection />
      <CTASection />
      <Footer />
    </main>
  );
}
