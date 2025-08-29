import { GraduationCap, Home, User, Briefcase, Car, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import businessLoanImage from "../assets/business-loan.jpg";
import homeLoanImage from "../assets/home-loan.jpg";
import personalLoanImage from "../assets/personal-loan.jpg";
import educationLoanImage from "../assets/education-loan.jpg";
import vehicleLoanImage from "../assets/vehicle-loan.jpg";

const LoanCategoriesSection = () => {
  const loanCategories = [
    {
      title: 'Education Loans',
      description: 'Fund your dreams of higher education with our comprehensive education loan schemes.',
      icon: GraduationCap,
      image: educationLoanImage,
      features: ['Up to ₹50 Lakhs', 'Low Interest Rates', 'Flexible Repayment', 'Quick Processing'],
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Home Loans',
      description: 'Own your dream home with our attractive home loan options and easy EMIs.',
      icon: Home,
      image: homeLoanImage,
      features: ['Up to ₹10 Crores', 'Competitive Rates', 'Long Tenure', 'Minimal Documentation'],
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Personal Loans',
      description: 'Meet your personal financial needs with our hassle-free personal loans.',
      icon: User,
      image: personalLoanImage,
      features: ['Up to ₹40 Lakhs', 'Instant Approval', 'No Collateral', 'Same Day Disbursal'],
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Business Loans',
      description: 'Grow your business with our tailored business loan solutions.',
      icon: Briefcase,
      image: businessLoanImage,
      features: ['Up to ₹5 Crores', 'Working Capital', 'Equipment Finance', 'Startup Friendly'],
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Vehicle Loans',
      description: 'Drive your dream vehicle with our easy vehicle financing options.',
      icon: Car,
      image: vehicleLoanImage,
      features: ['Up to 90% Finance', 'New & Used Cars', 'Quick Approval', 'Flexible EMIs'],
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      title: 'Gold Loans',
      description: 'Get instant cash against your gold jewelry with attractive interest rates.',
      icon: CreditCard,
      image: personalLoanImage, // Placeholder image
      features: ['Instant Cash', 'Safe Custody', 'Low Interest', 'Easy Repayment'],
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    }
  ];

  const scrollToEligibility = () => {
    const element = document.querySelector('#eligibility');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="loans" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Loan Categories
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose from our wide range of loan products designed to meet your specific financial needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loanCategories.map((loan, index) => (
            <div
              key={index}
              className="group bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={loan.image}
                  alt={loan.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <div className={`p-3 rounded-full ${loan.bgColor}`}>
                    <loan.icon className={`h-6 w-6 ${loan.color}`} />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-semibold text-card-foreground mb-3">
                  {loan.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {loan.description}
                </p>

                <div className="grid grid-cols-2 gap-2 mb-6">
                  {loan.features.map((feature, idx) => (
                    <div key={idx} className="text-sm text-muted-foreground flex items-center">
                      <div className="w-2 h-2 bg-accent rounded-full mr-2"></div>
                      {feature}
                    </div>
                  ))}
                </div>

                <Button 
                  className="w-full bg-primary hover:bg-primary-dark text-primary-foreground"
                  onClick={scrollToEligibility}
                >
                  Check Eligibility
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoanCategoriesSection;