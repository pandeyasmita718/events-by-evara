const Testimonials = () => {
  return (
    <section
      className="py-24 mt-4 px-6 bg-gradient-to-br from-purple-100 via-white to-yellow-100 text-gray-800 text-center"
    >

      <h2 className="text-4xl font-bold mb-12 text-purple-800">
        Testimonials
      </h2>


      <div className="max-w-2xl mx-auto bg-white/80 backdrop-blur-lg p-10 rounded-3xl border-2 border-purple-200 shadow-xl hover:shadow-2xl transition">

        <p className="italic text-lg text-gray-600">
          "Amazing experience! Everything was perfectly managed."
        </p>


        <h4 className="mt-6 font-semibold text-purple-700">
          Asmita Pandey
        </h4>

        <p className="text-sm text-gray-500 mt-2">
          Happy Clients
        </p>

      </div>

    </section>
  );
};

export default Testimonials;