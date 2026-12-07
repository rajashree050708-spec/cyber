// @ts-nocheck
import CyberBackground from '@/components/ui/CyberBackground';
import HomeNavbar from '@/components/home/HomeNavbar';
import HeroSection from '@/components/home/HeroSection';
import {
  TrustedCompanies,
  FeaturesSection,
  WorkflowSection,
  StatsSection,
  DashboardPreview,
  CarouselSection,
  TestimonialsSection,
  FAQSection,
  Footer,
} from '@/components/home/HomeSections';

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-dark overflow-x-hidden">
      <CyberBackground />
      <HomeNavbar />
      <HeroSection />
      <TrustedCompanies />
      <FeaturesSection />
      <WorkflowSection />
      <StatsSection />
      <DashboardPreview />
      <CarouselSection />
      <TestimonialsSection />
      <FAQSection />
      <Footer />
    </div>
  );
}
