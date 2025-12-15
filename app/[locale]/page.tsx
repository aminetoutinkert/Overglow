import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';
import Portfolio from '@/components/sections/Portfolio';
import CaseStudies from '@/components/sections/CaseStudies';
import Testimonials from '@/components/sections/Testimonials';
import TechStack from '@/components/sections/TechStack';
import PricingCalculator from '@/components/sections/PricingCalculator';
import ContactForm from '@/components/sections/ContactForm';
import AnalyticsCTA from '@/components/sections/AnalyticsCTA';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white dark:bg-zinc-950">
      <Hero />
      <Services />
      <Portfolio />
      <CaseStudies />
      <Testimonials />
      <TechStack />
      <PricingCalculator />
      <ContactForm />
      <AnalyticsCTA />
    </main>
  );
}
