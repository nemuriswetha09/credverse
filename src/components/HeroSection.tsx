import { Button } from '@/components/ui/button';
import { CreditCard, TrendingUp, Shield, Clock } from 'lucide-react';
import heroImage from '@/assets/hero-finance.jpg';

const HeroSection = () => {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToEligibility = () => {
    const element = document.querySelector('#eligibility');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Credverse - Your trusted loan partner" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-fintech-gradient/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="flex justify-center mb-6">
            <CreditCard className="h-16 w-16 text-accent" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Your Dreams, Our <span className="text-accent">Credit</span>
          </h1>
          
          <p className="text-6xl md:text-2xl mb-8 text-blue-900 max-w-3xl mx-auto">
            Fast, Simple & Reliable Loans with Credverse
          </p>
          
          <p className="text-lg mb-12 text-gray-900 max-w-2xl mx-auto">
            Get instant approval on education loans, home loans, personal loans and more. 
            Lowest interest rates with easy EMI options to make your dreams come true.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button 
              size="lg" 
              className="bg-accent hover:bg-accent-dark text-accent-foreground font-semibold px-8 py-4 text-lg"
              onClick={scrollToContact}
            >
              Apply Now
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-blue-950 hover:bg-white hover:text-primary font-semibold px-8 py-4 text-lg"
              onClick={scrollToEligibility}
            >
              Check Eligibility
            </Button>
          </div>

          {/* Key Features */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Clock className="h-8 w-8 text-accent" />
              </div>
              <div className="text-2xl font-bold">Fast</div>
              <div className="text-sm text-gray-200">Approval</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <TrendingUp className="h-8 w-8 text-accent" />
              </div>
              <div className="text-2xl font-bold">Lowest</div>
              <div className="text-sm text-gray-200">Interest Rates</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <Shield className="h-8 w-8 text-accent" />
              </div>
              <div className="text-2xl font-bold">Trusted</div>
              <div className="text-sm text-gray-200">& Secure</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                <CreditCard className="h-8 w-8 text-accent" />
              </div>
              <div className="text-2xl font-bold">Easy</div>
              <div className="text-sm text-gray-200">EMI Options</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;