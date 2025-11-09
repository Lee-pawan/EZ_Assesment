const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative pt-24 pb-12 px-4 sm:px-6 lg:px-8">

      <div className="absolute left-0 top-0 w-1/2 h-full overflow-hidden opacity-40 -z-0">
        <svg className="w-full h-full" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">

          <circle cx="300" cy="300" r="280" stroke="#F0A89B" strokeWidth="2" fill="none" opacity="0.4"/>

          <circle cx="300" cy="300" r="200" stroke="#F0A89B" strokeWidth="1.5" fill="none" opacity="0.3"/>
          <circle cx="300" cy="300" r="120" stroke="#F0A89B" strokeWidth="1" fill="none" opacity="0.3"/>
  
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const x1 = 300 + 200 * Math.cos(rad);
            const y1 = 300 + 200 * Math.sin(rad);
            const x2 = 300 + 280 * Math.cos(rad);
            const y2 = 300 + 280 * Math.sin(rad);
            return (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#F0A89B" strokeWidth="1.5" opacity="0.4"/>
            );
          })}
          <path d="M300 20 Q350 100 300 180 Q250 100 300 20" stroke="#F0A89B" strokeWidth="1.5" fill="none" opacity="0.4"/>
          <path d="M300 420 Q350 500 300 580 Q250 500 300 420" stroke="#F0A89B" strokeWidth="1.5" fill="none" opacity="0.4"/>
        </svg>
      </div>

      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center relative z-10">

        <div className="flex items-center justify-center lg:justify-start relative">
          <div className="relative z-20">
            <div className="text-7xl md:text-8xl lg:text-9xl font-bold">
              <span className="text-orange-red">✓</span>
              <span className="text-gray-800">Films</span>
            </div>
          </div>
        </div>

        <div className="text-center lg:text-left space-y-6 relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-script text-dark-blue leading-tight">
            Varnan is where stories find<br />
            their voice and form
          </h1>
          
          <div className="flex items-center justify-center lg:justify-start space-x-2 text-coral text-lg md:text-xl lg:text-2xl font-medium">
            <span>Films</span>
            <span className="mx-1">.</span>
            <span>Brands</span>
            <span className="mx-1">.</span>
            <span>Art</span>
          </div>

          <p className="text-gray-700 text-base md:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 font-sans">
            Since 2009, V've been telling stories - stories of people, their journeys, and the places that shape them. 
            Some begin in polished boardrooms, others in humble village squares. But every story starts the same way - 
            by listening with intention. V believes it takes trust, patience, and an eye for the unseen to capture what 
            truly matters. V doesn't just tell stories - V honors them.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
