import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({ name: '', email: '', company: '', budget: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (isSubmitted) {
    return (
      <section id="contact" className="py-20 bg-gradient-to-br from-gray-800 to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-700/50 backdrop-blur-sm rounded-2xl shadow-xl p-12 text-center border border-gray-600 animate-in fade-in scale-in duration-500">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-white mb-4">Thank You!</h3>
            <p className="text-lg text-gray-300">
              We've received your message and will get back to you within 24 hours.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-800 to-gray-900 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-pink-600/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 animate-in fade-in slide-in-from-bottom duration-1000">
            Let's Start Your Growth Journey
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom duration-1000 delay-200">
            Ready to transform your marketing strategy? Get in touch for a free consultation 
            and discover how we can help accelerate your business growth.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-gray-700 hover:border-purple-500/50 transition-all duration-500 animate-in fade-in slide-in-from-left duration-1000">
            <h3 className="text-2xl font-semibold text-white mb-6">Send Us a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 text-white placeholder-gray-400 hover:border-purple-400"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 text-white placeholder-gray-400 hover:border-purple-400"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 text-white placeholder-gray-400 hover:border-purple-400"
                  />
                </div>
                <div>
                  <label htmlFor="budget" className="block text-sm font-medium text-gray-300 mb-2">
                    Monthly Budget
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 text-white hover:border-purple-400"
                  >
                    <option value="">Select Budget Range</option>
                    <option value="under-5k">Under $5,000</option>
                    <option value="5k-15k">$5,000 - $15,000</option>
                    <option value="15k-30k">$15,000 - $30,000</option>
                    <option value="30k-plus">$30,000+</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Project Details *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us about your marketing goals, challenges, and what you'd like to achieve..."
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 resize-none text-white placeholder-gray-400 hover:border-purple-400"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25 flex items-center justify-center group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative z-10">Send Message</span>
                <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform relative z-10" />
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8 animate-in fade-in slide-in-from-right duration-1000 delay-300">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-gray-700 hover:border-purple-500/50 transition-all duration-500">
              <h3 className="text-2xl font-semibold text-white mb-6">Get in Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start group">
                  <Mail className="h-6 w-6 text-purple-400 mt-1 mr-4 group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <h4 className="font-semibold text-white group-hover:text-purple-300 transition-colors duration-300">Email</h4>
                    <p className="text-gray-300">hello@jmkmarketing.com</p>
                    <p className="text-gray-300">partnerships@jmkmarketing.com</p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <Phone className="h-6 w-6 text-purple-400 mt-1 mr-4 group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <h4 className="font-semibold text-white group-hover:text-purple-300 transition-colors duration-300">Phone</h4>
                    <p className="text-gray-300"><a href="tel:+381631474787">+381 63 147 4787</a></p>
                    <p className="text-gray-400 text-sm">Mon-Fri, 9AM-6PM CET</p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <MapPin className="h-6 w-6 text-purple-400 mt-1 mr-4 group-hover:scale-110 transition-transform duration-300" />
                  <div>
                    <h4 className="font-semibold text-white group-hover:text-purple-300 transition-colors duration-300">Office</h4>
                    <p className="text-gray-300">Serbia</p>
                    <p className="text-gray-300">Belgrade, 11000</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-800/50 to-pink-800/50 backdrop-blur-sm rounded-2xl shadow-xl p-8 text-white border border-purple-500/30 hover:border-purple-400/50 transition-all duration-500">
              <h3 className="text-xl font-semibold mb-4 bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">Free Marketing Audit</h3>
              <p className="mb-6 text-gray-200">
                Get a comprehensive analysis of your current marketing performance and discover 
                opportunities for growth - completely free.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center group">
                  <CheckCircle className="h-4 w-4 mr-2 text-green-400 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-sm text-gray-200">Website & SEO Analysis</span>
                </li>
                <li className="flex items-center group">
                  <CheckCircle className="h-4 w-4 mr-2 text-green-400 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-sm text-gray-200">Social Media Review</span>
                </li>
                <li className="flex items-center group">
                  <CheckCircle className="h-4 w-4 mr-2 text-green-400 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-sm text-gray-200">Competitive Analysis</span>
                </li>
                <li className="flex items-center group">
                  <CheckCircle className="h-4 w-4 mr-2 text-green-400 group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-sm text-gray-200">Growth Recommendations</span>
                </li>
              </ul>
              <p className="text-sm text-gray-300">
                No strings attached. Just valuable insights to help your business grow.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
