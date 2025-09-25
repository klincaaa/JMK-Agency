import React from 'react';
import { ExternalLink, TrendingUp } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      title: 'E-Commerce Growth Campaign',
      client: 'TechGear Solutions',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
      results: [
        '350% increase in online sales',
        '200% boost in organic traffic',
        '45% improvement in conversion rate'
      ],
      category: 'Digital Marketing'
    },
    {
      title: 'Brand Awareness Campaign',
      client: 'Green Life Wellness',
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
      results: [
        '500K+ social media impressions',
        '25% increase in brand recognition',
        '180% growth in social followers'
      ],
      category: 'Social Media'
    },
    {
      title: 'Lead Generation Strategy',
      client: 'B2B Software Company',
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
      results: [
        '300% increase in qualified leads',
        '40% reduction in cost per lead',
        '85% improvement in lead quality'
      ],
      category: 'PPC & SEO'
    },
    {
      title: 'Product Launch Campaign',
      client: 'Innovation Startup',
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
      results: [
        '10K+ pre-launch signups',
        '95% customer satisfaction',
        '250% ROI in first quarter'
      ],
      category: 'Integrated Marketing'
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-10 w-80 h-80 bg-purple-600/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-pink-600/5 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 animate-in fade-in slide-in-from-bottom duration-1000">
            Success Stories
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom duration-1000 delay-200">
            Discover how we've helped businesses like yours achieve remarkable growth 
            through strategic marketing initiatives and creative campaigns.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {projects.map((project, index) => (
            <div key={index} className="group bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl overflow-hidden hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-500 transform hover:-translate-y-4 hover:scale-105 animate-in fade-in slide-in-from-bottom duration-1000" style={{ animationDelay: `${index * 200}ms` }}>
              <div className="relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                  {project.category}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors duration-300">{project.title}</h3>
                <p className="text-pink-400 font-medium mb-4">{project.client}</p>
                
                <ul className="space-y-2 mb-6">
                  {project.results.map((result, resultIndex) => (
                    <li key={resultIndex} className="flex items-center text-gray-300 group-hover:text-gray-200 transition-colors duration-300">
                      <TrendingUp className="h-4 w-4 text-green-600 mr-3 flex-shrink-0" />
                      <span className="text-sm">{result}</span>
                    </li>
                  ))}
                </ul>

                <button className="group/btn flex items-center text-purple-400 hover:text-purple-300 font-medium transition-all duration-300 hover:scale-105">
                  View Case Study
                  <ExternalLink className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-purple-800/50 to-pink-800/50 backdrop-blur-sm rounded-2xl p-8 sm:p-12 text-center text-white border border-purple-500/30 hover:border-purple-400/50 transition-all duration-500 animate-in fade-in slide-in-from-bottom duration-1000 delay-500">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4 bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
            Ready to Write Your Success Story?
          </h3>
          <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto">
            Join the growing list of businesses that have transformed their marketing 
            performance with our strategic expertise and creative solutions.
          </p>
          <button 
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative z-10">Start Your Project Today</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;