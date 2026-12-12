import React, { useState } from 'react';
import { User, Penugasan } from '../types';
import { 
  Award, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  XCircle, 
  FileText, 
  Upload, 
  Eye, 
  DollarSign, 
  Star, 
  Check, 
  ArrowLeft, 
  FileCheck,
  AlertCircle,
  X,
  Lock,
  Trash2,
  Image as ImageIcon,
  Video,
  Save,
  User as UserIcon
} from 'lucide-react';

// ============================================================================
// 1. DASHBOARD TALENT (3 Kartu Statistik: Tugas Aktif, Rating, Total Honor)
// ============================================================================
interface TalentDashboardProps {
  talent: User;
  penugasanList: Penugasan[];
  onNavigateToScreen: (screenId: string) => void;
}

export function TalentDashboard({
  talent,
  penugasanList,
  onNavigateToScreen
}: TalentDashboardProps) {
  const activeCount = penugasanList.filter(p => p.status === 'Dikonfirmasi').length;
  const totalHonorPaid = penugasanList
    .filter(p => p.statusBayar === 'Lunas')
    .reduce((sum, p) => sum + (p.honor || 0), 0);

  return (
    <div className="space-y-6 font-sans" data-active-count={activeCount}>
      <div className="border-b border-base-300 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-base-content">Dashboard Talent</h2>
          <p className="text-xs text-base-content/60 mt-1">
            Halo, <strong>{talent.nama}</strong> ({talent.angkatan || 'Cak Ning 2024'}). Selamat bertugas melayani pariwisata Surabaya.
          </p>
        </div>
        <span className="badge badge-success badge-outline font-semibold text-xs py-2.5 px-3 self-start sm:self-auto">
          Status: {talent.status}
        </span>
      </div>

      {/* 3 Kartu Statistik */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div 
          onClick={() => onNavigateToScreen('TALENT_ASSIGNMENTS')}
          className="card bg-base-100 rounded-lg p-6 border border-base-300 hover:border-primary transition-colors cursor-pointer flex-row items-center justify-between"
        >
          <div className="space-y-1">
            <span className="text-xs text-base-content/60 font-semibold uppercase tracking-wider">Tugas Aktif</span>
            <span className="text-3xl font-bold text-base-content font-mono tabular-nums block">2 Tugas</span>
            <p className="text-xs text-success font-medium">Terkonfirmasi Mendatang</p>
          </div>
          <div className="w-12 h-12 rounded-lg bg-base-200 border border-base-300 text-primary flex items-center justify-center shrink-0">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        <div 
          onClick={() => onNavigateToScreen('TALENT_RATING_PROFILE')}
          className="card bg-base-100 rounded-lg p-6 border border-base-300 hover:border-primary transition-colors cursor-pointer flex-row items-center justify-between"
        >
          <div className="space-y-1">
            <span className="text-xs text-base-content/60 font-semibold uppercase tracking-wider">Rating Performa</span>
            <span className="text-3xl font-bold text-base-content font-mono tabular-nums flex items-center gap-1.5">
              4.95 <Star className="w-5 h-5 fill-warning text-warning inline" />
            </span>
            <p className="text-xs text-base-content/60 font-medium">Predikat Duta Teladan</p>
          </div>
          <div className="w-12 h-12 rounded-lg bg-base-200 border border-base-300 text-warning flex items-center justify-center shrink-0">
            <Award className="w-6 h-6" />
          </div>
        </div>

        <div 
          onClick={() => onNavigateToScreen('TALENT_HISTORY')}
          className="card bg-base-100 rounded-lg p-6 border border-base-300 hover:border-primary transition-colors cursor-pointer flex-row items-center justify-between"
        >
          <div className="space-y-1">
            <span className="text-xs text-base-content/60 font-semibold uppercase tracking-wider">Total Honor Diterima</span>
            <span className="text-2xl font-bold text-success font-mono tabular-nums block">
              Rp {totalHonorPaid.toLocaleString('id-ID')}
            </span>
            <p className="text-xs text-base-content/60 font-medium">Tercatat Lunas di Kas</p>
          </div>
          <div className="w-12 h-12 rounded-lg bg-base-200 border border-base-300 text-success flex items-center justify-center shrink-0">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. HALAMAN PENUGASAN SAYA (10 Data Dummy + Klik Aksi Buka Detail)
// ============================================================================
interface TalentAssignmentsProps {
  talent: User;
  penugasanList: Penugasan[];
  onSelectPenugasan: (id: string) => void;
}

export function TalentAssignments({
  talent,
  penugasanList,
  onSelectPenugasan
}: TalentAssignmentsProps) {
  const list10 = penugasanList.slice(0, 10);

  return (
    <div className="space-y-6 font-sans" data-talent-id={talent.id}>
      <div className="border-b border-base-300 pb-4">
        <h2 className="text-2xl font-bold text-base-content">Penugasan Saya</h2>
        <p className="text-xs text-base-content/60 mt-1">Tabel 10 agenda penugasan yang diberikan kepada Anda selaku Duta Wisata Surabaya.</p>
      </div>

      <div className="card bg-base-100 rounded-lg border border-base-300 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table table-sm w-full text-left text-xs">
            <thead>
              <tr className="bg-base-200 text-base-content/70 font-semibold border-b border-base-300 uppercase tracking-wider text-[11px]">
                <th className="p-3.5 w-12 text-center">No</th>
                <th className="p-3.5">Nama Kegiatan</th>
                <th className="p-3.5">Tanggal</th>
                <th className="p-3.5">Lokasi</th>
                <th className="p-3.5 text-center">Status</th>
                <th className="p-3.5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-base-300 text-base-content">
              {list10.map((item, idx) => {
                let badgeClass = 'badge-info';
                if (item.status === 'Selesai') badgeClass = 'badge-success';
                if (item.status === 'Dikonfirmasi') badgeClass = 'badge-primary';
                if (item.status === 'Menunggu Konfirmasi') badgeClass = 'badge-warning';
                if (item.status === 'Ditolak') badgeClass = 'badge-error';

                return (
                  <tr key={item.id} className="hover:bg-base-200/50 transition-colors">
                    <td className="p-3.5 text-center font-mono tabular-nums text-base-content/50 font-semibold">{idx + 1}</td>
                    <td className="p-3.5 font-semibold text-base-content max-w-xs">{item.kegiatanNama}</td>
                    <td className="p-3.5 font-mono tabular-nums text-base-content/70 whitespace-nowrap">{item.tanggal}</td>
                    <td className="p-3.5 text-base-content/70">{item.lokasi}</td>
                    <td className="p-3.5 text-center">
                      <span className={`badge badge-outline badge-sm font-semibold ${badgeClass}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-center">
                      <button
                        onClick={() => onSelectPenugasan(item.id)}
                        className="btn btn-primary btn-xs rounded-lg font-semibold gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" /> Detail
                      </button>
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
// 3. HALAMAN DETAIL PENUGASAN (Tombol Hijau Terima & Merah Tolak Tugas)
// ============================================================================
interface TalentDetailProps {
  penugasanId: string;
  penugasanList: Penugasan[];
  onRespondAssignment: (penugasanId: string, accept: boolean) => void;
  onNavigateToReport: (penugasanId: string) => void;
  onBack: () => void;
}

export function TalentDetail({
  penugasanId,
  penugasanList,
  onRespondAssignment,
  onNavigateToReport,
  onBack
}: TalentDetailProps) {
  const item = penugasanList.find(p => p.id === penugasanId) || penugasanList[0];
  const [responseNotice, setResponseNotice] = useState<string | null>(null);

  if (!item) {
    return (
      <div className="p-8 text-center card bg-base-100 rounded-lg border border-base-300">
        <p className="text-sm text-base-content/60">Penugasan tidak ditemukan.</p>
        <button onClick={onBack} className="mt-3 btn btn-primary btn-sm rounded-lg text-xs font-semibold">
          Kembali
        </button>
      </div>
    );
  }

  const handleAction = (accept: boolean) => {
    onRespondAssignment(item.id, accept);
    setResponseNotice(`Anda telah ${accept ? 'MENERIMA TUGAS' : 'MENOLAK TUGAS'}. Respon telah terkirim ke Sie SDM.`);
  };

  return (
    <div className="space-y-6 font-sans max-w-4xl">
      <div className="flex items-center gap-3 border-b border-base-300 pb-4">
        <button onClick={onBack} className="btn btn-ghost btn-sm btn-square rounded-lg text-base-content/70">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-base-content">Detail Penugasan</h2>
          <p className="text-xs text-base-content/60 mt-0.5">Informasi mandat kegiatan resmi duta wisata.</p>
        </div>
      </div>

      {responseNotice && (
        <div className="alert alert-info rounded-lg text-xs py-3">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{responseNotice}</span>
        </div>
      )}

      {/* Card Info Detail Kegiatan */}
      <div className="card bg-base-100 rounded-lg p-6 md:p-8 border border-base-300 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-base-300 pb-4">
          <div>
            <span className="text-[11px] font-semibold text-primary uppercase tracking-wider block mb-1">Agenda Penugasan Duta</span>
            <h3 className="text-xl font-bold text-base-content">{item.kegiatanNama}</h3>
            <p className="text-xs text-base-content/60 mt-1 flex items-center gap-2 font-mono tabular-nums">
              <Calendar className="w-4 h-4 text-base-content/40" /> {item.tanggal} &bull; Pukul 08.00 WIB s/d Selesai
            </p>
          </div>
          <span className="badge badge-outline badge-md font-semibold">
            {item.status}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-lg bg-base-200/60 border border-base-300 space-y-1">
            <span className="font-semibold text-base-content/50 uppercase tracking-wider text-[10px] block">Lokasi Kegiatan</span>
            <p className="font-semibold text-base-content flex items-center gap-1.5 text-sm">
              <MapPin className="w-4 h-4 text-error shrink-0" /> {item.lokasi}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-base-200/60 border border-base-300 space-y-1">
            <span className="font-semibold text-base-content/50 uppercase tracking-wider text-[10px] block">Dresscode Pakaian Adat</span>
            <p className="font-semibold text-base-content text-sm">
              Cak: Beskap Lengkap &bull; Ning: Kebaya Selendang Khas Surabaya
            </p>
          </div>

          <div className="p-4 rounded-lg bg-base-200/60 border border-base-300 space-y-1">
            <span className="font-semibold text-base-content/50 uppercase tracking-wider text-[10px] block">Honorarium</span>
            <p className="font-mono tabular-nums font-bold text-success text-base">
              Rp {(item.honor || 350000).toLocaleString('id-ID')}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-base-200/60 border border-base-300 space-y-1">
            <span className="font-semibold text-base-content/50 uppercase tracking-wider text-[10px] block">Narahubung Lapangan (LO)</span>
            <p className="font-semibold text-base-content text-sm">Cak Dimas Rahmad (0812-3456-7801)</p>
          </div>
        </div>

        {/* Tombol Terima / Tolak HANYA tampil jika status 'Menunggu Konfirmasi' */}
        <div className="pt-4 border-t border-base-300 flex flex-wrap items-center justify-between gap-3">
          {item.status === 'Menunggu Konfirmasi' ? (
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => handleAction(true)}
                className="btn btn-success btn-sm rounded-lg text-xs font-semibold gap-2 px-5"
              >
                <CheckCircle2 className="w-4 h-4" /> Terima Tugas
              </button>
              <button
                onClick={() => handleAction(false)}
                className="btn btn-error btn-sm rounded-lg text-xs font-semibold gap-2 px-5"
              >
                <XCircle className="w-4 h-4" /> Tolak Tugas
              </button>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-base-200 border border-base-300 text-base-content/75 text-xs font-medium">
              {item.status === 'Dikonfirmasi' && <CheckCircle2 className="w-4 h-4 text-primary" />}
              {item.status === 'Selesai' && <CheckCircle2 className="w-4 h-4 text-success" />}
              {item.status === 'Ditolak' && <XCircle className="w-4 h-4 text-error" />}
              <span>
                Status saat ini: <strong className="text-base-content">{item.status}</strong>
              </span>
            </div>
          )}

          {/* Tombol Buat Laporan HANYA dapat diakses jika tugas sudah 'Selesai' */}
          {item.status === 'Selesai' ? (
            <button
              onClick={() => onNavigateToReport(item.id)}
              className="btn btn-primary btn-sm rounded-lg text-xs font-semibold gap-1.5"
            >
              <FileText className="w-4 h-4" /> Buat Laporan Kegiatan
            </button>
          ) : (
            <div
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-base-200 border border-base-300 text-base-content/40 font-semibold text-xs cursor-not-allowed"
              title="Laporan hanya dapat dibuat setelah tugas berstatus Selesai"
            >
              <Lock className="w-3.5 h-3.5" /> Buat Laporan (Tersedia Setelah Selesai)
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 4. HALAMAN BUAT LAPORAN (Form Upload Foto, Textarea Deskripsi, Tombol Kirim)
// ============================================================================
interface TalentReportFormProps {
  penugasanId: string;
  penugasanList: Penugasan[];
  onSubmitReport: (penugasanId: string, desc: string, fileLabel: string) => void;
  onCancel: () => void;
}

export function TalentReportForm({
  penugasanId,
  penugasanList,
  onSubmitReport,
  onCancel
}: TalentReportFormProps) {
  const item = penugasanList.find(p => p.id === penugasanId) || penugasanList[0];
  const [deskripsi, setDeskripsi] = useState(item?.laporanDeskripsi || '');
  const [fotoFile, setFotoFile] = useState(item?.laporanBuktiLink || '');
  const [fotoPreview, setFotoPreview] = useState<string>('');
  const [fotoSize, setFotoSize] = useState<string>('');
  const [formError, setFormError] = useState<string | null>(null);

  const isCompleted = item?.status === 'Selesai';

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFotoFile(file.name);
    setFotoSize(`${(file.size / 1024).toFixed(0)} KB`);
    setFormError(null);
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setFotoPreview(reader.result);
        }
      };
      reader.readAsDataURL(file);
    } else {
      setFotoPreview('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isCompleted) return;
    if (!fotoFile.trim()) {
      setFormError('Mohon unggah foto bukti kehadiran kegiatan terlebih dahulu!');
      return;
    }
    if (!deskripsi.trim()) {
      setFormError('Mohon lengkapi deskripsi kegiatan yang telah Anda laksanakan!');
      return;
    }
    setFormError(null);
    onSubmitReport(item.id, deskripsi.trim(), fotoFile);
  };

  return (
    <div className="space-y-6 font-sans max-w-3xl">
      <div className="flex items-center gap-3 border-b border-base-300 pb-4">
        <button onClick={onCancel} className="btn btn-ghost btn-sm btn-square rounded-lg text-base-content/70">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-base-content">Buat Laporan Penugasan</h2>
          <p className="text-xs text-base-content/60 mt-0.5">Unggah bukti foto kehadiran dan deskripsi kegiatan yang telah selesai dilaksanakan.</p>
        </div>
      </div>

      {!isCompleted ? (
        <div className="card bg-base-100 rounded-lg p-8 border border-base-300 text-center space-y-4">
          <div className="w-12 h-12 mx-auto rounded-lg bg-base-200 border border-base-300 text-warning flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-base-content">Halaman Laporan Terkunci</h3>
            <p className="text-xs text-base-content/70 mt-1 max-w-md mx-auto leading-relaxed">
              Formulir buat laporan hanya dapat diakses apabila tugas sudah berstatus <strong>Selesai</strong>. Status tugas <strong>&ldquo;{item?.kegiatanNama}&rdquo;</strong> saat ini adalah <strong>{item?.status}</strong>.
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="btn btn-primary btn-sm rounded-lg text-xs font-semibold gap-1.5 mx-auto"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Detail Penugasan
          </button>
        </div>
      ) : (
        <div className="card bg-base-100 rounded-lg p-6 md:p-8 border border-base-300 space-y-6 text-xs">
          {formError && (
            <div className="alert alert-error rounded-lg py-2.5 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}
          <div className="p-4 rounded-lg bg-base-200/60 border border-base-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] text-base-content/50 font-semibold uppercase block">Kegiatan</span>
              <strong className="text-base-content text-sm block mt-0.5">{item.kegiatanNama}</strong>
              <span className="text-base-content/60 font-mono tabular-nums">{item.tanggal} &bull; {item.lokasi}</span>
            </div>
            <span className="badge badge-success badge-outline badge-sm font-semibold self-start sm:self-center">
              Status: Selesai
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-base-content font-semibold mb-2">Upload Foto Bukti Kehadiran *</label>
              <label className="block border-2 border-dashed border-base-300 hover:border-primary rounded-lg p-6 text-center bg-base-200/40 hover:bg-base-200/70 transition-colors cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                {fotoPreview ? (
                  <div className="space-y-3">
                    <img
                      src={fotoPreview}
                      alt="Preview bukti kehadiran"
                      className="max-h-52 mx-auto rounded-lg border border-base-300 object-contain"
                    />
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-base-100 border border-base-300 text-success font-mono text-xs">
                      <FileCheck className="w-3.5 h-3.5" /> {fotoFile} {fotoSize && `(${fotoSize})`}
                    </div>
                    <p className="text-[11px] text-base-content/60">Klik kotak ini untuk mengganti foto</p>
                  </div>
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-base-content/40 mx-auto mb-2" />
                    <p className="font-semibold text-base-content">Klik untuk memilih foto bukti kehadiran dari perangkat</p>
                    <p className="text-[11px] text-base-content/50 mt-1">Format didukung: JPG, JPEG, PNG, WEBP (Maks. 5MB)</p>
                    {fotoFile && (
                      <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-base-100 border border-base-300 text-primary font-mono text-xs">
                        <FileCheck className="w-3.5 h-3.5" /> {fotoFile}
                      </div>
                    )}
                  </>
                )}
              </label>
            </div>

            <div>
              <label className="block text-base-content font-semibold mb-1.5">Deskripsi Kegiatan *</label>
              <textarea
                rows={5}
                required
                placeholder="Ceritakan jalannya acara penugasan, siapa saja tamu yang disambut, serta evaluasi lapangan..."
                value={deskripsi}
                onChange={(e) => setDeskripsi(e.target.value)}
                className="textarea textarea-bordered w-full rounded-lg text-xs bg-base-100 leading-relaxed"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-base-300">
              <button
                type="button"
                onClick={onCancel}
                className="btn btn-ghost btn-sm rounded-lg text-xs font-semibold"
              >
                Batal
              </button>
              <button
                type="submit"
                className="btn btn-primary btn-sm rounded-lg text-xs font-semibold gap-1.5"
              >
                <Check className="w-4 h-4" /> Kirim Laporan
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 5. HALAMAN RIWAYAT (Tab Riwayat Kegiatan & Tab Riwayat Honor Masing-Masing 10 Data)
// ============================================================================
interface TalentHistoryProps {
  talent: User;
  penugasanList: Penugasan[];
}

export function TalentHistory({ talent, penugasanList }: TalentHistoryProps) {
  const [activeTab, setActiveTab] = useState<'kegiatan' | 'honor'>('kegiatan');
  const [confirmedList, setConfirmedList] = useState<Record<string, boolean>>({});

  const riwayatKegiatan = [
    { id: 'rk1', nama: 'Festival Rujak Uleg Surabaya 2026', tanggal: '2026-05-20', lokasi: 'Jl. Kembang Jepun', status: 'Selesai' },
    { id: 'rk2', nama: 'Parade Bunga Surabaya Vaganza 2026', tanggal: '2026-05-31', lokasi: 'Jl. Tunjungan - Balai Pemuda', status: 'Selesai' },
    { id: 'rk3', nama: 'Cak & Ning Goes to School SMAN 2', tanggal: '2026-06-15', lokasi: 'Aula SMAN 2 Surabaya', status: 'Selesai' },
    { id: 'rk4', nama: 'Gala Dinner ASITA se-Indonesia', tanggal: '2026-06-22', lokasi: 'Balai Kota Surabaya', status: 'Selesai' },
    { id: 'rk5', nama: 'Promosi Surabaya Heritage TP 3', tanggal: '2026-06-29', lokasi: 'Atrium Tunjungan Plaza 3', status: 'Selesai' },
    { id: 'rk6', nama: 'Grand Final Pemilihan Putera Puteri', tanggal: '2026-06-28', lokasi: 'Grand City Convention', status: 'Selesai' },
    { id: 'rk7', nama: 'Penyambutan Delegasi Sister City Kitakyushu', tanggal: '2026-07-02', lokasi: 'Balai Kota Surabaya', status: 'Selesai' },
    { id: 'rk8', nama: 'Bakti Sosial Panti Asuhan Don Bosco', tanggal: '2026-06-01', lokasi: 'Jl. Tidar Surabaya', status: 'Selesai' },
    { id: 'rk9', nama: 'Aksi Bersih Susur Kalimas Surabaya', tanggal: '2026-06-12', lokasi: 'Taman Prestasi Surabaya', status: 'Selesai' },
    { id: 'rk10', nama: 'Penyambutan Konjen Jepang & Australia', tanggal: '2026-06-18', lokasi: 'Hotel Bumi Surabaya', status: 'Selesai' },
  ];

  const riwayatHonor = [
    { id: 'rh1', kegiatan: 'Festival Rujak Uleg Surabaya 2026', nominal: 350000, tanggal: '2026-05-22', status: 'Lunas' },
    { id: 'rh2', kegiatan: 'Parade Bunga Surabaya Vaganza 2026', nominal: 400000, tanggal: '2026-06-02', status: 'Lunas' },
    { id: 'rh3', kegiatan: 'Cak & Ning Goes to School SMAN 2', nominal: 350000, tanggal: '2026-06-18', status: 'Lunas' },
    { id: 'rh4', kegiatan: 'Gala Dinner ASITA se-Indonesia', nominal: 350000, tanggal: '2026-06-24', status: 'Lunas' },
    { id: 'rh5', kegiatan: 'Promosi Surabaya Heritage TP 3', nominal: 350000, tanggal: '2026-06-30', status: 'Lunas' },
    { id: 'rh6', kegiatan: 'Grand Final Pemilihan Putera Puteri', nominal: 400000, tanggal: '2026-06-29', status: 'Lunas' },
    { id: 'rh7', kegiatan: 'Penyambutan Konjen Jepang & Australia', nominal: 350000, tanggal: '2026-06-20', status: 'Lunas' },
    { id: 'rh8', kegiatan: 'Bakti Sosial Panti Asuhan Don Bosco', nominal: 300000, tanggal: '2026-06-03', status: 'Lunas' },
    { id: 'rh9', kegiatan: 'Aksi Bersih Susur Kalimas Surabaya', nominal: 300000, tanggal: '2026-06-14', status: 'Lunas' },
    { id: 'rh10', kegiatan: 'Penyambutan Delegasi Sister City Kitakyushu', nominal: 350000, tanggal: '2026-07-03', status: 'Lunas' },
  ];

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [selectedKegiatan, setSelectedKegiatan] = useState<typeof riwayatKegiatan[0] | null>(null);
  const [selectedHonor, setSelectedHonor] = useState<typeof riwayatHonor[0] | null>(null);

  const handleConfirm = (id: string, nama: string) => {
    setConfirmedList(prev => ({ ...prev, [id]: true }));
    setToastMsg(`Terima kasih! Konfirmasi terima honor untuk kegiatan "${nama}" berhasil dicatat.`);
    setTimeout(() => setToastMsg(null), 4000);
  };

  return (
    <div className="space-y-6 font-sans" data-history-for={`${talent.id}-${penugasanList.length}`}>
      <div className="border-b border-base-300 pb-4">
        <h2 className="text-2xl font-bold text-base-content">Riwayat Kegiatan &amp; Honor</h2>
        <p className="text-xs text-base-content/60 mt-1">Arsip seluruh penugasan pariwisata yang telah selesai serta rekapitulasi pencairan honor.</p>
      </div>

      {/* Tab Switcher */}
      <div role="tablist" className="tabs tabs-border border-b border-base-300">
        <button
          role="tab"
          onClick={() => setActiveTab('kegiatan')}
          className={`tab text-xs font-semibold gap-2 ${
            activeTab === 'kegiatan'
              ? 'tab-active text-primary'
              : 'text-base-content/60 hover:text-base-content'
          }`}
        >
          <Calendar className="w-4 h-4" /> Tab Riwayat Kegiatan (10 Data)
        </button>
        <button
          role="tab"
          onClick={() => setActiveTab('honor')}
          className={`tab text-xs font-semibold gap-2 ${
            activeTab === 'honor'
              ? 'tab-active text-primary'
              : 'text-base-content/60 hover:text-base-content'
          }`}
        >
          <DollarSign className="w-4 h-4" /> Tab Riwayat Honor (10 Data)
        </button>
      </div>

      {/* TAB 1: RIWAYAT KEGIATAN */}
      {activeTab === 'kegiatan' && (
        <div className="card bg-base-100 rounded-lg border border-base-300 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="table table-sm w-full text-left text-xs">
              <thead>
                <tr className="bg-base-200 text-base-content/70 font-semibold border-b border-base-300 uppercase tracking-wider text-[11px]">
                  <th className="p-3.5 w-12 text-center">No</th>
                  <th className="p-3.5">Nama Kegiatan</th>
                  <th className="p-3.5">Tanggal</th>
                  <th className="p-3.5">Lokasi Tempat</th>
                  <th className="p-3.5 text-center">Status</th>
                  <th className="p-3.5 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-base-300 text-base-content">
                {riwayatKegiatan.map((rk, idx) => (
                  <tr key={rk.id} className="hover:bg-base-200/50 transition-colors cursor-pointer" onClick={() => setSelectedKegiatan(rk)}>
                    <td className="p-3.5 text-center font-mono tabular-nums text-base-content/50 font-semibold">{idx + 1}</td>
                    <td className="p-3.5 font-semibold text-base-content">{rk.nama}</td>
                    <td className="p-3.5 font-mono tabular-nums text-base-content/70 whitespace-nowrap">{rk.tanggal}</td>
                    <td className="p-3.5 text-base-content/70">{rk.lokasi}</td>
                    <td className="p-3.5 text-center">
                      <span className="badge badge-success badge-outline badge-sm font-semibold">
                        {rk.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-center">
                      <button
                        onClick={(e) => { e.stopPropagation(); setSelectedKegiatan(rk); }}
                        className="btn btn-ghost btn-xs text-primary font-semibold gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" /> Detail
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: RIWAYAT HONOR */}
      {activeTab === 'honor' && (
        <div className="card bg-base-100 rounded-lg border border-base-300 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="table table-sm w-full text-left text-xs">
              <thead>
                <tr className="bg-base-200 text-base-content/70 font-semibold border-b border-base-300 uppercase tracking-wider text-[11px]">
                  <th className="p-3.5 w-12 text-center">No</th>
                  <th className="p-3.5">Nama Kegiatan</th>
                  <th className="p-3.5">Tanggal Pencairan</th>
                  <th className="p-3.5 text-right">Nominal Honor</th>
                  <th className="p-3.5 text-center">Status</th>
                  <th className="p-3.5 text-center">Detail</th>
                  <th className="p-3.5 text-center">Aksi Konfirmasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-base-300 text-base-content">
                {riwayatHonor.map((rh, idx) => {
                  const isConfirmed = confirmedList[rh.id] || false;
                  return (
                    <tr key={rh.id} className="hover:bg-base-200/50 transition-colors cursor-pointer" onClick={() => setSelectedHonor(rh)}>
                      <td className="p-3.5 text-center font-mono tabular-nums text-base-content/50 font-semibold">{idx + 1}</td>
                      <td className="p-3.5 font-semibold text-base-content max-w-xs">{rh.kegiatan}</td>
                      <td className="p-3.5 font-mono tabular-nums text-base-content/70 whitespace-nowrap">{rh.tanggal}</td>
                      <td className="p-3.5 font-mono tabular-nums font-semibold text-success text-right">
                        Rp {rh.nominal.toLocaleString('id-ID')}
                      </td>
                      <td className="p-3.5 text-center">
                        <span className="badge badge-success badge-outline badge-sm font-semibold">
                          {rh.status}
                        </span>
                      </td>
                      <td className="p-3.5 text-center">
                        <button
                          onClick={(e) => { e.stopPropagation(); setSelectedHonor(rh); }}
                          className="btn btn-ghost btn-xs text-primary font-semibold gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" /> Lihat
                        </button>
                      </td>
                      <td className="p-3.5 text-center">
                        {isConfirmed ? (
                          <span className="text-success font-semibold text-xs inline-flex items-center justify-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Diterima
                          </span>
                        ) : (
                          <button
                            onClick={(e) => { e.stopPropagation(); handleConfirm(rh.id, rh.kegiatan); }}
                            className="btn btn-success btn-xs rounded-lg font-semibold"
                          >
                            Konfirmasi Terima
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* POPUP DETAIL KEGIATAN */}
      {selectedKegiatan && (
        <div className="modal modal-open bg-black/50" onClick={() => setSelectedKegiatan(null)}>
          <div className="modal-box max-w-md w-full p-6 rounded-lg border border-base-300 bg-base-100 space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between border-b border-base-300 pb-3">
              <div>
                <span className="text-[10px] font-semibold text-primary uppercase tracking-wider block">Detail Kegiatan</span>
                <h3 className="text-base font-bold text-base-content mt-0.5">{selectedKegiatan.nama}</h3>
              </div>
              <button onClick={() => setSelectedKegiatan(null)} className="btn btn-ghost btn-xs btn-square rounded-lg text-base-content/60">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-base-200/60 border border-base-300">
                  <span className="text-[10px] text-base-content/50 font-semibold uppercase block mb-0.5">Tanggal</span>
                  <span className="font-mono tabular-nums font-semibold text-base-content">{selectedKegiatan.tanggal}</span>
                </div>
                <div className="p-3 rounded-lg bg-base-200/60 border border-base-300">
                  <span className="text-[10px] text-base-content/50 font-semibold uppercase block mb-0.5">Status</span>
                  <span className="font-semibold text-success">{selectedKegiatan.status}</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-base-200/60 border border-base-300">
                <span className="text-[10px] text-base-content/50 font-semibold uppercase block mb-0.5">Lokasi</span>
                <span className="font-semibold text-base-content flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-base-content/50" /> {selectedKegiatan.lokasi}
                </span>
              </div>
              <div className="p-3 rounded-lg bg-base-200/60 border border-base-300">
                <span className="text-[10px] text-primary font-semibold uppercase block mb-0.5">Catatan</span>
                <span className="text-base-content/75">Kegiatan resmi paguyuban yang telah diselesaikan dengan baik. Laporan telah divalidasi Sie SDM.</span>
              </div>
            </div>
            <div className="pt-3 border-t border-base-300 flex justify-end">
              <button onClick={() => setSelectedKegiatan(null)} className="btn btn-primary btn-sm rounded-lg text-xs font-semibold">Tutup</button>
            </div>
          </div>
        </div>
      )}

      {/* POPUP DETAIL HONOR */}
      {selectedHonor && (
        <div className="modal modal-open bg-black/50" onClick={() => setSelectedHonor(null)}>
          <div className="modal-box max-w-md w-full p-6 rounded-lg border border-base-300 bg-base-100 space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between border-b border-base-300 pb-3">
              <div>
                <span className="text-[10px] font-semibold text-success uppercase tracking-wider block">Detail Honor</span>
                <h3 className="text-base font-bold text-base-content mt-0.5">{selectedHonor.kegiatan}</h3>
              </div>
              <button onClick={() => setSelectedHonor(null)} className="btn btn-ghost btn-xs btn-square rounded-lg text-base-content/60">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div className="p-4 rounded-lg bg-base-200/60 border border-base-300 flex items-center gap-3">
                <DollarSign className="w-7 h-7 text-success shrink-0" />
                <div>
                  <span className="text-[10px] text-base-content/60 font-semibold uppercase block">Nominal Honor Diterima</span>
                  <span className="text-2xl font-bold text-success font-mono tabular-nums">Rp {selectedHonor.nominal.toLocaleString('id-ID')}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-base-200/60 border border-base-300">
                  <span className="text-[10px] text-base-content/50 font-semibold uppercase block mb-0.5">Tanggal Pencairan</span>
                  <span className="font-mono tabular-nums font-semibold text-base-content">{selectedHonor.tanggal}</span>
                </div>
                <div className="p-3 rounded-lg bg-base-200/60 border border-base-300">
                  <span className="text-[10px] text-base-content/50 font-semibold uppercase block mb-0.5">Status Pembayaran</span>
                  <span className="font-semibold text-success">{selectedHonor.status}</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-base-200/60 border border-base-300">
                <span className="text-[10px] text-primary font-semibold uppercase block mb-0.5">Keterangan</span>
                <span className="text-base-content/75">Honor telah dicairkan oleh Bendahara Paguyuban dan ditransfer ke rekening talent. Harap konfirmasi penerimaan.</span>
              </div>
            </div>
            <div className="pt-3 border-t border-base-300 flex justify-end gap-2">
              <button onClick={() => setSelectedHonor(null)} className="btn btn-ghost btn-sm rounded-lg text-xs font-semibold">Tutup</button>
              {!confirmedList[selectedHonor.id] && (
                <button
                  onClick={() => { handleConfirm(selectedHonor.id, selectedHonor.kegiatan); setSelectedHonor(null); }}
                  className="btn btn-success btn-sm rounded-lg text-xs font-semibold"
                >
                  Konfirmasi Terima Honor
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification Konfirmasi Honor */}
      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 alert alert-success rounded-lg shadow-sm py-2.5 px-4 text-xs flex items-center gap-2.5 w-auto max-w-lg">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span className="font-semibold">{toastMsg}</span>
          <button 
            onClick={() => setToastMsg(null)}
            className="btn btn-ghost btn-xs btn-square"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 6. HALAMAN RATING & PROFIL (Skor Rating Bintang/Angka, Form Upload Portofolio, Toggle Keaktifan)
// ============================================================================
interface TalentRatingProfileProps {
  talent: User;
  onUpdateProfile?: (updated: User) => void;
}

export function TalentRatingAndProfile({ talent, onUpdateProfile }: TalentRatingProfileProps) {
  const [isActive, setIsActive] = useState(talent.status === 'Aktif');
  const [nama, setNama] = useState(talent.nama);
  const [email, setEmail] = useState(talent.email);
  const [telepon, setTelepon] = useState(talent.telepon);
  const [spesialisasi, setSpesialisasi] = useState(talent.spesialisasi || 'MC Bilingual & Keprotokolan');
  const [bio, setBio] = useState(talent.bio || '');
  const [portfolioFiles, setPortfolioFiles] = useState<
    NonNullable<User['portofolioFiles']>
  >(
    talent.portofolioFiles || [
      {
        id: 'pf_1',
        nama: talent.portofolioLink || 'portofolio_cak_aditya_2026.pdf',
        tipe: 'Sertifikat',
        ukuran: '1.4 MB',
        tanggal: '2026-06-01'
      },
      {
        id: 'pf_2',
        nama: 'dokumentasi_busana_adat_beskap.jpg',
        tipe: 'Foto',
        ukuran: '820 KB',
        tanggal: '2026-06-12'
      }
    ]
  );
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const notify = (msg: string) => {
    setSaveMessage(msg);
    setTimeout(() => setSaveMessage(null), 3000);
  };

  const handleToggle = () => {
    const nextStatus = !isActive;
    setIsActive(nextStatus);
    if (onUpdateProfile) {
      onUpdateProfile({
        ...talent,
        nama,
        email,
        telepon,
        spesialisasi,
        bio,
        portofolioFiles: portfolioFiles,
        status: nextStatus ? 'Aktif' : 'Nonaktif'
      });
    }
    notify(`Status keaktifan berhasil diubah menjadi ${nextStatus ? 'Aktif' : 'Nonaktif'}.`);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdateProfile) {
      onUpdateProfile({
        ...talent,
        nama: nama.trim() || talent.nama,
        email: email.trim() || talent.email,
        telepon: telepon.trim() || talent.telepon,
        spesialisasi: spesialisasi.trim(),
        bio: bio.trim(),
        status: isActive ? 'Aktif' : 'Nonaktif',
        portofolioFiles: portfolioFiles,
        portofolioLink: portfolioFiles[0]?.nama || talent.portofolioLink
      });
    }
    notify('Data profil talent berhasil diperbarui dan disimpan!');
  };

  const handlePortfolioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const newItems: NonNullable<User['portofolioFiles']> = (Array.from(files) as File[]).map((file, idx) => {
      let tipe: 'Foto' | 'Video' | 'Sertifikat' | 'Dokumen' = 'Dokumen';
      if (file.type.startsWith('image/')) tipe = 'Foto';
      else if (file.type.startsWith('video/')) tipe = 'Video';
      else if (file.name.toLowerCase().endsWith('.pdf')) tipe = 'Sertifikat';

      const sizeStr =
        file.size >= 1024 * 1024
          ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
          : `${Math.max(1, Math.round(file.size / 1024))} KB`;

      return {
        id: `pf_${Date.now()}_${idx}`,
        nama: file.name,
        tipe,
        ukuran: sizeStr,
        url: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined,
        tanggal: new Date().toISOString().split('T')[0]
      };
    });

    const updated = [...newItems, ...portfolioFiles];
    setPortfolioFiles(updated);
    if (onUpdateProfile) {
      onUpdateProfile({
        ...talent,
        portofolioFiles: updated,
        portofolioLink: updated[0]?.nama || talent.portofolioLink
      });
    }
    notify(`${newItems.length} berkas portofolio berhasil ditambahkan!`);
    e.target.value = '';
  };

  const handleRemovePortfolio = (id: string) => {
    const updated = portfolioFiles.filter(f => f.id !== id);
    setPortfolioFiles(updated);
    if (onUpdateProfile) {
      onUpdateProfile({
        ...talent,
        portofolioFiles: updated,
        portofolioLink: updated[0]?.nama || ''
      });
    }
    notify('Berkas portofolio berhasil dihapus.');
  };

  return (
    <div className="space-y-6 font-sans max-w-4xl">
      <div className="border-b border-base-300 pb-4">
        <h2 className="text-2xl font-bold text-base-content">Profil, Rating &amp; Portofolio</h2>
        <p className="text-xs text-base-content/60 mt-1">
          Perbarui biodata talent, kelola status ketersediaan, pantau rating performa, dan unggah file portofolio (foto/video/sertifikat).
        </p>
      </div>

      {saveMessage && (
        <div className="alert alert-success rounded-lg text-xs font-semibold py-3">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{saveMessage}</span>
        </div>
      )}

      {/* Skor Rating & Toggle Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-base-100 border border-base-300 rounded-lg p-6 flex flex-col justify-between">
          <div className="space-y-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-base-content/60 block">Skor Rating Performa</span>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold font-mono tabular-nums tracking-tight text-base-content">{talent.rating || 4.95}</span>
              <span className="text-base-content/50 text-sm font-mono">/ 5.0</span>
            </div>
            <div className="flex items-center gap-1 py-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-4 h-4 fill-warning text-warning" />
              ))}
            </div>
          </div>
          <span className="mt-4 badge badge-outline badge-sm font-semibold self-start">
            Grade: Duta Teladan Utama
          </span>
        </div>

        <div className="md:col-span-2 card bg-base-100 rounded-lg p-6 border border-base-300 flex flex-col justify-between">
          <div>
            <h3 className="font-semibold text-sm text-base-content mb-1">Status Keaktifan Bertugas</h3>
            <p className="text-xs text-base-content/60 leading-relaxed">
              Atur ketersediaan jadwal Anda. Bila nonaktif (cuti/kuliah), Sie SDM tidak akan mem-plotting jadwal tugas baru untuk Anda.
            </p>
          </div>

          <div className="mt-4 p-4 rounded-lg bg-base-200/60 border border-base-300 flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold text-base-content block">Ketersediaan Saat Ini:</span>
              <span className={`text-sm font-semibold ${isActive ? 'text-success' : 'text-base-content/50'}`}>
                {isActive ? 'Aktif (Siap Menerima Mandat)' : 'Nonaktif (Cuti Penugasan)'}
              </span>
            </div>

            <input
              type="checkbox"
              role="switch"
              aria-checked={isActive}
              checked={isActive}
              onChange={handleToggle}
              className="toggle toggle-success"
            />
          </div>
        </div>
      </div>

      {/* Form Edit Profil Talent */}
      <form onSubmit={handleSaveProfile} className="card bg-base-100 rounded-lg p-6 md:p-8 border border-base-300 space-y-4 text-xs">
        <div className="flex items-center justify-between border-b border-base-300 pb-3">
          <h3 className="font-semibold text-base text-base-content flex items-center gap-2">
            <UserIcon className="w-4 h-4 text-primary" /> Edit Profil Talent
          </h3>
          <span className="badge badge-outline badge-sm font-mono">
            {talent.angkatan || 'Cak Ning 2024'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-base-content font-semibold mb-1.5">Nama Lengkap *</label>
            <input
              type="text"
              required
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="input input-bordered w-full rounded-lg text-xs bg-base-100"
            />
          </div>
          <div>
            <label className="block text-base-content font-semibold mb-1.5">Spesialisasi / Keahlian</label>
            <input
              type="text"
              value={spesialisasi}
              onChange={(e) => setSpesialisasi(e.target.value)}
              placeholder="Contoh: MC Bilingual & Protokoler VIP"
              className="input input-bordered w-full rounded-lg text-xs bg-base-100"
            />
          </div>
          <div>
            <label className="block text-base-content font-semibold mb-1.5">Email *</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input input-bordered w-full rounded-lg text-xs bg-base-100"
            />
          </div>
          <div>
            <label className="block text-base-content font-semibold mb-1.5">No. Telepon / WhatsApp *</label>
            <input
              type="text"
              required
              value={telepon}
              onChange={(e) => setTelepon(e.target.value)}
              className="input input-bordered w-full rounded-lg text-xs font-mono bg-base-100"
            />
          </div>
        </div>

        <div>
          <label className="block text-base-content font-semibold mb-1.5">Bio Singkat &amp; Pengalaman</label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Ceritakan latar belakang pendidikan, prestasi, dan pengalaman duta wisata Anda..."
            className="textarea textarea-bordered w-full rounded-lg text-xs bg-base-100 leading-relaxed"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="btn btn-primary btn-sm rounded-lg text-xs font-semibold gap-1.5"
          >
            <Save className="w-4 h-4" /> Simpan Perubahan Profil
          </button>
        </div>
      </form>

      {/* Kotak Upload Portofolio (Foto / Video / Sertifikat) */}
      <div className="card bg-base-100 rounded-lg p-6 md:p-8 border border-base-300 space-y-5 text-xs">
        <div className="flex items-center justify-between border-b border-base-300 pb-3">
          <div>
            <h3 className="font-semibold text-base text-base-content">
              Portofolio Digital (Foto / Video / Sertifikat)
            </h3>
            <p className="text-[11px] text-base-content/60 mt-0.5">
              Unggah file portofolio langsung dari perangkat Anda (dapat memilih lebih dari 1 berkas sekaligus).
            </p>
          </div>
          <span className="text-xs font-mono tabular-nums text-base-content/60">
            <strong>{portfolioFiles.length}</strong> Berkas
          </span>
        </div>

        <label className="block border-2 border-dashed border-base-300 hover:border-primary rounded-lg p-7 text-center bg-base-200/40 hover:bg-base-200/70 transition-colors cursor-pointer space-y-2">
          <input
            type="file"
            accept="image/*,video/*,.pdf,.doc,.docx"
            multiple
            onChange={handlePortfolioUpload}
            className="hidden"
          />
          <Upload className="w-8 h-8 text-base-content/40 mx-auto" />
          <p className="font-semibold text-base-content text-sm">Klik di sini untuk memilih file portofolio</p>
          <p className="text-[11px] text-base-content/60">
            Mendukung Foto (JPG, PNG), Video (MP4, MOV), dan Sertifikat / CV (PDF, DOCX)
          </p>
        </label>

        {/* Daftar Berkas Portofolio Terunggah */}
        {portfolioFiles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {portfolioFiles.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between gap-3 p-3 rounded-lg border border-base-300 bg-base-200/40 hover:bg-base-100 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {file.url ? (
                    <img
                      src={file.url}
                      alt={file.nama}
                      className="w-10 h-10 rounded-lg object-cover border border-base-300 shrink-0"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border border-base-300 bg-base-200 text-primary">
                      {file.tipe === 'Video' ? (
                        <Video className="w-4 h-4" />
                      ) : file.tipe === 'Foto' ? (
                        <ImageIcon className="w-4 h-4" />
                      ) : (
                        <FileCheck className="w-4 h-4" />
                      )}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="font-semibold text-base-content truncate text-xs" title={file.nama}>
                      {file.nama}
                    </p>
                    <p className="text-[11px] text-base-content/60 font-mono tabular-nums">
                      {file.tipe} &bull; {file.ukuran} &bull; {file.tanggal}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemovePortfolio(file.id)}
                  className="btn btn-ghost btn-xs btn-square text-base-content/50 hover:text-error shrink-0"
                  title="Hapus berkas portofolio"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-base-content/50 italic py-4">
            Belum ada file portofolio yang diunggah.
          </p>
        )}
      </div>
    </div>
  );
}
