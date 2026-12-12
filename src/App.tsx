import React, { useState } from 'react';
import { 
  INITIAL_USERS, 
  INITIAL_CLIENTS, 
  INITIAL_SPONSORS, 
  INITIAL_PENGAJUAN_PENUGASAN,
  INITIAL_KEGIATAN, 
  INITIAL_PENUGASAN, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_CONTACTS 
} from './data';
import { 
  User, 
  Client, 
  Sponsor, 
  PengajuanPenugasan,
  Kegiatan, 
  Penugasan, 
  Notification, 
  ContactMessage, 
  Role 
} from './types';

// Screen Components
import { GuestScreens } from './components/GuestScreens';
import { 
  HumasDashboard, 
  HumasClients, 
  HumasSponsors, 
  HumasPengajuanPenugasan, 
  HumasTalentInfo 
} from './components/HumasScreens';
import { 
  SdmDashboard, 
  SdmUserManagement, 
  SdmTalentList, 
  SdmPenugasanManagement, 
  SdmReportValidation 
} from './components/SdmScreens';
import { 
  TalentDashboard, 
  TalentAssignments, 
  TalentDetail, 
  TalentReportForm, 
  TalentHistory, 
  TalentRatingAndProfile 
} from './components/TalentScreens';
import { BendaharaDashboard, BendaharaPaymentList } from './components/BendaharaScreens';
import { KetuaUmumScreen } from './components/KetuaUmumScreen';
import LofiLayoutGuideScreen from './components/LofiLayoutGuideScreen';
import { 
  ExternalDashboard, 
  ExternalAjukanKegiatan, 
  ExternalStatusPengajuan 
} from './components/ExternalScreens';
import { LoginScreen, RegisterExternalScreen, ProfileScreen, NotificationScreen } from './components/CommonScreens';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { LogoutConfirmModal } from './components/LogoutConfirmModal';

// Icons
import { 
  Home, 
  Users, 
  Mail, 
  Building2, 
  Handshake, 
  Calendar, 
  ShieldCheck, 
  FileText, 
  History, 
  Star, 
  CreditCard, 
  Award, 
  ChevronRight, 
  ChevronLeft, 
  ChevronDown,
  Menu, 
  X, 
  RotateCcw, 
  Bell, 
  Sparkles,
  Layers,
  Compass,
  CheckCircle2,
  Lock,
  LogOut,
  ExternalLink,
  UserCheck,
  User as UserIcon,
  LayoutDashboard,
  PlusCircle,
  ClipboardList,
  PanelLeftClose,
  PanelLeftOpen,
  UserPlus
} from 'lucide-react';

