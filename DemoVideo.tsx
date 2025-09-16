import React, { useState } from 'react';
import { PlayCircle, Pause } from 'lucide-react';

const DemoVideo = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-20 bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-4xl lg:text-5xl text-primary-500 mb-6">
            See It In Action
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Watch how students build virtual circuits, mix chemicals, and explore physics concepts 
            in our immersive 3D environment.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Video Container */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-r from-primary-500/10 to-secondary-500/10 backdrop-blur-md">
            {/* Video Placeholder */}
            <div className="relative aspect-video bg-gradient-to-br from-primary-800 to-secondary-800">
              <img 
                src="https://images.pexels.com/photos/8566544/pexels-photo-8566544.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                alt="Virtual reality laboratory demonstration"
                className="w-full h-full object-cover"
              />
              
              {/* Play Overlay */}
              <div className="absolute inset-0 bg-primary-900/40 flex items-center justify-center">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="group bg-white/20 backdrop-blur-md rounded-full p-6 hover:bg-white/30 transition-all duration-300 transform hover:scale-110"
                >
                  {isPlaying ? (
                    <Pause className="w-16 h-16 text-white" />
                  ) : (
                    <PlayCircle className="w-16 h-16 text-white" />
                  )}
                </button>
              </div>

              {/* Demo Labels */}
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-primary-500">Live Demo</span>
                </div>
              </div>

              <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                <div className="text-right">
                  <div className="font-semibold text-primary-500 text-sm">Circuit Builder</div>
                  <div className="text-gray-500 text-xs">Physics Lab</div>
                </div>
              </div>
            </div>
          </div>

          {/* Video Features */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="text-center p-6 bg-white/70 backdrop-blur-md rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold">🔬</span>
              </div>
              <h3 className="font-heading font-semibold text-lg text-primary-500 mb-2">Real Physics</h3>
              <p className="text-gray-600 text-sm">Accurate simulations based on real scientific principles and equations.</p>
            </div>

            <div className="text-center p-6 bg-white/70 backdrop-blur-md rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-secondary-500 to-secondary-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold">⚡</span>
              </div>
              <h3 className="font-heading font-semibold text-lg text-primary-500 mb-2">Instant Results</h3>
              <p className="text-gray-600 text-sm">See immediate feedback and results from your virtual experiments.</p>
            </div>

            <div className="text-center p-6 bg-white/70 backdrop-blur-md rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold">🎮</span>
              </div>
              <h3 className="font-heading font-semibold text-lg text-primary-500 mb-2">Engaging UI</h3>
              <p className="text-gray-600 text-sm">Intuitive interface that makes complex science concepts accessible and fun.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoVideo;