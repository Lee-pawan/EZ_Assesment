const Services = () => {
  const services = [
    {
      title: "Film Production",
      image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=500&fit=crop",
      description: "Professional film production services"
    },
    {
      title: "Branding",
      image: "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=400&h=500&fit=crop",
      description: "Brand identity and communication"
    },
    {
      title: "Art Curation",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=500&fit=crop",
      description: "Art curation and exhibitions"
    },
  ];

  return (
    <section id="services" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-800 mb-4">
            The storyboard reveals the breadth of our craft.
          </h2>
          <div className="flex justify-center">
            <svg className="w-40 h-3" viewBox="0 0 160 12" fill="none">
              <path d="M0 6 Q40 0 80 6 T160 6" stroke="#3F51B5" strokeWidth="3" fill="none" strokeLinecap="round"/>
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {services.map((service, index) => (
            <div key={index} className="flex flex-col items-center">
        
              <div className="relative transform hover:scale-105 transition-transform" style={{
                transform: `rotate(${index === 0 ? '-3deg' : index === 1 ? '2deg' : '-2deg'})`
              }}>
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="w-16 h-4 bg-gray-200 opacity-80 rounded-sm"></div>
                </div>
                
                <div className="bg-white p-4 shadow-2xl rounded-sm">
                  <div className="w-full h-64 md:h-80 bg-gray-200 rounded-sm overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
              
              <p className="text-gray-800 text-xl md:text-2xl font-serif mt-6 text-center">
                {service.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

