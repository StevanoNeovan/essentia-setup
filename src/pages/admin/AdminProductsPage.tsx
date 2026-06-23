import { useState, useMemo } from "react";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import AdminBreadcrumb from "@/components/layout/AdminBreadcrumb";
import AdminModal from "@/components/ui/admin/AdminModal";
import AdminConfirmDialog from "@/components/ui/admin/AdminConfirmDialog";
import AdminStatusBadge from "@/components/ui/admin/AdminStatusBadge";
import rawData from "@/data/adminMockData.json";
import type { AdminProduct, AdminCategory } from "@/types/admin";

const INITIAL_PRODUCTS = rawData.products as AdminProduct[];
const CATEGORIES = rawData.categories as AdminCategory[];

// ─── Empty form state ─────────────────────────────────────────
const EMPTY_FORM: Omit<AdminProduct, "id"> = {
  name: "",
  category: "",
  categoryId: "",
  stock: 0,
  price: 0,
  originalPrice: 0,
  volume: "100 ML",
  type: "Extrait de Parfume",
  status: "active",
  image: null,
  topNotes: "",
  middleNotes: "",
  bottomNotes: "",
  description: "",
};

// ─── Product Form ─────────────────────────────────────────────
interface ProductFormProps {
  form: Omit<AdminProduct, "id">;
  onChange: (field: keyof Omit<AdminProduct, "id">, value: string | number) => void;
  onSubmit: () => void;
  onCancel: () => void;
  submitLabel: string;
}

