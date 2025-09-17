import { Home, Building, Ruler, Palette, TreePine, Lightbulb } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Home,
      title: 'Residential Design',
      description: 'Custom home designs that reflect your lifestyle and create lasting memories for your family.',
      features: ['Custom Homes', 'Renovations', 'Interior Design']
    },
    {
      icon: Building,
      title: 'Commercial Projects',
      description: 'Innovative commercial spaces that enhance productivity and create memorable experiences.',
      features: ['Office Buildings', 'Retail Spaces', 'Hospitality']
    },
    {
      icon: Ruler,
      title: 'Master Planning',
      description: 'Comprehensive planning solutions that create cohesive and sustainable communities.',
      features: ['Urban Planning', 'Site Analysis', 'Zoning Compliance']
    },
    {
      icon: Palette,
      title: 'Interior Architecture',
      description: 'Thoughtful interior spaces that maximize functionality while maintaining aesthetic appeal.',
      features: ['Space Planning', 'Material Selection', 'Lighting Design']
    },
    {
      icon: TreePine,
      title: 'Sustainable Design',
      description: 'Environmentally conscious designs that minimize impact while maximizing efficiency.',
      features: ['Green Building', 'Energy Efficiency', 'LEED Certification']
    },
    {
      icon: Lightbulb,
      title: 'Design Consultation',
      description: 'Expert guidance and innovative solutions for all your architectural challenges.',
      features: ['Feasibility Studies', 'Code Analysis', 'Design Review']
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From concept to completion, we offer comprehensive architectural services 
            tailored to bring your vision to life with precision and creativity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group rounded-md"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-700 mb-6 group-hover:bg-blue-700 group-hover:text-white transition-all duration-300 rounded-full">
                  <Icon className="w-8 h-8" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="text-gray-700 flex items-center">
                      <div className="w-2 h-2 bg-yellow-400 mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;