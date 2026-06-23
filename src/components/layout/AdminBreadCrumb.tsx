import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface AdminBreadcrumbProps {
  items: BreadcrumbItem[];
}

/**
 * Usage:
 * <AdminBreadcrumb items={[
 *   { label: "Dashboard", to: "/admin" },
 *   { label: "Produk" }
 * ]} />
 */
export default function AdminBreadcrumb({ items }: AdminBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && (
            <ChevronRight size={13} className="text-neutral-300 flex-shrink-0" />
          )}
          {item.to ? (
            <Link
              to={item.to}
              className="text-sm text-neutral-400 hover:text-neutral-700 transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-sm font-medium text-neutral-800">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}