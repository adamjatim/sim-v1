import React, { useState } from 'react';
import {
  ArrowLeft,
  Info,
  Maximize2,
  X,
  ExternalLink,
  Columns,
  Square,
  AlertTriangle
} from 'lucide-react';

interface LofiLayoutGuideScreenProps {
  onBackToApp: () => void;
  onNavigateToScreen?: (screenId: string) => void;
}

type CategoryKey =
  | 'ALL'
  | 'AUTH'
  | 'GUEST'
  | 'EXTERNAL'
  | 'HUMAS'
  | 'SDM'
  | 'TALENT'
  | 'BENDAHARA';

interface LofiItem {
  id: string;
  code: string;
  category: Exclude<CategoryKey, 'ALL'>;
  categoryLabel: string;
  title: string;
  layoutType: string;
  description: string;
  isModal?: boolean;
  hiFiScreenId?: string;
  render: (showLabels: boolean) => React.ReactNode;
}

// ============================================================================
// WIREFRAME MONOCHROME PRIMITIVES (STRICTLY B/W LOW-FIDELITY)
// ============================================================================
function CrossBox({
  label,
  className = 'h-20',
  showLabel = true
}: {
  label?: string;
  className?: string;
  showLabel?: boolean;
}) {
  return (
    <div
      className={`relative border-2 border-black bg-white flex items-center justify-center overflow-hidden ${className}`}
    >
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none text-neutral-300"
        preserveAspectRatio="none"
      >
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="1" />
        <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="1" />
      </svg>
      {showLabel && label && (
        <span className="relative z-10 bg-white border border-black px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-tight text-black text-center leading-tight">
          {label}
        </span>
      )}
    </div>
  );
}

function LineBar({
  label,
  width = 'w-full',
  thick = false,
  showLabel = true
}: {
  label?: string;
  width?: string;
  thick?: boolean;
  showLabel?: boolean;
}) {
  return (
    <div className={`space-y-0.5 ${width}`}>
      {showLabel && label && (
        <span className="block font-mono text-[8px] uppercase text-neutral-600 leading-none">
          {label}
        </span>
      )}
      <div
        className={`w-full border border-black ${
          thick ? 'h-3 bg-neutral-200' : 'h-2 bg-white'
        }`}
      />
    </div>
  );
}

function InputBox({
  label,
  tall = false,
  showLabel = true
}: {
  label: string;
  tall?: boolean;
  showLabel?: boolean;
}) {
  return (
    <div
      className={`w-full border-2 border-black bg-white px-2 flex ${
        tall ? 'h-14 items-start pt-1.5' : 'h-7 items-center'
      }`}
    >
      {showLabel && (
        <span className="font-mono text-[9px] text-neutral-600 truncate">[ {label} ]</span>
      )}
    </div>
  );
}

function BtnBox({
  label,
  solid = false,
  className = '',
  showLabel = true
}: {
  label: string;
  solid?: boolean;
  className?: string;
  showLabel?: boolean;
}) {
  return (
    <div
      className={`border-2 border-black px-2.5 py-1 flex items-center justify-center font-mono text-[9px] font-bold uppercase tracking-tight ${
        solid ? 'bg-black text-white' : 'bg-white text-black'
      } ${className}`}
    >
      {showLabel ? label : <span className="inline-block w-8 h-1.5 bg-current" />}
    </div>
  );
}

function DashedUploadBox({
  label,
  className = 'h-20',
  showLabel = true
}: {
  label: string;
  className?: string;
  showLabel?: boolean;
}) {
  return (
    <div
      className={`w-full border-2 border-dashed border-black bg-neutral-50 flex flex-col items-center justify-center gap-1 p-2 text-center ${className}`}
    >
      <div className="w-5 h-5 border border-black flex items-center justify-center font-mono text-[10px] font-bold">
        +
      </div>
      {showLabel && (
        <span className="font-mono text-[9px] font-bold uppercase text-black">{label}</span>
      )}
    </div>
  );
}

// Frame Publik: Navbar Atas
function PublicFrame({
  activeNav,
  showLabels,
  children
}: {
  activeNav: 'Beranda' | 'Talent' | 'Kontak';
  showLabels: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="border-2 border-black bg-white flex flex-col">
      {/* Top Navbar */}
      <div className="border-b-2 border-black px-3 py-2 flex items-center justify-between gap-2 bg-neutral-50">
        <div className="border border-black px-1.5 py-0.5 font-mono text-[8px] font-bold bg-white">
          LOGO
        </div>
        <div className="flex items-center gap-1.5">
          {(['Beranda', 'Talent', 'Kontak'] as const).map((item) => (
            <span
              key={item}
              className={`border border-black px-1.5 py-0.5 font-mono text-[8px] ${
                activeNav === item ? 'bg-black text-white font-bold' : 'bg-white text-black'
              }`}
            >
              {showLabels ? item : '---'}
            </span>
          ))}
        </div>
        <div className="border border-black px-1.5 py-0.5 font-mono text-[8px] font-bold bg-white">
          {showLabels ? 'LOGIN' : 'BTN'}
        </div>
      </div>
      {/* Body */}
      <div className="p-3 space-y-2.5">{children}</div>
    </div>
  );
}

// Frame Authenticated: Kotak Drawer di KIRI (mengikuti High-Fidelity)
function RightDrawerFrame({
  roleTitle,
  menuItems,
  activeMenu,
  showLabels,
  children
}: {
  roleTitle: string;
  menuItems: string[];
  activeMenu: string;
  showLabels: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="border-2 border-black bg-white flex flex-col">
      {/* Top Bar */}
      <div className="border-b-2 border-black px-3 py-1.5 flex items-center justify-between bg-neutral-50">
        <div className="flex items-center gap-1.5">
          <span className="border border-black px-1 py-0.5 font-mono text-[7px] font-bold bg-white">
            ≡ DRAWER
          </span>
          <span className="font-mono text-[8px] font-bold uppercase">
            {showLabels ? `APP / ${roleTitle}` : 'HEADER'}
          </span>
        </div>
        <span className="w-3.5 h-3.5 rounded-full border border-black inline-block bg-white" />
      </div>

      {/* Drawer Kiri + Content Kanan */}
      <div className="flex min-h-[210px]">
        {/* Kotak Drawer di Kiri */}
        <div className="w-[96px] sm:w-[108px] shrink-0 border-r-2 border-black bg-neutral-50 p-2 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="border-b border-black pb-1 font-mono text-[7px] font-bold uppercase text-center">
              {showLabels ? 'DRAWER KIRI' : 'MENU'}
            </div>
            {menuItems.map((m) => {
              const isAct = m === activeMenu;
              return (
                <div
                  key={m}
                  className={`border border-black px-1.5 py-1 font-mono text-[7px] leading-tight truncate ${
                    isAct ? 'bg-black text-white font-bold' : 'bg-white text-black'
                  }`}
                  title={m}
                >
                  {showLabels ? m : '••••••'}
                </div>
              );
            })}
          </div>
          <div className="border border-dashed border-black px-1 py-0.5 font-mono text-[7px] text-center bg-white mt-2">
            {showLabels ? 'Perkecil ⇤' : '—'}
          </div>
        </div>

        {/* Area Konten Utama */}
        <div className="flex-1 p-3 space-y-2.5 min-w-0">{children}</div>
      </div>
    </div>
  );
}

