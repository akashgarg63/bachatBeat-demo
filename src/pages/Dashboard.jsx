import StatCard from "../components/StatCard";
import PolicyTable from "../components/PolicyTable";
import IRRChart from "../components/IRRChart";
import RecentActivity from "../components/RecentActivity";
import AIInsights from "../components/AIInsights";

export default function Dashboard() {
  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Welcome Back, Akash 👋</h1>

      {/* Stats Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Policies"
          value="12"
          change="+2 this month"
          icon="📄"
        />

        <StatCard
          title="Portfolio IRR"
          value="5.82%"
          change="+0.3%"
          icon="📈"
        />

        <StatCard
          title="Premium Invested"
          value="₹8.5L"
          change="+₹50K"
          icon="₹"
        />

        <StatCard
          title="Surrender Value"
          value="₹6.7L"
          change="+₹25K"
          icon="🏦"
        />
      </div>

      {/* Table + Chart */}

      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <PolicyTable />

        <IRRChart />
      </div>

      {/* Activity + AI */}

      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <RecentActivity />

        <AIInsights />
      </div>
    </div>
  );
}