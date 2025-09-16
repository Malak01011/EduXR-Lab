import React from 'react';
import { 
  Zap, 
  Shield, 
  Users, 
  Award, 
  Globe, 
  Gamepad2,
  Laptop,
  HeadphonesIcon
} from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Zap,
      title: 'Interactive 3D Experiments',
      description: 'Manipulate molecules, build circuits, and conduct physics experiments with realistic 3D interactions.',
      color: 'accent'
    },
    {
      icon: HeadphonesIcon,
      title: 'VR/AR Compatible',
      description: 'Works seamlessly on desktop browsers, VR headsets (Oculus, HTC Vive), and AR devices.',
      color: 'secondary'
    },
    {
      icon: Gamepad2,
      title: 'Gamified Learning',
      description: 'Earn badges, track progress, compete with classmates, and unlock advanced experiments.',
      color: 'accent'
    },
    {
      icon: Shield,
      title: 'Safe & Eco-Friendly',
      description: 'No chemical spills, equipment damage, or safety concerns. Sustainable alternative to physical labs.',
      color: 'primary'
    },
    {
      icon: Users,
      title: 'Collaborative Labs',
      description: 'Work together in virtual lab spaces, share results, and learn from peer interactions.',
      color: 'secondary'
    },
    {
      icon: Globe,
      title: 'Accessible Anywhere',
      description: 'Access advanced lab equipment from any location. Perfect for remote learning and hybrid education.',
      color: 'accent'
    },
    {
      icon: Award,
      title: 'Certified Results',
      description: 'Generate official lab reports and certificates recognized by academic institutions worldwide.',
      color: 'primary'
    },
    {
      icon: Laptop,
      title: 'No Downloads Required',
      description: 'Run directly in your browser with WebXR technology. No installations or complex setup needed.',
      color: 'secondary'
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'accent':
        return {
          bg: 'from-accent-500 to-accent-600',
          text: 'text-accent-500',
          border: 'border-accent-200'
        };
      case 'secondary':
        return {
          bg: 'from-secondary-500 to-secondary-600',
          text: 'text-secondary-500',
          border: 'border-secondary-200'
        };
      default:
        return {
          bg: 'from-primary-500 to-primary-600',
          text: 'text-primary-500',
          border: 'border-primary-200'
        };
    }
  };

  return (
    <section id="features" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl lg:text-5xl text-primary-500 mb-6">
            Why Choose EduXR Labs?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Revolutionary virtual lab technology that makes science education more accessible, 
            safer, and more engaging than ever before.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const colors = getColorClasses(feature.color);
            return (
              <div 
                key={index} 
                className={`group bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border ${colors.border}/20 hover:border-${feature.color}-300/40`}
              >
                {/* Icon */}
                <div className={`w-14 h-14 bg-gradient-to-r ${colors.bg} rounded-xl flex items-center justify-center mb-6 group-hover:animate-pulse`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className={`font-heading font-semibold text-lg ${colors.text} mb-3 group-hover:text-opacity-80 transition-colors`}>
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Section */}
        <div className="mt-20 text-center bg-gradient-to-r from-primary-50 to-secondary-50 rounded-3xl p-12">
          <h3 className="font-heading font-bold text-2xl lg:text-3xl text-primary-500 mb-4">
            Ready to Transform Your Science Education?
          </h3>
          <p className="text-gray-600 mb-8 text-lg max-w-2xl mx-auto">
            Join 50+ universities and 100K+ students already using EduXR Labs to enhance their STEM learning experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-secondary-500 to-secondary-600 text-white rounded-xl font-semibold text-lg hover:from-secondary-600 hover:to-secondary-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
              Start Free Trial
            </button>
            <button className="px-8 py-4 border-2 border-primary-500 text-primary-500 rounded-xl font-semibold text-lg hover:bg-primary-500 hover:text-white transition-all duration-200">
              Contact Sales Team
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;