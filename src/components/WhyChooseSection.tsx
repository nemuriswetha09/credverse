import { Clock, TrendingDown, CreditCard, Users, Shield, CheckCircle } from 'lucide-react';

const WhyChooseSection = () => {
  const features = [
    {
      icon: Clock,
      title: 'Fast Approval Process',
      description: 'Get your loan approved within 24 hours with our streamlined digital process and minimal documentation.',
      stats: '24 Hours',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: TrendingDown,
      title: 'Lowest Interest Rates',
      description: 'Enjoy competitive interest rates starting from as low as 8.5% per annum across all loan categories.',
      stats: 'From 8.5%',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: CreditCard,
      title: 'Easy EMI Options',
      description: 'Flexible repayment options with EMIs that fit your budget. Choose tenure from 1 to 30 years.',
      stats: 'Up to 30 Years',
      color: 'text-purple-600',  
      bgColor: 'bg-purple-50'
    },
    {
      icon: Users,
      title: 'Trusted by Thousands',
      description: 'Over 50,000+ happy customers have achieved their dreams with Credverse. Join our growing family.',
      stats: '50,000+',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const additionalBenefits = [
    'No hidden charges or processing fees',
    'Digital loan management platform',
    '24/7 customer support',
    'Pre-approved loan offers for existing customers',
    'Doorstep service available',
    'Insurance coverage options available'
  ];

  return (
    <section id="why-choose" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Why Choose <span className="text-primary">Credverse</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're committed to making your loan journey smooth, transparent, and hassle-free
          </p>
        </div>

        {/* Main Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 ${feature.bgColor} rounded-full mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`h-8 w-8 ${feature.color}`} />
              </div>
              
              <div className={`text-3xl font-bold ${feature.color} mb-2`}>
                {feature.stats}
              </div>
              
              <h3 className="text-xl font-semibold text-card-foreground mb-3">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Benefits */}
        <div className="bg-card rounded-2xl p-8 shadow-lg">
          <div className="flex items-center justify-center mb-6">
            <Shield className="h-8 w-8 text-primary mr-3" />
            <h3 className="text-2xl font-semibold text-card-foreground">
              Additional Benefits
            </h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {additionalBenefits.map((benefit, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-muted-foreground">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;