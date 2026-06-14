import { useState } from "react";

export default function PolicyForm() {
  const [policyName, setPolicyName] = useState("");
  const [premium, setPremium] = useState("");
  const [yearsPaid, setYearsPaid] = useState("");
  const [bonus, setBonus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Policy Analysis Generated 🚀");
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-md">
      <h1 className="text-3xl font-bold mb-6">Add Policy</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="text"
          placeholder="Policy Name"
          value={policyName}
          onChange={(e) => setPolicyName(e.target.value)}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="number"
          placeholder="Annual Premium"
          value={premium}
          onChange={(e) => setPremium(e.target.value)}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="number"
          placeholder="Years Paid"
          value={yearsPaid}
          onChange={(e) => setYearsPaid(e.target.value)}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="number"
          placeholder="Bonus Received"
          value={bonus}
          onChange={(e) => setBonus(e.target.value)}
          className="w-full border p-3 rounded-lg"
        />

        <button className="bg-purple-600 text-white px-6 py-3 rounded-lg">
          Analyze Policy
        </button>
      </form>
    </div>
  );
}