function ProductForm({ form, onChange, onSubmit, onCancel, submitLabel }: ProductFormProps) {
  const inputClass = "w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent placeholder:text-neutral-300";
  const labelClass = "block text-xs font-medium text-neutral-500 mb-1";

  return (
    <div className="space-y-4">
      {/* Product Name */}
      <div>
        <label className={labelClass}>Product Name <span className="text-red-400">*</span></label>
        <input className={inputClass} placeholder="e.g., Midnight Rose" value={form.name} onChange={(e) => onChange("name", e.target.value)} />
      </div>

      {/* Brand + Category */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Volume</label>
          <input className={inputClass} placeholder="e.g., 100 ML" value={form.volume} onChange={(e) => onChange("volume", e.target.value)} />
        </div>
        <div>
          <label className={labelClass}>Category</label>
          <select
            className={inputClass}
            value={form.categoryId}
            onChange={(e) => {
              const cat = CATEGORIES.find((c) => c.id === e.target.value);
              onChange("categoryId", e.target.value);
              onChange("category", cat?.name ?? "");
            }}
          >
            <option value="">Pilih kategori</option>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Price + Stock */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Price <span className="text-red-400">*</span></label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-sm">$</span>
            <input className={`${inputClass} pl-7`} type="number" min="0" placeholder="0.00" value={form.price || ""} onChange={(e) => onChange("price", Number(e.target.value))} />
          </div>
        </div>
        <div>
          <label className={labelClass}>Stock Quantity <span className="text-red-400">*</span></label>
          <input className={inputClass} type="number" min="0" placeholder="0" value={form.stock || ""} onChange={(e) => onChange("stock", Number(e.target.value))} />
        </div>
      </div>

      {/* Original Price + Type */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Original Price</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-sm">$</span>
            <input className={`${inputClass} pl-7`} type="number" min="0" placeholder="0.00" value={form.originalPrice || ""} onChange={(e) => onChange("originalPrice", Number(e.target.value))} />
          </div>
        </div>
        <div>
          <label className={labelClass}>Type</label>
          <select className={inputClass} value={form.type} onChange={(e) => onChange("type", e.target.value)}>
            <option>Extrait de Parfume</option>
            <option>Eau De Parfum</option>
            <option>Eau De Toilette</option>
            <option>Eau De Cologne</option>
          </select>
        </div>
      </div>

      {/* Description */}
      <div>
        <label className={labelClass}>Description</label>
        <textarea className={`${inputClass} resize-none`} rows={3} placeholder="Describe the perfume..." value={form.description} onChange={(e) => onChange("description", e.target.value)} />
      </div>

      {/* Fragrance Notes */}
      <div>
        <label className={labelClass}>Fragrance Notes</label>
        <div className="space-y-2">
          <input className={inputClass} placeholder="Top Notes — e.g., Bergamot, Citrus" value={form.topNotes} onChange={(e) => onChange("topNotes", e.target.value)} />
          <input className={inputClass} placeholder="Middle Notes — e.g., Rose, Jasmine" value={form.middleNotes} onChange={(e) => onChange("middleNotes", e.target.value)} />
          <input className={inputClass} placeholder="Bottom Notes — e.g., Sandalwood, Musk" value={form.bottomNotes} onChange={(e) => onChange("bottomNotes", e.target.value)} />
        </div>
      </div>

      {/* Status */}
      <div>
        <label className={labelClass}>Status</label>
        <select className={inputClass} value={form.status} onChange={(e) => onChange("status", e.target.value as "active" | "inactive")}>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button onClick={onCancel} className="flex-1 px-4 py-2.5 rounded-full border border-gray-200 text-sm font-medium text-neutral-600 hover:bg-gray-50 transition-colors">
          Batal
        </button>
        <button onClick={onSubmit} className="flex-1 px-4 py-2.5 rounded-full bg-primary-400 text-white text-sm font-medium hover:bg-primary-300 transition-colors">
          {submitLabel}
        </button>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────
type ModalMode = "create" | "edit" | null;

export default function AdminProductsPage() {
  const [products, setProducts] = useState<AdminProduct[]>(INITIAL_PRODUCTS);
  const [search, setSearch] = useState("");
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  const [form, setForm] = useState<Omit<AdminProduct, "id">>(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState<AdminProduct | null>(null);

  const filtered = useMemo(
    () => products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
    ),
    [products, search]
  );

  const handleFieldChange = (field: keyof Omit<AdminProduct, "id">, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setEditingProduct(null);
    setModalMode("create");
  };

  const openEdit = (product: AdminProduct) => {
    const { id, ...rest } = product;
    setForm(rest);
    setEditingProduct(product);
    setModalMode("edit");
  };

  const handleSubmit = () => {
    if (!form.name.trim()) return;
    if (modalMode === "create") {
      const newProduct: AdminProduct = { ...form, id: `prod-${Date.now()}` };
      setProducts((prev) => [newProduct, ...prev]);
    } else if (modalMode === "edit" && editingProduct) {
      setProducts((prev) => prev.map((p) => p.id === editingProduct.id ? { ...form, id: editingProduct.id } : p));
    }
    setModalMode(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setProducts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <AdminBreadcrumb items={[{ label: "Dashboard", to: "/admin" }, { label: "Produk" }]} />
          <h1 className="text-xl font-semibold text-neutral-900 mt-1">Manajemen Produk</h1>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary-400 text-white text-sm font-medium hover:bg-primary-300 transition-colors"
        >
          <Plus size={16} />
          Tambah Produk
        </button>
      </div>

      {/* Table card */}
      <div className="bg-white rounded-xl border border-gray-100">
        {/* Search bar */}
        <div className="px-5 py-4 border-b border-gray-100">
          <div className="relative max-w-sm">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Cari produk..."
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
              <col style={{ width: "28%" }} />
              <col style={{ width: "14%" }} />
              <col style={{ width: "14%" }} />
              <col style={{ width: "14%" }} />
              <col style={{ width: "14%" }} />
              <col style={{ width: "16%" }} />
            </colgroup>
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/60">
                {["Produk", "Kategori", "Stok", "Harga", "Status", "Aksi"].map((h) => (
                  <th key={h} className="text-left py-3 px-4 text-xs font-medium text-neutral-400 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-sm text-neutral-400">
                    Tidak ada produk ditemukan.
                  </td>
                </tr>
              ) : (
                filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50/60 transition-colors">
                    {/* Product name + image */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-gray-100 flex-shrink-0 overflow-hidden">
                          {p.image ? (
                            <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-neutral-300 text-xs">?</div>
                          )}
                        </div>
                        <span className="font-medium text-neutral-800 truncate">{p.name}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-neutral-600 truncate">{p.category}</td>
                    <td className="py-3.5 px-4">
                      <span className={p.stock === 0 ? "text-red-500 font-medium" : "text-neutral-600"}>
                        {p.stock} unit
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-neutral-700 font-medium">${p.price}</td>
                    <td className="py-3.5 px-4">
                      <AdminStatusBadge status={p.status} />
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => openEdit(p)}
                          className="p-1.5 rounded-lg text-neutral-400 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                          aria-label={`Edit ${p.name}`}
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(p)}
                          className="p-1.5 rounded-lg text-neutral-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                          aria-label={`Hapus ${p.name}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Table footer */}
        <div className="px-5 py-3 border-t border-gray-100">
          <p className="text-xs text-neutral-400">
            Menampilkan {filtered.length} dari {products.length} produk
          </p>
        </div>
      </div>

      {/* Create / Edit Modal */}
      <AdminModal
        open={modalMode !== null}
        onClose={() => setModalMode(null)}
        title={modalMode === "create" ? "Tambah Produk" : "Edit Produk"}
        size="lg"
      >
        <ProductForm
          form={form}
          onChange={handleFieldChange}
          onSubmit={handleSubmit}
          onCancel={() => setModalMode(null)}
          submitLabel={modalMode === "create" ? "Simpan Produk" : "Simpan Perubahan"}
        />
      </AdminModal>

      {/* Delete Confirm */}
      <AdminConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Hapus produk ini?"
        description={`Produk "${deleteTarget?.name}" akan dihapus permanen dan tidak bisa dikembalikan.`}
        confirmLabel="Hapus Produk"
      />
    </div>
  );
}