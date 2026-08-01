export default function Navbar() {

  return (
    <nav
      className="
        fixed
        top-0
        left-0
        right-0
        z-50
        flex
        items-center
        justify-between
        border-b
        border-white/10
        bg-[#050816]/80
        px-8
        py-5
        text-white
        backdrop-blur-xl
      "
    >

      {/* Logo */}

      <h1 className="text-3xl font-bold">

        ABEXUS
        <span className="text-cyan-400">
          AI
        </span>

      </h1>



      {/* Menu */}

      <div
        className="
          hidden
          gap-8
          text-gray-300
          md:flex
        "
      >

        <a
          href="#home"
          className="hover:text-cyan-400"
        >
          Home
        </a>


        <a
          href="#analytics"
          className="hover:text-cyan-400"
        >
          Analytics
        </a>


        <a
          href="#features"
          className="hover:text-cyan-400"
        >
          Features
        </a>


        <a
          href="#contact"
          className="hover:text-cyan-400"
        >
          Contact
        </a>


      </div>


    </nav>
  );
}