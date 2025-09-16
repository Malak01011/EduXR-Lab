import React from 'react';
import { Atom, Mail, Phone, MapPin, Linkedin, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: 'Product',
      links: [
        { name: 'Features', href: '#features' },
        { name: 'How It Works', href: '#how-it-works' },
        { name: 'Pricing', href: '#pricing' },
        { name: 'Demo', href: '#demo' }
      ]
    },
    {
      title: 'Solutions',
      links: [
        { name: 'For Universities', href: '#universities' },
        { name: 'For Schools', href: '#schools' },
        { name: 'For Students', href: '#students' },
        { name: 'For Researchers', href: '#research' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Documentation', href: '#docs' },
        { name: 'Support', href: '#support' },
        { name: 'Blog', href: '#blog' },
        { name: 'Case Studies', href: '#cases' }
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '#about' },
        { name: 'Careers', href: '#careers' },
        { name: 'Partnerships', href: '#partnerships' },
        { name: 'Press Kit', href: '#press' }
      ]
    }
  ];

  return (
    <footer className="bg-gradient-to-b from-primary-800 to-primary-900 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-primary-700">
        <div className="container mx-auto px-6 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="font-heading font-bold text-3xl lg:text-4xl mb-4">
              Stay Updated with Virtual Lab Innovations
            </h3>
            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
              Get the latest updates on new experiments, features, and educational insights delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input 
                type="email" 
                placeholder="Enter your university email"
                className="flex-1 px-6 py-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-primary-200 focus:outline-none focus:ring-2 focus:ring-secondary-500 focus:border-transparent"
              />
              <button className="px-8 py-4 bg-gradient-to-r from-secondary-500 to-secondary-600 rounded-xl font-semibold hover:from-secondary-600 hover:to-secondary-700 transition-all duration-200 transform hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-secondary-500 to-accent-500 rounded-xl">
                <Atom className="w-8 h-8 text-white" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-2xl">EduXR Labs</h4>
                <p className="text-primary-200 font-medium">Experience Science, Virtually</p>
              </div>
            </div>
            <p className="text-primary-100 leading-relaxed mb-6">
              Revolutionizing STEM education through immersive virtual reality and augmented reality laboratory experiences. 
              Making advanced scientific education accessible to everyone, everywhere.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-secondary-400" />
                <span className="text-primary-100">contact@eduxrlabs.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-secondary-400" />
                <span className="text-primary-100">+20 100 123 4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-secondary-400" />
                <span className="text-primary-100">Cairo, Egypt</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h5 className="font-heading font-semibold text-lg mb-6 text-white">
                {section.title}
              </h5>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a 
                      href={link.href} 
                      className="text-primary-200 hover:text-secondary-400 transition-colors duration-200 hover:underline"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-700">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-primary-200 text-sm">
              © 2025 EduXR Labs. All rights reserved. | Privacy Policy | Terms of Service
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-6">
              <a 
                href="#" 
                className="text-primary-200 hover:text-secondary-400 transition-colors duration-200 transform hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a 
                href="#" 
                className="text-primary-200 hover:text-secondary-400 transition-colors duration-200 transform hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter className="w-6 h-6" />
              </a>
              <a 
                href="#" 
                className="text-primary-200 hover:text-secondary-400 transition-colors duration-200 transform hover:scale-110"
                aria-label="YouTube"
              >
                <Youtube className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;