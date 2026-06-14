import { BsThreeDotsVertical } from "react-icons/bs";

const policies = [
  {
    id: 1,
    name: "LIC Jeevan Anand",
    irr: "5.2%",
    status: "Review",
  },
  {
    id: 2,
    name: "LIC New Endowment",
    irr: "4.8%",
    status: "Poor",
  },
  {
    id: 3,
    name: "HDFC Life Click2Protect",
    irr: "7.1%",
    status: "Good",
  },
  {
    id: 4,
    name: "SBI Life Smart",
    irr: "6.5%",
    status: "Good",
  },
];

export default function PolicyTable() {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 mt-8 hover:shadow-2xl ">
      <h2 className="text-xl font-bold mb-4">Recent Policy Analysis</h2>

      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left py-3">Policy</th>
            <th className="text-left py-3">IRR</th>
            <th className="text-left py-3">Status</th>
            <th className="text-left py-3">Action</th>

            <th className="text-left py-3"></th>
          </tr>
        </thead>

        <tbody>
          {policies.map((policy) => (
            <tr key={policy.id} className="border-b hover:bg-gray-50">
              <td className="py-4">{policy.name}</td>

              <td className="py-4">{policy.irr}</td>

              <td className="py-4">
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    policy.status === "Good"
                      ? "bg-green-100 text-green-700"
                      : policy.status === "Review"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                  }`}
                >
                  {policy.status}
                </span>
              </td>
              <td className="py-4">
                <button
                  className="
    border
    border-violet-300
    text-violet-600
    px-4
    py-1
    rounded-lg
    hover:bg-violet-50
    "
                >
                  View
                </button>
              </td>
              <td>
                <BsThreeDotsVertical className="cursor-pointer" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
