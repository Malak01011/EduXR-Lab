import React from 'react';
import { FlaskConical, Headphones, BarChart3 } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: FlaskConical,
      title: 'Choose an Experiment',
      description: 'Browse our library of 500+ interactive science experiments across Physics, Chemistry, and Engineering.',
      color: 'from-accent-500 to-accent-600'
    },
    {
      icon: Headphones,
      title: 'Interact in 3D',
      description: 'Use your browser or VR headset to manipulate equipment, mix chemicals, and build circuits in a safe virtual environment.',
      color: 'from-secondary-500 to-secondary-600'
    },
    {
      icon: BarChart3,
      title: 'Get Results & Reports',
      description: 'Receive detailed analysis, performance metrics, and downloadable lab reports to track your learning progress.',
      color: 'from-primary-500 to-primary-600'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gradient-to-b from-white to-primary-50/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl lg:text-5xl text-primary-500 mb-6">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Get started with virtual experiments in just three simple steps. No special equipment needed.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-20 left-1/2 w-full h-0.5 bg-gradient-to-r from-gray-300 to-gray-200 z-0"></div>
              )}
              
              <div className="relative bg-white/70 backdrop-blur-md rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-100/50">
                {/* Step Number */}
                <div className="absolute -top-4 left-8 bg-gradient-to-r from-primary-500 to-primary-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>

                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-xl flex items-center justify-center mb-6 group-hover:animate-pulse`}>
                  <step.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="font-heading font-semibold text-xl text-primary-500 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button className="px-8 py-4 bg-gradient-to-r from-secondary-500 to-secondary-600 text-white rounded-xl font-semibold text-lg hover:from-secondary-600 hover:to-secondary-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
            Try Your First Experiment Free
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;