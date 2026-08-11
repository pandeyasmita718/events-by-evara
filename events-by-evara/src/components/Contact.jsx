const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 px-6 bg-gradient-to-br from-purple-100 via-white to-yellow-100 text-center"
    >

      <h2 className="text-4xl font-bold text-purple-800 mb-12">
        Contact Us
      </h2>


      <form
        className="
        max-w-xl mx-auto
        bg-white/80
        backdrop-blur-lg
        p-8
        rounded-3xl
        shadow-xl
        border-2
        border-purple-200
        space-y-5
        "
      >

        <input
          type="text"
          placeholder="Your Name"
          className="
          w-full p-3 rounded-xl
          border border-purple-200
          outline-none
          focus:ring-2 focus:ring-purple-500
          "
        />


        <input
          type="email"
          placeholder="Your Email"
          className="
          w-full p-3 rounded-xl
          border border-purple-200
          outline-none
          focus:ring-2 focus:ring-purple-500
          "
        />


        <textarea
          placeholder="Your Message"
          rows="4"
          className="
          w-full p-3 rounded-xl
          border border-purple-200
          outline-none
          focus:ring-2 focus:ring-purple-500
          "
        ></textarea>


        <button
          className="
          w-full
          bg-purple-700
          text-white
          py-3
          rounded-xl
          hover:bg-purple-900
          hover:scale-105
          transition
          duration-300
          "
        >
          Send Message
        </button>


      </form>

    </section>
  );
};

export default Contact;