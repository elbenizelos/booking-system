import { FiCalendar, FiUsers, FiDollarSign, FiScissors } from "react-icons/fi";
import Layout from "../components/Layout";

export default function DashboardPage() {
  return (
    <Layout>
      <h1 className="text-4xl font-bold mb-6">Dashboard</h1>

      {/* Welcome Card */}
      <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-white/10 mb-8">
        <h2 className="text-2xl font-semibold mb-2">Welcome back! 🎉</h2>
        <p className="text-gray-300">
          Here's an overview of your studio activity today.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard icon={<FiCalendar />} label="Bookings Today" value="12" />
        <StatCard icon={<FiUsers />} label="New Clients" value="5" />
        <StatCard icon={<FiDollarSign />} label="Revenue" value="€240" />
        <StatCard icon={<FiScissors />} label="Services Done" value="8" />
      </div>
    </Layout>
  );
}

/* ---------------- STAT CARD ---------------- */
function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/10 shadow-lg hover:scale-[1.02] transition">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="text-gray-300">{label}</h3>
      <p className="text-3xl font-bold mt-1">{value}</p>
    </div>
  );
}
