const About = () => {
  return (
    <section id="our-story" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          <div className="space-y-8 relative">
            <div className="relative max-w-md mx-auto lg:mx-0">
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 z-10">
                <div className="w-8 h-8 bg-gray-300 rounded-full shadow-md"></div>
              </div>
              <div className="bg-yellow-note p-6 md:p-8 rounded-lg shadow-lg transform rotate-[-2deg] relative z-0">
                <p className="text-gray-800 text-sm md:text-base leading-relaxed font-serif">
                  Some craft films. Some build brands. Some curate art. We bring it all together - a 
                  collective of storytellers driven by one belief: every project deserves to be more 
                  than just a message; it should become a masterpiece.
                  <br /><br />
                  From first spark to final frame, from raw ideas to timeless visuals - we shape stories 
                  that stay with you.
                </p>
              </div>
            </div>

            <div className="relative mt-12">
              <div className="flex items-center justify-center lg:justify-start">
                <svg width="250" height="180" viewBox="0 0 250 180" fill="none" xmlns="http://www.w3.org/2000/svg">

                  <rect x="90" y="100" width="70" height="80" fill="#F8B88B" />

                  <rect x="100" y="60" width="50" height="100" fill="#F8E8E4" />
                  <rect x="105" y="65" width="40" height="90" fill="#F0A89B" />
                  <path d="M115 65 Q125 50 135 65" stroke="#E86A33" strokeWidth="4" fill="none" />
                  <rect x="115" y="65" width="20" height="60" fill="#F8E8E4" />
                  <path d="M115 125 Q125 110 135 125" stroke="#E86A33" strokeWidth="3" fill="none" />

                  <rect x="100" y="70" width="5" height="85" fill="#E86A33" />
                  <rect x="145" y="70" width="5" height="85" fill="#E86A33" />
                </svg>
              </div>
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <svg className="w-32 h-32" viewBox="0 0 100 100" fill="none">
                  <path d="M10 50 Q30 30 50 50 Q30 70 10 50" stroke="#333" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <p className="text-gray-800 font-script text-xl md:text-2xl mt-3 whitespace-nowrap">Branding Experts</p>
              </div>
            </div>
          </div>

          <div className="space-y-8">

            <div className="relative mt-8">
              <div className="flex items-center justify-center lg:justify-end space-x-3 md:space-x-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="w-14 h-20 md:w-20 md:h-24 lg:w-20 lg:h-28 bg-navy rounded-t-full opacity-90"></div>
                ))}
              </div>
              
              <div className="absolute -top-4 right-0 lg:right-8 transform">
                <svg className="w-24 h-24" viewBox="0 0 100 100" fill="none">
                  <path d="M30 50 Q50 30 70 50" stroke="#333" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <p className="text-gray-800 font-script text-lg md:text-xl mt-1">Film Makers</p>
              </div>

              <div className="absolute top-2 right-4 lg:right-12 transform">
                <svg className="w-20 h-20" viewBox="0 0 100 100" fill="none">
                  <path d="M40 50 Q60 30 80 50" stroke="#333" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <p className="text-gray-800 font-script text-base md:text-lg mt-1">Art Curators</p>
              </div>
            </div>

            <div className="text-center lg:text-right mt-12">
              <p className="text-gray-800 text-lg md:text-xl mb-6 font-serif">
                Take a closer look at the stories V bring to life.
              </p>
              <button className="bg-orange-red text-white px-8 py-3 rounded-full hover:bg-opacity-90 transition-colors font-medium">
                View Portfolio
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

