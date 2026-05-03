import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Car, Calendar, TrendingUp, Clock, CheckCircle, XCircle, BarChart3 } from "lucide-react";
import {
  useGetDashboardStats,
  useGetBookingsByMonth,
  useGetCarsByCategory,
  getGetDashboardStatsQueryKey,
  getGetBookingsByMonthQueryKey,
  getGetCarsByCategoryQueryKey,
} from "@workspace/api-client-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";

const CATEGORY_LABELS: Record<string, string> = {
  sedan: "سيدان", suv: "SUV", luxury: "فاخرة", economy: "اقتصادية", pickup: "بيك آب",
};

const PIE_COLORS = ["hsl(222,47%,25%)", "hsl(43,75%,50%)", "hsl(160,60%,40%)", "hsl(280,50%,50%)", "hsl(30,80%,50%)"];

export default function Dashboard() {
  const { data: stats } = useGetDashboardStats({ query: { queryKey: getGetDashboardStatsQueryKey() } });
  const { data: monthly = [] } = useGetBookingsByMonth({ query: { queryKey: getGetBookingsByMonthQueryKey() } });
  const { data: byCategory = [] } = useGetCarsByCategory({ query: { queryKey: getGetCarsByCategoryQueryKey() } });

  const statCards = [
    { label: "إجمالي السيارات", value: stats?.totalCars ?? 0, sub: `${stats?.availableCars ?? 0} متاح`, icon: <Car className="h-6 w-6" />, color: "bg-[hsl(222_47%_11%)] text-[hsl(43_75%_50%)]" },
    { label: "إجمالي الحجوزات", value: stats?.totalBookings ?? 0, sub: `${stats?.pendingBookings ?? 0} معلق`, icon: <Calendar className="h-6 w-6" />, color: "bg-[hsl(43_75%_50%)] text-[hsl(222_47%_11%)]" },
    { label: "حجوزات مؤكدة", value: stats?.confirmedBookings ?? 0, sub: `${stats?.completedBookings ?? 0} مكتملة`, icon: <CheckCircle className="h-6 w-6" />, color: "bg-green-600 text-white" },
    { label: "الإيرادات الكلية", value: `${(stats?.totalRevenue ?? 0).toLocaleString()} ر`, sub: `${(stats?.monthlyRevenue ?? 0).toLocaleString()} ريال هذا الشهر`, icon: <TrendingUp className="h-6 w-6" />, color: "bg-blue-600 text-white" },
  ];

  const pieData = byCategory.map((c) => ({
    name: CATEGORY_LABELS[c.category] || c.category,
    value: c.count,
  }));

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-black text-[hsl(222_47%_11%)]">نظرة عامة</h1>
          <p className="text-gray-500 text-sm mt-1">مرحباً! إليك ملخص أداء شركتك</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((card, i) => (
            <Card key={i} className="p-5 border-0 shadow-md">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-xs text-gray-500 font-medium mb-1">{card.label}</p>
                  <p className="text-3xl font-black text-[hsl(222_47%_11%)]">{card.value}</p>
                  <p className="text-xs text-gray-400 mt-1">{card.sub}</p>
                </div>
                <div className={`p-2.5 rounded-xl ${card.color}`}>
                  {card.icon}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Monthly Bookings Bar Chart */}
          <Card className="lg:col-span-2 p-6 border-0 shadow-md">
            <h2 className="font-bold text-[hsl(222_47%_11%)] mb-4 flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-[hsl(43_75%_50%)]" />
              الحجوزات الشهرية
            </h2>
            {monthly.length > 0 ? (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={[...monthly].reverse()} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(222,20%,92%)" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip
                    formatter={(v: number, n: string) => [v, n === "count" ? "حجوزات" : "إيرادات"]}
                    contentStyle={{ fontFamily: "Tajawal, sans-serif", fontSize: 12 }}
                  />
                  <Bar dataKey="count" name="الحجوزات" fill="hsl(222,47%,25%)" radius={[4,4,0,0]} />
                  <Bar dataKey="revenue" name="الإيرادات" fill="hsl(43,75%,50%)" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-52 flex items-center justify-center text-gray-400 text-sm">لا توجد بيانات بعد</div>
            )}
          </Card>

          {/* Cars by Category Pie Chart */}
          <Card className="p-6 border-0 shadow-md">
            <h2 className="font-bold text-[hsl(222_47%_11%)] mb-4">السيارات حسب الفئة</h2>
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ fontFamily: "Tajawal, sans-serif", fontSize: 12 }} />
                  <Legend formatter={(v) => <span style={{ fontFamily: "Tajawal, sans-serif", fontSize: 12 }}>{v}</span>} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-52 flex items-center justify-center text-gray-400 text-sm">لا توجد بيانات</div>
            )}
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
