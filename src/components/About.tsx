import { CheckCircle, Target, Eye, Heart } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Innovation',
      description: 'We push the boundaries of design to create spaces that inspire and transform.'
    },
    {
      icon: CheckCircle,
      title: 'Excellence',
      description: 'Every project reflects our commitment to the highest standards of quality and craftsmanship.'
    },
    {
      icon: Eye,
      title: 'Vision',
      description: 'We see beyond the present to create timeless designs that anticipate future needs.'
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Our love for architecture drives us to create spaces that enhance human experience.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Crafting Spaces That
                <span className="block text-yellow-400">Define Life</span>
              </h2>
              <p className="text-xl text-gray-300 leading-relaxed mb-6">
                For over two decades, ArchStudio has been at the forefront of architectural innovation, 
                creating spaces that seamlessly blend form and function while respecting the environment 
                and enhancing human experience.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Our multidisciplinary team of architects, designers, and engineers collaborate closely 
                with clients to transform ideas into reality. We believe that great architecture has 
                the power to inspire, heal, and bring communities together.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div key={index} className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Icon className="w-6 h-6 text-yellow-400 flex-shrink-0" />
                      <h3 className="text-lg font-semibold">{value.title}</h3>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden shadow-2xl rounded-tl-3xl rounded-br-3xl">
              <img
                src="https://thearchitectsdiary.com/wp-content/uploads/2018/05/2018-05-31-12_40_15-Photo_-94496.png"
                alt="Modern Architecture"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
            
            {/* Stats Overlay */}
            <div className="absolute -bottom-6 -left-6 bg-blue-700 p-6 shadow-xl rounded-tr-xl rounded-bl-xl">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1">25+</div>
                <div className="text-blue-200 text-sm">Years of Excellence</div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 bg-yellow-500 p-6 shadow-xl rounded-tr-xl rounded-bl-xl">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1">98%</div>
                <div className="text-yellow-200 text-sm">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;