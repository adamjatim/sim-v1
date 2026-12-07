import React, { useState } from 'react';
import { User, Penugasan } from '../types';
import { 
  Award, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  FileText, 
  Upload, 
  Eye, 
  DollarSign, 
  Star, 
  Check, 
  ArrowLeft, 
  ChevronRight, 
  FileCheck,
  TrendingUp,
  ShieldCheck,
  Sparkles,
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
    <div className="space-y-6 animate-fade-in font-sans">
      <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-black text-[#1A3C5E]">Dashboard Talent</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Halo, <strong>{talent.nama}</strong> ({talent.angkatan || 'Cak Ning 2024'}). Selamat bertugas melayani pariwisata Surabaya.
          </p>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 self-start sm:self-auto">
          Status: {talent.status}
        </span>
      </div>

      {/* 3 Kartu Statistik (Tugas Aktif, Rating Performa, Total Honor) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Tugas Aktif */}
        <div 
          onClick={() => onNavigateToScreen('TALENT_ASSIGNMENTS')}
          className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-[#1A3C5E] hover:shadow-md transition-all cursor-pointer group flex items-center justify-between"
        >
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Tugas Aktif</span>
            <span className="text-3xl font-black text-[#1A3C5E] font-mono block">2 Tugas</span>
            <p className="text-[11px] text-emerald-600 font-medium">Terkonfirmasi Mendatang</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#1A3C5E] flex items-center justify-center group-hover:scale-110 transition-transform">
            <Calendar className="w-7 h-7" />
          </div>
        </div>

        {/* Rating Performa */}
        <div 
          onClick={() => onNavigateToScreen('TALENT_RATING_PROFILE')}
          className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-[#1A3C5E] hover:shadow-md transition-all cursor-pointer group flex items-center justify-between"
        >
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Rating Performa</span>
            <span className="text-3xl font-black text-amber-500 font-mono flex items-center gap-1">
              4.95 <Star className="w-6 h-6 fill-amber-500 text-amber-500 inline" />
            </span>
            <p className="text-[11px] text-slate-500 font-medium">Predikat Duta Teladan</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Award className="w-7 h-7" />
          </div>
        </div>

        {/* Total Honor */}
        <div 
          onClick={() => onNavigateToScreen('TALENT_HISTORY')}
          className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-[#1A3C5E] hover:shadow-md transition-all cursor-pointer group flex items-center justify-between"
        >
          <div className="space-y-1">
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Total Honor Diterima</span>
            <span className="text-2xl font-black text-emerald-700 font-mono block">
              Rp {totalHonorPaid.toLocaleString('id-ID')}
            </span>
            <p className="text-[11px] text-slate-500 font-medium">Tercatat Lunas di Kas</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:scale-110 transition-transform">
            <DollarSign className="w-7 h-7" />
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
  // 10 data dummy
  const list10 = penugasanList.slice(0, 10);

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-2xl font-black text-[#1A3C5E]">Penugasan Saya</h2>
        <p className="text-xs text-slate-500 mt-0.5">Tabel 10 agenda penugasan yang diberikan kepada Anda selaku Duta Wisata Surabaya.</p>
      </div>

      {/* Tabel dengan kolom: Nama Kegiatan, Tanggal, Lokasi, Status, Aksi */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
                <th className="p-3.5 w-12 text-center">No</th>
                <th className="p-3.5">Nama Kegiatan</th>
                <th className="p-3.5">Tanggal</th>
                <th className="p-3.5">Lokasi</th>
                <th className="p-3.5 text-center">Status</th>
                <th className="p-3.5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {list10.map((item, idx) => {
                let badgeClass = 'bg-blue-50 text-[#1A3C5E] border-blue-200';
                if (item.status === 'Selesai') badgeClass = 'bg-emerald-50 text-emerald-800 border-emerald-200';
                if (item.status === 'Dikonfirmasi') badgeClass = 'bg-indigo-50 text-indigo-800 border-indigo-200';
                if (item.status === 'Menunggu Konfirmasi') badgeClass = 'bg-amber-50 text-amber-800 border-amber-200';

                return (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3.5 text-center font-mono text-slate-400 font-semibold">{idx + 1}</td>
                    <td className="p-3.5 font-bold text-[#1A3C5E] max-w-xs">{item.kegiatanNama}</td>
                    <td className="p-3.5 font-mono text-slate-600 whitespace-nowrap">{item.tanggal}</td>
                    <td className="p-3.5 text-slate-600">{item.lokasi}</td>
                    <td className="p-3.5 text-center">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border inline-block ${badgeClass}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-center">
                      <button
                        onClick={() => onSelectPenugasan(item.id)}
                        className="px-3 py-1.5 rounded-lg bg-[#1A3C5E] hover:bg-slate-800 text-white font-semibold text-xs flex items-center gap-1 mx-auto shadow-xs cursor-pointer transition-colors"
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
      <div className="p-8 text-center bg-white rounded-2xl border border-slate-200">
        <p className="text-sm text-slate-500">Penugasan tidak ditemukan.</p>
        <button onClick={onBack} className="mt-3 px-4 py-2 bg-[#1A3C5E] text-white rounded-lg text-xs font-bold">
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
    <div className="space-y-6 animate-fade-in font-sans max-w-4xl">
      <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
        <button onClick={onBack} className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-600 cursor-pointer">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-2xl font-black text-[#1A3C5E]">Detail Penugasan</h2>
          <p className="text-xs text-slate-500 mt-0.5">Informasi mandat kegiatan resmi duta wisata.</p>
        </div>
      </div>

      {responseNotice && (
        <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-[#1A3C5E] text-xs flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
          <span>{responseNotice}</span>
        </div>
      )}

      {/* Card Info Detail Kegiatan */}
      <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wider block mb-1">Agenda Penugasan Duta</span>
            <h3 className="text-xl font-bold text-[#1A3C5E]">{item.kegiatanNama}</h3>
            <p className="text-xs text-slate-500 mt-1 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-400" /> {item.tanggal} &bull; Pukul 08.00 WIB s/d Selesai
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#1A3C5E] border border-blue-200">
            {item.status}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px] block">Lokasi Kegiatan</span>
            <p className="font-semibold text-slate-800 flex items-center gap-1.5 text-sm">
              <MapPin className="w-4 h-4 text-red-500 shrink-0" /> {item.lokasi}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px] block">Dresscode Pakaian Adat</span>
            <p className="font-semibold text-slate-800 text-sm">
              Cak: Beskap Lengkap &bull; Ning: Kebaya Selendang Khas Surabaya
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px] block">Honorarium</span>
            <p className="font-mono font-bold text-emerald-700 text-base">
              Rp {(item.honor || 350000).toLocaleString('id-ID')}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px] block">Narahubung Lapangan (LO)</span>
            <p className="font-semibold text-slate-800 text-sm">Cak Dimas Rahmad (0812-3456-7801)</p>
          </div>
        </div>

        {/* Tombol Terima / Tolak HANYA tampil jika status 'Menunggu Konfirmasi' */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          {item.status === 'Menunggu Konfirmasi' ? (
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => handleAction(true)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-7 rounded-xl text-sm flex items-center gap-2 shadow-md cursor-pointer transition-all"
              >
                <CheckCircle2 className="w-4 h-4" /> Terima Tugas
              </button>
              <button
                onClick={() => handleAction(false)}
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-7 rounded-xl text-sm flex items-center gap-2 shadow-md cursor-pointer transition-all"
              >
                <XCircle className="w-4 h-4" /> Tolak Tugas
              </button>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 text-xs font-semibold">
              {item.status === 'Dikonfirmasi' && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
              {item.status === 'Selesai' && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
              {item.status === 'Ditolak' && <XCircle className="w-4 h-4 text-rose-600" />}
              <span>
                Status saat ini: <strong className="text-[#1A3C5E]">{item.status}</strong>
              </span>
            </div>
          )}

          {/* Tombol Buat Laporan HANYA dapat diakses jika tugas sudah 'Selesai' */}
          {item.status === 'Selesai' ? (
            <button
              onClick={() => onNavigateToReport(item.id)}
              className="bg-[#1A3C5E] hover:bg-slate-800 text-white font-bold py-2.5 px-5 rounded-xl text-xs flex items-center gap-1.5 shadow-sm cursor-pointer transition-all"
            >
              <FileText className="w-4 h-4" /> Buat Laporan Kegiatan
            </button>
          ) : (
            <div
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-400 font-semibold text-xs cursor-not-allowed"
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
    <div className="space-y-6 animate-fade-in font-sans max-w-3xl">
      <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
        <button onClick={onCancel} className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-600 cursor-pointer">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-2xl font-black text-[#1A3C5E]">Buat Laporan Penugasan</h2>
          <p className="text-xs text-slate-500 mt-0.5">Unggah bukti foto kehadiran dan deskripsi kegiatan yang telah selesai dilaksanakan.</p>
        </div>
      </div>

      {!isCompleted ? (
        <div className="bg-white rounded-2xl p-8 border border-amber-200 shadow-xs text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center">
            <Lock className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-base font-black text-[#1A3C5E]">Halaman Laporan Terkunci</h3>
            <p className="text-xs text-slate-600 mt-1 max-w-md mx-auto leading-relaxed">
              Formulir buat laporan hanya dapat diakses apabila tugas sudah berstatus <strong>Selesai</strong>. Status tugas <strong>"{item?.kegiatanNama}"</strong> saat ini adalah <strong>{item?.status}</strong>.
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-xl bg-[#1A3C5E] hover:bg-slate-800 text-white font-bold text-xs cursor-pointer inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Detail Penugasan
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-6 text-xs">
          {formError && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{formError}</span>
            </div>
          )}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Kegiatan</span>
              <strong className="text-slate-800 text-sm block mt-0.5">{item.kegiatanNama}</strong>
              <span className="text-slate-500">{item.tanggal} &bull; {item.lokasi}</span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold self-start sm:self-center">
              Status: Selesai
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Real File Uploader Foto Bukti Kehadiran */}
            <div>
              <label className="block text-slate-700 font-bold mb-2">Upload Foto Bukti Kehadiran *</label>
              <label className="block border-2 border-dashed border-slate-300 hover:border-[#1A3C5E] rounded-xl p-6 text-center bg-slate-50 hover:bg-blue-50/30 transition-colors cursor-pointer">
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
                      className="max-h-52 mx-auto rounded-xl border border-slate-200 shadow-xs object-contain"
                    />
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-mono text-[11px]">
                      <FileCheck className="w-3.5 h-3.5" /> {fotoFile} {fotoSize && `(${fotoSize})`}
                    </div>
                    <p className="text-[11px] text-slate-500">Klik kotak ini untuk mengganti foto</p>
                  </div>
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                    <p className="font-bold text-slate-700">Klik untuk memilih foto bukti kehadiran dari perangkat</p>
                    <p className="text-[11px] text-slate-400 mt-1">Format didukung: JPG, JPEG, PNG, WEBP (Maks. 5MB)</p>
                    {fotoFile && (
                      <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded bg-blue-50 border border-blue-200 text-[#1A3C5E] font-mono text-[11px]">
                        <FileCheck className="w-3.5 h-3.5" /> {fotoFile}
                      </div>
                    )}
                  </>
                )}
              </label>
            </div>

            {/* Textarea Deskripsi Kegiatan */}
            <div>
              <label className="block text-slate-700 font-bold mb-1">Deskripsi Kegiatan *</label>
              <textarea
                rows={5}
                required
                placeholder="Ceritakan jalannya acara penugasan, siapa saja tamu yang disambut, serta evaluasi lapangan..."
                value={deskripsi}
                onChange={(e) => setDeskripsi(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-none focus:border-[#1A3C5E] leading-relaxed"
              />
            </div>

            {/* Tombol Kirim Laporan */}
            <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onCancel}
                className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#1A3C5E] hover:bg-slate-800 text-white font-bold flex items-center gap-1.5 shadow-md cursor-pointer transition-all"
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

  // 10 Data Dummy Riwayat Kegiatan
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

  // 10 Data Dummy Riwayat Honor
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
    <div className="space-y-6 animate-fade-in font-sans">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-2xl font-black text-[#1A3C5E]">Riwayat Kegiatan & Honor</h2>
        <p className="text-xs text-slate-500 mt-0.5">Arsip seluruh penugasan pariwisata yang telah selesai serta rekapitulasi pencairan honor.</p>
      </div>

      {/* Tab Switcher */}
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setActiveTab('kegiatan')}
          className={`py-3 px-6 font-bold text-xs border-b-2 cursor-pointer transition-colors flex items-center gap-2 ${
            activeTab === 'kegiatan'
              ? 'border-[#1A3C5E] text-[#1A3C5E]'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <Calendar className="w-4 h-4" /> Tab Riwayat Kegiatan (10 Data)
        </button>
        <button
          onClick={() => setActiveTab('honor')}
          className={`py-3 px-6 font-bold text-xs border-b-2 cursor-pointer transition-colors flex items-center gap-2 ${
            activeTab === 'honor'
              ? 'border-emerald-600 text-emerald-700'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <DollarSign className="w-4 h-4" /> Tab Riwayat Honor (10 Data)
        </button>
      </div>

      {/* TAB 1: RIWAYAT KEGIATAN */}
      {activeTab === 'kegiatan' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
                  <th className="p-3.5 w-12 text-center">No</th>
                  <th className="p-3.5">Nama Kegiatan</th>
                  <th className="p-3.5">Tanggal</th>
                  <th className="p-3.5">Lokasi Tempat</th>
                  <th className="p-3.5 text-center">Status</th>
                  <th className="p-3.5 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {riwayatKegiatan.map((rk, idx) => (
                  <tr key={rk.id} className="hover:bg-blue-50/60 transition-colors cursor-pointer" onClick={() => setSelectedKegiatan(rk)}>
                    <td className="p-3.5 text-center font-mono text-slate-400 font-semibold">{idx + 1}</td>
                    <td className="p-3.5 font-bold text-[#1A3C5E]">{rk.nama}</td>
                    <td className="p-3.5 font-mono text-slate-600 whitespace-nowrap">{rk.tanggal}</td>
                    <td className="p-3.5 text-slate-600">{rk.lokasi}</td>
                    <td className="p-3.5 text-center">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 inline-block">
                        {rk.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-center">
                      <button
                        onClick={(e) => { e.stopPropagation(); setSelectedKegiatan(rk); }}
                        className="px-2.5 py-1 rounded-lg bg-[#1A3C5E]/10 hover:bg-[#1A3C5E] hover:text-white text-[#1A3C5E] font-bold text-[10px] transition-colors cursor-pointer flex items-center gap-1 mx-auto"
                      >
                        <Eye className="w-3 h-3" /> Detail
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: RIWAYAT HONOR (Ada Tombol "Konfirmasi Terima") */}
      {activeTab === 'honor' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
                  <th className="p-3.5 w-12 text-center">No</th>
                  <th className="p-3.5">Nama Kegiatan</th>
                  <th className="p-3.5">Tanggal Pencairan</th>
                  <th className="p-3.5 text-right">Nominal Honor</th>
                  <th className="p-3.5 text-center">Status</th>
                  <th className="p-3.5 text-center">Detail</th>
                  <th className="p-3.5 text-center">Aksi Konfirmasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {riwayatHonor.map((rh, idx) => {
                  const isConfirmed = confirmedList[rh.id] || false;
                  return (
                    <tr key={rh.id} className="hover:bg-emerald-50/50 transition-colors cursor-pointer" onClick={() => setSelectedHonor(rh)}>
                      <td className="p-3.5 text-center font-mono text-slate-400 font-semibold">{idx + 1}</td>
                      <td className="p-3.5 font-bold text-[#1A3C5E] max-w-xs">{rh.kegiatan}</td>
                      <td className="p-3.5 font-mono text-slate-600 whitespace-nowrap">{rh.tanggal}</td>
                      <td className="p-3.5 font-mono font-bold text-emerald-700 text-right">
                        Rp {rh.nominal.toLocaleString('id-ID')}
                      </td>
                      <td className="p-3.5 text-center">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 inline-block">
                          {rh.status}
                        </span>
                      </td>
                      <td className="p-3.5 text-center">
                        <button
                          onClick={(e) => { e.stopPropagation(); setSelectedHonor(rh); }}
                          className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-700 font-bold text-[10px] border border-emerald-200 transition-colors cursor-pointer flex items-center gap-1 mx-auto"
                        >
                          <Eye className="w-3 h-3" /> Lihat
                        </button>
                      </td>
                      <td className="p-3.5 text-center">
                        {isConfirmed ? (
                          <span className="text-emerald-700 font-bold text-[11px] flex items-center justify-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Diterima
                          </span>
                        ) : (
                          <button
                            onClick={(e) => { e.stopPropagation(); handleConfirm(rh.id, rh.kegiatan); }}
                            className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] shadow-xs cursor-pointer transition-colors"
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
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 p-4" onClick={() => setSelectedKegiatan(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 border border-slate-200 space-y-4 animate-in fade-in zoom-in-95 duration-150" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider block">Detail Kegiatan</span>
                <h3 className="text-base font-black text-[#1A3C5E] mt-0.5">{selectedKegiatan.nama}</h3>
              </div>
              <button onClick={() => setSelectedKegiatan(null)} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block mb-0.5">Tanggal</span>
                  <span className="font-mono font-semibold text-slate-700">{selectedKegiatan.tanggal}</span>
                </div>
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block mb-0.5">Status</span>
                  <span className="font-bold text-emerald-700">{selectedKegiatan.status}</span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-0.5">Lokasi</span>
                <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" /> {selectedKegiatan.lokasi}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200">
                <span className="text-[10px] text-[#1A3C5E] font-bold uppercase block mb-0.5">Catatan</span>
                <span className="text-slate-600">Kegiatan resmi paguyuban yang telah diselesaikan dengan baik. Laporan telah divalidasi Sie SDM.</span>
              </div>
            </div>
            <div className="pt-2 border-t border-slate-100 flex justify-end">
              <button onClick={() => setSelectedKegiatan(null)} className="px-4 py-2 rounded-xl bg-[#1A3C5E] text-white font-bold text-xs cursor-pointer hover:bg-slate-800 transition-colors">Tutup</button>
            </div>
          </div>
        </div>
      )}

      {/* POPUP DETAIL HONOR */}
      {selectedHonor && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 p-4" onClick={() => setSelectedHonor(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 border border-slate-200 space-y-4 animate-in fade-in zoom-in-95 duration-150" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider block">Detail Honor</span>
                <h3 className="text-base font-black text-[#1A3C5E] mt-0.5">{selectedHonor.kegiatan}</h3>
              </div>
              <button onClick={() => setSelectedHonor(null)} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3">
                <DollarSign className="w-8 h-8 text-emerald-600 shrink-0" />
                <div>
                  <span className="text-[10px] text-emerald-600 font-bold uppercase block">Nominal Honor Diterima</span>
                  <span className="text-2xl font-black text-emerald-700 font-mono">Rp {selectedHonor.nominal.toLocaleString('id-ID')}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block mb-0.5">Tanggal Pencairan</span>
                  <span className="font-mono font-semibold text-slate-700">{selectedHonor.tanggal}</span>
                </div>
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                  <span className="text-[10px] text-slate-400 font-bold uppercase block mb-0.5">Status Pembayaran</span>
                  <span className="font-bold text-emerald-700">{selectedHonor.status}</span>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200">
                <span className="text-[10px] text-[#1A3C5E] font-bold uppercase block mb-0.5">Keterangan</span>
                <span className="text-slate-600">Honor telah dicairkan oleh Bendahara Paguyuban dan ditransfer ke rekening talent. Harap konfirmasi penerimaan.</span>
              </div>
            </div>
            <div className="pt-2 border-t border-slate-100 flex justify-end gap-2">
              <button onClick={() => setSelectedHonor(null)} className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer transition-colors">Tutup</button>
              {!confirmedList[selectedHonor.id] && (
                <button
                  onClick={() => { handleConfirm(selectedHonor.id, selectedHonor.kegiatan); setSelectedHonor(null); }}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs cursor-pointer transition-colors"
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
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#1A3C5E] text-white px-4 py-3 rounded-xl shadow-2xl border border-emerald-400 flex items-center gap-2.5 text-xs animate-in fade-in slide-in-from-bottom-2 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="font-semibold">{toastMsg}</span>
          <button 
            onClick={() => setToastMsg(null)}
            className="text-slate-300 hover:text-white p-0.5 rounded cursor-pointer ml-1"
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
    <div className="space-y-6 animate-fade-in font-sans max-w-4xl">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-2xl font-black text-[#1A3C5E]">Profil, Rating &amp; Portofolio</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Perbarui biodata talent, kelola status ketersediaan, pantau rating performa, dan unggah file portofolio (foto/video/sertifikat).
        </p>
      </div>

      {saveMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{saveMessage}</span>
        </div>
      )}

      {/* Skor Rating & Toggle Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-[#1A3C5E] to-[#244E7A] text-white rounded-2xl p-6 shadow-md flex flex-col justify-between">
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 block">Skor Rating Performa</span>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-black font-mono tracking-tight">{talent.rating || 4.95}</span>
              <span className="text-slate-300 text-sm">/ 5.0</span>
            </div>
            <div className="flex items-center gap-1 text-amber-400 py-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
          </div>
          <span className="mt-4 px-2.5 py-1 rounded bg-amber-400 text-slate-900 font-bold text-xs inline-block self-start">
            Grade: Duta Teladan Utama
          </span>
        </div>

        <div className="md:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-sm text-[#1A3C5E] mb-1">Status Keaktifan Bertugas</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Atur ketersediaan jadwal Anda. Bila nonaktif (cuti/kuliah), Sie SDM tidak akan mem-plotting jadwal tugas baru untuk Anda.
            </p>
          </div>

          <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-800 block">Ketersediaan Saat Ini:</span>
              <span className={`text-sm font-bold ${isActive ? 'text-emerald-700' : 'text-slate-400'}`}>
                {isActive ? 'Aktif (Siap Menerima Mandat)' : 'Nonaktif (Cuti Penugasan)'}
              </span>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={isActive}
              onClick={handleToggle}
              className={`w-14 h-7 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 ease-in-out ${
                isActive ? 'bg-emerald-600 justify-end' : 'bg-slate-300 justify-start'
              }`}
            >
              <div className="bg-white w-5 h-5 rounded-full shadow-md transform transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Form Edit Profil Talent */}
      <form onSubmit={handleSaveProfile} className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-4 text-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="font-bold text-base text-[#1A3C5E] flex items-center gap-2">
            <UserIcon className="w-4 h-4 text-amber-500" /> Edit Profil Talent
          </h3>
          <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
            {talent.angkatan || 'Cak Ning 2024'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-slate-700 font-bold mb-1">Nama Lengkap *</label>
            <input
              type="text"
              required
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:outline-none focus:border-[#1A3C5E]"
            />
          </div>
          <div>
            <label className="block text-slate-700 font-bold mb-1">Spesialisasi / Keahlian</label>
            <input
              type="text"
              value={spesialisasi}
              onChange={(e) => setSpesialisasi(e.target.value)}
              placeholder="Contoh: MC Bilingual & Protokoler VIP"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:outline-none focus:border-[#1A3C5E]"
            />
          </div>
          <div>
            <label className="block text-slate-700 font-bold mb-1">Email *</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:outline-none focus:border-[#1A3C5E]"
            />
          </div>
          <div>
            <label className="block text-slate-700 font-bold mb-1">No. Telepon / WhatsApp *</label>
            <input
              type="text"
              required
              value={telepon}
              onChange={(e) => setTelepon(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 font-mono focus:outline-none focus:border-[#1A3C5E]"
            />
          </div>
        </div>

        <div>
          <label className="block text-slate-700 font-bold mb-1">Bio Singkat &amp; Pengalaman</label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Ceritakan latar belakang pendidikan, prestasi, dan pengalaman duta wisata Anda..."
            className="w-full px-3.5 py-2 rounded-xl border border-slate-300 focus:outline-none focus:border-[#1A3C5E] leading-relaxed"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#1A3C5E] hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-sm transition-all"
          >
            <Save className="w-4 h-4 text-amber-400" /> Simpan Perubahan Profil
          </button>
        </div>
      </form>

      {/* Kotak Upload Portofolio (Foto / Video / Sertifikat) */}
      <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs space-y-5 text-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="font-bold text-base text-[#1A3C5E]">
              Portofolio Digital (Foto / Video / Sertifikat)
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Unggah file portofolio langsung dari perangkat Anda (dapat memilih lebih dari 1 berkas sekaligus).
            </p>
          </div>
          <span className="text-[11px] font-mono text-slate-500">
            <strong>{portfolioFiles.length}</strong> Berkas
          </span>
        </div>

        <label className="block border-2 border-dashed border-slate-300 hover:border-[#1A3C5E] rounded-2xl p-7 text-center bg-slate-50/70 hover:bg-blue-50/30 transition-colors cursor-pointer space-y-2">
          <input
            type="file"
            accept="image/*,video/*,.pdf,.doc,.docx"
            multiple
            onChange={handlePortfolioUpload}
            className="hidden"
          />
          <Upload className="w-9 h-9 text-[#1A3C5E]/60 mx-auto" />
          <p className="font-bold text-slate-800 text-sm">Klik di sini untuk memilih file portofolio</p>
          <p className="text-[11px] text-slate-500">
            Mendukung Foto (JPG, PNG), Video (MP4, MOV), dan Sertifikat / CV (PDF, DOCX)
          </p>
        </label>

        {/* Daftar Berkas Portofolio Terunggah */}
        {portfolioFiles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {portfolioFiles.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {file.url ? (
                    <img
                      src={file.url}
                      alt={file.nama}
                      className="w-11 h-11 rounded-lg object-cover border border-slate-200 shrink-0"
                    />
                  ) : (
                    <div
                      className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 border ${
                        file.tipe === 'Video'
                          ? 'bg-purple-50 text-purple-700 border-purple-200'
                          : file.tipe === 'Foto'
                          ? 'bg-sky-50 text-sky-700 border-sky-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}
                    >
                      {file.tipe === 'Video' ? (
                        <Video className="w-5 h-5" />
                      ) : file.tipe === 'Foto' ? (
                        <ImageIcon className="w-5 h-5" />
                      ) : (
                        <FileCheck className="w-5 h-5" />
                      )}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="font-bold text-[#1A3C5E] truncate text-xs" title={file.nama}>
                      {file.nama}
                    </p>
                    <p className="text-[10px] text-slate-500 font-mono">
                      {file.tipe} &bull; {file.ukuran} &bull; {file.tanggal}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemovePortfolio(file.id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer transition-colors shrink-0"
                  title="Hapus berkas portofolio"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-slate-400 italic py-4">
            Belum ada file portofolio yang diunggah.
          </p>
        )}
      </div>
    </div>
  );
}
