import React from 'react';
import { User, Penugasan, Kegiatan, Client, Sponsor } from '../types';
import { 
  Building2, 
  Users, 
  DollarSign, 
  CheckCircle2, 
  ShieldCheck, 
  ChevronRight
} from 'lucide-react';

interface KetuaUmumScreenProps {
  ketumUser: User;
  users: User[];
  kegiatanList: Kegiatan[];
  penugasanList: Penugasan[];
  clients: Client[];
  sponsors: Sponsor[];
  onNavigate: (screenId: string) => void;
}

export function KetuaUmumScreen({
  ketumUser,
  users,
  kegiatanList,
  penugasanList,
  clients,
  sponsors,
  onNavigate
}: KetuaUmumScreenProps) {
  const talents = users.filter(u => u.peran === 'Talent');
  const totalTalents = talents.length;
  const activeTalents = talents.filter(t => t.status === 'Aktif').length;

  const totalHonorPaid = penugasanList
    .filter(p => p.statusBayar === 'Lunas')
    .reduce((sum, p) => sum + (p.honor || 0), 0);

  const pendingReports = penugasanList.filter(p => p.laporanStatus === 'Menunggu Validasi').length;
  const pendingPayments = penugasanList.filter(p => p.status === 'Selesai' && p.statusBayar !== 'Lunas').length;

  return (
    <div className="space-y-6 font-sans pb-12" data-stats={`${totalTalents}-${activeTalents}-${totalHonorPaid}-${pendingReports}-${pendingPayments}-${clients.length}-${sponsors.length}`}>
      {/* Executive Header Card */}
      <div className="card bg-base-100 rounded-lg p-6 md:p-8 border border-base-300">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="badge badge-outline badge-sm font-mono uppercase tracking-wider gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-primary" /> Mandat &amp; Koordinasi Lintas Bidang
            </span>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-base-content">
              Pengawasan &amp; Monitoring Agenda Kegiatan
            </h2>
            <p className="text-xs md:text-sm text-base-content/70 leading-relaxed">
              Selamat datang, <strong>{ketumUser?.nama || 'Cak Sandy Wicaksana, S.I.Kom'}</strong>. Pemantauan langsung 10 agenda strategis tingkat kota, koordinasi mandat penugasan, dan pengawasan kepatuhan paguyuban.
            </p>
          </div>

          <div className="flex flex-wrap md:flex-col gap-2 shrink-0">
            <span className="badge badge-outline border-base-300 font-mono text-xs py-2.5 px-3">
              Masa Bakti: 2024 &mdash; 2027
            </span>
            <span className="badge badge-success badge-outline font-mono text-xs font-semibold py-2.5 px-3">
              Organisasi Berjalan Sehat
            </span>
          </div>
        </div>
      </div>

      {/* Quick Coordination Links to Divisions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          onClick={() => onNavigate('SDM_TALENT_LIST')}
          className="card bg-base-100 hover:border-primary p-4 rounded-lg border border-base-300 transition-colors text-left flex-row items-center justify-between group cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-base-200 border border-base-300 text-primary flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-base-content group-hover:text-primary">Koordinasi Sie SDM</h4>
              <p className="text-[11px] text-base-content/60">Periksa daftar duta &amp; ketersediaan talent</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-base-content/40 group-hover:text-primary shrink-0" />
        </button>

        <button
          onClick={() => onNavigate('HUMAS_CLIENTS')}
          className="card bg-base-100 hover:border-primary p-4 rounded-lg border border-base-300 transition-colors text-left flex-row items-center justify-between group cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-base-200 border border-base-300 text-primary flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-base-content group-hover:text-primary">Koordinasi Sie Humas</h4>
              <p className="text-[11px] text-base-content/60">Periksa kemitraan klien &amp; pengajuan event</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-base-content/40 group-hover:text-primary shrink-0" />
        </button>

        <button
          onClick={() => onNavigate('BENDAHARA_PAYMENT_LIST')}
          className="card bg-base-100 hover:border-primary p-4 rounded-lg border border-base-300 transition-colors text-left flex-row items-center justify-between group cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-base-200 border border-base-300 text-primary flex items-center justify-center shrink-0">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-base-content group-hover:text-primary">Koordinasi Bendahara</h4>
              <p className="text-[11px] text-base-content/60">Periksa daftar pembayaran &amp; bukti honor</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-base-content/40 group-hover:text-primary shrink-0" />
        </button>
      </div>

      {/* Agenda Strategis & Pengawasan Mandat Tingkat Kota */}
      <div className="card bg-base-100 rounded-lg p-6 border border-base-300 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-base-300 pb-3">
          <div>
            <h3 className="font-semibold text-base text-base-content">Pengawasan 10 Agenda Strategis Tingkat Kota &amp; Internasional</h3>
            <p className="text-xs text-base-content/60">Pemantauan langsung kegiatan seremonial Walikota, pameran pariwisata, dan tamu delegasi asing.</p>
          </div>
          <span className="text-xs text-base-content/50 font-mono">Tahun Anggaran 2026</span>
        </div>

        <div className="overflow-x-auto">
          <table className="table table-sm w-full text-left text-xs">
            <thead>
              <tr className="bg-base-200 text-base-content/70 font-semibold border-b border-base-300 uppercase tracking-wider text-[11px]">
                <th className="p-3 w-12 text-center">No</th>
                <th className="p-3">Nama Agenda Kegiatan</th>
                <th className="p-3">Tanggal</th>
                <th className="p-3">Lokasi Tempat</th>
                <th className="p-3">Status Pelaksanaan</th>
                <th className="p-3 text-center">Status SDM &amp; Plotting</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-base-300 text-base-content">
              {kegiatanList.slice(0, 10).map((keg, idx) => (
                <tr key={keg.id} className="hover:bg-base-200/50 transition-colors">
                  <td className="p-3 text-center font-mono tabular-nums text-base-content/50 font-semibold">{idx + 1}</td>
                  <td className="p-3 font-semibold text-base-content max-w-xs">{keg.namaKegiatan}</td>
                  <td className="p-3 font-mono tabular-nums text-base-content/70 whitespace-nowrap">{keg.tanggal}</td>
                  <td className="p-3 text-base-content/70">{keg.lokasi}</td>
                  <td className="p-3">
                    <span className={`badge badge-outline badge-sm font-semibold ${
                      keg.status === 'Selesai' ? 'badge-success' :
                      keg.status === 'Sedang Berjalan' ? 'badge-info' :
                      'badge-warning'
                    }`}>
                      {keg.status}
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    <span className="text-success font-semibold text-xs inline-flex items-center justify-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Terkoordinasi
                    </span>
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
