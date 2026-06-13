// src/pages/admin/AdminDashboard.tsx
import { useEffect, useState } from "react";
import { adminApi } from "@/lib/adminApi";
import { Users, Building2, Clock, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const AdminDashboard = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await adminApi.getStats();
        setStats(data);
      } catch (error) {
        console.error("Failed to fetch stats", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="text-center py-10 text-slate-500">Loading dashboard...</div>;

  const statCards = [
    { title: "Total Students", value: stats?.total_students || 0, icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
    { title: "Total Organizations", value: stats?.total_organizations || 0, icon: Building2, color: "text-purple-500", bg: "bg-purple-500/10" },
    { title: "Pending Students", value: stats?.pending_students || 0, icon: Clock, color: "text-yellow-500", bg: "bg-yellow-500/10" },
    { title: "Pending Organizations", value: stats?.pending_orgs || 0, icon: Clock, color: "text-orange-500", bg: "bg-orange-500/10" },
    { title: "Accepted Students", value: stats?.accepted_students || 0, icon: CheckCircle2, color: "text-green-500", bg: "bg-green-500/10" },
    { title: "Accepted Organizations", value: stats?.accepted_orgs || 0, icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-slate-500 mt-1">Welcome back! Here is what's happening with admissions today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.title} className="border-slate-200 shadow-sm hover:shadow-md transition-shadow bg-white">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">{card.title}</CardTitle>
                <div className={`p-2 rounded-lg ${card.bg}`}>
                  <Icon className={`w-5 h-5 ${card.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-slate-900">{card.value}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default AdminDashboard;