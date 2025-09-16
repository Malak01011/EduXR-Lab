import React from 'react';
import { PlayCircle, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-secondary-500/5"></div>
      <div className="absolute top-20 left-10 w-32 h-32 bg-accent-500/10 rounded-full blur-xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-secondary-500/10 rounded-full blur-xl animate-float" style={{animationDelay: '2s'}}></div>

      <div className="container mx-auto px-6 pt-20 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-8 animate-slide-up">
            <div className="space-y-4">
              <h1 className="font-heading font-bold text-5xl lg:text-6xl xl:text-7xl text-primary-500 leading-tight">
                Bring the Lab to 
                <span className="bg-gradient-to-r from-secondary-500 to-accent-500 bg-clip-text text-transparent block">
                  Every Student
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-gray-600 font-medium leading-relaxed">
                Interactive Physics, Chemistry & Engineering experiments in your browser. 
                Safe, accessible, and engaging virtual laboratory experiences.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="px-8 py-4 bg-gradient-to-r from-secondary-500 to-secondary-600 text-white rounded-xl font-semibold text-lg hover:from-secondary-600 hover:to-secondary-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center space-x-2 animate-glow">
                <span>Start Free Trial</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 border-2 border-primary-500 text-primary-500 rounded-xl font-semibold text-lg hover:bg-primary-500 hover:text-white transition-all duration-200 flex items-center justify-center space-x-2">
                <PlayCircle className="w-5 h-5" />
                <span>Book a Demo</span>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div className="text-center lg:text-left">
                <div className="font-heading font-bold text-2xl text-primary-500">50+</div>
                <div className="text-gray-600 text-sm font-medium">Universities</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="font-heading font-bold text-2xl text-primary-500">100K+</div>
                <div className="text-gray-600 text-sm font-medium">Students</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="font-heading font-bold text-2xl text-primary-500">500+</div>
                <div className="text-gray-600 text-sm font-medium">Experiments</div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative animate-slide-up" style={{animationDelay: '0.2s'}}>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/8566570/pexels-photo-8566570.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Student using VR for virtual laboratory experience"
                className="w-full rounded-2xl shadow-2xl"
              />
              {/* Overlay Elements */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-500/20 to-transparent rounded-2xl"></div>
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-accent-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-primary-500">Live Experiment</span>
                </div>
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -top-6 -left-6 bg-white/90 backdrop-blur-md rounded-xl p-4 shadow-lg animate-float">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-accent-500 to-accent-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">⚗️</span>
                </div>
                <div>
                  <div className="font-semibold text-primary-500 text-sm">Chemistry Lab</div>
                  <div className="text-gray-500 text-xs">Active Session</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 bg-white/90 backdrop-blur-md rounded-xl p-4 shadow-lg animate-float" style={{animationDelay: '3s'}}>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-secondary-500 to-secondary-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">⚡</span>
                </div>
                <div>
                  <div className="font-semibold text-primary-500 text-sm">Physics Sim</div>
                  <div className="text-gray-500 text-xs">Running</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;