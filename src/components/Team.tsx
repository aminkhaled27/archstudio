import { Linkedin, Mail } from 'lucide-react';

const Team = () => {
  const teamMembers = [
    {
      name: 'Omar Ibrahim',
      position: 'Principal Architect',
      image: 'https://img.freepik.com/premium-vector/man-profile_1083548-15963.jpg',
      bio: 'Licensed architect with 20+ years experience in sustainable design and urban planning.',
      linkedin: '#',
      email: 'Omar@archstudio.com'
    },
    {
      name: 'Mariam Amir',
      position: 'Design Director',
      image: 'https://img.freepik.com/premium-vector/man-profile_1083548-15963.jpg',
      bio: 'Award-winning designer specializing in contemporary residential and commercial projects.',
      linkedin: '#',
      email: 'Mariam@archstudio.com'
    },
    {
      name: 'Eman Nasr',
      position: 'Project Manager',
      image: 'https://img.freepik.com/premium-vector/man-profile_1083548-15963.jpg',
      bio: 'Expert in project coordination and client relations with a focus on delivering excellence.',
      linkedin: '#',
      email: 'Eman@archstudio.com'
    },
    {
      name: 'Mohamed Adel',
      position: 'Senior Architect',
      image: 'https://img.freepik.com/premium-vector/man-profile_1083548-15963.jpg',
      bio: 'Specialist in institutional architecture and sustainable building practices.',
      linkedin: '#',
      email: 'Mohamed@archstudio.com'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Team
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet the creative minds behind our architectural innovations. Our diverse team 
            brings together expertise, passion, and a shared vision for exceptional design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group rounded-xl"
            >
              <div className="relative overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                  <div className="flex space-x-3">
                    <a
                      href={member.linkedin}
                      className="flex items-center justify-center w-10 h-10 bg-blue-600 hover:bg-blue-700 text-white transition-colors"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center justify-center w-10 h-10 bg-gray-700 hover:bg-gray-800 text-white transition-colors"
                    >
                      <Mail className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-blue-600 font-semibold mb-3">
                  {member.position}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;