export default function Navbar() {
  return (
    <nav className="w-full h-20 flex items-center justify-between px-8 bg-black/30 backdrop-blur-xl border-b border-white/10">
      <h1 className="text-2xl font-bold text-cyan-400">
        ABEXUS AI
      </h1>

      <ul className="flex gap-8 text-white">
        <li className="cursor-pointer hover:text-cyan-400">Home</li>
        <li className="cursor-pointer hover:text-cyan-400">Features</li>
        <li className="cursor-pointer hover:text-cyan-400">Analytics</li>
        <li className="cursor-pointer hover:text-cyan-400">Pricing</li>
        <li className="cursor-pointer hover:text-cyan-400">Contact</li>
      </ul>

      <button className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white">
        Get Started
      </button>
    </nav>
  );
}