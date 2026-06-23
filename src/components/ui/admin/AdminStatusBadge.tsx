import type { TransactionStatus, ProductStatus, UserStatus, ArticleStatus } from "@/types/admin";

type AnyStatus = TransactionStatus | ProductStatus | UserStatus | ArticleStatus;

interface AdminStatusBadgeProps {
  status: AnyStatus;
}

const STATUS_CONFIG: Record<
  AnyStatus,
  { label: string; className: string }
> = {
  // Transaction
  completed:  { label: "Completed",  className: "bg-green-100 text-green-700" },
  pending:    { label: "Pending",    className: "bg-yellow-100 text-yellow-700" },
  cancelled:  { label: "Cancelled",  className: "bg-red-100 text-red-600" },
  shipped:    { label: "Shipped",    className: "bg-primary-100 text-primary-600" },
  processed:  { label: "Processed",  className: "bg-secondary-100 text-secondary-600" },
  // Product / User
  active:     { label: "Active",     className: "bg-green-100 text-green-700" },
  inactive:   { label: "Inactive",   className: "bg-gray-100 text-gray-500" },
  // Article
  published:  { label: "Published",  className: "bg-primary-100 text-primary-600" },
  draft:      { label: "Draft",      className: "bg-gray-100 text-gray-500" },
};

export default function AdminStatusBadge({ status }: AdminStatusBadgeProps) {
  const config = STATUS_CONFIG[status] ?? {
    label: status,
    className: "bg-gray-100 text-gray-500",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}
    >
      {config.label}
    </span>
  );
}