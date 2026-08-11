const Navbar = () => {
  return (
    <nav className="
      fixed 
      w-full 
      top-0 
      left-0 
      z-50
      bg-purple-900/40
      backdrop-blur-md
    ">
      
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <h1 className="text-xl font-bold text-yellow-400">
          
        </h1>

        <ul className="flex gap-8 text-white font-medium">
          <li>
            <a href="#events" className="hover:text-yellow-400">
              Events
            </a>
          </li>

          <li>
            <a href="#services" className="hover:text-yellow-400">
              Services
            </a>
          </li>

          <li>
            <a href="#gallery" className="hover:text-yellow-400">
              Gallery
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-yellow-400">
              Contact
            </a>
          </li>
        </ul>

      </div>

    </nav>
  );
};

export default Navbar;