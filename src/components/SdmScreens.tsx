import React, { useState } from 'react';
import { User, Penugasan, Kegiatan, Role } from '../types';
import { 
  Users, 
  UserCheck, 
  Plus, 
  Edit2, 
  Trash2, 
  Filter, 
  Calendar, 
  FileText, 
  CheckCircle2, 
  XCircle, 
  Eye, 
  ShieldCheck, 
  Clock, 
  DollarSign, 
  AlertTriangle,
  X,
  ChevronRight,
  ClipboardList,
  Send,
  ArrowLeft,
  AlertCircle,
  MessageSquare,
  Award,
  Sparkles,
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
  const talents = users.filter(u => u.peran === 'Talent');
  const activeAssignments = penugasanList.filter(p => p.status === 'Dikonfirmasi').length;
  const waitingConfirmations = penugasanList.filter(p => p.status === 'Menunggu Konfirmasi').length;
  const reportsPendingValidation = penugasanList.filter(p => p.laporanStatus === 'Menunggu Validasi').length;

  // 5 Data Kegiatan Butuh Plotting
  const butuhPlotting = kegiatanList.slice(0, 5);

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-2xl font-black text-[#1A3C5E]">Dashboard SDM (Diklat)</h2>
        <p className="text-xs text-slate-500 mt-0.5">Pemantauan ketersediaan duta wisata, penugasan aktif, dan antrean validasi laporan.</p>
      </div>

      {/* 4 Kartu Statistik (Total Talent, Penugasan Aktif, Menunggu Konfirmasi, Laporan Masuk) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div 
          onClick={() => onNavigateToScreen('SDM_TALENT_LIST')}
          className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-[#1A3C5E] hover:shadow-md transition-all cursor-pointer group flex items-center justify-between"
        >
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Total Talent</span>
            <span className="text-2xl font-black text-[#1A3C5E] font-mono block">15 Orang</span>
            <p className="text-[11px] text-slate-400">Angkatan 2021 &mdash; 2025</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#1A3C5E] flex items-center justify-center group-hover:scale-110 transition-transform">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div 
          onClick={() => onNavigateToScreen('SDM_PENUGASAN_MGMT')}
          className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-[#1A3C5E] hover:shadow-md transition-all cursor-pointer group flex items-center justify-between"
        >
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Penugasan Aktif</span>
            <span className="text-2xl font-black text-emerald-700 font-mono block">8 Tugas</span>
            <p className="text-[11px] text-slate-400">Terkonfirmasi di Lapangan</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        <div 
          onClick={() => onNavigateToScreen('SDM_PENUGASAN_MGMT')}
          className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-[#1A3C5E] hover:shadow-md transition-all cursor-pointer group flex items-center justify-between"
        >
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Menunggu Konfirmasi</span>
            <span className="text-2xl font-black text-amber-600 font-mono block">3 Tugas</span>
            <p className="text-[11px] text-slate-400">Belum Direspons Talent</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div 
          onClick={() => onNavigateToScreen('SDM_VALIDATION_MGMT')}
          className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-[#1A3C5E] hover:shadow-md transition-all cursor-pointer group flex items-center justify-between"
        >
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Laporan Masuk</span>
            <span className="text-2xl font-black text-purple-700 font-mono block">8 LPJ</span>
            <p className="text-[11px] text-slate-400">Siap Ditinjau & Divalidasi</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center group-hover:scale-110 transition-transform">
            <ShieldCheck className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Tabel "Kegiatan Butuh Plotting" (5 Data) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-sm text-[#1A3C5E]">Kegiatan Butuh Plotting Talent</h3>
            <p className="text-[11px] text-slate-500">5 agenda penting mendatang yang memerlukan penugasan Cak & Ning segera.</p>
          </div>
          <button
            onClick={() => onNavigateToScreen('SDM_PENUGASAN_MGMT')}
            className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 cursor-pointer"
          >
            Buka Penugasan <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
                <th className="p-3.5 w-12 text-center">No</th>
                <th className="p-3.5">Nama Kegiatan</th>
                <th className="p-3.5">Tanggal</th>
                <th className="p-3.5">Lokasi Tempat</th>
                <th className="p-3.5 text-center">Status</th>
                <th className="p-3.5 text-center">Aksi Plotting</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {butuhPlotting.map((k, idx) => (
                <tr key={k.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-3.5 text-center font-mono text-slate-400 font-semibold">{idx + 1}</td>
                  <td className="p-3.5 font-bold text-[#1A3C5E] max-w-xs">{k.namaKegiatan}</td>
                  <td className="p-3.5 font-mono text-slate-600 whitespace-nowrap">{k.tanggal}</td>
                  <td className="p-3.5 text-slate-600">{k.lokasi}</td>
                  <td className="p-3.5 text-center">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200 inline-block">
                      {k.status}
                    </span>
                  </td>
                  <td className="p-3.5 text-center">
                    <button
                      onClick={() => onNavigateToScreen('SDM_PENUGASAN_MGMT')}
                      className="px-3 py-1 rounded-lg bg-[#1A3C5E] hover:bg-slate-800 text-white font-bold text-[11px] shadow-xs cursor-pointer transition-colors"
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

  // 15 data dummy users + search & filter
  const filtered = users.filter(user => {
    const matchRole = filterRole === 'Semua' || user.peran === filterRole;
    const matchSearch = searchQuery.trim() === '' ||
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
    <div className="space-y-6 animate-fade-in font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-2xl font-black text-[#1A3C5E]">Manajemen User</h2>
          <p className="text-xs text-slate-500 mt-0.5">Tabel 15 akun pengguna sistem informasi Cak & Ning Surabaya.</p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="bg-[#1A3C5E] hover:bg-slate-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />Tambah User
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama lengkap, username, atau email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-[#1A3C5E]"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-semibold">Filter Peran:</span>
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="text-xs py-2 px-3 rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#1A3C5E] font-medium"
          >
            <option value="Semua">Semua Peran</option>
            <option value="Talent">Talent</option>
            <option value="SDM">SDM</option>
            <option value="Humas">Humas</option>
            <option value="Bendahara">Bendahara</option>
            <option value="External">External (Client)</option>
            <option value="Ketua Umum">Ketua Umum</option>
          </select>
          <span className="text-xs text-slate-500 font-mono pl-2">Total: <strong>{filtered.length}</strong> Akun</span>
        </div>
      </div>

      {/* Tabel dengan kolom: No, Nama Lengkap, Username, Email, Peran (Role), Status, Aksi */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
                <th className="p-3.5 w-12 text-center">No</th>
                <th className="p-3.5">Nama Lengkap</th>
                <th className="p-3.5">Username</th>
                <th className="p-3.5">Email</th>
                <th className="p-3.5">Peran (Role)</th>
                <th className="p-3.5 text-center">Status</th>
                <th className="p-3.5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((user, idx) => (
                <tr key={user.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-3.5 text-center font-mono text-slate-400 font-semibold">{idx + 1}</td>
                  <td className="p-3.5 font-bold text-[#1A3C5E]">{user.nama}</td>
                  <td className="p-3.5 font-mono text-slate-600">{user.username}</td>
                  <td className="p-3.5 text-slate-600">{user.email}</td>
                  <td className="p-3.5">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-[#1A3C5E] border border-blue-200 inline-block">
                      {user.peran}
                    </span>
                  </td>
                  <td className="p-3.5 text-center">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      user.status === 'Aktif' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="p-3.5 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        onClick={() => handleOpenEdit(user)}
                        className="px-2.5 py-1 rounded bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-[11px] flex items-center gap-1 cursor-pointer"
                      >
                        <Edit2 className="w-3 h-3" /> Edit
                      </button>
                      <button
                        onClick={() => setUserToDelete(user)}
                        className="px-2.5 py-1 rounded bg-red-50 hover:bg-red-100 text-red-700 font-semibold text-[11px] flex items-center gap-1 cursor-pointer transition-colors"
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
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-[#1A3C5E]">
                {editingUser ? 'Edit Akun Pengguna' : 'Tambah User Baru'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="py-4 space-y-3 text-xs">
              {formError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}
              <div>
                <label className="block text-slate-700 font-bold mb-1">Nama Lengkap *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Cak Kevin Surya"
                  value={formNama}
                  onChange={(e) => setFormNama(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:border-[#1A3C5E]"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Username *</label>
                <input
                  type="text"
                  placeholder="kevin_surya"
                  value={formUsername}
                  onChange={(e) => setFormUsername(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:border-[#1A3C5E]"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Email *</label>
                <input
                  type="email"
                  required
                  placeholder="kevin@cakning.org"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:border-[#1A3C5E]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Peran (Role) *</label>
                  <select
                    value={formRole}
                    onChange={(e: any) => setFormRole(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-medium focus:outline-none focus:border-[#1A3C5E]"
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
                  <label className="block text-slate-700 font-bold mb-1">Status Akun</label>
                  <select
                    value={formStatus}
                    onChange={(e: any) => setFormStatus(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-medium focus:outline-none focus:border-[#1A3C5E]"
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Nonaktif">Nonaktif</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#1A3C5E] hover:bg-slate-800 text-white font-semibold cursor-pointer"
                >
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

export function SdmTalentList({ talents, penugasanList = [], onNavigateToScreen, onToggleTalentStatus }: SdmTalentListProps) {
  const [filterAngkatan, setFilterAngkatan] = useState('Semua');
  const [filterKeaktifan, setFilterKeaktifan] = useState('Semua');
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTalentProfile, setSelectedTalentProfile] = useState<User | null>(null);

  // Close modal with Escape key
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

  const talentList = talents.filter(u => u.peran === 'Talent');
  
  const filtered = talentList.filter(t => {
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

    const matchSearch = searchQuery.trim() === '' || 
      t.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (t.spesialisasi && t.spesialisasi.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (t.angkatan && t.angkatan.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchAngkatan && matchKeaktifan && matchStatus && matchSearch;
  });

  // Ambil riwayat penugasan untuk talent yang dipilih
  const talentAssignments = selectedTalentProfile ? penugasanList.filter(
    p => p.talentId === selectedTalentProfile.id || p.talentNama === selectedTalentProfile.nama
  ) : [];

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-black text-[#1A3C5E]">Kelola Status Talent</h2>
          <p className="text-xs text-slate-500 mt-0.5">Direktori ketersediaan duta wisata, metrik keaktifan & honor 30 hari, serta saklar instan ubah status Aktif/Nonaktif.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#1A3C5E] border border-blue-200">
            {filtered.length} dari {talentList.length} Talent
          </span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari nama duta, spesialisasi, atau angkatan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-[#1A3C5E]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-slate-500 font-semibold">Angkatan:</span>
              <select
                value={filterAngkatan}
                onChange={(e) => setFilterAngkatan(e.target.value)}
                className="text-xs py-2 px-3 rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#1A3C5E] font-medium"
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
              <span className="text-xs text-slate-500 font-semibold">Keaktifan:</span>
              <select
                value={filterKeaktifan}
                onChange={(e) => setFilterKeaktifan(e.target.value)}
                className="text-xs py-2 px-3 rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#1A3C5E] font-medium"
              >
                <option value="Semua">Semua Keaktifan</option>
                <option value="Aktif Tinggi">Tinggi (&ge; 6x Tugas)</option>
                <option value="Aktif Sedang">Sedang (3-5x Tugas)</option>
                <option value="Rendah">Rendah (&lt; 3x Tugas)</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-xs text-slate-500 font-semibold">Status:</span>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="text-xs py-2 px-3 rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#1A3C5E] font-medium"
              >
                <option value="Semua">Semua Status</option>
                <option value="Aktif">Aktif</option>
                <option value="Nonaktif">Nonaktif</option>
              </select>
            </div>

            {(searchQuery || filterAngkatan !== 'Semua' || filterKeaktifan !== 'Semua' || filterStatus !== 'Semua') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setFilterAngkatan('Semua');
                  setFilterKeaktifan('Semua');
                  setFilterStatus('Semua');
                }}
                className="text-xs text-rose-600 hover:text-rose-700 font-semibold px-2 py-1.5 rounded hover:bg-rose-50 transition-colors cursor-pointer"
              >
                Reset Filter
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tabel dengan kolom: Nama, Angkatan, Spesialisasi, Keaktifan 30 Hari, Honor 30 Hari, Status, Aksi */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
                <th className="p-3.5 w-12 text-center">No</th>
                <th className="p-3.5">Nama Talent</th>
                <th className="p-3.5">Angkatan</th>
                <th className="p-3.5">Spesialisasi Bakat</th>
                <th className="p-3.5 text-center">Keaktifan (30 Hari)</th>
                <th className="p-3.5 text-right">Honor (30 Hari)</th>
                <th className="p-3.5 text-center">Status</th>
                <th className="p-3.5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.length > 0 ? (
                filtered.map((t, idx) => {
                  const isNing = t.nama.toLowerCase().includes('ning');
                  const keaktifan = t.keaktifan30Hari || 5;
                  const isHigh = keaktifan >= 6;
                  const isMedium = keaktifan >= 3 && keaktifan < 6;

                  return (
                    <tr key={t.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-3.5 text-center font-mono text-slate-400 font-semibold">{idx + 1}</td>
                      <td className="p-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-8 h-8 rounded-full ${isNing ? 'bg-gradient-to-tr from-rose-500 to-pink-600' : 'bg-gradient-to-tr from-[#1A3C5E] to-blue-700'} text-white flex items-center justify-center font-bold text-xs shadow-xs shrink-0`}>
                            {t.nama.replace(/(Cak|Ning)\s+/i, '').charAt(0)}
                          </div>
                          <div>
                            <button
                              onClick={() => setSelectedTalentProfile(t)}
                              className="font-bold text-[#1A3C5E] hover:underline cursor-pointer text-left block"
                            >
                              {t.nama}
                            </button>
                            <span className="text-[10px] text-slate-400 font-mono">@{t.username}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-3.5 font-mono text-slate-600 whitespace-nowrap">{t.angkatan}</td>
                      <td className="p-3.5 text-slate-600 max-w-xs truncate">{t.spesialisasi || 'MC Protokoler & Tamu VIP'}</td>
                      <td className="p-3.5 text-center whitespace-nowrap">
                        <span className={`font-mono font-bold px-2.5 py-0.5 rounded text-[11px] inline-flex items-center gap-1 border ${
                          isHigh 
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                            : isMedium 
                            ? 'bg-blue-50 text-[#1A3C5E] border-blue-200' 
                            : 'bg-amber-50 text-amber-800 border-amber-200'
                        }`}>
                          {keaktifan} Tugas
                        </span>
                      </td>
                      <td className="p-3.5 text-right font-mono font-bold text-emerald-700 whitespace-nowrap">
                        Rp {(t.totalHonor30Hari || 1750000).toLocaleString('id-ID')}
                      </td>
                      <td className="p-3.5 text-center whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            role="switch"
                            aria-checked={t.status === 'Aktif'}
                            onClick={() => onToggleTalentStatus?.(t.id)}
                            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${
                              t.status === 'Aktif' ? 'bg-emerald-500' : 'bg-slate-300'
                            }`}
                            title={`Ubah status ${t.nama} menjadi ${t.status === 'Aktif' ? 'Nonaktif' : 'Aktif'}`}
                          >
                            <span
                              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition duration-200 ${
                                t.status === 'Aktif' ? 'translate-x-4' : 'translate-x-0'
                              }`}
                            />
                          </button>
                          <span className={`text-[10px] font-bold min-w-[48px] text-left ${
                            t.status === 'Aktif' ? 'text-emerald-700' : 'text-slate-500'
                          }`}>
                            {t.status}
                          </span>
                        </div>
                      </td>
                      <td className="p-3.5 text-center whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setSelectedTalentProfile(t)}
                          className="px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-[#1A3C5E] text-[#1A3C5E] hover:text-white font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer transition-colors shadow-2xs"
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
                  <td colSpan={8} className="p-8 text-center text-slate-400">
                    <p className="font-semibold text-slate-500 mb-1">Tidak ada data talent yang sesuai dengan filter.</p>
                    <p className="text-xs">Coba ubah kata kunci pencarian atau reset filter angkatan dan keaktifan.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* MODAL DETAIL PROFIL, KEAKTIFAN & PORTOFOLIO TALENT (LENGKAP SDM) */}
      {/* ==================================================================== */}
      {selectedTalentProfile && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150"
          onClick={() => setSelectedTalentProfile(null)}
          role="dialog"
          aria-modal="true"
        >
          <div 
            className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 animate-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex justify-between items-start border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-2xl ${
                  selectedTalentProfile.nama.toLowerCase().includes('ning') 
                    ? 'bg-gradient-to-tr from-rose-500 to-pink-600' 
                    : 'bg-gradient-to-tr from-[#1A3C5E] to-blue-700'
                } text-white flex items-center justify-center font-black text-lg shadow-md shrink-0`}>
                  {selectedTalentProfile.nama.replace(/(Cak|Ning)\s+/i, '').charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-extrabold text-lg text-[#1A3C5E]">{selectedTalentProfile.nama}</h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-[#1A3C5E] border border-blue-200 font-mono">
                      {selectedTalentProfile.angkatan || 'Cak Ning Surabaya'}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      selectedTalentProfile.status === 'Aktif' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {selectedTalentProfile.status || 'Aktif'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">@{selectedTalentProfile.username} &bull; ID: {selectedTalentProfile.id}</p>
                </div>
              </div>

              <button 
                type="button"
                onClick={() => setSelectedTalentProfile(null)} 
                className="p-1.5 text-slate-400 hover:text-slate-700 cursor-pointer rounded-xl hover:bg-slate-100 transition-colors"
                title="Tutup Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-4 text-xs">
              {/* Highlight Spesialisasi & Rating */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block mb-0.5">Spesialisasi Utama</span>
                  <span className="font-bold text-sm text-[#1A3C5E] block">
                    {selectedTalentProfile.spesialisasi || 'MC Keprotokolan & Pemandu Wisata Sejarah'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 font-mono font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg text-xs">
                    <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                    <span>{selectedTalentProfile.rating ? selectedTalentProfile.rating.toFixed(2) : '4.95'} / 5.0</span>
                  </div>
                </div>
              </div>

              {/* 3 Metrik Statistik (Keaktifan, Total Honor, Rata-rata per Tugas) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-100 text-center">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Keaktifan (30 Hari)</span>
                  <span className="text-2xl font-black text-[#1A3C5E]">
                    {selectedTalentProfile.keaktifan30Hari || 5} <span className="text-xs font-semibold text-slate-600">Tugas</span>
                  </span>
                  <span className="text-[10px] text-emerald-700 font-bold block mt-0.5">
                    {(selectedTalentProfile.keaktifan30Hari || 5) >= 6 ? 'Tingkat Aktif Tinggi' : 'Tingkat Aktif Standar'}
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-100 text-center">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Total Honor (30 Hari)</span>
                  <span className="text-lg font-black text-emerald-700 font-mono block">
                    Rp {(selectedTalentProfile.totalHonor30Hari || 1750000).toLocaleString('id-ID')}
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium block mt-0.5">Akumulasi Penghasilan</span>
                </div>

                <div className="p-3.5 rounded-xl bg-purple-50/70 border border-purple-100 text-center">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Fee Rata-rata / Acara</span>
                  <span className="text-lg font-black text-purple-700 font-mono block">
                    Rp {Math.round((selectedTalentProfile.totalHonor30Hari || 1750000) / Math.max(1, selectedTalentProfile.keaktifan30Hari || 5)).toLocaleString('id-ID')}
                  </span>
                  <span className="text-[10px] text-slate-500 font-medium block mt-0.5">Standar Honorarium</span>
                </div>
              </div>

              {/* Data Kontak Resmi & Dokumen Portofolio */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Kontak Komunikasi</span>
                  <div className="flex items-center gap-2 text-slate-700">
                    <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="font-mono text-xs">{selectedTalentProfile.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="font-mono text-xs font-semibold">{selectedTalentProfile.telepon || '0812-3456-7890'}</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Berkas Portofolio</span>
                  <div className="flex items-center gap-2 text-[#1A3C5E] font-medium pt-1">
                    <FileText className="w-4 h-4 text-[#1A3C5E] shrink-0" />
                    <span className="font-mono text-xs truncate">
                      {selectedTalentProfile.portofolioLink || `portofolio_${selectedTalentProfile.username}.pdf`}
                    </span>
                  </div>
                  <span className="text-[10px] text-emerald-700 font-semibold block">Dokumen Resmi Terverifikasi SDM</span>
                </div>
              </div>

              {/* Bio & Pengalaman Duta */}
              {selectedTalentProfile.bio && (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Profil & Rekam Jejak</span>
                  <p className="text-slate-700 leading-relaxed text-xs">
                    {selectedTalentProfile.bio}
                  </p>
                </div>
              )}

              {/* Riwayat Penugasan Terbaru (Jika ada di database penugasan) */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    Riwayat Penugasan Terkait ({talentAssignments.length})
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">30 Hari Terakhir</span>
                </div>

                {talentAssignments.length > 0 ? (
                  <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                    {talentAssignments.slice(0, 4).map((assign) => (
                      <div key={assign.id} className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-between gap-3">
                        <div className="space-y-0.5">
                          <strong className="text-xs text-[#1A3C5E] block">{assign.kegiatanNama}</strong>
                          <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
                            <span>{assign.tanggal}</span>
                            <span>&bull;</span>
                            <span>{assign.lokasi}</span>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-mono font-bold text-xs text-emerald-700 block">
                            Rp {(assign.honor || 350000).toLocaleString('id-ID')}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                            assign.status === 'Selesai' ? 'bg-emerald-50 text-emerald-800' :
                            assign.status === 'Dikonfirmasi' ? 'bg-blue-50 text-blue-800' :
                            'bg-amber-50 text-amber-800'
                          }`}>
                            {assign.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-3 text-center text-slate-400 bg-slate-50 rounded-xl border border-slate-100 text-xs">
                    Belum ada riwayat penugasan langsung dalam antrean penugasan aktif.
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer Buttons */}
            <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-2.5 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedTalentProfile(null)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer transition-colors text-center"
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
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#1A3C5E] hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm cursor-pointer transition-colors"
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
  const [formStatus, setFormStatus] = useState<'Menunggu Konfirmasi' | 'Dikonfirmasi' | 'Selesai' | 'Ditolak'>('Menunggu Konfirmasi');
  const [formError, setFormError] = useState<string | null>(null);

  const [filterStatus, setFilterStatus] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  const selectedKegiatan = kegiatanList.find(k => k.id === selectedKegiatanId) || kegiatanList[0];
  const alreadyPlottedTalentIds = new Set(
    selectedKegiatan
      ? penugasanList
          .filter(
            p =>
              (p.kegiatanId === selectedKegiatan.id ||
                p.kegiatanNama.toLowerCase() === selectedKegiatan.namaKegiatan.toLowerCase()) &&
              p.status !== 'Ditolak'
          )
          .map(p => p.talentId)
      : []
  );

  const selectableTalents = talents.filter(t => t.status === 'Aktif' && !alreadyPlottedTalentIds.has(t.id));

  const toggleSelectTalent = (id: string) => {
    setSelectedTalentIds(prev => (prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]));
  };

  const toggleSelectAllTalents = () => {
    if (selectedTalentIds.length === selectableTalents.length && selectableTalents.length > 0) {
      setSelectedTalentIds([]);
    } else {
      setSelectedTalentIds(selectableTalents.map(t => t.id));
    }
  };

  const handleSavePlotting = () => {
    if (!selectedKegiatan || selectedTalentIds.length === 0) return;
    selectedTalentIds.forEach((tid, idx) => {
      const t = talents.find(u => u.id === tid);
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
    setPlottingNotice(`${selectedTalentIds.length} talent berhasil diplotting ke kegiatan "${selectedKegiatan.namaKegiatan}".`);
    setSelectedTalentIds([]);
    setTimeout(() => setPlottingNotice(null), 4000);
  };

  // Penugasan filter & search
  const filtered = penugasanList.filter(item => {
    const matchStatus = filterStatus === 'Semua' || item.status === filterStatus;
    const matchSearch = searchQuery.trim() === '' ||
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
    <div className="space-y-6 animate-fade-in font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-2xl font-black text-[#1A3C5E]">Plotting Talent & Penugasan</h2>
          <p className="text-xs text-slate-500 mt-0.5">Pilih kegiatan di bagian atas, centang beberapa talent di bawah, lalu simpan penugasan secara massal.</p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
            <button
              type="button"
              onClick={() => setActiveTab('PLOTTING')}
              className={`px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
                activeTab === 'PLOTTING' ? 'bg-[#1A3C5E] text-white shadow-xs' : 'text-slate-600 hover:text-[#1A3C5E]'
              }`}
            >
              Plotting Multi-Select
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('LIST')}
              className={`px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
                activeTab === 'LIST' ? 'bg-[#1A3C5E] text-white shadow-xs' : 'text-slate-600 hover:text-[#1A3C5E]'
              }`}
            >
              Daftar Penugasan ({penugasanList.length})
            </button>
          </div>
          {activeTab === 'LIST' && (
            <button
              onClick={handleOpenAdd}
              className="bg-[#1A3C5E] hover:bg-slate-800 text-white font-bold py-2 px-3.5 rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />Tambah Manual
            </button>
          )}
        </div>
      </div>

      {plottingNotice && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            {plottingNotice}
          </span>
          <button onClick={() => setPlottingNotice(null)} className="text-emerald-700 hover:text-emerald-900 cursor-pointer"><X className="w-4 h-4" /></button>
        </div>
      )}

      {activeTab === 'PLOTTING' && (
        <div className="space-y-5">
          {/* Bagian Atas: Info Detail Kegiatan */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex-1">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Pilih Kegiatan untuk Plotting Talent
                </label>
                <select
                  value={selectedKegiatan?.id || ''}
                  onChange={(e) => {
                    setSelectedKegiatanId(e.target.value);
                    setSelectedTalentIds([]);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-bold text-[#1A3C5E] focus:outline-none focus:border-[#1A3C5E]"
                >
                  {kegiatanList.map((k) => (
                    <option key={k.id} value={k.id}>
                      [{k.status}] {k.namaKegiatan} — {k.tanggal}
                    </option>
                  ))}
                </select>
              </div>
              <div className="w-full md:w-52">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Estimasi Honor / Talent (Rp)
                </label>
                <input
                  type="number"
                  min={0}
                  step={50000}
                  value={plottingHonor}
                  onChange={(e) => setPlottingHonor(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-xs font-bold text-emerald-700 focus:outline-none focus:border-[#1A3C5E]"
                />
              </div>
            </div>

            {selectedKegiatan && (
              <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-200/70 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Nama Kegiatan</span>
                  <strong className="text-[#1A3C5E] text-sm">{selectedKegiatan.namaKegiatan}</strong>
                  <span className="block mt-1">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                      selectedKegiatan.status === 'Butuh Plotting'
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : selectedKegiatan.status === 'Selesai'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-blue-50 text-[#1A3C5E] border-blue-200'
                    }`}>
                      {selectedKegiatan.status}
                    </span>
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Tanggal & Lokasi</span>
                  <span className="font-mono font-semibold text-slate-700 block">{selectedKegiatan.tanggal}</span>
                  <span className="text-slate-600 block mt-0.5">{selectedKegiatan.lokasi}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">Deskripsi & Arahan</span>
                  <p className="text-slate-600 leading-relaxed">{selectedKegiatan.deskripsi}</p>
                </div>
              </div>
            )}
          </div>

          {/* Bagian Bawah: Tabel Daftar Talent dengan Checkbox Multi-Select */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70">
              <div className="text-xs text-slate-600">
                <strong className="text-[#1A3C5E]">{selectedTalentIds.length}</strong> talent dipilih &bull;{' '}
                <span className="text-slate-500">{alreadyPlottedTalentIds.size} sudah diplotting pada kegiatan ini</span>
              </div>
              <button
                type="button"
                disabled={selectedTalentIds.length === 0 || !selectedKegiatan}
                onClick={handleSavePlotting}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors"
              >
                <Check className="w-4 h-4" /> Simpan Penugasan ({selectedTalentIds.length})
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
                    <th className="p-3.5 w-12 text-center">
                      <input
                        type="checkbox"
                        checked={selectableTalents.length > 0 && selectedTalentIds.length === selectableTalents.length}
                        onChange={toggleSelectAllTalents}
                        className="w-4 h-4 accent-[#1A3C5E] cursor-pointer"
                        title="Pilih semua talent aktif yang tersedia"
                      />
                    </th>
                    <th className="p-3.5">Nama Talent</th>
                    <th className="p-3.5">Angkatan</th>
                    <th className="p-3.5">Spesialisasi</th>
                    <th className="p-3.5 text-center">Keaktifan 30 Hari</th>
                    <th className="p-3.5 text-center">Rating</th>
                    <th className="p-3.5 text-center">Ketersediaan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {talents.map((t) => {
                    const isPlotted = alreadyPlottedTalentIds.has(t.id);
                    const isInactive = t.status !== 'Aktif';
                    const isDisabled = isPlotted || isInactive;
                    const isChecked = selectedTalentIds.includes(t.id);
                    return (
                      <tr
                        key={t.id}
                        onClick={() => !isDisabled && toggleSelectTalent(t.id)}
                        className={`transition-colors ${
                          isDisabled
                            ? 'bg-slate-50/70 opacity-60 cursor-not-allowed'
                            : isChecked
                            ? 'bg-blue-50/70 cursor-pointer'
                            : 'hover:bg-slate-50 cursor-pointer'
                        }`}
                      >
                        <td className="p-3.5 text-center" onClick={(e) => e.stopPropagation()}>
                          <input
                            type="checkbox"
                            disabled={isDisabled}
                            checked={isChecked}
                            onChange={() => toggleSelectTalent(t.id)}
                            className="w-4 h-4 accent-[#1A3C5E] cursor-pointer disabled:cursor-not-allowed"
                          />
                        </td>
                        <td className="p-3.5 font-bold text-[#1A3C5E]">{t.nama}</td>
                        <td className="p-3.5 font-mono text-slate-600">{t.angkatan || '-'}</td>
                        <td className="p-3.5 text-slate-600">{t.spesialisasi || 'Protokoler & Duta Wisata'}</td>
                        <td className="p-3.5 text-center font-mono font-semibold">{t.keaktifan30Hari ?? 0} Tugas</td>
                        <td className="p-3.5 text-center font-mono font-bold text-amber-600">
                          {(t.rating ?? 4.8).toFixed(1)}
                        </td>
                        <td className="p-3.5 text-center">
                          {isPlotted ? (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                              Sudah Diplotting
                            </span>
                          ) : isInactive ? (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-600">
                              Nonaktif
                            </span>
                          ) : (
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                              Tersedia
                            </span>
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
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama kegiatan, talent terpilih, atau lokasi..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-300 text-xs focus:outline-none focus:border-[#1A3C5E]"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-semibold">Status:</span>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="text-xs py-2 px-3 rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#1A3C5E] font-medium"
          >
            <option value="Semua">Semua Status</option>
            <option value="Menunggu Konfirmasi">Menunggu Konfirmasi</option>
            <option value="Dikonfirmasi">Dikonfirmasi</option>
            <option value="Selesai">Selesai</option>
            <option value="Ditolak">Ditolak</option>
          </select>
          <span className="text-xs text-slate-500 font-mono pl-2">Total: <strong>{filtered.length}</strong> Penugasan</span>
        </div>
      </div>

      {/* Tabel dengan kolom: Nama Kegiatan, Tanggal, Talent Terpilih, Status Penugasan, Aksi */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
                <th className="p-3.5 w-12 text-center">No</th>
                <th className="p-3.5">Nama Kegiatan</th>
                <th className="p-3.5">Tanggal</th>
                <th className="p-3.5">Talent Terpilih</th>
                <th className="p-3.5 text-center">Status Penugasan</th>
                <th className="p-3.5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((item, idx) => {
                let badgeClass = 'bg-blue-50 text-[#1A3C5E] border-blue-200';
                if (item.status === 'Selesai') badgeClass = 'bg-emerald-50 text-emerald-800 border-emerald-200';
                if (item.status === 'Dikonfirmasi') badgeClass = 'bg-indigo-50 text-indigo-800 border-indigo-200';
                if (item.status === 'Menunggu Konfirmasi') badgeClass = 'bg-amber-50 text-amber-800 border-amber-200';
                if (item.status === 'Ditolak') badgeClass = 'bg-red-50 text-red-800 border-red-200';

                return (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3.5 text-center font-mono text-slate-400 font-semibold">{idx + 1}</td>
                    <td className="p-3.5 font-bold text-[#1A3C5E] max-w-xs">{item.kegiatanNama}</td>
                    <td className="p-3.5 font-mono text-slate-600 whitespace-nowrap">{item.tanggal}</td>
                    <td className="p-3.5 font-bold text-slate-800">{item.talentNama}</td>
                    <td className="p-3.5 text-center">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border inline-block ${badgeClass}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => handleOpenEdit(item)}
                          className="px-2.5 py-1 rounded bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-[11px] flex items-center gap-1 cursor-pointer"
                        >
                          <Edit2 className="w-3 h-3" /> Edit
                        </button>
                        <button
                          onClick={() => setPenugasanToDelete(item)}
                          className="px-2.5 py-1 rounded bg-red-50 hover:bg-red-100 text-red-700 font-semibold text-[11px] flex items-center gap-1 cursor-pointer transition-colors"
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
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-[#1A3C5E]">
                {editingItem ? 'Edit Penugasan Talent' : 'Buat Penugasan Baru'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="py-4 space-y-3 text-xs">
              {formError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}
              <div>
                <label className="block text-slate-700 font-bold mb-1">Nama Kegiatan *</label>
                <input
                  type="text"
                  required
                  value={formKegiatanNama}
                  onChange={(e) => setFormKegiatanNama(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:border-[#1A3C5E]"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Tanggal *</label>
                <input
                  type="date"
                  required
                  value={formTanggal}
                  onChange={(e) => setFormTanggal(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:border-[#1A3C5E]"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Talent Terpilih *</label>
                <select
                  value={formTalentNama}
                  onChange={(e) => setFormTalentNama(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-medium focus:outline-none focus:border-[#1A3C5E]"
                >
                  {talents.map(t => (
                    <option key={t.id} value={t.nama}>{t.nama} ({t.angkatan})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Status Penugasan</label>
                <select
                  value={formStatus}
                  onChange={(e: any) => setFormStatus(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-medium focus:outline-none focus:border-[#1A3C5E]"
                >
                  <option value="Menunggu Konfirmasi">Menunggu Konfirmasi</option>
                  <option value="Dikonfirmasi">Dikonfirmasi</option>
                  <option value="Selesai">Selesai</option>
                  <option value="Ditolak">Ditolak</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#1A3C5E] hover:bg-slate-800 text-white font-semibold cursor-pointer"
                >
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

  // Template catatan revisi cepat yang dapat diklik
  const QUICK_REVISION_TAGS = [
    'Foto dokumentasi kegiatan belum diunggah',
    'Foto tidak mengenakan busana adat lengkap / selempang',
    'Uraian tugas dan hasil kegiatan terlalu singkat',
    'Bukti presensi/kehadiran belum dilampirkan',
    'Format berkas LPJ tidak sesuai petunjuk teknis'
  ];

  // 8 Data dummy laporan
  const reports = penugasanList.filter(p => p.laporanDeskripsi || p.laporanStatus).slice(0, 8);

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
    setCatatanRevisi(prev => {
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
    <div className="space-y-6 animate-fade-in font-sans relative">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-2xl font-black text-[#1A3C5E]">Validasi Laporan Penugasan</h2>
        <p className="text-xs text-slate-500 mt-0.5">Daftar 8 laporan pertanggungjawaban (LPJ) kegiatan dari duta wisata yang membutuhkan verifikasi.</p>
      </div>

      {/* List Card Laporan (Nama Talent, Nama Kegiatan, Tanggal Upload) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reports.map((r) => {
          const isApproved = r.laporanStatus === 'Disetujui';
          const isRevision = r.laporanStatus === 'Revisi';

          return (
            <div 
              key={r.id} 
              className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-[#1A3C5E] transition-all flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-bold text-base text-[#1A3C5E] block">{r.talentNama}</span>
                    <span className="text-[11px] text-slate-400 font-mono">ID: {r.id}</span>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                    isApproved 
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                      : isRevision
                      ? 'bg-rose-50 text-rose-800 border-rose-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}>
                    {r.laporanStatus === 'Revisi' ? 'Perlu Revisi' : r.laporanStatus || 'Menunggu Validasi'}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Nama Kegiatan</span>
                  <p className="font-semibold text-xs text-slate-800">{r.kegiatanNama}</p>
                </div>

                {isRevision && r.catatanSdm && (
                  <div className="p-2.5 rounded-xl bg-rose-50/70 border border-rose-200 text-rose-800 text-[11px] flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-bold block text-[10px] uppercase text-rose-700">Catatan Revisi SDM:</strong>
                      <span>{r.catatanSdm}</span>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3 text-xs text-slate-500 font-mono pt-1">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" /> Upload: {r.laporanTanggal || r.tanggal}
                  </span>
                  <span className="flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 text-slate-400" /> {r.laporanBuktiLink || 'lpj_kegiatan.pdf'}
                  </span>
                </div>
              </div>

              {/* Tombol "Lihat Detail & Validasi" di setiap card */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-end">
                <button
                  onClick={() => handleOpenDetail(r)}
                  className="bg-[#1A3C5E] hover:bg-slate-800 text-white font-bold py-2 px-4 rounded-xl text-xs flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" /> Lihat Detail & Validasi
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal Detail & Validasi / Form Revisi (Single Container Multi-step untuk menghindari tabrakan modal) */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto">
            {modalMode === 'DETAIL' ? (
              // ==================== MODE 1: PENINJAUAN LAPORAN ====================
              <div>
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-base text-[#1A3C5E]">Verifikasi Laporan Kegiatan</h3>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        selectedReport.laporanStatus === 'Disetujui' ? 'bg-emerald-100 text-emerald-800' :
                        selectedReport.laporanStatus === 'Revisi' ? 'bg-rose-100 text-rose-800' :
                        'bg-amber-100 text-amber-800'
                      }`}>
                        {selectedReport.laporanStatus || 'Menunggu Validasi'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{selectedReport.kegiatanNama}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedReport(null)} 
                    className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer rounded-lg hover:bg-slate-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="py-4 space-y-4 text-xs">
                  <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">Nama Talent</span>
                      <strong className="text-slate-800 text-sm block">{selectedReport.talentNama}</strong>
                      <span className="text-[10px] text-slate-500">Duta Wisata Cak & Ning</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">Tanggal Kegiatan</span>
                      <span className="font-mono text-slate-700 text-sm font-semibold block">{selectedReport.tanggal}</span>
                      <span className="text-[10px] text-slate-500">Waktu Pelaksanaan</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Deskripsi Kegiatan</span>
                    <p className="text-slate-700 p-3 rounded-xl bg-slate-50 border border-slate-200 leading-relaxed text-xs">
                      {selectedReport.laporanDeskripsi || 'Telah melaksanakan tugas penyambutan tamu dengan lancar dan berbusana adat lengkap.'}
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Dokumentasi / Bukti Foto</span>
                    <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-[#1A3C5E] font-mono flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-[#1A3C5E] shrink-0" />
                        <span className="text-xs font-semibold">{selectedReport.laporanBuktiLink || 'bukti_dokumentasi_foto.jpg'}</span>
                      </div>
                      <span className="text-[10px] font-bold bg-[#1A3C5E] text-white px-2 py-0.5 rounded">Lampiran Sah</span>
                    </div>
                  </div>

                  {selectedReport.catatanSdm && (
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900">
                      <span className="text-[10px] font-bold uppercase block text-amber-700 mb-0.5">Catatan Revisi Sebelumnya:</span>
                      <p className="text-xs leading-relaxed">{selectedReport.catatanSdm}</p>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setSelectedReport(null)}
                    className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer text-xs"
                  >
                    Tutup
                  </button>
                  
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleOpenRevisionForm}
                      className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold cursor-pointer text-xs flex items-center gap-1.5 transition-colors shadow-xs"
                    >
                      <AlertTriangle className="w-3.5 h-3.5" /> Tolak / Minta Revisi
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApprove(selectedReport.id, selectedReport)}
                      className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer text-xs flex items-center gap-1.5 transition-colors shadow-xs"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Setujui Laporan
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              // ==================== MODE 2: FORM CATATAN REVISI (INLINE MODAL) ====================
              <form onSubmit={handleSubmitRevision} className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-base text-red-700">Formulir Catatan Revisi Laporan</h3>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-800">
                        Perlu Perbaikan Talent
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Kegiatan: <strong className="text-slate-700">{selectedReport.kegiatanNama}</strong> &bull; Talent: <strong className="text-slate-700">{selectedReport.talentNama}</strong>
                    </p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setModalMode('DETAIL')} 
                    className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer rounded-lg hover:bg-slate-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-3 bg-red-50/80 border border-red-200 rounded-xl text-red-800 text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    Tuliskan instruksi atau alasan penolakan secara jelas. Laporan akan dikembalikan ke dashboard talent agar dapat diperbaiki sebelum honor diajukan ke Bendahara.
                  </p>
                </div>

                {/* Error Banner */}
                {revisionError && (
                  <div className="p-3 bg-red-100 border border-red-300 text-red-900 rounded-xl text-xs font-semibold flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-700 shrink-0" />
                    <span>{revisionError}</span>
                  </div>
                )}

                {/* Template Catatan Cepat (Quick Select Chips) */}
                <div className="space-y-1.5">
                  <label className="block text-slate-600 font-bold text-xs">
                    Template Catatan Cepat <span className="text-[10px] font-normal text-slate-400">(Klik untuk menambahkan ke catatan):</span>
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_REVISION_TAGS.map((tag, idx) => {
                      const isSelected = catatanRevisi.includes(tag);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleToggleTag(tag)}
                          className={`text-[11px] px-2.5 py-1 rounded-lg border text-left cursor-pointer transition-all ${
                            isSelected
                              ? 'bg-red-600 text-white border-red-600 font-semibold shadow-xs'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                          }`}
                        >
                          + {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Input Textarea Catatan Revisi */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="block text-slate-700 font-bold text-xs">Catatan / Alasan Revisi untuk Talent *</label>
                    <span className="text-[10px] font-mono text-slate-400">{catatanRevisi.length} karakter</span>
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
                    className="w-full p-3 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600"
                  />
                </div>

                {/* Opsi Tambahan Form */}
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sendNotificationToTalent}
                      onChange={(e) => setSendNotificationToTalent(e.target.checked)}
                      className="rounded text-[#1A3C5E] focus:ring-[#1A3C5E]"
                    />
                    <span className="text-slate-700 font-medium">Kirim notifikasi otomatis ke akun talent terkait</span>
                  </label>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                    <span className="text-slate-600 text-[11px] font-medium">Batas Waktu Perbaikan:</span>
                    <select
                      value={deadlineRevisi}
                      onChange={(e) => setDeadlineRevisi(e.target.value)}
                      className="text-xs py-1 px-2.5 rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-[#1A3C5E]"
                    >
                      <option value="1x24 Jam">1x24 Jam (Mendesak)</option>
                      <option value="2x24 Jam">2x24 Jam (Standar Paguyuban)</option>
                      <option value="3x24 Jam">3x24 Jam (Fleksibel)</option>
                    </select>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setModalMode('DETAIL')}
                    className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer text-xs flex items-center gap-1.5 transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Peninjauan
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold cursor-pointer text-xs flex items-center gap-1.5 transition-colors shadow-xs"
                  >
                    <Send className="w-3.5 h-3.5" /> Kirim Catatan Revisi ke Talent
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Toast Notification (Ganti alert bawaan) */}
      {toastMessage && (
        <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-3 rounded-xl shadow-2xl border text-xs flex items-center gap-3 animate-in fade-in slide-in-from-bottom-3 duration-200 ${
          toastMessage.type === 'success' 
            ? 'bg-[#1A3C5E] text-white border-emerald-400' 
            : 'bg-rose-900 text-white border-rose-400'
        }`}>
          {toastMessage.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-300 shrink-0" />
          )}
          <span className="font-semibold">{toastMessage.text}</span>
          <button 
            onClick={() => setToastMessage(null)}
            className="text-slate-300 hover:text-white p-0.5 rounded cursor-pointer ml-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
