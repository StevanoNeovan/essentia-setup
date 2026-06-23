import { useState, useMemo } from "react";
import { Plus, Search, Pencil, Trash2, Eye } from "lucide-react";
import AdminBreadcrumb from "@/components/layout/AdminBreadcrumb";
import AdminModal from "@/components/ui/admin/AdminModal";
import AdminConfirmDialog from "@/components/ui/admin/AdminConfirmDialog";
import AdminStatusBadge from "@/components/ui/admin/AdminStatusBadge";
import rawData from "@/data/adminMockData.json";
import type { AdminArticle } from "@/types/admin";

const INITIAL_ARTICLES = rawData.articles as AdminArticle[];

const EMPTY_FORM: Omit<AdminArticle, "id"> = {
  title: "",
  slug: "",
  category: "",
  author: "Admin User",
  date: new Date().toISOString().split("T")[0],
  status: "draft",
  image: null,
  excerpt: "",
};

const ARTICLE_CATEGORIES = ["Brand Story", "Education", "Lifestyle", "Tips", "News"];

// ─── Slug generator ───────────────────────────────────────────
function toSlug(str: string) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

// ─── Article Form ─────────────────────────────────────────────
interface ArticleFormProps {
  form: Omit<AdminArticle, "id">;
  onChange: (field: keyof Omit<AdminArticle, "id">, value: string) => void;
  onSubmit: () => void;
  onCancel: () => void;
  submitLabel: string;
}

