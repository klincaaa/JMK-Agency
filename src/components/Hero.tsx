import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-16 min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 relative z-10">
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight animate-in fade-in slide-in-from-left duration-1000">
                Grow Your Business with 
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-pulse"> Strategic Marketing</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-300 leading-relaxed animate-in fade-in slide-in-from-left duration-1000 delay-300">
                JMK Marketing delivers data-driven marketing solutions that transform your brand presence and accelerate growth. From digital campaigns to brand strategy, we make your success our mission.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-left duration-1000 delay-500">
              <button 
                onClick={() => scrollToSection('contact')}
                className="group flex items-center justify-center bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative z-10">Start Your Growth</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform relative z-10" />
              </button>
              <button 
                onClick={() => scrollToSection('portfolio')}
                className="group flex items-center justify-center border-2 border-gray-600 text-gray-300 px-8 py-4 rounded-lg hover:border-purple-500 hover:text-white hover:bg-purple-500/10 transition-all duration-300 backdrop-blur-sm"
              >
                <Play className="mr-2 h-5 w-5" />
                View Our Work
              </button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-700 animate-in fade-in slide-in-from-left duration-1000 delay-700">
              <div className="text-center group">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">150+</div>
                <div className="text-sm text-gray-400">Happy Clients</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">300%</div>
                <div className="text-sm text-gray-400">Avg. ROI Increase</div>
              </div>
              <div className="text-center group">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">5+</div>
                <div className="text-sm text-gray-400">Years Experience</div>
              </div>
            </div>
          </div>

          <div className="relative animate-in fade-in slide-in-from-right duration-1000 delay-300">
            <div className="relative z-10 bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl p-8 transform rotate-2 hover:rotate-0 transition-all duration-500 border border-gray-700 hover:border-purple-500/50">
              <div className="space-y-4">
                <div className="h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded animate-pulse"></div>
                <div className="h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded w-3/4 animate-pulse delay-100"></div>
                <div className="h-32 bg-gradient-to-br from-purple-900/50 to-pink-900/50 rounded-lg flex items-center justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="text-6xl animate-bounce">📈</div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-16 bg-purple-900/30 rounded flex items-center justify-center text-purple-300 font-semibold hover:bg-purple-800/40 transition-colors duration-300 cursor-pointer">
                    Analytics
                  </div>
                  <div className="h-16 bg-pink-900/30 rounded flex items-center justify-center text-pink-300 font-semibold hover:bg-pink-800/40 transition-colors duration-300 cursor-pointer">
                    Strategy
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-2xl transform -rotate-2 opacity-30 blur-sm"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
