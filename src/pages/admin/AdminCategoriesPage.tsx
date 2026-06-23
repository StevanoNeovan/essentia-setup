import { useState, useMemo } from "react";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import AdminBreadcrumb from "@/components/layout/AdminBreadcrumb";
import AdminModal from "@/components/ui/admin/AdminModal";
import AdminConfirmDialog from "@/components/ui/admin/AdminConfirmDialog";
import rawData from "@/data/adminMockData.json";
import type { AdminCategory } from "@/types/admin";

const INITIAL_CATEGORIES = rawData.categories as AdminCategory[];

const EMPTY_FORM: Omit<AdminCategory, "id" | "productCount"> = {
  name: "",
  shortDescription: "",
  status: "active",
};

// ─── Category Form ────────────────────────────────────────────
interface CategoryFormProps {
  form: Omit<AdminCategory, "id" | "productCount">;
  onChange: (field: keyof Omit<AdminCategory, "id" | "productCount">, value: string) => void;
  onSubmit: () => void;
  onCancel: () => void;
  submitLabel: string;
  isDuplicate: boolean;
}

function CategoryForm({ form, onChange, onSubmit, onCancel, submitLabel, isDuplicate }: CategoryFormProps) {
  const inputClass =
    "w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent placeholder:text-neutral-300";
  const labelClass = "block text-xs font-medium text-neutral-500 mb-1";

  return (
    <div className="space-y-4">
      {/* Category Name */}
      <div>
        <label className={labelClass}>Category Name <span className="text-red-400">*</span></label>
        <input
          className={[inputClass, isDuplicate ? "border-red-300 focus:ring-red-200" : ""].join(" ")}
          placeholder="e.g., Floral Fragrance"
          value={form.name}
          onChange={(e) => onChange("name", e.target.value)}
        />
        {isDuplicate && (
          <p className="text-xs text-red-500 mt-1">Nama kategori sudah ada.</p>
        )}
      </div>

      {/* Short Description */}
      <div>
        <label className={labelClass}>Short Description</label>
        <textarea
          className={`${inputClass} resize-none`}
          rows={2}
          placeholder="Optional description of this category..."
          value={form.shortDescription ?? ""}
          onChange={(e) => onChange("shortDescription", e.target.value)}
        />
        <p className="text-xs text-neutral-400 mt-1">
          This will be displayed on the category page.
        </p>
      </div>

      {/* Status toggle */}
      <div>
        <label className={labelClass}>Status</label>
        <div className="flex items-center justify-between px-3 py-2.5 rounded-lg border border-gray-200">
          <div>
            <p className="text-sm text-neutral-700 font-medium">
              {form.status === "active" ? "Active" : "Inactive"}
            </p>
            <p className="text-xs text-neutral-400">
              Active — Visible in navigation
            </p>
          </div>
          <button
            type="button"
            onClick={() => onChange("status", form.status === "active" ? "inactive" : "active")}
            className={[
              "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none",
              form.status === "active" ? "bg-primary-400" : "bg-gray-200",
            ].join(" ")}
            aria-checked={form.status === "active"}
            role="switch"
          >
            <span
              className={[
                "inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform",
                form.status === "active" ? "translate-x-6" : "translate-x-1",
              ].join(" ")}
            />
          </button>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          onClick={onCancel}
          className="flex-1 px-4 py-2.5 rounded-full border border-gray-200 text-sm font-medium text-neutral-600 hover:bg-gray-50 transition-colors"
        >
          Batal
        </button>
        <button
          onClick={onSubmit}
          disabled={isDuplicate}
          className="flex-1 px-4 py-2.5 rounded-full bg-primary-400 text-white text-sm font-medium hover:bg-primary-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitLabel}
        </button>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────
type ModalMode = "create" | "edit" | null;

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<AdminCategory[]>(INITIAL_CATEGORIES);
  const [search, setSearch] = useState("");
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [editingCat, setEditingCat] = useState<AdminCategory | null>(null);
  const [form, setForm] = useState<Omit<AdminCategory, "id" | "productCount">>(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState<AdminCategory | null>(null);

  const filtered = useMemo(
    () =>
      categories.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
      ),
    [categories, search]
  );

  // Check duplicate name (case-insensitive), excluding current edited category
  const isDuplicate = useMemo(() => {
    if (!form.name.trim()) return false;
    return categories.some(
      (c) =>
        c.name.toLowerCase() === form.name.toLowerCase() &&
        c.id !== editingCat?.id
    );
  }, [form.name, categories, editingCat]);

  const handleFieldChange = (
    field: keyof Omit<AdminCategory, "id" | "productCount">,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setEditingCat(null);
    setModalMode("create");
  };

  const openEdit = (cat: AdminCategory) => {
    setForm({ name: cat.name, shortDescription: cat.shortDescription ?? "", status: cat.status });
    setEditingCat(cat);
    setModalMode("edit");
  };

  const handleSubmit = () => {
    if (!form.name.trim() || isDuplicate) return;
    if (modalMode === "create") {
      setCategories((prev) => [
        ...prev,
        { ...form, id: `cat-${Date.now()}`, productCount: 0 },
      ]);
    } else if (editingCat) {
      setCategories((prev) =>
        prev.map((c) =>
          c.id === editingCat.id ? { ...c, ...form } : c
        )
      );
    }
    setModalMode(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setCategories((prev) => prev.filter((c) => c.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <AdminBreadcrumb items={[{ label: "Dashboard", to: "/admin" }, { label: "Kategori" }]} />
          <h1 className="text-xl font-semibold text-neutral-900 mt-1">Manajemen Kategori Parfum</h1>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary-400 text-white text-sm font-medium hover:bg-primary-300 transition-colors"
        >
          <Plus size={16} />
          Tambah Kategori
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
        <input
          type="text"
          placeholder="Cari kategori..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent placeholder:text-neutral-300"
        />
      </div>

      {/* Category grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.length === 0 ? (
          <div className="col-span-full py-10 text-center text-sm text-neutral-400">
            Tidak ada kategori ditemukan.
          </div>
        ) : (
          filtered.map((cat) => (
            <div
              key={cat.id}
              className="bg-white rounded-xl border border-gray-100 p-5 flex flex-col gap-3"
            >
              {/* Top row */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-neutral-800">{cat.name}</p>
                  {cat.shortDescription && (
                    <p className="text-xs text-neutral-400 mt-0.5 line-clamp-2">
                      {cat.shortDescription}
                    </p>
                  )}
                </div>
                <span
                  className={[
                    "inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium flex-shrink-0",
                    cat.status === "active"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-500",
                  ].join(" ")}
                >
                  {cat.status === "active" ? "Active" : "Inactive"}
                </span>
              </div>

              {/* Product count */}
              <p className="text-sm text-neutral-500">
                <span className="font-medium text-neutral-800">{cat.productCount}</span> produk
              </p>

              {/* Actions */}
              <div className="flex items-center gap-2 pt-1 border-t border-gray-100">
                <button
                  onClick={() => openEdit(cat)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-primary-600 hover:bg-primary-50 transition-colors"
                >
                  <Pencil size={13} /> Edit
                </button>
                <button
                  onClick={() => setDeleteTarget(cat)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-red-500 hover:bg-red-50 transition-colors"
                  disabled={cat.productCount > 0}
                  title={cat.productCount > 0 ? "Tidak bisa dihapus — masih ada produk di kategori ini" : undefined}
                >
                  <Trash2 size={13} /> Hapus
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Create / Edit Modal */}
      <AdminModal
        open={modalMode !== null}
        onClose={() => setModalMode(null)}
        title={modalMode === "create" ? "Tambah Kategori" : "Edit Kategori"}
        size="md"
      >
        <CategoryForm
          form={form}
          onChange={handleFieldChange}
          onSubmit={handleSubmit}
          onCancel={() => setModalMode(null)}
          submitLabel={modalMode === "create" ? "Simpan Kategori" : "Simpan Perubahan"}
          isDuplicate={isDuplicate}
        />
      </AdminModal>

      {/* Delete Confirm */}
      <AdminConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Hapus kategori ini?"
        description={`Kategori "${deleteTarget?.name}" akan dihapus permanen.`}
        confirmLabel="Hapus Kategori"
      />
    </div>
  );
}