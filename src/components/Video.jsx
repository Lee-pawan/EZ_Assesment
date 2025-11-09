const Video = () => {
  return (
    <section id="stories" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-800 mb-4">
            The Highlight Reel
          </h2>
          <p className="text-gray-600 text-lg md:text-xl">
            Watch the magic we've captured.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="relative bg-gray-200 p-4 md:p-6 rounded-lg">

            <div className="absolute top-0 left-0 right-0 flex justify-between px-2">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="w-3 h-3 bg-peach rounded-full"></div>
              ))}
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 flex justify-between px-2">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="w-3 h-3 bg-peach rounded-full"></div>
              ))}
            </div>

            <div className="relative bg-gray-800 rounded-lg overflow-hidden aspect-video flex items-center justify-center">
              <img 
                src="https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&h=450&fit=crop" 
                alt="Video thumbnail"
                className="w-full h-full object-cover opacity-70"
              />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 md:w-24 md:h-24 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors shadow-2xl">
                  <svg className="w-10 h-10 md:w-12 md:h-12 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
              </div>

              <button className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white p-3 rounded-lg shadow-lg hover:bg-gray-100 transition-colors">
                <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <button className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white p-3 rounded-lg shadow-lg hover:bg-gray-100 transition-colors">
                <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="absolute left-0 top-1/4 opacity-20 hidden lg:block">
          <svg width="150" height="150" viewBox="0 0 150 150" fill="none">
            <path d="M75 20 L90 50 L120 50 L100 70 L110 100 L75 85 L40 100 L50 70 L30 50 L60 50 Z" 
                  stroke="#F0A89B" strokeWidth="2" fill="none"/>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Video;

