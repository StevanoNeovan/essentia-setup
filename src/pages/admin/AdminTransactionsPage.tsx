import { useState, useMemo } from "react";
import { Search, Eye, Pencil } from "lucide-react";
import AdminBreadcrumb from "@/components/layout/AdminBreadcrumb";
import AdminModal from "@/components/ui/admin/AdminModal";
import AdminStatusBadge from "@/components/ui/admin/AdminStatusBadge";
import rawData from "@/data/adminMockData.json";
import type { AdminTransaction, TransactionStatus } from "@/types/admin";

const INITIAL_TRANSACTIONS = rawData.transactions as AdminTransaction[];

const STATUS_OPTIONS: { value: TransactionStatus | "all"; label: string }[] = [
  { value: "all",       label: "Semua" },
  { value: "pending",   label: "Pending" },
  { value: "processed", label: "Processed" },
  { value: "shipped",   label: "Shipped" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

function formatRupiah(n: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// ─── Detail Modal ─────────────────────────────────────────────
interface DetailModalProps {
  tx: AdminTransaction;
  onClose: () => void;
  onStatusChange: (id: string, status: TransactionStatus) => void;
}

function TransactionDetailModal({ tx, onClose, onStatusChange }: DetailModalProps) {
  const [newStatus, setNewStatus] = useState<TransactionStatus>(tx.status);
  const inputClass =
    "w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-neutral-700 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent";

  return (
    <AdminModal open onClose={onClose} title={`Detail Transaksi`} size="md">
      <div className="space-y-4">
        {/* Order info */}
        <div className="bg-gray-50 rounded-xl p-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-neutral-400">Order ID</span>
            <span className="font-medium text-neutral-800">{tx.id}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-400">Tanggal</span>
            <span className="text-neutral-700">{formatDate(tx.date)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-400">Customer</span>
            <span className="text-neutral-700">{tx.customer}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-400">Produk</span>
            <span className="text-neutral-700">{tx.product}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-400">Qty</span>
            <span className="text-neutral-700">{tx.quantity}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-400">Total</span>
            <span className="font-semibold text-neutral-900">{formatRupiah(tx.totalPrice)}</span>
          </div>
          <div className="flex justify-between text-sm items-center">
            <span className="text-neutral-400">Status saat ini</span>
            <AdminStatusBadge status={tx.status} />
          </div>
        </div>

        {/* Update status */}
        <div>
          <label className="block text-xs font-medium text-neutral-500 mb-1">
            Update Status
          </label>
          <select
            className={inputClass}
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value as TransactionStatus)}
          >
            {STATUS_OPTIONS.filter((s) => s.value !== "all").map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-1">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-full border border-gray-200 text-sm font-medium text-neutral-600 hover:bg-gray-50 transition-colors"
          >
            Batal
          </button>
          <button
            onClick={() => {
              onStatusChange(tx.id, newStatus);
              onClose();
            }}
            className="flex-1 px-4 py-2.5 rounded-full bg-primary-400 text-white text-sm font-medium hover:bg-primary-300 transition-colors"
          >
            Simpan Status
          </button>
        </div>
      </div>
    </AdminModal>
  );
}

// ─── Page ─────────────────────────────────────────────────────
export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState<AdminTransaction[]>(INITIAL_TRANSACTIONS);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<TransactionStatus | "all">("all");
  const [detailTx, setDetailTx] = useState<AdminTransaction | null>(null);

  const filtered = useMemo(
    () =>
      transactions.filter((tx) => {
        const matchSearch =
          tx.id.toLowerCase().includes(search.toLowerCase()) ||
          tx.product.toLowerCase().includes(search.toLowerCase()) ||
          tx.customer.toLowerCase().includes(search.toLowerCase());
        const matchStatus = statusFilter === "all" || tx.status === statusFilter;
        return matchSearch && matchStatus;
      }),
    [transactions, search, statusFilter]
  );

  const handleStatusChange = (id: string, status: TransactionStatus) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, status } : tx))
    );
  };

  // Summary counts
  const counts = useMemo(
    () =>
      STATUS_OPTIONS.filter((s) => s.value !== "all").reduce(
        (acc, s) => ({
          ...acc,
          [s.value]: transactions.filter((t) => t.status === s.value).length,
        }),
        {} as Record<string, number>
      ),
    [transactions]
  );

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <AdminBreadcrumb items={[{ label: "Dashboard", to: "/admin" }, { label: "Transaksi" }]} />
        <h1 className="text-xl font-semibold text-neutral-900 mt-1">Transaction History</h1>
      </div>

      {/* Status summary chips */}
      <div className="flex flex-wrap gap-2">
        {STATUS_OPTIONS.filter((s) => s.value !== "all").map((s) => (
          <button
            key={s.value}
            onClick={() => setStatusFilter(s.value as TransactionStatus)}
            className={[
              "px-3 py-1.5 rounded-full text-xs font-medium transition-colors border",
              statusFilter === s.value
                ? "bg-primary-400 text-white border-primary-400"
                : "bg-white text-neutral-500 border-gray-200 hover:border-primary-300 hover:text-primary-600",
            ].join(" ")}
          >
            {s.label}
            <span className="ml-1.5 opacity-70">{counts[s.value] ?? 0}</span>
          </button>
        ))}
        {statusFilter !== "all" && (
          <button
            onClick={() => setStatusFilter("all")}
            className="px-3 py-1.5 rounded-full text-xs font-medium text-neutral-400 hover:text-neutral-600 transition-colors"
          >
            Reset
          </button>
        )}
      </div>

      {/* Table card */}
      <div className="bg-white rounded-xl border border-gray-100">
        {/* Toolbar */}
        <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Cari Order ID atau nama produk..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent placeholder:text-neutral-300"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm" style={{ tableLayout: "fixed" }}>
            <colgroup>
              <col style={{ width: "18%" }} />
              <col style={{ width: "12%" }} />
              <col style={{ width: "18%" }} />
              <col style={{ width: "18%" }} />
              <col style={{ width: "8%" }} />
              <col style={{ width: "14%" }} />
              <col style={{ width: "12%" }} />
            </colgroup>
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/60">
                {["Order ID", "Tanggal", "Customer", "Produk", "Qty", "Total Price", "Status"].map((h) => (
                  <th
                    key={h}
                    className="text-left py-3 px-4 text-xs font-medium text-neutral-400 uppercase tracking-wide"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-sm text-neutral-400">
                    Tidak ada transaksi ditemukan.
                  </td>
                </tr>
              ) : (
                filtered.map((tx) => (
                  <tr key={tx.id} className="hover:bg-gray-50/60 transition-colors">
                    <td className="py-3.5 px-4 font-medium text-neutral-800 truncate">{tx.id}</td>
                    <td className="py-3.5 px-4 text-neutral-500 text-xs">{formatDate(tx.date)}</td>
                    <td className="py-3.5 px-4 text-neutral-600 truncate">{tx.customer}</td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-gray-100 flex-shrink-0 overflow-hidden">
                          {tx.productImage ? (
                            <img src={tx.productImage} alt={tx.product} className="w-full h-full object-cover" />
                          ) : null}
                        </div>
                        <span className="text-neutral-600 truncate">{tx.product}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-neutral-600">{tx.quantity}</td>
                    <td className="py-3.5 px-4 font-medium text-neutral-700 truncate">
                      {formatRupiah(tx.totalPrice)}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5">
                        <AdminStatusBadge status={tx.status} />
                        <button
                          onClick={() => setDetailTx(tx)}
                          className="p-1 rounded-lg text-neutral-400 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                          aria-label={`Edit status ${tx.id}`}
                        >
                          <Pencil size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-gray-100">
          <p className="text-xs text-neutral-400">
            Menampilkan {filtered.length} dari {transactions.length} transaksi
          </p>
        </div>
      </div>

      {/* Detail / Edit Status Modal */}
      {detailTx && (
        <TransactionDetailModal
          tx={detailTx}
          onClose={() => setDetailTx(null)}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  );
}