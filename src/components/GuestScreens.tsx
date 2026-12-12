import React, { useState } from 'react';
import { User, ContactMessage } from '../types';
import {
  Building2,
  Users,
  Calendar,
  MapPin,
  Mail,
  Phone,
  Send,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Star,
  ArrowLeft,
  Award,
  Globe,
  Mic
} from 'lucide-react';

interface GuestScreensProps {
  currentScreen: 'GUEST_HOME' | 'GUEST_TALENTS' | 'GUEST_CONTACT' | 'GUEST_TALENT_DETAIL';
  onNavigate: (screenId: string) => void;
  talents: User[];
  onSendContact: (msg: ContactMessage) => void;
  selectedTalentId?: string | null;
  onSelectTalent?: (id: string) => void;
}

export function GuestScreens({ currentScreen, onNavigate, talents, onSendContact, selectedTalentId, onSelectTalent }: GuestScreensProps) {
  // Contact Form State
  const [contactForm, setContactForm] = useState({
    nama: '',
    email: '',
    subjek: '',
    pesan: ''
  });
  const [isSentSuccess, setIsSentSuccess] = useState(false);

  const handleSelectTalent = (id: string) => {
    if (onSelectTalent) {
      onSelectTalent(id);
    } else {
      onNavigate('GUEST_TALENT_DETAIL');
    }
  };

  // Filter 12 dummy talents for Guest
  const talentList = talents.filter(u => u.peran === 'Talent').slice(0, 12);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.nama || !contactForm.email || !contactForm.subjek || !contactForm.pesan) {
      return;
    }

    onSendContact({
      id: 'msg_' + Date.now(),
      nama: contactForm.nama,
      email: contactForm.email,
      subjek: contactForm.subjek,
      pesan: contactForm.pesan,
      tanggal: new Date().toISOString().split('T')[0]
    });

    setIsSentSuccess(true);
    setContactForm({ nama: '', email: '', subjek: '', pesan: '' });
    setTimeout(() => setIsSentSuccess(false), 5000);
  };

  // ============================================================================
  // 1. HALAMAN BERANDA GUEST
  // ============================================================================
  if (currentScreen === 'GUEST_HOME') {
    return (
      <div className="space-y-10 pb-16 font-sans">
        {/* Hero Section Flat & Editorial */}
        <section className="relative overflow-hidden rounded-lg bg-base-100 border border-base-300 p-8 md:p-12">
          {/* Surabaya Skyline Architectural Silhouette */}
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none flex items-end">
            <svg viewBox="0 0 1200 300" className="w-full h-44 fill-current text-base-content">
              <rect x="50" y="80" width="60" height="220" />
              <rect x="130" y="40" width="80" height="260" />
              <polygon points="170,10 130,40 210,40" />
              <rect x="230" y="100" width="70" height="200" />
              <rect x="330" y="140" width="100" height="160" />
              <polygon points="500,20 480,280 520,280" />
              <rect x="470" y="280" width="60" height="20" />
              <rect x="560" y="70" width="75" height="230" />
              <rect x="660" y="110" width="90" height="190" />
              <polygon points="850,50 830,290 870,290" />
              <polygon points="1050,50 1030,290 1070,290" />
              <line x1="850" y1="50" x2="1050" y2="50" stroke="currentColor" strokeWidth="4" />
            </svg>
          </div>

          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="badge badge-outline badge-sm font-mono uppercase tracking-wider">
              Paguyuban Cak &amp; Ning Surabaya
            </span>

            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-base-content leading-tight">
              Duta Wisata Resmi &amp; Pelestari Seni Budaya{' '}
              <span className="text-primary">Kota Pahlawan</span>
            </h1>

            <p className="text-base-content/70 text-sm md:text-base leading-relaxed max-w-2xl">
              Selamat datang di portal resmi Paguyuban Cak &amp; Ning Surabaya. Wadah representasi pemuda-pemudi terbaik Surabaya dalam mengawal promosi destinasi wisata, penyambutan tamu kenegaraan, serta pelestari adat istiadat khas Arek Suroboyo.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => onNavigate('GUEST_TALENTS')}
                className="btn btn-primary btn-md rounded-lg text-xs md:text-sm font-semibold gap-2"
              >
                Lihat 12 Profil Duta Wisata <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('GUEST_CONTACT')}
                className="btn btn-outline border-base-300 btn-md rounded-lg text-xs md:text-sm font-semibold text-base-content hover:bg-base-200 hover:border-base-300 hover:text-base-content"
              >
                Hubungi Sekretariat Kami
              </button>
            </div>
          </div>
        </section>

        {/* 3 Kartu Statistik */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-base-content/60">
              Capaian Organisasi Tahun 2026
            </h2>
            <span className="text-xs font-mono text-base-content/50">Surabaya Kota Ramah Pariwisata</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card bg-base-100 border border-base-300 rounded-lg p-6 flex-row items-center justify-between">
              <div className="space-y-1">
                <span className="text-xs text-base-content/60 font-semibold uppercase tracking-wider">Total Talent Duta</span>
                <span className="text-3xl font-bold text-base-content font-mono tabular-nums block">15+ Orang</span>
                <p className="text-xs text-success font-medium">Angkatan 2021 &mdash; 2025 Aktif</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-base-200 border border-base-300 text-primary flex items-center justify-center shrink-0">
                <Users className="w-6 h-6" />
              </div>
            </div>

            <div className="card bg-base-100 border border-base-300 rounded-lg p-6 flex-row items-center justify-between">
              <div className="space-y-1">
                <span className="text-xs text-base-content/60 font-semibold uppercase tracking-wider">Total Kegiatan</span>
                <span className="text-3xl font-bold text-base-content font-mono tabular-nums block">45 Agenda</span>
                <p className="text-xs text-base-content/60 font-medium">Terlaksana Sepanjang 2026</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-base-200 border border-base-300 text-base-content/70 flex items-center justify-center shrink-0">
                <Calendar className="w-6 h-6" />
              </div>
            </div>

            <div className="card bg-base-100 border border-base-300 rounded-lg p-6 flex-row items-center justify-between">
              <div className="space-y-1">
                <span className="text-xs text-base-content/60 font-semibold uppercase tracking-wider">Total Mitra Kerjasama</span>
                <span className="text-3xl font-bold text-base-content font-mono tabular-nums block">12 Mitra</span>
                <p className="text-xs text-base-content/60 font-medium">Dinas, Perhotelan &amp; BUMD</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-base-200 border border-base-300 text-base-content/70 flex items-center justify-center shrink-0">
                <Building2 className="w-6 h-6" />
              </div>
            </div>
          </div>
        </section>

        {/* Section Visi & Misi */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card bg-base-100 border border-base-300 rounded-lg p-6 md:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-lg bg-base-200 border border-base-300 text-primary flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-base-content">Visi Paguyuban</h3>
              <p className="text-base-content/75 text-sm leading-relaxed border-l-2 border-primary pl-4 py-1">
                &ldquo;Menjadi wadah kepemudaan yang berkarakter, berbudaya, dan berdaya saing global dalam melestarikan pusaka seni tradisi Arek Suroboyo serta memajukan pariwisata Kota Surabaya secara inklusif dan berkelanjutan.&rdquo;
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-base-300 flex items-center gap-2 text-xs text-base-content/60 font-mono">
              <span className="w-2 h-2 rounded-full bg-success inline-block" />
              Budi Luhur, Wicaksana, Berkarakter Surabaya
            </div>
          </div>

          <div className="card bg-base-100 border border-base-300 rounded-lg p-6 md:p-8 space-y-4">
            <div className="w-10 h-10 rounded-lg bg-base-200 border border-base-300 text-primary flex items-center justify-center">
              <Star className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-base-content">Misi Organisasi</h3>
            <ul className="space-y-3 text-sm text-base-content/75">
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-lg bg-base-200 border border-base-300 text-primary text-xs font-mono font-semibold flex items-center justify-center shrink-0 mt-0.5">1</span>
                <span>Mengembangkan kapasitas kepemimpinan, kepribadian, diplomasi budaya, dan penguasaan bahasa asing setiap anggota.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-lg bg-base-200 border border-base-300 text-primary text-xs font-mono font-semibold flex items-center justify-center shrink-0 mt-0.5">2</span>
                <span>Menjadi mitra strategis Pemerintah Kota Surabaya dan Dinas Pariwisata dalam menyukseskan promosi destinasi unggulan.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-lg bg-base-200 border border-base-300 text-primary text-xs font-mono font-semibold flex items-center justify-center shrink-0 mt-0.5">3</span>
                <span>Mendorong pelestarian busana adat khas beskap Cak dan kebaya Ning dengan selendang tradisi Kota Surabaya.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Section Struktur Pengurus Paguyuban */}
        <section className="card bg-base-100 border border-base-300 rounded-lg p-6 md:p-8 space-y-6">
          <div className="border-b border-base-300 pb-4">
            <span className="badge badge-outline badge-sm font-mono uppercase tracking-wider mb-2">
              Periode 2024 – 2027
            </span>
            <h3 className="text-xl font-bold text-base-content">Struktur Pengurus Paguyuban</h3>
            <p className="text-xs text-base-content/60 mt-1">
              Jajaran pengurus inti Paguyuban Cak &amp; Ning Surabaya di bawah pembinaan Disbudporapar Kota Surabaya.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                jabatan: 'Ketua Umum',
                nama: 'Cak Sandy Wicaksana, S.I.Kom',
                angkatan: 'Cak Surabaya 2021',
                divisi: 'Pimpinan & Kebijakan Organisasi'
              },
              {
                jabatan: 'Wakil Ketua Umum',
                nama: 'Ning Nadia Larasati, S.E',
                angkatan: 'Ning Surabaya 2021',
                divisi: 'Koordinasi Internal & Program'
              },
              {
                jabatan: 'Koordinator Sie SDM & Diklat',
                nama: 'Cak Dimas Rahmad, S.Pd',
                angkatan: 'Cak Surabaya 2022',
                divisi: 'Pembinaan Talent & Plotting Tugas'
              },
              {
                jabatan: 'Koordinator Sie Humas',
                nama: 'Ning Syafira Amelia, S.Hub.Int',
                angkatan: 'Ning Surabaya 2022',
                divisi: 'Kemitraan Client, Media & Sponsor'
              },
              {
                jabatan: 'Bendahara Umum',
                nama: 'Cak Reza Fahlevi, S.E',
                angkatan: 'Cak Surabaya 2022',
                divisi: 'Keuangan & Pencairan Honorarium'
              },
              {
                jabatan: 'Sekretaris Umum',
                nama: 'Ning Azzahra Putri, S.H',
                angkatan: 'Ning Surabaya 2023',
                divisi: 'Administrasi & Kesekretariatan'
              },
              {
                jabatan: 'Koordinator Budaya & Tradisi',
                nama: 'Cak Bagus Mahendra, S.Sn',
                angkatan: 'Cak Surabaya 2023',
                divisi: 'Pelestarian Busana & Seni Lokal'
              },
              {
                jabatan: 'Koordinator Media Kreatif',
                nama: 'Ning Klarissa Dewi, S.Ds',
                angkatan: 'Ning Surabaya 2023',
                divisi: 'Dokumentasi & Publikasi Digital'
              }
            ].map((pengurus, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-base-300 p-4 bg-base-200/40 hover:bg-base-100 hover:border-primary/40 transition-colors flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 rounded-lg bg-base-200 border border-base-300 text-primary flex items-center justify-center font-bold text-base mb-3">
                  {pengurus.nama.replace(/(Cak|Ning)\s+/i, '').charAt(0)}
                </div>
                <span className="text-[11px] font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-md">
                  {pengurus.jabatan}
                </span>
                <h4 className="font-semibold text-sm text-base-content mt-2 leading-snug">{pengurus.nama}</h4>
                <span className="text-[11px] font-mono text-base-content/60 mt-0.5">{pengurus.angkatan}</span>
                <p className="text-[11px] text-base-content/60 mt-2.5 pt-2.5 border-t border-base-300 w-full">
                  {pengurus.divisi}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // ============================================================================
  // 2. HALAMAN DAFTAR TALENT GUEST (12 Data Dummy Grid 3-4 Kolom)
  // ============================================================================
  if (currentScreen === 'GUEST_TALENTS') {
    return (
      <div className="space-y-6 pb-16 font-sans">
        <div className="border-b border-base-300 pb-4">
          <span className="badge badge-outline badge-sm font-mono mb-1.5">
            Direktori Publik
          </span>
          <h2 className="text-2xl font-bold text-base-content">Daftar 12 Talent Cak &amp; Ning Surabaya</h2>
          <p className="text-xs text-base-content/60 mt-1">
            Pemuda-pemudi terbaik perwakilan duta pariwisata resmi Kota Pahlawan.
          </p>
        </div>

        {/* Grid 3-4 Kolom */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {talentList.map((t) => {
            const isNing = t.nama.toLowerCase().includes('ning');

            return (
              <div
                key={t.id}
                className="card bg-base-100 border border-base-300 rounded-lg p-4 hover:border-primary transition-colors flex flex-col justify-between group cursor-pointer"
                onClick={() => handleSelectTalent(t.id)}
              >
                <div>
                  {/* Foto Placeholder Busana Cak/Ning */}
                  <div className="relative aspect-square rounded-lg overflow-hidden mb-3.5 bg-base-200 border border-base-300 flex items-center justify-center">
                    <div className="flex flex-col items-center justify-center p-4 text-center">
                      <span className="text-3xl font-bold tracking-wider text-base-content font-mono">
                        {t.nama.substring(0, 2).toUpperCase()}
                      </span>
                      <span className="text-[11px] uppercase font-mono mt-1.5 tracking-widest text-base-content/60">
                        {isNing ? 'Ning Surabaya' : 'Cak Surabaya'}
                      </span>
                    </div>
                    <span className="absolute top-2.5 right-2.5 badge badge-success badge-sm font-semibold">
                      {t.status}
                    </span>
                  </div>

                  {/* Nama & Angkatan */}
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-md bg-base-200 text-base-content/80 border border-base-300 inline-block">
                      {t.angkatan || 'Cak Ning 2024'}
                    </span>
                    <h3 className="font-semibold text-base text-base-content group-hover:text-primary transition-colors line-clamp-1">
                      {t.nama}
                    </h3>
                    <p className="text-xs text-base-content/60 line-clamp-2">
                      {t.spesialisasi || 'MC Keprotokolan & Pemandu Wisata'}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-base-300 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-warning font-semibold font-mono tabular-nums">
                    <Star className="w-3.5 h-3.5 fill-warning text-warning" />
                    <span className="text-base-content">{t.rating || 4.9}</span>
                  </div>
                  <span className="text-base-content/60 group-hover:text-primary font-semibold text-xs flex items-center gap-1">
                    Lihat Detail <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ============================================================================
  // 3. HALAMAN DETAIL TALENT GUEST (Halaman Penuh – Data Publik Saja)
  // ============================================================================
  if (currentScreen === 'GUEST_TALENT_DETAIL') {
    const talent = selectedTalentId
      ? talentList.find(t => t.id === selectedTalentId) || talentList[0]
      : talentList[0];
    if (!talent) return null;

    const isNing = talent.nama.toLowerCase().includes('ning');

    return (
      <div className="space-y-6 pb-16 font-sans">
        {/* Tombol Kembali */}
        <button
          onClick={() => onNavigate('GUEST_TALENTS')}
          className="btn btn-ghost btn-sm rounded-lg gap-2 text-base-content"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar Talent
        </button>

        {/* Card Utama Profil */}
        <div className="card bg-base-100 border border-base-300 rounded-lg overflow-hidden">
          <div className="p-6 md:p-8 border-b border-base-300 bg-base-200/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-lg bg-base-100 border border-base-300 text-base-content flex flex-col items-center justify-center shrink-0">
                <span className="text-2xl font-bold font-mono">{talent.nama.substring(0, 2).toUpperCase()}</span>
                <span className="text-[10px] uppercase font-mono text-base-content/60">{isNing ? 'Ning' : 'Cak'}</span>
              </div>
              <div>
                <span className="badge badge-outline badge-sm font-mono mb-1.5">
                  {talent.angkatan || 'Cak Ning 2024'}
                </span>
                <h2 className="text-2xl font-bold text-base-content">{talent.nama}</h2>
                <p className="text-sm text-base-content/70 mt-0.5">{talent.spesialisasi || 'MC Keprotokolan & Pemandu Wisata'}</p>
              </div>
            </div>
            <span className="badge badge-success badge-md font-semibold self-start sm:self-center">
              {talent.status}
            </span>
          </div>

          <div className="p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Kolom Kiri: Identitas & Metrik */}
              <div className="md:col-span-1 space-y-4">
                <div className="p-4 rounded-lg bg-base-200/60 border border-base-300 flex items-center gap-3">
                  <Star className="w-5 h-5 fill-warning text-warning shrink-0" />
                  <div>
                    <span className="text-2xl font-bold text-base-content font-mono tabular-nums">{talent.rating || 4.9}</span>
                    <span className="text-xs text-base-content/60 font-medium ml-1.5">/ 5.0 &mdash; Duta Teladan</span>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-base-200/60 border border-base-300 flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-success shrink-0" />
                  <div>
                    <span className="text-[11px] text-base-content/60 font-semibold uppercase tracking-wider block">
                      Status Keanggotaan
                    </span>
                    <span className="text-sm font-semibold text-base-content">{talent.status}</span>
                  </div>
                </div>
              </div>

              {/* Kolom Kanan: Keahlian & Info Publik */}
              <div className="md:col-span-2 space-y-5">
                <div className="rounded-lg p-5 bg-base-200/40 border border-base-300 space-y-3">
                  <h3 className="text-sm font-semibold text-base-content flex items-center gap-2">
                    <Mic className="w-4 h-4 text-primary" /> Keahlian &amp; Spesialisasi
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {(talent.spesialisasi || 'MC Keprotokolan, Pemandu Wisata, Seni Budaya Surabaya')
                      .split(',').map((skill, i) => (
                        <span key={i} className="badge badge-outline border-base-300 bg-base-100 text-xs font-medium py-2.5 px-3">
                          {skill.trim()}
                        </span>
                      ))}
                  </div>
                </div>

                <div className="rounded-lg p-5 bg-base-200/40 border border-base-300 space-y-3">
                  <h3 className="text-sm font-semibold text-base-content flex items-center gap-2">
                    <Award className="w-4 h-4 text-primary" /> Prestasi &amp; Gelar Kehormatan
                  </h3>
                  <ul className="text-xs text-base-content/75 space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      <span>Perwakilan Resmi Paguyuban Cak &amp; Ning &mdash; Duta Wisata Kota Surabaya</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      <span>Terlatih protokoler penyambutan tamu VVIP, kedutaan, dan delegasi pemerintahan</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      <span>Anggota aktif dengan rekam jejak penugasan pariwisata bertaraf nasional</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-lg p-5 bg-base-100 border border-base-300 space-y-3">
                  <h3 className="text-sm font-semibold text-base-content flex items-center gap-2">
                    <Globe className="w-4 h-4 text-primary" /> Pemesanan / Permohonan Penugasan
                  </h3>
                  <p className="text-xs text-base-content/70 leading-relaxed">
                    Untuk permohonan penugasan resmi Duta Wisata, silakan hubungi Sekretariat Paguyuban Cak &amp; Ning Surabaya melalui halaman <strong>Kontak</strong> atau email humas.
                  </p>
                  <button
                    onClick={() => onNavigate('GUEST_CONTACT')}
                    className="btn btn-primary btn-sm rounded-lg text-xs font-semibold gap-2"
                  >
                    <Mail className="w-3.5 h-3.5" /> Hubungi Sekretariat
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // 4. HALAMAN KONTAK GUEST (Form di Kiri, Info Sekretariat di Kanan)
  // ============================================================================
  return (
    <div className="space-y-8 pb-16 font-sans">
      <div className="border-b border-base-300 pb-4">
        <h2 className="text-2xl font-bold text-base-content">Kontak &amp; Permohonan Penugasan</h2>
        <p className="text-xs text-base-content/60 mt-1">
          Sampaikan surat permohonan kerjasama duta wisata atau pertanyaan ke pengurus resmi.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form di Sebelah Kiri (7 Cols) */}
        <div className="lg:col-span-7 card bg-base-100 rounded-lg p-6 md:p-8 border border-base-300 space-y-5">
          <div className="border-b border-base-300 pb-3">
            <h3 className="font-semibold text-base text-base-content">Formulir Hubungi Kami</h3>
            <p className="text-xs text-base-content/60 mt-0.5">Lengkapi formulir di bawah ini. Tim Humas kami akan membalas via email/telepon.</p>
          </div>

          {isSentSuccess && (
            <div className="alert alert-success rounded-lg text-xs py-3">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <div>
                <strong className="block font-semibold">Pesan Anda Berhasil Dikirimkan!</strong>
                <span>Tim Humas Paguyuban Cak &amp; Ning Surabaya akan menghubungi Anda maksimal dalam 1x24 jam kerja.</span>
              </div>
            </div>
          )}

          <form onSubmit={handleContactSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-base-content font-semibold mb-1.5">Nama Lengkap / Instansi *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Bpk. Aditya Pratama (PT Grand City)"
                  value={contactForm.nama}
                  onChange={(e) => setContactForm({ ...contactForm, nama: e.target.value })}
                  className="input input-bordered w-full rounded-lg text-xs bg-base-100"
                />
              </div>
              <div>
                <label className="block text-base-content font-semibold mb-1.5">Alamat Email Aktif *</label>
                <input
                  type="email"
                  required
                  placeholder="Contoh: kontak@instansi.com"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="input input-bordered w-full rounded-lg text-xs bg-base-100"
                />
              </div>
            </div>

            <div>
              <label className="block text-base-content font-semibold mb-1.5">Subjek Pesan / Acara *</label>
              <input
                type="text"
                required
                placeholder="Contoh: Permohonan 2 Pasang Duta untuk Pembukaan Pameran Budaya"
                value={contactForm.subjek}
                onChange={(e) => setContactForm({ ...contactForm, subjek: e.target.value })}
                className="input input-bordered w-full rounded-lg text-xs bg-base-100"
              />
            </div>

            <div>
              <label className="block text-base-content font-semibold mb-1.5">Pesan / Rincian Penugasan *</label>
              <textarea
                rows={5}
                required
                placeholder="Tuliskan tanggal pelaksanaan, tempat acara di Surabaya, dresscode yang dibutuhkan, serta narahubung yang dapat dihubungi..."
                value={contactForm.pesan}
                onChange={(e) => setContactForm({ ...contactForm, pesan: e.target.value })}
                className="textarea textarea-bordered w-full rounded-lg text-xs bg-base-100 leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary rounded-lg text-xs font-semibold gap-2"
            >
              <Send className="w-3.5 h-3.5" /> Kirimkan Pesan ke Humas
            </button>
          </form>
        </div>

        {/* Info Sekretariat di Sebelah Kanan (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="card bg-base-100 rounded-lg p-6 md:p-8 border border-base-300 space-y-5">
            <h3 className="font-semibold text-base text-base-content border-b border-base-300 pb-3 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-primary" /> Informasi Sekretariat
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-base-200 border border-base-300 text-primary flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-base-content font-semibold text-xs">Alamat Sekretariat Resmi</strong>
                  <p className="text-base-content/70 mt-0.5 leading-relaxed">
                    Gedung Pemuda Lt. 2, Kompleks Balai Pemuda (Alun-Alun Surabaya), Jl. Pemuda No. 15, Embong Kaliasin, Genteng, Kota Surabaya, Jawa Timur 60271
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-base-200 border border-base-300 text-base-content/70 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-base-content font-semibold text-xs">Telepon &amp; WhatsApp Hotline</strong>
                  <p className="text-base-content/70 font-mono mt-0.5">(031) 5345678 (Kantor Balai Pemuda)</p>
                  <p className="text-base-content/70 font-mono">0812-3456-7890 (Humas Paguyuban)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-base-200 border border-base-300 text-base-content/70 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <strong className="block text-base-content font-semibold text-xs">Email Resmi</strong>
                  <p className="text-base-content/70 font-mono mt-0.5">sekretariat@cakning.org</p>
                  <p className="text-base-content/70 font-mono">humas.cakningsby@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
