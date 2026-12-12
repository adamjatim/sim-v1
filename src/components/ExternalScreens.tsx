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
  Info,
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
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-base-300 pb-4">
        <div>
          <span className="badge badge-outline badge-sm font-mono uppercase tracking-wider mb-1.5 gap-1.5">
            <Building2 className="w-3 h-3" /> Portal Mitra External / Client
          </span>
          <h2 className="text-2xl font-bold text-base-content">Dashboard External</h2>
          <p className="text-xs text-base-content/60 mt-1">
            Selamat datang, <strong>{user.nama}</strong> &bull; {instansiName}
          </p>
        </div>
        <button
          onClick={() => onNavigateToScreen('EXTERNAL_AJUKAN')}
          className="btn btn-primary btn-sm rounded-lg text-xs font-semibold gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Ajukan Kegiatan Baru
        </button>
      </div>

      {/* 3 Kartu Statistik Utama */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="card bg-base-100 rounded-lg p-6 border border-base-300 flex-row items-start justify-between">
          <div>
            <span className="text-[11px] font-semibold text-base-content/60 uppercase tracking-wider block">Total Pengajuan</span>
            <span className="text-3xl font-bold text-base-content font-mono tabular-nums mt-2 block">{totalCount}</span>
            <span className="text-xs text-base-content/60 mt-1 block">
              {rejectedCount > 0 ? `Termasuk ${rejectedCount} ditolak/dibatalkan` : 'Semua berkas permohonan'}
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-base-200 border border-base-300 text-primary flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
        </div>

        <div className="card bg-base-100 rounded-lg p-6 border border-base-300 flex-row items-start justify-between">
          <div>
            <span className="text-[11px] font-semibold text-success uppercase tracking-wider block">Pengajuan Disetujui</span>
            <span className="text-3xl font-bold text-success font-mono tabular-nums mt-2 block">{approvedCount}</span>
            <span className="text-xs text-base-content/60 mt-1 block">Siap diteruskan ke SDM untuk plotting</span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-base-200 border border-base-300 text-success flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="card bg-base-100 rounded-lg p-6 border border-base-300 flex-row items-start justify-between">
          <div>
            <span className="text-[11px] font-semibold text-warning uppercase tracking-wider block">Pengajuan Menunggu</span>
            <span className="text-3xl font-bold text-warning font-mono tabular-nums mt-2 block">{pendingCount}</span>
            <span className="text-xs text-base-content/60 mt-1 block">Menunggu validasi dari Sie Humas</span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-base-200 border border-base-300 text-warning flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Ringkasan Pengajuan Terbaru */}
      <div className="card bg-base-100 rounded-lg border border-base-300 overflow-hidden">
        <div className="px-6 py-4 border-b border-base-300 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-sm text-base-content">Riwayat Pengajuan Terbaru</h3>
            <p className="text-xs text-base-content/60">Pantau status validasi permohonan penugasan Duta Wisata Anda.</p>
          </div>
          <button
            onClick={() => onNavigateToScreen('EXTERNAL_STATUS')}
            className="btn btn-ghost btn-xs text-primary font-semibold gap-1"
          >
            Lihat Semua <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="table table-sm w-full text-left text-xs">
            <thead>
              <tr className="bg-base-200 text-base-content/70 font-semibold border-b border-base-300 uppercase tracking-wider text-[11px]">
                <th className="p-3.5">Nama Kegiatan</th>
                <th className="p-3.5">Jenis Acara</th>
                <th className="p-3.5">Tanggal</th>
                <th className="p-3.5 text-right">Estimasi Biaya</th>
                <th className="p-3.5 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-base-300 text-base-content">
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
                      ? 'badge-success'
                      : statusLabel === 'Ditolak'
                      ? 'badge-error'
                      : 'badge-warning';

                  return (
                    <tr key={item.id} className="hover:bg-base-200/50 transition-colors">
                      <td className="p-3.5 font-semibold text-base-content max-w-xs">{item.namaKegiatan}</td>
                      <td className="p-3.5 text-base-content/70">{item.jenisAcara || 'Protokoler & Duta Wisata'}</td>
                      <td className="p-3.5 font-mono tabular-nums text-base-content/70 whitespace-nowrap">{item.tanggal}</td>
                      <td className="p-3.5 text-right font-mono tabular-nums font-semibold text-base-content whitespace-nowrap">
                        {item.estimasiBiaya ? `Rp ${item.estimasiBiaya.toLocaleString('id-ID')}` : '-'}
                      </td>
                      <td className="p-3.5 text-center">
                        <span className={`badge badge-outline badge-sm font-semibold ${badgeClass}`}>
                          {statusLabel}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-base-content/50 italic">
                    Belum ada pengajuan kegiatan. Klik tombol &ldquo;Ajukan Kegiatan Baru&rdquo; untuk membuat permohonan pertama Anda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info Panduan Mitra */}
      <div className="alert bg-base-100 border border-base-300 rounded-lg p-4 flex items-start gap-3 text-xs text-base-content">
        <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-semibold text-base-content">Panduan Singkat Pengajuan Penugasan</p>
          <p className="leading-relaxed text-base-content/75">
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
    <div className="space-y-6 font-sans max-w-3xl">
      <div className="border-b border-base-300 pb-4">
        <h2 className="text-2xl font-bold text-base-content">Ajukan Kegiatan</h2>
        <p className="text-xs text-base-content/60 mt-1">
          Lengkapi formulir permohonan penugasan Duta Wisata Cak &amp; Ning Surabaya atas nama <strong>{instansiName}</strong>.
        </p>
      </div>

      {isSubmitted && (
        <div className="alert alert-success rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3 text-xs">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-sm">Pengajuan Kegiatan Berhasil Dikirim!</p>
              <p className="mt-0.5 opacity-90">
                Berkas Anda kini berstatus <strong>Menunggu</strong> validasi oleh Sie Humas Paguyuban.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onNavigateToStatus}
            className="btn btn-sm bg-base-100 text-base-content border-base-300 hover:bg-base-200 rounded-lg text-xs font-semibold shrink-0"
          >
            Lihat Status Pengajuan
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="card bg-base-100 rounded-lg border border-base-300 p-6 md:p-8 space-y-5 text-xs">
        {formError && (
          <div className="alert alert-error rounded-lg py-2.5 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        <div className="p-3.5 rounded-lg bg-base-200 border border-base-300 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-semibold uppercase text-base-content/50 block">Instansi Pemohon</span>
            <span className="font-semibold text-base-content text-sm">{instansiName}</span>
          </div>
          <span className="text-xs text-base-content/60 font-medium">PIC: {user.nama}</span>
        </div>

        <div>
          <label className="block text-base-content font-semibold mb-1.5">Nama Kegiatan *</label>
          <input
            type="text"
            required
            placeholder="Contoh: Gala Dinner Konferensi Pariwisata Asia Tenggara"
            value={namaKegiatan}
            onChange={(e) => setNamaKegiatan(e.target.value)}
            className="input input-bordered w-full rounded-lg text-xs bg-base-100"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-base-content font-semibold mb-1.5">Jenis Acara *</label>
            <select
              value={jenisAcara}
              onChange={(e) => setJenisAcara(e.target.value)}
              className="select select-bordered w-full rounded-lg text-xs bg-base-100 font-medium"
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
            <label className="block text-base-content font-semibold mb-1.5">Tanggal Pelaksanaan *</label>
            <input
              type="date"
              required
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="input input-bordered w-full rounded-lg text-xs bg-base-100 font-mono"
            />
          </div>
        </div>

        <div>
          <label className="block text-base-content font-semibold mb-1.5">Lokasi / Venue Kegiatan *</label>
          <input
            type="text"
            required
            placeholder="Contoh: Ballroom Hotel Majapahit, Jl. Tunjungan No. 65, Surabaya"
            value={lokasi}
            onChange={(e) => setLokasi(e.target.value)}
            className="input input-bordered w-full rounded-lg text-xs bg-base-100"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-base-content font-semibold mb-1.5">Estimasi Biaya / Anggaran (Rp) *</label>
            <div className="relative">
              <span className="absolute left-3.5 top-3 text-base-content/50 font-mono font-semibold z-10">Rp</span>
              <input
                type="number"
                min={0}
                step={50000}
                required
                value={estimasiBiaya}
                onChange={(e) => setEstimasiBiaya(e.target.value)}
                className="input input-bordered w-full pl-10 rounded-lg text-xs font-mono tabular-nums font-semibold text-success bg-base-100"
              />
            </div>
            <p className="text-[11px] text-base-content/60 mt-1 font-mono tabular-nums">
              Terbaca: <strong>Rp {(Number(estimasiBiaya) || 0).toLocaleString('id-ID')}</strong>
            </p>
          </div>
          <div>
            <label className="block text-base-content font-semibold mb-1.5">Kebutuhan Jumlah Talent</label>
            <input
              type="number"
              min={1}
              max={20}
              value={kebutuhanTalent}
              onChange={(e) => setKebutuhanTalent(e.target.value)}
              className="input input-bordered w-full rounded-lg text-xs font-mono tabular-nums font-semibold bg-base-100"
            />
            <p className="text-[11px] text-base-content/60 mt-1">Disarankan berpasangan (2, 4, atau 6 Cak &amp; Ning).</p>
          </div>
        </div>

        <div>
          <label className="block text-base-content font-semibold mb-1.5">Deskripsi &amp; Kebutuhan Khusus Kegiatan *</label>
          <textarea
            rows={4}
            required
            placeholder="Jelaskan rangkaian acara, peran talent (MC/Protokoler/Usher), dresscode yang diharapkan, serta waktu kehadiran..."
            value={deskripsi}
            onChange={(e) => setDeskripsi(e.target.value)}
            className="textarea textarea-bordered w-full rounded-lg text-xs bg-base-100 leading-relaxed"
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-base-300">
          <button
            type="button"
            onClick={onNavigateToStatus}
            className="btn btn-ghost btn-sm rounded-lg text-xs font-semibold"
          >
            Lihat Status Pengajuan
          </button>
          <button
            type="submit"
            className="btn btn-primary btn-sm rounded-lg text-xs font-semibold gap-2 px-5"
          >
            <Send className="w-3.5 h-3.5" /> Kirim Pengajuan Kegiatan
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
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-base-300 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-base-content">Status Pengajuan Kegiatan</h2>
          <p className="text-xs text-base-content/60 mt-1">
            Riwayat seluruh pengajuan dari <strong>{instansiName}</strong>. Klik baris untuk melihat detail dan catatan validasi Humas.
          </p>
        </div>
        <button
          onClick={onNavigateToAjukan}
          className="btn btn-primary btn-sm rounded-lg text-xs font-semibold gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Ajukan Baru
        </button>
      </div>

      <div className="flex items-center justify-between gap-4 bg-base-100 px-4 py-3 rounded-lg border border-base-300">
        <span className="text-xs text-base-content/70 font-medium">Daftar Riwayat Permohonan Penugasan</span>
        <span className="text-xs text-base-content/70 font-mono tabular-nums">
          Total: <strong>{mySubmissions.length}</strong> Pengajuan
        </span>
      </div>

      <div className="card bg-base-100 rounded-lg border border-base-300 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table table-sm w-full text-left text-xs">
            <thead>
              <tr className="bg-base-200 text-base-content/70 font-semibold border-b border-base-300 uppercase tracking-wider text-[11px]">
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
            <tbody className="divide-y divide-base-300 text-base-content">
              {mySubmissions.length > 0 ? (
                mySubmissions.map((item, idx) => {
                  const statusLabel = normalizeStatus(item.status);
                  const badgeClass =
                    statusLabel === 'Disetujui'
                      ? 'badge-success'
                      : statusLabel === 'Ditolak'
                      ? 'badge-error'
                      : 'badge-warning';

                  return (
                    <tr
                      key={item.id}
                      onClick={() => setSelectedItem(item)}
                      className="hover:bg-base-200/50 cursor-pointer transition-colors group"
                    >
                      <td className="p-3.5 text-center font-mono tabular-nums text-base-content/50 font-semibold">{idx + 1}</td>
                      <td className="p-3.5 max-w-xs">
                        <div className="font-semibold text-base-content group-hover:text-primary transition-colors">
                          {item.namaKegiatan}
                        </div>
                        {statusLabel === 'Ditolak' && item.alasanPenolakan && (
                          <span className="text-[11px] text-error line-clamp-1 mt-0.5 block">
                            Alasan: {item.alasanPenolakan}
                          </span>
                        )}
                      </td>
                      <td className="p-3.5 text-base-content/70 whitespace-nowrap">
                        {item.jenisAcara || 'Protokoler'}
                      </td>
                      <td className="p-3.5 font-mono tabular-nums text-base-content/70 whitespace-nowrap">{item.tanggal}</td>
                      <td className="p-3.5 text-base-content/70 max-w-[180px] truncate">{item.lokasi || '-'}</td>
                      <td className="p-3.5 text-right font-mono tabular-nums font-semibold text-base-content whitespace-nowrap">
                        {item.estimasiBiaya ? `Rp ${item.estimasiBiaya.toLocaleString('id-ID')}` : '-'}
                      </td>
                      <td className="p-3.5 text-center whitespace-nowrap">
                        <span className={`badge badge-outline badge-sm font-semibold gap-1 ${badgeClass}`}>
                          {statusLabel === 'Disetujui' && <CheckCircle2 className="w-3 h-3" />}
                          {statusLabel === 'Menunggu' && <Clock className="w-3 h-3" />}
                          {statusLabel === 'Ditolak' && <XCircle className="w-3 h-3" />}
                          {statusLabel}
                        </span>
                      </td>
                      <td className="p-3.5 text-center" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => setSelectedItem(item)}
                          className="btn btn-ghost btn-xs text-primary font-semibold gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" /> Detail
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={8} className="p-10 text-center text-base-content/50 italic">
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
          className="modal modal-open bg-black/50"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="modal-box max-w-lg w-full p-6 rounded-lg border border-base-300 bg-base-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start border-b border-base-300 pb-4">
              <div>
                <span
                  className={`badge badge-outline badge-sm font-semibold uppercase tracking-wider ${
                    normalizeStatus(selectedItem.status) === 'Disetujui'
                      ? 'badge-success'
                      : normalizeStatus(selectedItem.status) === 'Ditolak'
                      ? 'badge-error'
                      : 'badge-warning'
                  }`}
                >
                  Status: {normalizeStatus(selectedItem.status)}
                </span>
                <h3 className="font-bold text-lg text-base-content mt-1.5">{selectedItem.namaKegiatan}</h3>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="btn btn-ghost btn-xs btn-square rounded-lg text-base-content/60"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-4 space-y-3.5 text-xs">
              {normalizeStatus(selectedItem.status) === 'Ditolak' && (
                <div className="alert alert-error rounded-lg p-3.5 text-xs flex flex-col items-start gap-1">
                  <span className="font-semibold flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 shrink-0" /> Alasan Penolakan dari Sie Humas:
                  </span>
                  <p className="leading-relaxed">
                    {selectedItem.alasanPenolakan || 'Pengajuan belum dapat disetujui pada jadwal yang diminta.'}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-lg bg-base-200/60 border border-base-300">
                  <span className="text-[10px] text-base-content/50 uppercase font-semibold flex items-center gap-1">
                    <Tag className="w-3 h-3" /> Jenis Acara
                  </span>
                  <span className="font-semibold text-base-content mt-0.5 block">
                    {selectedItem.jenisAcara || 'Protokoler'}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-base-200/60 border border-base-300">
                  <span className="text-[10px] text-base-content/50 uppercase font-semibold flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> Tanggal
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-base-content mt-0.5 block">{selectedItem.tanggal}</span>
                </div>
                <div className="p-3 rounded-lg bg-base-200/60 border border-base-300">
                  <span className="text-[10px] text-base-content/50 uppercase font-semibold flex items-center gap-1">
                    <Wallet className="w-3 h-3" /> Estimasi Biaya
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-success mt-0.5 block">
                    {selectedItem.estimasiBiaya
                      ? `Rp ${selectedItem.estimasiBiaya.toLocaleString('id-ID')}`
                      : 'Menunggu konfirmasi'}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-base-200/60 border border-base-300">
                  <span className="text-[10px] text-base-content/50 uppercase font-semibold flex items-center gap-1">
                    <Users className="w-3 h-3" /> Kebutuhan Talent
                  </span>
                  <span className="font-semibold text-base-content mt-0.5 block">
                    {selectedItem.kebutuhanTalent || 2} Orang Cak &amp; Ning
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-base-100 border border-base-300">
                <span className="text-[10px] text-base-content/50 uppercase font-semibold flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> Lokasi Pelaksanaan
                </span>
                <span className="text-base-content font-medium mt-0.5 block">{selectedItem.lokasi || '-'}</span>
              </div>

              <div className="p-3 rounded-lg bg-base-100 border border-base-300">
                <span className="text-[10px] text-base-content/50 uppercase font-semibold block mb-1">Deskripsi Kegiatan</span>
                <p className="text-base-content/80 leading-relaxed">{selectedItem.keterangan || '-'}</p>
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-base-300">
              <button
                onClick={() => setSelectedItem(null)}
                className="btn btn-primary btn-sm rounded-lg text-xs font-semibold"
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
