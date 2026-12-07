import React, { useState } from 'react';
import { PengajuanPenugasan, User } from '../types';
import {
  FileText,
  CheckCircle2,
  Clock,
  XCircle,
  Plus,
  Calendar,
  MapPin,
  Wallet,
  Send,
  Eye,
  X,
  AlertCircle,
  Building2,
  Users,
  ArrowRight,
  Sparkles,
  Tag
} from 'lucide-react';

// ============================================================================
// 1. DASHBOARD EXTERNAL (Kartu Statistik: Total, Disetujui, Menunggu)
// ============================================================================
interface ExternalDashboardProps {
  user: User;
  pengajuanList: PengajuanPenugasan[];
  onNavigateToScreen: (screenId: string) => void;
}

export function ExternalDashboard({ user, pengajuanList, onNavigateToScreen }: ExternalDashboardProps) {
  const instansiName = user.namaInstansi || user.nama;
  const mySubmissions = pengajuanList.filter(
    (p) => p.diajukanOlehUserId === user.id || p.client.toLowerCase() === instansiName.toLowerCase()
  );

  const totalCount = mySubmissions.length;
  const approvedCount = mySubmissions.filter((p) => p.status === 'Disetujui').length;
  const pendingCount = mySubmissions.filter(
    (p) => p.status === 'Menunggu' || p.status === 'Diajukan ke SDM' || p.status === 'Draft Usulan'
  ).length;
  const rejectedCount = mySubmissions.filter(
    (p) => p.status === 'Ditolak' || p.status === 'Dibatalkan'
  ).length;

  const recentList = mySubmissions.slice(0, 5);

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-bold uppercase tracking-wider mb-1">
            <Building2 className="w-3 h-3" /> Portal Mitra External / Client
          </div>
          <h2 className="text-2xl font-black text-[#1A3C5E]">Dashboard External</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Selamat datang, <strong>{user.nama}</strong> &bull; {instansiName}
          </p>
        </div>
        <button
          onClick={() => onNavigateToScreen('EXTERNAL_AJUKAN')}
          className="bg-[#1A3C5E] hover:bg-slate-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-amber-400" /> Ajukan Kegiatan Baru
        </button>
      </div>

      {/* 3 Kartu Statistik Utama (+ info ditolak di sublabel) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex items-start justify-between">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Total Pengajuan</span>
            <span className="text-4xl font-black text-[#1A3C5E] font-mono mt-2 block">{totalCount}</span>
            <span className="text-[11px] text-slate-500 mt-1 block">
              {rejectedCount > 0 ? `Termasuk ${rejectedCount} ditolak/dibatalkan` : 'Semua berkas permohonan'}
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#1A3C5E] flex items-center justify-center shrink-0">
            <FileText className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-emerald-200/80 shadow-xs flex items-start justify-between">
          <div>
            <span className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider block">Pengajuan Disetujui</span>
            <span className="text-4xl font-black text-emerald-700 font-mono mt-2 block">{approvedCount}</span>
            <span className="text-[11px] text-slate-500 mt-1 block">Siap diteruskan ke SDM untuk plotting</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-amber-200/80 shadow-xs flex items-start justify-between">
          <div>
            <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider block">Pengajuan Menunggu</span>
            <span className="text-4xl font-black text-amber-700 font-mono mt-2 block">{pendingCount}</span>
            <span className="text-[11px] text-slate-500 mt-1 block">Menunggu validasi dari Sie Humas</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Ringkasan Pengajuan Terbaru */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-sm text-[#1A3C5E]">Riwayat Pengajuan Terbaru</h3>
            <p className="text-[11px] text-slate-500">Pantau status validasi permohonan penugasan Duta Wisata Anda.</p>
          </div>
          <button
            onClick={() => onNavigateToScreen('EXTERNAL_STATUS')}
            className="text-xs font-bold text-[#1A3C5E] hover:text-amber-700 flex items-center gap-1 cursor-pointer transition-colors"
          >
            Lihat Semua <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
                <th className="p-3.5">Nama Kegiatan</th>
                <th className="p-3.5">Jenis Acara</th>
                <th className="p-3.5">Tanggal</th>
                <th className="p-3.5 text-right">Estimasi Biaya</th>
                <th className="p-3.5 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {recentList.length > 0 ? (
                recentList.map((item) => {
                  const statusLabel =
                    item.status === 'Disetujui'
                      ? 'Disetujui'
                      : item.status === 'Ditolak' || item.status === 'Dibatalkan'
                      ? 'Ditolak'
                      : 'Menunggu';
                  const badgeClass =
                    statusLabel === 'Disetujui'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : statusLabel === 'Ditolak'
                      ? 'bg-rose-50 text-rose-800 border-rose-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200';

                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-3.5 font-bold text-[#1A3C5E] max-w-xs">{item.namaKegiatan}</td>
                      <td className="p-3.5 text-slate-600">{item.jenisAcara || 'Protokoler & Duta Wisata'}</td>
                      <td className="p-3.5 font-mono text-slate-600 whitespace-nowrap">{item.tanggal}</td>
                      <td className="p-3.5 text-right font-mono font-semibold text-slate-700 whitespace-nowrap">
                        {item.estimasiBiaya ? `Rp ${item.estimasiBiaya.toLocaleString('id-ID')}` : '-'}
                      </td>
                      <td className="p-3.5 text-center">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border inline-block ${badgeClass}`}>
                          {statusLabel}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-400 italic">
                    Belum ada pengajuan kegiatan. Klik tombol "Ajukan Kegiatan Baru" untuk membuat permohonan pertama Anda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info Panduan Mitra */}
      <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-5 flex items-start gap-3 text-xs text-amber-900">
        <Sparkles className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-bold text-amber-950">Panduan Singkat Pengajuan Penugasan</p>
          <p className="leading-relaxed">
            Mohon ajukan permohonan kehadiran Cak &amp; Ning Surabaya minimal <strong>H-3</strong> sebelum tanggal pelaksanaan. Pengajuan akan diverifikasi oleh Sie Humas dalam 1x24 jam kerja sebelum diteruskan ke Sie SDM untuk penunjukan talent.
          </p>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. HALAMAN AJUKAN KEGIATAN (Form Input Pengajuan External)
// ============================================================================
interface ExternalAjukanKegiatanProps {
  user: User;
  onSubmitPengajuan: (p: PengajuanPenugasan) => void;
  onNavigateToStatus: () => void;
}

export function ExternalAjukanKegiatan({
  user,
  onSubmitPengajuan,
  onNavigateToStatus
}: ExternalAjukanKegiatanProps) {
  const [namaKegiatan, setNamaKegiatan] = useState('');
  const [jenisAcara, setJenisAcara] = useState('Protokoler Kenegaraan');
  const [tanggal, setTanggal] = useState('');
  const [lokasi, setLokasi] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [estimasiBiaya, setEstimasiBiaya] = useState('2500000');
  const [kebutuhanTalent, setKebutuhanTalent] = useState('2');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const instansiName = user.namaInstansi || user.nama;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!namaKegiatan.trim() || !tanggal.trim() || !lokasi.trim() || !deskripsi.trim()) {
      setFormError('Mohon lengkapi seluruh kolom wajib formulir pengajuan kegiatan.');
      return;
    }

    const biayaNum = Number(estimasiBiaya);
    if (isNaN(biayaNum) || biayaNum < 0) {
      setFormError('Estimasi biaya harus berupa angka yang valid.');
      return;
    }

    setFormError(null);
    const newPengajuan: PengajuanPenugasan = {
      id: 'pp_' + Date.now(),
      namaKegiatan: namaKegiatan.trim(),
      jenisAcara,
      tanggal,
      client: instansiName,
      status: 'Menunggu',
      lokasi: lokasi.trim(),
      estimasiBiaya: biayaNum,
      kebutuhanTalent: Math.max(1, Number(kebutuhanTalent) || 2),
      usulanTalentNama: [],
      keterangan: deskripsi.trim(),
      diajukanOlehUserId: user.id
    };

    onSubmitPengajuan(newPengajuan);
    setIsSubmitted(true);
    setNamaKegiatan('');
    setTanggal('');
    setLokasi('');
    setDeskripsi('');
  };

  return (
    <div className="space-y-6 animate-fade-in font-sans max-w-3xl">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-2xl font-black text-[#1A3C5E]">Ajukan Kegiatan</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Lengkapi formulir permohonan penugasan Duta Wisata Cak &amp; Ning Surabaya atas nama <strong>{instansiName}</strong>.
        </p>
      </div>

      {isSubmitted && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3 text-xs">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-sm">Pengajuan Kegiatan Berhasil Dikirim!</p>
              <p className="text-emerald-800 mt-0.5">
                Berkas Anda kini berstatus <strong>Menunggu</strong> validasi oleh Sie Humas Paguyuban.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onNavigateToStatus}
            className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs cursor-pointer shrink-0 transition-colors"
          >
            Lihat Status Pengajuan
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 md:p-8 space-y-5 text-xs">
        {formError && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase text-slate-400 block">Instansi Pemohon</span>
            <span className="font-bold text-[#1A3C5E] text-sm">{instansiName}</span>
          </div>
          <span className="text-[11px] text-slate-500 font-medium">PIC: {user.nama}</span>
        </div>

        <div>
          <label className="block text-slate-700 font-bold mb-1.5">Nama Kegiatan *</label>
          <input
            type="text"
            required
            placeholder="Contoh: Gala Dinner Konferensi Pariwisata Asia Tenggara"
            value={namaKegiatan}
            onChange={(e) => setNamaKegiatan(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#1A3C5E]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-slate-700 font-bold mb-1.5">Jenis Acara *</label>
            <select
              value={jenisAcara}
              onChange={(e) => setJenisAcara(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-medium focus:outline-none focus:border-[#1A3C5E]"
            >
              <option value="Protokoler Kenegaraan">Protokoler Kenegaraan / Tamu VIP</option>
              <option value="MC & Gala Dinner">MC &amp; Gala Dinner</option>
              <option value="Pemandu Wisata / Heritage">Pemandu Wisata / Heritage</option>
              <option value="Pameran & Booth Promosi">Pameran &amp; Booth Promosi</option>
              <option value="Festival & Budaya">Festival &amp; Budaya</option>
              <option value="Seminar & Talkshow">Seminar &amp; Talkshow</option>
              <option value="Seremonial & Parade">Seremonial &amp; Parade</option>
              <option value="Kampanye Sosial & Lingkungan">Kampanye Sosial &amp; Lingkungan</option>
            </select>
          </div>
          <div>
            <label className="block text-slate-700 font-bold mb-1.5">Tanggal Pelaksanaan *</label>
            <input
              type="date"
              required
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#1A3C5E]"
            />
          </div>
        </div>

        <div>
          <label className="block text-slate-700 font-bold mb-1.5">Lokasi / Venue Kegiatan *</label>
          <input
            type="text"
            required
            placeholder="Contoh: Ballroom Hotel Majapahit, Jl. Tunjungan No. 65, Surabaya"
            value={lokasi}
            onChange={(e) => setLokasi(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#1A3C5E]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-slate-700 font-bold mb-1.5">Estimasi Biaya / Anggaran (Rp) *</label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-slate-400 font-mono font-bold">Rp</span>
              <input
                type="number"
                min={0}
                step={50000}
                required
                value={estimasiBiaya}
                onChange={(e) => setEstimasiBiaya(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 font-mono font-bold text-emerald-700 focus:outline-none focus:border-[#1A3C5E]"
              />
            </div>
            <p className="text-[10px] text-slate-400 mt-1">
              Terbaca: <strong>Rp {(Number(estimasiBiaya) || 0).toLocaleString('id-ID')}</strong>
            </p>
          </div>
          <div>
            <label className="block text-slate-700 font-bold mb-1.5">Kebutuhan Jumlah Talent</label>
            <input
              type="number"
              min={1}
              max={20}
              value={kebutuhanTalent}
              onChange={(e) => setKebutuhanTalent(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono font-bold text-[#1A3C5E] focus:outline-none focus:border-[#1A3C5E]"
            />
            <p className="text-[10px] text-slate-400 mt-1">Disarankan berpasangan (2, 4, atau 6 Cak &amp; Ning).</p>
          </div>
        </div>

        <div>
          <label className="block text-slate-700 font-bold mb-1.5">Deskripsi &amp; Kebutuhan Khusus Kegiatan *</label>
          <textarea
            rows={4}
            required
            placeholder="Jelaskan rangkaian acara, peran talent (MC/Protokoler/Usher), dresscode yang diharapkan, serta waktu kehadiran..."
            value={deskripsi}
            onChange={(e) => setDeskripsi(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-[#1A3C5E] leading-relaxed"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onNavigateToStatus}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer transition-colors"
          >
            Lihat Status Pengajuan
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[#1A3C5E] hover:bg-slate-800 text-white font-bold flex items-center gap-2 shadow-sm cursor-pointer transition-all"
          >
            <Send className="w-4 h-4 text-amber-400" /> Kirim Pengajuan Kegiatan
          </button>
        </div>
      </form>
    </div>
  );
}

// ============================================================================
// 3. HALAMAN STATUS PENGAJUAN (Tabel Riwayat + Badge Status + Modal Detail)
// ============================================================================
interface ExternalStatusPengajuanProps {
  user: User;
  pengajuanList: PengajuanPenugasan[];
  onNavigateToAjukan: () => void;
}

export function ExternalStatusPengajuan({
  user,
  pengajuanList,
  onNavigateToAjukan
}: ExternalStatusPengajuanProps) {
  const [selectedItem, setSelectedItem] = useState<PengajuanPenugasan | null>(null);
  const instansiName = user.namaInstansi || user.nama;

  const mySubmissions = pengajuanList.filter(
    (p) => p.diajukanOlehUserId === user.id || p.client.toLowerCase() === instansiName.toLowerCase()
  );

  const normalizeStatus = (status: PengajuanPenugasan['status']) => {
    if (status === 'Disetujui') return 'Disetujui';
    if (status === 'Ditolak' || status === 'Dibatalkan') return 'Ditolak';
    return 'Menunggu';
  };

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-2xl font-black text-[#1A3C5E]">Status Pengajuan Kegiatan</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Riwayat seluruh pengajuan dari <strong>{instansiName}</strong>. Klik baris untuk melihat detail dan catatan validasi Humas.
          </p>
        </div>
        <button
          onClick={onNavigateToAjukan}
          className="bg-[#1A3C5E] hover:bg-slate-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-amber-400" /> Ajukan Baru
        </button>
      </div>

      <div className="flex items-center justify-between gap-4 bg-white px-4 py-3 rounded-xl border border-slate-200 shadow-xs">
        <span className="text-xs text-slate-500 font-medium">Daftar Riwayat Permohonan Penugasan</span>
        <span className="text-xs text-slate-500 font-mono">
          Total: <strong>{mySubmissions.length}</strong> Pengajuan
        </span>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
                <th className="p-3.5 w-12 text-center">No</th>
                <th className="p-3.5">Nama Kegiatan</th>
                <th className="p-3.5">Jenis Acara</th>
                <th className="p-3.5">Tanggal</th>
                <th className="p-3.5">Lokasi</th>
                <th className="p-3.5 text-right">Estimasi Biaya</th>
                <th className="p-3.5 text-center">Status</th>
                <th className="p-3.5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {mySubmissions.length > 0 ? (
                mySubmissions.map((item, idx) => {
                  const statusLabel = normalizeStatus(item.status);
                  const badgeClass =
                    statusLabel === 'Disetujui'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : statusLabel === 'Ditolak'
                      ? 'bg-rose-50 text-rose-800 border-rose-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200';

                  return (
                    <tr
                      key={item.id}
                      onClick={() => setSelectedItem(item)}
                      className="hover:bg-amber-50/40 cursor-pointer transition-colors group"
                    >
                      <td className="p-3.5 text-center font-mono text-slate-400 font-semibold">{idx + 1}</td>
                      <td className="p-3.5 max-w-xs">
                        <div className="font-bold text-[#1A3C5E] group-hover:text-amber-800 transition-colors">
                          {item.namaKegiatan}
                        </div>
                        {statusLabel === 'Ditolak' && item.alasanPenolakan && (
                          <span className="text-[10px] text-rose-600 line-clamp-1 mt-0.5 block">
                            Alasan: {item.alasanPenolakan}
                          </span>
                        )}
                      </td>
                      <td className="p-3.5 text-slate-600 whitespace-nowrap">
                        {item.jenisAcara || 'Protokoler'}
                      </td>
                      <td className="p-3.5 font-mono text-slate-600 whitespace-nowrap">{item.tanggal}</td>
                      <td className="p-3.5 text-slate-600 max-w-[180px] truncate">{item.lokasi || '-'}</td>
                      <td className="p-3.5 text-right font-mono font-semibold text-slate-800 whitespace-nowrap">
                        {item.estimasiBiaya ? `Rp ${item.estimasiBiaya.toLocaleString('id-ID')}` : '-'}
                      </td>
                      <td className="p-3.5 text-center whitespace-nowrap">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border inline-flex items-center gap-1 ${badgeClass}`}>
                          {statusLabel === 'Disetujui' && <CheckCircle2 className="w-3 h-3" />}
                          {statusLabel === 'Menunggu' && <Clock className="w-3 h-3" />}
                          {statusLabel === 'Ditolak' && <XCircle className="w-3 h-3" />}
                          {statusLabel}
                        </span>
                      </td>
                      <td className="p-3.5 text-center" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => setSelectedItem(item)}
                          className="px-2.5 py-1 rounded bg-amber-50 hover:bg-amber-100 text-amber-800 font-semibold text-[11px] inline-flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <Eye className="w-3 h-3" /> Detail
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={8} className="p-10 text-center text-slate-400 italic">
                    Belum ada riwayat pengajuan kegiatan dari instansi Anda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Detail Pengajuan External */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start border-b border-slate-100 pb-4">
              <div>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border inline-block ${
                    normalizeStatus(selectedItem.status) === 'Disetujui'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : normalizeStatus(selectedItem.status) === 'Ditolak'
                      ? 'bg-rose-50 text-rose-800 border-rose-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}
                >
                  Status: {normalizeStatus(selectedItem.status)}
                </span>
                <h3 className="font-black text-lg text-[#1A3C5E] mt-1">{selectedItem.namaKegiatan}</h3>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-3.5 text-xs">
              {normalizeStatus(selectedItem.status) === 'Ditolak' && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 space-y-1">
                  <span className="font-bold flex items-center gap-1.5 text-rose-700">
                    <XCircle className="w-4 h-4 shrink-0" /> Alasan Penolakan dari Sie Humas:
                  </span>
                  <p className="leading-relaxed">
                    {selectedItem.alasanPenolakan || 'Pengajuan belum dapat disetujui pada jadwal yang diminta.'}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
                    <Tag className="w-3 h-3" /> Jenis Acara
                  </span>
                  <span className="font-bold text-slate-800 mt-0.5 block">
                    {selectedItem.jenisAcara || 'Protokoler'}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> Tanggal
                  </span>
                  <span className="font-mono font-bold text-slate-800 mt-0.5 block">{selectedItem.tanggal}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
                    <Wallet className="w-3 h-3" /> Estimasi Biaya
                  </span>
                  <span className="font-mono font-bold text-emerald-700 mt-0.5 block">
                    {selectedItem.estimasiBiaya
                      ? `Rp ${selectedItem.estimasiBiaya.toLocaleString('id-ID')}`
                      : 'Menunggu konfirmasi'}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
                    <Users className="w-3 h-3" /> Kebutuhan Talent
                  </span>
                  <span className="font-bold text-[#1A3C5E] mt-0.5 block">
                    {selectedItem.kebutuhanTalent || 2} Orang Cak &amp; Ning
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white border border-slate-200">
                <span className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> Lokasi Pelaksanaan
                </span>
                <span className="text-slate-700 font-medium mt-0.5 block">{selectedItem.lokasi || '-'}</span>
              </div>

              <div className="p-3 rounded-xl bg-white border border-slate-200">
                <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Deskripsi Kegiatan</span>
                <p className="text-slate-700 leading-relaxed">{selectedItem.keterangan || '-'}</p>
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-slate-100">
              <button
                onClick={() => setSelectedItem(null)}
                className="px-5 py-2 rounded-xl bg-[#1A3C5E] hover:bg-slate-800 text-white font-bold text-xs cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
