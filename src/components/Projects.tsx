import { useState } from 'react';
import { ExternalLink, MapPin, Calendar } from 'lucide-react';

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'residential', name: 'Residential' },
    { id: 'commercial', name: 'Commercial' },
    { id: 'institutional', name: 'Institutional' }
  ];

  const projects = [
    {
      id: 1,
      title: 'Modern Family Villa',
      category: 'residential',
      location: 'Nasr City, Cairo',
      year: '2023',
      image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      description: 'A contemporary family home featuring clean lines and sustainable materials.'
    },
    {
      id: 2,
      title: 'Corporate Headquarters',
      category: 'commercial',
      location: '6th of October City, Cairo',
      year: '2023',
      image: 'https://static1.gensler.com/uploads/image/24027/filename/corp-hq_johnson-controls-exterior-river-view_large_1529616781.jpg',
      description: 'A 20-story office building with innovative workspace design and green technology.'
    },
    {
      id: 3,
      title: 'Cultural Arts Center',
      category: 'institutional',
      location: 'Tanta, Egypt',
      year: '2022',
      image: 'https://arquitectonica.com/architecture/wp-content/uploads/sites/2/2018/07/South_Miami_Dade_Cultural_Arts_Center_1_ft-1920x1080.jpg',
      description: 'A community arts center promoting cultural exchange and creative collaboration.'
    },
    {
      id: 4,
      title: 'Luxury Penthouse',
      category: 'residential',
      location: 'Matrouh, Egypt',
      year: '2023',
      image: 'https://www.realestate.com.au/news-image/w_1920,h_1200/v1657696293/news-lifestyle-content-assets/wp-content/production/HOLD9998_Cobden-St_IN12_Double-Height-Penthouse-Void.jpg?_i=AA',
      description: 'An elegant penthouse with panoramic ocean views and premium finishes.'
    },
    {
      id: 5,
      title: 'Tech Campus',
      category: 'commercial',
      location: 'jaddah, Saudi Arabia',
      year: '2022',
      image: 'https://cdn.geekwire.com/wp-content/uploads/2017/04/amazonhq-3.jpg',
      description: 'A collaborative workspace designed for innovation and employee wellbeing.'
    },
    {
      id: 6,
      title: 'University Library',
      category: 'institutional',
      location: 'Riyadh, Saudi Arabia',
      year: '2022',
      image: 'https://www.princeton.edu/sites/default/files/styles/1x_full_2x_half_crop/public/images/2019/03/SMS_9732%20copy_d.jpg?itok=f8iZjRkI',
      description: 'A state-of-the-art learning facility combining traditional and digital resources.'
    }
  ];

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our portfolio of award-winning projects that showcase our commitment 
            to innovative design and exceptional craftsmanship.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 font-semibold transition-all duration-300 rounded-md ${
                activeCategory === category.id
                  ? 'bg-blue-700 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
            {category.name}
          </button>
        ))}
      </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 rounded-md"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                  <button className="flex items-center space-x-2 text-white hover:text-yellow-400 transition-colors">
                    <ExternalLink className="w-5 h-5" />
                    <span>View Project</span>
                  </button>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{project.year}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;