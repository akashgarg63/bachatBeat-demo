export default function AnalysisResult() {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-md max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Policy Analysis</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-slate-100 p-4 rounded-xl">
          <h3>IRR</h3>
          <p className="text-2xl font-bold">5.8%</p>
        </div>

        <div className="bg-slate-100 p-4 rounded-xl">
          <h3>Surrender Value</h3>
          <p className="text-2xl font-bold">₹2,40,000</p>
        </div>

        <div className="bg-slate-100 p-4 rounded-xl">
          <h3>Status</h3>
          <p className="text-2xl font-bold text-yellow-600">Review</p>
        </div>
      </div>
    </div>
  );
}
