const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-purple-700 via-purple-900 to-black px-6">

      {/* Logo */}
      <div className="absolute top-14 left-8 z-20">
        <h2 className="text-3xl font-extrabold text-white tracking-wide">
          Evara
          <span className="text-yellow-400"> Events</span>
        </h2>

        <p className="text-xs text-gray-300 tracking-[3px]">
          CREATE • CELEBRATE • REMEMBER
        </p>
      </div>


      {/* Decorative circles */}
      <div className="absolute w-72 h-72 bg-yellow-400 rounded-full blur-3xl opacity-20 top-10 left-10"></div>

      <div className="absolute w-72 h-72 bg-purple-400 rounded-full blur-3xl opacity-20 bottom-10 right-10"></div>


      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-3xl">

        <p className="text-yellow-400 uppercase tracking-[5px] mb-4">
          Premium Event Management
        </p>


        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
          Events By 
          <span className="text-yellow-400"> Evara</span>
        </h1>


        <p className="mt-6 text-gray-200 text-lg md:text-xl">
          Creating unforgettable moments with elegance, creativity and perfection ✨
        </p>


        <div className="mt-8 flex justify-center gap-5">

          <button className="
            bg-yellow-400 
            text-black 
            px-8 
            py-3 
            rounded-full 
            font-bold 
            hover:scale-110 
            transition
          ">
            Book Now
          </button>


          <button className="
            border 
            border-white 
            text-white 
            px-8 
            py-3 
            rounded-full 
            hover:bg-white 
            hover:text-black 
            transition
          ">
            Explore Events
          </button>

        </div>

      </div>

    </section>
  );
};

export default Hero;