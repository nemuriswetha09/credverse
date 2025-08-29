import { Star, Quote } from 'lucide-react';
import { useState, useEffect } from 'react';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Mumbai',
      loanType: 'Education Loan',
      rating: 5,
      comment: 'Credverse made my dream of studying abroad possible. The education loan process was so smooth and the interest rates were incredibly competitive. Highly recommended!',
      amount: '₹25 Lakhs'
    },
    {
      name: 'Rajesh Kumar',
      location: 'Bangalore',
      loanType: 'Home Loan',
      rating: 5,
      comment: 'Finally got my dream home with Credverse home loan. The documentation was minimal and approval was super fast. Best decision ever!',
      amount: '₹75 Lakhs'
    },
    {
      name: 'Anita Patel',
      location: 'Delhi',
      loanType: 'Personal Loan',
      rating: 5,
      comment: 'Needed urgent funds for a medical emergency. Credverse processed my personal loan within 24 hours. Truly grateful for their quick service.',
      amount: '₹5 Lakhs'
    },
    {
      name: 'Vikram Singh',
      location: 'Hyderabad',
      loanType: 'Business Loan',
      rating: 5,
      comment: 'Expanded my restaurant business with Credverse business loan. Their flexible EMI options and competitive rates helped me grow without financial stress.',
      amount: '₹15 Lakhs'
    },
    {
      name: 'Meera Reddy',
      location: 'Chennai',
      loanType: 'Vehicle Loan',
      rating: 5,
      comment: 'Got my dream car financed through Credverse. The process was hassle-free and the customer service was exceptional throughout.',
      amount: '₹8 Lakhs'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section id="testimonials" className="py-20 bg-primary bg-blue-950 text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What Our Customers Say
          </h2>
          <p className="text-xl text-primary-foreground/80 max-w-3xl mx-auto">
            Don't just take our word for it. See what our satisfied customers have to say about their experience with Credverse
          </p>
        </div>

        {/* Testimonial Slider */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl p-8 shadow-2xl text-card-foreground min-h-[300px] flex flex-col justify-center">
            <div className="flex justify-center mb-6">
              <Quote className="h-12 w-12 text-primary" />
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-lg md:text-xl leading-relaxed mb-6 italic">
                "{testimonials[currentIndex].comment}"
              </p>

              <div className="border-t border-muted pt-6">
                <div className="flex flex-col md:flex-row items-center justify-between">
                  <div className="text-center md:text-left mb-4 md:mb-0">
                    <h4 className="text-xl font-semibold">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-muted-foreground">
                      {testimonials[currentIndex].location} • {testimonials[currentIndex].loanType}
                    </p>
                  </div>
                  <div className="text-center md:text-right">
                    <div className="text-lg font-semibold text-primary">
                      {testimonials[currentIndex].amount}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Loan Amount
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-accent scale-125'
                    : 'bg-primary-foreground/30 hover:bg-primary-foreground/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 max-w-3xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">50,000+</div>
            <div className="text-sm text-primary-foreground/80">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">₹500+ Cr</div>
            <div className="text-sm text-primary-foreground/80">Loans Disbursed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">99.2%</div>
            <div className="text-sm text-primary-foreground/80">Satisfaction Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">24 Hours</div>
            <div className="text-sm text-primary-foreground/80">Avg. Approval Time</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;