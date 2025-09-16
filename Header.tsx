import React, { useState, useEffect } from 'react';
import { Menu, X, Atom } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/90 backdrop-blur-md shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-secondary-500 to-accent-500 rounded-xl">
              <Atom className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-heading font-bold text-xl text-primary-500">EduXR Labs</h1>
              <p className="text-xs text-gray-500 font-medium">Experience Science, Virtually</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-700 hover:text-secondary-500 transition-colors font-medium">Features</a>
            <a href="#how-it-works" className="text-gray-700 hover:text-secondary-500 transition-colors font-medium">How It Works</a>
            <a href="#pricing" className="text-gray-700 hover:text-secondary-500 transition-colors font-medium">Pricing</a>
            <a href="#about" className="text-gray-700 hover:text-secondary-500 transition-colors font-medium">About</a>
            <button className="px-6 py-2 bg-secondary-500 text-white rounded-lg hover:bg-secondary-600 transition-all duration-200 font-medium">
              Start Free Trial
            </button>
            <button className="px-6 py-2 border-2 border-primary-500 text-primary-500 rounded-lg hover:bg-primary-500 hover:text-white transition-all duration-200 font-medium">
              Book Demo
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-4 bg-white/95 backdrop-blur-md rounded-xl border border-gray-200 p-6">
            <a href="#features" className="block text-gray-700 hover:text-secondary-500 transition-colors font-medium">Features</a>
            <a href="#how-it-works" className="block text-gray-700 hover:text-secondary-500 transition-colors font-medium">How It Works</a>
            <a href="#pricing" className="block text-gray-700 hover:text-secondary-500 transition-colors font-medium">Pricing</a>
            <a href="#about" className="block text-gray-700 hover:text-secondary-500 transition-colors font-medium">About</a>
            <div className="space-y-3 pt-4 border-t border-gray-200">
              <button className="w-full px-6 py-2 bg-secondary-500 text-white rounded-lg hover:bg-secondary-600 transition-all duration-200 font-medium">
                Start Free Trial
              </button>
              <button className="w-full px-6 py-2 border-2 border-primary-500 text-primary-500 rounded-lg hover:bg-primary-500 hover:text-white transition-all duration-200 font-medium">
                Book Demo
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;