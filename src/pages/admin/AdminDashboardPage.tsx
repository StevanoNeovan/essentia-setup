import { TrendingUp, TrendingDown, Package, Users, Tag } from "lucide-react";
import AdminBreadcrumb from "@/components/layout/AdminBreadcrumb";
import AdminStatusBadge from "@/components/ui/admin/AdminStatusBadge";
import data from "@/data/adminMockData.json";
import type { DashboardStats, MonthlyRevenue, AdminTransaction } from "@/types/admin";

const stats = data.dashboardStats as DashboardStats;
const monthlyRevenue = data.monthlyRevenue as MonthlyRevenue[];
const recentTx = (data.transactions as AdminTransaction[]).slice(0, 6);

// ─── Helpers ──────────────────────────────────────────────────
function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

// ─── Stat Card ────────────────────────────────────────────────
interface StatCardProps {
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  label: string;
  value: string | number;
  change: number;
}

function StatCard({ icon: Icon, iconBg, iconColor, label, value, change }: StatCardProps) {
  const isPositive = change >= 0;
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 flex items-start gap-4">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${iconBg}`}>
        <Icon size={20} className={iconColor} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-neutral-400 font-medium tracking-wide uppercase mb-1">{label}</p>
        <p className="text-2xl font-semibold text-neutral-900 leading-none mb-1.5">{value}</p>
        <div className={`flex items-center gap-1 text-xs font-medium ${isPositive ? "text-green-600" : "text-red-500"}`}>
          {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          <span>{isPositive ? "+" : ""}{change}% bulan ini</span>
        </div>
      </div>
    </div>
  );
}

// ─── Revenue Chart (pure SVG) ─────────────────────────────────
function RevenueChart({ data: chartData }: { data: MonthlyRevenue[] }) {
  const max = Math.max(...chartData.map((d) => d.revenue));
  const W = 520, H = 140, PL = 8, PR = 8, PT = 8, PB = 24;

  const points = chartData.map((d, i) => ({
    x: PL + (i / (chartData.length - 1)) * (W - PL - PR),
    y: PT + (1 - d.revenue / max) * (H - PT - PB),
    ...d,
  }));

  const line = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const area = `${line} L ${points[points.length - 1].x.toFixed(1)} ${(H - PB).toFixed(1)} L ${points[0].x.toFixed(1)} ${(H - PB).toFixed(1)} Z`;

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ minWidth: 280 }} role="img" aria-label="Grafik penjualan bulanan">
        <defs>
          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#227a69" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#227a69" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#chartGrad)" />
        <path d={line} fill="none" stroke="#227a69" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {points.map((p) => (
          <circle key={p.month} cx={p.x} cy={p.y} r="3.5" fill="#fff" stroke="#227a69" strokeWidth="2" />
        ))}
        {points.map((p) => (
          <text key={`l-${p.month}`} x={p.x} y={H - 4} textAnchor="middle" fontSize="9" fill="#a4a4a4" fontFamily="Inter, sans-serif">{p.month}</text>
        ))}
      </svg>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────
export default function AdminDashboardPage() {
  const statCards: StatCardProps[] = [
    { icon: Package,    iconBg: "bg-blue-50",   iconColor: "text-blue-500",   label: "Total Produk",   value: stats.totalProducts,                            change: stats.productChange },
    { icon: Users,      iconBg: "bg-green-50",  iconColor: "text-green-500",  label: "Total User",     value: stats.totalUsers.toLocaleString("id-ID"),        change: stats.userChange },
    { icon: Tag,        iconBg: "bg-purple-50", iconColor: "text-purple-500", label: "Total Kategori", value: stats.totalCategories,                          change: stats.categoryChange },
    { icon: TrendingUp, iconBg: "bg-orange-50", iconColor: "text-orange-500", label: "Total Penjualan", value: formatRupiah(stats.totalRevenue),              change: stats.revenueChange },
  ];

  return (
    <div className="space-y-6">
      <div>
        <AdminBreadcrumb items={[{ label: "Dashboard" }]} />
        <h1 className="text-xl font-semibold text-neutral-900 mt-1">Dashboard Overview</h1>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((c) => <StatCard key={c.label} {...c} />)}
      </div>

      {/* Chart + top products */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-white rounded-xl border border-gray-100 p-5">
          <h2 className="text-sm font-semibold text-neutral-800 mb-4">Penjualan Per Bulan</h2>
          <RevenueChart data={monthlyRevenue} />
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h2 className="text-sm font-semibold text-neutral-800 mb-4">Transaksi Selesai</h2>
          <ul className="space-y-3">
            {recentTx.filter((t) => t.status === "completed").map((t, i) => (
              <li key={t.id} className="flex items-center gap-3">
                <span className="text-xs font-medium text-neutral-400 w-4">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-800 truncate">{t.product}</p>
                  <p className="text-xs text-neutral-400">{t.customer}</p>
                </div>
                <span className="text-sm font-medium text-primary-500 flex-shrink-0">
                  {formatRupiah(t.totalPrice)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recent transactions table */}
      <div className="bg-white rounded-xl border border-gray-100 p-5">
        <h2 className="text-sm font-semibold text-neutral-800 mb-4">Transaksi Terbaru</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" style={{ tableLayout: "fixed" }}>
            <colgroup>
              <col style={{ width: "22%" }} />
              <col style={{ width: "20%" }} />
              <col style={{ width: "20%" }} />
              <col style={{ width: "10%" }} />
              <col style={{ width: "16%" }} />
              <col style={{ width: "12%" }} />
            </colgroup>
            <thead>
              <tr className="border-b border-gray-100">
                {["Order ID", "Produk", "Customer", "Qty", "Total", "Status"].map((h) => (
                  <th key={h} className="text-left py-2.5 px-3 text-xs font-medium text-neutral-400 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentTx.map((tx) => (
                <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-3 font-medium text-neutral-800 truncate">{tx.id}</td>
                  <td className="py-3 px-3 text-neutral-600 truncate">{tx.product}</td>
                  <td className="py-3 px-3 text-neutral-600 truncate">{tx.customer}</td>
                  <td className="py-3 px-3 text-neutral-600">{tx.quantity}</td>
                  <td className="py-3 px-3 text-neutral-700 font-medium truncate">{formatRupiah(tx.totalPrice)}</td>
                  <td className="py-3 px-3"><AdminStatusBadge status={tx.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}