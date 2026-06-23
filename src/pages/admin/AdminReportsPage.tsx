import { useState, useMemo } from "react";
import { FileText, Download } from "lucide-react";
import AdminBreadcrumb from "@/components/layout/AdminBreadcrumb";
import rawData from "@/data/adminMockData.json";
import type { AdminTransaction, MonthlyRevenue } from "@/types/admin";

const ALL_TRANSACTIONS = rawData.transactions as AdminTransaction[];
const MONTHLY_REVENUE = rawData.monthlyRevenue as MonthlyRevenue[];

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

// ─── Revenue chart (pure SVG, same pattern as Dashboard) ──────
function RevenueChart({ data: chartData }: { data: MonthlyRevenue[] }) {
  const max = Math.max(...chartData.map((d) => d.revenue));
  const W = 560, H = 160, PL = 48, PR = 12, PT = 12, PB = 28;

  const points = chartData.map((d, i) => ({
    x: PL + (i / (chartData.length - 1)) * (W - PL - PR),
    y: PT + (1 - d.revenue / max) * (H - PT - PB),
    ...d,
  }));

  const line = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const area = `${line} L ${points[points.length - 1].x.toFixed(1)} ${(H - PB).toFixed(1)} L ${points[0].x.toFixed(1)} ${(H - PB).toFixed(1)} Z`;

  // Y-axis ticks (3 levels)
  const yTicks = [0, 0.5, 1].map((t) => ({
    value: Math.round(max * t),
    y: PT + (1 - t) * (H - PT - PB),
  }));

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        style={{ minWidth: 320 }}
        role="img"
        aria-label="Grafik pendapatan bulanan"
      >
        <defs>
          <linearGradient id="reportGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#227a69" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#227a69" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Y grid lines */}
        {yTicks.map((t) => (
          <g key={t.value}>
            <line
              x1={PL} y1={t.y.toFixed(1)}
              x2={W - PR} y2={t.y.toFixed(1)}
              stroke="#f0f0f0" strokeWidth="1"
            />
            <text
              x={PL - 6} y={t.y + 3}
              textAnchor="end" fontSize="8" fill="#bbbbbb"
              fontFamily="Inter, sans-serif"
            >
              {t.value >= 1000000
                ? `${(t.value / 1000000).toFixed(1)}M`
                : t.value === 0 ? "0" : `${t.value / 1000}K`}
            </text>
          </g>
        ))}

        <path d={area} fill="url(#reportGrad)" />
        <path
          d={line}
          fill="none"
          stroke="#227a69"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {points.map((p) => (
          <circle
            key={p.month}
            cx={p.x} cy={p.y} r="3.5"
            fill="#fff" stroke="#227a69" strokeWidth="2"
          />
        ))}
        {points.map((p) => (
          <text
            key={`lbl-${p.month}`}
            x={p.x} y={H - 6}
            textAnchor="middle" fontSize="9" fill="#a4a4a4"
            fontFamily="Inter, sans-serif"
          >
            {p.month}
          </text>
        ))}
      </svg>
    </div>
  );
}