// Frame Modal Overlay di tengah layar
function ModalOverlayFrame({
  modalTitle,
  showLabels,
  children
}: {
  modalTitle: string;
  showLabels: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="border-2 border-black bg-neutral-200 p-4 flex items-center justify-center min-h-[235px] relative">
      {/* Background wireframe lines hint */}
      <div className="absolute inset-2 border border-dashed border-neutral-400 pointer-events-none" />
      {showLabels && (
        <span className="absolute top-1.5 left-2 font-mono text-[7px] uppercase text-neutral-600">
          BACKDROP OVERLAY (GELAP)
        </span>
      )}
      <div className="relative z-10 w-full max-w-[270px] border-2 border-black bg-white shadow-[4px_4px_0px_0px_#000]">
        <div className="border-b-2 border-black px-2.5 py-1.5 flex items-center justify-between bg-neutral-50">
          <span className="font-mono text-[8px] font-bold uppercase truncate">
            {showLabels ? modalTitle : 'MODAL WINDOW'}
          </span>
          <span className="border border-black w-3.5 h-3.5 flex items-center justify-center font-mono text-[8px] font-bold bg-white">
            ×
          </span>
        </div>
        <div className="p-3 space-y-2">{children}</div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function LofiLayoutGuideScreen({
  onBackToApp,
  onNavigateToScreen
}: LofiLayoutGuideScreenProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('ALL');
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [columns, setColumns] = useState<1 | 2>(2);
  const [zoomedItem, setZoomedItem] = useState<LofiItem | null>(null);

  const EXTERNAL_MENU = ['Dashboard', 'Ajukan', 'Status'];
  const HUMAS_MENU = ['Dashboard', 'Validasi', 'Data Client', 'Sponsor', 'Info Talent'];
  const SDM_MENU = ['Dashboard', 'Manaj. User', 'Status Talent', 'Plotting', 'Val. Laporan'];
  const TALENT_MENU = ['Dashboard', 'Penugasan', 'Riwayat', 'Profil'];
  const BENDAHARA_MENU = ['Dashboard', 'Pembayaran', 'Riwayat Bayar'];

  const items: LofiItem[] = [
    // ========================================================================
    // GLOBAL: AUTENTIKASI & PROFIL
    // ========================================================================
    {
      id: 'lofi-login',
      code: 'G-01',
      category: 'AUTH',
      categoryLabel: 'Autentikasi & Profil',
      title: 'Lo-Fi Halaman Login',
      layoutType: 'No Auth • Layout Tengah',
      description: 'Layout tengah, 2 kotak input (username, password), 1 tombol persegi panjang di bawahnya.',
      hiFiScreenId: 'LOGIN',
      render: (lbl) => (
        <div className="border-2 border-black bg-neutral-50 min-h-[210px] p-4 flex items-center justify-center">
          <div className="w-full max-w-[210px] border-2 border-black bg-white p-4 space-y-2.5">
            <div className="w-10 h-6 border-2 border-black mx-auto flex items-center justify-center font-mono text-[7px] font-bold">
              LOGO
            </div>
            <LineBar label={lbl ? 'Judul Login' : undefined} width="w-2/3 mx-auto" thick showLabel={false} />
            <div className="space-y-2 pt-1">
              <InputBox label="Username / Email" showLabel={lbl} />
              <InputBox label="Password" showLabel={lbl} />
            </div>
            <BtnBox label="MASUK" solid className="w-full h-7 mt-1" showLabel={lbl} />
          </div>
        </div>
      )
    },
    {
      id: 'lofi-register',
      code: 'G-02',
      category: 'AUTH',
      categoryLabel: 'Autentikasi & Profil',
      title: 'Lo-Fi Halaman Registrasi',
      layoutType: 'No Auth • Layout Tengah',
      description: 'Layout tengah, 5 kotak input bertumpuk (Instansi, Kontak, Email, Telp, Password), 1 tombol di bawah.',
      hiFiScreenId: 'GUEST_REGISTER',
      render: (lbl) => (
        <div className="border-2 border-black bg-neutral-50 min-h-[210px] p-3 flex items-center justify-center">
          <div className="w-full max-w-[230px] border-2 border-black bg-white p-3 space-y-1.5">
            <div className="font-mono text-[8px] font-bold uppercase text-center border-b border-black pb-1">
              {lbl ? 'REGISTRASI EXTERNAL / CLIENT' : 'FORM'}
            </div>
            <InputBox label="1. Nama Instansi" showLabel={lbl} />
            <InputBox label="2. Kontak Person" showLabel={lbl} />
            <InputBox label="3. Email" showLabel={lbl} />
            <InputBox label="4. No. Telp" showLabel={lbl} />
            <InputBox label="5. Password" showLabel={lbl} />
            <BtnBox label="DAFTAR AKUN" solid className="w-full h-7 mt-1" showLabel={lbl} />
          </div>
        </div>
      )
    },
    {
      id: 'lofi-profile',
      code: 'G-03',
      category: 'AUTH',
      categoryLabel: 'Autentikasi & Profil',
      title: 'Lo-Fi Halaman Profil Saya',
      layoutType: 'Auth • 2 Kolom Profil',
      description: 'Kotak persegi di kiri atas (foto profil), di sebelah kanan ada 3 baris garis panjang (nama, email, telp) dan 1 garis panjang (password), serta tombol "Simpan" di kanan bawah.',
      hiFiScreenId: 'PROFILE',
      render: (lbl) => (
        <div className="border-2 border-black bg-white min-h-[210px] p-4 flex flex-col justify-between gap-4">
          <div className="flex gap-4 items-start">
            {/* Kotak persegi kiri atas: Foto Profil */}
            <div className="w-20 shrink-0 space-y-1">
              <CrossBox label="FOTO PROFIL" className="w-20 h-20" showLabel={lbl} />
              <div className="border border-dashed border-black py-0.5 text-center font-mono text-[7px]">
                {lbl ? 'Upload Foto' : '—'}
              </div>
            </div>
            {/* Kanan: 3 baris garis panjang + 1 garis panjang password */}
            <div className="flex-1 space-y-2.5">
              <LineBar label="Nama Lengkap" thick showLabel={lbl} />
              <LineBar label="Email" thick showLabel={lbl} />
              <LineBar label="No. Telp" thick showLabel={lbl} />
              <div className="border-t border-dashed border-black pt-2">
                <LineBar label="Ganti Password" thick showLabel={lbl} />
              </div>
            </div>
          </div>
          {/* Tombol Simpan di kanan bawah */}
          <div className="flex justify-end border-t border-black pt-2.5">
            <BtnBox label="SIMPAN" solid className="w-24 h-7" showLabel={lbl} />
          </div>
        </div>
      )
    },
    {
      id: 'lofi-404-denied',
      code: 'G-04',
      category: 'AUTH',
      categoryLabel: 'Global & Autentikasi',
      title: 'Lo-Fi Halaman 404 / Akses Ditolak',
      layoutType: 'Global • Layout Tengah',
      description: 'Kotak di tengah layar dengan ikon warning sederhana, 1 garis tebal di bawahnya (Teks: "Akses Ditolak"), dan 1 tombol persegi panjang (Tombol: "Kembali ke Dashboard").',
      hiFiScreenId: 'GUEST_HOME',
      render: (lbl) => (
        <div className="border-2 border-black bg-neutral-50 min-h-[210px] p-4 flex items-center justify-center">
          <div className="w-full max-w-[240px] border-2 border-black bg-white p-5 flex flex-col items-center text-center gap-3 shadow-[4px_4px_0px_0px_#000]">
            <div className="w-12 h-12 border-2 border-black flex items-center justify-center bg-neutral-100">
              <AlertTriangle className="w-6 h-6 text-black" />
            </div>
            <div className="w-full space-y-1.5">
              <div className="h-3.5 w-4/5 mx-auto bg-black flex items-center justify-center">
                {lbl && (
                  <span className="font-mono text-[7.5px] font-black uppercase text-white tracking-wider">
                    404 / AKSES DITOLAK
                  </span>
                )}
              </div>
              <LineBar width="w-full" showLabel={false} />
            </div>
            <BtnBox label="KEMBALI KE DASHBOARD" solid className="w-full h-7 text-[8px]" showLabel={lbl} />
          </div>
        </div>
      )
    },
    {
      id: 'lofi-notifications',
      code: 'G-05',
      category: 'AUTH',
      categoryLabel: 'Global & Autentikasi',
      title: 'Lo-Fi Pusat Notifikasi',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Daftar notifikasi sistem (pengajuan masuk, validasi laporan, status bayar) dengan tombol "Tandai Semua Dibaca" di kanan atas.',
      hiFiScreenId: 'NOTIFICATIONS',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="Notifikasi"
          menuItems={['Dashboard', 'Profil', 'Notifikasi']}
          activeMenu="Notifikasi"
          showLabels={lbl}
        >
          <div className="flex items-center justify-between gap-2">
            <LineBar thick width="w-2/5" showLabel={false} />
            <BtnBox label="TANDAI DIBACA" className="h-6 text-[7px]" showLabel={lbl} />
          </div>
          <div className="border-2 border-black divide-y divide-black">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className={`p-2 flex items-center justify-between gap-2 ${i < 2 ? 'bg-neutral-100' : 'bg-white'}`}>
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <span className={`w-2 h-2 border border-black shrink-0 ${i < 2 ? 'bg-black' : 'bg-white'}`} />
                  <div className="flex-1 space-y-1">
                    <div className="h-1.5 bg-black w-4/5" />
                    <div className="h-1 bg-neutral-400 w-2/5" />
                  </div>
                </div>
                {lbl && <span className="font-mono text-[6.5px] border border-black px-1">{i < 2 ? 'BARU' : 'DIBACA'}</span>}
              </div>
            ))}
          </div>
        </RightDrawerFrame>
      )
    },
    {
      id: 'lofi-confirm-modal',
      code: 'G-06M',
      category: 'AUTH',
      categoryLabel: 'Global & Autentikasi',
      title: 'Lo-Fi Modal Konfirmasi (Hapus / Logout)',
      layoutType: 'Modal Tengah • Pengganti Alert JS',
      isModal: true,
      description: 'Kotak modal di tengah layar untuk konfirmasi hapus data atau logout tanpa alert bawaan browser: ikon peringatan, 2 baris pesan, dan 2 tombol (Batal & Ya, Lanjutkan).',
      render: (lbl) => (
        <ModalOverlayFrame modalTitle="KONFIRMASI AKSI" showLabels={lbl}>
          <div className="flex flex-col items-center text-center gap-2 py-1">
            <div className="w-9 h-9 border-2 border-black flex items-center justify-center bg-neutral-100">
              <AlertTriangle className="w-4 h-4 text-black" />
            </div>
            <LineBar label="Judul Konfirmasi" width="w-3/4" thick showLabel={lbl} />
            <LineBar width="w-full" showLabel={false} />
            <LineBar width="w-5/6" showLabel={false} />
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <BtnBox label="BATAL" className="h-7" showLabel={lbl} />
            <BtnBox label="YA, KONFIRMASI" solid className="h-7 text-[7.5px]" showLabel={lbl} />
          </div>
        </ModalOverlayFrame>
      )
    },

    // ========================================================================
    // 1A. HALAMAN PUBLIK / GUEST (NAVBAR ATAS)
    // ========================================================================
    {
      id: 'lofi-guest-home',
      code: '1A-01',
      category: 'GUEST',
      categoryLabel: '1A. Guest / Publik',
      title: 'Lo-Fi Beranda',
      layoutType: 'No Auth • Navbar Atas',
      description: 'Bagian atas kotak besar memanjang (Hero). Di bawahnya, 2 kotak persegi panjang sejajar (Visi & Misi). Di bawahnya lagi, 3 kotak persegi kecil sejajar (Struktur Pengurus).',
      hiFiScreenId: 'GUEST_HOME',
      render: (lbl) => (
        <PublicFrame activeNav="Beranda" showLabels={lbl}>
          {/* Hero */}
          <CrossBox label="HERO SECTION (BANNER BESAR)" className="h-20 w-full" showLabel={lbl} />
          {/* 2 Kotak sejajar: Visi & Misi */}
          <div className="grid grid-cols-2 gap-2">
            <div className="border-2 border-black p-2 h-14 flex flex-col justify-center gap-1">
              {lbl && <span className="font-mono text-[8px] font-bold uppercase">VISI</span>}
              <LineBar showLabel={false} />
              <LineBar width="w-4/5" showLabel={false} />
            </div>
            <div className="border-2 border-black p-2 h-14 flex flex-col justify-center gap-1">
              {lbl && <span className="font-mono text-[8px] font-bold uppercase">MISI</span>}
              <LineBar showLabel={false} />
              <LineBar width="w-4/5" showLabel={false} />
            </div>
          </div>
          {/* 3 Kotak persegi kecil sejajar: Struktur Pengurus */}
          <div className="space-y-1">
            {lbl && (
              <span className="font-mono text-[7px] font-bold uppercase block text-center">
                STRUKTUR PENGURUS
              </span>
            )}
            <div className="grid grid-cols-3 gap-2">
              <CrossBox label="PENGURUS 1" className="h-12" showLabel={lbl} />
              <CrossBox label="PENGURUS 2" className="h-12" showLabel={lbl} />
              <CrossBox label="PENGURUS 3" className="h-12" showLabel={lbl} />
            </div>
          </div>
        </PublicFrame>
      )
    },
    {
      id: 'lofi-guest-talents',
      code: '1A-02',
      category: 'GUEST',
      categoryLabel: '1A. Guest / Publik',
      title: 'Lo-Fi Daftar Talent',
      layoutType: 'No Auth • Navbar Atas',
      description: 'Bagian atas 1 garis panjang (judul). Di bawahnya, Grid berisi 12 kotak persegi (mewakili kartu foto dan nama talent).',
      hiFiScreenId: 'GUEST_TALENTS',
      render: (lbl) => (
        <PublicFrame activeNav="Talent" showLabels={lbl}>
          <LineBar label="Judul Halaman Daftar Talent" thick showLabel={lbl} />
          <div className="grid grid-cols-4 gap-1.5">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="border border-black p-1 space-y-1 bg-white">
                <CrossBox className="h-7 border" showLabel={false} />
                <div className="h-1 bg-black w-4/5 mx-auto" />
                {lbl && (
                  <span className="block text-center font-mono text-[6px] text-neutral-600 leading-none">
                    T-{i + 1}
                  </span>
                )}
              </div>
            ))}
          </div>
        </PublicFrame>
      )
    },
    {
      id: 'lofi-guest-contact',
      code: '1A-03',
      category: 'GUEST',
      categoryLabel: '1A. Guest / Publik',
      title: 'Lo-Fi Kontak',
      layoutType: 'No Auth • Navbar Atas • 2 Kolom',
      description: 'Layout 2 kolom. Kiri: 4 kotak persegi panjang bertumpuk (Form input) + 1 tombol. Kanan: 1 kotak persegi panjang besar (Info sekretariat).',
      hiFiScreenId: 'GUEST_CONTACT',
      render: (lbl) => (
        <PublicFrame activeNav="Kontak" showLabels={lbl}>
          <div className="grid grid-cols-2 gap-3 items-stretch">
            {/* Kiri: 4 input + 1 tombol */}
            <div className="space-y-1.5">
              <InputBox label="1. Nama" showLabel={lbl} />
              <InputBox label="2. Email" showLabel={lbl} />
              <InputBox label="3. Subjek" showLabel={lbl} />
              <InputBox label="4. Isi Pesan" tall showLabel={lbl} />
              <BtnBox label="KIRIM PESAN" solid className="w-full h-6" showLabel={lbl} />
            </div>
            {/* Kanan: 1 kotak besar Info Sekretariat */}
            <CrossBox label="INFO SEKRETARIAT (ALAMAT, TELP, EMAIL)" className="h-full min-h-[155px]" showLabel={lbl} />
          </div>
        </PublicFrame>
      )
    },
    {
      id: 'lofi-guest-talent-detail',
      code: '1A-04',
      category: 'GUEST',
      categoryLabel: '1A. Guest / Publik',
      title: 'Lo-Fi Detail Profil Talent (Publik)',
      layoutType: 'No Auth • Navbar Atas',
      description: 'Tombol kembali di kiri atas, kotak foto besar di kiri, biodata & prestasi talent di kanan, serta 3 kotak galeri portofolio sejajar di bawah.',
      hiFiScreenId: 'GUEST_TALENTS',
      render: (lbl) => (
        <PublicFrame activeNav="Talent" showLabels={lbl}>
          <div className="w-20">
            <BtnBox label="← KEMBALI" className="h-5 text-[7px]" showLabel={lbl} />
          </div>
          <div className="grid grid-cols-12 gap-2.5 items-start">
            <div className="col-span-4">
              <CrossBox label="FOTO TALENT" className="h-24 w-full" showLabel={lbl} />
            </div>
            <div className="col-span-8 space-y-1.5">
              <LineBar label="Nama & Gelar" thick showLabel={lbl} />
              <LineBar label="Angkatan & Spesialisasi" showLabel={lbl} />
              <LineBar label="Bio Singkat" showLabel={lbl} />
              <LineBar width="w-4/5" showLabel={false} />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1">
            <CrossBox label="KARYA 1" className="h-12" showLabel={lbl} />
            <CrossBox label="KARYA 2" className="h-12" showLabel={lbl} />
            <CrossBox label="KARYA 3" className="h-12" showLabel={lbl} />
          </div>
        </PublicFrame>
      )
    },

    // ========================================================================
    // 1B. HALAMAN EXTERNAL (DRAWER KIRI)
    // ========================================================================
    {
      id: 'lofi-ext-dashboard',
      code: '1B-01',
      category: 'EXTERNAL',
      categoryLabel: '1B. External / Client',
      title: 'Lo-Fi Dashboard External',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri. Area konten: 1 garis panjang (Sapaan), lalu 3 kotak persegi sejajar (Kartu Statistik).',
      hiFiScreenId: 'EXTERNAL_DASHBOARD',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="External"
          menuItems={EXTERNAL_MENU}
          activeMenu="Dashboard"
          showLabels={lbl}
        >
          <LineBar label="Garis Sapaan Pengguna / Instansi" thick showLabel={lbl} />
          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="border-2 border-black h-24 p-2 flex flex-col items-center justify-center text-center gap-1">
              <span className="font-mono text-sm font-black">12</span>
              {lbl && <span className="font-mono text-[7px] uppercase">Total Pengajuan</span>}
            </div>
            <div className="border-2 border-black h-24 p-2 flex flex-col items-center justify-center text-center gap-1">
              <span className="font-mono text-sm font-black">07</span>
              {lbl && <span className="font-mono text-[7px] uppercase">Disetujui</span>}
            </div>
            <div className="border-2 border-black h-24 p-2 flex flex-col items-center justify-center text-center gap-1">
              <span className="font-mono text-sm font-black">05</span>
              {lbl && <span className="font-mono text-[7px] uppercase">Menunggu</span>}
            </div>
          </div>
        </RightDrawerFrame>
      )
    },
    {
      id: 'lofi-ext-ajukan',
      code: '1B-02',
      category: 'EXTERNAL',
      categoryLabel: '1B. External / Client',
      title: 'Lo-Fi Ajukan Kegiatan',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri. Area konten: 6 kotak persegi panjang bertumpuk (Form isian), 1 tombol di bagian paling bawah.',
      hiFiScreenId: 'EXTERNAL_AJUKAN',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="External"
          menuItems={EXTERNAL_MENU}
          activeMenu="Ajukan"
          showLabels={lbl}
        >
          <div className="space-y-1.5">
            <InputBox label="1. Nama Kegiatan" showLabel={lbl} />
            <InputBox label="2. Jenis Acara" showLabel={lbl} />
            <InputBox label="3. Tanggal Pelaksanaan" showLabel={lbl} />
            <InputBox label="4. Lokasi" showLabel={lbl} />
            <InputBox label="5. Deskripsi" showLabel={lbl} />
            <InputBox label="6. Estimasi Biaya" showLabel={lbl} />
          </div>
          <BtnBox label="KIRIM PENGAJUAN" solid className="w-full h-7 mt-1" showLabel={lbl} />
        </RightDrawerFrame>
      )
    },
    {
      id: 'lofi-ext-status',
      code: '1B-03',
      category: 'EXTERNAL',
      categoryLabel: '1B. External / Client',
      title: 'Lo-Fi Status Pengajuan',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri. Area konten: Tabel besar bergaris (baris & kolom) dengan 10 baris horizontal.',
      hiFiScreenId: 'EXTERNAL_STATUS',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="External"
          menuItems={EXTERNAL_MENU}
          activeMenu="Status"
          showLabels={lbl}
        >
          <LineBar label="Judul Tabel Riwayat (10 Baris)" thick width="w-1/2" showLabel={lbl} />
          <div className="border-2 border-black">
            <div className="grid grid-cols-4 border-b-2 border-black bg-neutral-200 font-mono text-[7px] font-bold">
              <div className="p-1 border-r border-black truncate">{lbl ? 'Kegiatan' : 'COL 1'}</div>
              <div className="p-1 border-r border-black truncate">{lbl ? 'Tanggal' : 'COL 2'}</div>
              <div className="p-1 border-r border-black truncate">{lbl ? 'Lokasi' : 'COL 3'}</div>
              <div className="p-1 text-center truncate">{lbl ? 'Status' : 'COL 4'}</div>
            </div>
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="grid grid-cols-4 border-b last:border-b-0 border-black h-3.5 text-[6px] font-mono"
              >
                <div className="border-r border-black px-1 flex items-center">{lbl ? `Baris ${i + 1}` : ''}</div>
                <div className="border-r border-black" />
                <div className="border-r border-black" />
                <div className="flex items-center justify-center">
                  <span className="w-6 h-1.5 border border-black inline-block" />
                </div>
              </div>
            ))}
          </div>
        </RightDrawerFrame>
      )
    },

    // ========================================================================
    // 2. HALAMAN SISI HUMAS (DRAWER KIRI)
    // ========================================================================
    {
      id: 'lofi-humas-dashboard',
      code: '2-01',
      category: 'HUMAS',
      categoryLabel: '2. Humas',
      title: 'Lo-Fi Dashboard Humas',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri. Area konten: 3 kotak persegi sejajar (Statistik) dan 1 tabel bergaris di bawahnya.',
      hiFiScreenId: 'HUMAS_DASHBOARD',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="Humas"
          menuItems={HUMAS_MENU}
          activeMenu="Dashboard"
          showLabels={lbl}
        >
          <div className="grid grid-cols-3 gap-2">
            {['Pengajuan Masuk', 'Total Client', 'Total Sponsor'].map((t) => (
              <div key={t} className="border-2 border-black h-16 p-1.5 flex flex-col items-center justify-center text-center">
                <span className="font-mono text-xs font-black">00</span>
                {lbl && <span className="font-mono text-[6.5px] uppercase leading-tight">{t}</span>}
              </div>
            ))}
          </div>
          <div className="border-2 border-black">
            <div className="grid grid-cols-4 border-b-2 border-black bg-neutral-200 font-mono text-[7px] font-bold">
              <div className="p-1 border-r border-black">{lbl ? 'Pengajuan' : 'C1'}</div>
              <div className="p-1 border-r border-black">{lbl ? 'Client' : 'C2'}</div>
              <div className="p-1 border-r border-black">{lbl ? 'Tgl' : 'C3'}</div>
              <div className="p-1 text-center">{lbl ? 'Status' : 'C4'}</div>
            </div>
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="grid grid-cols-4 border-b last:border-b-0 border-black h-5">
                <div className="border-r border-black" />
                <div className="border-r border-black" />
                <div className="border-r border-black" />
                <div />
              </div>
            ))}
          </div>
        </RightDrawerFrame>
      )
    },
    {
      id: 'lofi-humas-validasi',
      code: '2-02',
      category: 'HUMAS',
      categoryLabel: '2. Humas',
      title: 'Lo-Fi Validasi Pengajuan',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri. Area konten: Tabel bergaris dengan 1 kolom khusus berisi 2 kotak kecil (Tombol Setujui & Tolak).',
      hiFiScreenId: 'HUMAS_PENGAJUAN',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="Humas"
          menuItems={HUMAS_MENU}
          activeMenu="Validasi"
          showLabels={lbl}
        >
          <LineBar label="Daftar Pengajuan External" thick width="w-1/2" showLabel={lbl} />
          <div className="border-2 border-black">
            <div className="grid grid-cols-12 border-b-2 border-black bg-neutral-200 font-mono text-[7px] font-bold">
              <div className="col-span-4 p-1 border-r border-black">{lbl ? 'Kegiatan' : 'C1'}</div>
              <div className="col-span-3 p-1 border-r border-black">{lbl ? 'Client' : 'C2'}</div>
              <div className="col-span-2 p-1 border-r border-black">{lbl ? 'Status' : 'C3'}</div>
              <div className="col-span-3 p-1 text-center">{lbl ? 'Aksi' : 'BTN'}</div>
            </div>
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="grid grid-cols-12 border-b last:border-b-0 border-black h-6 items-center">
                <div className="col-span-4 h-full border-r border-black" />
                <div className="col-span-3 h-full border-r border-black" />
                <div className="col-span-2 h-full border-r border-black" />
                <div className="col-span-3 px-1 flex items-center justify-center gap-1">
                  <span className="border border-black bg-black text-white px-1 text-[6px] font-mono">
                    {lbl ? '✓' : ' '}
                  </span>
                  <span className="border border-black bg-white text-black px-1 text-[6px] font-mono">
                    {lbl ? '✕' : ' '}
                  </span>
                </div>
              </div>
            ))}
          </div>
          {lbl && (
            <p className="font-mono text-[7px] text-neutral-600">
              * 2 kotak kecil di kolom kanan = Tombol [Setujui] &amp; [Tolak]
            </p>
          )}
        </RightDrawerFrame>
      )
    },
    {
      id: 'lofi-humas-modal-validasi',
      code: '2-02M',
      category: 'HUMAS',
      categoryLabel: '2. Humas',
      title: 'Lo-Fi Modal Validasi (Krusial)',
      layoutType: 'Modal Tengah • Overlay',
      isModal: true,
      description: 'Kotak persegi di tengah layar, berisi 4 baris garis panjang (detail pengajuan), 1 kotak persegi panjang (kolom alasan tolak), dan 2 kotak kecil (Tombol).',
      hiFiScreenId: 'HUMAS_PENGAJUAN',
      render: (lbl) => (
        <ModalOverlayFrame modalTitle="MODAL VALIDASI / PENOLAKAN" showLabels={lbl}>
          <div className="space-y-1.5">
            <LineBar label="1. Nama Kegiatan" showLabel={lbl} />
            <LineBar label="2. Instansi Pemohon" showLabel={lbl} />
            <LineBar label="3. Tanggal & Lokasi" showLabel={lbl} />
            <LineBar label="4. Estimasi Biaya" showLabel={lbl} />
          </div>
          <InputBox label="Kolom Textarea: Alasan Penolakan" tall showLabel={lbl} />
          <div className="flex justify-end gap-2 pt-1">
            <BtnBox label="BATAL" className="w-16" showLabel={lbl} />
            <BtnBox label="TOLAK" solid className="w-16" showLabel={lbl} />
          </div>
        </ModalOverlayFrame>
      )
    },
    {
      id: 'lofi-humas-clients',
      code: '2-03',
      category: 'HUMAS',
      categoryLabel: '2. Humas',
      title: 'Lo-Fi Lihat Data Client',
      layoutType: 'Auth • Drawer Kiri • Read-Only',
      description: 'Kotak Drawer di kiri. Area konten: Tabel bergaris (Tanpa tombol tambah/edit di atasnya).',
      hiFiScreenId: 'HUMAS_CLIENTS',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="Humas"
          menuItems={HUMAS_MENU}
          activeMenu="Data Client"
          showLabels={lbl}
        >
          <div className="flex items-center justify-between">
            <LineBar label="Judul: Data Client (Read-Only)" thick width="w-3/5" showLabel={lbl} />
            {lbl && (
              <span className="border border-dashed border-black px-1.5 py-0.5 font-mono text-[6.5px]">
                NO ADD/EDIT BTN
              </span>
            )}
          </div>
          <div className="border-2 border-black">
            <div className="grid grid-cols-4 border-b-2 border-black bg-neutral-200 font-mono text-[7px] font-bold">
              <div className="p-1 border-r border-black">{lbl ? 'Instansi' : 'C1'}</div>
              <div className="p-1 border-r border-black">{lbl ? 'PIC' : 'C2'}</div>
              <div className="p-1 border-r border-black">{lbl ? 'Telp' : 'C3'}</div>
              <div className="p-1">{lbl ? 'Email' : 'C4'}</div>
            </div>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="grid grid-cols-4 border-b last:border-b-0 border-black h-5">
                <div className="border-r border-black" />
                <div className="border-r border-black" />
                <div className="border-r border-black" />
                <div />
              </div>
            ))}
          </div>
        </RightDrawerFrame>
      )
    },
    {
      id: 'lofi-humas-sponsors',
      code: '2-04',
      category: 'HUMAS',
      categoryLabel: '2. Humas',
      title: 'Lo-Fi Kelola Sponsor',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri. Area konten: 1 kotak persegi panjang di kanan atas (Tombol Tambah) dan 1 tabel bergaris di bawahnya.',
      hiFiScreenId: 'HUMAS_SPONSORS',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="Humas"
          menuItems={HUMAS_MENU}
          activeMenu="Sponsor"
          showLabels={lbl}
        >
          <div className="flex items-center justify-between gap-2">
            <LineBar thick width="w-2/5" showLabel={false} />
            <BtnBox label="+ TAMBAH SPONSOR" solid className="h-6 text-[7.5px]" showLabel={lbl} />
          </div>
          <div className="border-2 border-black">
            <div className="grid grid-cols-3 border-b-2 border-black bg-neutral-200 font-mono text-[7px] font-bold">
              <div className="p-1 border-r border-black">{lbl ? 'Perusahaan' : 'C1'}</div>
              <div className="p-1 border-r border-black">{lbl ? 'Kontak' : 'C2'}</div>
              <div className="p-1">{lbl ? 'Jenis Sponsor' : 'C3'}</div>
            </div>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="grid grid-cols-3 border-b last:border-b-0 border-black h-5">
                <div className="border-r border-black" />
                <div className="border-r border-black" />
                <div />
              </div>
            ))}
          </div>
        </RightDrawerFrame>
      )
    },
    {
      id: 'lofi-humas-talent',
      code: '2-05',
      category: 'HUMAS',
      categoryLabel: '2. Humas',
      title: 'Lo-Fi Lihat Informasi Talent',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri. Area konten: Tabel bergaris (Nama, Angkatan, Rating).',
      hiFiScreenId: 'HUMAS_TALENT_INFO',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="Humas"
          menuItems={HUMAS_MENU}
          activeMenu="Info Talent"
          showLabels={lbl}
        >
          <LineBar label="Direktori Talent Internal" thick width="w-1/2" showLabel={lbl} />
          <div className="border-2 border-black">
            <div className="grid grid-cols-3 border-b-2 border-black bg-neutral-200 font-mono text-[7px] font-bold">
              <div className="p-1 border-r border-black">{lbl ? 'Nama' : 'C1'}</div>
              <div className="p-1 border-r border-black text-center">{lbl ? 'Angkatan' : 'C2'}</div>
              <div className="p-1 text-center">{lbl ? 'Rating' : 'C3'}</div>
            </div>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="grid grid-cols-3 border-b last:border-b-0 border-black h-5 items-center font-mono text-[7px]">
                <div className="border-r border-black h-full" />
                <div className="border-r border-black h-full flex items-center justify-center text-neutral-500">
                  {lbl ? '2024' : ''}
                </div>
                <div className="text-center">{lbl ? '★ 4.9' : ''}</div>
              </div>
            ))}
          </div>
        </RightDrawerFrame>
      )
    },
    {
      id: 'lofi-humas-modal-sponsor',
      code: '2-04M',
      category: 'HUMAS',
      categoryLabel: '2. Humas',
      title: 'Lo-Fi Modal Tambah Sponsor',
      layoutType: 'Modal Tengah • Form Input',
      isModal: true,
      description: 'Modal form input yang muncul saat tombol "Tambah Sponsor" diklik: 3 kotak input (Nama Perusahaan, Kontak, Jenis Sponsorship) + 2 tombol (Batal & Simpan).',
      hiFiScreenId: 'HUMAS_SPONSORS',
      render: (lbl) => (
        <ModalOverlayFrame modalTitle="TAMBAH / EDIT SPONSOR" showLabels={lbl}>
          <div className="space-y-1.5">
            <InputBox label="1. Nama Perusahaan" showLabel={lbl} />
            <InputBox label="2. Kontak / PIC & Telp" showLabel={lbl} />
            <InputBox label="3. Jenis Sponsorship" showLabel={lbl} />
            <InputBox label="4. Nominal / Keterangan" showLabel={lbl} />
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <BtnBox label="BATAL" className="w-16" showLabel={lbl} />
            <BtnBox label="SIMPAN" solid className="w-20" showLabel={lbl} />
          </div>
        </ModalOverlayFrame>
      )
    },
    {
      id: 'lofi-modal-detail-talent',
      code: '2-05M',
      category: 'HUMAS',
      categoryLabel: '2. Humas & SDM',
      title: 'Lo-Fi Modal Detail Talent (Humas & SDM)',
      layoutType: 'Modal Tengah • Overlay',
      isModal: true,
      description: 'Kotak persegi di tengah layar. Isi: 1 kotak persegi besar (Foto Profil), 4 baris garis panjang (Bio/Keahlian), dan 3 kotak kecil sejajar (File Portofolio).',
      hiFiScreenId: 'HUMAS_TALENT_INFO',
      render: (lbl) => (
        <ModalOverlayFrame modalTitle="DETAIL PROFIL TALENT" showLabels={lbl}>
          {/* 1 kotak persegi besar (Foto Profil) */}
          <CrossBox label="FOTO PROFIL TALENT" className="h-20 w-24 mx-auto" showLabel={lbl} />
          {/* 4 baris garis panjang (Bio/Keahlian) */}
          <div className="space-y-1.5 pt-1">
            <LineBar label="1. Nama & Angkatan" thick showLabel={lbl} />
            <LineBar label="2. Bio Singkat" showLabel={lbl} />
            <LineBar label="3. Keahlian / Spesialisasi" showLabel={lbl} />
            <LineBar label="4. Rating & Statistik Tugas" showLabel={lbl} />
          </div>
          {/* 3 kotak kecil sejajar (File Portofolio) */}
          <div className="space-y-1 pt-1">
            {lbl && (
              <span className="font-mono text-[7px] font-bold uppercase text-neutral-600 block">
                FILE PORTOFOLIO
              </span>
            )}
            <div className="grid grid-cols-3 gap-1.5">
              <CrossBox label="FOTO" className="h-11" showLabel={lbl} />
              <CrossBox label="VIDEO" className="h-11" showLabel={lbl} />
              <CrossBox label="SERTIF." className="h-11" showLabel={lbl} />
            </div>
          </div>
        </ModalOverlayFrame>
      )
    },

    // ========================================================================
    // 3. HALAMAN SISI SDM / DIKLAT (DRAWER KIRI)
    // ========================================================================
    {
      id: 'lofi-sdm-dashboard',
      code: '3-01',
      category: 'SDM',
      categoryLabel: '3. SDM / Diklat',
      title: 'Lo-Fi Dashboard SDM',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri. Area konten: 3 kotak persegi sejajar (Statistik) dan 1 tabel bergaris (Kegiatan butuh Plotting).',
      hiFiScreenId: 'SDM_DASHBOARD',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="SDM / Diklat"
          menuItems={SDM_MENU}
          activeMenu="Dashboard"
          showLabels={lbl}
        >
          <div className="grid grid-cols-3 gap-2">
            {['Talent Aktif', 'Tugas Berjalan', 'Laporan Masuk'].map((t) => (
              <div key={t} className="border-2 border-black h-16 p-1.5 flex flex-col items-center justify-center text-center">
                <span className="font-mono text-xs font-black">00</span>
                {lbl && <span className="font-mono text-[6.5px] uppercase leading-tight">{t}</span>}
              </div>
            ))}
          </div>
          <div className="border-2 border-black">
            <div className="border-b-2 border-black bg-neutral-200 px-1.5 py-1 font-mono text-[7px] font-bold">
              {lbl ? 'TABEL: KEGIATAN BUTUH PLOTTING' : 'TABLE HEADER'}
            </div>
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="grid grid-cols-3 border-b last:border-b-0 border-black h-5">
                <div className="border-r border-black" />
                <div className="border-r border-black" />
                <div />
              </div>
            ))}
          </div>
        </RightDrawerFrame>
      )
    },
    {
      id: 'lofi-sdm-users',
      code: '3-02',
      category: 'SDM',
      categoryLabel: '3. SDM / Diklat',
      title: 'Lo-Fi Manajemen User',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri. Area konten: 1 tombol di kanan atas, 1 tabel bergaris (Nama, Email, Role).',
      hiFiScreenId: 'SDM_USER_MANAGEMENT',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="SDM / Diklat"
          menuItems={SDM_MENU}
          activeMenu="Manaj. User"
          showLabels={lbl}
        >
          <div className="flex items-center justify-between gap-2">
            <LineBar thick width="w-2/5" showLabel={false} />
            <BtnBox label="+ TAMBAH USER" solid className="h-6 text-[7.5px]" showLabel={lbl} />
          </div>
          <div className="border-2 border-black">
            <div className="grid grid-cols-3 border-b-2 border-black bg-neutral-200 font-mono text-[7px] font-bold">
              <div className="p-1 border-r border-black">{lbl ? 'Nama' : 'C1'}</div>
              <div className="p-1 border-r border-black">{lbl ? 'Email' : 'C2'}</div>
              <div className="p-1 text-center">{lbl ? 'Role' : 'C3'}</div>
            </div>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="grid grid-cols-3 border-b last:border-b-0 border-black h-5">
                <div className="border-r border-black" />
                <div className="border-r border-black" />
                <div className="flex items-center justify-center">
                  <span className="w-8 h-2 border border-black inline-block" />
                </div>
              </div>
            ))}
          </div>
        </RightDrawerFrame>
      )
    },
    {
      id: 'lofi-sdm-modal-user',
      code: '3-02M',
      category: 'SDM',
      categoryLabel: '3. SDM / Diklat',
      title: 'Lo-Fi Modal Tambah User',
      layoutType: 'Modal Tengah • Form Input',
      isModal: true,
      description: 'Modal form input saat tombol "Tambah User" diklik: input Nama, Username, Email, dropdown Role (Humas/SDM/Talent/Bendahara/External), Status, dan tombol Simpan.',
      hiFiScreenId: 'SDM_USER_MANAGEMENT',
      render: (lbl) => (
        <ModalOverlayFrame modalTitle="TAMBAH / EDIT USER" showLabels={lbl}>
          <div className="space-y-1.5">
            <InputBox label="1. Nama Lengkap" showLabel={lbl} />
            <InputBox label="2. Username" showLabel={lbl} />
            <InputBox label="3. Email" showLabel={lbl} />
            <div className="grid grid-cols-2 gap-1.5">
              <InputBox label="Role ▼" showLabel={lbl} />
              <InputBox label="Status ▼" showLabel={lbl} />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-1">
            <BtnBox label="BATAL" className="w-16" showLabel={lbl} />
            <BtnBox label="SIMPAN" solid className="w-20" showLabel={lbl} />
          </div>
        </ModalOverlayFrame>
      )
    },
    {
      id: 'lofi-sdm-status-talent',
      code: '3-03',
      category: 'SDM',
      categoryLabel: '3. SDM / Diklat',
      title: 'Lo-Fi Kelola Status Talent',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri. Area konten: Tabel bergaris dengan 1 kolom berisi kotak kecil persegi panjang (mewakili toggle switch).',
      hiFiScreenId: 'SDM_TALENT_LIST',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="SDM / Diklat"
          menuItems={SDM_MENU}
          activeMenu="Status Talent"
          showLabels={lbl}
        >
          <LineBar label="Daftar Talent & Toggle Status" thick width="w-1/2" showLabel={lbl} />
          <div className="border-2 border-black">
            <div className="grid grid-cols-4 border-b-2 border-black bg-neutral-200 font-mono text-[7px] font-bold">
              <div className="p-1 border-r border-black">{lbl ? 'Talent' : 'C1'}</div>
              <div className="p-1 border-r border-black text-center">{lbl ? 'Aktif 30h' : 'C2'}</div>
              <div className="p-1 border-r border-black text-center">{lbl ? 'Honor 30h' : 'C3'}</div>
              <div className="p-1 text-center">{lbl ? 'Toggle' : 'SW'}</div>
            </div>
            {Array.from({ length: 5 }).map((_, i) => {
              const on = i % 2 === 0;
              return (
                <div key={i} className="grid grid-cols-4 border-b last:border-b-0 border-black h-6 items-center">
                  <div className="border-r border-black h-full" />
                  <div className="border-r border-black h-full" />
                  <div className="border-r border-black h-full" />
                  <div className="flex items-center justify-center">
                    <div
                      className={`w-7 h-3 border border-black p-0.5 flex items-center ${
                        on ? 'justify-end bg-neutral-800' : 'justify-start bg-white'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 border border-black inline-block ${
                          on ? 'bg-white' : 'bg-black'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </RightDrawerFrame>
      )
    },
    {
      id: 'lofi-sdm-plotting',
      code: '3-04',
      category: 'SDM',
      categoryLabel: '3. SDM / Diklat',
      title: 'Lo-Fi Plotting Talent',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri. Area konten: 1 kotak persegi panjang di atas (Info Kegiatan) dan 1 tabel di bawahnya. Di kolom paling kiri tabel, ada 10 kotak kecil (mewakili Checkbox), lalu ada tombol besar di kanan bawah.',
      hiFiScreenId: 'SDM_PENUGASAN_MGMT',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="SDM / Diklat"
          menuItems={SDM_MENU}
          activeMenu="Plotting"
          showLabels={lbl}
        >
          {/* 1 kotak persegi panjang di atas: Info Kegiatan */}
          <div className="border-2 border-black p-2 bg-neutral-50 space-y-1">
            <span className="font-mono text-[7.5px] font-bold uppercase block">
              {lbl ? 'INFO DETAIL KEGIATAN' : 'INFO BOX'}
            </span>
            <LineBar width="w-3/4" showLabel={false} />
          </div>
          {/* Tabel dengan 10 kotak kecil Checkbox di kolom paling kiri */}
          <div className="border-2 border-black">
            <div className="grid grid-cols-12 border-b-2 border-black bg-neutral-200 font-mono text-[6.5px] font-bold">
              <div className="col-span-2 p-0.5 border-r border-black text-center">[✓]</div>
              <div className="col-span-5 p-0.5 border-r border-black">{lbl ? 'Nama Talent' : 'C1'}</div>
              <div className="col-span-3 p-0.5 border-r border-black">{lbl ? 'Angkatan' : 'C2'}</div>
              <div className="col-span-2 p-0.5 text-center">{lbl ? 'Rate' : 'C3'}</div>
            </div>
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="grid grid-cols-12 border-b last:border-b-0 border-black h-3 items-center">
                <div className="col-span-2 border-r border-black h-full flex items-center justify-center">
                  <span
                    className={`w-2 h-2 border border-black inline-block ${
                      i < 3 ? 'bg-black' : 'bg-white'
                    }`}
                  />
                </div>
                <div className="col-span-5 border-r border-black h-full" />
                <div className="col-span-3 border-r border-black h-full" />
                <div className="col-span-2 h-full" />
              </div>
            ))}
          </div>
          {/* Tombol besar di kanan bawah */}
          <div className="flex justify-end">
            <BtnBox label="SIMPAN PENUGASAN" solid className="h-7 px-3 text-[8px]" showLabel={lbl} />
          </div>
        </RightDrawerFrame>
      )
    },
    {
      id: 'lofi-sdm-validasi-laporan',
      code: '3-05',
      category: 'SDM',
      categoryLabel: '3. SDM / Diklat',
      title: 'Lo-Fi Validasi Laporan',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri. Area konten: Tabel bergaris dengan kolom tombol "Lihat Detail".',
      hiFiScreenId: 'SDM_VALIDATION_MGMT',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="SDM / Diklat"
          menuItems={SDM_MENU}
          activeMenu="Val. Laporan"
          showLabels={lbl}
        >
          <LineBar label="Daftar Laporan Kegiatan Talent" thick width="w-3/5" showLabel={lbl} />
          <div className="border-2 border-black">
            <div className="grid grid-cols-12 border-b-2 border-black bg-neutral-200 font-mono text-[7px] font-bold">
              <div className="col-span-4 p-1 border-r border-black">{lbl ? 'Talent' : 'C1'}</div>
              <div className="col-span-4 p-1 border-r border-black">{lbl ? 'Kegiatan' : 'C2'}</div>
              <div className="col-span-4 p-1 text-center">{lbl ? 'Aksi' : 'BTN'}</div>
            </div>
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="grid grid-cols-12 border-b last:border-b-0 border-black h-6 items-center">
                <div className="col-span-4 border-r border-black h-full" />
                <div className="col-span-4 border-r border-black h-full" />
                <div className="col-span-4 flex items-center justify-center px-1">
                  <span className="border border-black px-1.5 py-0.5 font-mono text-[6px] font-bold bg-white truncate">
                    {lbl ? 'Lihat Detail' : 'BTN'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </RightDrawerFrame>
      )
    },
    {
      id: 'lofi-sdm-modal-laporan',
      code: '3-05M',
      category: 'SDM',
      categoryLabel: '3. SDM / Diklat',
      title: 'Lo-Fi Modal Detail Laporan (Krusial)',
      layoutType: 'Modal Tengah • Overlay',
      isModal: true,
      description: 'Kotak persegi di tengah. Isi: 1 kotak persegi besar (Area Foto), 3 baris garis panjang (Deskripsi), dan 2 kotak tombol di bawah (Setujui / Tolak).',
      hiFiScreenId: 'SDM_VALIDATION_MGMT',
      render: (lbl) => (
        <ModalOverlayFrame modalTitle="MODAL DETAIL LAPORAN" showLabels={lbl}>
          <CrossBox label="AREA FOTO BUKTI KEHADIRAN" className="h-24 w-full" showLabel={lbl} />
          <div className="space-y-1.5 pt-1">
            <LineBar label="Deskripsi baris 1" showLabel={lbl} />
            <LineBar showLabel={false} />
            <LineBar width="w-4/5" showLabel={false} />
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <BtnBox label="SETUJUI" solid className="h-7" showLabel={lbl} />
            <BtnBox label="TOLAK" className="h-7" showLabel={lbl} />
          </div>
        </ModalOverlayFrame>
      )
    },

    // ========================================================================
    // 4. HALAMAN SISI TALENT (DRAWER KIRI)
    // ========================================================================
    {
      id: 'lofi-talent-dashboard',
      code: '4-01',
      category: 'TALENT',
      categoryLabel: '4. Talent',
      title: 'Lo-Fi Dashboard Talent',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri. Area konten: 3 kotak persegi sejajar (Statistik) dan 1 tabel/list di bawahnya (Agenda terdekat).',
      hiFiScreenId: 'TALENT_DASHBOARD',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="Talent"
          menuItems={TALENT_MENU}
          activeMenu="Dashboard"
          showLabels={lbl}
        >
          <div className="grid grid-cols-3 gap-2">
            {['Tugas Aktif', 'Rating', 'Total Honor'].map((t) => (
              <div key={t} className="border-2 border-black h-16 p-1.5 flex flex-col items-center justify-center text-center">
                <span className="font-mono text-xs font-black">00</span>
                {lbl && <span className="font-mono text-[6.5px] uppercase leading-tight">{t}</span>}
              </div>
            ))}
          </div>
          <div className="border-2 border-black divide-y divide-black">
            <div className="bg-neutral-200 px-2 py-1 font-mono text-[7px] font-bold">
              {lbl ? 'LIST AGENDA TERDEKAT' : 'LIST'}
            </div>
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="px-2 py-1.5 flex items-center justify-between gap-2">
                <span className="h-1.5 bg-neutral-700 w-3/5 inline-block" />
                <span className="h-2 border border-black w-1/4 inline-block" />
              </div>
            ))}
          </div>
        </RightDrawerFrame>
      )
    },
    {
      id: 'lofi-talent-assignments',
      code: '4-02',
      category: 'TALENT',
      categoryLabel: '4. Talent',
      title: 'Lo-Fi Penugasan Saya',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri. Area konten: Tabel bergaris (Kegiatan, Tanggal, Status).',
      hiFiScreenId: 'TALENT_ASSIGNMENTS',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="Talent"
          menuItems={TALENT_MENU}
          activeMenu="Penugasan"
          showLabels={lbl}
        >
          <LineBar label="Daftar Penugasan Saya" thick width="w-1/2" showLabel={lbl} />
          <div className="border-2 border-black">
            <div className="grid grid-cols-3 border-b-2 border-black bg-neutral-200 font-mono text-[7px] font-bold">
              <div className="p-1 border-r border-black">{lbl ? 'Kegiatan' : 'C1'}</div>
              <div className="p-1 border-r border-black text-center">{lbl ? 'Tanggal' : 'C2'}</div>
              <div className="p-1 text-center">{lbl ? 'Status' : 'C3'}</div>
            </div>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="grid grid-cols-3 border-b last:border-b-0 border-black h-5 items-center">
                <div className="border-r border-black h-full" />
                <div className="border-r border-black h-full" />
                <div className="flex items-center justify-center">
                  <span className="w-10 h-2 border border-black inline-block" />
                </div>
              </div>
            ))}
          </div>
        </RightDrawerFrame>
      )
    },
    {
      id: 'lofi-talent-detail',
      code: '4-03',
      category: 'TALENT',
      categoryLabel: '4. Talent',
      title: 'Lo-Fi Detail Penugasan',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri. Area konten: 4 baris garis panjang (Info tugas), dan 2 kotak persegi panjang besar sejajar di bawah (Tombol Terima & Tolak).',
      hiFiScreenId: 'TALENT_DETAIL',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="Talent"
          menuItems={TALENT_MENU}
          activeMenu="Penugasan"
          showLabels={lbl}
        >
          <div className="border-2 border-black p-3 space-y-2.5">
            <LineBar label="1. Nama Kegiatan" thick showLabel={lbl} />
            <LineBar label="2. Tanggal & Waktu" showLabel={lbl} />
            <LineBar label="3. Lokasi / Venue" showLabel={lbl} />
            <LineBar label="4. Instruksi & Dresscode" showLabel={lbl} />
          </div>
          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <BtnBox label="TERIMA TUGAS" solid className="h-11 text-[8.5px]" showLabel={lbl} />
            <BtnBox label="TOLAK TUGAS" className="h-11 text-[8.5px]" showLabel={lbl} />
          </div>
        </RightDrawerFrame>
      )
    },
    {
      id: 'lofi-talent-report',
      code: '4-04',
      category: 'TALENT',
      categoryLabel: '4. Talent',
      title: 'Lo-Fi Buat Laporan',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri. Area konten: 1 kotak putus-putus besar (Area Upload Foto), 1 kotak persegi panjang (Deskripsi), dan 1 tombol di bawah.',
      hiFiScreenId: 'TALENT_REPORT_FORM',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="Talent"
          menuItems={TALENT_MENU}
          activeMenu="Penugasan"
          showLabels={lbl}
        >
          <DashedUploadBox label="AREA UPLOAD FOTO BUKTI KEHADIRAN" className="h-24" showLabel={lbl} />
          <InputBox label="Deskripsi Pelaksanaan Kegiatan" tall showLabel={lbl} />
          <BtnBox label="KIRIM LAPORAN" solid className="w-full h-7" showLabel={lbl} />
        </RightDrawerFrame>
      )
    },
    {
      id: 'lofi-talent-history',
      code: '4-05',
      category: 'TALENT',
      categoryLabel: '4. Talent',
      title: 'Lo-Fi Riwayat (Tab)',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri. Area konten: 2 kotak kecil di atas (Tombol Tab Kegiatan / Honor) dan 1 tabel bergaris di bawahnya.',
      hiFiScreenId: 'TALENT_HISTORY',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="Talent"
          menuItems={TALENT_MENU}
          activeMenu="Riwayat"
          showLabels={lbl}
        >
          {/* 2 kotak kecil di atas: Tab Kegiatan / Honor */}
          <div className="flex items-center gap-1.5">
            <BtnBox label="TAB KEGIATAN" solid className="h-6 text-[7.5px]" showLabel={lbl} />
            <BtnBox label="TAB HONOR" className="h-6 text-[7.5px]" showLabel={lbl} />
          </div>
          <div className="border-2 border-black">
            <div className="grid grid-cols-4 border-b-2 border-black bg-neutral-200 font-mono text-[7px] font-bold">
              <div className="p-1 border-r border-black">{lbl ? 'Kegiatan' : 'C1'}</div>
              <div className="p-1 border-r border-black">{lbl ? 'Tanggal' : 'C2'}</div>
              <div className="p-1 border-r border-black">{lbl ? 'Status' : 'C3'}</div>
              <div className="p-1 text-center">{lbl ? 'Aksi' : 'C4'}</div>
            </div>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="grid grid-cols-4 border-b last:border-b-0 border-black h-5">
                <div className="border-r border-black" />
                <div className="border-r border-black" />
                <div className="border-r border-black" />
                <div />
              </div>
            ))}
          </div>
        </RightDrawerFrame>
      )
    },
    {
      id: 'lofi-talent-profile',
      code: '4-06',
      category: 'TALENT',
      categoryLabel: '4. Talent',
      title: 'Lo-Fi Profil & Portofolio',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri. Area konten: 3 kotak input profil, 1 kotak putus-putus (Upload Portofolio), dan 1 tombol simpan.',
      hiFiScreenId: 'TALENT_RATING_PROFILE',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="Talent"
          menuItems={TALENT_MENU}
          activeMenu="Profil"
          showLabels={lbl}
        >
          <div className="space-y-1.5">
            <InputBox label="1. Nama / Spesialisasi" showLabel={lbl} />
            <InputBox label="2. Email / No. Telp" showLabel={lbl} />
            <InputBox label="3. Bio / Keahlian" showLabel={lbl} />
          </div>
          <DashedUploadBox label="UPLOAD PORTOFOLIO (FOTO/VIDEO/SERTIFIKAT)" className="h-16" showLabel={lbl} />
          <div className="flex justify-end">
            <BtnBox label="SIMPAN" solid className="w-24 h-7" showLabel={lbl} />
          </div>
        </RightDrawerFrame>
      )
    },

    // ========================================================================
    // 5. HALAMAN SISI BENDAHARA (DRAWER KIRI)
    // ========================================================================
    {
      id: 'lofi-bendahara-dashboard',
      code: '5-01',
      category: 'BENDAHARA',
      categoryLabel: '5. Bendahara',
      title: 'Lo-Fi Dashboard Bendahara',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri. Area konten: 3 kotak persegi sejajar (Statistik) dan 1 tabel di bawahnya.',
      hiFiScreenId: 'BENDAHARA_DASHBOARD',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="Bendahara"
          menuItems={BENDAHARA_MENU}
          activeMenu="Dashboard"
          showLabels={lbl}
        >
          <div className="grid grid-cols-3 gap-2">
            {['Penerimaan', 'Tagihan Menunggu', 'Sudah Dibayar'].map((t) => (
              <div key={t} className="border-2 border-black h-16 p-1.5 flex flex-col items-center justify-center text-center">
                <span className="font-mono text-xs font-black">Rp</span>
                {lbl && <span className="font-mono text-[6.5px] uppercase leading-tight">{t}</span>}
              </div>
            ))}
          </div>
          <div className="border-2 border-black">
            <div className="grid grid-cols-4 border-b-2 border-black bg-neutral-200 font-mono text-[7px] font-bold">
              <div className="p-1 border-r border-black">{lbl ? 'Talent' : 'C1'}</div>
              <div className="p-1 border-r border-black">{lbl ? 'Kegiatan' : 'C2'}</div>
              <div className="p-1 border-r border-black">{lbl ? 'Nominal' : 'C3'}</div>
              <div className="p-1 text-center">{lbl ? 'Status' : 'C4'}</div>
            </div>
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="grid grid-cols-4 border-b last:border-b-0 border-black h-5">
                <div className="border-r border-black" />
                <div className="border-r border-black" />
                <div className="border-r border-black" />
                <div />
              </div>
            ))}
          </div>
        </RightDrawerFrame>
      )
    },
    {
      id: 'lofi-bendahara-payments',
      code: '5-02',
      category: 'BENDAHARA',
      categoryLabel: '5. Bendahara',
      title: 'Lo-Fi Kelola Pembayaran',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri. Area konten: Tabel bergaris dengan tombol "Proses" di setiap baris.',
      hiFiScreenId: 'BENDAHARA_PAYMENT_LIST',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="Bendahara"
          menuItems={BENDAHARA_MENU}
          activeMenu="Pembayaran"
          showLabels={lbl}
        >
          <LineBar label="Daftar Tagihan Honor Tervalidasi SDM" thick width="w-3/5" showLabel={lbl} />
          <div className="border-2 border-black">
            <div className="grid grid-cols-12 border-b-2 border-black bg-neutral-200 font-mono text-[7px] font-bold">
              <div className="col-span-4 p-1 border-r border-black">{lbl ? 'Nama Talent' : 'C1'}</div>
              <div className="col-span-3 p-1 border-r border-black">{lbl ? 'Fee Kotor' : 'C2'}</div>
              <div className="col-span-2 p-1 border-r border-black">{lbl ? 'Status' : 'C3'}</div>
              <div className="col-span-3 p-1 text-center">{lbl ? 'Aksi' : 'BTN'}</div>
            </div>
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="grid grid-cols-12 border-b last:border-b-0 border-black h-6 items-center">
                <div className="col-span-4 border-r border-black h-full" />
                <div className="col-span-3 border-r border-black h-full" />
                <div className="col-span-2 border-r border-black h-full" />
                <div className="col-span-3 flex items-center justify-center px-1">
                  <span className="border border-black bg-black text-white px-1.5 py-0.5 font-mono text-[6px] font-bold">
                    {lbl ? 'Proses' : 'BTN'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </RightDrawerFrame>
      )
    },
    {
      id: 'lofi-bendahara-modal-payment',
      code: '5-02M',
      category: 'BENDAHARA',
      categoryLabel: '5. Bendahara',
      title: 'Lo-Fi Modal Pembayaran (Krusial)',
      layoutType: 'Modal Tengah • Overlay',
      isModal: true,
      description: 'Kotak persegi di tengah. Isi: 3 baris garis (Rincian Fee & Honor), 1 kotak putus-putus (Upload Bukti), dan 1 tombol "Verifikasi".',
      hiFiScreenId: 'BENDAHARA_PAYMENT_LIST',
      render: (lbl) => (
        <ModalOverlayFrame modalTitle="MODAL PROSES PEMBAYARAN" showLabels={lbl}>
          <div className="border border-black p-2 bg-neutral-50 space-y-1.5">
            <LineBar label="1. Fee Kotor" showLabel={lbl} />
            <LineBar label="2. Potongan 10%" showLabel={lbl} />
            <LineBar label="3. Honor Bersih" thick showLabel={lbl} />
          </div>
          <DashedUploadBox label="UPLOAD BUKTI TRANSFER" className="h-16" showLabel={lbl} />
          <BtnBox label="VERIFIKASI" solid className="w-full h-7" showLabel={lbl} />
        </ModalOverlayFrame>
      )
    },
    {
      id: 'lofi-bendahara-history',
      code: '5-03',
      category: 'BENDAHARA',
      categoryLabel: '5. Bendahara',
      title: 'Lo-Fi Riwayat Pembayaran',
      layoutType: 'Auth • Drawer Kiri',
      description: 'Kotak Drawer di kiri (mengikuti Hi-Fi). Area konten: Tabel bergaris dengan kolom (Nama Talent, Tanggal, Nominal, Status Lunas).',
      hiFiScreenId: 'BENDAHARA_PAYMENT_LIST',
      render: (lbl) => (
        <RightDrawerFrame
          roleTitle="Bendahara"
          menuItems={BENDAHARA_MENU}
          activeMenu="Riwayat Bayar"
          showLabels={lbl}
        >
          <LineBar label="Riwayat Pembayaran Honor (Lunas)" thick width="w-3/5" showLabel={lbl} />
          <div className="border-2 border-black">
            <div className="grid grid-cols-12 border-b-2 border-black bg-neutral-200 font-mono text-[7px] font-bold">
              <div className="col-span-4 p-1 border-r border-black">{lbl ? 'Nama Talent' : 'C1'}</div>
              <div className="col-span-3 p-1 border-r border-black text-center">{lbl ? 'Tanggal' : 'C2'}</div>
              <div className="col-span-3 p-1 border-r border-black text-right">{lbl ? 'Nominal' : 'C3'}</div>
              <div className="col-span-2 p-1 text-center">{lbl ? 'Status' : 'C4'}</div>
            </div>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="grid grid-cols-12 border-b last:border-b-0 border-black h-5 items-center font-mono text-[6.5px]">
                <div className="col-span-4 border-r border-black h-full" />
                <div className="col-span-3 border-r border-black h-full" />
                <div className="col-span-3 border-r border-black h-full px-1 flex items-center justify-end text-neutral-500">
                  {lbl ? 'Rp —' : ''}
                </div>
                <div className="col-span-2 flex items-center justify-center px-0.5">
                  <span className="border border-black bg-black text-white px-1 text-[5.5px] font-bold">
                    {lbl ? 'LUNAS' : '✓'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </RightDrawerFrame>
      )
    }
  ];

  const categories: { key: CategoryKey; label: string; count: number }[] = [
    { key: 'ALL', label: 'Semua', count: items.length },
    { key: 'AUTH', label: 'Auth & Profil', count: items.filter((i) => i.category === 'AUTH').length },
    { key: 'GUEST', label: '1A. Publik', count: items.filter((i) => i.category === 'GUEST').length },
    { key: 'EXTERNAL', label: '1B. External', count: items.filter((i) => i.category === 'EXTERNAL').length },
    { key: 'HUMAS', label: '2. Humas', count: items.filter((i) => i.category === 'HUMAS').length },
    { key: 'SDM', label: '3. SDM / Diklat', count: items.filter((i) => i.category === 'SDM').length },
    { key: 'TALENT', label: '4. Talent', count: items.filter((i) => i.category === 'TALENT').length },
    { key: 'BENDAHARA', label: '5. Bendahara', count: items.filter((i) => i.category === 'BENDAHARA').length }
  ];

  const visibleItems =
    activeCategory === 'ALL' ? items : items.filter((i) => i.category === activeCategory);

  return (
    <div className="min-h-screen bg-white text-black font-sans p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-6">
      {/* HEADER */}
      <div className="border-b-2 border-black pb-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="border-2 border-black px-2 py-0.5 font-mono text-[10px] font-bold uppercase bg-black text-white">
              LOW-FIDELITY WIREFRAME
            </span>
            <span className="border border-black px-2 py-0.5 font-mono text-[10px] font-bold">
              {items.length} LAYAR &amp; MODAL KRUSIAL
            </span>
            <span className="font-mono text-[10px] text-neutral-600">
              Mode Monokrom B/W • Siap Referensi Figma
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black font-mono tracking-tight uppercase">
            Katalog Wireframe Low-Fidelity (Lo-Fi)
          </h1>
          <p className="text-xs sm:text-sm text-neutral-700 mt-1 max-w-3xl leading-relaxed">
            Seluruh tata letak hitam-putih untuk halaman Autentikasi &amp; Profil, Publik (Navbar Atas), External, Humas, SDM/Diklat, Talent, dan Bendahara (Drawer Kiri), beserta 3 Modal Krusial.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowLabels(!showLabels)}
            className={`font-mono text-[11px] font-bold px-3 py-2 border-2 border-black cursor-pointer transition-colors flex items-center gap-1.5 ${
              showLabels ? 'bg-black text-white' : 'bg-white text-black hover:bg-neutral-100'
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            {showLabels ? 'Label: ON' : 'Label: OFF'}
          </button>

          <button
            type="button"
            onClick={() => setColumns(columns === 2 ? 1 : 2)}
            className="font-mono text-[11px] font-bold px-3 py-2 border-2 border-black bg-white hover:bg-neutral-100 text-black cursor-pointer transition-colors hidden md:flex items-center gap-1.5"
            title="Ubah tampilan 1 kolom / 2 kolom"
          >
            {columns === 2 ? <Square className="w-3.5 h-3.5" /> : <Columns className="w-3.5 h-3.5" />}
            {columns === 2 ? '1 Kolom' : '2 Kolom'}
          </button>

          <button
            type="button"
            onClick={onBackToApp}
            className="font-mono text-[11px] font-bold px-3.5 py-2 border-2 border-black bg-white hover:bg-black hover:text-white text-black transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Kembali ke Aplikasi
          </button>
        </div>
      </div>

      {/* CATEGORY FILTER TABS */}
      <div className="flex flex-wrap gap-1.5 border-b border-black pb-3">
        {categories.map((cat) => {
          const isAct = activeCategory === cat.key;
          return (
            <button
              key={cat.key}
              type="button"
              onClick={() => setActiveCategory(cat.key)}
              className={`font-mono text-[11px] font-bold px-2.5 py-1.5 border-2 border-black cursor-pointer transition-colors flex items-center gap-1.5 ${
                isAct ? 'bg-black text-white' : 'bg-white text-black hover:bg-neutral-100'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`text-[9px] px-1 border ${
                  isAct ? 'border-white text-white' : 'border-black text-black'
                }`}
              >
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* WIREFRAME GRID */}
      <div
        className={`grid gap-6 ${
          columns === 1 ? 'grid-cols-1 max-w-4xl mx-auto' : 'grid-cols-1 lg:grid-cols-2'
        }`}
      >
        {visibleItems.map((item) => (
          <article
            key={item.id}
            className="border-2 border-black bg-white flex flex-col justify-between shadow-[4px_4px_0px_0px_#000]"
          >
            {/* Card Header */}
            <div className="border-b-2 border-black px-4 py-3 bg-neutral-50 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 mb-1">
                  <span className="font-mono text-[9px] font-black px-1.5 py-0.5 border border-black bg-black text-white">
                    {item.code}
                  </span>
                  <span className="font-mono text-[9px] font-bold uppercase text-neutral-600">
                    {item.categoryLabel}
                  </span>
                  {item.isModal && (
                    <span className="font-mono text-[8px] font-black uppercase px-1.5 py-0.5 border border-black border-dashed bg-white">
                      MODAL KRUSIAL
                    </span>
                  )}
                </div>
                <h2 className="font-mono text-sm font-black uppercase text-black leading-snug">
                  {item.title}
                </h2>
                <p className="font-mono text-[10px] text-neutral-600 mt-0.5">{item.layoutType}</p>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setZoomedItem(item)}
                  className="p-1.5 border border-black bg-white hover:bg-black hover:text-white cursor-pointer transition-colors"
                  title="Perbesar Wireframe"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
                {onNavigateToScreen && item.hiFiScreenId && (
                  <button
                    type="button"
                    onClick={() => onNavigateToScreen(item.hiFiScreenId!)}
                    className="px-2 py-1.5 border border-black bg-white hover:bg-black hover:text-white font-mono text-[9px] font-bold uppercase cursor-pointer transition-colors flex items-center gap-1"
                    title="Buka versi Hi-Fi"
                  >
                    Hi-Fi <ExternalLink className="w-2.5 h-2.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Wireframe Canvas */}
            <div className="p-4 bg-white flex-1">{item.render(showLabels)}</div>

            {/* Card Footer Spec Description */}
            <div className="border-t border-black px-4 py-2.5 bg-neutral-50">
              <p className="font-mono text-[10px] text-neutral-700 leading-relaxed">
                <strong className="text-black">Spesifikasi:</strong> {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* FULLSCREEN ZOOM MODAL */}
      {zoomedItem && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setZoomedItem(null)}
        >
          <div
            className="bg-white border-2 border-black max-w-4xl w-full shadow-[8px_8px_0px_0px_#000] my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="border-b-2 border-black px-5 py-3.5 bg-neutral-50 flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-mono text-[10px] font-black px-1.5 py-0.5 bg-black text-white">
                    {zoomedItem.code}
                  </span>
                  <span className="font-mono text-[10px] uppercase text-neutral-600">
                    {zoomedItem.categoryLabel} &bull; {zoomedItem.layoutType}
                  </span>
                </div>
                <h3 className="font-mono text-base font-black uppercase text-black">
                  {zoomedItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {onNavigateToScreen && zoomedItem.hiFiScreenId && (
                  <button
                    type="button"
                    onClick={() => {
                      const target = zoomedItem.hiFiScreenId!;
                      setZoomedItem(null);
                      onNavigateToScreen(target);
                    }}
                    className="px-3 py-1.5 border-2 border-black bg-white hover:bg-black hover:text-white font-mono text-[10px] font-bold uppercase cursor-pointer transition-colors flex items-center gap-1"
                  >
                    Buka Halaman Hi-Fi <ExternalLink className="w-3 h-3" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setZoomedItem(null)}
                  className="p-1.5 border-2 border-black bg-white hover:bg-black hover:text-white cursor-pointer transition-colors"
                  title="Tutup"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-6 bg-white">{zoomedItem.render(showLabels)}</div>

            <div className="border-t-2 border-black px-5 py-3 bg-neutral-50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="font-mono text-xs text-neutral-700">
                <strong className="text-black">Spesifikasi:</strong> {zoomedItem.description}
              </p>
              <button
                type="button"
                onClick={() => setZoomedItem(null)}
                className="px-4 py-1.5 border-2 border-black bg-black text-white font-mono text-[10px] font-bold uppercase cursor-pointer self-end sm:self-auto"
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
