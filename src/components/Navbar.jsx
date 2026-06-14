import { FaBell, FaSearch } from "react-icons/fa";

export default function Navbar() {
  return (
    <header className="bg-white shadow-lg px-8 py-4 flex justify-between items-center">
      <div className="relative">
        <FaSearch className="absolute left-4 top-4 text-gray-400" />

        <input
          placeholder="Search policies, reports, insights..."
          className="
          w-[500]
          pl-12
          pr-20
          py-4
          border
          rounded-2xl
          outline-none
          "
        />

        <span className="absolute right-4 top-3 text-gray-400 border px-2 py-1 rounded-lg">
          ⌘K
        </span>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative">
          <FaBell size={20} />

          <span className="absolute -top-2 -right-2 bg-violet-600 text-white rounded-full text-xs px-2">
            3
          </span>
        </div>

        <div className="h-8 w-px bg-gray-300"></div>

        <div className="flex items-center gap-3">
          <img src="https://i.pravatar.cc/45" alt="" className="rounded-full" />

          <div>
            <h3 className="font-semibold">Akash Garg</h3>

            <p className="text-sm text-gray-500">CTO</p>
          </div>
        </div>
      </div>
    </header>
  );
}