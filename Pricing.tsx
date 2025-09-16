import React from 'react';
import { Check, Zap, Crown, Building } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Free',
      icon: Zap,
      price: '0',
      period: '/month',
      description: 'Perfect for trying out virtual labs',
      features: [
        '3 experiments per month',
        'Basic physics & chemistry labs',
        'Browser-only access',
        'Individual progress tracking',
        'Community support'
      ],
      buttonText: 'Start Free',
      buttonStyle: 'border-2 border-gray-300 text-gray-700 hover:bg-gray-50',
      popular: false,
      color: 'gray'
    },
    {
      name: 'Pro',
      icon: Crown,
      price: '29',
      period: '/month',
      description: 'Ideal for serious students and educators',
      features: [
        'Unlimited experiments',
        'All Physics, Chemistry & Engineering labs',
        'VR/AR headset support',
        'Advanced progress analytics',
        'Downloadable lab reports',
        'Priority support',
        'Collaborative lab sessions'
      ],
      buttonText: 'Start Pro Trial',
      buttonStyle: 'bg-gradient-to-r from-secondary-500 to-secondary-600 text-white hover:from-secondary-600 hover:to-secondary-700',
      popular: true,
      color: 'secondary'
    },
    {
      name: 'University',
      icon: Building,
      price: 'Custom',
      period: '',
      description: 'Complete solution for institutions',
      features: [
        'Unlimited users & experiments',
        'Custom lab creation tools',
        'LMS integration (Canvas, Blackboard)',
        'Student analytics dashboard',
        'White-label branding',
        'Dedicated account manager',
        'Training & onboarding',
        '24/7 premium support'
      ],
      buttonText: 'Contact Sales',
      buttonStyle: 'border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white',
      popular: false,
      color: 'primary'
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl lg:text-5xl text-primary-500 mb-6">
            Choose Your Plan
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Start with our free tier and upgrade as your needs grow. Universities get custom solutions 
            tailored to their specific requirements.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative bg-white/70 backdrop-blur-md rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 ${
                plan.popular 
                  ? 'border-secondary-300 transform scale-105' 
                  : 'border-gray-200/50 hover:border-gray-300'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-secondary-500 to-accent-500 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                  Most Popular
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <div className={`w-16 h-16 bg-gradient-to-r ${
                  plan.color === 'secondary' ? 'from-secondary-500 to-secondary-600' :
                  plan.color === 'primary' ? 'from-primary-500 to-primary-600' :
                  'from-gray-500 to-gray-600'
                } rounded-xl flex items-center justify-center mx-auto mb-4`}>
                  <plan.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="font-heading font-bold text-2xl text-primary-500 mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {plan.description}
                </p>

                <div className="flex items-baseline justify-center">
                  <span className="font-heading font-bold text-4xl text-primary-500">
                    {plan.price === 'Custom' ? plan.price : `$${plan.price}`}
                  </span>
                  {plan.period && (
                    <span className="text-gray-500 text-lg ml-1">{plan.period}</span>
                  )}
                </div>
              </div>

              {/* Features List */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button className={`w-full px-6 py-4 rounded-xl font-semibold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl ${plan.buttonStyle}`}>
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-4">
            All plans include a 14-day free trial. No credit card required for Free plan.
          </p>
          <p className="text-sm text-gray-500">
            Need a custom solution? <a href="#contact" className="text-secondary-500 hover:text-secondary-600 font-medium underline">Contact our sales team</a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;