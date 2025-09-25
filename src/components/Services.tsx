import React from 'react';
import { TrendingUp, Target, Megaphone, BarChart3, Users, Globe } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: TrendingUp,
      title: 'Digital Marketing Strategy',
      description: 'Comprehensive digital marketing strategies tailored to your business goals and target audience.',
      features: ['Market Research', 'Competitor Analysis', 'Growth Planning']
    },
    {
      icon: Target,
      title: 'Paid Advertising',
      description: 'Maximize ROI with expertly managed PPC campaigns across Google, Facebook, and other platforms.',
      features: ['Google Ads', 'Social Media Ads', 'Display Advertising']
    },
    {
      icon: Megaphone,
      title: 'Content Marketing',
      description: 'Engaging content that builds brand authority and drives meaningful customer relationships.',
      features: ['Blog Writing', 'Video Content', 'Social Media Content']
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reporting',
      description: 'Data-driven insights to optimize performance and demonstrate clear ROI on your marketing investments.',
      features: ['Performance Tracking', 'Custom Dashboards', 'Monthly Reports']
    },
    {
      icon: Users,
      title: 'Social Media Management',
      description: 'Build and engage your community across all major social media platforms.',
      features: ['Content Planning', 'Community Management', 'Influencer Outreach']
    },
    {
      icon: Globe,
      title: 'SEO Optimization',
      description: 'Improve your search rankings and drive organic traffic with proven SEO strategies.',
      features: ['Keyword Research', 'Technical SEO', 'Link Building']
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-purple-600/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-pink-600/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 animate-in fade-in slide-in-from-bottom duration-1000">
            Our Marketing Services
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom duration-1000 delay-200">
            From strategy to execution, we provide comprehensive marketing solutions 
            that drive real business results for companies of all sizes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index}
                className="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:shadow-xl hover:shadow-purple-500/10 hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-4 hover:scale-105 animate-in fade-in slide-in-from-bottom duration-1000"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-3 rounded-lg group-hover:from-purple-500/30 group-hover:to-pink-500/30 transition-all duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6 text-purple-400 group-hover:text-purple-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-white ml-4 group-hover:text-purple-300 transition-colors duration-300">{service.title}</h3>
                </div>
                
                <p className="text-gray-300 mb-6 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                      <div className="w-1.5 h-1.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-3 group-hover:scale-125 transition-transform duration-300"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/50 backdrop-blur-sm rounded-2xl p-8 sm:p-12 border border-gray-600 hover:border-purple-500/50 transition-all duration-500 animate-in fade-in slide-in-from-bottom duration-1000 delay-500">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Ready to Transform Your Marketing?
            </h3>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Let's discuss how our strategic approach can accelerate your business growth 
              and deliver measurable results.
            </p>
            <button 
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative z-10">Get Your Free Consultation</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;