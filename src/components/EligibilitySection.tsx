import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calculator, CheckCircle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const EligibilitySection = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    loanType: '',
    loanAmount: '',
    income: '',
    employment: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.phone || !formData.loanType || !formData.loanAmount) {
      toast({
        title: "Please fill in all required fields",
        description: "Name, phone, loan type, and loan amount are required.",
        variant: "destructive"
      });
      return;
    }

    // Simulate eligibility check
    toast({
      title: "Eligibility Check Submitted!",
      description: "Our team will contact you within 24 hours with your eligibility status.",
    });

    // Reset form
    setFormData({
      name: '',
      phone: '',
      email: '',
      loanType: '',
      loanAmount: '',
      income: '',
      employment: ''
    });
  };

  const eligibilityRequirements = [
    { type: 'Education Loan', minAge: '18', maxAge: '35', minIncome: '2 LPA', documents: 'ID, Income Proof, Academic Records' },
    { type: 'Home Loan', minAge: '21', maxAge: '65', minIncome: '3 LPA', documents: 'ID, Income Proof, Property Documents' },
    { type: 'Personal Loan', minAge: '21', maxAge: '60', minIncome: '2.5 LPA', documents: 'ID, Income Proof, Bank Statements' },
    { type: 'Business Loan', minAge: '21', maxAge: '65', minIncome: '5 LPA', documents: 'ID, Business License, Financial Statements' },
    { type: 'Vehicle Loan', minAge: '18', maxAge: '65', minIncome: '2 LPA', documents: 'ID, Income Proof, Vehicle Quotation' }
  ];

  return (
    <section id="eligibility" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Calculator className="h-12 w-12 text-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Check Your <span className="text-primary">Eligibility</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Quick eligibility check in just 2 minutes. Get instant pre-approval for your loan
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Eligibility Form */}
          <div className="bg-card rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-semibold text-card-foreground mb-6">
              Quick Eligibility Check
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="Enter your phone number"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="Enter your email address"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="loanType">Loan Type *</Label>
                  <Select value={formData.loanType} onValueChange={(value) => handleInputChange('loanType', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select loan type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="education">Education Loan</SelectItem>
                      <SelectItem value="home">Home Loan</SelectItem>
                      <SelectItem value="personal">Personal Loan</SelectItem>
                      <SelectItem value="business">Business Loan</SelectItem>
                      <SelectItem value="vehicle">Vehicle Loan</SelectItem>
                      <SelectItem value="gold">Gold Loan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="loanAmount">Loan Amount *</Label>
                  <Input
                    id="loanAmount"
                    type="text"
                    value={formData.loanAmount}
                    onChange={(e) => handleInputChange('loanAmount', e.target.value)}
                    placeholder="₹5,00,000"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="income">Monthly Income</Label>
                  <Input
                    id="income"
                    type="text"
                    value={formData.income}
                    onChange={(e) => handleInputChange('income', e.target.value)}
                    placeholder="₹50,000"
                  />
                </div>
                <div>
                  <Label htmlFor="employment">Employment Type</Label>
                  <Select value={formData.employment} onValueChange={(value) => handleInputChange('employment', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select employment type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="salaried">Salaried</SelectItem>
                      <SelectItem value="self-employed">Self Employed</SelectItem>
                      <SelectItem value="business">Business Owner</SelectItem>
                      <SelectItem value="student">Student</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button type="submit" className="w-full bg-fintech-gradient hover:opacity-90 text-white font-semibold py-3">
                Check Eligibility Now
              </Button>
            </form>
          </div>

          {/* Eligibility Requirements */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              Eligibility Requirements
            </h3>
            
            {eligibilityRequirements.map((req, index) => (
              <div key={index} className="bg-card rounded-xl p-6 shadow-lg">
                <h4 className="text-lg font-semibold text-card-foreground mb-4 flex items-center">
                  <CheckCircle className="h-5 w-5 text-accent mr-2" />
                  {req.type}
                </h4>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Age:</span>
                    <div className="font-medium">{req.minAge} - {req.maxAge} years</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Min Income:</span>
                    <div className="font-medium">{req.minIncome}</div>
                  </div>
                </div>
                
                <div className="mt-3">
                  <span className="text-muted-foreground text-sm">Required Documents:</span>
                  <div className="text-sm font-medium mt-1">{req.documents}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EligibilitySection;