export default function App() {
  // ============================================================================
  // DATABASE STATE HUB
  // ============================================================================
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [clients, setClients] = useState<Client[]>(INITIAL_CLIENTS);
  const [sponsors, setSponsors] = useState<Sponsor[]>(INITIAL_SPONSORS);
  const [pengajuanList, setPengajuanList] = useState<PengajuanPenugasan[]>(INITIAL_PENGAJUAN_PENUGASAN);
  const [kegiatanList, setKegiatanList] = useState<Kegiatan[]>(INITIAL_KEGIATAN);
  const [penugasanList, setPenugasanList] = useState<Penugasan[]>(INITIAL_PENUGASAN);
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [contacts, setContacts] = useState<ContactMessage[]>(INITIAL_CONTACTS);

  // ============================================================================
  // DUAL NAVIGATION & ACTIVE ACTOR STATE
  // Roles: 'Guest' | 'Humas' | 'SDM' | 'Talent' | 'Bendahara' | 'Ketua Umum'
  // ============================================================================
  const [currentRole, setCurrentRole] = useState<Role>('Guest');
  const [loggedInUserId, setLoggedInUserId] = useState<string | null>(null);
  const [currentScreen, setCurrentScreen] = useState<string>('GUEST_HOME');
  const [selectedPenugasanId, setSelectedPenugasanId] = useState<string>('p1');
  const [selectedGuestTalentId, setSelectedGuestTalentId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);

  // Floating Prototype Dropdown state & Profile Dropdown state
  const [isPrototypeDropdownOpen, setIsPrototypeDropdownOpen] = useState<boolean>(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState<boolean>(false);
  const [logoutMessage, setLogoutMessage] = useState<string>('');
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState<boolean>(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState<boolean>(false);
  const [showResetSuccessToast, setShowResetSuccessToast] = useState<boolean>(false);

  // Active Personas & Notifications
  const currentActiveUser =
    (loggedInUserId ? users.find(u => u.id === loggedInUserId && u.peran === currentRole) : undefined) ||
    users.find(u => u.peran === currentRole) ||
    users[0];
  const currentTalent =
    (currentRole === 'Talent' && loggedInUserId ? users.find(u => u.id === loggedInUserId) : undefined) ||
    users.find(u => u.id === 'u4') ||
    users.find(u => u.peran === 'Talent') ||
    users[0];
  const currentExternalUser =
    (currentRole === 'External' && loggedInUserId ? users.find(u => u.id === loggedInUserId) : undefined) ||
    users.find(u => u.peran === 'External') ||
    users[0];
  const ketumUser = users.find(u => u.peran === 'Ketua Umum') || users[0];

  const unreadNotificationsCount = notifications.filter(
    n => (n.penerimaRole === currentRole || n.penerimaRole === 'SDM') && !n.dibaca
  ).length;

  // Helper to switch role & screen together
  const jumpToScreen = (role: Role, screenId: string) => {
    if (role !== currentRole) {
      setLoggedInUserId(null);
    }
    setCurrentRole(role);
    setCurrentScreen(screenId);
    setIsPrototypeDropdownOpen(false);
    setIsProfileDropdownOpen(false);
  };

  const getDefaultScreenForRole = (role: Role): string => {
    switch (role) {
      case 'External': return 'EXTERNAL_DASHBOARD';
      case 'Humas': return 'HUMAS_DASHBOARD';
      case 'SDM': return 'SDM_DASHBOARD';
      case 'Talent': return 'TALENT_DASHBOARD';
      case 'Bendahara': return 'BENDAHARA_DASHBOARD';
      case 'Ketua Umum': return 'KETUM_MONITORING';
      default: return 'GUEST_HOME';
    }
  };

  const handleLogout = () => {
    setIsProfileDropdownOpen(false);
    setLoggedInUserId(null);
    setCurrentRole('Guest');
    setLogoutMessage('Anda telah berhasil keluar dari akun paguyuban.');
    setCurrentScreen('LOGIN');
  };

  const handleLoginSuccess = (user: User) => {
    setLoggedInUserId(user.id);
    setCurrentRole(user.peran);
    setLogoutMessage('');
    const targetScreen = getDefaultScreenForRole(user.peran);
    setCurrentScreen(targetScreen);
  };

  const handleRegisterExternal = (data: {
    namaInstansi: string;
    kontakPerson: string;
    email: string;
    telepon: string;
    alamat: string;
    password: string;
  }) => {
    const newUserId = 'u_ext_' + Date.now();
    const newUsername =
      'client_' +
      data.namaInstansi
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_|_$/g, '')
        .slice(0, 18);

    const newUser: User = {
      id: newUserId,
      username: newUsername || `client_${Date.now().toString().slice(-4)}`,
      nama: data.kontakPerson,
      namaInstansi: data.namaInstansi,
      email: data.email,
      peran: 'External',
      status: 'Aktif',
      telepon: data.telepon
    };

    const newClient: Client = {
      id: 'c_' + Date.now(),
      namaInstansi: data.namaInstansi,
      kontakPerson: data.kontakPerson,
      telepon: data.telepon,
      email: data.email,
      alamat: data.alamat || 'Surabaya, Jawa Timur',
      status: 'Aktif',
      catatanInteraksi: [`Mendaftar akun External pada ${new Date().toISOString().split('T')[0]}.`]
    };

    setUsers(prev => [...prev, newUser]);
    setClients(prev => [newClient, ...prev]);
    setNotifications(prev => [
      {
        id: 'notif_' + Date.now(),
        penerimaRole: 'Humas',
        tipe: 'info',
        pesan: `Mitra External baru "${data.namaInstansi}" (${data.kontakPerson}) telah mendaftar akun.`,
        tanggal: new Date().toISOString().split('T')[0],
        dibaca: false
      },
      ...prev
    ]);
    setLoggedInUserId(newUser.id);
    setCurrentRole('External');
    setLogoutMessage('');
    setCurrentScreen('EXTERNAL_DASHBOARD');
  };

  const handleApprovePengajuan = (id: string) => {
    const target = pengajuanList.find(p => p.id === id);
    setPengajuanList(prev =>
      prev.map(item =>
        item.id === id ? { ...item, status: 'Disetujui', alasanPenolakan: undefined } : item
      )
    );
    if (target) {
      setKegiatanList(prev => {
        const exists = prev.some(
          k => k.namaKegiatan.toLowerCase() === target.namaKegiatan.toLowerCase() && k.tanggal === target.tanggal
        );
        if (exists) return prev;
        return [
          {
            id: 'k_ext_' + Date.now(),
            namaKegiatan: target.namaKegiatan,
            tanggal: target.tanggal,
            lokasi: target.lokasi || 'Surabaya, Jawa Timur',
            status: 'Butuh Plotting',
            deskripsi: target.keterangan || target.jenisAcara || `Pengajuan kegiatan dari ${target.client} yang telah disetujui Humas.`
          },
          ...prev
        ];
      });
      setNotifications(prev => [
        {
          id: 'notif_' + Date.now(),
          penerimaRole: 'SDM',
          tipe: 'info',
          pesan: `Pengajuan "${target.namaKegiatan}" dari ${target.client} telah disetujui Humas dan siap diplotting talent.`,
          tanggal: new Date().toISOString().split('T')[0],
          dibaca: false
        },
        ...prev
      ]);
    }
  };

  const handleRejectPengajuan = (id: string, alasan: string) => {
    setPengajuanList(prev =>
      prev.map(item =>
        item.id === id ? { ...item, status: 'Ditolak', alasanPenolakan: alasan } : item
      )
    );
  };

  // Reset Data Handler
  const handleResetData = () => {
    setIsResetConfirmOpen(true);
  };

  const handleConfirmReset = () => {
    setUsers(INITIAL_USERS);
    setClients(INITIAL_CLIENTS);
    setSponsors(INITIAL_SPONSORS);
    setPengajuanList(INITIAL_PENGAJUAN_PENUGASAN);
    setKegiatanList(INITIAL_KEGIATAN);
    setPenugasanList(INITIAL_PENUGASAN);
    setNotifications(INITIAL_NOTIFICATIONS);
    setContacts(INITIAL_CONTACTS);
    setShowResetSuccessToast(true);
    setTimeout(() => {
      setShowResetSuccessToast(false);
    }, 4000);
  };

  // ============================================================================
  // WORKFLOW ACTION HANDLERS
  // ============================================================================
  const handleRespondAssignment = (penId: string, accept: boolean) => {
    setPenugasanList(prev => prev.map(p => {
      if (p.id === penId) {
        return { ...p, status: accept ? 'Dikonfirmasi' : 'Ditolak' };
      }
      return p;
    }));
  };

  const handleSubmitReport = (penId: string, desc: string, fileLabel: string) => {
    setPenugasanList(prev => prev.map(p => {
      if (p.id === penId) {
        return {
          ...p,
          laporanDeskripsi: desc,
          laporanBuktiLink: fileLabel,
          laporanTanggal: new Date().toISOString().split('T')[0],
          laporanStatus: 'Menunggu Validasi',
          status: 'Selesai'
        };
      }
      return p;
    }));
    // Add notification instead of alert
    setNotifications(prev => [
      {
        id: 'notif_' + Date.now(),
        penerimaRole: 'SDM',
        tipe: 'info',
        pesan: 'Laporan penugasan baru telah diunggah oleh talent dan siap divalidasi.',
        tanggal: new Date().toISOString().split('T')[0],
        dibaca: false
      },
      ...prev
    ]);
    setCurrentScreen('TALENT_ASSIGNMENTS');
  };

  const handleValidateReport = (penId: string, statusLaporan: 'Disetujui' | 'Revisi', catatan?: string) => {
    setPenugasanList(prev => prev.map(p => {
      if (p.id === penId) {
        return {
          ...p,
          laporanStatus: statusLaporan,
          catatanSdm: catatan || '',
          status: statusLaporan === 'Disetujui' ? 'Selesai' : 'Dikonfirmasi'
        };
      }
      return p;
    }));
  };

  const handleSavePayment = (
    penId: string, 
    nominal: number, 
    tanggalTransfer: string, 
    fileLabel: string,
    bank?: string,
    noRek?: string,
    catatan?: string
  ) => {
    setPenugasanList(prev => prev.map(p => {
      if (p.id === penId) {
        return {
          ...p,
          honor: nominal,
          tanggalBayar: tanggalTransfer,
          buktiBayar: fileLabel,
          bankTujuan: bank || p.bankTujuan,
          rekeningTujuan: noRek || p.rekeningTujuan,
          catatanBendahara: catatan || p.catatanBendahara,
          statusBayar: 'Lunas'
        };
      }
      return p;
    }));
  };

  const handleUpdatePayment = (penId: string, updatedData: Partial<Penugasan>) => {
    setPenugasanList(prev => prev.map(p => {
      if (p.id === penId) {
        return { ...p, ...updatedData };
      }
      return p;
    }));
  };

  const handleRejectPayment = (penId: string, alasan: string) => {
    setPenugasanList(prev => prev.map(p => {
      if (p.id === penId) {
        return {
          ...p,
          statusBayar: 'Ditolak',
          catatanBendahara: alasan
        };
      }
      return p;
    }));
  };

  const handleVoidPayment = (penId: string, alasan: string) => {
    setPenugasanList(prev => prev.map(p => {
      if (p.id === penId) {
        return {
          ...p,
          statusBayar: 'Dibatalkan',
          catatanBendahara: alasan
        };
      }
      return p;
    }));
  };

  const handleDeletePayment = (penId: string) => {
    // Menghapus entri pencairan keliru: mengembalikan status bayar ke 'Belum Dibayar' dan membersihkan bukti bayar
    setPenugasanList(prev => prev.map(p => {
      if (p.id === penId) {
        return {
          ...p,
          statusBayar: 'Belum Dibayar',
          tanggalBayar: undefined,
          buktiBayar: undefined,
          catatanBendahara: undefined
        };
      }
      return p;
    }));
  };

  // ============================================================================
  // RENDER NAVBAR ATAS (KHUSUS GUEST AREA)
  // ============================================================================
  const renderGuestNavbar = () => {
    return (
      <header className="sticky top-0 z-40 bg-base-100 border-b border-base-300 font-sans">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between gap-4">
          {/* Logo & Identity */}
          <div 
            onClick={() => setCurrentScreen('GUEST_HOME')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-primary text-primary-content flex items-center justify-center font-bold text-xs font-mono">
              C&amp;N
            </div>
            <div>
              <h1 className="text-sm font-bold text-base-content tracking-tight leading-none">
                Cak &amp; Ning Surabaya
              </h1>
              <p className="text-[11px] text-base-content/60 font-mono mt-0.5">
                Paguyuban Duta Wisata Kota Surabaya
              </p>
            </div>
          </div>

          {/* Links: Beranda | Talent | Kontak */}
          <nav className="flex items-center gap-1">
            <button
              onClick={() => setCurrentScreen('GUEST_HOME')}
              className={`btn btn-sm rounded-lg text-xs font-semibold ${
                currentScreen === 'GUEST_HOME' 
                  ? 'btn-primary' 
                  : 'btn-ghost text-base-content/70 hover:text-base-content'
              }`}
            >
              Beranda
            </button>
            <button
              onClick={() => setCurrentScreen('GUEST_TALENTS')}
              className={`btn btn-sm rounded-lg text-xs font-semibold ${
                currentScreen === 'GUEST_TALENTS' 
                  ? 'btn-primary' 
                  : 'btn-ghost text-base-content/70 hover:text-base-content'
              }`}
            >
              Talent
            </button>
            <button
              onClick={() => setCurrentScreen('GUEST_CONTACT')}
              className={`btn btn-sm rounded-lg text-xs font-semibold ${
                currentScreen === 'GUEST_CONTACT' 
                  ? 'btn-primary' 
                  : 'btn-ghost text-base-content/70 hover:text-base-content'
              }`}
            >
              Kontak
            </button>
          </nav>

          {/* Quick Registration & Login */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setLogoutMessage('');
                setCurrentRole('Guest');
                setCurrentScreen('GUEST_REGISTER');
              }}
              className={`btn btn-sm rounded-lg text-xs font-semibold flex items-center gap-1.5 ${
                currentScreen === 'GUEST_REGISTER'
                  ? 'btn-primary'
                  : 'btn-outline border-base-300 text-base-content hover:bg-base-200 hover:border-base-300 hover:text-base-content'
              }`}
              title="Registrasi Akun External / Client"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Daftar Client</span>
            </button>

            <button
              onClick={() => {
                setLogoutMessage('');
                setCurrentRole('Guest');
                setCurrentScreen('LOGIN');
              }}
              className={`btn btn-sm rounded-lg text-xs font-semibold flex items-center gap-1.5 ${
                currentScreen === 'LOGIN'
                  ? 'btn-neutral'
                  : 'btn-primary'
              }`}
            >
              <Lock className="w-3.5 h-3.5" /> Masuk
            </button>
          </div>
        </div>
      </header>
    );
  };

  // ============================================================================
  // RENDER COLLAPSIBLE DRAWER / MINI SIDEBAR (EXTERNAL, HUMAS, SDM, TALENT, BENDAHARA, KETUA UMUM)
  // Saat diperkecil (collapsed), drawer menyusut menjadi mini icon sidebar (w-[72px]) di desktop
  // ============================================================================
  const renderInternalSidebar = () => {
    const NavItem = ({ screenId, label, icon: Icon }: { screenId: string; label: string; icon: React.ComponentType<{ className?: string }> }) => {
      const isActive = currentScreen === screenId;
      return (
        <button
          onClick={() => setCurrentScreen(screenId)}
          className={`w-full py-2.5 rounded-lg text-xs flex items-center transition-colors cursor-pointer ${
            isSidebarOpen ? 'px-3 justify-between text-left' : 'px-0 justify-center'
          } ${
            isActive 
              ? 'bg-primary/10 text-primary font-semibold border border-primary/20' 
              : 'text-base-content/70 hover:bg-base-200 hover:text-base-content font-medium border border-transparent'
          }`}
          title={label}
        >
          <div className={`flex items-center ${isSidebarOpen ? 'gap-2.5 truncate' : 'justify-center'}`}>
            <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-primary' : 'text-base-content/50'}`} />
            {isSidebarOpen && <span className="truncate">{label}</span>}
          </div>
          {isSidebarOpen && isActive && <ChevronRight className="w-3.5 h-3.5 text-primary shrink-0" />}
        </button>
      );
    };

    const roleLabel =
      currentRole === 'External' ? 'External / Client' :
      currentRole === 'SDM' ? 'Sie SDM & Diklat' :
      currentRole === 'Humas' ? 'Sie Humas & Relasi' :
      currentRole === 'Talent' ? 'Talent Duta Wisata' :
      currentRole === 'Bendahara' ? 'Bendahara Keuangan' :
      'Ketua Umum';

    return (
      <aside 
        className={`${
          isSidebarOpen
            ? 'w-64 translate-x-0'
            : 'w-0 -translate-x-full md:translate-x-0 md:w-[72px]'
        } transition-all duration-200 ease-in-out shrink-0 bg-base-100 border-r border-base-300 flex flex-col justify-between overflow-x-hidden overflow-y-auto z-30`}
      >
        <div className={`${isSidebarOpen ? 'p-4' : 'p-2.5'} space-y-5`}>
          {/* Compact Role Indicator */}
          {isSidebarOpen ? (
            <div className="p-3 rounded-lg bg-base-200 border border-base-300">
              <span className="text-[10px] font-semibold text-base-content/50 uppercase tracking-wider block font-mono">
                Area Aktif
              </span>
              <div className="flex items-center gap-2 mt-1">
                <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                <strong className="text-xs text-base-content font-semibold truncate">{roleLabel}</strong>
              </div>
            </div>
          ) : (
            <div
              className="w-10 h-10 mx-auto rounded-lg bg-base-200 text-base-content flex items-center justify-center font-bold text-[10px] font-mono border border-base-300"
              title={`Area Aktif: ${roleLabel}`}
            >
              {currentRole.slice(0, 3).toUpperCase()}
            </div>
          )}

          {/* MENUS STRICTLY FOR CURRENT ROLE */}
          <nav className="space-y-1">
            {/* EXTERNAL / CLIENT */}
            {currentRole === 'External' && (
              <>
                <NavItem screenId="EXTERNAL_DASHBOARD" label="Dashboard" icon={LayoutDashboard} />
                <NavItem screenId="EXTERNAL_AJUKAN" label="Ajukan Kegiatan" icon={PlusCircle} />
                <NavItem screenId="EXTERNAL_STATUS" label="Status Pengajuan" icon={ClipboardList} />
              </>
            )}

            {/* HUMAS */}
            {currentRole === 'Humas' && (
              <>
                <NavItem screenId="HUMAS_DASHBOARD" label="Dashboard" icon={LayoutDashboard} />
                <NavItem screenId="HUMAS_PENGAJUAN" label="Validasi Pengajuan" icon={Calendar} />
                <NavItem screenId="HUMAS_CLIENTS" label="Lihat Data Client" icon={Building2} />
                <NavItem screenId="HUMAS_SPONSORS" label="Kelola Sponsor" icon={Handshake} />
                <NavItem screenId="HUMAS_TALENT_INFO" label="Lihat Informasi Talent" icon={Users} />
              </>
            )}

            {/* SDM (DIKLAT) */}
            {currentRole === 'SDM' && (
              <>
                <NavItem screenId="SDM_DASHBOARD" label="Dashboard" icon={LayoutDashboard} />
                <NavItem screenId="SDM_USER_MANAGEMENT" label="Manajemen User" icon={UserCheck} />
                <NavItem screenId="SDM_TALENT_LIST" label="Kelola Status Talent" icon={Users} />
                <NavItem screenId="SDM_PENUGASAN_MGMT" label="Plotting Talent" icon={Calendar} />
                <NavItem screenId="SDM_VALIDATION_MGMT" label="Validasi Laporan" icon={ShieldCheck} />
              </>
            )}

            {/* TALENT */}
            {currentRole === 'Talent' && (
              <>
                <NavItem screenId="TALENT_DASHBOARD" label="Dashboard" icon={LayoutDashboard} />
                <NavItem screenId="TALENT_ASSIGNMENTS" label="Penugasan Saya" icon={Calendar} />
                <NavItem screenId="TALENT_HISTORY" label="Riwayat" icon={History} />
                <NavItem screenId="TALENT_RATING_PROFILE" label="Profil & Portofolio" icon={Star} />
              </>
            )}

            {/* BENDAHARA */}
            {currentRole === 'Bendahara' && (
              <>
                <NavItem screenId="BENDAHARA_DASHBOARD" label="Dashboard" icon={LayoutDashboard} />
                <NavItem screenId="BENDAHARA_PAYMENT_LIST" label="Kelola Pembayaran" icon={CreditCard} />
              </>
            )}

            {/* KETUA UMUM */}
            {currentRole === 'Ketua Umum' && (
              <>
                <NavItem screenId="KETUM_MONITORING" label="Pengawasan Agenda" icon={Award} />
              </>
            )}
          </nav>
        </div>

        {/* Sidebar Footer & Collapse Toggle */}
        <div className={`${isSidebarOpen ? 'p-4' : 'p-2.5'} border-t border-base-300 bg-base-200/60 space-y-2.5`}>
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className={`hidden w-full flex items-center ${isSidebarOpen ? 'justify-center gap-2 px-3' : 'justify-center px-0'} py-2 rounded-lg border border-base-300 bg-base-100 hover:bg-base-200 text-base-content/70 font-medium text-xs cursor-pointer transition-colors`}
            title={isSidebarOpen ? 'Perkecil Drawer jadi Sidebar Ikon' : 'Perbesar Sidebar'}
          >
            {isSidebarOpen ? (
              <>
                <PanelLeftClose className="w-3.5 h-3.5 text-base-content/60" />
                <span>Perkecil Menu</span>
              </>
            ) : (
              <PanelLeftOpen className="w-4 h-4 text-base-content" />
            )}
          </button>

          {isSidebarOpen && (
            <div className="text-center pt-0.5">
              <p className="text-[11px] text-base-content/50 font-mono">&copy; 2026 Cak &amp; Ning Surabaya</p>
              <p className="text-[10px] text-base-content/70 font-semibold mt-0.5">Paguyuban Duta Wisata</p>
            </div>
          )}
        </div>
      </aside>
    );
  };

  // ============================================================================
  // RENDER INTERNAL TOP BAR (FOR INTERNAL & EXTERNAL AUTHENTICATED WORKSPACE)
  // ============================================================================
  const renderInternalTopBar = () => {
    return (
      <header className="sticky top-0 z-30 bg-base-100 border-b border-base-300 font-sans">
        <div className="px-4 md:px-6 py-3 flex items-center justify-between gap-4">
          {/* Left: Sidebar Toggle & Branding */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="btn btn-ghost btn-sm btn-square rounded-lg text-base-content/70"
              title={isSidebarOpen ? 'Perkecil Drawer ke Sidebar' : 'Perbesar Drawer'}
            >
              {isSidebarOpen ? <PanelLeftClose className="w-5 h-5" /> : <PanelLeftOpen className="w-5 h-5" />}
            </button>

            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary text-primary-content flex items-center justify-center font-bold text-xs font-mono">
                C&amp;N
              </div>
              <div>
                <h1 className="text-xs font-bold text-base-content uppercase tracking-wider">
                  SIM Cak &amp; Ning Surabaya
                </h1>
                {/* <p className="text-[10px] text-slate-400 font-mono">
                  Area: <strong className="text-amber-600 font-bold">{currentRole}</strong> &bull; Iterasi 1
                </p> */}
              </div>
            </div>
          </div>

          {/* Right: Reset Data, Notif, Persona */}
          <div className="flex items-center gap-3">
            {/* <button
              onClick={handleResetData}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 text-xs font-medium flex items-center gap-1.5 cursor-pointer transition-colors"
              title="Reset data simulasi"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
              <span className="hidden sm:inline text-[11px]">Reset Data</span>
            </button> */}

            {/* Integrated Profile & Account Dropdown (Notifikasi, Profil & Logout) */}
            <div className="relative">
              <button
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                className="flex items-center gap-2.5 pl-3 py-1.5 pr-2.5 rounded-lg bg-base-100 hover:bg-base-200 border border-base-300 transition-colors cursor-pointer relative"
                title="Buka Menu Profil & Akun"
              >
                <div className="text-right hidden sm:block">
                  <span className="text-xs font-semibold text-base-content block leading-tight truncate max-w-[150px]">
                    {currentActiveUser.nama}
                  </span>
                  <span className="text-[11px] text-base-content/60 font-mono block">
                    {currentRole} Paguyuban
                  </span>
                </div>

                <div className="relative">
                  {currentActiveUser.foto ? (
                    <img
                      src={currentActiveUser.foto}
                      alt={currentActiveUser.nama}
                      className="w-8 h-8 rounded-lg object-cover border border-base-300"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-lg bg-primary text-primary-content flex items-center justify-center font-semibold text-xs">
                      {currentActiveUser.nama.split(' ').map(n => n[0]).slice(0, 2).join('')}
                    </div>
                  )}
                  {unreadNotificationsCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 badge badge-error badge-xs font-mono font-bold text-[10px]">
                      {unreadNotificationsCount}
                    </span>
                  )}
                </div>

                <ChevronDown className="w-3.5 h-3.5 text-base-content/50" />
              </button>

              {/* Profile Dropdown Menu */}
              {isProfileDropdownOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setIsProfileDropdownOpen(false)} 
                  />

                  <div className="absolute right-0 mt-2 w-72 bg-base-100 rounded-lg shadow-sm border border-base-300 z-50 py-1.5 font-sans">
                    {/* User Info Header */}
                    <div className="px-4 py-3 border-b border-base-300 flex items-center gap-3 bg-base-200/50">
                      {currentActiveUser.foto ? (
                        <img
                          src={currentActiveUser.foto}
                          alt={currentActiveUser.nama}
                          className="w-10 h-10 rounded-lg object-cover border border-base-300 shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-primary text-primary-content font-bold flex items-center justify-center text-sm shrink-0">
                          {currentActiveUser.nama.split(' ').map(n => n[0]).slice(0, 2).join('')}
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-base-content truncate">{currentActiveUser.nama}</p>
                        <p className="text-[11px] text-base-content/60 truncate font-mono">{currentActiveUser.email}</p>
                        <span className="badge badge-outline badge-xs font-semibold uppercase mt-1">
                          {currentRole}
                        </span>
                      </div>
                    </div>

                    {/* Menu Actions */}
                    <div className="p-1.5 space-y-0.5 text-xs">
                      {/* Update Profil */}
                      <button
                        onClick={() => {
                          setIsProfileDropdownOpen(false);
                          setCurrentScreen('PROFILE');
                        }}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg font-medium cursor-pointer transition-colors ${
                          currentScreen === 'PROFILE'
                            ? 'bg-primary/10 text-primary font-semibold'
                            : 'text-base-content/80 hover:bg-base-200'
                        }`}
                      >
                        <UserIcon className={`w-4 h-4 ${currentScreen === 'PROFILE' ? 'text-primary' : 'text-base-content/60'}`} />
                        <span>Update Profil Saya</span>
                      </button>

                      {/* Notifikasi */}
                      <button
                        onClick={() => {
                          setIsProfileDropdownOpen(false);
                          setCurrentScreen('NOTIFICATIONS');
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg font-medium cursor-pointer transition-colors ${
                          currentScreen === 'NOTIFICATIONS'
                            ? 'bg-primary/10 text-primary font-semibold'
                            : 'text-base-content/80 hover:bg-base-200'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Bell className={`w-4 h-4 ${currentScreen === 'NOTIFICATIONS' ? 'text-primary' : 'text-base-content/60'}`} />
                          <span>Pusat Notifikasi</span>
                        </div>
                        {unreadNotificationsCount > 0 && (
                          <span className="badge badge-error badge-xs font-mono font-semibold">
                            {unreadNotificationsCount} Baru
                          </span>
                        )}
                      </button>
                    </div>

                    {/* Role Quick Switcher */}
                    <div className="px-3 py-2.5 border-t border-base-300">
                      <span className="text-[10px] font-semibold text-base-content/50 uppercase tracking-wider block mb-1.5">
                        Ganti Peran Aktif:
                      </span>
                      <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                        <button
                          onClick={() => {
                            setIsProfileDropdownOpen(false);
                            jumpToScreen('External', 'EXTERNAL_DASHBOARD');
                          }}
                          className={`col-span-2 px-2.5 py-1.5 rounded-lg border text-left cursor-pointer transition-colors font-medium ${currentRole === 'External' ? 'bg-primary/10 border-primary/40 text-primary font-semibold' : 'bg-base-100 hover:bg-base-200 border-base-300 text-base-content/80'}`}
                        >
                          External / Client (Pengajuan)
                        </button>
                        <button
                          onClick={() => {
                            setIsProfileDropdownOpen(false);
                            jumpToScreen('SDM', 'SDM_DASHBOARD');
                          }}
                          className={`px-2.5 py-1.5 rounded-lg border text-left cursor-pointer transition-colors font-medium ${currentRole === 'SDM' ? 'bg-primary/10 border-primary/40 text-primary font-semibold' : 'bg-base-100 hover:bg-base-200 border-base-300 text-base-content/80'}`}
                        >
                          SDM (User &amp; Diklat)
                        </button>
                        <button
                          onClick={() => {
                            setIsProfileDropdownOpen(false);
                            jumpToScreen('Humas', 'HUMAS_DASHBOARD');
                          }}
                          className={`px-2.5 py-1.5 rounded-lg border text-left cursor-pointer transition-colors font-medium ${currentRole === 'Humas' ? 'bg-primary/10 border-primary/40 text-primary font-semibold' : 'bg-base-100 hover:bg-base-200 border-base-300 text-base-content/80'}`}
                        >
                          Humas &amp; Client
                        </button>
                        <button
                          onClick={() => {
                            setIsProfileDropdownOpen(false);
                            jumpToScreen('Talent', 'TALENT_DASHBOARD');
                          }}
                          className={`px-2.5 py-1.5 rounded-lg border text-left cursor-pointer transition-colors font-medium ${currentRole === 'Talent' ? 'bg-primary/10 border-primary/40 text-primary font-semibold' : 'bg-base-100 hover:bg-base-200 border-base-300 text-base-content/80'}`}
                        >
                          Talent (Tugas Saya)
                        </button>
                        <button
                          onClick={() => {
                            setIsProfileDropdownOpen(false);
                            jumpToScreen('Bendahara', 'BENDAHARA_DASHBOARD');
                          }}
                          className={`px-2.5 py-1.5 rounded-lg border text-left cursor-pointer transition-colors font-medium ${currentRole === 'Bendahara' ? 'bg-primary/10 border-primary/40 text-primary font-semibold' : 'bg-base-100 hover:bg-base-200 border-base-300 text-base-content/80'}`}
                        >
                          Bendahara (Honor)
                        </button>
                      </div>
                    </div>

                    {/* Logout Action */}
                    <div className="p-1.5 border-t border-base-300">
                      <button
                        onClick={() => {
                          setIsProfileDropdownOpen(false);
                          setIsLogoutModalOpen(true);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-error hover:bg-error/10 font-semibold text-xs cursor-pointer transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Keluar (Logout)</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>
    );
  };

  // ============================================================================
  // RENDER CONTENT SCREEN
  // ============================================================================
  const renderScreenContent = () => {
    // A. GUEST AREA
    const guestScreens = ['GUEST_HOME', 'GUEST_TALENTS', 'GUEST_CONTACT', 'GUEST_TALENT_DETAIL'];
    if (guestScreens.includes(currentScreen)) {
      return (
        <GuestScreens
          currentScreen={currentScreen as 'GUEST_HOME' | 'GUEST_TALENTS' | 'GUEST_CONTACT' | 'GUEST_TALENT_DETAIL'}
          onNavigate={setCurrentScreen}
          talents={users}
          onSendContact={(msg) => setContacts(prev => [msg, ...prev])}
          selectedTalentId={selectedGuestTalentId}
          onSelectTalent={(id) => { setSelectedGuestTalentId(id); setCurrentScreen('GUEST_TALENT_DETAIL'); }}
        />
      );
    }

    if (currentScreen === 'GUEST_REGISTER') {
      return (
        <RegisterExternalScreen
          onRegisterSuccess={handleRegisterExternal}
          onBackToLogin={() => setCurrentScreen('LOGIN')}
          onBackToPublic={() => {
            setCurrentRole('Guest');
            setCurrentScreen('GUEST_HOME');
          }}
          existingEmails={users.map(u => u.email)}
        />
      );
    }

    // A2. EXTERNAL / CLIENT AREA (AUTH)
    if (currentScreen === 'EXTERNAL_DASHBOARD') {
      return (
        <ExternalDashboard
          user={currentExternalUser}
          pengajuanList={pengajuanList}
          onNavigateToScreen={setCurrentScreen}
        />
      );
    }
    if (currentScreen === 'EXTERNAL_AJUKAN') {
      return (
        <ExternalAjukanKegiatan
          user={currentExternalUser}
          onSubmitPengajuan={(p) => {
            setPengajuanList(prev => [p, ...prev]);
            setNotifications(prev => [
              {
                id: 'notif_' + Date.now(),
                penerimaRole: 'Humas',
                tipe: 'info',
                pesan: `Pengajuan kegiatan baru "${p.namaKegiatan}" dari ${p.client} menunggu validasi Humas.`,
                tanggal: new Date().toISOString().split('T')[0],
                dibaca: false
              },
              ...prev
            ]);
          }}
          onNavigateToStatus={() => setCurrentScreen('EXTERNAL_STATUS')}
        />
      );
    }
    if (currentScreen === 'EXTERNAL_STATUS') {
      return (
        <ExternalStatusPengajuan
          user={currentExternalUser}
          pengajuanList={pengajuanList}
          onNavigateToAjukan={() => setCurrentScreen('EXTERNAL_AJUKAN')}
        />
      );
    }

    // B. HUMAS AREA
    if (currentScreen === 'HUMAS_DASHBOARD') {
      return (
        <HumasDashboard
          clients={clients}
          sponsors={sponsors}
          pengajuanList={pengajuanList}
          onNavigateToScreen={setCurrentScreen}
        />
      );
    }
    if (currentScreen === 'HUMAS_CLIENTS') {
      return (
        <HumasClients
          clients={clients}
        />
      );
    }
    if (currentScreen === 'HUMAS_SPONSORS') {
      return (
        <HumasSponsors
          sponsors={sponsors}
          onAddSponsor={(s) => setSponsors(prev => [...prev, s])}
          onUpdateSponsor={(s) => setSponsors(prev => prev.map(item => item.id === s.id ? s : item))}
          onDeleteSponsor={(id) => setSponsors(prev => prev.filter(s => s.id !== id))}
        />
      );
    }
    if (currentScreen === 'HUMAS_PENGAJUAN') {
      return (
        <HumasPengajuanPenugasan
          pengajuanList={pengajuanList}
          talents={users.filter(u => u.peran === 'Talent')}
          onAddPengajuan={(p) => setPengajuanList(prev => [...prev, p])}
          onUpdatePengajuan={(p) => setPengajuanList(prev => prev.map(item => item.id === p.id ? p : item))}
          onCancelPengajuan={(id) => setPengajuanList(prev => prev.map(item => item.id === id ? { ...item, status: 'Dibatalkan' } : item))}
          onApprovePengajuan={handleApprovePengajuan}
          onRejectPengajuan={handleRejectPengajuan}
        />
      );
    }
    if (currentScreen === 'HUMAS_TALENT_INFO') {
      return (
        <HumasTalentInfo
          talents={users}
          penugasanList={penugasanList}
          onNavigateToScreen={setCurrentScreen}
        />
      );
    }

    // C. SDM AREA
    if (currentScreen === 'SDM_DASHBOARD') {
      return (
        <SdmDashboard
          users={users}
          penugasanList={penugasanList}
          kegiatanList={kegiatanList}
          onNavigateToScreen={setCurrentScreen}
        />
      );
    }
    if (currentScreen === 'SDM_USER_MANAGEMENT') {
      return (
        <SdmUserManagement
          users={users}
          onAddUser={(u) => setUsers(prev => [...prev, u])}
          onUpdateUser={(u) => setUsers(prev => prev.map(item => item.id === u.id ? u : item))}
          onDeleteUser={(id) => setUsers(prev => prev.filter(u => u.id !== id))}
        />
      );
    }
    if (currentScreen === 'SDM_TALENT_LIST') {
      return (
        <SdmTalentList
          talents={users}
          penugasanList={penugasanList}
          onNavigateToScreen={setCurrentScreen}
          onToggleTalentStatus={(userId) =>
            setUsers(prev =>
              prev.map(u =>
                u.id === userId
                  ? { ...u, status: u.status === 'Aktif' ? 'Nonaktif' : 'Aktif' }
                  : u
              )
            )
          }
        />
      );
    }
    if (currentScreen === 'SDM_PENUGASAN_MGMT') {
      return (
        <SdmPenugasanManagement
          penugasanList={penugasanList}
          kegiatanList={kegiatanList}
          talents={users.filter(u => u.peran === 'Talent')}
          onAddPenugasan={(p) => setPenugasanList(prev => [...prev, p])}
          onUpdatePenugasan={(p) => setPenugasanList(prev => prev.map(item => item.id === p.id ? p : item))}
          onDeletePenugasan={(id) => setPenugasanList(prev => prev.filter(p => p.id !== id))}
        />
      );
    }
    if (currentScreen === 'SDM_VALIDATION_MGMT') {
      return (
        <SdmReportValidation
          penugasanList={penugasanList}
          onValidateReport={handleValidateReport}
        />
      );
    }

    // D. TALENT AREA
    if (currentScreen === 'TALENT_DASHBOARD') {
      return (
        <TalentDashboard
          talent={currentTalent}
          penugasanList={penugasanList}
          onNavigateToScreen={setCurrentScreen}
        />
      );
    }
    if (currentScreen === 'TALENT_ASSIGNMENTS') {
      return (
        <TalentAssignments
          talent={currentTalent}
          penugasanList={penugasanList}
          onSelectPenugasan={(id) => {
            setSelectedPenugasanId(id);
            setCurrentScreen('TALENT_DETAIL');
          }}
        />
      );
    }
    if (currentScreen === 'TALENT_DETAIL') {
      return (
        <TalentDetail
          penugasanId={selectedPenugasanId}
          penugasanList={penugasanList}
          onRespondAssignment={handleRespondAssignment}
          onNavigateToReport={(id) => {
            setSelectedPenugasanId(id);
            setCurrentScreen('TALENT_REPORT_FORM');
          }}
          onBack={() => setCurrentScreen('TALENT_ASSIGNMENTS')}
        />
      );
    }
    if (currentScreen === 'TALENT_REPORT_FORM') {
      return (
        <TalentReportForm
          penugasanId={selectedPenugasanId}
          penugasanList={penugasanList}
          onSubmitReport={handleSubmitReport}
          onCancel={() => setCurrentScreen('TALENT_DETAIL')}
        />
      );
    }
    if (currentScreen === 'TALENT_HISTORY') {
      return (
        <TalentHistory
          talent={currentTalent}
          penugasanList={penugasanList}
        />
      );
    }
    if (currentScreen === 'TALENT_RATING_PROFILE') {
      return (
        <TalentRatingAndProfile
          talent={currentTalent}
          onUpdateProfile={(updated) => {
            setUsers(prev => prev.map(u => u.id === updated.id ? updated : u));
          }}
        />
      );
    }

    // E. BENDAHARA AREA
    if (currentScreen === 'BENDAHARA_DASHBOARD') {
      return (
        <BendaharaDashboard
          penugasanList={penugasanList}
          onNavigateToScreen={setCurrentScreen}
        />
      );
    }
    if (currentScreen === 'BENDAHARA_PAYMENT_LIST') {
      return (
        <BendaharaPaymentList
          penugasanList={penugasanList}
          onSavePayment={handleSavePayment}
          onUpdatePayment={handleUpdatePayment}
          onRejectPayment={handleRejectPayment}
          onVoidPayment={handleVoidPayment}
          onDeletePayment={handleDeletePayment}
        />
      );
    }

    // F. KETUA UMUM AREA (PENGAWASAN & MONITORING AGENDA)
    if (currentScreen === 'KETUM_MONITORING' || currentScreen === 'KETUM_DASHBOARD') {
      return (
        <KetuaUmumScreen
          ketumUser={ketumUser}
          users={users}
          kegiatanList={kegiatanList}
          penugasanList={penugasanList}
          clients={clients}
          sponsors={sponsors}
          onNavigate={(screen) => {
            if (screen.startsWith('SDM_')) setCurrentRole('SDM');
            else if (screen.startsWith('HUMAS_')) setCurrentRole('Humas');
            else if (screen.startsWith('TALENT_')) setCurrentRole('Talent');
            else if (screen.startsWith('BENDAHARA_')) setCurrentRole('Bendahara');
            setCurrentScreen(screen);
          }}
        />
      );
    }

    // G. LO-FI BLUEPRINT & WIREFRAME LAYOUT GUIDE
    if (currentScreen === 'LOFI_LAYOUT_GUIDE') {
      return (
        <LofiLayoutGuideScreen
          onBackToApp={() => {
            setCurrentRole('Guest');
            setCurrentScreen('GUEST_HOME');
          }}
          onNavigateToScreen={(screen) => {
            if (screen.startsWith('EXTERNAL_')) setCurrentRole('External');
            else if (screen.startsWith('SDM_') || screen === 'PROFILE') setCurrentRole('SDM');
            else if (screen.startsWith('HUMAS_')) setCurrentRole('Humas');
            else if (screen.startsWith('TALENT_')) setCurrentRole('Talent');
            else if (screen.startsWith('BENDAHARA_')) setCurrentRole('Bendahara');
            else setCurrentRole('Guest');
            setCurrentScreen(screen);
          }}
        />
      );
    }

    // H. AUTH & COMMON SCREENS (LOGIN, PROFILE, NOTIFICATIONS)
    if (currentScreen === 'LOGIN') {
      return (
        <LoginScreen
          users={users}
          onLoginSuccess={handleLoginSuccess}
          onBackToPublic={() => {
            setCurrentRole('Guest');
            setCurrentScreen('GUEST_HOME');
          }}
          onNavigateToRegister={() => {
            setCurrentRole('Guest');
            setCurrentScreen('GUEST_REGISTER');
          }}
          logoutMessage={logoutMessage}
        />
      );
    }
    if (currentScreen === 'PROFILE') {
      return (
        <ProfileScreen
          user={currentActiveUser}
          onSaveProfile={(updated) => {
            setUsers(prev => prev.map(u => u.id === updated.id ? updated : u));
          }}
          onBackToDashboard={() => setCurrentScreen(getDefaultScreenForRole(currentRole))}
        />
      );
    }
    if (currentScreen === 'NOTIFICATIONS') {
      return (
        <NotificationScreen
          notifications={notifications}
          onMarkAsRead={(id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, dibaca: true } : n))}
          onMarkAllAsRead={() => setNotifications(prev => prev.map(n => ({ ...n, dibaca: true })))}
          activeRole={currentRole}
          onBackToDashboard={() => setCurrentScreen(getDefaultScreenForRole(currentRole))}
        />
      );
    }

    return null;
  };

  const isGuestMode = currentRole === 'Guest';

  return (
    <div className="min-h-screen bg-base-200 font-sans text-base-content flex flex-col selection:bg-primary/15 relative">
      {/* 
        DUAL NAVIGATION (RULE 3):
        - In-App Navigation: Gunakan Sidebar di sebelah kiri untuk halaman internal (Humas, SDM, Talent, Bendahara, Ketua Umum) yang isinya HANYA menu untuk peran tersebut.
        - Untuk halaman Guest (Publik), gunakan Navbar di bagian atas.
      */}
      {isGuestMode ? (
        renderGuestNavbar()
      ) : (
        renderInternalTopBar()
      )}

      {/* Main Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Render internal sidebar ONLY when NOT guest */}
        {!isGuestMode && renderInternalSidebar()}

        {/* Content Pane */}
        <main className={`flex-1 overflow-y-auto ${
          currentScreen === 'LOGIN' || currentScreen === 'GUEST_REGISTER'
            ? 'p-0 w-full'
            : isGuestMode
            ? 'p-6 md:p-10 max-w-7xl mx-auto w-full'
            : 'p-4 md:p-8'
        }`}>
          {renderScreenContent()}
        </main>
      </div>

      {/* ============================================================================
          PROTOTYPE DROPDOWN (FLOATING BUTTON DI POJOK KANAN BAWAH)
      ============================================================================ */}
      <div className="fixed bottom-6 right-6 z-50 font-sans">
        {/* Dropdown Menu Modal */}
        {isPrototypeDropdownOpen && (
          <div className="absolute bottom-14 right-0 w-80 sm:w-96 bg-base-100 rounded-lg shadow-md border border-base-300 p-4 text-xs">
            <div className="flex items-center justify-between border-b border-base-300 pb-3 mb-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-primary text-primary-content flex items-center justify-center font-semibold text-xs">
                  <Layers className="w-3.5 h-3.5" />
                </div>
                <div>
                  <strong className="text-base-content text-xs uppercase font-bold block">Lompat Layar Prototype</strong>
                  <span className="text-[11px] text-base-content/60">Pilih peran aktor atau layar tujuan</span>
                </div>
              </div>
              <button
                onClick={() => setIsPrototypeDropdownOpen(false)}
                className="btn btn-ghost btn-xs btn-square rounded-lg text-base-content/60"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 max-h-[70vh] overflow-y-auto pr-1">
              {/* 0. AUTH & AKUN */}
              <div className="p-2.5 rounded-lg bg-base-200 border border-base-300 space-y-1.5">
                <span className="text-[10px] font-bold text-base-content/70 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral" /> Autentikasi &amp; Akun
                </span>
                <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                  <button onClick={() => jumpToScreen('Guest', 'LOGIN')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium truncate">
                    Login
                  </button>
                  <button onClick={() => jumpToScreen('Guest', 'GUEST_REGISTER')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium truncate">
                    Registrasi Client
                  </button>
                  <button onClick={() => jumpToScreen(currentRole === 'Guest' ? 'SDM' : currentRole, 'PROFILE')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium truncate">
                    Profil Saya
                  </button>
                  <button onClick={() => jumpToScreen(currentRole === 'Guest' ? 'SDM' : currentRole, 'NOTIFICATIONS')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium truncate">
                    Notifikasi
                  </button>
                </div>
              </div>

              {/* 1. GUEST */}
              <div className="p-2.5 rounded-lg bg-base-200 border border-base-300 space-y-1.5">
                <span className="text-[10px] font-bold text-base-content/70 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" /> 1A. Guest Area (Publik)
                </span>
                <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                  <button onClick={() => jumpToScreen('Guest', 'GUEST_HOME')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium truncate">
                    Beranda
                  </button>
                  <button onClick={() => jumpToScreen('Guest', 'GUEST_TALENTS')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium truncate">
                    Talent
                  </button>
                  <button onClick={() => jumpToScreen('Guest', 'GUEST_CONTACT')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium truncate">
                    Kontak
                  </button>
                </div>
              </div>

              {/* 1B. EXTERNAL / CLIENT */}
              <div className="p-2.5 rounded-lg bg-base-200 border border-base-300 space-y-1.5">
                <span className="text-[10px] font-bold text-base-content/70 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-info" /> 1B. External / Client (Auth)
                </span>
                <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                  <button onClick={() => jumpToScreen('External', 'EXTERNAL_DASHBOARD')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium truncate">
                    Dashboard
                  </button>
                  <button onClick={() => jumpToScreen('External', 'EXTERNAL_AJUKAN')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium truncate">
                    Ajukan
                  </button>
                  <button onClick={() => jumpToScreen('External', 'EXTERNAL_STATUS')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium truncate">
                    Status
                  </button>
                </div>
              </div>

              {/* 2. HUMAS */}
              <div className="p-2.5 rounded-lg bg-base-200 border border-base-300 space-y-1.5">
                <span className="text-[10px] font-bold text-base-content/70 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-warning" /> 2. Humas Area
                </span>
                <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                  <button onClick={() => jumpToScreen('Humas', 'HUMAS_DASHBOARD')} className="col-span-2 btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium justify-start truncate">
                    Dashboard Humas
                  </button>
                  <button onClick={() => jumpToScreen('Humas', 'HUMAS_PENGAJUAN')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium justify-start truncate">
                    Validasi Pengajuan
                  </button>
                  <button onClick={() => jumpToScreen('Humas', 'HUMAS_CLIENTS')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium justify-start truncate">
                    Lihat Data Client
                  </button>
                  <button onClick={() => jumpToScreen('Humas', 'HUMAS_SPONSORS')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium justify-start truncate">
                    Kelola Sponsor
                  </button>
                  <button onClick={() => jumpToScreen('Humas', 'HUMAS_TALENT_INFO')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium justify-start truncate">
                    Lihat Informasi Talent
                  </button>
                </div>
              </div>

              {/* 3. SDM */}
              <div className="p-2.5 rounded-lg bg-base-200 border border-base-300 space-y-1.5">
                <span className="text-[10px] font-bold text-base-content/70 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-success" /> 3. SDM Area (Diklat)
                </span>
                <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                  <button onClick={() => jumpToScreen('SDM', 'SDM_DASHBOARD')} className="col-span-2 btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium justify-start truncate">
                    Dashboard SDM
                  </button>
                  <button onClick={() => jumpToScreen('SDM', 'SDM_USER_MANAGEMENT')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium justify-start truncate">
                    Manajemen User
                  </button>
                  <button onClick={() => jumpToScreen('SDM', 'SDM_TALENT_LIST')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium justify-start truncate">
                    Kelola Status Talent
                  </button>
                  <button onClick={() => jumpToScreen('SDM', 'SDM_PENUGASAN_MGMT')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium justify-start truncate">
                    Plotting Talent
                  </button>
                  <button onClick={() => jumpToScreen('SDM', 'SDM_VALIDATION_MGMT')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium justify-start truncate">
                    Validasi Laporan
                  </button>
                </div>
              </div>

              {/* 4. TALENT */}
              <div className="p-2.5 rounded-lg bg-base-200 border border-base-300 space-y-1.5">
                <span className="text-[10px] font-bold text-base-content/70 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary" /> 4. Talent Area
                </span>
                <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                  <button onClick={() => jumpToScreen('Talent', 'TALENT_DASHBOARD')} className="col-span-2 btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium justify-start truncate">
                    Dashboard Talent
                  </button>
                  <button onClick={() => jumpToScreen('Talent', 'TALENT_ASSIGNMENTS')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium justify-start truncate">
                    Penugasan Saya
                  </button>
                  <button onClick={() => jumpToScreen('Talent', 'TALENT_DETAIL')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium justify-start truncate">
                    Detail Penugasan
                  </button>
                  <button onClick={() => jumpToScreen('Talent', 'TALENT_REPORT_FORM')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium justify-start truncate">
                    Buat Laporan
                  </button>
                  <button onClick={() => jumpToScreen('Talent', 'TALENT_HISTORY')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium justify-start truncate">
                    Riwayat (Tab)
                  </button>
                  <button onClick={() => jumpToScreen('Talent', 'TALENT_RATING_PROFILE')} className="col-span-2 btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium justify-start truncate">
                    Profil &amp; Portofolio
                  </button>
                </div>
              </div>

              {/* 5. BENDAHARA */}
              <div className="p-2.5 rounded-lg bg-base-200 border border-base-300 space-y-1.5">
                <span className="text-[10px] font-bold text-base-content/70 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" /> 5. Bendahara Area
                </span>
                <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                  <button onClick={() => jumpToScreen('Bendahara', 'BENDAHARA_DASHBOARD')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium justify-start truncate">
                    Dashboard Bendahara
                  </button>
                  <button onClick={() => jumpToScreen('Bendahara', 'BENDAHARA_PAYMENT_LIST')} className="btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium justify-start truncate">
                    Kelola Pembayaran
                  </button>
                </div>
              </div>

              {/* 6. KETUA UMUM */}
              <div className="p-2.5 rounded-lg bg-base-200 border border-base-300 space-y-1.5">
                <span className="text-[10px] font-bold text-base-content/70 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-error" /> F. Ketua Umum
                </span>
                <button onClick={() => jumpToScreen('Ketua Umum', 'KETUM_MONITORING')} className="w-full btn btn-xs bg-base-100 border-base-300 hover:btn-primary rounded-lg font-medium justify-start truncate">
                  Pengawasan Agenda &amp; Kegiatan
                </button>
              </div>

              {/* 7. LO-FI WIREFRAME / BLUEPRINT */}
              <div className="p-2.5 rounded-lg bg-base-200 border border-base-300 space-y-1.5">
                <span className="text-[10px] font-bold text-base-content/70 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-base-content" /> G. Blueprint / Lo-Fi Guide
                </span>
                <button 
                  onClick={() => {
                    setCurrentRole('Guest');
                    setCurrentScreen('LOFI_LAYOUT_GUIDE');
                    setIsPrototypeDropdownOpen(false);
                  }} 
                  className="w-full btn btn-xs btn-outline border-base-content/40 rounded-lg font-semibold justify-between text-xs"
                >
                  <span>Posisi Komponen (Lo-Fi)</span>
                  <span className="badge badge-xs font-mono">B/W</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Floating Button Trigger */}
        <button
          onClick={() => setIsPrototypeDropdownOpen(!isPrototypeDropdownOpen)}
          className="btn btn-neutral btn-sm rounded-lg shadow-sm border border-base-300 flex items-center gap-2 h-10 px-3.5"
          title="Lompat Bebas Antar Peran (Figma Prototype Navigator)"
        >
          {isPrototypeDropdownOpen ? <X className="w-4 h-4" /> : <Layers className="w-4 h-4" />}
          <span className="text-xs font-semibold hidden sm:inline">
            Prototype Navigator
          </span>
        </button>
      </div>

      {/* Modal Konfirmasi Reset Data Simulasi */}
      <DeleteConfirmModal
        isOpen={isResetConfirmOpen}
        onClose={() => setIsResetConfirmOpen(false)}
        onConfirm={handleConfirmReset}
        title="Reset Data Simulasi"
        variant="warning"
        itemType="Data Organisasi"
        itemName="Seluruh Data Simulasi Paguyuban (Instansi, Sponsor, Penugasan)"
        message="Kembalikan seluruh data simulasi ke kondisi awal? Semua penambahan instansi, sponsor, dan penugasan baru yang Anda buat akan dikembalikan ke data default awal."
        confirmButtonText="Ya, Reset Data"
      />

      {/* Modal Konfirmasi Logout */}
      <LogoutConfirmModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleLogout}
        userName={currentActiveUser?.nama}
        userRole={currentRole === 'External' ? 'Mitra External / Client' :
                  currentRole === 'SDM' ? 'Sie SDM & Diklat' :
                  currentRole === 'Humas' ? 'Sie Humas & Kemitraan' :
                  currentRole === 'Talent' ? 'Talent Duta Wisata' :
                  currentRole === 'Bendahara' ? 'Bendahara Keuangan' :
                  currentRole === 'Ketua Umum' ? 'Ketua Umum Paguyuban' : currentRole}
        userEmail={currentActiveUser?.email}
      />

      {/* Toast Notifikasi Sukses Reset */}
      {showResetSuccessToast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 alert alert-success rounded-lg shadow-sm py-2.5 px-4 text-xs flex items-center gap-2.5 w-auto max-w-md">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span className="font-semibold">Data simulasi organisasi berhasil dikembalikan ke kondisi awal!</span>
          <button 
            onClick={() => setShowResetSuccessToast(false)}
            className="btn btn-ghost btn-xs btn-square"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
