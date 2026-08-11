import { FaGlassCheers, FaBirthdayCake, FaBuilding, FaMusic } from "react-icons/fa";

const events = [
  {
    name: "Wedding",
    icon: <FaGlassCheers />,
    desc: "Elegant weddings with beautiful arrangements"
  },
  {
    name: "Birthday",
    icon: <FaBirthdayCake />,
    desc: "Fun celebrations full of memorable moments"
  },
  {
    name: "Corporate",
    icon: <FaBuilding />,
    desc: "Professional events with perfect execution"
  },
  {
    name: "Concert",
    icon: <FaMusic />,
    desc: "Amazing live shows and entertainment"
  }
];

const Events = () => {
  return (
    <section
      id="events"
      className="py-24 px-6 bg-purple-100 text-gray-800"
>


      <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-purple-800">
        Types of Events
      </h2>

      <p className="text-center text-gray-600 mb-14">
        We create unforgettable experiences for every occasion ✨
      </p>


      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">

        {events.map((item, index) => (
          <div
            key={index}
            className="
              bg-white/80
              backdrop-blur-lg
              rounded-3xl
              p-8
              text-center
              shadow-lg
              border-2 border-purple-300
              hover:border-yellow-400
              hover:-translate-y-3
              hover:shadow-[0_0_25px_rgba(124,58,237,0.3)]
              transition
              duration-500
              group
            "
          >

            <div
              className="
                text-5xl
                text-purple-700
                mb-5
                group-hover:scale-110
                transition
                duration-300
              "
            >
              {item.icon}
            </div>


            <h3 className="text-xl font-bold text-gray-800 mb-3">
              {item.name}
            </h3>


            <p className="text-sm text-gray-600">
              {item.desc}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Events;