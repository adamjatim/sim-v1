import React, { useEffect } from 'react';
import { Trash2, AlertTriangle, X, RefreshCw } from 'lucide-react';

export interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
  itemName?: string;
  itemType?: string;
  confirmButtonText?: string;
  cancelButtonText?: string;
  variant?: 'danger' | 'warning';
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Konfirmasi Hapus Data',
  message = 'Apakah Anda yakin ingin menghapus data ini? Tindakan ini tidak dapat dibatalkan.',
  itemName,
  itemType,
  confirmButtonText = 'Ya, Hapus Data',
  cancelButtonText = 'Batal',
  variant = 'danger',
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isDanger = variant === 'danger';

  return (
    <div
      className="modal modal-open bg-black/50"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="modal-box max-w-md bg-base-100 border border-base-300 rounded-lg p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3.5">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${
              isDanger
                ? 'bg-error/10 text-error border-error/20'
                : 'bg-warning/10 text-warning border-warning/20'
            }`}
          >
            {isDanger ? (
              <Trash2 className="w-5 h-5" />
            ) : (
              <AlertTriangle className="w-5 h-5" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-base font-semibold text-base-content leading-snug">
                {title}
              </h3>
              <button
                type="button"
                onClick={onClose}
                className="btn btn-ghost btn-xs btn-square text-base-content/50"
                aria-label="Tutup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-1.5 text-sm text-base-content/70 leading-relaxed">
              {message}
            </p>
          </div>
        </div>

        {(itemName || itemType) && (
          <div className="mt-4 p-3 rounded-lg bg-base-200 border border-base-300">
            {itemType && (
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-base-content/50 mb-0.5">
                {itemType}
              </span>
            )}
            {itemName && (
              <span className="block text-sm font-semibold text-base-content break-words">
                "{itemName}"
              </span>
            )}
          </div>
        )}

        <div className="modal-action mt-6 pt-4 border-t border-base-300 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-ghost btn-sm"
          >
            {cancelButtonText}
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`btn btn-sm ${isDanger ? 'btn-error' : 'btn-warning'}`}
          >
            {isDanger ? (
              <Trash2 className="w-3.5 h-3.5" />
            ) : (
              <RefreshCw className="w-3.5 h-3.5" />
            )}
            {confirmButtonText}
          </button>
        </div>
      </div>
    </div>
  );
};
