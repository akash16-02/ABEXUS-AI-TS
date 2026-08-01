export default function Navbar() {
  return (
    <nav className="
      fixed
      top-0
      left-0
      w-full
      z-50
      px-8
      py-5
      backdrop-blur-xl
      bg-white/5
      border-b
      border-white/10
    ">

      <div className="
        max-w-7xl
        mx-auto
        flex
        items-center
        justify-between
      ">

        {/* Logo */}
        <h2 className="
          text-2xl
          font-bold
          text-white
        ">
          ABEXUS
          <span className="text-cyan-400">
            AI
          </span>
          🚀
        </h2>


        {/* Menu */}
        <div className="
          hidden
          md:flex
          gap-8
          text-gray-300
        ">

          <a className="hover:text-cyan-400 transition">
            Home
          </a>

          <a className="hover:text-cyan-400 transition">
            Features
          </a>

          <a className="hover:text-cyan-400 transition">
            Analytics
          </a>

          <a className="hover:text-cyan-400 transition">
            Contact
          </a>

        </div>


        {/* Button */}
        <button className="
          px-5
          py-2
          rounded-xl
          bg-cyan-500
          text-white
          font-semibold
          hover:scale-105
          transition
        ">
          Login
        </button>


      </div>

    </nav>
  );
}