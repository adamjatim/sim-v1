import React, { useEffect } from 'react';
import { LogOut, X, ShieldAlert } from 'lucide-react';

export interface LogoutConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  userName?: string;
  userRole?: string;
  userEmail?: string;
}

export const LogoutConfirmModal: React.FC<LogoutConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  userName = 'Pengguna',
  userRole = 'Anggota',
  userEmail,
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

  const initials = userName
    ? userName
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((n) => n[0])
        .join('')
        .toUpperCase()
    : 'CN';

  return (
    <div
      className="modal modal-open bg-black/50"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="logout-modal-title"
    >
      <div
        className="modal-box max-w-md bg-base-100 border border-base-300 rounded-lg p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-warning/10 border border-warning/20 text-warning flex items-center justify-center shrink-0">
            <LogOut className="w-5 h-5" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h3
                id="logout-modal-title"
                className="text-base font-semibold text-base-content leading-snug"
              >
                Konfirmasi Keluar Akun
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
              Apakah Anda yakin ingin mengakhiri sesi akun ini? Anda harus masuk kembali untuk mengakses modul penugasan.
            </p>
          </div>
        </div>

        <div className="mt-4 p-3.5 rounded-lg bg-base-200 border border-base-300 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary text-primary-content font-semibold text-xs flex items-center justify-center shrink-0">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-semibold text-base-content truncate">
                {userName}
              </span>
              <span className="badge badge-outline badge-sm font-medium">
                {userRole}
              </span>
            </div>
            {userEmail && (
              <p className="text-xs text-base-content/60 truncate font-mono mt-0.5">
                {userEmail}
              </p>
            )}
          </div>
        </div>

        <div className="alert alert-warning mt-3.5 py-2.5 px-3 text-xs rounded-lg">
          <ShieldAlert className="w-4 h-4 shrink-0" />
          <span>Pastikan seluruh formulir atau draf laporan telah tersimpan sebelum keluar.</span>
        </div>

        <div className="modal-action mt-6 pt-4 border-t border-base-300 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-ghost btn-sm"
          >
            Batal & Tetap di Sini
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="btn btn-error btn-sm"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Ya, Keluar Akun</span>
          </button>
        </div>
      </div>
    </div>
  );
};
