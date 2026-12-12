import React, { useState } from 'react';
import { Client, Sponsor, PengajuanPenugasan, User, Penugasan } from '../types';
import {
  Building2,
  Handshake,
  Plus,
  Edit2,
  Trash2,
  Eye,
  CheckCircle2,
  Clock,
  XCircle,
  Users,
  Calendar,
  FileText,
  ChevronRight,
  X,
  Newspaper,
  Star,
  Award,
  Phone,
  ExternalLink,
  MapPin,
  TrendingUp,
  Check,
  AlertCircle,
  Globe,
  Copy,
  Send,
  Search,
  Briefcase
} from 'lucide-react';
import { DeleteConfirmModal } from './DeleteConfirmModal';

// ============================================================================
// 1. DASHBOARD HUMAS (4 Kartu Statistik + Tabel Pengajuan Terbaru 5 Data)
// ============================================================================
interface HumasDashboardProps {
  clients: Client[];
  sponsors: Sponsor[];
  pengajuanList: PengajuanPenugasan[];
  onNavigateToScreen: (screenId: string) => void;
}

export function HumasDashboard({
  clients,
  sponsors,
  pengajuanList,
  onNavigateToScreen
}: HumasDashboardProps) {
  const recentPengajuan = pengajuanList.slice(0, 5);

  return (
    <div className="space-y-6 font-sans">
      <div className="border-b border-base-300 pb-4">
        <h2 className="text-2xl font-bold tracking-tight text-base-content">Dashboard Humas & Kemitraan</h2>
        <p className="text-xs text-base-content/60 mt-1">
          Ringkasan kerjasama instansi, kemitraan sponsor, publikasi, dan berkas pengajuan acara.
        </p>
      </div>

      {/* 4 Kartu Statistik (Total Client, Total Sponsor, Total Pengajuan, Total Artikel) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigateToScreen('HUMAS_CLIENTS')}
          className="card bg-base-100 border border-base-300 rounded-lg p-5 hover:border-primary transition-colors text-left cursor-pointer"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="text-xs text-base-content/60 font-semibold uppercase tracking-wider block">Total Client</span>
              <span className="text-2xl font-bold text-primary font-mono tabular-nums block">
                {clients.length || 12} Mitra
              </span>
              <p className="text-[11px] text-base-content/50">Instansi Pemkot & Korporasi</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateToScreen('HUMAS_SPONSORS')}
          className="card bg-base-100 border border-base-300 rounded-lg p-5 hover:border-primary transition-colors text-left cursor-pointer"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="text-xs text-base-content/60 font-semibold uppercase tracking-wider block">Total Sponsor</span>
              <span className="text-2xl font-bold text-warning font-mono tabular-nums block">
                {sponsors.length || 10} Brand
              </span>
              <p className="text-[11px] text-base-content/50">Uang, Barang & Media</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-warning/10 text-warning flex items-center justify-center shrink-0">
              <Handshake className="w-5 h-5" />
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateToScreen('HUMAS_PENGAJUAN')}
          className="card bg-base-100 border border-base-300 rounded-lg p-5 hover:border-primary transition-colors text-left cursor-pointer"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="text-xs text-base-content/60 font-semibold uppercase tracking-wider block">Total Pengajuan</span>
              <span className="text-2xl font-bold text-info font-mono tabular-nums block">
                {pengajuanList.length || 10} Agenda
              </span>
              <p className="text-[11px] text-base-content/50">Masuk Siklus Penugasan</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-info/10 text-info flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
        </button>

        <div className="card bg-base-100 border border-base-300 rounded-lg p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="space-y-1">
              <span className="text-xs text-base-content/60 font-semibold uppercase tracking-wider block">Total Artikel</span>
              <span className="text-2xl font-bold text-success font-mono tabular-nums block">8 Publikasi</span>
              <p className="text-[11px] text-base-content/50">Rilis Berita Pers & Web</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-success/10 text-success flex items-center justify-center shrink-0">
              <Newspaper className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Tabel Ringkasan "Pengajuan Terbaru" (5 Data) */}
      <div className="card bg-base-100 border border-base-300 rounded-lg overflow-hidden">
        <div className="p-4 border-b border-base-300 flex items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-sm text-base-content">Ringkasan Pengajuan Terbaru</h3>
            <p className="text-xs text-base-content/60">5 berkas permohonan penugasan duta wisata yang paling baru diterima.</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateToScreen('HUMAS_PENGAJUAN')}
            className="btn btn-ghost btn-xs text-primary font-semibold gap-1"
          >
            Lihat Semua ({pengajuanList.length || 10}) <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="table table-sm w-full text-xs">
            <thead>
              <tr className="bg-base-200 text-base-content/70 uppercase tracking-wider text-[11px] border-b border-base-300">
                <th className="w-12 text-center">No</th>
                <th>Nama Kegiatan</th>
                <th>Tanggal</th>
                <th>Client Pengusul</th>
                <th className="text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentPengajuan.map((p, idx) => {
                let badgeClass = 'badge-info';
                if (p.status === 'Disetujui') badgeClass = 'badge-success';
                if (p.status === 'Diajukan ke SDM' || p.status === 'Menunggu') badgeClass = 'badge-warning';
                if (p.status === 'Dibatalkan' || p.status === 'Ditolak') badgeClass = 'badge-error';

                return (
                  <tr key={p.id} className="hover:bg-base-200/60 transition-colors border-b border-base-200 last:border-b-0">
                    <td className="text-center font-mono tabular-nums text-base-content/50 font-semibold">{idx + 1}</td>
                    <td className="font-semibold text-base-content">{p.namaKegiatan}</td>
                    <td className="font-mono tabular-nums text-base-content/70 whitespace-nowrap">{p.tanggal}</td>
                    <td className="text-base-content/70">{p.client}</td>
                    <td className="text-center">
                      <span className={`badge badge-sm badge-outline font-semibold ${badgeClass}`}>
                        {p.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. HALAMAN LIHAT DATA CLIENT (Read-Only + Modal Detail Klien)
// ============================================================================
interface HumasClientsProps {
  clients: Client[];
  onAddClient?: (c: Client) => void;
  onUpdateClient?: (c: Client) => void;
  onDeleteClient?: (id: string) => void;
}

export function HumasClients({ clients }: HumasClientsProps) {
  const [selectedClientDetail, setSelectedClientDetail] = useState<Client | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const filteredClients = clients;

  const handleCopyText = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-base-300 pb-4">
        <div>
          <span className="badge badge-sm badge-outline border-base-300 text-base-content/70 font-semibold uppercase tracking-wider mb-1.5">
            Mode Lihat Saja (Read-Only)
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-base-content">Lihat Data Client</h2>
          <p className="text-xs text-base-content/60 mt-1">
            Daftar instansi mitra & akun External yang sudah terdaftar. Klik baris klien untuk melihat detail kemitraan.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 bg-base-100 px-4 py-3 rounded-lg border border-base-300">
        <span className="text-xs text-base-content/70 font-medium">
          Daftar Instansi & Mitra Terdaftar (Klik baris untuk melihat profil lengkap)
        </span>
        <span className="text-xs text-base-content/60 font-mono tabular-nums">
          Total: <strong className="text-base-content">{filteredClients.length}</strong> Client
        </span>
      </div>

      {/* Tabel Read-Only */}
      <div className="card bg-base-100 border border-base-300 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table table-sm w-full text-xs">
            <thead>
              <tr className="bg-base-200 text-base-content/70 uppercase tracking-wider text-[11px] border-b border-base-300">
                <th className="w-12 text-center">No</th>
                <th>Nama Instansi</th>
                <th>Kontak Person</th>
                <th>Telepon</th>
                <th>Email</th>
                <th className="text-center">Detail</th>
              </tr>
            </thead>
            <tbody>
              {filteredClients.map((client, idx) => (
                <tr
                  key={client.id}
                  onClick={() => setSelectedClientDetail(client)}
                  className="hover:bg-base-200/70 cursor-pointer transition-colors border-b border-base-200 last:border-b-0"
                >
                  <td className="text-center font-mono tabular-nums text-base-content/50 font-semibold">{idx + 1}</td>
                  <td className="max-w-xs">
                    <div className="font-semibold text-base-content">{client.namaInstansi}</div>
                    <span className="text-[11px] text-base-content/50">Klik untuk melihat detail profil</span>
                  </td>
                  <td className="font-medium text-base-content/80">{client.kontakPerson}</td>
                  <td className="font-mono tabular-nums text-base-content/70">{client.telepon}</td>
                  <td className="text-base-content/70">{client.email}</td>
                  <td className="text-center">
                    <div className="flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => setSelectedClientDetail(client)}
                        className="btn btn-outline btn-xs border-base-300 hover:border-primary hover:bg-primary/5 text-base-content gap-1"
                        title="Lihat Detail Client"
                      >
                        <Eye className="w-3 h-3" /> Detail
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Detail Client Mitra */}
      {selectedClientDetail && (
        <div
          className="modal modal-open bg-black/50"
          onClick={() => setSelectedClientDetail(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="modal-box max-w-xl w-full rounded-lg border border-base-300 bg-base-100 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="flex justify-between items-start border-b border-base-300 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="badge badge-sm badge-outline badge-success font-semibold uppercase">
                      {selectedClientDetail.status || 'Aktif'}
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-base-content/50">
                      ID: #{selectedClientDetail.id}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-base-content mt-1">
                    {selectedClientDetail.namaInstansi}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedClientDetail(null)}
                className="btn btn-ghost btn-sm btn-square text-base-content/60"
                title="Tutup Modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Konten Detail Client */}
            <div className="py-4 space-y-4 text-xs max-h-[70vh] overflow-y-auto pr-1">
              <div className="p-3.5 rounded-lg bg-base-200 border border-base-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-semibold text-base-content/50 uppercase tracking-wider block">
                    Kategori Lembaga Mitra
                  </span>
                  <span className="text-xs font-bold text-base-content mt-0.5 block">
                    {selectedClientDetail.namaInstansi.toLowerCase().includes('dinas') ||
                    selectedClientDetail.namaInstansi.toLowerCase().includes('provinsi') ||
                    selectedClientDetail.namaInstansi.toLowerCase().includes('biro')
                      ? 'Pemerintah Provinsi / Kedinasan Pemkot Surabaya'
                      : selectedClientDetail.namaInstansi.toLowerCase().includes('hotel')
                      ? 'Hospitality / Perhotelan Bintang Surabaya'
                      : selectedClientDetail.namaInstansi.toLowerCase().includes('universitas')
                      ? 'Lembaga Akademik & Perguruan Tinggi'
                      : 'Korporasi Swasta & Pusat Perbelanjaan'}
                  </span>
                </div>
                <div className="sm:text-right">
                  <span className="text-[10px] font-semibold text-base-content/50 uppercase tracking-wider block">
                    Status Kerjasama
                  </span>
                  <span className="text-xs font-semibold text-success flex items-center gap-1 sm:justify-end mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> Kemitraan Terverifikasi
                  </span>
                </div>
              </div>

              {/* Informasi Kontak & PIC */}
              <div>
                <h4 className="font-bold text-base-content/80 text-[11px] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-primary" /> Informasi Kontak & Penanggung Jawab
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="p-3 bg-base-100 rounded-lg border border-base-300">
                    <span className="text-[10px] text-base-content/50 uppercase font-semibold block">Kontak Person (PIC)</span>
                    <span className="font-semibold text-base-content text-xs mt-0.5 block">
                      {selectedClientDetail.kontakPerson}
                    </span>
                  </div>
                  <div className="p-3 bg-base-100 rounded-lg border border-base-300">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-base-content/50 uppercase font-semibold block">Nomor Telepon</span>
                      <button
                        type="button"
                        onClick={() => handleCopyText(selectedClientDetail.telepon, 'telepon')}
                        className="text-[11px] text-primary hover:underline flex items-center gap-1 cursor-pointer font-medium"
                      >
                        <Copy className="w-3 h-3" />
                        {copiedField === 'telepon' ? 'Tersalin' : 'Salin'}
                      </button>
                    </div>
                    <span className="font-mono tabular-nums font-semibold text-base-content text-xs mt-0.5 block">
                      {selectedClientDetail.telepon}
                    </span>
                  </div>
                  <div className="p-3 bg-base-100 rounded-lg border border-base-300 sm:col-span-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-base-content/50 uppercase font-semibold block">Email Resmi</span>
                      <button
                        type="button"
                        onClick={() => handleCopyText(selectedClientDetail.email, 'email')}
                        className="text-[11px] text-primary hover:underline flex items-center gap-1 cursor-pointer font-medium"
                      >
                        <Copy className="w-3 h-3" />
                        {copiedField === 'email' ? 'Tersalin' : 'Salin'}
                      </button>
                    </div>
                    <span className="font-mono text-base-content text-xs mt-0.5 block">{selectedClientDetail.email}</span>
                  </div>
                  <div className="p-3 bg-base-100 rounded-lg border border-base-300 sm:col-span-2">
                    <span className="text-[10px] text-base-content/50 uppercase font-semibold flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> Alamat Kantor / Instansi
                    </span>
                    <span className="text-base-content/80 text-xs mt-1 block leading-relaxed">
                      {selectedClientDetail.alamat || 'Alamat lengkap belum dicatat pada database sistem.'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Riwayat Interaksi & Kemitraan */}
              <div>
                <h4 className="font-bold text-base-content/80 text-[11px] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-primary" /> Riwayat Penugasan & Kolaborasi Terakhir
                </h4>
                <div className="bg-base-200 rounded-lg border border-base-300 p-3 space-y-2">
                  {selectedClientDetail.catatanInteraksi && selectedClientDetail.catatanInteraksi.length > 0 ? (
                    selectedClientDetail.catatanInteraksi.map((note, nIdx) => (
                      <div key={nIdx} className="flex items-start gap-2.5 text-xs text-base-content/80 bg-base-100 p-2.5 rounded-lg border border-base-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                        <span className="leading-relaxed">{note}</span>
                      </div>
                    ))
                  ) : (
                    <div className="text-base-content/60 italic text-xs py-2 text-center">
                      Belum ada catatan interaksi khusus. Kemitraan ini terdaftar sebagai rekanan aktif Paguyuban Cak & Ning Surabaya.
                    </div>
                  )}
                </div>
              </div>

              {/* Ketentuan Penugasan Humas */}
              <div className="alert alert-info rounded-lg text-xs">
                <div className="space-y-1">
                  <span className="font-bold block">Ketentuan Kemitraan Humas Paguyuban:</span>
                  <p>• Permohonan kehadiran Duta Wisata diajukan selambatnya H-3 sebelum tanggal pelaksanaan event.</p>
                  <p>• Seluruh penugasan akan diverifikasi dan di-plotting personilnya melalui koordinasi bersama Divisi SDM.</p>
                </div>
              </div>
            </div>

            {/* Footer Modal (Read-Only) */}
            <div className="flex items-center justify-between gap-2 pt-4 border-t border-base-300">
              <span className="text-[11px] text-base-content/50 italic">Data client bersifat read-only (hanya lihat).</span>
              <button
                type="button"
                onClick={() => setSelectedClientDetail(null)}
                className="btn btn-primary btn-sm rounded-lg"
              >
                Tutup Detail
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 3. HALAMAN KELOLA SPONSOR (10 Data Dummy + Tombol Tambah, Edit & Hapus)
// ============================================================================
interface HumasSponsorsProps {
  sponsors: Sponsor[];
  onAddSponsor: (s: Sponsor) => void;
  onUpdateSponsor: (s: Sponsor) => void;
  onDeleteSponsor: (id: string) => void;
}

export function HumasSponsors({ sponsors, onAddSponsor, onUpdateSponsor, onDeleteSponsor }: HumasSponsorsProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSponsor, setEditingSponsor] = useState<Sponsor | null>(null);
  const [sponsorToDelete, setSponsorToDelete] = useState<Sponsor | null>(null);
  const [selectedSponsorDetail, setSelectedSponsorDetail] = useState<Sponsor | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const [formSponsor, setFormSponsor] = useState('');
  const [formJenis, setFormJenis] = useState<'Uang' | 'Barang' | 'Media'>('Uang');
  const [formKontak, setFormKontak] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const sponsorList = sponsors.slice(0, 10);
  const filtered = sponsorList;

  const handleCopyText = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleOpenAdd = () => {
    setEditingSponsor(null);
    setFormSponsor('');
    setFormJenis('Uang');
    setFormKontak('');
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (s: Sponsor) => {
    setEditingSponsor(s);
    setFormSponsor(s.namaSponsor);
    const jenis = s.jenisSponsorship === 'Media Partner' ? 'Media' : s.jenisSponsorship === 'Pendukung' ? 'Barang' : 'Uang';
    setFormJenis(jenis);
    setFormKontak(s.kontakPerson + ' (' + s.telepon + ')');
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formSponsor.trim() || !formKontak.trim()) {
      setFormError('Mohon isi nama perusahaan sponsor dan kontak PIC!');
      return;
    }
    setFormError(null);

    if (editingSponsor) {
      onUpdateSponsor({
        ...editingSponsor,
        namaSponsor: formSponsor,
        jenisSponsorship: formJenis === 'Media' ? 'Media Partner' : formJenis === 'Barang' ? 'Pendukung' : 'Utama',
        kontakPerson: formKontak
      });
    } else {
      onAddSponsor({
        id: 's_' + Date.now(),
        namaSponsor: formSponsor,
        jenisSponsorship: formJenis === 'Media' ? 'Media Partner' : formJenis === 'Barang' ? 'Pendukung' : 'Utama',
        kontakPerson: formKontak,
        telepon: '0812-9988-7766'
      });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-base-300 pb-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-base-content">Kelola Sponsor</h2>
          <p className="text-xs text-base-content/60 mt-1">
            Daftar 10 sponsor resmi pendukung kegiatan Duta Wisata Cak & Ning Surabaya. Klik salah satu sponsor untuk melihat detail kontribusi & MoU.
          </p>
        </div>
        <button
          type="button"
          onClick={handleOpenAdd}
          className="btn btn-primary btn-sm rounded-lg gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Tambah Sponsor
        </button>
      </div>

      <div className="flex items-center justify-between gap-4 bg-base-100 px-4 py-3 rounded-lg border border-base-300">
        <span className="text-xs text-base-content/70 font-medium">
          Daftar Rekanan Sponsor & Mitra Pendukung (Pilih untuk melihat detail kemitraan)
        </span>
        <span className="text-xs text-base-content/60 font-mono tabular-nums">
          Total: <strong className="text-base-content">{filtered.length}</strong> Brand Sponsor
        </span>
      </div>

      {/* Tabel */}
      <div className="card bg-base-100 border border-base-300 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table table-sm w-full text-xs">
            <thead>
              <tr className="bg-base-200 text-base-content/70 uppercase tracking-wider text-[11px] border-b border-base-300">
                <th className="w-12 text-center">No</th>
                <th>Nama Sponsor</th>
                <th>Jenis Sponsorship</th>
                <th>Kontak</th>
                <th className="text-center">Aksi Humas</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((sponsor, idx) => {
                const jenisDisplay =
                  sponsor.jenisSponsorship === 'Media Partner'
                    ? 'Media'
                    : sponsor.jenisSponsorship === 'Pendukung'
                    ? 'Barang'
                    : 'Uang (Dana Tunai)';
                let badgeStyle = 'badge-info';
                if (jenisDisplay === 'Media') badgeStyle = 'badge-neutral';
                if (jenisDisplay === 'Barang') badgeStyle = 'badge-warning';

                return (
                  <tr
                    key={sponsor.id}
                    onClick={() => setSelectedSponsorDetail(sponsor)}
                    className="hover:bg-base-200/70 cursor-pointer transition-colors border-b border-base-200 last:border-b-0"
                  >
                    <td className="text-center font-mono tabular-nums text-base-content/50 font-semibold">{idx + 1}</td>
                    <td>
                      <div className="font-semibold text-base-content">{sponsor.namaSponsor}</div>
                      <span className="text-[11px] text-base-content/50">Klik untuk melihat detail MoU & Benefit</span>
                    </td>
                    <td>
                      <span className={`badge badge-sm badge-outline font-semibold ${badgeStyle}`}>
                        {jenisDisplay}
                      </span>
                    </td>
                    <td className="text-base-content/70">
                      <span className="font-medium text-base-content block">{sponsor.kontakPerson}</span>
                      <span className="font-mono tabular-nums text-[11px] text-base-content/50">{sponsor.telepon}</span>
                    </td>
                    <td className="text-center">
                      <div className="flex items-center justify-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => setSelectedSponsorDetail(sponsor)}
                          className="btn btn-outline btn-xs border-base-300 hover:border-primary text-base-content gap-1"
                          title="Lihat Detail Sponsor"
                        >
                          <Eye className="w-3 h-3" /> Detail
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(sponsor)}
                          className="btn btn-outline btn-xs border-base-300 hover:border-primary text-primary gap-1"
                          title="Edit Data Sponsor"
                        >
                          <Edit2 className="w-3 h-3" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setSponsorToDelete(sponsor)}
                          className="btn btn-outline btn-error btn-xs gap-1"
                          title="Hapus Sponsor"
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

      {/* Modal Detail Sponsor */}
      {selectedSponsorDetail && (
        <div
          className="modal modal-open bg-black/50"
          onClick={() => setSelectedSponsorDetail(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="modal-box max-w-xl w-full rounded-lg border border-base-300 bg-base-100 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start border-b border-base-300 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-warning/10 border border-warning/20 flex items-center justify-center text-warning shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="badge badge-sm badge-outline badge-info font-semibold uppercase">
                      {selectedSponsorDetail.jenisSponsorship}
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-base-content/50">
                      ID: #{selectedSponsorDetail.id}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-base-content mt-1">
                    {selectedSponsorDetail.namaSponsor}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSponsorDetail(null)}
                className="btn btn-ghost btn-sm btn-square text-base-content/60"
                title="Tutup Modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-4 space-y-4 text-xs max-h-[70vh] overflow-y-auto pr-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 bg-base-200 rounded-lg border border-base-300">
                  <span className="text-[10px] text-base-content/50 uppercase font-semibold block">
                    Estimasi Nilai Kontribusi / MoU
                  </span>
                  <span className="text-base font-bold text-base-content font-mono tabular-nums mt-0.5 block">
                    {selectedSponsorDetail.nominalDukungan && selectedSponsorDetail.nominalDukungan > 0
                      ? `Rp ${selectedSponsorDetail.nominalDukungan.toLocaleString('id-ID')}`
                      : 'Fasilitas Produk & In-Kind'}
                  </span>
                  <span className="text-[11px] text-base-content/50 block mt-0.5">Tahun Anggaran 2026/2027</span>
                </div>
                <div className="p-3.5 bg-base-200 rounded-lg border border-base-300">
                  <span className="text-[10px] text-base-content/50 uppercase font-semibold block">
                    Status Legalitas Kemitraan
                  </span>
                  <span className="text-xs font-semibold text-success mt-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" /> MoU Kerjasama Aktif
                  </span>
                  <span className="text-[11px] text-base-content/50 block mt-0.5">Sie Humas & Kemitraan Resmi</span>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-base-content/80 text-[11px] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-primary" /> Kontak Person Perusahaan (PIC)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="p-3 bg-base-100 rounded-lg border border-base-300">
                    <span className="text-[10px] text-base-content/50 uppercase font-semibold block">Nama PIC / Jabatan</span>
                    <span className="font-semibold text-base-content text-xs mt-0.5 block">
                      {selectedSponsorDetail.kontakPerson}
                    </span>
                  </div>
                  <div className="p-3 bg-base-100 rounded-lg border border-base-300">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-base-content/50 uppercase font-semibold block">
                        Telepon / WhatsApp
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyText(selectedSponsorDetail.telepon, 'teleponSponsor')}
                        className="text-[11px] text-primary hover:underline flex items-center gap-1 cursor-pointer font-medium"
                      >
                        <Copy className="w-3 h-3" />
                        {copiedField === 'teleponSponsor' ? 'Tersalin' : 'Salin'}
                      </button>
                    </div>
                    <span className="font-mono tabular-nums font-semibold text-base-content text-xs mt-0.5 block">
                      {selectedSponsorDetail.telepon}
                    </span>
                  </div>
                  <div className="p-3 bg-base-100 rounded-lg border border-base-300 sm:col-span-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-base-content/50 uppercase font-semibold block">Email Korespondensi</span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyText(selectedSponsorDetail.email || 'sponsorship@cakning.org', 'emailSponsor')
                        }
                        className="text-[11px] text-primary hover:underline flex items-center gap-1 cursor-pointer font-medium"
                      >
                        <Copy className="w-3 h-3" />
                        {copiedField === 'emailSponsor' ? 'Tersalin' : 'Salin'}
                      </button>
                    </div>
                    <span className="font-mono text-base-content text-xs mt-0.5 block">
                      {selectedSponsorDetail.email || 'sponsorship@cakning.org'}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-base-content/80 text-[11px] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Handshake className="w-3.5 h-3.5 text-primary" /> Komitmen Kerjasama & Benefit Sponsor
                </h4>
                <div className="p-3.5 rounded-lg bg-base-200 border border-base-300 space-y-2">
                  <p className="text-base-content/80 leading-relaxed font-medium">
                    {selectedSponsorDetail.keterangan ||
                      'Kerjasama sponsorship resmi paguyuban untuk mendukung pembinaan duta wisata dan promosi pariwisata Surabaya.'}
                  </p>

                  <div className="pt-2 border-t border-base-300 space-y-1.5">
                    <span className="text-[10px] font-bold text-base-content/60 uppercase tracking-wider block">
                      Deliverables Kemitraan:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-base-content/80">
                      <div className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-success shrink-0" />
                        <span>Penempatan Logo pada Backdrop Resmi</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-success shrink-0" />
                        <span>Ad-libs Mention oleh MC Cak & Ning</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-success shrink-0" />
                        <span>Display Booth & Sampling Produk</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-success shrink-0" />
                        <span>Dokumentasi Laporan LPJ Humas</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-4 border-t border-base-300">
              <button
                type="button"
                onClick={() => {
                  const sponsor = selectedSponsorDetail;
                  setSelectedSponsorDetail(null);
                  handleOpenEdit(sponsor);
                }}
                className="btn btn-outline btn-sm border-base-300 text-primary gap-1.5 rounded-lg"
              >
                <Edit2 className="w-3.5 h-3.5" /> Edit Data Sponsor
              </button>
              <button
                type="button"
                onClick={() => setSelectedSponsorDetail(null)}
                className="btn btn-primary btn-sm rounded-lg"
              >
                Tutup Detail
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal CRUD Sponsor */}
      {isModalOpen && (
        <div className="modal modal-open bg-black/50" role="dialog" aria-modal="true">
          <div className="modal-box max-w-md w-full rounded-lg border border-base-300 bg-base-100 p-6">
            <div className="flex justify-between items-center border-b border-base-300 pb-3">
              <h3 className="font-bold text-base text-base-content">
                {editingSponsor ? 'Edit Data Sponsor' : 'Tambah Sponsor Baru'}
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
                <label className="block text-base-content font-semibold mb-1">Nama Perusahaan Sponsor *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: PT Bank Jatim"
                  value={formSponsor}
                  onChange={(e) => setFormSponsor(e.target.value)}
                  className="input input-bordered input-sm w-full rounded-lg"
                />
              </div>

              <div>
                <label className="block text-base-content font-semibold mb-1">Jenis Sponsorship *</label>
                <select
                  value={formJenis}
                  onChange={(e) => setFormJenis(e.target.value as 'Uang' | 'Barang' | 'Media')}
                  className="select select-bordered select-sm w-full rounded-lg"
                >
                  <option value="Uang">Uang (Sponsorship Tunai / Finansial)</option>
                  <option value="Barang">Barang (Produk / Refreshment / Transportasi)</option>
                  <option value="Media">Media (Publikasi Radio, Cetak & Digital)</option>
                </select>
              </div>

              <div>
                <label className="block text-base-content font-semibold mb-1">Kontak Person & Telepon *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Bpk. Agus Setiawan (0812-3344-5566)"
                  value={formKontak}
                  onChange={(e) => setFormKontak(e.target.value)}
                  className="input input-bordered input-sm w-full rounded-lg"
                />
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
                  Simpan Sponsor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Hapus Sponsor */}
      <DeleteConfirmModal
        isOpen={sponsorToDelete !== null}
        onClose={() => setSponsorToDelete(null)}
        onConfirm={() => {
          if (sponsorToDelete) {
            onDeleteSponsor(sponsorToDelete.id);
            setSponsorToDelete(null);
          }
        }}
        title="Hapus Mitra Sponsor"
        itemType="Mitra Kemitraan"
        itemName={sponsorToDelete?.namaSponsor}
        message="Apakah Anda yakin ingin menghapus mitra sponsor ini? Seluruh data dukungan dan kontak person akan dihapus."
        confirmButtonText="Ya, Hapus Sponsor"
      />
    </div>
  );
}

// ============================================================================
// 4. HALAMAN VALIDASI PENGAJUAN KEGIATAN (Setujui / Tolak dengan Alasan Penolakan)
// ============================================================================
interface HumasPengajuanProps {
  pengajuanList: PengajuanPenugasan[];
  talents: User[];
  onAddPengajuan: (p: PengajuanPenugasan) => void;
  onUpdatePengajuan: (p: PengajuanPenugasan) => void;
  onCancelPengajuan: (id: string) => void;
  onApprovePengajuan?: (id: string) => void;
  onRejectPengajuan?: (id: string, alasan: string) => void;
}

export function HumasPengajuanPenugasan({
  pengajuanList,
  onAddPengajuan,
  onUpdatePengajuan,
  onCancelPengajuan,
  onApprovePengajuan,
  onRejectPengajuan
}: HumasPengajuanProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<PengajuanPenugasan | null>(null);
  const [pengajuanToCancel, setPengajuanToCancel] = useState<PengajuanPenugasan | null>(null);
  const [pengajuanToReject, setPengajuanToReject] = useState<PengajuanPenugasan | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [rejectError, setRejectError] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<{ type: 'success' | 'warning'; text: string } | null>(null);
  const [selectedPengajuanDetail, setSelectedPengajuanDetail] = useState<PengajuanPenugasan | null>(null);
  const [isCopiedSummary, setIsCopiedSummary] = useState(false);

  const [formNama, setFormNama] = useState('');
  const [formTanggal, setFormTanggal] = useState('');
  const [formClient, setFormClient] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const filtered = pengajuanList;

  const showToast = (type: 'success' | 'warning', text: string) => {
    setToastMsg({ type, text });
    setTimeout(() => setToastMsg(null), 3500);
  };

  const handleApprove = (item: PengajuanPenugasan) => {
    if (onApprovePengajuan) {
      onApprovePengajuan(item.id);
    } else {
      onUpdatePengajuan({ ...item, status: 'Disetujui', alasanPenolakan: undefined });
    }
    if (selectedPengajuanDetail?.id === item.id) {
      setSelectedPengajuanDetail({ ...item, status: 'Disetujui', alasanPenolakan: undefined });
    }
    showToast('success', `Pengajuan "${item.namaKegiatan}" berhasil disetujui dan diteruskan ke SDM untuk plotting talent.`);
  };

  const handleOpenRejectModal = (item: PengajuanPenugasan) => {
    setPengajuanToReject(item);
    setRejectReason(item.alasanPenolakan || '');
    setRejectError(null);
  };

  const handleConfirmReject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pengajuanToReject) return;
    if (!rejectReason.trim()) {
      setRejectError('Alasan penolakan wajib diisi agar pihak External/Client mengetahui tindak lanjutnya.');
      return;
    }
    if (onRejectPengajuan) {
      onRejectPengajuan(pengajuanToReject.id, rejectReason.trim());
    } else {
      onUpdatePengajuan({ ...pengajuanToReject, status: 'Ditolak', alasanPenolakan: rejectReason.trim() });
    }
    if (selectedPengajuanDetail?.id === pengajuanToReject.id) {
      setSelectedPengajuanDetail({ ...pengajuanToReject, status: 'Ditolak', alasanPenolakan: rejectReason.trim() });
    }
    showToast('warning', `Pengajuan "${pengajuanToReject.namaKegiatan}" ditolak dengan catatan alasan.`);
    setPengajuanToReject(null);
    setRejectReason('');
    setRejectError(null);
  };

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormNama('');
    setFormTanggal(new Date().toISOString().split('T')[0]);
    setFormClient('Dinas Pariwisata Kota Surabaya');
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p: PengajuanPenugasan) => {
    setEditingItem(p);
    setFormNama(p.namaKegiatan);
    setFormTanggal(p.tanggal);
    setFormClient(p.client);
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleCopySummary = (p: PengajuanPenugasan) => {
    const text = `[Pengajuan Penugasan Humas]\nKegiatan: ${p.namaKegiatan}\nKlien: ${p.client}\nTanggal: ${p.tanggal}\nStatus: ${p.status}\nKebutuhan Talent: ${p.kebutuhanTalent || 2} Orang (Cak & Ning)\nCatatan: ${p.keterangan || 'Penugasan protokoler resmi Paguyuban Cak & Ning Surabaya'}`;
    navigator.clipboard.writeText(text);
    setIsCopiedSummary(true);
    setTimeout(() => setIsCopiedSummary(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formNama.trim() || !formTanggal.trim() || !formClient.trim()) {
      setFormError('Mohon lengkapi nama kegiatan, tanggal, dan client pemohon!');
      return;
    }
    setFormError(null);

    if (editingItem) {
      onUpdatePengajuan({
        ...editingItem,
        namaKegiatan: formNama,
        tanggal: formTanggal,
        client: formClient
      });
    } else {
      onAddPengajuan({
        id: 'pp_' + Date.now(),
        namaKegiatan: formNama,
        tanggal: formTanggal,
        client: formClient,
        status: 'Diajukan ke SDM',
        lokasi: 'Kota Surabaya',
        kebutuhanTalent: 2,
        usulanTalentNama: ['Cak Aditya Pratama', 'Ning Dania Lestari'],
        keterangan: 'Pengajuan kemitraan baru diajukan oleh Sie Humas untuk ditindaklanjuti oleh SDM.'
      });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-base-300 pb-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-base-content">Validasi Pengajuan Kegiatan</h2>
          <p className="text-xs text-base-content/60 mt-1">
            Daftar pengajuan kegiatan dari External/Client dan instansi mitra. Klik baris untuk detail, lalu pilih Setujui atau Tolak.
          </p>
        </div>
        <button
          type="button"
          onClick={handleOpenAdd}
          className="btn btn-primary btn-sm rounded-lg gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Ajukan Penugasan Baru
        </button>
      </div>

      {toastMsg && (
        <div
          className={`alert rounded-lg text-xs justify-between ${
            toastMsg.type === 'success' ? 'alert-success' : 'alert-error'
          }`}
        >
          <span className="flex items-center gap-2">
            {toastMsg.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            {toastMsg.text}
          </span>
          <button type="button" onClick={() => setToastMsg(null)} className="btn btn-ghost btn-xs btn-square">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="flex items-center justify-between gap-4 bg-base-100 px-4 py-3 rounded-lg border border-base-300">
        <span className="text-xs text-base-content/70 font-medium">
          Daftar Pengajuan Penugasan (Klik baris untuk melihat detail berkas & alasan penolakan)
        </span>
        <span className="text-xs text-base-content/60 font-mono tabular-nums">
          Total: <strong className="text-base-content">{filtered.length}</strong> Pengajuan
        </span>
      </div>

      {/* Tabel */}
      <div className="card bg-base-100 border border-base-300 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table table-sm w-full text-xs">
            <thead>
              <tr className="bg-base-200 text-base-content/70 uppercase tracking-wider text-[11px] border-b border-base-300">
                <th className="w-12 text-center">No</th>
                <th>Nama Kegiatan</th>
                <th>Tanggal</th>
                <th>Client</th>
                <th className="text-center">Status</th>
                <th className="text-center">Aksi Validasi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, idx) => {
                const isPending =
                  item.status === 'Menunggu' || item.status === 'Diajukan ke SDM' || item.status === 'Draft Usulan';
                let badgeClass = 'badge-warning';
                if (item.status === 'Disetujui') badgeClass = 'badge-success';
                if (item.status === 'Ditolak' || item.status === 'Dibatalkan') badgeClass = 'badge-error';

                return (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedPengajuanDetail(item)}
                    className="hover:bg-base-200/70 cursor-pointer transition-colors border-b border-base-200 last:border-b-0"
                  >
                    <td className="text-center font-mono tabular-nums text-base-content/50 font-semibold">{idx + 1}</td>
                    <td className="max-w-xs">
                      <div className="font-semibold text-base-content">{item.namaKegiatan}</div>
                      <span className="text-[11px] text-base-content/50">
                        {item.jenisAcara ? `${item.jenisAcara} • ` : ''}Klik untuk lihat detail
                      </span>
                    </td>
                    <td className="font-mono tabular-nums text-base-content/70 whitespace-nowrap">{item.tanggal}</td>
                    <td className="text-base-content/70 max-w-xs">{item.client}</td>
                    <td className="text-center">
                      <span className={`badge badge-sm badge-outline font-semibold ${badgeClass}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="text-center">
                      <div className="flex items-center justify-center flex-wrap gap-1.5" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={() => setSelectedPengajuanDetail(item)}
                          className="btn btn-outline btn-xs border-base-300 hover:border-primary text-base-content gap-1"
                          title="Lihat Detail Pengajuan"
                        >
                          <Eye className="w-3 h-3" /> Detail
                        </button>
                        {isPending && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleApprove(item)}
                              className="btn btn-success btn-xs text-white gap-1"
                              title="Setujui Pengajuan"
                            >
                              <Check className="w-3 h-3" /> Setujui
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOpenRejectModal(item)}
                              className="btn btn-error btn-xs text-white gap-1"
                              title="Tolak Pengajuan dengan Alasan"
                            >
                              <XCircle className="w-3 h-3" /> Tolak
                            </button>
                          </>
                        )}
                        {!isPending && item.status !== 'Dibatalkan' && item.status !== 'Ditolak' && (
                          <button
                            type="button"
                            onClick={() => setPengajuanToCancel(item)}
                            className="btn btn-outline btn-xs border-base-300 text-base-content/80 gap-1"
                            title="Batalkan Pengajuan"
                          >
                            <XCircle className="w-3 h-3" /> Batalkan
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Detail Pengajuan Penugasan */}
      {selectedPengajuanDetail && (
        <div
          className="modal modal-open bg-black/50"
          onClick={() => setSelectedPengajuanDetail(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="modal-box max-w-xl w-full rounded-lg border border-base-300 bg-base-100 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start border-b border-base-300 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`badge badge-sm badge-outline font-semibold uppercase ${
                        selectedPengajuanDetail.status === 'Disetujui'
                          ? 'badge-success'
                          : selectedPengajuanDetail.status === 'Diajukan ke SDM' ||
                            selectedPengajuanDetail.status === 'Menunggu'
                          ? 'badge-warning'
                          : selectedPengajuanDetail.status === 'Dibatalkan' ||
                            selectedPengajuanDetail.status === 'Ditolak'
                          ? 'badge-error'
                          : 'badge-info'
                      }`}
                    >
                      {selectedPengajuanDetail.status}
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-base-content/50">
                      ID: #{selectedPengajuanDetail.id}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-base-content mt-1">
                    {selectedPengajuanDetail.namaKegiatan}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPengajuanDetail(null)}
                className="btn btn-ghost btn-sm btn-square text-base-content/60"
                title="Tutup Modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-4 space-y-4 text-xs max-h-[70vh] overflow-y-auto pr-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="p-3 bg-base-100 rounded-lg border border-base-300">
                  <span className="text-[10px] text-base-content/50 uppercase font-semibold block">
                    Instansi Klien Pemohon
                  </span>
                  <span className="font-semibold text-base-content text-xs mt-0.5 block">
                    {selectedPengajuanDetail.client}
                  </span>
                </div>
                <div className="p-3 bg-base-100 rounded-lg border border-base-300">
                  <span className="text-[10px] text-base-content/50 uppercase font-semibold block">
                    Tanggal Pelaksanaan Acara
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-base-content text-xs mt-0.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-base-content/60" /> {selectedPengajuanDetail.tanggal}
                  </span>
                </div>
                <div className="p-3 bg-base-100 rounded-lg border border-base-300 sm:col-span-2">
                  <span className="text-[10px] text-base-content/50 uppercase font-semibold flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> Lokasi / Venue Kegiatan
                  </span>
                  <span className="font-medium text-base-content text-xs mt-0.5 block">
                    {selectedPengajuanDetail.lokasi || 'Surabaya, Jawa Timur (Lokasi resmi ditentukan pemohon)'}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-base-content/80 text-[11px] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-primary" /> Personel Talent yang Diusulkan Humas
                </h4>
                <div className="p-3.5 rounded-lg bg-base-200 border border-base-300 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-base-content/70 font-medium">Estimasi Kebutuhan:</span>
                    <span className="font-semibold text-base-content bg-base-100 px-2.5 py-1 rounded-lg border border-base-300 tabular-nums">
                      {selectedPengajuanDetail.kebutuhanTalent || 2} Orang Duta Wisata (Cak & Ning)
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-base-content/60 font-semibold uppercase tracking-wider block mb-1.5">
                      Rekomendasi Cak & Ning dari Humas:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedPengajuanDetail.usulanTalentNama &&
                      selectedPengajuanDetail.usulanTalentNama.length > 0 ? (
                        selectedPengajuanDetail.usulanTalentNama.map((talentName, tIdx) => (
                          <span
                            key={tIdx}
                            className="badge badge-outline border-base-300 bg-base-100 text-base-content gap-1.5 py-2.5 px-2.5 text-xs font-medium"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                            {talentName}
                          </span>
                        ))
                      ) : (
                        <span className="badge badge-outline border-base-300 bg-base-100 text-base-content gap-1.5 py-2.5 px-2.5 text-xs font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          Plotting definitif diserahkan kepada Sie SDM
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-base-content/80 text-[11px] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-primary" /> Deskripsi Tugas & Catatan Klien
                </h4>
                <div className="p-3 rounded-lg bg-base-100 border border-base-300 text-base-content/80 leading-relaxed text-xs">
                  {selectedPengajuanDetail.keterangan ||
                    'Penugasan protokoler resmi, pendampingan tamu VIP kehormatan, dan representasi duta wisata resmi Kota Surabaya.'}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-base-content/80 text-[11px] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-primary" /> Tahapan Alur Koordinasi Penugasan
                </h4>
                <div className="p-3 bg-base-200 rounded-lg border border-base-300 space-y-2">
                  <div className="flex items-center gap-2 text-base-content font-medium">
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                    <span>1. Humas menerima permohonan kemitraan dari klien & menginput data</span>
                  </div>
                  <div className="flex items-center gap-2 text-base-content font-medium">
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                        selectedPengajuanDetail.status === 'Disetujui'
                          ? 'bg-success text-white'
                          : 'bg-warning text-white'
                      }`}
                    >
                      2
                    </span>
                    <span>2. Berkas pengajuan diverifikasi oleh Sie SDM untuk plotting personel resmi</span>
                  </div>
                  <div className="flex items-center gap-2 text-base-content/60">
                    <span className="w-4 h-4 rounded-full bg-base-300 text-base-content/70 flex items-center justify-center text-[10px] font-bold shrink-0">
                      3
                    </span>
                    <span>3. SDM mengonfirmasi talent Cak & Ning terpilih untuk pelaksanaan tugas</span>
                  </div>
                  <div className="flex items-center gap-2 text-base-content/60">
                    <span className="w-4 h-4 rounded-full bg-base-300 text-base-content/70 flex items-center justify-center text-[10px] font-bold shrink-0">
                      4
                    </span>
                    <span>4. Talent menyerahkan laporan kegiatan & validasi honorarium oleh Bendahara</span>
                  </div>
                </div>
              </div>

              {selectedPengajuanDetail.alasanPenolakan && (
                <div className="p-3.5 rounded-lg bg-error/5 border border-error/30 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-error flex items-center gap-1">
                    <XCircle className="w-3.5 h-3.5" /> Alasan Penolakan Humas
                  </span>
                  <p className="text-xs text-base-content bg-base-100 p-2.5 rounded-lg border border-error/20">
                    {selectedPengajuanDetail.alasanPenolakan}
                  </p>
                </div>
              )}

              {selectedPengajuanDetail.estimasiBiaya !== undefined && (
                <div className="p-3 bg-success/5 rounded-lg border border-success/30 flex items-center justify-between text-xs">
                  <span className="text-base-content font-semibold">Estimasi Biaya dari Pemohon:</span>
                  <strong className="font-mono tabular-nums text-success">
                    Rp {selectedPengajuanDetail.estimasiBiaya.toLocaleString('id-ID')}
                  </strong>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-base-300">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopySummary(selectedPengajuanDetail)}
                  className="btn btn-outline btn-sm border-base-300 text-base-content rounded-lg gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {isCopiedSummary ? 'Tersalin!' : 'Salin Ringkasan'}
                </button>
                {(selectedPengajuanDetail.status === 'Menunggu' ||
                  selectedPengajuanDetail.status === 'Diajukan ke SDM' ||
                  selectedPengajuanDetail.status === 'Draft Usulan') && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleApprove(selectedPengajuanDetail)}
                      className="btn btn-success btn-sm text-white rounded-lg gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5" /> Setujui
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const item = selectedPengajuanDetail;
                        setSelectedPengajuanDetail(null);
                        handleOpenRejectModal(item);
                      }}
                      className="btn btn-error btn-sm text-white rounded-lg gap-1.5"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Tolak
                    </button>
                  </>
                )}
                {selectedPengajuanDetail.status !== 'Dibatalkan' && selectedPengajuanDetail.status !== 'Ditolak' && (
                  <button
                    type="button"
                    onClick={() => {
                      const item = selectedPengajuanDetail;
                      setSelectedPengajuanDetail(null);
                      handleOpenEdit(item);
                    }}
                    className="btn btn-outline btn-sm border-base-300 text-primary rounded-lg gap-1.5"
                  >
                    <Edit2 className="w-3.5 h-3.5" /> Edit Berkas
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedPengajuanDetail(null)}
                className="btn btn-primary btn-sm rounded-lg"
              >
                Tutup Detail
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Ajukan / Edit Pengajuan */}
      {isModalOpen && (
        <div className="modal modal-open bg-black/50" role="dialog" aria-modal="true">
          <div className="modal-box max-w-md w-full rounded-lg border border-base-300 bg-base-100 p-6">
            <div className="flex justify-between items-center border-b border-base-300 pb-3">
              <h3 className="font-bold text-base text-base-content">
                {editingItem ? 'Edit Berkas Pengajuan' : 'Ajukan Penugasan Baru'}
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
                  placeholder="Contoh: Penyambutan Tamu Delegasi..."
                  value={formNama}
                  onChange={(e) => setFormNama(e.target.value)}
                  className="input input-bordered input-sm w-full rounded-lg"
                />
              </div>

              <div>
                <label className="block text-base-content font-semibold mb-1">Tanggal Pelaksanaan *</label>
                <input
                  type="date"
                  required
                  value={formTanggal}
                  onChange={(e) => setFormTanggal(e.target.value)}
                  className="input input-bordered input-sm w-full rounded-lg"
                />
              </div>

              <div>
                <label className="block text-base-content font-semibold mb-1">Client Pengusul *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Dinas Kebudayaan Surabaya"
                  value={formClient}
                  onChange={(e) => setFormClient(e.target.value)}
                  className="input input-bordered input-sm w-full rounded-lg"
                />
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
                  Simpan Pengajuan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Penolakan Pengajuan (Dengan Kolom Textarea Alasan) */}
      {pengajuanToReject && (
        <div
          className="modal modal-open bg-black/50"
          onClick={() => setPengajuanToReject(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="modal-box max-w-md w-full rounded-lg border border-base-300 bg-base-100 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start border-b border-base-300 pb-3">
              <div>
                <span className="badge badge-sm badge-outline badge-error font-semibold uppercase">
                  Konfirmasi Penolakan
                </span>
                <h3 className="font-bold text-base text-base-content mt-1.5">Tolak Pengajuan Kegiatan</h3>
              </div>
              <button
                type="button"
                onClick={() => setPengajuanToReject(null)}
                className="btn btn-ghost btn-sm btn-square text-base-content/60"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmReject} className="py-4 space-y-3 text-xs">
              <div className="p-3 rounded-lg bg-base-200 border border-base-300">
                <strong className="text-base-content block">{pengajuanToReject.namaKegiatan}</strong>
                <span className="text-[11px] text-base-content/60 font-mono tabular-nums">
                  {pengajuanToReject.client} &bull; {pengajuanToReject.tanggal}
                </span>
              </div>

              <div>
                <span className="text-[10px] font-bold text-base-content/60 uppercase tracking-wider block mb-1.5">
                  Pilih Alasan Cepat (Opsional):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'Jadwal bentrok dengan agenda resmi Pemkot Surabaya.',
                    'Pengajuan kurang dari batas waktu minimal H-3.',
                    'Kuota personel talent pada tanggal tersebut sudah penuh.',
                    'Berkas deskripsi & lokasi acara belum lengkap.'
                  ].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setRejectReason(preset);
                        setRejectError(null);
                      }}
                      className="btn btn-outline btn-xs border-base-300 hover:border-error hover:bg-error/5 hover:text-error text-left h-auto py-1 font-normal"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-base-content font-semibold mb-1">Alasan Penolakan *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Tuliskan alasan penolakan yang jelas untuk disampaikan ke pihak External/Client..."
                  value={rejectReason}
                  onChange={(e) => {
                    setRejectReason(e.target.value);
                    setRejectError(null);
                  }}
                  className="textarea textarea-bordered w-full rounded-lg text-xs"
                />
              </div>

              {rejectError && (
                <div className="alert alert-error rounded-lg text-xs py-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{rejectError}</span>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-3 border-t border-base-300">
                <button
                  type="button"
                  onClick={() => setPengajuanToReject(null)}
                  className="btn btn-ghost btn-sm rounded-lg"
                >
                  Batal
                </button>
                <button type="submit" className="btn btn-error btn-sm text-white rounded-lg gap-1.5">
                  <XCircle className="w-4 h-4" /> Konfirmasi Tolak
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Pembatalan Pengajuan */}
      <DeleteConfirmModal
        isOpen={pengajuanToCancel !== null}
        onClose={() => setPengajuanToCancel(null)}
        onConfirm={() => {
          if (pengajuanToCancel) {
            onCancelPengajuan(pengajuanToCancel.id);
            setPengajuanToCancel(null);
          }
        }}
        title="Batalkan Pengajuan Penugasan"
        variant="warning"
        itemType="Pengajuan Penugasan"
        itemName={pengajuanToCancel?.namaKegiatan}
        message="Apakah Anda yakin ingin membatalkan berkas pengajuan penugasan ini? Status pengajuan akan diubah menjadi 'Dibatalkan'."
        confirmButtonText="Ya, Batalkan Pengajuan"
      />
    </div>
  );
}

// ============================================================================
// 5. HALAMAN LIHAT INFORMASI TALENT (KATALOG KEAHLIAN & KEBUTUHAN KLIEN - HUMAS)
// ============================================================================
interface HumasTalentInfoProps {
  talents: User[];
  penugasanList?: Penugasan[];
  onNavigateToScreen?: (screenId: string) => void;
}

interface ClientEventPortfolio {
  id: string;
  namaKegiatan: string;
  tanggal: string;
  lokasi: string;
  peranKhusus: string;
  client: string;
  status: 'Selesai' | 'Dikonfirmasi' | 'Berjalan';
  laporanDeskripsi: string;
  laporanBukti: string;
  testimoniKlien: string;
  kesesuaianAcara: string;
}

export function HumasTalentInfo({ talents, penugasanList = [], onNavigateToScreen }: HumasTalentInfoProps) {
  const talentList = talents.filter((u) => u.peran === 'Talent').slice(0, 15);
  const [selectedTalent, setSelectedTalent] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'MATCHING' | 'CLIENT_SHOWCASE'>('MATCHING');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterKategori, setFilterKategori] = useState('Semua');
  const [filterBahasa, setFilterBahasa] = useState('Semua');
  const [filterKetersediaan, setFilterKetersediaan] = useState('Semua');
  const [copySuccess, setCopySuccess] = useState(false);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedTalent) {
        setSelectedTalent(null);
      }
    };
    if (selectedTalent) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [selectedTalent]);

  const getTalentClientAttributes = (t: User) => {
    const isNing = t.nama.toLowerCase().includes('ning');

    let gelar = isNing ? 'Ning Surabaya' : 'Cak Surabaya';
    if (t.nama.includes('Aditya')) gelar = 'Wakil I Cak Surabaya 2023';
    else if (t.nama.includes('Dania')) gelar = 'Ning Favorit Surabaya 2024';
    else if (t.nama.includes('Budi')) gelar = 'Cak Persahabatan Surabaya 2022';
    else if (t.nama.includes('Citra')) gelar = 'Ning Berbakat Surabaya 2021';
    else if (t.nama.includes('Rian')) gelar = 'Finalis Cak Surabaya 2023';
    else if (t.nama.includes('Salsa')) gelar = 'Wakil II Ning Surabaya 2024';
    else gelar = `${isNing ? 'Ning' : 'Cak'} Berprestasi (${t.angkatan || 'Cak Ning 2024'})`;

    const bahasa =
      t.bahasa ||
      (t.nama.includes('Aditya')
        ? ['Indonesia (Native)', 'English (Bilingual / TOEFL 600)', 'Jawa Kromo (Fasih)']
        : t.nama.includes('Rian')
        ? ['Indonesia (Native)', 'Mandarin (HSK 5 / Fluent)', 'English (Conversational)']
        : t.nama.includes('Dania')
        ? ['Indonesia (Native)', 'Jawa Arekan (Luwes)', 'English (Active)']
        : t.nama.includes('Salsa')
        ? ['Indonesia (Native)', 'English (Fluent)', 'Jawa Arekan']
        : ['Indonesia (Native)', 'English (Active Communication)', 'Jawa Kromo & Arekan (Fasih)']);

    const tinggi =
      t.tinggiBadan || (isNing ? (t.nama.includes('Salsa') ? 171 : 168) : t.nama.includes('Aditya') ? 180 : 177);

    const kategoriCocok =
      t.kategoriAcaraCocok ||
      (t.spesialisasi?.includes('MC')
        ? ['Protokoler Kenegaraan VIP', 'Corporate Gala Dinner', 'Bilingual MC Formal']
        : t.spesialisasi?.includes('Tari')
        ? ['Festival Seni Budaya', 'Penyambutan Tamu Kehormatan', 'Parade Wisata']
        : t.spesialisasi?.includes('Sejarah')
        ? ['Surabaya Heritage Track', 'City Tour Delegasi Asing', 'Wisata Sejarah Cagar Budaya']
        : t.spesialisasi?.includes('Public Speaking')
        ? ['Moderator Talkshow', 'Brand Ambassador', 'Seminar & Workshop Remaja']
        : ['Acara Resmi Pemerintah Kota', 'Pameran Pariwisata Internasional', 'Hospitality Tamu VIP']);

    const klienUtama =
      t.klienPernahDilayani ||
      (t.nama.includes('Aditya')
        ? ['Pemerintah Kota Surabaya', 'Konsulat Jenderal AS & Jepang', 'PT Bank Jatim Tbk']
        : t.nama.includes('Dania')
        ? ['Disbudporapar Surabaya', 'Dinas Koperasi & UMKM', 'PHRI Jawa Timur']
        : t.nama.includes('Budi')
        ? ['Surabaya Heritage Track', 'Dinas Perpustakaan', 'Museum 10 Nopember']
        : t.nama.includes('Rian')
        ? ['ASITA Jawa Timur', 'Konsulat Jenderal Tiongkok', 'Hotel Bumi Surabaya']
        : ['Pemerintah Kota Surabaya', 'Dewan Kesenian Surabaya', 'Biro Perjalanan Wisata ASITA']);

    const ketersediaan: 'Siap Ditugaskan ke Klien' | 'Jadwal Terisi' =
      t.status === 'Nonaktif' ? 'Jadwal Terisi' : 'Siap Ditugaskan ke Klien';

    return { gelar, bahasa, tinggi, kategoriCocok, klienUtama, ketersediaan };
  };

  const getTalentPortfolio = (talent: User): ClientEventPortfolio[] => {
    const directAssignments = penugasanList
      .filter((p) => p.talentId === talent.id || p.talentNama === talent.nama)
      .map((p) => ({
        id: p.id,
        namaKegiatan: p.kegiatanNama,
        tanggal: p.tanggal,
        lokasi: p.lokasi,
        peranKhusus: talent.spesialisasi?.split('&')[0]?.trim() || 'Protokoler Resmi',
        client: 'Pemerintah Kota Surabaya / Dinas Kebudayaan',
        status: p.status === 'Selesai' ? ('Selesai' as const) : ('Dikonfirmasi' as const),
        laporanDeskripsi:
          p.laporanDeskripsi || 'Bertugas mendampingi tamu VIP dan memandu jalannya acara seremonial resmi.',
        laporanBukti: p.laporanBuktiLink || `laporan_${talent.username}.pdf`,
        testimoniKlien: 'Penyelenggara sangat mengapresiasi keramahan dan ketepatan tata keprotokolan duta.',
        kesesuaianAcara: 'Protokoler Kenegaraan & Tamu VIP'
      }));

    const baselineEvents: ClientEventPortfolio[] = [
      {
        id: `hist-1-${talent.id}`,
        namaKegiatan: 'Surabaya Vaganza - Parade Budaya dan Bunga 2026',
        tanggal: '2026-05-31',
        lokasi: 'Jalan Tunjungan - Balai Pemuda',
        peranKhusus: talent.spesialisasi || 'Duta Busana Kebaya & Beskap Tradisional',
        client: 'Dinas Kebudayaan, Kepemudaan dan Olahraga Surabaya',
        status: 'Selesai',
        laporanDeskripsi:
          'Mengenakan busana adat kebesaran Cak & Ning di atas mobil hias utama, menyapa ribuan warga Surabaya dan delegasi internasional.',
        laporanBukti: `dokumentasi_vaganza_${talent.username}.jpg`,
        testimoniKlien:
          'Penampilan luar biasa memukau, menjadi objek foto utama bagi delegasi luar negeri dan awak media.',
        kesesuaianAcara: 'Festival Internasional & Karnaval Wisata'
      },
      {
        id: `hist-2-${talent.id}`,
        namaKegiatan: 'Festival Rujak Uleg Kembang Jepun 2026',
        tanggal: '2026-05-20',
        lokasi: 'Kawasan Wisata Pecinan Kya-Kya Kembang Jepun',
        peranKhusus: 'Pendamping Tamu Kehormatan & Pemandu Budaya',
        client: 'Pemerintah Kota Surabaya (Disbudporapar)',
        status: 'Selesai',
        laporanDeskripsi:
          'Memandu rombongan kepala dinas dan konsulat jenderal dalam prosesi uleg cobek raksasa tradisional Jawa Timur.',
        laporanBukti: `lpj_rujak_uleg_${talent.username}.pdf`,
        testimoniKlien:
          'Sangat sigap mendampingi tamu kehormatan diplomatik serta menjelaskan nilai sejarah arek secara menarik.',
        kesesuaianAcara: 'Diplomatic Hospitality & Kuliner'
      },
      {
        id: `hist-3-${talent.id}`,
        namaKegiatan: 'Gala Dinner HUT Asosiasi Agen Perjalanan Wisata (ASITA)',
        tanggal: '2026-04-18',
        lokasi: 'Isyana Ballroom Hotel Bumi Surabaya',
        peranKhusus: 'MC Bilingual & Hospitality Tamu Nasional',
        client: 'Dewan Pengurus Daerah ASITA Jawa Timur',
        status: 'Selesai',
        laporanDeskripsi:
          'Menyambut 120 perwakilan agen biro perjalanan seluruh Indonesia dan mempromosikan destinasi Kota Lama Surabaya.',
        laporanBukti: `laporan_asita_${talent.username}.pdf`,
        testimoniKlien:
          'Penguasaan panggung sangat hidup, transisi bahasa Indonesia dan Inggris mengalir sangat natural.',
        kesesuaianAcara: 'Corporate Gala Dinner & BUMN'
      },
      {
        id: `hist-4-${talent.id}`,
        namaKegiatan: 'Cak & Ning Goes to School - Edukasi Budaya Remaja',
        tanggal: '2026-03-12',
        lokasi: 'Auditorium SMAN 5 & SMAN 2 Surabaya',
        peranKhusus: 'Narasumber Motivasi & Pelestarian Bahasa Arek',
        client: 'Sie SDM & Diklat Paguyuban Cak & Ning',
        status: 'Selesai',
        laporanDeskripsi:
          'Mengajarkan sejarah kearifan lokal, etika berbicara arekan santun, dan promosi pendaftaran pemilihan duta baru.',
        laporanBukti: `dokumentasi_sekolah_${talent.username}.jpg`,
        testimoniKlien:
          'Antusiasme audiens sangat tinggi, pembawaan ceria dan sangat dekat dengan karakteristik pemuda.',
        kesesuaianAcara: 'Edukasi Sekolah & Workshop Budaya'
      }
    ];

    const seenTitles = new Set(directAssignments.map((d) => d.namaKegiatan.toLowerCase()));
    const additional = baselineEvents.filter((b) => !seenTitles.has(b.namaKegiatan.toLowerCase()));
    return [...directAssignments, ...additional];
  };

  const handleCopyProfileProposal = (t: User) => {
    const attr = getTalentClientAttributes(t);
    const textToCopy = `REKOMENDASI DUTA WISATA CAK & NING SURABAYA
Klien / Agenda  : Penugasan Kemitraan & Event Resmi
Nama Duta       : ${t.nama} (${attr.gelar})
Spesialisasi    : ${t.spesialisasi || 'MC & Protokoler Tamu Kehormatan'}
Penguasaan Bahasa: ${attr.bahasa.join(', ')}
Standar Fisik   : Tinggi Badan ${attr.tinggi} cm | Busana Adat Lengkap Resmi Paguyuban
Kategori Acara  : ${attr.kategoriCocok.join(' • ')}
Klien Terdahulu : ${attr.klienUtama.join(', ')}
Rating Kepuasan : ★ ${t.rating ? t.rating.toFixed(2) : '4.95'} / 5.0 (Sangat Memuaskan)
Status Booking  : ${attr.ketersediaan}
Kontak Humas    : 0812-3456-7802 (humas@cakning.org - Sie Humas & Kemitraan)`;

    navigator.clipboard.writeText(textToCopy);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 4000);
  };

  const filtered = talentList.filter((t) => {
    const attr = getTalentClientAttributes(t);
    const matchSearch =
      searchTerm.trim() === '' ||
      t.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (t.spesialisasi && t.spesialisasi.toLowerCase().includes(searchTerm.toLowerCase())) ||
      attr.kategoriCocok.some((k) => k.toLowerCase().includes(searchTerm.toLowerCase())) ||
      attr.bahasa.some((b) => b.toLowerCase().includes(searchTerm.toLowerCase())) ||
      attr.klienUtama.some((kl) => kl.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchKategori =
      filterKategori === 'Semua' || attr.kategoriCocok.some((k) => k.includes(filterKategori));
    const matchBahasa =
      filterBahasa === 'Semua' || attr.bahasa.some((b) => b.toLowerCase().includes(filterBahasa.toLowerCase()));
    const matchKetersediaan = filterKetersediaan === 'Semua' || attr.ketersediaan === filterKetersediaan;

    return matchSearch && matchKategori && matchBahasa && matchKetersediaan;
  });

  return (
    <div className="space-y-6 font-sans relative">
      <div className="border-b border-base-300 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="badge badge-sm badge-outline border-base-300 text-base-content/70 font-semibold gap-1.5 mb-1.5">
            <Briefcase className="w-3 h-3 text-primary" /> Katalog Kemitraan & Event Matching
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-base-content">
            Katalog Keahlian Duta & Kebutuhan Klien
          </h2>
          <p className="text-xs text-base-content/60 mt-1">
            Eksplorasi spesialisasi bakat, kemampuan bahasa, dan rekam jejak kepuasan klien untuk memenuhi permintaan acara/kemitraan.
          </p>
        </div>
        <span className="badge badge-outline border-base-300 bg-base-100 text-base-content font-mono tabular-nums font-semibold py-3 px-3">
          {filtered.length} Duta Sesuai Kriteria
        </span>
      </div>

      {/* Filter Bar */}
      <div className="card bg-base-100 p-4 rounded-lg border border-base-300">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-base-content/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari keahlian (MC, Tari Remo), bahasa (Inggris/Mandarin), klien, atau nama duta..."
              className="input input-bordered input-sm w-full pl-9 rounded-lg text-xs"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-base-content/60 font-medium">Jenis Acara:</span>
              <select
                value={filterKategori}
                onChange={(e) => setFilterKategori(e.target.value)}
                className="select select-bordered select-sm rounded-lg text-xs"
              >
                <option value="Semua">Semua Kategori Acara</option>
                <option value="Protokoler">Protokoler Kenegaraan VIP</option>
                <option value="Corporate">Corporate Gala Dinner</option>
                <option value="Festival">Festival & Parade Budaya</option>
                <option value="Heritage">Wisata Heritage / City Tour</option>
                <option value="Public Speaking">Moderator / Talkshow</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-xs text-base-content/60 font-medium">Bahasa:</span>
              <select
                value={filterBahasa}
                onChange={(e) => setFilterBahasa(e.target.value)}
                className="select select-bordered select-sm rounded-lg text-xs"
              >
                <option value="Semua">Semua Bahasa</option>
                <option value="English">English Bilingual</option>
                <option value="Mandarin">Mandarin</option>
                <option value="Jawa">Jawa Kromo / Arekan</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-xs text-base-content/60 font-medium">Status Booking:</span>
              <select
                value={filterKetersediaan}
                onChange={(e) => setFilterKetersediaan(e.target.value)}
                className="select select-bordered select-sm rounded-lg text-xs"
              >
                <option value="Semua">Semua Status</option>
                <option value="Siap Ditugaskan ke Klien">Siap Ditugaskan ke Klien</option>
                <option value="Jadwal Terisi">Jadwal Terisi</option>
              </select>
            </div>

            {(searchTerm ||
              filterKategori !== 'Semua' ||
              filterBahasa !== 'Semua' ||
              filterKetersediaan !== 'Semua') && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setFilterKategori('Semua');
                  setFilterBahasa('Semua');
                  setFilterKetersediaan('Semua');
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
                <th>Duta Wisata</th>
                <th>Spesialisasi & Bakat Seni</th>
                <th>Penguasaan Bahasa</th>
                <th>Kesesuaian Jenis Acara Klien</th>
                <th className="text-center">Rating Klien</th>
                <th className="text-center">Ketersediaan Klien</th>
                <th className="text-center">Aksi Humas</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? (
                filtered.map((t, idx) => {
                  const isNing = t.nama.toLowerCase().includes('ning');
                  const attr = getTalentClientAttributes(t);

                  return (
                    <tr key={t.id} className="hover:bg-base-200/70 transition-colors border-b border-base-200 last:border-b-0">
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
                              onClick={() => {
                                setSelectedTalent(t);
                                setActiveTab('MATCHING');
                              }}
                              className="font-semibold text-base-content hover:text-primary hover:underline cursor-pointer text-left block"
                            >
                              {t.nama}
                            </button>
                            <span className="text-[11px] text-base-content/50">{attr.gelar}</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="font-medium text-base-content block">{t.spesialisasi || 'MC & Protokoler'}</span>
                        <span className="text-[11px] text-base-content/50 tabular-nums">
                          Atribut: Tinggi {attr.tinggi} cm
                        </span>
                      </td>
                      <td>
                        <div className="flex flex-wrap gap-1 max-w-xs">
                          {attr.bahasa.slice(0, 2).map((lang, lIdx) => (
                            <span
                              key={lIdx}
                              className="badge badge-sm badge-outline border-base-300 bg-base-200/60 text-base-content/80 text-[11px]"
                            >
                              {lang.split('(')[0].trim()}
                            </span>
                          ))}
                          {attr.bahasa.length > 2 && (
                            <span className="badge badge-sm badge-ghost font-mono tabular-nums text-[10px]">
                              +{attr.bahasa.length - 2}
                            </span>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="flex flex-wrap gap-1 max-w-xs">
                          {attr.kategoriCocok.slice(0, 2).map((cat, cIdx) => (
                            <span
                              key={cIdx}
                              className="badge badge-sm badge-outline border-base-300 text-base-content/80 text-[11px]"
                            >
                              {cat}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="text-center whitespace-nowrap">
                        <span className="badge badge-sm badge-outline badge-warning font-mono tabular-nums font-bold gap-1">
                          <Star className="w-3 h-3 fill-current" />
                          {t.rating ? t.rating.toFixed(2) : '4.95'}
                        </span>
                      </td>
                      <td className="text-center whitespace-nowrap">
                        <span
                          className={`badge badge-sm badge-outline font-semibold ${
                            attr.ketersediaan === 'Siap Ditugaskan ke Klien' ? 'badge-success' : 'badge-warning'
                          }`}
                        >
                          {attr.ketersediaan === 'Siap Ditugaskan ke Klien' ? 'Siap Ditugaskan' : 'Jadwal Terisi'}
                        </span>
                      </td>
                      <td className="text-center whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedTalent(t);
                            setActiveTab('MATCHING');
                          }}
                          className="btn btn-outline btn-xs border-base-300 hover:border-primary text-primary gap-1.5"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Katalog Klien</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-base-content/50">
                    <p className="font-semibold text-base-content/70 mb-1">
                      Tidak ada duta wisata yang sesuai dengan filter pencarian klien.
                    </p>
                    <p className="text-xs">Coba ubah kata kunci atau reset filter kategori acara dan bahasa.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL KHUSUS HUMAS: PROFIL KEAHLIAN DUTA UNTUK PERMINTAAN KLIEN */}
      {selectedTalent &&
        (() => {
          const attr = getTalentClientAttributes(selectedTalent);
          const portfolioItems = getTalentPortfolio(selectedTalent);

          return (
            <div
              className="modal modal-open bg-black/50"
              onClick={() => setSelectedTalent(null)}
              role="dialog"
              aria-modal="true"
            >
              <div
                className="modal-box max-w-3xl w-full max-h-[92vh] rounded-lg border border-base-300 bg-base-100 p-0 flex flex-col overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="bg-base-100 border-b border-base-300 p-5 sm:p-6 relative shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedTalent(null)}
                    className="btn btn-ghost btn-sm btn-square absolute top-4 right-4 text-base-content/60"
                    aria-label="Tutup Detail"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 pr-8">
                    <div className="w-14 h-14 rounded-lg bg-primary/10 border border-primary/20 text-primary flex items-center justify-center text-xl font-bold shrink-0 font-mono">
                      {selectedTalent.nama.replace(/(Cak|Ning)\s+/i, '').charAt(0)}
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-lg sm:text-xl font-bold text-base-content tracking-tight">
                          {selectedTalent.nama}
                        </h3>
                        <span className="badge badge-sm badge-outline badge-info font-semibold">
                          {attr.gelar}
                        </span>
                        <span
                          className={`badge badge-sm badge-outline font-semibold ${
                            attr.ketersediaan === 'Siap Ditugaskan ke Klien' ? 'badge-success' : 'badge-warning'
                          }`}
                        >
                          {attr.ketersediaan}
                        </span>
                      </div>

                      <p className="text-xs text-base-content/70 font-medium flex items-center gap-2">
                        <Award className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span>{selectedTalent.spesialisasi || 'MC Formal & Protokoler Internasional'}</span>
                      </p>

                      <div className="flex items-center gap-3 text-xs text-base-content/60 font-mono tabular-nums">
                        <span className="flex items-center gap-1 text-base-content">
                          <Star className="w-3.5 h-3.5 fill-warning text-warning" />
                          <strong>{selectedTalent.rating ? selectedTalent.rating.toFixed(2) : '4.95'}</strong> / 5.00
                          Kepuasan Klien
                        </span>
                        <span>&bull;</span>
                        <span className="flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {selectedTalent.telepon}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Tab Navigation Humas */}
                  <div className="tabs tabs-box bg-base-200 p-1 rounded-lg mt-4 inline-flex">
                    <button
                      type="button"
                      onClick={() => setActiveTab('MATCHING')}
                      className={`tab tab-sm rounded-md gap-1.5 font-semibold ${
                        activeTab === 'MATCHING' ? 'tab-active bg-base-100 text-primary' : 'text-base-content/70'
                      }`}
                    >
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>Matriks Keahlian & Kebutuhan Klien</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('CLIENT_SHOWCASE')}
                      className={`tab tab-sm rounded-md gap-1.5 font-semibold ${
                        activeTab === 'CLIENT_SHOWCASE' ? 'tab-active bg-base-100 text-primary' : 'text-base-content/70'
                      }`}
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Rekam Jejak Klien & Testimoni ({portfolioItems.length})</span>
                    </button>
                  </div>
                </div>

                {/* Modal Body Content */}
                <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1 bg-base-200/50">
                  {activeTab === 'MATCHING' ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div className="bg-base-100 p-3 rounded-lg border border-base-300">
                          <span className="text-[10px] text-base-content/50 font-semibold uppercase tracking-wider block">
                            Rating Kepuasan Klien
                          </span>
                          <span className="text-lg font-bold text-base-content font-mono tabular-nums mt-0.5 flex items-center gap-1">
                            <Star className="w-4 h-4 fill-warning text-warning" />
                            {selectedTalent.rating ? selectedTalent.rating.toFixed(2) : '4.95'}
                          </span>
                          <span className="text-[10px] text-success font-medium block mt-0.5">
                            Indeks Kepuasan 98%
                          </span>
                        </div>

                        <div className="bg-base-100 p-3 rounded-lg border border-base-300">
                          <span className="text-[10px] text-base-content/50 font-semibold uppercase tracking-wider block">
                            Penguasaan Bahasa
                          </span>
                          <span className="text-lg font-bold text-base-content font-mono tabular-nums mt-0.5 block">
                            {attr.bahasa.length} Bahasa
                          </span>
                          <span className="text-[10px] text-base-content/60 block mt-0.5">Bilingual Ready</span>
                        </div>

                        <div className="bg-base-100 p-3 rounded-lg border border-base-300">
                          <span className="text-[10px] text-base-content/50 font-semibold uppercase tracking-wider block">
                            Standar Fisik Duta
                          </span>
                          <span className="text-lg font-bold text-base-content font-mono tabular-nums mt-0.5 block">
                            {attr.tinggi} cm
                          </span>
                          <span className="text-[10px] text-base-content/60 block mt-0.5">Busana Adat Lengkap</span>
                        </div>

                        <div className="bg-base-100 p-3 rounded-lg border border-base-300">
                          <span className="text-[10px] text-base-content/50 font-semibold uppercase tracking-wider block">
                            Status Booking Klien
                          </span>
                          <span
                            className={`text-xs font-bold mt-1.5 block uppercase ${
                              attr.ketersediaan === 'Siap Ditugaskan ke Klien' ? 'text-success' : 'text-warning'
                            }`}
                          >
                            {attr.ketersediaan === 'Siap Ditugaskan ke Klien' ? 'Tersedia' : 'Jadwal Terisi'}
                          </span>
                          <span className="text-[10px] text-base-content/60 block mt-0.5">Siap Diajukan Humas</span>
                        </div>
                      </div>

                      <div className="bg-base-100 p-4 rounded-lg border border-base-300 space-y-2.5">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <h4 className="text-xs font-bold text-base-content uppercase tracking-wider flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4 text-success" />
                            <span>Kategori Acara Klien Paling Sesuai (Best-Fit Events)</span>
                          </h4>
                          <span className="text-[10px] text-base-content/50 font-mono">
                            Rekomendasi Berdasarkan Bakat
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2 pt-1">
                          {attr.kategoriCocok.map((cat, idx) => (
                            <span
                              key={idx}
                              className="badge badge-outline border-base-300 bg-base-200/60 text-base-content py-3 px-3 text-xs font-medium"
                            >
                              {cat}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="bg-base-100 p-4 rounded-lg border border-base-300 space-y-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-base-content/50 block">
                            Kemampuan Bahasa & Diplomasi
                          </span>
                          <div className="space-y-1.5">
                            {attr.bahasa.map((b, bIdx) => (
                              <div
                                key={bIdx}
                                className="flex items-center gap-2 p-2 rounded-lg bg-base-200/60 border border-base-300 text-xs text-base-content font-medium"
                              >
                                <Globe className="w-3.5 h-3.5 text-primary shrink-0" />
                                <span>{b}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="bg-base-100 p-4 rounded-lg border border-base-300 space-y-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-base-content/50 block">
                            Klien Utama yang Pernah Dilayani
                          </span>
                          <div className="space-y-1.5">
                            {attr.klienUtama.map((kl, kIdx) => (
                              <div
                                key={kIdx}
                                className="flex items-center gap-2 p-2 rounded-lg bg-base-200/60 border border-base-300 text-xs text-base-content font-medium"
                              >
                                <Building2 className="w-3.5 h-3.5 text-primary shrink-0" />
                                <span>{kl}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="bg-base-100 p-4 rounded-lg border border-base-300 space-y-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-base-content/50 block">
                          Ringkasan Nilai Tambah Duta untuk Presentasi Klien
                        </span>
                        <p className="text-xs text-base-content/80 leading-relaxed bg-base-200/60 p-3.5 rounded-lg border border-base-300">
                          {selectedTalent.bio ||
                            'Duta Wisata berprestasi Paguyuban Cak & Ning Surabaya dengan kompetensi etika keprotokolan tinggi, kemampuan public speaking santun, dan pemahaman budaya Jawa Timur yang mendalam.'}
                        </p>
                      </div>

                      <div className="p-3.5 rounded-lg bg-base-100 border border-base-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <FileText className="w-5 h-5 text-primary shrink-0" />
                          <div>
                            <strong className="text-xs text-base-content block">
                              {selectedTalent.portofolioLink || `press_kit_${selectedTalent.username}.pdf`}
                            </strong>
                            <span className="text-[11px] text-base-content/50 font-mono">
                              Press Kit Resmi & Lampiran Portofolio untuk Klien
                            </span>
                          </div>
                        </div>
                        <span className="badge badge-outline badge-info font-semibold gap-1 py-2.5 px-3">
                          <ExternalLink className="w-3.5 h-3.5" /> Siap Dilampirkan
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-base-content uppercase tracking-wider flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-primary" />
                          <span>Rekam Jejak Acara Klien & Hasil Penugasan Duta</span>
                        </h4>
                        <span className="text-[11px] text-base-content/50">Urut Waktu Pelaksanaan</span>
                      </div>

                      <div className="space-y-3.5">
                        {portfolioItems.map((item, i) => (
                          <div
                            key={item.id}
                            className="bg-base-100 rounded-lg border border-base-300 p-4 space-y-3"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-base-200 pb-2.5">
                              <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="w-5 h-5 rounded bg-primary text-primary-content font-bold text-[10px] flex items-center justify-center font-mono tabular-nums shrink-0">
                                    {i + 1}
                                  </span>
                                  <h5 className="text-sm font-bold text-base-content">{item.namaKegiatan}</h5>
                                  <span className="badge badge-sm badge-outline badge-success font-semibold">
                                    {item.status}
                                  </span>
                                </div>
                                <p className="text-[11px] text-base-content/60 mt-1">
                                  Klien / Mitra: <strong className="text-base-content">{item.client}</strong>
                                </p>
                              </div>

                              <div className="text-left sm:text-right shrink-0">
                                <span className="text-[11px] font-mono tabular-nums text-base-content font-semibold block">
                                  {item.tanggal}
                                </span>
                                <span className="text-[11px] text-base-content/50 flex items-center sm:justify-end gap-1 mt-0.5">
                                  <MapPin className="w-3 h-3" />
                                  {item.lokasi}
                                </span>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-base-200/60 p-3 rounded-lg border border-base-300 text-xs">
                              <div>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-base-content/50 block mb-0.5">
                                  Peran Yang Dibawakan
                                </span>
                                <strong className="text-base-content block">{item.peranKhusus}</strong>
                                <span className="text-[11px] text-primary font-medium block mt-1">
                                  {item.kesesuaianAcara}
                                </span>
                              </div>

                              <div className="sm:col-span-2">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-base-content/50 block mb-0.5">
                                  Ulasan Hasil & Deskripsi Pelaksanaan
                                </span>
                                <p className="text-base-content/80 leading-relaxed text-[11px]">
                                  {item.laporanDeskripsi}
                                </p>
                              </div>
                            </div>

                            <div className="p-2.5 rounded-lg bg-warning/5 border border-warning/30 text-xs text-base-content flex items-start gap-2">
                              <Star className="w-3.5 h-3.5 fill-warning text-warning shrink-0 mt-0.5" />
                              <div>
                                <strong className="text-[10px] uppercase font-bold text-base-content/70 block">
                                  Feedback Klien:
                                </strong>
                                <span className="text-[11px] italic">"{item.testimoniKlien}"</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Modal Footer */}
                <div className="p-4 bg-base-100 border-t border-base-300 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopyProfileProposal(selectedTalent)}
                    className="btn btn-outline btn-sm border-base-300 text-base-content rounded-lg w-full sm:w-auto gap-1.5"
                    title="Salin teks rekomendasi duta untuk dikirimkan ke WhatsApp/Proposal Klien"
                  >
                    <Copy className="w-3.5 h-3.5 text-primary" />
                    <span>{copySuccess ? 'Tersalin ke Clipboard!' : 'Salin Format Penawaran Klien'}</span>
                  </button>

                  <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                    <button
                      type="button"
                      onClick={() => setSelectedTalent(null)}
                      className="btn btn-ghost btn-sm rounded-lg"
                    >
                      Tutup
                    </button>

                    {onNavigateToScreen && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedTalent(null);
                          onNavigateToScreen('HUMAS_PENGAJUAN');
                        }}
                        className="btn btn-primary btn-sm rounded-lg gap-1.5"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Ajukan Duta ke Formulir Klien</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

      {/* Toast Notification for Clipboard Copy */}
      {copySuccess && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
          <div className="alert alert-success rounded-lg text-xs">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span className="font-semibold">
              Format penawaran profil klien berhasil disalin! Siap dipaste ke WhatsApp atau surat penawaran.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
