import { FaArrowTrendUp, FaCirclePlus, FaDownload } from "react-icons/fa6";

export default function RecentActivity() {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-2xl ">
      {" "}
      <h2 className="text-xl font-bold mb-4">Recent Activities</h2>
      <div className="flex justify-between items-start">
        <div className="flex gap-4">
          <div className="w-10 h-10 bg-violet-100 rounded-full flex items-center justify-center">
            📈
          </div>

          <div>
            <h3 className="font-medium">Policy Analysis Generated</h3>

            <p className="text-sm text-gray-500">LIC Jeevan Anand</p>
          </div>
        </div>

        <p className="text-sm text-gray-400">2m ago</p>
      </div>
    </div>
  );
}
