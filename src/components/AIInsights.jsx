export default function AIInsights() {
  return (
    <div
      className="bg-gradient-to-r from-violet-700
via-indigo-600
to-purple-700 text-white rounded-2xl p-6 hover:shadow-2xl hover:bg-blue-500 "
    >
      {" "}
      <h2 className="text-xl font-bold mb-4">AI Insights</h2>
      <p className=" ">
        Your LIC Jeevan Anand policy is underperforming compared to market
        benchmarks.
      </p>
      <button
        className="
 bg-white
 text-violet-700
 px-5
 py-2
 rounded-xl
 mt-4
 hover:bg-blue-100
 "
      >
        View Full Analysis
      </button>
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div
          className="
 bg-white/10
 p-4
 rounded-xl
 "
        >
          Better Alternative Available
        </div>

        <div
          className="
 bg-white/10
 p-4
 rounded-xl
 "
        >
          Review Recommended
        </div>
      </div>
    </div>
  );
}
