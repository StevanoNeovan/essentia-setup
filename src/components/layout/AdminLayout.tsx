import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Users,
  Tag,
  ReceiptText,
  Newspaper,
  BarChart2,
  LogOut,
  Bell,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";

interface NavItem {
  label: string;
  icon: React.ElementType;
  to: string;
  end?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard",         icon: LayoutDashboard, to: "/admin",              end: true },
  { label: "Produk",            icon: Package,         to: "/admin/products" },
  { label: "User",              icon: Users,           to: "/admin/users" },
  { label: "Kategori",          icon: Tag,             to: "/admin/categories" },
  { label: "Transaksi",         icon: ReceiptText,     to: "/admin/transactions" },
  { label: "Artikel",           icon: Newspaper,       to: "/admin/articles" },
  { label: "Laporan Penjualan", icon: BarChart2,       to: "/admin/reports" },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    // TODO: clear auth state / token
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-[200] lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar ── */}
      <aside
        className={[
          "fixed top-0 left-0 h-full w-64 z-[300]",
          "bg-white border-r border-gray-100 flex flex-col",
          "transition-transform duration-300 ease-in-out",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0 lg:static lg:z-auto",
        ].join(" ")}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-100 flex-shrink-0">
          <span className="font-display font-light tracking-widest text-xl text-primary-800 italic">
            essentia
          </span>
          <button
            className="lg:hidden text-neutral-500 hover:text-neutral-800"
            onClick={() => setSidebarOpen(false)}
            aria-label="Tutup sidebar"
          >
            <X size={18} />
          </button>
        </div>

        {/* Section label */}
        <div className="px-6 pt-5 pb-2">
          <span className="text-xs font-medium tracking-widest text-neutral-400 uppercase">
            Perfume Admin
          </span>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-3 pb-4 overflow-y-auto">
          <ul className="space-y-0.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    [
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors group",
                      isActive
                        ? "bg-primary-800 text-white"
                        : "text-neutral-600 hover:bg-gray-50 hover:text-neutral-900",
                    ].join(" ")
                  }
                >
                  {({ isActive }) => (
                    <>
                      <item.icon
                        size={18}
                        className={
                          isActive
                            ? "text-white"
                            : "text-neutral-400 group-hover:text-neutral-600"
                        }
                      />
                      <span className="flex-1">{item.label}</span>
                      {isActive && (
                        <ChevronRight size={14} className="opacity-60" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Logout */}
        <div className="px-3 pb-4 border-t border-gray-100 pt-3 flex-shrink-0">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-neutral-500 hover:bg-red-50 hover:text-red-600 transition-colors group"
          >
            <LogOut
              size={18}
              className="text-neutral-400 group-hover:text-red-500"
            />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* ── Main area ── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 flex-shrink-0 sticky top-0 z-50">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden text-neutral-500 hover:text-neutral-800"
              onClick={() => setSidebarOpen(true)}
              aria-label="Buka sidebar"
            >
              <Menu size={20} />
            </button>
            {/* Page breadcrumb rendered by each page */}
            <div id="admin-breadcrumb" />
          </div>

          <div className="flex items-center gap-3">
            {/* Notification bell */}
            <button className="relative p-2 rounded-lg text-neutral-500 hover:bg-gray-50 hover:text-neutral-800 transition-colors">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-10 rounded-full" />
            </button>

            {/* Admin avatar */}
            <div className="flex items-center gap-2.5 pl-3 border-l border-gray-100">
              <div className="w-8 h-8 rounded-full bg-primary-800 flex items-center justify-center">
                <span className="text-xs font-medium text-white">AU</span>
              </div>
              <div className="hidden sm:block leading-none">
                <p className="text-sm font-medium text-neutral-800">Admin User</p>
                <p className="text-xs text-neutral-400">Administrator</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page content via Outlet */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}