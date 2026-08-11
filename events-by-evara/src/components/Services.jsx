const services = [
  { name: "Decoration", icon: "🎈" },
  { name: "Catering", icon: "🍽️" },
  { name: "Photography", icon: "📸" },
  { name: "Music & DJ", icon: "🎵" },
];

const Services = () => {
  return (
    <section
      id="services"
      className="py-24 px-6 bg-gradient-to-br from-purple-100 via-white to-yellow-100 text-center"
    >

      <h2 className="text-4xl font-bold text-purple-800 mb-12">
        Our Services
      </h2>

      <div className="grid md:grid-cols-4 gap-8 max-w-7xl mx-auto">

        {services.map((item, i) => (
          <div
            key={i}
            className="
              p-8
              rounded-3xl
              bg-white/80
              backdrop-blur-lg
              shadow-lg
              border-2
              border-purple-200
              hover:border-yellow-400
              hover:shadow-[0_0_25px_rgba(124,58,237,0.25)]
              hover:-translate-y-3
              transition
              duration-500
            "
          >

            <div className="text-5xl mb-4">
              {item.icon}
            </div>

            <h3 className="text-xl font-semibold text-gray-800">
              {item.name}
            </h3>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Services;