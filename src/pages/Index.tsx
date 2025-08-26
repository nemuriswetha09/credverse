import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import LoanCategoriesSection from '@/components/LoanCategoriesSection';
import WhyChooseSection from '@/components/WhyChooseSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import EligibilitySection from '@/components/EligibilitySection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <LoanCategoriesSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <EligibilitySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
