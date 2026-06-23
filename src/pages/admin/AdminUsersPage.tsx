import { useState, useMemo } from "react";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import AdminBreadcrumb from "@/components/layout/AdminBreadcrumb";
import AdminModal from "@/components/ui/admin/AdminModal";
import AdminConfirmDialog from "@/components/ui/admin/AdminConfirmDialog";
import AdminStatusBadge from "@/components/ui/admin/AdminStatusBadge";
import rawData from "@/data/adminMockData.json";
import type { AdminUser, UserRole, UserStatus } from "@/types/admin";

const INITIAL_USERS = rawData.users as AdminUser[];

const EMPTY_FORM: Omit<AdminUser, "id" | "createdAt"> & { password: string; confirmPassword: string } = {
  name: "",
  email: "",
  role: "user",
  status: "active",
  password: "",
  confirmPassword: "",
};

// ─── User Form ────────────────────────────────────────────────
interface UserFormData extends Omit<AdminUser, "id" | "createdAt"> {
  password: string;
  confirmPassword: string;
}

interface UserFormProps {
  form: UserFormData;
  onChange: (field: keyof UserFormData, value: string) => void;
  onSubmit: () => void;
  onCancel: () => void;
  submitLabel: string;
  isEdit: boolean;
}

function UserForm({ form, onChange, onSubmit, onCancel, submitLabel, isEdit }: UserFormProps) {
  const inputClass =
    "w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-neutral-800 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent placeholder:text-neutral-300";
  const labelClass = "block text-xs font-medium text-neutral-500 mb-1";

  return (
    <div className="space-y-4">
      {/* Full Name */}
      <div>
        <label className={labelClass}>Full Name <span className="text-red-400">*</span></label>
        <input
          className={inputClass}
          placeholder="e.g., John Doe"
          value={form.name}
          onChange={(e) => onChange("name", e.target.value)}
        />
      </div>

      {/* Email */}
      <div>
        <label className={labelClass}>Email Address <span className="text-red-400">*</span></label>
        <input
          className={inputClass}
          type="email"
          placeholder="john@example.com"
          value={form.email}
          onChange={(e) => onChange("email", e.target.value)}
        />
        <p className="text-xs text-neutral-400 mt-1">
          User will receive notifications at this email.
        </p>
      </div>

      {/* Role */}
      <div>
        <label className={labelClass}>Role</label>
        <select
          className={inputClass}
          value={form.role}
          onChange={(e) => onChange("role", e.target.value as UserRole)}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {/* Password fields — only shown on create */}
      {!isEdit && (
        <>
          <div>
            <label className={labelClass}>Password <span className="text-red-400">*</span></label>
            <input
              className={inputClass}
              type="password"
              placeholder="Min. 8 characters"
              value={form.password}
              onChange={(e) => onChange("password", e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Confirm Password <span className="text-red-400">*</span></label>
            <input
              className={inputClass}
              type="password"
              placeholder="Re-enter password"
              value={form.confirmPassword}
              onChange={(e) => onChange("confirmPassword", e.target.value)}
            />
          </div>
        </>
      )}

      {/* Account Status — toggle-style */}
      <div>
        <label className={labelClass}>Account Status</label>
        <div className="flex items-center justify-between px-3 py-2.5 rounded-lg border border-gray-200">
          <div>
            <p className="text-sm text-neutral-700 font-medium">
              {form.status === "active" ? "Active" : "Inactive"}
            </p>
            <p className="text-xs text-neutral-400">
              {form.status === "active"
                ? "Active — Can access the system"
                : "Inactive — Cannot login or transact"}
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

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>(INITIAL_USERS);
  const [search, setSearch] = useState("");
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);
  const [form, setForm] = useState<UserFormData>(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState<AdminUser | null>(null);

  const filtered = useMemo(
    () =>
      users.filter(
        (u) =>
          u.name.toLowerCase().includes(search.toLowerCase()) ||
          u.email.toLowerCase().includes(search.toLowerCase())
      ),
    [users, search]
  );

  const handleFieldChange = (field: keyof UserFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setEditingUser(null);
    setModalMode("create");
  };

  const openEdit = (user: AdminUser) => {
    setForm({
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      password: "",
      confirmPassword: "",
    });
    setEditingUser(user);
    setModalMode("edit");
  };

  const handleSubmit = () => {
    if (!form.name.trim() || !form.email.trim()) return;
    const today = new Date().toISOString().split("T")[0];

    if (modalMode === "create") {
      const newUser: AdminUser = {
        id: `usr-${Date.now()}`,
        name: form.name,
        email: form.email,
        role: form.role,
        status: form.status,
        createdAt: today,
      };
      setUsers((prev) => [newUser, ...prev]);
    } else if (editingUser) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editingUser.id
            ? { ...u, name: form.name, email: form.email, role: form.role, status: form.status }
            : u
        )
      );
    }
    setModalMode(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setUsers((prev) => prev.filter((u) => u.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  // Avatar initials
  const getInitials = (name: string) =>
    name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <AdminBreadcrumb items={[{ label: "Dashboard", to: "/admin" }, { label: "User" }]} />
          <h1 className="text-xl font-semibold text-neutral-900 mt-1">Manajemen User</h1>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary-400 text-white text-sm font-medium hover:bg-primary-300 transition-colors"
        >
          <Plus size={16} />
          Tambah User
        </button>
      </div>

      {/* Table card */}
      <div className="bg-white rounded-xl border border-gray-100">
        {/* Search */}
        <div className="px-5 py-4 border-b border-gray-100">
          <div className="relative max-w-sm">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Cari nama atau email..."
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
              <col style={{ width: "26%" }} />
              <col style={{ width: "28%" }} />
              <col style={{ width: "14%" }} />
              <col style={{ width: "14%" }} />
              <col style={{ width: "18%" }} />
            </colgroup>
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/60">
                {["Nama", "Email", "Role", "Status", "Aksi"].map((h) => (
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
                  <td colSpan={5} className="py-10 text-center text-sm text-neutral-400">
                    Tidak ada user ditemukan.
                  </td>
                </tr>
              ) : (
                filtered.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50/60 transition-colors">
                    {/* Name + avatar */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary-800 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-medium text-white">
                            {getInitials(user.name)}
                          </span>
                        </div>
                        <span className="font-medium text-neutral-800 truncate">{user.name}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-neutral-500 truncate">{user.email}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={[
                          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
                          user.role === "admin"
                            ? "bg-primary-100 text-primary-700"
                            : "bg-gray-100 text-gray-600",
                        ].join(" ")}
                      >
                        {user.role === "admin" ? "Admin" : "User"}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <AdminStatusBadge status={user.status} />
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => openEdit(user)}
                          className="p-1.5 rounded-lg text-neutral-400 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                          aria-label={`Edit ${user.name}`}
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(user)}
                          className="p-1.5 rounded-lg text-neutral-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                          aria-label={`Hapus ${user.name}`}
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

        {/* Footer */}
        <div className="px-5 py-3 border-t border-gray-100">
          <p className="text-xs text-neutral-400">
            Menampilkan {filtered.length} dari {users.length} user
          </p>
        </div>
      </div>

      {/* Create / Edit Modal */}
      <AdminModal
        open={modalMode !== null}
        onClose={() => setModalMode(null)}
        title={modalMode === "create" ? "Tambah User" : "Edit User"}
        size="md"
      >
        <UserForm
          form={form}
          onChange={handleFieldChange}
          onSubmit={handleSubmit}
          onCancel={() => setModalMode(null)}
          submitLabel={modalMode === "create" ? "Tambah User" : "Simpan Perubahan"}
          isEdit={modalMode === "edit"}
        />
      </AdminModal>

      {/* Delete Confirm */}
      <AdminConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Hapus user ini?"
        description={`Akun "${deleteTarget?.name}" akan dihapus permanen dari sistem.`}
        confirmLabel="Hapus User"
      />
    </div>
  );
}