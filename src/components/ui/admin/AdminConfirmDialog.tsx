import { AlertTriangle } from "lucide-react";
import AdminModal from "./AdminModal";

interface AdminConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
  confirmLabel?: string;
  isDestructive?: boolean;
}

export default function AdminConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = "Apakah kamu yakin?",
  description = "Tindakan ini tidak bisa dibatalkan.",
  confirmLabel = "Hapus",
  isDestructive = true,
}: AdminConfirmDialogProps) {
  return (
    <AdminModal open={open} onClose={onClose} title={title} size="md">
      <div className="flex flex-col items-center text-center gap-4 py-2">
        <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
          <AlertTriangle size={22} className="text-red-500" />
        </div>
        <p className="text-sm text-neutral-600 max-w-xs">{description}</p>
        <div className="flex gap-3 w-full mt-2">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-full border border-gray-200 text-sm font-medium text-neutral-600 hover:bg-gray-50 transition-colors"
          >
            Batal
          </button>
          <button
            onClick={() => { onConfirm(); onClose(); }}
            className={[
              "flex-1 px-4 py-2.5 rounded-full text-sm font-medium transition-colors",
              isDestructive
                ? "bg-red-500 text-white hover:bg-red-600"
                : "bg-primary-400 text-white hover:bg-primary-300",
            ].join(" ")}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </AdminModal>
  );
}