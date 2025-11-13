import { DashboardChart } from "@/components/organisms/DashboardChart";

export default function Dashboard() {
  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <DashboardChart />
    </div>
  );
}