// ─── Summary Card ─────────────────────────────────────────────
interface SummaryCardProps {
  label: string;
  value: string;
  sub: string;
}
function SummaryCard({ label, value, sub }: SummaryCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5">
      <p className="text-xs font-medium text-neutral-400 uppercase tracking-wide mb-1">{label}</p>
      <p className="text-2xl font-semibold text-neutral-900 leading-none">{value}</p>
      <p className="text-xs text-neutral-400 mt-1">{sub}</p>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────
export default function AdminReportsPage() {
  const currentYear = new Date().getFullYear();
  const [dateFrom, setDateFrom] = useState(`${currentYear}-01-01`);
  const [dateTo, setDateTo] = useState(`${currentYear}-12-31`);
  const [dateError, setDateError] = useState("");

  const filteredTx = useMemo(() => {
    if (!dateFrom || !dateTo) return ALL_TRANSACTIONS;
    return ALL_TRANSACTIONS.filter((tx) => tx.date >= dateFrom && tx.date <= dateTo);
  }, [dateFrom, dateTo]);

  const completedTx = filteredTx.filter((tx) => tx.status === "completed");
  const totalRevenue = completedTx.reduce((sum, tx) => sum + tx.totalPrice, 0);
  const avgOrder = completedTx.length > 0 ? totalRevenue / completedTx.length : 0;

  // Top product by revenue
  const productRevenue = completedTx.reduce<Record<string, number>>((acc, tx) => {
    acc[tx.product] = (acc[tx.product] ?? 0) + tx.totalPrice;
    return acc;
  }, {});
  const topProduct = Object.entries(productRevenue).sort((a, b) => b[1] - a[1])[0];

  const handleDateChange = (field: "from" | "to", value: string) => {
    setDateError("");
    if (field === "from") {
      setDateFrom(value);
      if (dateTo && value > dateTo) setDateError("Tanggal mulai tidak boleh setelah tanggal akhir.");
    } else {
      setDateTo(value);
      if (dateFrom && value < dateFrom) setDateError("Tanggal akhir harus setelah tanggal mulai.");
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <AdminBreadcrumb items={[{ label: "Dashboard", to: "/admin" }, { label: "Laporan Penjualan" }]} />
          <h1 className="text-xl font-semibold text-neutral-900 mt-1">Laporan Penjualan</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-gray-200 text-sm font-medium text-neutral-600 hover:bg-gray-50 transition-colors">
            <FileText size={15} />
            Export PDF
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary-400 text-white text-sm font-medium hover:bg-primary-300 transition-colors">
            <Download size={15} />
            Export Excel
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <SummaryCard
          label="Total Pendapatan"
          value={formatRupiah(totalRevenue)}
          sub={`Tahun ${currentYear}`}
        />
        <SummaryCard
          label="Total Transaksi"
          value={String(filteredTx.length)}
          sub={`${completedTx.length} selesai`}
        />
        <SummaryCard
          label="Rata-rata Order"
          value={formatRupiah(avgOrder)}
          sub="Per transaksi"
        />
        <SummaryCard
          label="Kategori Terpopuler"
          value={topProduct ? topProduct[0] : "—"}
          sub={topProduct ? formatRupiah(topProduct[1]) : "Belum ada data"}
        />
      </div>

      {/* Date filter */}
      <div className="bg-white rounded-xl border border-gray-100 p-5">
        <h2 className="text-sm font-semibold text-neutral-800 mb-4">Filter Periode</h2>
        <div className="flex flex-wrap items-end gap-4">
          <div className="flex-1 min-w-[160px]">
            <label className="block text-xs font-medium text-neutral-500 mb-1">Dari</label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => handleDateChange("from", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-neutral-700 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent"
            />
          </div>
          <div className="flex-1 min-w-[160px]">
            <label className="block text-xs font-medium text-neutral-500 mb-1">Sampai</label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => handleDateChange("to", e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-neutral-700 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent"
            />
          </div>
          {dateError && (
            <p className="w-full text-xs text-red-500 -mt-2">{dateError}</p>
          )}
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-xl border border-gray-100 p-5">
        <h2 className="text-sm font-semibold text-neutral-800 mb-4">
          Pendapatan Bulanan ({currentYear})
        </h2>
        <RevenueChart data={MONTHLY_REVENUE} />
        <p className="text-xs text-neutral-400 mt-3 text-right">
          ← Pendapatan dalam Rupiah
        </p>
      </div>

      {/* Transaction table */}
      <div className="bg-white rounded-xl border border-gray-100 p-5">
        <h2 className="text-sm font-semibold text-neutral-800 mb-4">
          Detail Transaksi ({filteredTx.length} total)
        </h2>
        {filteredTx.length === 0 ? (
          <p className="text-sm text-neutral-400 text-center py-8">
            Belum ada transaksi pada periode ini.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm" style={{ tableLayout: "fixed" }}>
              <colgroup>
                <col style={{ width: "20%" }} />
                <col style={{ width: "12%" }} />
                <col style={{ width: "22%" }} />
                <col style={{ width: "22%" }} />
                <col style={{ width: "12%" }} />
                <col style={{ width: "12%" }} />
              </colgroup>
              <thead>
                <tr className="border-b border-gray-100">
                  {["Order ID", "Tanggal", "Customer", "Produk", "Total", "Status"].map((h) => (
                    <th
                      key={h}
                      className="text-left py-2.5 px-3 text-xs font-medium text-neutral-400 uppercase tracking-wide"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredTx.map((tx) => (
                  <tr key={tx.id} className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-3 px-3 font-medium text-neutral-800 truncate">{tx.id}</td>
                    <td className="py-3 px-3 text-neutral-500 text-xs">{tx.date}</td>
                    <td className="py-3 px-3 text-neutral-600 truncate">{tx.customer}</td>
                    <td className="py-3 px-3 text-neutral-600 truncate">{tx.product}</td>
                    <td className="py-3 px-3 font-medium text-neutral-700 truncate">
                      {formatRupiah(tx.totalPrice)}
                    </td>
                    <td className="py-3 px-3">
                      <span
                        className={[
                          "inline-flex px-2 py-0.5 rounded-full text-xs font-medium",
                          tx.status === "completed" ? "bg-green-100 text-green-700" :
                          tx.status === "cancelled" ? "bg-red-100 text-red-600" :
                          "bg-yellow-100 text-yellow-700",
                        ].join(" ")}
                      >
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}