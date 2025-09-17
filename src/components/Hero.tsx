import { useState, useEffect } from 'react';
import { ChevronDown, Award, Users, Building } from 'lucide-react';

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [
    'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    'https://illustrarch.com/wp-content/uploads/2024/10/Biophilic_Architecture_minimalist-2-min.png',
    'https://fastmount.com/wp-content/uploads/2024/05/CaseStudy_Architectural_Commercial-Office_Naturalis-Leiden_2019_1-scaled-e1736972110416.jpg',
  ];

  const stats = [
    { icon: Building, value: '200+', label: 'Projects Completed' },
    { icon: Users, value: '50+', label: 'Happy Clients' },
    { icon: Award, value: '15+', label: 'Awards Won' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000); // Increased interval to 8 seconds (5s fade + 3s display)

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image Carousel (Crossfade) */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-opacity duration-5000 ease-in-out"
        style={{ backgroundImage: `url(${images[currentImageIndex]})`, opacity: 1 }}
      />
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-opacity duration-5000 ease-in-out"
        style={{ 
          backgroundImage: `url(${images[(currentImageIndex + 1) % images.length]})`, 
          opacity: 0,
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-left max-w-4xl">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              Designing
              <span className="block text-yellow-400">Tomorrow's</span>
              <span className="block">Spaces</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-2xl leading-relaxed">
              We create innovative architectural solutions that blend functionality with aesthetic excellence, 
              transforming your vision into extraordinary built environments.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl rounded-md">
              View Our Work
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg font-semibold transition-all duration-300 rounded-md">
              Get In Touch
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-12">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="flex justify-center mb-2">
                    <Icon className="w-8 h-8 text-yellow-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm md:text-base text-gray-300">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <ChevronDown className="w-6 h-6 text-white animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;