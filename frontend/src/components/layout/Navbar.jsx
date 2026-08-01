import { BrainCircuit, Menu } from "lucide-react";

function Navbar() {
  return (
    <nav className="w-full fixed top-0 left-0 z-50 backdrop-blur-xl bg-white/5 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <BrainCircuit className="text-cyan-400" size={34} />
          <h1 className="text-2xl font-bold tracking-wide text-white">
            ABEXUS AI
          </h1>
        </div>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-8 text-gray-300">
          <li className="hover:text-cyan-400 cursor-pointer transition">Home</li>
          <li className="hover:text-cyan-400 cursor-pointer transition">Features</li>
          <li className="hover:text-cyan-400 cursor-pointer transition">Dashboard</li>
          <li className="hover:text-cyan-400 cursor-pointer transition">Contact</li>
        </ul>

        {/* Button */}
        <button className="hidden md:block bg-cyan-500 hover:bg-cyan-400 text-white px-5 py-2 rounded-xl transition">
          Get Started
        </button>

        {/* Mobile Menu */}
        <Menu className="md:hidden text-white cursor-pointer" size={28} />
      </div>
    </nav>
  );
}

export default Navbar;