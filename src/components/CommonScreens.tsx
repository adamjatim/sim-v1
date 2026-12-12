import React, { useState } from 'react';
import { User, Notification, Role } from '../types';
import {
  Eye,
  EyeOff,
  Lock,
  User as UserIcon,
  Bell,
  CheckCircle2,
  AlertTriangle,
  Info,
  Save,
  ArrowLeft,
  Shield,
  Key,
  Phone,
  Mail,
  Globe,
  Award,
  Check,
  Camera,
  Building2,
  UserPlus
} from 'lucide-react';

// ============================================================================
// 0. WIREFRAME PLACEHOLDER IMAGE HELPER
// ============================================================================
interface WireframeImageProps {
  label: string;
  className?: string;
  bgColor?: string;
  textColor?: string;
}

export function WireframeImage({
  label,
  className = 'h-40 w-full',
  bgColor = 'bg-base-200',
  textColor = 'text-base-content/70'
}: WireframeImageProps) {
  return (
    <div className={`relative border border-base-300 ${bgColor} flex flex-col items-center justify-center p-3 text-center overflow-hidden ${className} rounded-lg`}>
      <svg className="absolute inset-0 w-full h-full pointer-events-none text-base-300" preserveAspectRatio="none">
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="1" />
        <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
      </svg>
      <div className="relative z-10 bg-base-100 border border-base-300 px-2.5 py-1 max-w-[90%] rounded-lg">
        <p className={`font-semibold text-xs tracking-tight ${textColor}`}>
          {label}
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// 1. HALAMAN LOGIN SCREEN (HIGH-FIDELITY)
// ============================================================================
interface LoginProps {
  onLoginSuccess: (user: User) => void;
  users: User[];
  onBackToPublic: () => void;
  onNavigateToRegister?: () => void;
  logoutMessage?: string;
}

export function LoginScreen({ onLoginSuccess, users, onBackToPublic, onNavigateToRegister, logoutMessage }: LoginProps) {
  const [username, setUsername] = useState('sdm_diklat');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [infoNotice, setInfoNotice] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setInfoNotice('');
    if (!username.trim() || !password.trim()) {
      setError('Mohon lengkapi email/username dan password Anda!');
      return;
    }
    const query = username.trim().toLowerCase();
    const found = users.find(
      u => u.username.toLowerCase() === query || u.email.toLowerCase() === query
    );
    if (found) {
      setError('');
      onLoginSuccess(found);
    } else {
      setError('Kombinasi email/username atau password tidak cocok! Gunakan opsi login cepat di bawah.');
    }
  };

  const handleQuickLogin = (userRole: Role) => {
    setInfoNotice('');
    const found = users.find(u => u.peran === userRole);
    if (found) {
      setUsername(found.username);
      setPassword('password123');
      onLoginSuccess(found);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-md w-full mx-auto space-y-6">
        <div>
          <button
            type="button"
            onClick={onBackToPublic}
            className="btn btn-ghost btn-sm gap-1.5 text-base-content/70"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali ke Portal Publik
          </button>
        </div>

        {/* Branding Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary text-primary-content font-bold text-base tracking-tight">
            C&amp;N
          </div>
          <h2 className="text-2xl font-semibold text-base-content tracking-tight">
            SIM Cak &amp; Ning Surabaya
          </h2>
          <p className="text-sm text-base-content/60">
            Sistem Informasi Manajemen Penugasan Duta Wisata Kota Surabaya
          </p>
        </div>

        {/* Card Box */}
        <div className="card bg-base-100 border border-base-300 rounded-lg">
          <div className="card-body p-6 sm:p-8 space-y-4">
            {logoutMessage && (
              <div className="alert alert-success text-xs py-2.5 px-3 rounded-lg">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{logoutMessage}</span>
              </div>
            )}

            {error && (
              <div className="alert alert-error text-xs py-2.5 px-3 rounded-lg">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {infoNotice && (
              <div className="alert alert-info text-xs py-2.5 px-3 rounded-lg flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  <Info className="w-4 h-4 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{infoNotice}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setInfoNotice('')}
                  className="btn btn-ghost btn-xs"
                >
                  Tutup
                </button>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-base-content/80">
                  Email atau Username
                </label>
                <label className="input input-bordered flex items-center gap-2 w-full">
                  <UserIcon className="w-4 h-4 text-base-content/40 shrink-0" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Contoh: sdm_diklat atau talent_cak_adi"
                    className="grow text-sm"
                  />
                </label>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-base-content/80">
                  Kata Sandi
                </label>
                <label className="input input-bordered flex items-center gap-2 w-full">
                  <Lock className="w-4 h-4 text-base-content/40 shrink-0" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="grow text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="btn btn-ghost btn-xs btn-square text-base-content/50"
                    aria-label="Tampilkan sandi"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </label>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 text-xs text-base-content/70 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="checkbox checkbox-primary checkbox-xs"
                  />
                  <span>Ingat Sesi Saya</span>
                </label>

                <button
                  type="button"
                  onClick={() => setInfoNotice('Bantuan Akses: Silakan gunakan akun demo 1-Klik Masuk di bawah, atau hubungi Sie SDM & Diklat di Sekretariat Balai Pemuda Surabaya.')}
                  className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                >
                  Lupa Sandi?
                </button>
              </div>

              <button
                type="submit"
                className="btn btn-primary w-full"
              >
                <Lock className="w-4 h-4" />
                <span>Masuk ke Sistem</span>
              </button>
            </form>

            {/* Quick Demo Login Picker */}
            <div className="pt-4 border-t border-base-300 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-base-content/60">
                  Akses Cepat Demo
                </span>
                <span className="badge badge-outline badge-xs font-mono">
                  Demo Mode
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-left">
                {[
                  { role: 'SDM' as Role, name: 'Cak Dimas (SDM)', desc: 'Sie SDM & Diklat' },
                  { role: 'Humas' as Role, name: 'Ning Syafira (Humas)', desc: 'Sie Kemitraan' },
                  { role: 'Talent' as Role, name: 'Cak Aditya (Talent)', desc: 'Duta Wisata Aktif' },
                  { role: 'Bendahara' as Role, name: 'Cak Reza (Bendahara)', desc: 'Sie Keuangan & Honor' },
                  { role: 'External' as Role, name: 'Disbudpar (External)', desc: 'Mitra / Client' },
                  { role: 'Ketua Umum' as Role, name: 'Cak Sandy (Ketum)', desc: 'Pengawasan Eksekutif' }
                ].map((item) => (
                  <button
                    key={item.role}
                    type="button"
                    onClick={() => handleQuickLogin(item.role)}
                    className="p-2.5 rounded-lg border border-base-300 bg-base-200/60 hover:bg-base-200 hover:border-primary/50 text-left cursor-pointer transition-colors"
                  >
                    <div className="text-xs font-semibold text-base-content truncate">{item.name}</div>
                    <div className="text-[11px] text-base-content/60 truncate">{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {onNavigateToRegister && (
              <div className="pt-4 border-t border-base-300 text-center">
                <p className="text-xs text-base-content/70">
                  Instansi / Client baru ingin mengajukan kegiatan?{' '}
                  <button
                    type="button"
                    onClick={onNavigateToRegister}
                    className="font-semibold text-primary hover:underline cursor-pointer"
                  >
                    Daftar Akun External
                  </button>
                </p>
              </div>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-base-content/50">
          Sekretariat: Gedung Balai Pemuda Lt. 2, Jl. Gubernur Suryo No. 15, Surabaya
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// 1B. HALAMAN REGISTRASI AKUN EXTERNAL / CLIENT (NO AUTH)
// ============================================================================
interface RegisterExternalProps {
  onRegisterSuccess: (data: {
    namaInstansi: string;
    kontakPerson: string;
    email: string;
    telepon: string;
    alamat: string;
    password: string;
  }) => void;
  onBackToLogin: () => void;
  onBackToPublic: () => void;
  existingEmails: string[];
}

export function RegisterExternalScreen({
  onRegisterSuccess,
  onBackToLogin,
  onBackToPublic,
  existingEmails
}: RegisterExternalProps) {
  const [namaInstansi, setNamaInstansi] = useState('');
  const [kontakPerson, setKontakPerson] = useState('');
  const [email, setEmail] = useState('');
  const [telepon, setTelepon] = useState('');
  const [alamat, setAlamat] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!namaInstansi.trim() || !kontakPerson.trim() || !email.trim() || !telepon.trim() || !password.trim()) {
      setError('Mohon lengkapi seluruh kolom wajib pendaftaran akun External / Client.');
      return;
    }
    if (password.length < 6) {
      setError('Password minimal terdiri dari 6 karakter.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Konfirmasi password tidak cocok dengan password yang dimasukkan.');
      return;
    }
    if (existingEmails.some((em) => em.toLowerCase() === email.trim().toLowerCase())) {
      setError('Email tersebut sudah terdaftar di sistem. Silakan gunakan halaman Login.');
      return;
    }

    onRegisterSuccess({
      namaInstansi: namaInstansi.trim(),
      kontakPerson: kontakPerson.trim(),
      email: email.trim(),
      telepon: telepon.trim(),
      alamat: alamat.trim() || 'Surabaya, Jawa Timur',
      password
    });
  };

  return (
    <div className="min-h-[85vh] bg-base-200 flex items-center justify-center py-10 px-4">
      <div className="max-w-lg w-full space-y-4">
        <button
          type="button"
          onClick={onBackToPublic}
          className="btn btn-ghost btn-sm gap-1.5 text-base-content/70"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda Publik
        </button>

        <div className="card bg-base-100 border border-base-300 rounded-lg">
          <div className="card-body p-6 sm:p-8 space-y-5">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 mx-auto rounded-lg bg-primary text-primary-content flex items-center justify-center">
                <UserPlus className="w-6 h-6" />
              </div>
              <div className="badge badge-outline badge-sm gap-1">
                <Building2 className="w-3 h-3" /> Registrasi Mitra External / Client
              </div>
              <h2 className="text-xl font-semibold text-base-content">Buat Akun Instansi Mitra</h2>
              <p className="text-xs text-base-content/60">
                Daftarkan instansi atau perusahaan Anda untuk mengajukan penugasan resmi Duta Wisata Cak &amp; Ning Surabaya.
              </p>
            </div>

            {error && (
              <div className="alert alert-error text-xs py-2.5 px-3 rounded-lg">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-base-content/80">
                  Nama Instansi / Perusahaan *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: PT Grand City Mall Surabaya / Dinas Pariwisata"
                  value={namaInstansi}
                  onChange={(e) => setNamaInstansi(e.target.value)}
                  className="input input-bordered w-full text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-base-content/80">
                  Kontak Person (PIC) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Ibu Sarah Kusuma, S.I.Kom"
                  value={kontakPerson}
                  onChange={(e) => setKontakPerson(e.target.value)}
                  className="input input-bordered w-full text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-base-content/80">Email Resmi *</label>
                  <input
                    type="email"
                    required
                    placeholder="event@instansi.go.id"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input input-bordered w-full text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-base-content/80">No. Telepon / WhatsApp *</label>
                  <input
                    type="text"
                    required
                    placeholder="0812-3456-7890"
                    value={telepon}
                    onChange={(e) => setTelepon(e.target.value)}
                    className="input input-bordered w-full text-sm font-mono tabular-nums"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-base-content/80">
                  Alamat Sekretariat / Kantor (Opsional)
                </label>
                <input
                  type="text"
                  placeholder="Jl. Gubeng Pojok No. 1, Surabaya"
                  value={alamat}
                  onChange={(e) => setAlamat(e.target.value)}
                  className="input input-bordered w-full text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-base-content/80">Password *</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="Minimal 6 karakter"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="input input-bordered w-full pr-10 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="btn btn-ghost btn-xs btn-square absolute right-2 top-1/2 -translate-y-1/2 text-base-content/50"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-base-content/80">Konfirmasi Password *</label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Ulangi password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="input input-bordered w-full text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary w-full mt-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                Daftarkan Akun &amp; Masuk
              </button>
            </form>

            <div className="pt-4 border-t border-base-300 text-center">
              <p className="text-xs text-base-content/70">
                Sudah memiliki akun?{' '}
                <button
                  type="button"
                  onClick={onBackToLogin}
                  className="font-semibold text-primary hover:underline cursor-pointer"
                >
                  Masuk ke Sistem
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. HALAMAN UPDATE PROFIL (HIGH-FIDELITY)
// ============================================================================
interface ProfileProps {
  user: User;
  onSaveProfile: (updated: User) => void;
  onBackToDashboard: () => void;
}

export function ProfileScreen({ user, onSaveProfile, onBackToDashboard }: ProfileProps) {
  const [nama, setNama] = useState(user.nama);
  const [email, setEmail] = useState(user.email);
  const [telepon, setTelepon] = useState(user.telepon);
  const [fotoPreview, setFotoPreview] = useState<string>(
    user.foto && (user.foto.startsWith('data:') || user.foto.startsWith('http') || user.foto.startsWith('blob:'))
      ? user.foto
      : ''
  );
  const [fotoFileName, setFotoFileName] = useState<string>('');
  const [spesialisasi, setSpesialisasi] = useState(user.spesialisasi || 'Protokoler & Public Speaking');
  const [bio, setBio] = useState(user.bio || 'Duta Wisata Cak & Ning Surabaya aktif mempromosikan pariwisata Kota Pahlawan.');
  const [portofolioLink, setPortofolioLink] = useState(user.portofolioLink || 'https://instagram.com/cakningsby');
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFotoFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');

    if (newPassword && newPassword !== confirmPassword) {
      setPasswordError('Konfirmasi kata sandi baru tidak sesuai!');
      return;
    }

    onSaveProfile({
      ...user,
      nama,
      email,
      telepon,
      foto: fotoPreview || user.foto,
      spesialisasi,
      bio,
      portofolioLink
    });

    setIsSaved(true);
    setOldPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setTimeout(() => setIsSaved(false), 4000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-base-300 pb-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={onBackToDashboard}
            className="btn btn-ghost btn-xs px-0 text-base-content/60 hover:text-primary"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Halaman Utama
          </button>
          <h2 className="text-2xl font-semibold text-base-content tracking-tight">
            Pengaturan &amp; Profil Akun
          </h2>
          <p className="text-sm text-base-content/60">
            Perbarui data diri, keahlian, dan kata sandi akun sistem penugasan Anda.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="badge badge-primary badge-outline font-medium">{user.peran}</span>
          <span className="badge badge-success badge-outline font-medium">{user.status}</span>
        </div>
      </div>

      {isSaved && (
        <div className="alert alert-success text-sm rounded-lg">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <div>
            <p className="font-semibold">Profil Berhasil Diperbarui</p>
            <p className="text-xs opacity-90">Perubahan data diri Anda telah disimpan dan disinkronkan ke dalam sistem.</p>
          </div>
        </div>
      )}

      {passwordError && (
        <div className="alert alert-error text-sm rounded-lg">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>{passwordError}</span>
        </div>
      )}

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Card 1: Avatar & Identity Overview */}
        <div className="card bg-base-100 border border-base-300 rounded-lg">
          <div className="card-body p-6 space-y-5">
            <div className="flex items-center gap-2 pb-3 border-b border-base-300">
              <Shield className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-base-content">Identitas Duta / Pengurus</h3>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <div className="flex flex-col items-center gap-2.5 shrink-0">
                <div className="w-24 h-24 rounded-lg bg-primary text-primary-content flex items-center justify-center font-semibold text-2xl border border-base-300 overflow-hidden">
                  {fotoPreview ? (
                    <img src={fotoPreview} alt={nama} className="w-full h-full object-cover" />
                  ) : (
                    nama.split(' ').map(n => n[0]).slice(0, 2).join('')
                  )}
                </div>
                <label className="btn btn-outline btn-xs gap-1.5">
                  <Camera className="w-3.5 h-3.5" />
                  <span>Upload Foto</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />
                </label>
                <span className="text-[11px] text-base-content/50 font-mono max-w-[120px] truncate text-center">
                  {fotoFileName || (fotoPreview ? 'Foto tersimpan' : 'JPG / PNG maks 2MB')}
                </span>
              </div>

              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-base-content/80">
                    Nama Lengkap &amp; Gelar
                  </label>
                  <input
                    type="text"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    className="input input-bordered input-sm w-full"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-base-content/80">
                    Username Akun
                  </label>
                  <input
                    type="text"
                    value={user.username}
                    disabled
                    className="input input-bordered input-sm w-full font-mono bg-base-200 text-base-content/60"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-base-content/80">
                    Alamat Email Resmi
                  </label>
                  <label className="input input-bordered input-sm flex items-center gap-2 w-full">
                    <Mail className="w-3.5 h-3.5 text-base-content/40 shrink-0" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="grow"
                      required
                    />
                  </label>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-base-content/80">
                    Nomor WhatsApp / Telepon
                  </label>
                  <label className="input input-bordered input-sm flex items-center gap-2 w-full">
                    <Phone className="w-3.5 h-3.5 text-base-content/40 shrink-0" />
                    <input
                      type="text"
                      value={telepon}
                      onChange={(e) => setTelepon(e.target.value)}
                      className="grow font-mono tabular-nums"
                      required
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Keahlian & Sosial Media */}
        <div className="card bg-base-100 border border-base-300 rounded-lg">
          <div className="card-body p-6 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-base-300">
              <Award className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-base-content">Profil Profesional &amp; Sosial Media</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-base-content/80">
                  Keahlian / Spesialisasi Tugas
                </label>
                <input
                  type="text"
                  value={spesialisasi}
                  onChange={(e) => setSpesialisasi(e.target.value)}
                  placeholder="Misal: MC Protokoler Bilingual, Guide Heritage"
                  className="input input-bordered input-sm w-full"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-base-content/80">
                  Link Portofolio / Instagram
                </label>
                <label className="input input-bordered input-sm flex items-center gap-2 w-full">
                  <Globe className="w-3.5 h-3.5 text-base-content/40 shrink-0" />
                  <input
                    type="text"
                    value={portofolioLink}
                    onChange={(e) => setPortofolioLink(e.target.value)}
                    placeholder="https://instagram.com/username"
                    className="grow"
                  />
                </label>
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <label className="block text-xs font-semibold text-base-content/80">
                  Biodata Singkat (Bio)
                </label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="textarea textarea-bordered w-full text-sm"
                  placeholder="Tuliskan pengalaman atau moto kepengurusan Anda..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Keamanan & Ganti Sandi */}
        <div className="card bg-base-100 border border-base-300 rounded-lg">
          <div className="card-body p-6 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-base-300">
              <Key className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-base-content">Keamanan Akun &amp; Sandi</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-base-content/80">
                  Kata Sandi Lama
                </label>
                <input
                  type="password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input input-bordered input-sm w-full"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-base-content/80">
                  Kata Sandi Baru
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimal 8 karakter"
                  className="input input-bordered input-sm w-full"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-base-content/80">
                  Konfirmasi Sandi Baru
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ulangi sandi baru"
                  className="input input-bordered input-sm w-full"
                />
              </div>
            </div>
            <p className="text-xs text-base-content/50">
              Biarkan kolom kata sandi kosong jika Anda hanya ingin memperbarui biodata atau kontak.
            </p>
          </div>
        </div>

        {/* Action bar */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onBackToDashboard}
            className="btn btn-ghost btn-sm"
          >
            Batal
          </button>
          <button
            type="submit"
            className="btn btn-primary btn-sm"
          >
            <Save className="w-4 h-4" /> Simpan Perubahan Profil
          </button>
        </div>
      </form>
    </div>
  );
}

// ============================================================================
// 3. HALAMAN PUSAT NOTIFIKASI SISTEM (HIGH-FIDELITY)
// ============================================================================
interface NotificationProps {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  activeRole: Role;
  onBackToDashboard: () => void;
  onActionClick?: (notif: Notification) => void;
}

export function NotificationScreen({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  activeRole,
  onBackToDashboard
}: NotificationProps) {
  const [filterType, setFilterType] = useState<'ALL' | 'UNREAD' | 'ASSIGNMENT' | 'FINANCE'>('ALL');

  const roleNotifications = notifications.filter(
    n => n.penerimaRole === activeRole || n.penerimaRole === 'SDM'
  );

  const filtered = roleNotifications.filter(n => {
    if (filterType === 'UNREAD') return !n.dibaca;
    if (filterType === 'ASSIGNMENT') return n.pesan.toLowerCase().includes('tugas') || n.pesan.toLowerCase().includes('penugasan') || n.pesan.toLowerCase().includes('plotting');
    if (filterType === 'FINANCE') return n.pesan.toLowerCase().includes('honor') || n.pesan.toLowerCase().includes('bayar') || n.pesan.toLowerCase().includes('transfer');
    return true;
  });

  const unreadCount = roleNotifications.filter(n => !n.dibaca).length;

  const getIcon = (type: 'info' | 'success' | 'warning') => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="w-4 h-4 text-success shrink-0" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-warning shrink-0" />;
      default:
        return <Info className="w-4 h-4 text-info shrink-0" />;
    }
  };

  const getIconBoxClass = (type: 'info' | 'success' | 'warning') => {
    switch (type) {
      case 'success':
        return 'bg-success/10 border-success/20';
      case 'warning':
        return 'bg-warning/10 border-warning/20';
      default:
        return 'bg-info/10 border-info/20';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-base-300 pb-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={onBackToDashboard}
            className="btn btn-ghost btn-xs px-0 text-base-content/60 hover:text-primary"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Halaman Utama
          </button>
          <div className="flex items-center gap-2.5">
            <h2 className="text-2xl font-semibold text-base-content tracking-tight">
              Pusat Notifikasi Sistem
            </h2>
            {unreadCount > 0 && (
              <span className="badge badge-error badge-sm font-medium tabular-nums">
                {unreadCount} Baru
              </span>
            )}
          </div>
          <p className="text-sm text-base-content/60">
            Pemberitahuan resmi dan alur otomatis untuk peran: <strong className="text-base-content">{activeRole}</strong>
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={onMarkAllAsRead}
            className="btn btn-outline btn-sm self-start sm:self-auto"
          >
            <Check className="w-3.5 h-3.5" /> Tandai Semua Telah Dibaca
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setFilterType('ALL')}
          className={`btn btn-sm ${filterType === 'ALL' ? 'btn-primary' : 'btn-outline border-base-300 bg-base-100'}`}
        >
          Semua ({roleNotifications.length})
        </button>

        <button
          type="button"
          onClick={() => setFilterType('UNREAD')}
          className={`btn btn-sm ${filterType === 'UNREAD' ? 'btn-primary' : 'btn-outline border-base-300 bg-base-100'}`}
        >
          <span>Belum Dibaca</span>
          {unreadCount > 0 && (
            <span className="badge badge-error badge-xs tabular-nums">{unreadCount}</span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setFilterType('ASSIGNMENT')}
          className={`btn btn-sm ${filterType === 'ASSIGNMENT' ? 'btn-primary' : 'btn-outline border-base-300 bg-base-100'}`}
        >
          Penugasan &amp; Jadwal
        </button>

        <button
          type="button"
          onClick={() => setFilterType('FINANCE')}
          className={`btn btn-sm ${filterType === 'FINANCE' ? 'btn-primary' : 'btn-outline border-base-300 bg-base-100'}`}
        >
          Keuangan &amp; Honor
        </button>
      </div>

      {/* Notifications List */}
      <div className="space-y-2.5">
        {filtered.length === 0 ? (
          <div className="card bg-base-100 border border-base-300 rounded-lg p-12 text-center space-y-2">
            <Bell className="w-8 h-8 text-base-content/30 mx-auto" />
            <h4 className="text-sm font-semibold text-base-content">Tidak ada notifikasi dalam filter ini</h4>
            <p className="text-xs text-base-content/60 max-w-sm mx-auto">
              Semua instruksi atau informasi terbaru terkait penugasan Anda telah terselesaikan.
            </p>
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className={`card bg-base-100 border rounded-lg p-4 flex-row items-start justify-between gap-4 ${
                item.dibaca
                  ? 'border-base-300 opacity-75'
                  : 'border-base-300 border-l-4 border-l-primary'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg border ${getIconBoxClass(item.tipe)}`}>
                  {getIcon(item.tipe)}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-base-content/50 tabular-nums">
                      {item.tanggal}
                    </span>
                    {!item.dibaca && (
                      <span className="badge badge-primary badge-xs">Baru</span>
                    )}
                    <span className="badge badge-outline badge-xs font-mono">
                      {item.penerimaRole}
                    </span>
                  </div>

                  <p className={`text-sm ${item.dibaca ? 'text-base-content/70' : 'text-base-content font-medium'}`}>
                    {item.pesan}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {!item.dibaca && (
                  <button
                    type="button"
                    onClick={() => onMarkAsRead(item.id)}
                    className="btn btn-ghost btn-xs btn-square border border-base-300"
                    title="Tandai telah dibaca"
                  >
                    <Check className="w-4 h-4 text-success" />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
