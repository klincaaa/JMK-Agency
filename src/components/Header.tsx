import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="w-5/6 mt-5 rounded-lg m-auto pt-1 pb-1 fixed top-0 left-0 right-0 bg-gray-900/60 backdrop-blur-sm shadow-lg border-b border-gray-800 z-50 transition-all duration-300 sm:pt-3 sm:pb-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-3 py-2 rounded-lg font-bold text-xl transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-purple-500/25">
              JMK
            </div>
            <span className="ml-2 text-white font-semibold hidden sm:block">Marketing</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-gray-300 hover:text-purple-400 ...">Home</button>
            <button onClick={() => scrollToSection('services')} className="text-gray-300 hover:text-purple-400 ...">Services</button>
            <button onClick={() => scrollToSection('about')} className="text-gray-300 hover:text-purple-400 ...">About</button>
            <button onClick={() => scrollToSection('portfolio')} className="text-gray-300 hover:text-purple-400 ...">Portfolio</button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-300 hover:text-purple-400 ...">Contact</button>
          </nav>

          {/* CTA Button */}
          <button 
            onClick={() => scrollToSection('contact')}
            className="hidden md:flex items-center bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg ..."
          >
            <span className="relative z-10">Get Started</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </button>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-white transition-colors"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 rounded-lg  bg-gray-900/95 ...">
            <nav className="flex flex-col space-y-1 px-4 py-4">
              <button onClick={() => scrollToSection('home')} className="text-left py-3 text-gray-300 hover:text-purple-400 ...">Home</button>
              <button onClick={() => scrollToSection('services')} className="text-left py-3 text-gray-300 hover:text-purple-400 ...">Services</button>
              <button onClick={() => scrollToSection('about')} className="text-left py-3 text-gray-300 hover:text-purple-400 ...">About</button>
              <button onClick={() => scrollToSection('portfolio')} className="text-left py-3 text-gray-300 hover:text-purple-400 ...">Portfolio</button>
              <button onClick={() => scrollToSection('contact')} className="text-left py-3 text-gray-300 hover:text-purple-400 ...">Contact</button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="flex items-center justify-center bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-2 ..."
              >
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
