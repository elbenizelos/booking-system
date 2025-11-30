// frontend/src/pages/StatisticsPage.tsx
import Layout from "../components/Layout";
import { useAppData } from "../context/AppDataContext";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

import {
  FiTrendingUp,
  FiUsers,
  FiScissors,
  FiDollarSign,
} from "react-icons/fi";

/* COLORS FOR PIE CHARTS */
const COLORS = ["#a855f7", "#3b82f6", "#22c55e", "#f97316", "#ef4444"];

export default function StatisticsPage() {
  const { bookings, payments, services, staff } = useAppData();

  /* ----------------------------- TOTAL REVENUE ----------------------------- */
  const totalRevenue = payments
    .filter((p) => p.status === "Paid")
    .reduce((sum, p) => sum + p.amount, 0);

  /* ----------------------------- UNIQUE CLIENTS ----------------------------- */
  const uniqueClients = new Set(payments.map((p) => p.client)).size;

  /* ----------------------------- MONTHLY REVENUE --------------------------- */
  const monthlyData: { month: string; revenue: number }[] = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date();
    date.setMonth(date.getMonth() - i);

    const monthKey = date.toISOString().slice(0, 7); // "yyyy-mm"
    const monthPayments = payments.filter(
      (p) => p.date.slice(0, 7) === monthKey && p.status === "Paid"
    );

    const sum = monthPayments.reduce((s, p) => s + p.amount, 0);

    monthlyData.push({
      month: date.toLocaleString("default", { month: "short" }),
      revenue: sum,
    });
  }

  /* ----------------------------- REVENUE PER SERVICE ----------------------- */
  const revenueByService = services.map((s) => {
    const sum = payments
      .filter((p) => p.service === s.name && p.status === "Paid")
      .reduce((t, p) => t + p.amount, 0);

    return { name: s.name, value: sum };
  });

  /* ----------------------------- REVENUE PER STAFF ------------------------- */
  const revenueByStaff = staff.map((s) => {
    // find all bookings handled by that staff member
    const staffBookings = bookings.filter((b) => b.staff === s.name);

    const total = staffBookings.reduce((sum, b) => {
      // match payment for same service
      const payment = payments.find(
        (p) => p.service === b.service && p.status === "Paid"
      );
      return sum + (payment?.amount || 0);
    }, 0);

    return { name: s.name, value: total };
  });

  /* ----------------------------- MOST POPULAR SERVICE ---------------------- */
  const serviceCount = services.map((s) => ({
    name: s.name,
    count: bookings.filter((b) => b.service === s.name).length,
  }));

  const mostPopularService =
    serviceCount.sort((a, b) => b.count - a.count)[0]?.name || "N/A";

  return (
    <Layout>
      <h1 className="text-4xl font-bold mb-10">Detailed Statistics</h1>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
        <StatCard
          icon={<FiDollarSign />}
          label="Total Revenue"
          value={`€${totalRevenue}`}
        />
        <StatCard
          icon={<FiUsers />}
          label="Unique Clients"
          value={uniqueClients.toString()}
        />
        <StatCard
          icon={<FiTrendingUp />}
          label="Total Bookings"
          value={bookings.length.toString()}
        />
        <StatCard
          icon={<FiScissors />}
          label="Most Popular"
          value={mostPopularService}
        />
      </div>

      {/* MONTHLY REVENUE LINE CHART */}
      <ChartCard title="Monthly Revenue (Last 6 Months)">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyData}>
            <CartesianGrid stroke="#444" strokeDasharray="3 3" />
            <XAxis dataKey="month" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#a855f7"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* PIE — REVENUE BY SERVICE */}
      <ChartCard title="Revenue by Service">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={revenueByService}
              dataKey="value"
              nameKey="name"
              outerRadius={120}
              label
            >
              {revenueByService.map((_, i) => (
                <Cell
                  key={i}
                  fill={COLORS[i % COLORS.length]}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* PIE — REVENUE BY STAFF */}
      <ChartCard title="Revenue by Staff">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={revenueByStaff}
              dataKey="value"
              nameKey="name"
              outerRadius={120}
              label
            >
              {revenueByStaff.map((_, i) => (
                <Cell
                  key={i}
                  fill={COLORS[i % COLORS.length]}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>
    </Layout>
  );
}

/* ---------------------------- COMPONENTS ---------------------------- */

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
    <div className="bg-white/10 border border-white/10 p-6 rounded-2xl shadow-lg backdrop-blur-xl hover:scale-[1.02] transition">
      <div className="text-3xl mb-3">{icon}</div>
      <p className="text-gray-300">{label}</p>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}

function ChartCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white/10 p-6 rounded-2xl border border-white/10 shadow-xl mb-10">
      <h2 className="text-xl font-semibold mb-4">{title}</h2>
      {children}
    </div>
  );
}
