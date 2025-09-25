import React from 'react';
import { Award, Users, Zap, Heart } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in every campaign, delivering results that exceed expectations.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Your success is our success. We work as an extension of your team to achieve common goals.'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'We leverage cutting-edge marketing technologies and creative strategies to stay ahead.'
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Our passion for marketing excellence drives us to go above and beyond for every client.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-800 to-gray-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-72 h-72 bg-blue-600/5 rounded-full blur-3xl animate-pulse delay-500"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl animate-pulse"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                About JMK Marketing
              </h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                Founded with a mission to bridge the gap between innovative marketing strategies 
                and measurable business growth, JMK Marketing has become a trusted partner for 
                businesses looking to amplify their market presence.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Our team combines creative thinking with analytical precision to deliver 
                marketing solutions that not only look great but drive real results. We believe 
                in transparency, collaboration, and the power of data-driven decision making.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gray-700/50 backdrop-blur-sm p-6 rounded-xl shadow-sm border border-gray-600 hover:border-purple-500/50 transition-all duration-300 group hover:scale-105">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">98%</div>
                <div className="text-gray-300 text-sm">Client Satisfaction Rate</div>
              </div>
              <div className="bg-gray-700/50 backdrop-blur-sm p-6 rounded-xl shadow-sm border border-gray-600 hover:border-purple-500/50 transition-all duration-300 group hover:scale-105">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">2.5M</div>
                <div className="text-gray-300 text-sm">Total Revenue Generated</div>
              </div>
            </div>
          </div>

          <div className="relative animate-in fade-in slide-in-from-right duration-1000 delay-300">
            <div className="bg-gray-700/50 backdrop-blur-sm rounded-2xl shadow-xl p-8 transform -rotate-3 hover:rotate-0 transition-all duration-500 border border-gray-600 hover:border-purple-500/50 hover:shadow-purple-500/10">
              <img 
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Marketing team collaboration" 
                className="w-full h-64 object-cover rounded-lg mb-6 hover:scale-105 transition-transform duration-300"
              />
              <h3 className="text-xl font-semibold text-white mb-4">Our Approach</h3>
              <p className="text-gray-300">
                We believe every business has a unique story to tell. Our role is to help you tell that story 
                in a way that resonates with your audience and drives meaningful engagement.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-2xl sm:text-3xl font-bold text-white text-center mb-12 animate-in fade-in slide-in-from-bottom duration-1000">
            Our Core Values
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="text-center group animate-in fade-in slide-in-from-bottom duration-1000" style={{ animationDelay: `${index * 150}ms` }}>
                  <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:from-purple-500/30 group-hover:to-pink-500/30 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
                    <Icon className="h-8 w-8 text-purple-400 group-hover:text-purple-300 transition-colors duration-300" />
                  </div>
                  <h4 className="text-xl font-semibold text-white mb-3 group-hover:text-purple-300 transition-colors duration-300">{value.title}</h4>
                  <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;