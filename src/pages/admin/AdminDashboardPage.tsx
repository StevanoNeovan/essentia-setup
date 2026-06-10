import { useEffect, useRef } from "react";
import {
  Package,
  Users,
  Tag,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import AdminBreadcrumb from "@/components/layout/AdminBreadcrumb";
import {
  mockDashboardStats,
  mockMonthlyRevenue,
  mockTransactions,
} from "@/data/adminMockData";
import Badge from "@/components/ui/Badge";

// ─── Helpers ──────────────────────────────────────────────────

function formatRupiah(n) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

// ─── Stat Card ────────────────────────────────────────────────

function StatCard({ icon: Icon, iconBg, iconColor, label, value, change }) {
  const isPositive = change >= 0;
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 flex items-start gap-4">
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${iconBg}`}
      >
        <Icon size={20} className={iconColor} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-neutral-400 font-medium tracking-wide uppercase mb-1">
          {label}
        </p>
        <p className="text-2xl font-semibold text-neutral-900 leading-none mb-1.5">
          {value}
        </p>
        <div
          className={`flex items-center gap-1 text-xs font-medium ${
            isPositive ? "text-green-600" : "text-red-500"
          }`}
        >
          {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          <span>
            {isPositive ? "+" : ""}
            {change}% bulan ini
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Revenue Chart (pure SVG/canvas-free) ────────────────────

function RevenueChart({ data }) {
  const max = Math.max(...data.map((d) => d.revenue));
  const chartH = 140;
  const chartW = 520;
  const padL = 8;
  const padR = 8;
  const padT = 8;
  const padB = 24;

  const points = data.map((d, i) => {
    const x =
      padL + (i / (data.length - 1)) * (chartW - padL - padR);
    const y =
      padT + (1 - d.revenue / max) * (chartH - padT - padB);
    return { x, y, ...d };
  });

  const pathD =
    points
      .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(" ");

  // Area under curve
  const areaD =
    pathD +
    ` L ${points[points.length - 1].x.toFixed(1)} ${(chartH - padB).toFixed(1)}` +
    ` L ${points[0].x.toFixed(1)} ${(chartH - padB).toFixed(1)} Z`;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${chartW} ${chartH}`}
        className="w-full"
        style={{ minWidth: 280 }}
        aria-label="Grafik penjualan bulanan"
      >
        <defs>
          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#227a69" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#227a69" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Area */}
        <path d={areaD} fill="url(#chartGrad)" />

        {/* Line */}
        <path
          d={pathD}
          fill="none"
          stroke="#227a69"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* Dots */}
        {points.map((p) => (
          <circle
            key={p.month}
            cx={p.x}
            cy={p.y}
            r="3.5"
            fill="#fff"
            stroke="#227a69"
            strokeWidth="2"
          />
        ))}

        {/* X labels */}
        {points.map((p) => (
          <text
            key={`lbl-${p.month}`}
            x={p.x}
            y={chartH - 4}
            textAnchor="middle"
            fontSize="9"
            fill="#a4a4a4"
            fontFamily="Inter, sans-serif"
          >
            {p.month}
          </text>
        ))}
      </svg>
    </div>
  );
}

// ─── Recent Transactions ──────────────────────────────────────

const STATUS_MAP = {
  completed: "completed",
  pending: "pending",
  cancelled: "cancelled",
  shipped: "shipped",
  processed: "processed",
};

function RecentTransactions({ data }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm" style={{ tableLayout: "fixed" }}>
        <colgroup>
          <col style={{ width: "30%" }} />
          <col style={{ width: "22%" }} />
          <col style={{ width: "14%" }} />
          <col style={{ width: "20%" }} />
          <col style={{ width: "14%" }} />
        </colgroup>
        <thead>
          <tr className="border-b border-gray-100">
            <th className="text-left py-2.5 px-3 text-xs font-medium text-neutral-400 uppercase tracking-wide">
              Order ID
            </th>
            <th className="text-left py-2.5 px-3 text-xs font-medium text-neutral-400 uppercase tracking-wide">
              Produk
            </th>
            <th className="text-left py-2.5 px-3 text-xs font-medium text-neutral-400 uppercase tracking-wide">
              Qty
            </th>
            <th className="text-left py-2.5 px-3 text-xs font-medium text-neutral-400 uppercase tracking-wide">
              Total
            </th>
            <th className="text-left py-2.5 px-3 text-xs font-medium text-neutral-400 uppercase tracking-wide">
              Status
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {data.map((tx) => (
            <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
              <td className="py-3 px-3 font-medium text-neutral-800 truncate">
                {tx.id}
              </td>
              <td className="py-3 px-3 text-neutral-600 truncate">
                {tx.product}
              </td>
              <td className="py-3 px-3 text-neutral-600">{tx.quantity}</td>
              <td className="py-3 px-3 text-neutral-700 font-medium truncate">
                {formatRupiah(tx.totalPrice)}
              </td>
              <td className="py-3 px-3">
                <Badge
                  variant="status"
                  status={STATUS_MAP[tx.status] || tx.status}
                >
                  {tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────

export default function AdminDashboardPage() {
  const s = mockDashboardStats;

  const statCards = [
    {
      icon: Package,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-500",
      label: "Total Produk",
      value: s.totalProducts,
      change: s.productChange,
    },
    {
      icon: Users,
      iconBg: "bg-green-50",
      iconColor: "text-green-500",
      label: "Total User",
      value: s.totalUsers.toLocaleString("id-ID"),
      change: s.userChange,
    },
    {
      icon: Tag,
      iconBg: "bg-purple-50",
      iconColor: "text-purple-500",
      label: "Total Kategori",
      value: s.totalCategories,
      change: s.categoryChange,
    },
    {
      icon: TrendingUp,
      iconBg: "bg-orange-50",
      iconColor: "text-orange-500",
      label: "Total Penjualan",
      value: formatRupiah(s.totalRevenue),
      change: s.revenueChange,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <AdminBreadcrumb items={[{ label: "Dashboard" }]} />
        <h1 className="text-xl font-semibold text-neutral-900 mt-1">
          Dashboard Overview
        </h1>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <StatCard key={card.label} {...card} />
        ))}
      </div>

      {/* Chart + Recent Transactions */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Chart */}
        <div className="xl:col-span-2 bg-white rounded-xl border border-gray-100 p-5">
          <h2 className="text-sm font-semibold text-neutral-800 mb-4">
            Penjualan Per Bulan
          </h2>
          <RevenueChart data={mockMonthlyRevenue} />
        </div>

        {/* Top products placeholder */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h2 className="text-sm font-semibold text-neutral-800 mb-4">
            Produk Terlaris
          </h2>
          <ul className="space-y-3">
            {mockTransactions
              .filter((t) => t.status === "completed")
              .slice(0, 5)
              .map((t, i) => (
                <li key={t.id} className="flex items-center gap-3">
                  <span className="text-xs font-medium text-neutral-400 w-4">
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-neutral-800 truncate">
                      {t.product}
                    </p>
                    <p className="text-xs text-neutral-400">
                      {t.quantity} terjual
                    </p>
                  </div>
                  <span className="text-sm font-medium text-primary-500">
                    {formatRupiah(t.totalPrice)}
                  </span>
                </li>
              ))}
          </ul>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-xl border border-gray-100 p-5">
        <h2 className="text-sm font-semibold text-neutral-800 mb-4">
          Transaksi Terbaru
        </h2>
        <RecentTransactions data={mockTransactions.slice(0, 6)} />
      </div>
    </div>
  );
}