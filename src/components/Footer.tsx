import React from 'react';
import { Facebook, Twitter, Linkedin as LinkedIn, Instagram, Mail } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-black text-white relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-pink-600/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom duration-1000">
            <div className="flex items-center">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-2 rounded-lg font-bold text-xl transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-purple-500/25">
                JMK
              </div>
              <span className="ml-2 text-white font-semibold">Marketing</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Transforming businesses through strategic marketing solutions that drive growth 
              and deliver measurable results.
            </p>
            <div className="flex space-x-4">
              {/* <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-purple-600 transition-all duration-300 transform hover:scale-110 hover:rotate-12">
                <Facebook className="h-5 w-5" />
              </a> */}
              {/* <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-purple-600 transition-all duration-300 transform hover:scale-110 hover:rotate-12">
                <Twitter className="h-5 w-5" />
              </a> */}
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-purple-600 transition-all duration-300 transform hover:scale-110 hover:rotate-12">
                <LinkedIn className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/jmkagency/" className="bg-gray-800 p-2 rounded-lg hover:bg-purple-600 transition-all duration-300 transform hover:scale-110 hover:rotate-12">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="animate-in fade-in slide-in-from-bottom duration-1000 delay-200">
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-purple-300 transition-all duration-300 hover:translate-x-2">Digital Marketing Strategy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-300 transition-all duration-300 hover:translate-x-2">Paid Advertising</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-300 transition-all duration-300 hover:translate-x-2">Content Marketing</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-300 transition-all duration-300 hover:translate-x-2">SEO Optimization</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-300 transition-all duration-300 hover:translate-x-2">Social Media Management</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className="animate-in fade-in slide-in-from-bottom duration-1000 delay-400">
            <h4 className="text-lg font-semibold mb-6">Company</h4>
            <ul className="space-y-3">
              <li>
                <p 
                  onClick={() => scrollToSection('about')}
                  className="text-gray-400 hover:text-purple-300 transition-all duration-300 hover:translate-x-2"
                >
                  About Us
                </p>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('portfolio')}
                  className="text-gray-400 hover:text-purple-300 transition-all duration-300 hover:translate-x-2"
                >
                  Portfolio
                </button>
              </li>
              <li><a href="#" className="text-gray-400 hover:text-purple-300 transition-all duration-300 hover:translate-x-2">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-300 transition-all duration-300 hover:translate-x-2">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-300 transition-all duration-300 hover:translate-x-2">Resources</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="animate-in fade-in slide-in-from-bottom duration-1000 delay-600">
            <h4 className="text-lg font-semibold mb-6">Contact</h4>
            <ul className="space-y-3">
              <li className="text-gray-400">Serbia</li>
              <li className="text-gray-400">Belgrade, 11000</li>
              <li>
                <a href="tel:+381631474787" className="text-gray-400 hover:text-purple-300 transition-all duration-300 hover:translate-x-2">
                  +381 63 147 4787
                </a>
              </li>
              <li>
                <a href="mailto:hello@jmkmarketing.com" className="text-gray-400 hover:text-purple-300 transition-all duration-300 hover:translate-x-2 flex items-center group">
                  <Mail className="h-4 w-4 mr-2" />
                  hello@jmkmarketing.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-12 animate-in fade-in slide-in-from-bottom duration-1000 delay-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 JMK Agency. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-purple-300 text-sm transition-all duration-300 hover:scale-105">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-purple-300 text-sm transition-all duration-300 hover:scale-105">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-purple-300 text-sm transition-all duration-300 hover:scale-105">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;