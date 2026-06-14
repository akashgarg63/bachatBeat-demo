import {
  FaChartPie,
  FaFileAlt,
  FaShieldAlt,
  FaCog,
  FaBell,
  FaStar,
} from "react-icons/fa";

export default function Sidebar() {
  return (
    <aside className="w-72 min-h-screen bg-[#050B2C] text-white flex flex-col justify-between">
      <div>
        <div className="px-6 py-8">
          <h1 className="text-4xl font-bold">
            <span className="text-white">Bachat</span>
            <span className="text-violet-500">Beat</span>
          </h1>
        </div>

        <nav className="px-4">
          <ul className="space-y-3">
            <li className="bg-violet-600 rounded-xl px-4 py-4 flex items-center gap-3 cursor-pointer">
              <FaChartPie />
              Dashboard
            </li>

            <li className="hover:bg-slate-800 rounded-xl px-4 py-4 flex items-center gap-3 cursor-pointer">
              <FaFileAlt />
              Policies
            </li>

            <li className="hover:bg-slate-800 rounded-xl px-4 py-4 flex items-center gap-3 cursor-pointer">
              <FaShieldAlt />
              Analysis
            </li>

            <li className="hover:bg-slate-800 rounded-xl px-4 py-4 flex items-center gap-3 cursor-pointer">
              <FaFileAlt />
              Reports
            </li>

            <li className="hover:bg-slate-800 rounded-xl px-4 py-4 flex items-center gap-3 cursor-pointer">
              <FaStar />
              Recommendations
            </li>

            <li className="hover:bg-slate-800 rounded-xl px-4 py-4 flex items-center gap-3 cursor-pointer">
              <FaBell />
              Alerts
            </li>

            <li className="hover:bg-slate-800 rounded-xl px-4 py-4 flex items-center gap-3 cursor-pointer">
              <FaCog />
              Settings
            </li>
          </ul>
        </nav>
      </div>

      {/* Premium Card */}

      <div className="p-4">
        <div className="bg-gradient-to-br from-violet-700 to-indigo-900 rounded-2xl p-5 mb-4">
          <h3 className="font-semibold">Premium Plan</h3>

          <p className="text-sm mt-2 text-gray-200">You're on Premium Plan</p>

          <div className="h-2 bg-white/20 rounded-full mt-4">
            <div className="h-2 w-2/3 bg-violet-400 rounded-full"></div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-2xl p-4 flex items-center gap-3">
          <img src="https://i.pravatar.cc/50" alt="akash profile pic" className="rounded-full" />

          <div>
            <h3>Akash Garg</h3>
            <p className="text-gray-400 text-sm">CTO</p>
          </div>
        </div>
      </div>
    </aside>
  );
}