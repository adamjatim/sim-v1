import React, { useState } from 'react';
import { User, Penugasan, Kegiatan, Role } from '../types';
import {
  Users,
  Plus,
  Edit2,
  Trash2,
  Calendar,
  FileText,
  CheckCircle2,
  Eye,
  ShieldCheck,
  Clock,
  AlertTriangle,
  X,
  ChevronRight,
  Send,
  ArrowLeft,
  AlertCircle,
  Phone,
  Mail,
  Search,
  Star,
  Check
} from 'lucide-react';
import { DeleteConfirmModal } from './DeleteConfirmModal';

// ============================================================================
// 1. DASHBOARD SDM (4 Kartu Statistik + Tabel Kegiatan Butuh Plotting 5 Data)
// ============================================================================
interface SdmDashboardProps {
  users: User[];
  penugasanList: Penugasan[];
  kegiatanList: Kegiatan[];
  onNavigateToScreen: (screenId: string) => void;
}

export function SdmDashboard({
  users,
  penugasanList,
  kegiatanList,
  onNavigateToScreen
}: SdmDashboardProps) {
  const talents = users.filter((u) => u.peran === 'Talent');
  const activeAssignments = penugasanList.filter((p) => p.status === 'Dikonfirmasi').length;
  const waitingConfirmations = penugasanList.filter((p) => p.status === 'Menunggu Konfirmasi').length;
  const reportsPendingValidation = penugasanList.filter((p) => p.laporanStatus === 'Menunggu Validasi').length;

  const butuhPlotting = kegiatanList.slice(0, 5);

  return (
    <div className="space-y-6 font-sans">
      <div className="border-b border-base-300 pb-4">
        <h2 className="text-2xl font-bold tracking-tight text-base-content">Dashboard SDM (Diklat)</h2>
        <p className="text-xs text-base-content/60 mt-1">
          Pemantauan ketersediaan duta wisata, penugasan aktif, dan antrean validasi laporan.
        </p>
      </div>

      {/* 4 Kartu Statistik */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigateToScreen('SDM_TALENT_LIST')}
          className="card bg-base-100 border border-base-300 rounded-lg p-5 hover:border-primary transition-colors text-left cursor-pointer"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="text-xs text-base-content/60 font-semibold uppercase tracking-wider block">
                Total Talent
              </span>
              <span className="text-2xl font-bold text-primary font-mono tabular-nums block">
                {talents.length || 15} Orang
              </span>
              <p className="text-[11px] text-base-content/50">Angkatan 2021 &mdash; 2025</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateToScreen('SDM_PENUGASAN_MGMT')}
          className="card bg-base-100 border border-base-300 rounded-lg p-5 hover:border-primary transition-colors text-left cursor-pointer"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="text-xs text-base-content/60 font-semibold uppercase tracking-wider block">
                Penugasan Aktif
              </span>
              <span className="text-2xl font-bold text-success font-mono tabular-nums block">
                {activeAssignments || 8} Tugas
              </span>
              <p className="text-[11px] text-base-content/50">Terkonfirmasi di Lapangan</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-success/10 text-success flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateToScreen('SDM_PENUGASAN_MGMT')}
          className="card bg-base-100 border border-base-300 rounded-lg p-5 hover:border-primary transition-colors text-left cursor-pointer"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="text-xs text-base-content/60 font-semibold uppercase tracking-wider block">
                Menunggu Konfirmasi
              </span>
              <span className="text-2xl font-bold text-warning font-mono tabular-nums block">
                {waitingConfirmations || 3} Tugas
              </span>
              <p className="text-[11px] text-base-content/50">Belum Direspons Talent</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-warning/10 text-warning flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateToScreen('SDM_VALIDATION_MGMT')}
          className="card bg-base-100 border border-base-300 rounded-lg p-5 hover:border-primary transition-colors text-left cursor-pointer"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="text-xs text-base-content/60 font-semibold uppercase tracking-wider block">
                Laporan Masuk
              </span>
              <span className="text-2xl font-bold text-info font-mono tabular-nums block">
                {reportsPendingValidation || 8} LPJ
              </span>
              <p className="text-[11px] text-base-content/50">Siap Ditinjau & Divalidasi</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-info/10 text-info flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
        </button>
      </div>

      {/* Tabel "Kegiatan Butuh Plotting" (5 Data) */}
      <div className="card bg-base-100 border border-base-300 rounded-lg overflow-hidden">
        <div className="p-4 border-b border-base-300 flex items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-sm text-base-content">Kegiatan Butuh Plotting Talent</h3>
            <p className="text-xs text-base-content/60">
              5 agenda penting mendatang yang memerlukan penugasan Cak & Ning segera.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateToScreen('SDM_PENUGASAN_MGMT')}
            className="btn btn-ghost btn-xs text-primary font-semibold gap-1"
          >
            Buka Penugasan <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="table table-sm w-full text-xs">
            <thead>
              <tr className="bg-base-200 text-base-content/70 uppercase tracking-wider text-[11px] border-b border-base-300">
                <th className="w-12 text-center">No</th>
                <th>Nama Kegiatan</th>
                <th>Tanggal</th>
                <th>Lokasi Tempat</th>
                <th className="text-center">Status</th>
                <th className="text-center">Aksi Plotting</th>
              </tr>
            </thead>
            <tbody>
              {butuhPlotting.map((k, idx) => (
                <tr key={k.id} className="hover:bg-base-200/60 transition-colors border-b border-base-200 last:border-b-0">
                  <td className="text-center font-mono tabular-nums text-base-content/50 font-semibold">{idx + 1}</td>
                  <td className="font-semibold text-base-content max-w-xs">{k.namaKegiatan}</td>
                  <td className="font-mono tabular-nums text-base-content/70 whitespace-nowrap">{k.tanggal}</td>
                  <td className="text-base-content/70">{k.lokasi}</td>
                  <td className="text-center">
                    <span className="badge badge-sm badge-outline badge-warning font-semibold">{k.status}</span>
                  </td>
                  <td className="text-center">
                    <button
                      type="button"
                      onClick={() => onNavigateToScreen('SDM_PENUGASAN_MGMT')}
                      className="btn btn-primary btn-xs rounded-lg"
                    >
                      Plotting Talent
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. HALAMAN MANAJEMEN USER (15 Data Dummy + CRUD)
// ============================================================================
interface SdmUserManagementProps {
  users: User[];
  onAddUser: (u: User) => void;
  onUpdateUser: (u: User) => void;
  onDeleteUser: (id: string) => void;
}

export function SdmUserManagement({ users, onAddUser, onUpdateUser, onDeleteUser }: SdmUserManagementProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  const [formNama, setFormNama] = useState('');
  const [formUsername, setFormUsername] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formRole, setFormRole] = useState<Role>('Talent');
  const [formStatus, setFormStatus] = useState<'Aktif' | 'Nonaktif'>('Aktif');
  const [formError, setFormError] = useState<string | null>(null);

  const [filterRole, setFilterRole] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = users.filter((user) => {
    const matchRole = filterRole === 'Semua' || user.peran === filterRole;
    const matchSearch =
      searchQuery.trim() === '' ||
      user.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    return matchRole && matchSearch;
  });

  const handleOpenAdd = () => {
    setEditingUser(null);
    setFormNama('');
    setFormUsername('');
    setFormEmail('');
    setFormRole('Talent');
    setFormStatus('Aktif');
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (u: User) => {
    setEditingUser(u);
    setFormNama(u.nama);
    setFormUsername(u.username);
    setFormEmail(u.email);
    setFormRole(u.peran);
    setFormStatus(u.status);
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formNama.trim() || !formEmail.trim()) {
      setFormError('Mohon lengkapi field nama lengkap dan email akun!');
      return;
    }

    if (editingUser) {
      onUpdateUser({
        ...editingUser,
        nama: formNama,
        username: formUsername || formEmail.split('@')[0],
        email: formEmail,
        peran: formRole,
        status: formStatus
      });
    } else {
      onAddUser({
        id: 'u_' + Date.now(),
        nama: formNama,
        username: formUsername || formEmail.split('@')[0],
        email: formEmail,
        telepon: '0812-3456-7890',
        peran: formRole,
        status: formStatus
      });
    }
    setFormError(null);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-base-300 pb-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-base-content">Manajemen User</h2>
          <p className="text-xs text-base-content/60 mt-1">
            Tabel 15 akun pengguna sistem informasi Cak & Ning Surabaya.
          </p>
        </div>
        <button
          type="button"
          onClick={handleOpenAdd}
          className="btn btn-primary btn-sm rounded-lg gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Tambah User
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="card bg-base-100 p-4 rounded-lg border border-base-300 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-base-content/40 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama lengkap, username, atau email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input input-bordered input-sm w-full pl-9 rounded-lg text-xs"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-base-content/60 font-medium">Filter Peran:</span>
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="select select-bordered select-sm rounded-lg text-xs"
          >
            <option value="Semua">Semua Peran</option>
            <option value="Talent">Talent</option>
            <option value="SDM">SDM</option>
            <option value="Humas">Humas</option>
            <option value="Bendahara">Bendahara</option>
            <option value="External">External (Client)</option>
            <option value="Ketua Umum">Ketua Umum</option>
          </select>
          <span className="text-xs text-base-content/60 font-mono tabular-nums pl-2">
            Total: <strong className="text-base-content">{filtered.length}</strong> Akun
          </span>
        </div>
      </div>

      {/* Tabel */}
      <div className="card bg-base-100 border border-base-300 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table table-sm w-full text-xs">
            <thead>
              <tr className="bg-base-200 text-base-content/70 uppercase tracking-wider text-[11px] border-b border-base-300">
                <th className="w-12 text-center">No</th>
                <th>Nama Lengkap</th>
                <th>Username</th>
                <th>Email</th>
                <th>Peran (Role)</th>
                <th className="text-center">Status</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user, idx) => (
                <tr key={user.id} className="hover:bg-base-200/60 transition-colors border-b border-base-200 last:border-b-0">
                  <td className="text-center font-mono tabular-nums text-base-content/50 font-semibold">{idx + 1}</td>
                  <td className="font-semibold text-base-content">{user.nama}</td>
                  <td className="font-mono text-base-content/70">{user.username}</td>
                  <td className="text-base-content/70">{user.email}</td>
                  <td>
                    <span className="badge badge-sm badge-outline badge-info font-semibold">{user.peran}</span>
                  </td>
                  <td className="text-center">
                    <span
                      className={`badge badge-sm badge-outline font-semibold ${
                        user.status === 'Aktif' ? 'badge-success' : 'border-base-300 text-base-content/50'
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(user)}
                        className="btn btn-outline btn-xs border-base-300 hover:border-primary text-primary gap-1"
                      >
                        <Edit2 className="w-3 h-3" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setUserToDelete(user)}
                        className="btn btn-outline btn-error btn-xs gap-1"
                      >
                        <Trash2 className="w-3 h-3" /> Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal CRUD User */}
      {isModalOpen && (
        <div className="modal modal-open bg-black/50" role="dialog" aria-modal="true">
          <div className="modal-box max-w-md w-full rounded-lg border border-base-300 bg-base-100 p-6">
            <div className="flex justify-between items-center border-b border-base-300 pb-3">
              <h3 className="font-bold text-base text-base-content">
                {editingUser ? 'Edit Akun Pengguna' : 'Tambah User Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="btn btn-ghost btn-sm btn-square text-base-content/60"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="py-4 space-y-3 text-xs">
              {formError && (
                <div className="alert alert-error rounded-lg text-xs py-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}
              <div>
                <label className="block text-base-content font-semibold mb-1">Nama Lengkap *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Cak Kevin Surya"
                  value={formNama}
                  onChange={(e) => setFormNama(e.target.value)}
                  className="input input-bordered input-sm w-full rounded-lg"
                />
              </div>

              <div>
                <label className="block text-base-content font-semibold mb-1">Username *</label>
                <input
                  type="text"
                  placeholder="kevin_surya"
                  value={formUsername}
                  onChange={(e) => setFormUsername(e.target.value)}
                  className="input input-bordered input-sm w-full rounded-lg"
                />
              </div>

              <div>
                <label className="block text-base-content font-semibold mb-1">Email *</label>
                <input
                  type="email"
                  required
                  placeholder="kevin@cakning.org"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  className="input input-bordered input-sm w-full rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-base-content font-semibold mb-1">Peran (Role) *</label>
                  <select
                    value={formRole}
                    onChange={(e) => setFormRole(e.target.value as Role)}
                    className="select select-bordered select-sm w-full rounded-lg"
                  >
                    <option value="Talent">Talent</option>
                    <option value="SDM">SDM</option>
                    <option value="Humas">Humas</option>
                    <option value="Bendahara">Bendahara</option>
                    <option value="External">External (Client)</option>
                    <option value="Ketua Umum">Ketua Umum</option>
                  </select>
                </div>
                <div>
                  <label className="block text-base-content font-semibold mb-1">Status Akun</label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as 'Aktif' | 'Nonaktif')}
                    className="select select-bordered select-sm w-full rounded-lg"
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Nonaktif">Nonaktif</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-base-300">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="btn btn-ghost btn-sm rounded-lg"
                >
                  Batal
                </button>
                <button type="submit" className="btn btn-primary btn-sm rounded-lg">
                  Simpan Akun
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Hapus User */}
      <DeleteConfirmModal
        isOpen={userToDelete !== null}
        onClose={() => setUserToDelete(null)}
        onConfirm={() => {
          if (userToDelete) {
            onDeleteUser(userToDelete.id);
            setUserToDelete(null);
          }
        }}
        title="Hapus Akun Pengguna"
        itemType={`Peran: ${userToDelete?.peran || ''}`}
        itemName={userToDelete?.nama}
        message="Apakah Anda yakin ingin menghapus akun pengguna ini? Seluruh data akses dan status penugasan talent/petugas akan dinonaktifkan."
        confirmButtonText="Ya, Hapus Akun"
      />
    </div>
  );
}

// ============================================================================
// 3. HALAMAN DAFTAR TALENT KHUSUS SDM (15 Data + Filter + Detail Modal)
// ============================================================================
interface SdmTalentListProps {
  talents: User[];
  penugasanList?: Penugasan[];
  onNavigateToScreen?: (screenId: string) => void;
  onToggleTalentStatus?: (userId: string) => void;
}

export function SdmTalentList({
  talents,
  penugasanList = [],
  onNavigateToScreen,
  onToggleTalentStatus
}: SdmTalentListProps) {
  const [filterAngkatan, setFilterAngkatan] = useState('Semua');
  const [filterKeaktifan, setFilterKeaktifan] = useState('Semua');
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTalentProfile, setSelectedTalentProfile] = useState<User | null>(null);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedTalentProfile) {
        setSelectedTalentProfile(null);
      }
    };
    if (selectedTalentProfile) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [selectedTalentProfile]);

  const talentList = talents.filter((u) => u.peran === 'Talent');

  const filtered = talentList.filter((t) => {
    const matchAngkatan = filterAngkatan === 'Semua' || t.angkatan === filterAngkatan;
    const matchStatus = filterStatus === 'Semua' || t.status === filterStatus;

    let matchKeaktifan = true;
    if (filterKeaktifan === 'Aktif Tinggi') {
      matchKeaktifan = (t.keaktifan30Hari || 0) >= 6;
    } else if (filterKeaktifan === 'Aktif Sedang') {
      matchKeaktifan = (t.keaktifan30Hari || 0) >= 3 && (t.keaktifan30Hari || 0) < 6;
    } else if (filterKeaktifan === 'Rendah') {
      matchKeaktifan = (t.keaktifan30Hari || 0) < 3;
    }

    const matchSearch =
      searchQuery.trim() === '' ||
      t.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (t.spesialisasi && t.spesialisasi.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (t.angkatan && t.angkatan.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchAngkatan && matchKeaktifan && matchStatus && matchSearch;
  });

  const talentAssignments = selectedTalentProfile
    ? penugasanList.filter(
        (p) => p.talentId === selectedTalentProfile.id || p.talentNama === selectedTalentProfile.nama
      )
    : [];

  return (
    <div className="space-y-6 font-sans">
      <div className="border-b border-base-300 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-base-content">Kelola Status Talent</h2>
          <p className="text-xs text-base-content/60 mt-1">
            Direktori ketersediaan duta wisata, metrik keaktifan & honor 30 hari, serta saklar instan ubah status Aktif/Nonaktif.
          </p>
        </div>
        <span className="badge badge-outline border-base-300 bg-base-100 text-base-content font-mono tabular-nums font-semibold py-3 px-3">
          {filtered.length} dari {talentList.length} Talent
        </span>
      </div>

      {/* Filter & Search Bar */}
      <div className="card bg-base-100 p-4 rounded-lg border border-base-300">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-base-content/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari nama duta, spesialisasi, atau angkatan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input input-bordered input-sm w-full pl-9 rounded-lg text-xs"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-base-content/60 font-medium">Angkatan:</span>
              <select
                value={filterAngkatan}
                onChange={(e) => setFilterAngkatan(e.target.value)}
                className="select select-bordered select-sm rounded-lg text-xs"
              >
                <option value="Semua">Semua Angkatan</option>
                <option value="Cak Ning 2025">Cak Ning 2025</option>
                <option value="Cak Ning 2024">Cak Ning 2024</option>
                <option value="Cak Ning 2023">Cak Ning 2023</option>
                <option value="Cak Ning 2022">Cak Ning 2022</option>
                <option value="Cak Ning 2021">Cak Ning 2021</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-xs text-base-content/60 font-medium">Keaktifan:</span>
              <select
                value={filterKeaktifan}
                onChange={(e) => setFilterKeaktifan(e.target.value)}
                className="select select-bordered select-sm rounded-lg text-xs"
              >
                <option value="Semua">Semua Keaktifan</option>
                <option value="Aktif Tinggi">Tinggi (&ge; 6x Tugas)</option>
                <option value="Aktif Sedang">Sedang (3-5x Tugas)</option>
                <option value="Rendah">Rendah (&lt; 3x Tugas)</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-xs text-base-content/60 font-medium">Status:</span>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="select select-bordered select-sm rounded-lg text-xs"
              >
                <option value="Semua">Semua Status</option>
                <option value="Aktif">Aktif</option>
                <option value="Nonaktif">Nonaktif</option>
              </select>
            </div>

            {(searchQuery || filterAngkatan !== 'Semua' || filterKeaktifan !== 'Semua' || filterStatus !== 'Semua') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setFilterAngkatan('Semua');
                  setFilterKeaktifan('Semua');
                  setFilterStatus('Semua');
                }}
                className="btn btn-ghost btn-xs text-error"
              >
                Reset Filter
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tabel */}
      <div className="card bg-base-100 border border-base-300 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table table-sm w-full text-xs">
            <thead>
              <tr className="bg-base-200 text-base-content/70 uppercase tracking-wider text-[11px] border-b border-base-300">
                <th className="w-12 text-center">No</th>
                <th>Nama Talent</th>
                <th>Angkatan</th>
                <th>Spesialisasi Bakat</th>
                <th className="text-center">Keaktifan (30 Hari)</th>
                <th className="text-right">Honor (30 Hari)</th>
                <th className="text-center">Status</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? (
                filtered.map((t, idx) => {
                  const isNing = t.nama.toLowerCase().includes('ning');
                  const keaktifan = t.keaktifan30Hari || 5;
                  const isHigh = keaktifan >= 6;
                  const isMedium = keaktifan >= 3 && keaktifan < 6;

                  return (
                    <tr key={t.id} className="hover:bg-base-200/60 transition-colors border-b border-base-200 last:border-b-0">
                      <td className="text-center font-mono tabular-nums text-base-content/50 font-semibold">{idx + 1}</td>
                      <td>
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 font-mono ${
                              isNing ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'
                            }`}
                          >
                            {t.nama.replace(/(Cak|Ning)\s+/i, '').charAt(0)}
                          </div>
                          <div>
                            <button
                              type="button"
                              onClick={() => setSelectedTalentProfile(t)}
                              className="font-semibold text-base-content hover:text-primary hover:underline cursor-pointer text-left block"
                            >
                              {t.nama}
                            </button>
                            <span className="text-[11px] text-base-content/50 font-mono">@{t.username}</span>
                          </div>
                        </div>
                      </td>
                      <td className="font-mono tabular-nums text-base-content/70 whitespace-nowrap">{t.angkatan}</td>
                      <td className="text-base-content/70 max-w-xs truncate">
                        {t.spesialisasi || 'MC Protokoler & Tamu VIP'}
                      </td>
                      <td className="text-center whitespace-nowrap">
                        <span
                          className={`badge badge-sm badge-outline font-mono tabular-nums font-semibold ${
                            isHigh ? 'badge-success' : isMedium ? 'badge-info' : 'badge-warning'
                          }`}
                        >
                          {keaktifan} Tugas
                        </span>
                      </td>
                      <td className="text-right font-mono tabular-nums font-bold text-success whitespace-nowrap">
                        Rp {(t.totalHonor30Hari || 1750000).toLocaleString('id-ID')}
                      </td>
                      <td className="text-center whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <input
                            type="checkbox"
                            className="toggle toggle-success toggle-sm"
                            checked={t.status === 'Aktif'}
                            onChange={() => onToggleTalentStatus?.(t.id)}
                            aria-label={`Ubah status ${t.nama} menjadi ${t.status === 'Aktif' ? 'Nonaktif' : 'Aktif'}`}
                            title={`Ubah status ${t.nama} menjadi ${t.status === 'Aktif' ? 'Nonaktif' : 'Aktif'}`}
                          />
                          <span
                            className={`text-[11px] font-semibold min-w-[52px] text-left ${
                              t.status === 'Aktif' ? 'text-success' : 'text-base-content/50'
                            }`}
                          >
                            {t.status}
                          </span>
                        </div>
                      </td>
                      <td className="text-center whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setSelectedTalentProfile(t)}
                          className="btn btn-outline btn-xs border-base-300 hover:border-primary text-primary gap-1.5"
                          title={`Lihat detail lengkap ${t.nama}`}
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Lihat Detail</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-base-content/50">
                    <p className="font-semibold text-base-content/70 mb-1">
                      Tidak ada data talent yang sesuai dengan filter.
                    </p>
                    <p className="text-xs">Coba ubah kata kunci pencarian atau reset filter angkatan dan keaktifan.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL DETAIL PROFIL, KEAKTIFAN & PORTOFOLIO TALENT (LENGKAP SDM) */}
      {selectedTalentProfile && (
        <div
          className="modal modal-open bg-black/50"
          onClick={() => setSelectedTalentProfile(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="modal-box max-w-2xl w-full rounded-lg border border-base-300 bg-base-100 p-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex justify-between items-start border-b border-base-300 pb-4">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg shrink-0 font-mono ${
                    selectedTalentProfile.nama.toLowerCase().includes('ning')
                      ? 'bg-secondary/10 text-secondary'
                      : 'bg-primary/10 text-primary'
                  }`}
                >
                  {selectedTalentProfile.nama.replace(/(Cak|Ning)\s+/i, '').charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-lg text-base-content">{selectedTalentProfile.nama}</h3>
                    <span className="badge badge-sm badge-outline badge-info font-mono">
                      {selectedTalentProfile.angkatan || 'Cak Ning Surabaya'}
                    </span>
                    <span
                      className={`badge badge-sm badge-outline font-semibold ${
                        selectedTalentProfile.status === 'Aktif' ? 'badge-success' : 'border-base-300 text-base-content/50'
                      }`}
                    >
                      {selectedTalentProfile.status || 'Aktif'}
                    </span>
                  </div>
                  <p className="text-xs text-base-content/50 font-mono mt-1">
                    @{selectedTalentProfile.username} &bull; ID: {selectedTalentProfile.id}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTalentProfile(null)}
                className="btn btn-ghost btn-sm btn-square text-base-content/60"
                title="Tutup Modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-4 space-y-4 text-xs">
              {/* Highlight Spesialisasi & Rating */}
              <div className="p-3.5 rounded-lg bg-base-200 border border-base-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase text-base-content/50 block mb-0.5">
                    Spesialisasi Utama
                  </span>
                  <span className="font-bold text-sm text-base-content block">
                    {selectedTalentProfile.spesialisasi || 'MC Keprotokolan & Pemandu Wisata Sejarah'}
                  </span>
                </div>
                <span className="badge badge-outline badge-warning font-mono tabular-nums font-bold gap-1 py-3 px-3">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{selectedTalentProfile.rating ? selectedTalentProfile.rating.toFixed(2) : '4.95'} / 5.0</span>
                </span>
              </div>

              {/* 3 Metrik Statistik */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-lg bg-base-100 border border-base-300 text-center">
                  <span className="text-[10px] uppercase font-bold text-base-content/50 block mb-1">
                    Keaktifan (30 Hari)
                  </span>
                  <span className="text-2xl font-bold text-primary font-mono tabular-nums">
                    {selectedTalentProfile.keaktifan30Hari || 5}{' '}
                    <span className="text-xs font-medium text-base-content/60">Tugas</span>
                  </span>
                  <span className="text-[11px] text-success font-medium block mt-0.5">
                    {(selectedTalentProfile.keaktifan30Hari || 5) >= 6 ? 'Tingkat Aktif Tinggi' : 'Tingkat Aktif Standar'}
                  </span>
                </div>

                <div className="p-3.5 rounded-lg bg-base-100 border border-base-300 text-center">
                  <span className="text-[10px] uppercase font-bold text-base-content/50 block mb-1">
                    Total Honor (30 Hari)
                  </span>
                  <span className="text-lg font-bold text-success font-mono tabular-nums block">
                    Rp {(selectedTalentProfile.totalHonor30Hari || 1750000).toLocaleString('id-ID')}
                  </span>
                  <span className="text-[11px] text-base-content/50 block mt-0.5">Akumulasi Penghasilan</span>
                </div>

                <div className="p-3.5 rounded-lg bg-base-100 border border-base-300 text-center">
                  <span className="text-[10px] uppercase font-bold text-base-content/50 block mb-1">
                    Fee Rata-rata / Acara
                  </span>
                  <span className="text-lg font-bold text-base-content font-mono tabular-nums block">
                    Rp{' '}
                    {Math.round(
                      (selectedTalentProfile.totalHonor30Hari || 1750000) /
                        Math.max(1, selectedTalentProfile.keaktifan30Hari || 5)
                    ).toLocaleString('id-ID')}
                  </span>
                  <span className="text-[11px] text-base-content/50 block mt-0.5">Standar Honorarium</span>
                </div>
              </div>

              {/* Data Kontak Resmi & Dokumen Portofolio */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-base-200 border border-base-300 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase text-base-content/50 block">Kontak Komunikasi</span>
                  <div className="flex items-center gap-2 text-base-content/80">
                    <Mail className="w-3.5 h-3.5 text-base-content/50 shrink-0" />
                    <span className="font-mono text-xs">{selectedTalentProfile.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-base-content/80">
                    <Phone className="w-3.5 h-3.5 text-base-content/50 shrink-0" />
                    <span className="font-mono tabular-nums text-xs font-semibold">
                      {selectedTalentProfile.telepon || '0812-3456-7890'}
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-base-200 border border-base-300 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase text-base-content/50 block">Berkas Portofolio</span>
                  <div className="flex items-center gap-2 text-base-content font-medium pt-0.5">
                    <FileText className="w-4 h-4 text-primary shrink-0" />
                    <span className="font-mono text-xs truncate">
                      {selectedTalentProfile.portofolioLink || `portofolio_${selectedTalentProfile.username}.pdf`}
                    </span>
                  </div>
                  <span className="text-[11px] text-success font-medium block">Dokumen Resmi Terverifikasi SDM</span>
                </div>
              </div>

              {/* Bio & Pengalaman Duta */}
              {selectedTalentProfile.bio && (
                <div className="p-3.5 rounded-lg bg-base-200 border border-base-300">
                  <span className="text-[10px] font-bold uppercase text-base-content/50 block mb-1">
                    Profil & Rekam Jejak
                  </span>
                  <p className="text-base-content/80 leading-relaxed text-xs">{selectedTalentProfile.bio}</p>
                </div>
              )}

              {/* Riwayat Penugasan Terbaru */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-base-content/70">
                    Riwayat Penugasan Terkait ({talentAssignments.length})
                  </span>
                  <span className="text-[11px] text-base-content/50 font-mono">30 Hari Terakhir</span>
                </div>

                {talentAssignments.length > 0 ? (
                  <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                    {talentAssignments.slice(0, 4).map((assign) => (
                      <div
                        key={assign.id}
                        className="p-2.5 rounded-lg border border-base-300 bg-base-100 flex items-center justify-between gap-3"
                      >
                        <div className="space-y-0.5">
                          <strong className="text-xs text-base-content block">{assign.kegiatanNama}</strong>
                          <div className="flex items-center gap-2 text-[11px] text-base-content/50 font-mono tabular-nums">
                            <span>{assign.tanggal}</span>
                            <span>&bull;</span>
                            <span>{assign.lokasi}</span>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-mono tabular-nums font-bold text-xs text-success block">
                            Rp {(assign.honor || 350000).toLocaleString('id-ID')}
                          </span>
                          <span
                            className={`badge badge-xs badge-outline font-semibold mt-0.5 ${
                              assign.status === 'Selesai'
                                ? 'badge-success'
                                : assign.status === 'Dikonfirmasi'
                                ? 'badge-info'
                                : 'badge-warning'
                            }`}
                          >
                            {assign.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-3 text-center text-base-content/50 bg-base-200 rounded-lg border border-base-300 text-xs">
                    Belum ada riwayat penugasan langsung dalam antrean penugasan aktif.
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer Buttons */}
            <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-2.5 pt-4 border-t border-base-300">
              <button
                type="button"
                onClick={() => setSelectedTalentProfile(null)}
                className="btn btn-ghost btn-sm rounded-lg w-full sm:w-auto"
              >
                Tutup Rincian
              </button>

              {onNavigateToScreen && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTalentProfile(null);
                    onNavigateToScreen('SDM_PENUGASAN_MGMT');
                  }}
                  className="btn btn-primary btn-sm rounded-lg w-full sm:w-auto gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Tugaskan ke Kegiatan Baru
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 4. HALAMAN PENUGASAN TALENT (12 Data Dummy + CRUD)
// ============================================================================
interface SdmPenugasanManagementProps {
  penugasanList: Penugasan[];
  kegiatanList: Kegiatan[];
  talents: User[];
  onAddPenugasan: (p: Penugasan) => void;
  onUpdatePenugasan: (p: Penugasan) => void;
  onDeletePenugasan: (id: string) => void;
}

export function SdmPenugasanManagement({
  penugasanList,
  kegiatanList,
  talents,
  onAddPenugasan,
  onUpdatePenugasan,
  onDeletePenugasan
}: SdmPenugasanManagementProps) {
  const [activeTab, setActiveTab] = useState<'PLOTTING' | 'LIST'>('PLOTTING');
  const [selectedKegiatanId, setSelectedKegiatanId] = useState<string>(kegiatanList[0]?.id || '');
  const [selectedTalentIds, setSelectedTalentIds] = useState<string[]>([]);
  const [plottingHonor, setPlottingHonor] = useState<number>(350000);
  const [plottingNotice, setPlottingNotice] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Penugasan | null>(null);
  const [penugasanToDelete, setPenugasanToDelete] = useState<Penugasan | null>(null);

  const [formKegiatanNama, setFormKegiatanNama] = useState('');
  const [formTanggal, setFormTanggal] = useState('');
  const [formTalentNama, setFormTalentNama] = useState('');
  const [formStatus, setFormStatus] = useState<'Menunggu Konfirmasi' | 'Dikonfirmasi' | 'Selesai' | 'Ditolak'>(
    'Menunggu Konfirmasi'
  );
  const [formError, setFormError] = useState<string | null>(null);

  const [filterStatus, setFilterStatus] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const selectedKegiatan = kegiatanList.find((k) => k.id === selectedKegiatanId) || kegiatanList[0];
  const alreadyPlottedTalentIds = new Set(
    selectedKegiatan
      ? penugasanList
          .filter(
            (p) =>
              (p.kegiatanId === selectedKegiatan.id ||
                p.kegiatanNama.toLowerCase() === selectedKegiatan.namaKegiatan.toLowerCase()) &&
              p.status !== 'Ditolak'
          )
          .map((p) => p.talentId)
      : []
  );

  const selectableTalents = talents.filter((t) => t.status === 'Aktif' && !alreadyPlottedTalentIds.has(t.id));

  const toggleSelectTalent = (id: string) => {
    setSelectedTalentIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const toggleSelectAllTalents = () => {
    if (selectedTalentIds.length === selectableTalents.length && selectableTalents.length > 0) {
      setSelectedTalentIds([]);
    } else {
      setSelectedTalentIds(selectableTalents.map((t) => t.id));
    }
  };

  const handleSavePlotting = () => {
    if (!selectedKegiatan || selectedTalentIds.length === 0) return;
    selectedTalentIds.forEach((tid, idx) => {
      const t = talents.find((u) => u.id === tid);
      if (!t) return;
      onAddPenugasan({
        id: `p_${Date.now()}_${idx}`,
        kegiatanId: selectedKegiatan.id,
        kegiatanNama: selectedKegiatan.namaKegiatan,
        tanggal: selectedKegiatan.tanggal,
        lokasi: selectedKegiatan.lokasi,
        talentId: t.id,
        talentNama: t.nama,
        status: 'Menunggu Konfirmasi',
        honor: plottingHonor || 350000,
        statusBayar: 'Belum Dibayar'
      });
    });
    setPlottingNotice(
      `${selectedTalentIds.length} talent berhasil diplotting ke kegiatan "${selectedKegiatan.namaKegiatan}".`
    );
    setSelectedTalentIds([]);
    setTimeout(() => setPlottingNotice(null), 4000);
  };

  const filtered = penugasanList.filter((item) => {
    const matchStatus = filterStatus === 'Semua' || item.status === filterStatus;
    const matchSearch =
      searchQuery.trim() === '' ||
      item.kegiatanNama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.talentNama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.lokasi.toLowerCase().includes(searchQuery.toLowerCase());
    return matchStatus && matchSearch;
  });

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormKegiatanNama(kegiatanList[0]?.namaKegiatan || 'Penyambutan Tamu di Balai Kota');
    setFormTanggal(new Date().toISOString().split('T')[0]);
    setFormTalentNama(talents[0]?.nama || 'Cak Aditya Pratama');
    setFormStatus('Menunggu Konfirmasi');
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p: Penugasan) => {
    setEditingItem(p);
    setFormKegiatanNama(p.kegiatanNama);
    setFormTanggal(p.tanggal);
    setFormTalentNama(p.talentNama);
    setFormStatus(p.status);
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formKegiatanNama.trim() || !formTalentNama.trim()) {
      setFormError('Mohon lengkapi field nama kegiatan dan pilih talent!');
      return;
    }

    if (editingItem) {
      onUpdatePenugasan({
        ...editingItem,
        kegiatanNama: formKegiatanNama,
        tanggal: formTanggal,
        talentNama: formTalentNama,
        status: formStatus
      });
    } else {
      onAddPenugasan({
        id: 'p_' + Date.now(),
        kegiatanId: 'k1',
        kegiatanNama: formKegiatanNama,
        tanggal: formTanggal,
        lokasi: 'Balai Kota Surabaya',
        talentId: 'u4',
        talentNama: formTalentNama,
        status: formStatus,
        honor: 350000,
        statusBayar: 'Belum Dibayar'
      });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-base-300 pb-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-base-content">Plotting Talent & Penugasan</h2>
          <p className="text-xs text-base-content/60 mt-1">
            Pilih kegiatan di bagian atas, centang beberapa talent di bawah, lalu simpan penugasan secara massal.
          </p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
          <div className="tabs tabs-box bg-base-200 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('PLOTTING')}
              className={`tab tab-sm rounded-md font-semibold ${
                activeTab === 'PLOTTING' ? 'tab-active bg-base-100 text-primary' : 'text-base-content/70'
              }`}
            >
              Plotting Multi-Select
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('LIST')}
              className={`tab tab-sm rounded-md font-semibold tabular-nums ${
                activeTab === 'LIST' ? 'tab-active bg-base-100 text-primary' : 'text-base-content/70'
              }`}
            >
              Daftar Penugasan ({penugasanList.length})
            </button>
          </div>
          {activeTab === 'LIST' && (
            <button
              type="button"
              onClick={handleOpenAdd}
              className="btn btn-primary btn-sm rounded-lg gap-1.5"
            >
              <Plus className="w-4 h-4" /> Tambah Manual
            </button>
          )}
        </div>
      </div>

      {plottingNotice && (
        <div className="alert alert-success rounded-lg text-xs justify-between">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {plottingNotice}
          </span>
          <button type="button" onClick={() => setPlottingNotice(null)} className="btn btn-ghost btn-xs btn-square">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {activeTab === 'PLOTTING' && (
        <div className="space-y-5">
          {/* Bagian Atas: Info Detail Kegiatan */}
          <div className="card bg-base-100 rounded-lg border border-base-300 p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex-1">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-base-content/60 mb-1.5">
                  Pilih Kegiatan untuk Plotting Talent
                </label>
                <select
                  value={selectedKegiatan?.id || ''}
                  onChange={(e) => {
                    setSelectedKegiatanId(e.target.value);
                    setSelectedTalentIds([]);
                  }}
                  className="select select-bordered select-sm w-full rounded-lg text-xs font-semibold"
                >
                  {kegiatanList.map((k) => (
                    <option key={k.id} value={k.id}>
                      [{k.status}] {k.namaKegiatan} — {k.tanggal}
                    </option>
                  ))}
                </select>
              </div>
              <div className="w-full md:w-52">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-base-content/60 mb-1.5">
                  Estimasi Honor / Talent (Rp)
                </label>
                <input
                  type="number"
                  min={0}
                  step={50000}
                  value={plottingHonor}
                  onChange={(e) => setPlottingHonor(Number(e.target.value))}
                  className="input input-bordered input-sm w-full rounded-lg font-mono tabular-nums text-xs font-bold text-success"
                />
              </div>
            </div>

            {selectedKegiatan && (
              <div className="p-4 rounded-lg bg-base-200 border border-base-300 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div>
                  <span className="text-[10px] font-bold uppercase text-base-content/50 block">Nama Kegiatan</span>
                  <strong className="text-base-content text-sm block mt-0.5">{selectedKegiatan.namaKegiatan}</strong>
                  <span className="block mt-1.5">
                    <span
                      className={`badge badge-sm badge-outline font-semibold ${
                        selectedKegiatan.status === 'Butuh Plotting'
                          ? 'badge-warning'
                          : selectedKegiatan.status === 'Selesai'
                          ? 'badge-success'
                          : 'badge-info'
                      }`}
                    >
                      {selectedKegiatan.status}
                    </span>
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-base-content/50 block">Tanggal & Lokasi</span>
                  <span className="font-mono tabular-nums font-semibold text-base-content block mt-0.5">
                    {selectedKegiatan.tanggal}
                  </span>
                  <span className="text-base-content/70 block mt-0.5">{selectedKegiatan.lokasi}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-base-content/50 block">Deskripsi & Arahan</span>
                  <p className="text-base-content/70 leading-relaxed mt-0.5">{selectedKegiatan.deskripsi}</p>
                </div>
              </div>
            )}
          </div>

          {/* Bagian Bawah: Tabel Daftar Talent dengan Checkbox Multi-Select */}
          <div className="card bg-base-100 rounded-lg border border-base-300 overflow-hidden">
            <div className="px-4 py-3 border-b border-base-300 flex flex-wrap items-center justify-between gap-3 bg-base-200/60">
              <div className="text-xs text-base-content/70 tabular-nums">
                <strong className="text-primary">{selectedTalentIds.length}</strong> talent dipilih &bull;{' '}
                <span>{alreadyPlottedTalentIds.size} sudah diplotting pada kegiatan ini</span>
              </div>
              <button
                type="button"
                disabled={selectedTalentIds.length === 0 || !selectedKegiatan}
                onClick={handleSavePlotting}
                className="btn btn-success btn-sm text-white rounded-lg gap-1.5"
              >
                <Check className="w-4 h-4" /> Simpan Penugasan ({selectedTalentIds.length})
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="table table-sm w-full text-xs">
                <thead>
                  <tr className="bg-base-200 text-base-content/70 uppercase tracking-wider text-[11px] border-b border-base-300">
                    <th className="w-12 text-center">
                      <input
                        type="checkbox"
                        checked={selectableTalents.length > 0 && selectedTalentIds.length === selectableTalents.length}
                        onChange={toggleSelectAllTalents}
                        className="checkbox checkbox-primary checkbox-sm"
                        title="Pilih semua talent aktif yang tersedia"
                      />
                    </th>
                    <th>Nama Talent</th>
                    <th>Angkatan</th>
                    <th>Spesialisasi</th>
                    <th className="text-center">Keaktifan 30 Hari</th>
                    <th className="text-center">Rating</th>
                    <th className="text-center">Ketersediaan</th>
                  </tr>
                </thead>
                <tbody>
                  {talents.map((t) => {
                    const isPlotted = alreadyPlottedTalentIds.has(t.id);
                    const isInactive = t.status !== 'Aktif';
                    const isDisabled = isPlotted || isInactive;
                    const isChecked = selectedTalentIds.includes(t.id);
                    return (
                      <tr
                        key={t.id}
                        onClick={() => !isDisabled && toggleSelectTalent(t.id)}
                        className={`transition-colors border-b border-base-200 last:border-b-0 ${
                          isDisabled
                            ? 'bg-base-200/60 opacity-60 cursor-not-allowed'
                            : isChecked
                            ? 'bg-primary/5 cursor-pointer'
                            : 'hover:bg-base-200/60 cursor-pointer'
                        }`}
                      >
                        <td className="text-center" onClick={(e) => e.stopPropagation()}>
                          <input
                            type="checkbox"
                            disabled={isDisabled}
                            checked={isChecked}
                            onChange={() => toggleSelectTalent(t.id)}
                            className="checkbox checkbox-primary checkbox-sm"
                          />
                        </td>
                        <td className="font-semibold text-base-content">{t.nama}</td>
                        <td className="font-mono tabular-nums text-base-content/70">{t.angkatan || '-'}</td>
                        <td className="text-base-content/70">{t.spesialisasi || 'Protokoler & Duta Wisata'}</td>
                        <td className="text-center font-mono tabular-nums font-semibold">
                          {t.keaktifan30Hari ?? 0} Tugas
                        </td>
                        <td className="text-center font-mono tabular-nums font-bold text-warning">
                          {(t.rating ?? 4.8).toFixed(1)}
                        </td>
                        <td className="text-center">
                          {isPlotted ? (
                            <span className="badge badge-sm badge-outline badge-info font-semibold">
                              Sudah Diplotting
                            </span>
                          ) : isInactive ? (
                            <span className="badge badge-sm badge-outline border-base-300 text-base-content/50 font-semibold">
                              Nonaktif
                            </span>
                          ) : (
                            <span className="badge badge-sm badge-outline badge-success font-semibold">Tersedia</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'LIST' && (
        <>
          {/* Filter & Search Bar */}
          <div className="card bg-base-100 p-4 rounded-lg border border-base-300 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-base-content/40 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari nama kegiatan, talent terpilih, atau lokasi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input input-bordered input-sm w-full pl-9 rounded-lg text-xs"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-base-content/60 font-medium">Status:</span>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="select select-bordered select-sm rounded-lg text-xs"
              >
                <option value="Semua">Semua Status</option>
                <option value="Menunggu Konfirmasi">Menunggu Konfirmasi</option>
                <option value="Dikonfirmasi">Dikonfirmasi</option>
                <option value="Selesai">Selesai</option>
                <option value="Ditolak">Ditolak</option>
              </select>
              <span className="text-xs text-base-content/60 font-mono tabular-nums pl-2">
                Total: <strong className="text-base-content">{filtered.length}</strong> Penugasan
              </span>
            </div>
          </div>

          {/* Tabel Penugasan */}
          <div className="card bg-base-100 border border-base-300 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="table table-sm w-full text-xs">
                <thead>
                  <tr className="bg-base-200 text-base-content/70 uppercase tracking-wider text-[11px] border-b border-base-300">
                    <th className="w-12 text-center">No</th>
                    <th>Nama Kegiatan</th>
                    <th>Tanggal</th>
                    <th>Talent Terpilih</th>
                    <th className="text-center">Status Penugasan</th>
                    <th className="text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item, idx) => {
                    let badgeClass = 'badge-info';
                    if (item.status === 'Selesai') badgeClass = 'badge-success';
                    if (item.status === 'Dikonfirmasi') badgeClass = 'badge-info';
                    if (item.status === 'Menunggu Konfirmasi') badgeClass = 'badge-warning';
                    if (item.status === 'Ditolak') badgeClass = 'badge-error';

                    return (
                      <tr
                        key={item.id}
                        className="hover:bg-base-200/60 transition-colors border-b border-base-200 last:border-b-0"
                      >
                        <td className="text-center font-mono tabular-nums text-base-content/50 font-semibold">
                          {idx + 1}
                        </td>
                        <td className="font-semibold text-base-content max-w-xs">{item.kegiatanNama}</td>
                        <td className="font-mono tabular-nums text-base-content/70 whitespace-nowrap">{item.tanggal}</td>
                        <td className="font-semibold text-base-content">{item.talentNama}</td>
                        <td className="text-center">
                          <span className={`badge badge-sm badge-outline font-semibold ${badgeClass}`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="text-center">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleOpenEdit(item)}
                              className="btn btn-outline btn-xs border-base-300 hover:border-primary text-primary gap-1"
                            >
                              <Edit2 className="w-3 h-3" /> Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => setPenugasanToDelete(item)}
                              className="btn btn-outline btn-error btn-xs gap-1"
                            >
                              <Trash2 className="w-3 h-3" /> Hapus
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* Modal Penugasan */}
      {isModalOpen && (
        <div className="modal modal-open bg-black/50" role="dialog" aria-modal="true">
          <div className="modal-box max-w-md w-full rounded-lg border border-base-300 bg-base-100 p-6">
            <div className="flex justify-between items-center border-b border-base-300 pb-3">
              <h3 className="font-bold text-base text-base-content">
                {editingItem ? 'Edit Penugasan Talent' : 'Buat Penugasan Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="btn btn-ghost btn-sm btn-square text-base-content/60"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="py-4 space-y-3 text-xs">
              {formError && (
                <div className="alert alert-error rounded-lg text-xs py-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}
              <div>
                <label className="block text-base-content font-semibold mb-1">Nama Kegiatan *</label>
                <input
                  type="text"
                  required
                  value={formKegiatanNama}
                  onChange={(e) => setFormKegiatanNama(e.target.value)}
                  className="input input-bordered input-sm w-full rounded-lg"
                />
              </div>

              <div>
                <label className="block text-base-content font-semibold mb-1">Tanggal *</label>
                <input
                  type="date"
                  required
                  value={formTanggal}
                  onChange={(e) => setFormTanggal(e.target.value)}
                  className="input input-bordered input-sm w-full rounded-lg"
                />
              </div>

              <div>
                <label className="block text-base-content font-semibold mb-1">Talent Terpilih *</label>
                <select
                  value={formTalentNama}
                  onChange={(e) => setFormTalentNama(e.target.value)}
                  className="select select-bordered select-sm w-full rounded-lg"
                >
                  {talents.map((t) => (
                    <option key={t.id} value={t.nama}>
                      {t.nama} ({t.angkatan})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-base-content font-semibold mb-1">Status Penugasan</label>
                <select
                  value={formStatus}
                  onChange={(e) =>
                    setFormStatus(e.target.value as 'Menunggu Konfirmasi' | 'Dikonfirmasi' | 'Selesai' | 'Ditolak')
                  }
                  className="select select-bordered select-sm w-full rounded-lg"
                >
                  <option value="Menunggu Konfirmasi">Menunggu Konfirmasi</option>
                  <option value="Dikonfirmasi">Dikonfirmasi</option>
                  <option value="Selesai">Selesai</option>
                  <option value="Ditolak">Ditolak</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-base-300">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="btn btn-ghost btn-sm rounded-lg"
                >
                  Batal
                </button>
                <button type="submit" className="btn btn-primary btn-sm rounded-lg">
                  Simpan Penugasan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Hapus Penugasan */}
      <DeleteConfirmModal
        isOpen={penugasanToDelete !== null}
        onClose={() => setPenugasanToDelete(null)}
        onConfirm={() => {
          if (penugasanToDelete) {
            onDeletePenugasan(penugasanToDelete.id);
            setPenugasanToDelete(null);
          }
        }}
        title="Hapus Jadwal Penugasan"
        itemType="Data Penugasan"
        itemName={penugasanToDelete ? `${penugasanToDelete.kegiatanNama} — ${penugasanToDelete.talentNama}` : ''}
        message="Apakah Anda yakin ingin menghapus data penugasan ini? Jadwal talent terkait akan dikosongkan."
        confirmButtonText="Ya, Hapus Penugasan"
      />
    </div>
  );
}

// ============================================================================
// 5. HALAMAN VALIDASI LAPORAN (List Card 8 Data Dummy + Tombol Lihat Detail & Validasi)
// ============================================================================
interface SdmReportValidationProps {
  penugasanList: Penugasan[];
  onValidateReport: (penugasanId: string, status: 'Disetujui' | 'Revisi', catatan?: string) => void;
}

export function SdmReportValidation({ penugasanList, onValidateReport }: SdmReportValidationProps) {
  const [selectedReport, setSelectedReport] = useState<Penugasan | null>(null);
  const [modalMode, setModalMode] = useState<'DETAIL' | 'REVISION_FORM'>('DETAIL');
  const [catatanRevisi, setCatatanRevisi] = useState('');
  const [revisionError, setRevisionError] = useState<string | null>(null);
  const [sendNotificationToTalent, setSendNotificationToTalent] = useState(true);
  const [deadlineRevisi, setDeadlineRevisi] = useState('2x24 Jam');
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'warning' } | null>(null);

  const QUICK_REVISION_TAGS = [
    'Foto dokumentasi kegiatan belum diunggah',
    'Foto tidak mengenakan busana adat lengkap / selempang',
    'Uraian tugas dan hasil kegiatan terlalu singkat',
    'Bukti presensi/kehadiran belum dilampirkan',
    'Format berkas LPJ tidak sesuai petunjuk teknis'
  ];

  const reports = penugasanList.filter((p) => p.laporanDeskripsi || p.laporanStatus).slice(0, 8);

  const handleOpenDetail = (r: Penugasan) => {
    setSelectedReport(r);
    setModalMode('DETAIL');
    setCatatanRevisi(r.catatanSdm || '');
    setRevisionError(null);
  };

  const handleApprove = (id: string, r: Penugasan) => {
    onValidateReport(id, 'Disetujui');
    setSelectedReport(null);
    setModalMode('DETAIL');
    setToastMessage({
      text: `Laporan kegiatan "${r.kegiatanNama}" oleh ${r.talentNama} disetujui! Status otomatis diteruskan ke Bendahara.`,
      type: 'success'
    });
    setTimeout(() => setToastMessage(null), 4500);
  };

  const handleOpenRevisionForm = () => {
    setModalMode('REVISION_FORM');
    setRevisionError(null);
    if (!catatanRevisi && selectedReport?.catatanSdm) {
      setCatatanRevisi(selectedReport.catatanSdm);
    }
  };

  const handleToggleTag = (tag: string) => {
    setCatatanRevisi((prev) => {
      if (prev.includes(tag)) {
        return prev.replace(tag, '').replace(/^[,\s-]+|[,\s-]+$/g, '').trim();
      }
      return prev ? `${prev}. ${tag}` : tag;
    });
    setRevisionError(null);
  };

  const handleSubmitRevision = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReport) return;

    if (!catatanRevisi.trim()) {
      setRevisionError('Catatan revisi wajib diisi agar talent mengetahui poin perbaikan yang harus dipenuhi!');
      return;
    }

    onValidateReport(selectedReport.id, 'Revisi', catatanRevisi.trim());
    const talentName = selectedReport.talentNama;
    setSelectedReport(null);
    setModalMode('DETAIL');
    setCatatanRevisi('');
    setToastMessage({
      text: `Catatan revisi berhasil dikirim ke ${talentName}. Status laporan telah diubah menjadi "Perlu Revisi".`,
      type: 'warning'
    });
    setTimeout(() => setToastMessage(null), 4500);
  };

  return (
    <div className="space-y-6 font-sans relative">
      <div className="border-b border-base-300 pb-4">
        <h2 className="text-2xl font-bold tracking-tight text-base-content">Validasi Laporan Penugasan</h2>
        <p className="text-xs text-base-content/60 mt-1">
          Daftar 8 laporan pertanggungjawaban (LPJ) kegiatan dari duta wisata yang membutuhkan verifikasi.
        </p>
      </div>

      {/* List Card Laporan */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reports.map((r) => {
          const isApproved = r.laporanStatus === 'Disetujui';
          const isRevision = r.laporanStatus === 'Revisi';

          return (
            <div
              key={r.id}
              className="card bg-base-100 rounded-lg p-5 border border-base-300 hover:border-primary transition-colors flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-bold text-base text-base-content block">{r.talentNama}</span>
                    <span className="text-[11px] text-base-content/50 font-mono tabular-nums">ID: {r.id}</span>
                  </div>
                  <span
                    className={`badge badge-sm badge-outline font-semibold ${
                      isApproved ? 'badge-success' : isRevision ? 'badge-error' : 'badge-warning'
                    }`}
                  >
                    {r.laporanStatus === 'Revisi' ? 'Perlu Revisi' : r.laporanStatus || 'Menunggu Validasi'}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] text-base-content/50 font-bold uppercase block">Nama Kegiatan</span>
                  <p className="font-semibold text-xs text-base-content mt-0.5">{r.kegiatanNama}</p>
                </div>

                {isRevision && r.catatanSdm && (
                  <div className="p-2.5 rounded-lg bg-error/5 border border-error/30 text-error text-[11px] flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-bold block text-[10px] uppercase">Catatan Revisi SDM:</strong>
                      <span className="text-base-content/80">{r.catatanSdm}</span>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 text-xs text-base-content/60 font-mono tabular-nums pt-1">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> Upload: {r.laporanTanggal || r.tanggal}
                  </span>
                  <span className="flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" /> {r.laporanBuktiLink || 'lpj_kegiatan.pdf'}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-base-200 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => handleOpenDetail(r)}
                  className="btn btn-primary btn-sm rounded-lg gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" /> Lihat Detail & Validasi
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal Detail & Validasi / Form Revisi */}
      {selectedReport && (
        <div className="modal modal-open bg-black/50" role="dialog" aria-modal="true">
          <div className="modal-box max-w-lg w-full rounded-lg border border-base-300 bg-base-100 p-6 max-h-[90vh] overflow-y-auto">
            {modalMode === 'DETAIL' ? (
              <div>
                <div className="flex justify-between items-center border-b border-base-300 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-base text-base-content">Verifikasi Laporan Kegiatan</h3>
                      <span
                        className={`badge badge-sm badge-outline font-semibold ${
                          selectedReport.laporanStatus === 'Disetujui'
                            ? 'badge-success'
                            : selectedReport.laporanStatus === 'Revisi'
                            ? 'badge-error'
                            : 'badge-warning'
                        }`}
                      >
                        {selectedReport.laporanStatus || 'Menunggu Validasi'}
                      </span>
                    </div>
                    <p className="text-xs text-base-content/60 mt-0.5">{selectedReport.kegiatanNama}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedReport(null)}
                    className="btn btn-ghost btn-sm btn-square text-base-content/60"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="py-4 space-y-4 text-xs">
                  <div className="grid grid-cols-2 gap-3 p-3 rounded-lg bg-base-200 border border-base-300">
                    <div>
                      <span className="text-[10px] text-base-content/50 font-bold uppercase block">Nama Talent</span>
                      <strong className="text-base-content text-sm block mt-0.5">{selectedReport.talentNama}</strong>
                      <span className="text-[11px] text-base-content/60">Duta Wisata Cak & Ning</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-base-content/50 font-bold uppercase block">
                        Tanggal Kegiatan
                      </span>
                      <span className="font-mono tabular-nums text-base-content text-sm font-semibold block mt-0.5">
                        {selectedReport.tanggal}
                      </span>
                      <span className="text-[11px] text-base-content/60">Waktu Pelaksanaan</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-base-content/50 font-bold uppercase block mb-1">
                      Deskripsi Kegiatan
                    </span>
                    <p className="text-base-content/80 p-3 rounded-lg bg-base-200 border border-base-300 leading-relaxed text-xs">
                      {selectedReport.laporanDeskripsi ||
                        'Telah melaksanakan tugas penyambutan tamu dengan lancar dan berbusana adat lengkap.'}
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] text-base-content/50 font-bold uppercase block mb-1">
                      Dokumentasi / Bukti Foto
                    </span>
                    <div className="p-3 rounded-lg bg-base-100 border border-base-300 font-mono flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText className="w-4 h-4 text-primary shrink-0" />
                        <span className="text-xs font-semibold text-base-content truncate">
                          {selectedReport.laporanBuktiLink || 'bukti_dokumentasi_foto.jpg'}
                        </span>
                      </div>
                      <span className="badge badge-sm badge-outline badge-info font-semibold shrink-0">
                        Lampiran Sah
                      </span>
                    </div>
                  </div>

                  {selectedReport.catatanSdm && (
                    <div className="alert alert-warning rounded-lg text-xs">
                      <div>
                        <span className="text-[10px] font-bold uppercase block mb-0.5">
                          Catatan Revisi Sebelumnya:
                        </span>
                        <p className="text-xs leading-relaxed">{selectedReport.catatanSdm}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-base-300">
                  <button
                    type="button"
                    onClick={() => setSelectedReport(null)}
                    className="btn btn-ghost btn-sm rounded-lg"
                  >
                    Tutup
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleOpenRevisionForm}
                      className="btn btn-error btn-sm text-white rounded-lg gap-1.5"
                    >
                      <AlertTriangle className="w-3.5 h-3.5" /> Tolak / Minta Revisi
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApprove(selectedReport.id, selectedReport)}
                      className="btn btn-success btn-sm text-white rounded-lg gap-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Setujui Laporan
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitRevision} className="space-y-4">
                <div className="flex justify-between items-center border-b border-base-300 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-base text-error">Formulir Catatan Revisi Laporan</h3>
                      <span className="badge badge-sm badge-outline badge-error font-semibold">
                        Perlu Perbaikan Talent
                      </span>
                    </div>
                    <p className="text-xs text-base-content/60 mt-1">
                      Kegiatan: <strong className="text-base-content">{selectedReport.kegiatanNama}</strong> &bull;
                      Talent: <strong className="text-base-content">{selectedReport.talentNama}</strong>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setModalMode('DETAIL')}
                    className="btn btn-ghost btn-sm btn-square text-base-content/60"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="alert alert-error rounded-lg text-xs py-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <p className="leading-relaxed">
                    Tuliskan instruksi atau alasan penolakan secara jelas. Laporan akan dikembalikan ke dashboard talent agar dapat diperbaiki sebelum honor diajukan ke Bendahara.
                  </p>
                </div>

                {revisionError && (
                  <div className="alert alert-error rounded-lg text-xs py-2.5 font-semibold">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{revisionError}</span>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="block text-base-content font-semibold text-xs">
                    Template Catatan Cepat{' '}
                    <span className="text-[11px] font-normal text-base-content/50">
                      (Klik untuk menambahkan ke catatan):
                    </span>
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_REVISION_TAGS.map((tag, idx) => {
                      const isSelected = catatanRevisi.includes(tag);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleToggleTag(tag)}
                          className={`btn btn-xs h-auto py-1 text-left font-normal ${
                            isSelected
                              ? 'btn-error text-white font-semibold'
                              : 'btn-outline border-base-300 text-base-content/80'
                          }`}
                        >
                          + {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="block text-base-content font-semibold text-xs">
                      Catatan / Alasan Revisi untuk Talent *
                    </label>
                    <span className="text-[11px] font-mono tabular-nums text-base-content/50">
                      {catatanRevisi.length} karakter
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    required
                    value={catatanRevisi}
                    onChange={(e) => {
                      setCatatanRevisi(e.target.value);
                      if (e.target.value.trim()) setRevisionError(null);
                    }}
                    placeholder="Contoh: Mohon unggah ulang foto dokumentasi saat bertugas dengan seragam adat lengkap dan lampirkan lembar presensi acara yang sudah ditandatangani panitia."
                    className="textarea textarea-bordered w-full rounded-lg text-xs"
                  />
                </div>

                <div className="p-3 bg-base-200 border border-base-300 rounded-lg space-y-2 text-xs">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sendNotificationToTalent}
                      onChange={(e) => setSendNotificationToTalent(e.target.checked)}
                      className="checkbox checkbox-primary checkbox-sm"
                    />
                    <span className="text-base-content font-medium">
                      Kirim notifikasi otomatis ke akun talent terkait
                    </span>
                  </label>

                  <div className="flex items-center justify-between pt-2 border-t border-base-300">
                    <span className="text-base-content/70 text-[11px] font-medium">Batas Waktu Perbaikan:</span>
                    <select
                      value={deadlineRevisi}
                      onChange={(e) => setDeadlineRevisi(e.target.value)}
                      className="select select-bordered select-xs rounded-lg"
                    >
                      <option value="1x24 Jam">1x24 Jam (Mendesak)</option>
                      <option value="2x24 Jam">2x24 Jam (Standar Paguyuban)</option>
                      <option value="3x24 Jam">3x24 Jam (Fleksibel)</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-base-300">
                  <button
                    type="button"
                    onClick={() => setModalMode('DETAIL')}
                    className="btn btn-ghost btn-sm rounded-lg gap-1.5"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Peninjauan
                  </button>

                  <button type="submit" className="btn btn-error btn-sm text-white rounded-lg gap-1.5">
                    <Send className="w-3.5 h-3.5" /> Kirim Catatan Revisi ke Talent
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
          <div
            className={`alert rounded-lg text-xs flex items-center gap-3 ${
              toastMessage.type === 'success' ? 'alert-success' : 'alert-error'
            }`}
          >
            {toastMessage.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span className="font-semibold">{toastMessage.text}</span>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              className="btn btn-ghost btn-xs btn-square"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
