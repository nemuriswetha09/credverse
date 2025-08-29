import { MapPin, Phone, Mail, CreditCard, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const loanTypes = [
    'Education Loans',
    'Home Loans', 
    'Personal Loans',
    'Business Loans',
    'Vehicle Loans',
    'Gold Loans'
  ];

  const quickLinks = [
    { label: 'About Us', href: '#why-choose' },
    { label: 'Loan Calculator', href: '#eligibility' },
    { label: 'Apply Now', href: '#contact' },
    { label: 'Customer Reviews', href: '#testimonials' },
    { label: 'Contact Us', href: '#contact' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  return (
    <footer className="bg-primary bg-blue-950 text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <CreditCard className="h-8 w-8 text-accent" />
              <span className="text-2xl font-bold">Credverse</span>
            </div>
            <p className="text-primary-foreground/80 mb-6 max-w-md">
              Your trusted partner for all loan needs. We make your financial dreams come true 
              with fast, simple, and reliable loan solutions.
            </p>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                <span>Mumbai, Maharashtra</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                <span>+91 1800-123-4567</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                <span>info@credverse.com</span>
              </div>
            </div>
          </div>

          {/* Loan Types */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Loan Types</h4>
            <ul className="space-y-2 text-sm">
              {loanTypes.map((loan, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection('#loans')}
                    className="hover:text-accent transition-colors"
                  >
                    {loan}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection(link.href)}
                    className="hover:text-accent transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm mb-6">
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Loan Calculator
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  EMI Calculator
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Interest Rates
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Customer Support
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div>
              <h5 className="font-medium mb-3">Follow Us</h5>
              <div className="flex space-x-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="bg-primary-foreground/10 p-2 rounded-full hover:bg-accent hover:text-accent-foreground transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <div className="text-primary-foreground/80 mb-4 md:mb-0">
              © 2024 Credverse. All rights reserved.
            </div>
            <div className="flex space-x-6 text-primary-foreground/80">
              <a href="#" className="hover:text-accent transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-accent transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
          
          <div className="text-center mt-4 pt-4 border-t border-primary-foreground/10">
            <p className="text-xs text-primary-foreground/60">
              Credverse is a trademark of Credverse Financial Services Ltd. | 
              Licensed by RBI | NBFC Registration No. 12345678901
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;