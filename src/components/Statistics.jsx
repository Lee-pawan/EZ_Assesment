const Statistics = () => {
  const stats = [
    { number: "85+", label: "Projects" },
    { number: "50+", label: "Happy Clients" },
    { number: "10+", label: "Experts Team" },
  ];

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-800 mb-4">
            A montage of familiar faces and names.
          </h2>
          <p className="text-gray-700 text-base md:text-lg max-w-3xl mx-auto font-serif">
            Some stories come from the biggest names. Others begin with bold, rising voices. 
            We've been fortunate to walk alongside both - listening, creating, and building stories that matter.
          </p>
        </div>

        <div className="text-center mb-16">
          <p className="text-2xl md:text-3xl lg:text-4xl font-script text-dark-blue mb-4 max-w-4xl mx-auto">
            Every project is more than just a brief - it's a new chapter waiting to be written. 
            Together, we've crafted tales that inspire, connect, and endure.
          </p>
          <div className="flex justify-center">
            <svg className="w-32 h-2" viewBox="0 0 128 8" fill="none">
              <path d="M0 4 Q32 0 64 4 T128 4" stroke="#3F51B5" strokeWidth="3" fill="none" strokeLinecap="round"/>
            </svg>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-yellow-50 p-8 md:p-10 rounded-lg shadow-lg transform hover:scale-105 transition-transform"
              style={{
                transform: `rotate(${index === 0 ? '-2deg' : index === 1 ? '1deg' : '-1deg'})`,
                zIndex: stats.length - index,
              }}
            >
              <div className="text-5xl md:text-6xl font-bold text-gray-800 mb-2">
                {stat.number}
              </div>
              <div className="text-lg md:text-xl text-gray-700 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 opacity-60">
          <div className="text-coral text-2xl font-bold transform rotate-[-5deg]">Coca-Cola</div>
          <div className="text-coral text-2xl font-bold transform rotate-[3deg]">TED</div>
          <div className="text-coral text-xl font-bold transform rotate-[-8deg]">ARTCON</div>
          <div className="text-coral text-xl font-bold transform rotate-[5deg]">OF Design</div>
        </div>
      </div>
    </section>
  );
};

export default Statistics;

