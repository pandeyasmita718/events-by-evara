import birthday from "../assets/images/birthday.jpeg";
import wedding from "../assets/images/wedding.jpeg";
import special from "../assets/images/special.jpeg";
import concert from "../assets/images/concert.jpeg";
import corporate from "../assets/images/corporate.jpeg";
import grand from "../assets/images/grand.jpeg";

const images = [
  {
    img: wedding,
    title: "Dream Wedding ✨",
  },
  {
    img: birthday,
    title: "Birthday Celebration 🎂",
  },
  {
    img: special,
    title: "Special Moments 💫",
  },
  {
    img: concert,
    title: "Live Concert 🎵",
  },
  {
    img: corporate,
    title: "Corporate Event 💼",
  },
  {
    img: grand,
    title: "Grand Celebration 🎉",
  },
];


const Gallery = () => {
  return (
    <section
      id="gallery"
      className="py-24 px-6 bg-gradient-to-br from-purple-50 via-white to-yellow-50"
    >

      <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-purple-800">
        Our Gallery
      </h2>

      <p className="text-center text-gray-600 mb-14">
        Capturing beautiful moments that last forever ✨
      </p>


      <div className="
        max-w-7xl 
        mx-auto 
        grid 
        sm:grid-cols-2 
        lg:grid-cols-3 
        gap-8
      ">

        {images.map((item, index) => (
          <div
            key={index}
            className="
              relative
              h-80
              overflow-hidden
              rounded-3xl
              group
              shadow-lg
              border-2
              border-purple-100
              hover:border-yellow-400
              hover:shadow-2xl
              transition
              duration-500
            "
          >

            <img
              src={item.img}
              alt={item.title}
              className="
                w-full
                h-full
                object-cover
                group-hover:scale-110
                transition
                duration-700
              "
            />


            <div
              className="
                absolute
                inset-0
                bg-gradient-to-t
                from-purple-900/80
                via-transparent
                opacity-0
                group-hover:opacity-100
                transition
                duration-500
              "
            ></div>


            <div
              className="
                absolute
                bottom-5
                left-5
                text-white
                opacity-0
                group-hover:opacity-100
                transition
                duration-500
              "
            >

              <h3 className="text-xl font-semibold">
                {item.title}
              </h3>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Gallery;