function ArticleForm({ form, onChange, onSubmit, onCancel, submitLabel }: ArticleFormProps) {
  const inputClass = "w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent placeholder:text-neutral-300";
  const labelClass = "block text-xs font-medium text-neutral-500 mb-1";

  return (
    <div className="space-y-4">
      {/* Title */}
      <div>
        <label className={labelClass}>Article Title <span className="text-red-400">*</span></label>
        <input
          className={inputClass}
          placeholder="e.g., The Art of Choosing Your Signature Scent"
          value={form.title}
          onChange={(e) => {
            onChange("title", e.target.value);
            onChange("slug", toSlug(e.target.value));
          }}
        />
      </div>

      {/* Slug */}
      <div>
        <label className={labelClass}>Slug</label>
        <input
          className={`${inputClass} bg-gray-50 text-neutral-400`}
          value={form.slug}
          onChange={(e) => onChange("slug", e.target.value)}
          placeholder="auto-generated from title, but you can edit it"
        />
        <p className="text-xs text-neutral-400 mt-1">
          Auto-generated from title, but you can edit it.
        </p>
      </div>

      {/* Category */}
      <div>
        <label className={labelClass}>Category</label>
        <select
          className={inputClass}
          value={form.category}
          onChange={(e) => onChange("category", e.target.value)}
        >
          <option value="">Pilih kategori</option>
          {ARTICLE_CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Featured Image */}
      <div>
        <label className={labelClass}>Featured Image</label>
        <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center gap-2 text-center cursor-pointer hover:border-primary-300 hover:bg-primary-50/30 transition-colors">
          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
            <Eye size={18} className="text-neutral-400" />
          </div>
          <p className="text-sm text-neutral-400">
            Click to upload, drag and drop
          </p>
          <p className="text-xs text-neutral-300">PNG, JPG up to 5MB</p>
        </div>
        <p className="text-xs text-neutral-400 mt-1">
          This image will appear at the top of your article.
        </p>
      </div>

      {/* Excerpt */}
      <div>
        <label className={labelClass}>Excerpt / Content</label>
        <textarea
          className={`${inputClass} resize-none`}
          rows={4}
          placeholder="Write a short excerpt or the full article content..."
          value={form.excerpt}
          onChange={(e) => onChange("excerpt", e.target.value)}
        />
      </div>

      {/* Status */}
      <div>
        <label className={labelClass}>Status</label>
        <select
          className={inputClass}
          value={form.status}
          onChange={(e) => onChange("status", e.target.value as "published" | "draft")}
        >
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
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
          className="flex-1 px-4 py-2.5 rounded-full bg-primary-400 text-white text-sm font-medium hover:bg-primary-300 transition-colors"
        >
          {submitLabel}
        </button>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────
type ModalMode = "create" | "edit" | null;

export default function AdminArticlesPage() {
  const [articles, setArticles] = useState<AdminArticle[]>(INITIAL_ARTICLES);
  const [search, setSearch] = useState("");
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [editingArticle, setEditingArticle] = useState<AdminArticle | null>(null);
  const [form, setForm] = useState<Omit<AdminArticle, "id">>(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState<AdminArticle | null>(null);

  const filtered = useMemo(
    () =>
      articles.filter(
        (a) =>
          a.title.toLowerCase().includes(search.toLowerCase()) ||
          a.category.toLowerCase().includes(search.toLowerCase())
      ),
    [articles, search]
  );

  const handleFieldChange = (field: keyof Omit<AdminArticle, "id">, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const openCreate = () => {
    setForm({ ...EMPTY_FORM, date: new Date().toISOString().split("T")[0] });
    setEditingArticle(null);
    setModalMode("create");
  };

  const openEdit = (article: AdminArticle) => {
    const { id, ...rest } = article;
    setForm(rest);
    setEditingArticle(article);
    setModalMode("edit");
  };

  const handleSubmit = () => {
    if (!form.title.trim()) return;
    if (modalMode === "create") {
      setArticles((prev) => [{ ...form, id: `art-${Date.now()}` }, ...prev]);
    } else if (editingArticle) {
      setArticles((prev) =>
        prev.map((a) => (a.id === editingArticle.id ? { ...form, id: editingArticle.id } : a))
      );
    }
    setModalMode(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setArticles((prev) => prev.filter((a) => a.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <AdminBreadcrumb items={[{ label: "Dashboard", to: "/admin" }, { label: "Artikel" }]} />
          <h1 className="text-xl font-semibold text-neutral-900 mt-1">Manajemen Artikel Parfum</h1>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary-400 text-white text-sm font-medium hover:bg-primary-300 transition-colors"
        >
          <Plus size={16} />
          Tambah Artikel
        </button>
      </div>

      {/* Article cards grid */}
      <div className="bg-white rounded-xl border border-gray-100">
        {/* Toolbar */}
        <div className="px-5 py-4 border-b border-gray-100">
          <div className="relative max-w-sm">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Cari artikel..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent placeholder:text-neutral-300"
            />
          </div>
        </div>

        {/* Article card list */}
        <div className="divide-y divide-gray-50">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-neutral-400">
              Tidak ada artikel ditemukan.
            </div>
          ) : (
            filtered.map((article) => (
              <div
                key={article.id}
                className="px-5 py-4 flex items-start gap-4 hover:bg-gray-50/60 transition-colors"
              >
                {/* Thumbnail */}
                <div className="w-16 h-16 rounded-xl bg-gray-100 flex-shrink-0 overflow-hidden">
                  {article.image ? (
                    <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-neutral-300 text-xs">
                      No image
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-medium text-neutral-800 leading-snug line-clamp-2">
                      {article.title}
                    </p>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <AdminStatusBadge status={article.status} />
                      <AdminStatusBadge status={article.status === "published" ? "completed" : "pending"} />
                    </div>
                  </div>
                  <p className="text-xs text-neutral-400 mt-1 line-clamp-1">{article.excerpt}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-neutral-400">{article.category}</span>
                    <span className="text-xs text-neutral-300">·</span>
                    <span className="text-xs text-neutral-400">{article.author}</span>
                    <span className="text-xs text-neutral-300">·</span>
                    <span className="text-xs text-neutral-400">{article.date}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    onClick={() => openEdit(article)}
                    className="p-1.5 rounded-lg text-neutral-400 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                    aria-label={`Edit ${article.title}`}
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    onClick={() => setDeleteTarget(article)}
                    className="p-1.5 rounded-lg text-neutral-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                    aria-label={`Hapus ${article.title}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-gray-100">
          <p className="text-xs text-neutral-400">
            {filtered.length} dari {articles.length} artikel
          </p>
        </div>
      </div>

      {/* Create / Edit Modal */}
      <AdminModal
        open={modalMode !== null}
        onClose={() => setModalMode(null)}
        title={modalMode === "create" ? "Tambah Artikel" : "Edit Artikel"}
        size="md"
      >
        <ArticleForm
          form={form}
          onChange={handleFieldChange}
          onSubmit={handleSubmit}
          onCancel={() => setModalMode(null)}
          submitLabel={modalMode === "create" ? "Simpan Artikel" : "Simpan Perubahan"}
        />
      </AdminModal>

      {/* Delete Confirm */}
      <AdminConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Hapus artikel ini?"
        description={`Artikel "${deleteTarget?.title}" akan dihapus permanen.`}
        confirmLabel="Hapus Artikel"
      />
    </div>
  );
}