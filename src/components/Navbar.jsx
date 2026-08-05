import { FaTasks, FaMoon } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="bg-slate-900 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2 text-2xl font-bold text-cyan-400">
          <FaTasks />
          <span>Task Manager</span>
        </div>

        <button className="text-white hover:text-cyan-400 transition">
          <FaMoon size={20} />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;