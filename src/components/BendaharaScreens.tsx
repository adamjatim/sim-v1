import React, { useState } from 'react';
import { Penugasan } from '../types';
import { 
  DollarSign, 
  Send, 
  CheckCircle2, 
  Clock, 
  CreditCard, 
  FileCheck, 
  X,
  Building,
  Check,
  Edit3,
  AlertTriangle,
  Trash2,
  Ban,
  Printer,
  Info,
  Calendar,
  MapPin,
  AlertCircle,
  Upload
} from 'lucide-react';

// ============================================================================
// 1. DASHBOARD BENDAHARA (3 Kartu Statistik)
// ============================================================================
interface BendaharaDashboardProps {
  penugasanList: Penugasan[];
  onNavigateToScreen: (screenId: string) => void;
}

export function BendaharaDashboard({
  penugasanList,
  onNavigateToScreen
}: BendaharaDashboardProps) {
  const pendingCount = penugasanList.filter(p => p.statusBayar !== 'Lunas' && p.statusBayar !== 'Ditolak' && p.statusBayar !== 'Dibatalkan').length;
  const totalPaid = penugasanList
    .filter(p => p.statusBayar === 'Lunas')
    .reduce((sum, p) => sum + (p.honor || 0), 0);

  return (
    <div className="space-y-6 font-sans">
      <div className="border-b border-base-300 pb-4">
        <h2 className="text-2xl font-bold text-base-content">Dashboard Bendahara</h2>
        <p className="text-xs text-base-content/60 mt-1">Pemantauan kas operasional, saldo hibah/sponsor, dan antrean transfer honorarium penugasan.</p>
      </div>

      {/* 3 Kartu Statistik */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-base-100 rounded-lg p-6 border border-base-300 flex-row items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-base-content/60 font-semibold uppercase tracking-wider">Total Penerimaan Kas</span>
            <span className="text-2xl font-bold text-base-content font-mono tabular-nums block">Rp 125.000.000</span>
            <p className="text-xs text-base-content/60">Hibah APBD &amp; Sponsorship</p>
          </div>
          <div className="w-12 h-12 rounded-lg bg-base-200 border border-base-300 text-primary flex items-center justify-center shrink-0">
            <Building className="w-6 h-6" />
          </div>
        </div>

        <div 
          onClick={() => onNavigateToScreen('BENDAHARA_PAYMENT_LIST')}
          className="card bg-base-100 rounded-lg p-6 border border-base-300 hover:border-primary transition-colors cursor-pointer flex-row items-center justify-between"
        >
          <div className="space-y-1">
            <span className="text-xs text-base-content/60 font-semibold uppercase tracking-wider">Menunggu Transfer</span>
            <span className="text-3xl font-bold text-warning font-mono tabular-nums block">{pendingCount} Penugasan</span>
            <p className="text-xs text-base-content/60">Siap Ditransfer ke Rekening</p>
          </div>
          <div className="w-12 h-12 rounded-lg bg-base-200 border border-base-300 text-warning flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div 
          onClick={() => onNavigateToScreen('BENDAHARA_PAYMENT_LIST')}
          className="card bg-base-100 rounded-lg p-6 border border-base-300 hover:border-primary transition-colors cursor-pointer flex-row items-center justify-between"
        >
          <div className="space-y-1">
            <span className="text-xs text-base-content/60 font-semibold uppercase tracking-wider">Honor Dibayarkan</span>
            <span className="text-2xl font-bold text-success font-mono tabular-nums block">
              Rp {totalPaid.toLocaleString('id-ID')}
            </span>
            <p className="text-xs text-base-content/60">Telah Ditransfer &amp; Lunas</p>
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
// 2. HALAMAN DAFTAR PEMBAYARAN BENDAHARA (INTERAKTIF & FLEKSIBEL)
// ============================================================================
interface BendaharaPaymentListProps {
  penugasanList: Penugasan[];
  onSavePayment: (
    penugasanId: string, 
    nominal: number, 
    tanggal: string, 
    buktiFile: string,
    bank?: string,
    noRek?: string,
    catatan?: string
  ) => void;
  onUpdatePayment?: (penugasanId: string, updatedData: Partial<Penugasan>) => void;
  onRejectPayment?: (penugasanId: string, alasan: string) => void;
  onVoidPayment?: (penugasanId: string, alasan: string) => void;
  onDeletePayment?: (penugasanId: string) => void;
}

export function BendaharaPaymentList({
  penugasanList,
  onSavePayment,
  onUpdatePayment,
  onRejectPayment,
  onVoidPayment,
  onDeletePayment
}: BendaharaPaymentListProps) {
  // Selection states
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);

  // Modals states
  const [detailModalItem, setDetailModalItem] = useState<Penugasan | null>(null);
  const [processModalItem, setProcessModalItem] = useState<Penugasan | null>(null);
  const [editModalItem, setEditModalItem] = useState<Penugasan | null>(null);
  const [rejectModalItem, setRejectModalItem] = useState<Penugasan | null>(null);
  const [deleteModalItem, setDeleteModalItem] = useState<Penugasan | null>(null);
  const [voucherModalItem, setVoucherModalItem] = useState<Penugasan | null>(null);

  // Form states for Process Payment
  const [processBank, setProcessBank] = useState('Bank Jatim');
  const [processRekening, setProcessRekening] = useState('');
  const [processNominal, setProcessNominal] = useState(350000);
  const [processTanggal, setProcessTanggal] = useState(new Date().toISOString().split('T')[0]);
  const [processBuktiFile, setProcessBuktiFile] = useState('bukti_transfer_bankjatim_2026.jpg');
  const [processBuktiPreview, setProcessBuktiPreview] = useState<string | null>(null);
  const [processCatatan, setProcessCatatan] = useState('');

  // Form states for Edit Payment
  const [editBank, setEditBank] = useState('Bank Jatim');
  const [editRekening, setEditRekening] = useState('');
  const [editNominal, setEditNominal] = useState(350000);
  const [editTanggal, setEditTanggal] = useState('');
  const [editBuktiFile, setEditBuktiFile] = useState('');
  const [editCatatan, setEditCatatan] = useState('');

  // Form states for Reject / Cancel Payment
  const [alasanPenolakan, setAlasanPenolakan] = useState('');
  const [quickReason, setQuickReason] = useState('');

  // Delete modal mode
  const [deleteActionType, setDeleteActionType] = useState<'void' | 'reset'>('void');
  const [deleteReason, setDeleteReason] = useState('Data penugasan pembayaran keliru / telah dibatalkan');

  // Filter tab
  const [filterStatus, setFilterStatus] = useState<'semua' | 'pending' | 'lunas' | 'ditolak'>('semua');

  // Toast feedback message
  const [toastMessage, setToastMessage] = useState<{ type: 'success' | 'warning' | 'info'; text: string } | null>(null);

  const showToast = (type: 'success' | 'warning' | 'info', text: string) => {
    setToastMessage({ type, text });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // 12 data dummy penugasan
  const list12 = penugasanList.slice(0, 12);

  // Filtered items
  const filteredList = list12.filter(item => {
    if (filterStatus === 'pending') {
      return item.statusBayar !== 'Lunas' && item.statusBayar !== 'Ditolak' && item.statusBayar !== 'Dibatalkan';
    }
    if (filterStatus === 'lunas') {
      return item.statusBayar === 'Lunas';
    }
    if (filterStatus === 'ditolak') {
      return item.statusBayar === 'Ditolak' || item.statusBayar === 'Dibatalkan';
    }
    return true;
  });

  // Handle open process modal
  const handleOpenProcess = (p: Penugasan) => {
    setProcessModalItem(p);
    setProcessNominal(p.honor || 350000);
    setProcessBank(p.bankTujuan || 'Bank Jatim');
    setProcessRekening(p.rekeningTujuan || `001-298374-1 (a.n. ${p.talentNama})`);
    setProcessTanggal(new Date().toISOString().split('T')[0]);
    setProcessBuktiFile(`bukti_tf_${p.id}_${Date.now().toString().slice(-4)}.jpg`);
    setProcessBuktiPreview(null);
    setProcessCatatan(p.catatanBendahara || '');
  };

  // Handle file upload bukti transfer
  const handleProcessBuktiUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProcessBuktiFile(file.name);
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setProcessBuktiPreview(reader.result);
        }
      };
      reader.readAsDataURL(file);
    } else {
      setProcessBuktiPreview(null);
    }
  };

  // Handle submit process payment
  const handleSubmitProcess = (e: React.FormEvent) => {
    e.preventDefault();
    if (!processModalItem) return;

    const potongan = Math.round((processNominal || 0) * 0.1);
    const honorBersih = (processNominal || 0) - potongan;

    onSavePayment(
      processModalItem.id,
      processNominal,
      processTanggal,
      processBuktiFile,
      processBank,
      processRekening,
      processCatatan
    );

    showToast(
      'success',
      `Pembayaran ${processModalItem.talentNama} diverifikasi! Fee Kotor Rp ${processNominal.toLocaleString('id-ID')} • Potongan 10% Rp ${potongan.toLocaleString('id-ID')} • Honor Bersih Rp ${honorBersih.toLocaleString('id-ID')}.`
    );
    setProcessModalItem(null);
    setProcessBuktiPreview(null);
  };

  // Handle open edit modal
  const handleOpenEdit = (p: Penugasan) => {
    setEditModalItem(p);
    setEditNominal(p.honor || 350000);
    setEditBank(p.bankTujuan || 'Bank Jatim');
    setEditRekening(p.rekeningTujuan || `001-298374-1 (a.n. ${p.talentNama})`);
    setEditTanggal(p.tanggalBayar || new Date().toISOString().split('T')[0]);
    setEditBuktiFile(p.buktiBayar || `bukti_${p.id}.jpg`);
    setEditCatatan(p.catatanBendahara || '');
  };

  // Handle submit edit
  const handleSubmitEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editModalItem) return;

    if (onUpdatePayment) {
      onUpdatePayment(editModalItem.id, {
        honor: editNominal,
        bankTujuan: editBank,
        rekeningTujuan: editRekening,
        tanggalBayar: editTanggal,
        buktiBayar: editBuktiFile,
        catatanBendahara: editCatatan
      });
    }

    showToast('success', `Data pembayaran ${editModalItem.talentNama} berhasil diperbarui.`);
    setEditModalItem(null);
    if (detailModalItem?.id === editModalItem.id) {
      setDetailModalItem({
        ...detailModalItem,
        honor: editNominal,
        bankTujuan: editBank,
        rekeningTujuan: editRekening,
        tanggalBayar: editTanggal,
        buktiBayar: editBuktiFile,
        catatanBendahara: editCatatan
      });
    }
  };

  // Handle open reject modal
  const handleOpenReject = (p: Penugasan) => {
    setRejectModalItem(p);
    setAlasanPenolakan('');
    setQuickReason('');
  };

  // Handle submit reject
  const handleSubmitReject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectModalItem) return;

    const finalReason = quickReason 
      ? (alasanPenolakan ? `${quickReason}: ${alasanPenolakan}` : quickReason)
      : (alasanPenolakan || 'Pencairan ditolak oleh Bendahara.');

    if (onRejectPayment) {
      onRejectPayment(rejectModalItem.id, finalReason);
    }

    showToast('warning', `Pencairan honorarium ${rejectModalItem.talentNama} ditolak. Catatan penolakan telah disimpan.`);
    setRejectModalItem(null);
    if (detailModalItem?.id === rejectModalItem.id) {
      setDetailModalItem({
        ...detailModalItem,
        statusBayar: 'Ditolak',
        catatanBendahara: finalReason
      });
    }
  };

  // Handle open delete / void modal
  const handleOpenDelete = (p: Penugasan) => {
    setDeleteModalItem(p);
    setDeleteActionType('void');
    setDeleteReason('Transaksi dibatalkan / void koreksi administrasi');
  };

  // Handle submit delete / void
  const handleSubmitDelete = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deleteModalItem) return;

    if (deleteActionType === 'void') {
      if (onVoidPayment) {
        onVoidPayment(deleteModalItem.id, deleteReason);
      }
      showToast('warning', `Transaksi honorarium #${deleteModalItem.id} resmi di-Void (Dibatalkan) sesuai kaidah akuntansi.`);
    } else {
      if (onDeletePayment) {
        onDeletePayment(deleteModalItem.id);
      }
      showToast('info', `Entri pembayaran #${deleteModalItem.id} berhasil dibersihkan dan direset ke status Belum Dibayar.`);
    }

    setDeleteModalItem(null);
    if (detailModalItem?.id === deleteModalItem.id) {
      setDetailModalItem(null);
    }
  };

  const getStatusBadge = (statusBayar?: string) => {
    switch (statusBayar) {
      case 'Lunas':
        return (
          <span className="badge badge-success badge-outline badge-sm font-semibold gap-1">
            <CheckCircle2 className="w-3 h-3" /> Lunas
          </span>
        );
      case 'Ditolak':
        return (
          <span className="badge badge-error badge-outline badge-sm font-semibold gap-1">
            <AlertTriangle className="w-3 h-3" /> Ditolak
          </span>
        );
      case 'Dibatalkan':
        return (
          <span className="badge badge-neutral badge-outline badge-sm font-semibold gap-1">
            <Ban className="w-3 h-3" /> Void / Batal
          </span>
        );
      default:
        return (
          <span className="badge badge-warning badge-outline badge-sm font-semibold gap-1">
            <Clock className="w-3 h-3" /> Menunggu Transfer
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 font-sans relative">
      {/* Toast Feedback Banner */}
      {toastMessage && (
        <div className={`fixed top-4 right-4 z-50 alert rounded-lg shadow-sm py-3 px-4 text-xs font-semibold w-auto max-w-md ${
          toastMessage.type === 'success' 
            ? 'alert-success' 
            : toastMessage.type === 'warning'
            ? 'alert-warning'
            : 'alert-info'
        }`}>
          {toastMessage.type === 'success' && <Check className="w-4 h-4 shrink-0" />}
          {toastMessage.type === 'warning' && <AlertTriangle className="w-4 h-4 shrink-0" />}
          {toastMessage.type === 'info' && <Info className="w-4 h-4 shrink-0" />}
          <span>{toastMessage.text}</span>
          <button onClick={() => setToastMessage(null)} className="btn btn-ghost btn-xs btn-square">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Header Halaman */}
      <div className="border-b border-base-300 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold text-base-content">Daftar Pembayaran Honorarium</h2>
            <span className="badge badge-outline badge-sm font-mono uppercase">
              Sie Bendahara
            </span>
          </div>
          <p className="text-xs text-base-content/60 mt-1">
            Pencairan kas honorarium duta wisata Cak &amp; Ning Surabaya. Klik baris untuk melihat rincian pembayaran.
          </p>
        </div>

        {/* Filter Tab */}
        <div className="flex items-center bg-base-200 p-1 rounded-lg border border-base-300 text-xs">
          <button
            onClick={() => setFilterStatus('semua')}
            className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${
              filterStatus === 'semua' ? 'bg-base-100 text-base-content border border-base-300' : 'text-base-content/60 hover:text-base-content'
            }`}
          >
            Semua ({list12.length})
          </button>
          <button
            onClick={() => setFilterStatus('pending')}
            className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${
              filterStatus === 'pending' ? 'bg-base-100 text-warning border border-base-300' : 'text-base-content/60 hover:text-base-content'
            }`}
          >
            Menunggu ({list12.filter(p => p.statusBayar !== 'Lunas' && p.statusBayar !== 'Ditolak' && p.statusBayar !== 'Dibatalkan').length})
          </button>
          <button
            onClick={() => setFilterStatus('lunas')}
            className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${
              filterStatus === 'lunas' ? 'bg-base-100 text-success border border-base-300' : 'text-base-content/60 hover:text-base-content'
            }`}
          >
            Lunas ({list12.filter(p => p.statusBayar === 'Lunas').length})
          </button>
          <button
            onClick={() => setFilterStatus('ditolak')}
            className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${
              filterStatus === 'ditolak' ? 'bg-base-100 text-error border border-base-300' : 'text-base-content/60 hover:text-base-content'
            }`}
          >
            Ditolak/Batal ({list12.filter(p => p.statusBayar === 'Ditolak' || p.statusBayar === 'Dibatalkan').length})
          </button>
        </div>
      </div>

      {/* Info Petunjuk Interaksi */}
      <div className="alert bg-base-100 border border-base-300 rounded-lg p-3.5 flex items-start sm:items-center justify-between gap-3 text-xs text-base-content">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-primary shrink-0" />
          <span>
            <strong>Fitur Kelola Pembayaran:</strong> Klik baris mana pun untuk membuka modul detail, opsi edit data, penolakan pencairan, serta cetak voucher kas.
          </span>
        </div>
        <span className="text-[11px] font-mono tabular-nums text-base-content/70 whitespace-nowrap bg-base-200 px-2.5 py-0.5 rounded border border-base-300">
          {filteredList.length} Entri Ditampilkan
        </span>
      </div>

      {/* Tabel Pembayaran */}
      <div className="card bg-base-100 rounded-lg border border-base-300 overflow-visible">
        <div className="overflow-x-auto">
          <table className="table table-sm w-full text-left text-xs">
            <thead>
              <tr className="bg-base-200 text-base-content/70 font-semibold border-b border-base-300 uppercase tracking-wider text-[11px]">
                <th className="p-3.5 w-12 text-center">No</th>
                <th className="p-3.5">Nama Talent &amp; Rekening</th>
                <th className="p-3.5">Nama Kegiatan</th>
                <th className="p-3.5 text-right">Fee Kotor</th>
                <th className="p-3.5 text-center">Status Bayar</th>
                <th className="p-3.5 text-center">Aksi Cepat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-base-300 text-base-content">
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-base-content/50">
                    Tidak ada transaksi pembayaran pada kategori filter ini.
                  </td>
                </tr>
              ) : (
                filteredList.map((item, idx) => {
                  const isPaid = item.statusBayar === 'Lunas';
                  const isRejected = item.statusBayar === 'Ditolak';
                  const isVoid = item.statusBayar === 'Dibatalkan';
                  const isSelected = selectedItemId === item.id;
                  const isHovered = hoveredItemId === item.id;

                  const bankName = item.bankTujuan || 'Bank Jatim';
                  const rekNumber = item.rekeningTujuan || `001-298374-1 (a.n. ${item.talentNama})`;
                  const nominalHonor = item.honor || 350000;

                  return (
                    <tr 
                      key={item.id} 
                      onClick={() => {
                        setSelectedItemId(item.id);
                        setDetailModalItem(item);
                      }}
                      onMouseEnter={() => setHoveredItemId(item.id)}
                      onMouseLeave={() => setHoveredItemId(null)}
                      className={`relative cursor-pointer transition-colors ${
                        isSelected 
                          ? 'bg-primary/5 ring-1 ring-inset ring-primary/40' 
                          : isHovered 
                          ? 'bg-base-200/70' 
                          : 'hover:bg-base-200/50'
                      }`}
                    >
                      <td className="p-3.5 text-center font-mono tabular-nums text-base-content/50 font-semibold">
                        {idx + 1}
                      </td>

                      <td className="p-3.5 relative">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-base-200 border border-base-300 text-primary font-semibold flex items-center justify-center text-xs shrink-0">
                            {item.talentNama.replace('Cak ', '').replace('Ning ', '').charAt(0)}
                          </div>
                          <div>
                            <span className="font-semibold text-base-content block leading-tight hover:text-primary">
                              {item.talentNama}
                            </span>
                            <span className="text-[11px] text-base-content/60 font-mono flex items-center gap-1 mt-0.5">
                              <CreditCard className="w-3 h-3 text-base-content/40" />
                              {bankName} &bull; {rekNumber.split('(')[0].trim()}
                            </span>
                          </div>
                        </div>

                        {/* {isHovered && (
                          <div 
                            className="absolute left-6 top-full z-40 w-72 bg-white rounded-xl shadow-2xl border-2 border-[#1A3C5E] p-3.5 text-xs text-slate-800 pointer-events-none"
                          >
                            ...
                          </div>
                        )} */}
                      </td>

                      <td className="p-3.5 font-medium max-w-xs">
                        <span className="text-base-content line-clamp-1">{item.kegiatanNama}</span>
                        <span className="text-[11px] text-base-content/50 font-mono tabular-nums flex items-center gap-1 mt-0.5">
                          <Calendar className="w-3 h-3" /> {item.tanggal}
                        </span>
                      </td>

                      <td className="p-3.5 text-right font-mono tabular-nums font-semibold text-success whitespace-nowrap">
                        Rp {nominalHonor.toLocaleString('id-ID')}
                      </td>

                      <td className="p-3.5 text-center whitespace-nowrap">
                        {getStatusBadge(item.statusBayar)}
                      </td>

                      <td className="p-3.5 text-center whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-center gap-1">
                          {/* <button
                            onClick={() => {
                              setSelectedItemId(item.id);
                              setDetailModalItem(item);
                            }}
                            title="Buka Detail & Opsi Lengkap"
                            className="btn btn-ghost btn-xs btn-square"
                          >
                            <Eye className="w-4 h-4" />
                          </button> */}

                          {!isPaid && !isRejected && !isVoid && (
                            <button
                              onClick={() => handleOpenProcess(item)}
                              className="btn btn-primary btn-xs rounded-lg font-semibold gap-1"
                            >
                              <Send className="w-3 h-3" /> Bayar
                            </button>
                          )}

                          <button
                            onClick={() => handleOpenEdit(item)}
                            title="Edit Data Pembayaran"
                            className="btn btn-ghost btn-xs btn-square text-base-content/60 hover:text-warning"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>

                          {!isPaid && (
                            <button
                              onClick={() => handleOpenReject(item)}
                              title="Tolak / Batalkan Pencairan"
                              className="btn btn-ghost btn-xs btn-square text-base-content/60 hover:text-error"
                            >
                              <Ban className="w-4 h-4" />
                            </button>
                          )}

                          <button
                            onClick={() => handleOpenDelete(item)}
                            title="Void / Hapus Entri Keliru"
                            className="btn btn-ghost btn-xs btn-square text-base-content/50 hover:text-error"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ============================================================================
          MODAL 1: DETAIL LENGKAP PEMBAYARAN & AUDIT KEUANGAN
      ============================================================================ */}
      {detailModalItem && (
        <div className="modal modal-open bg-black/50">
          <div className="modal-box max-w-xl w-full p-6 rounded-lg border border-base-300 bg-base-100 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start border-b border-base-300 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="badge badge-outline badge-sm font-mono font-semibold">
                    REF #{detailModalItem.id.toUpperCase()}
                  </span>
                  {getStatusBadge(detailModalItem.statusBayar)}
                </div>
                <h3 className="text-lg font-bold text-base-content mt-1.5">Detail Pencairan Honorarium</h3>
                <p className="text-xs text-base-content/60">Kwitansi &amp; audit kas keuangan Sie Bendahara</p>
              </div>
              <button 
                onClick={() => setDetailModalItem(null)} 
                className="btn btn-ghost btn-xs btn-square rounded-lg text-base-content/60"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-4 space-y-4 text-xs">
              <div className="p-4 rounded-lg bg-base-200/60 border border-base-300 space-y-3">
                <div className="flex items-center justify-between border-b border-base-300 pb-2">
                  <span className="text-[10px] uppercase font-semibold text-base-content/50 tracking-wider">Identitas Talent &amp; Rekening</span>
                  <span className="badge badge-success badge-outline badge-xs font-semibold">
                    LPJ SDM: {detailModalItem.laporanStatus || 'Belum Validasi'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-base-content/50 text-[11px] block">Nama Penerima</span>
                    <strong className="text-sm text-base-content block font-semibold">{detailModalItem.talentNama}</strong>
                  </div>
                  <div>
                    <span className="text-base-content/50 text-[11px] block">Bank Tujuan</span>
                    <strong className="text-sm text-base-content block font-semibold">{detailModalItem.bankTujuan || 'Bank Jatim'}</strong>
                  </div>
                  <div className="col-span-2">
                    <span className="text-base-content/50 text-[11px] block">Nomor Rekening &amp; Atas Nama</span>
                    <div className="p-2 bg-base-100 rounded-lg border border-base-300 font-mono text-xs font-semibold text-base-content mt-1 flex items-center justify-between">
                      <span>{detailModalItem.rekeningTujuan || `001-298374-1 (${detailModalItem.talentNama})`}</span>
                      <CreditCard className="w-4 h-4 text-base-content/40" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-base-200/60 border border-base-300 space-y-1.5">
                <span className="text-[10px] uppercase font-semibold text-base-content/50 tracking-wider block">Kegiatan Pariwisata</span>
                <strong className="text-xs text-base-content block">{detailModalItem.kegiatanNama}</strong>
                <div className="flex flex-wrap gap-4 text-base-content/60 text-[11px] pt-1 font-mono tabular-nums">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {detailModalItem.tanggal}</span>
                  <span className="flex items-center gap-1 font-sans"><MapPin className="w-3.5 h-3.5" /> {detailModalItem.lokasi}</span>
                </div>
              </div>

              {(() => {
                const feeKotor = detailModalItem.honor || 350000;
                const potongan10 = Math.round(feeKotor * 0.1);
                const honorBersih = feeKotor - potongan10;
                return (
                  <div className="p-4 rounded-lg bg-base-200/60 border border-base-300 space-y-2">
                    <span className="text-[10px] uppercase font-semibold text-primary tracking-wider block">Rincian Perhitungan Honor (Otomatis)</span>
                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between text-base-content/75">
                        <span>Fee Kotor (Honor Pokok)</span>
                        <span className="font-mono tabular-nums font-semibold">Rp {feeKotor.toLocaleString('id-ID')}</span>
                      </div>
                      <div className="flex justify-between text-error">
                        <span>Potongan 10% (Admin / Kas Paguyuban)</span>
                        <span className="font-mono tabular-nums font-semibold">- Rp {potongan10.toLocaleString('id-ID')}</span>
                      </div>
                      <div className="border-t border-base-300 pt-2 flex justify-between items-center text-sm">
                        <strong className="text-base-content">Honor Bersih (Total Ditransfer)</strong>
                        <strong className="font-mono tabular-nums text-base font-bold text-success">
                          Rp {honorBersih.toLocaleString('id-ID')}
                        </strong>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {detailModalItem.statusBayar === 'Lunas' ? (
                <div className="p-3.5 rounded-lg bg-base-200/60 border border-success/40 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-semibold text-success tracking-wider flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Bukti Transfer Terverifikasi
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-success font-semibold">{detailModalItem.tanggalBayar}</span>
                  </div>
                  <div className="flex items-center justify-between bg-base-100 p-2.5 rounded-lg border border-base-300">
                    <div className="flex items-center gap-2">
                      <FileCheck className="w-4 h-4 text-success" />
                      <span className="font-mono text-xs text-base-content">{detailModalItem.buktiBayar || 'bukti_transfer.jpg'}</span>
                    </div>
                    <span className="badge badge-success badge-outline badge-xs font-semibold">Tersimpan</span>
                  </div>
                  {detailModalItem.catatanBendahara && (
                    <p className="text-[11px] text-base-content/70 italic">
                      Catatan: {detailModalItem.catatanBendahara}
                    </p>
                  )}
                </div>
              ) : detailModalItem.statusBayar === 'Ditolak' ? (
                <div className="alert alert-error rounded-lg p-3.5 flex flex-col items-start gap-1.5 text-xs">
                  <span className="text-[10px] uppercase font-semibold tracking-wider flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" /> Alasan Penolakan Pencairan
                  </span>
                  <p className="text-xs bg-base-100 text-base-content p-2.5 rounded-lg border border-base-300 w-full">
                    {detailModalItem.catatanBendahara || 'Pencairan ditolak oleh Sie Bendahara.'}
                  </p>
                </div>
              ) : detailModalItem.statusBayar === 'Dibatalkan' ? (
                <div className="p-3.5 rounded-lg bg-base-200 border border-base-300 space-y-1.5 text-base-content">
                  <span className="text-[10px] uppercase font-semibold tracking-wider flex items-center gap-1">
                    <Ban className="w-3.5 h-3.5" /> Status: Transaksi Di-Void / Dibatalkan
                  </span>
                  <p className="text-xs bg-base-100 p-2.5 rounded-lg border border-base-300 text-base-content/80">
                    {detailModalItem.catatanBendahara || 'Transaksi telah dibatalkan dari buku kas.'}
                  </p>
                </div>
              ) : (
                <div className="alert alert-warning rounded-lg p-3 flex items-center gap-2 text-xs">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>Penugasan ini menunggu eksekusi transfer dari kas operasional Paguyuban.</span>
                </div>
              )}
            </div>

            {/* Action Bar Modal Detail */}
            <div className="pt-4 border-t border-base-300 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setVoucherModalItem(detailModalItem);
                  }}
                  className="btn btn-outline border-base-300 btn-xs rounded-lg font-semibold gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" /> Cetak Kwitansi
                </button>

                <button
                  type="button"
                  onClick={() => handleOpenDelete(detailModalItem)}
                  className="btn btn-ghost btn-xs text-error hover:bg-error/10 rounded-lg font-semibold gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Void / Hapus
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                {detailModalItem.statusBayar !== 'Lunas' && (
                  <button
                    type="button"
                    onClick={() => handleOpenReject(detailModalItem)}
                    className="btn btn-error btn-xs rounded-lg font-semibold gap-1.5"
                  >
                    <Ban className="w-3.5 h-3.5" /> Tolak Pencairan
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleOpenEdit(detailModalItem)}
                  className="btn btn-warning btn-xs rounded-lg font-semibold gap-1.5"
                >
                  <Edit3 className="w-3.5 h-3.5" /> Edit Data
                </button>

                {detailModalItem.statusBayar !== 'Lunas' && detailModalItem.statusBayar !== 'Ditolak' && (
                  <button
                    type="button"
                    onClick={() => handleOpenProcess(detailModalItem)}
                    className="btn btn-success btn-xs rounded-lg font-semibold gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Proses Transfer
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================================
          MODAL 2: FORM PROSES PEMBAYARAN
      ============================================================================ */}
      {processModalItem && (() => {
        const feeKotor = Math.max(0, Number(processNominal) || 0);
        const potongan10 = Math.round(feeKotor * 0.1);
        const honorBersih = feeKotor - potongan10;
        return (
        <div className="modal modal-open bg-black/50">
          <div className="modal-box max-w-md w-full max-h-[90vh] overflow-y-auto p-6 rounded-lg border border-base-300 bg-base-100">
            <div className="flex justify-between items-center border-b border-base-300 pb-3">
              <div>
                <h3 className="font-bold text-base text-base-content">Proses Pembayaran Honorarium</h3>
                <p className="text-xs text-base-content/60">{processModalItem.talentNama}</p>
              </div>
              <button onClick={() => setProcessModalItem(null)} className="btn btn-ghost btn-xs btn-square rounded-lg text-base-content/60">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitProcess} className="py-4 space-y-3.5 text-xs">
              <div className="p-3 rounded-lg bg-base-200/60 border border-base-300">
                <span className="text-[10px] text-base-content/50 font-semibold uppercase block">Kegiatan</span>
                <strong className="text-base-content text-xs block mt-0.5">{processModalItem.kegiatanNama}</strong>
              </div>

              <div>
                <label className="block text-base-content font-semibold mb-1.5">Bank Rekening Tujuan *</label>
                <select
                  value={processBank}
                  onChange={(e) => setProcessBank(e.target.value)}
                  className="select select-bordered select-sm w-full rounded-lg bg-base-100 font-medium text-xs"
                >
                  <option value="Bank Jatim">PT Bank Jatim Tbk (Kas Utama)</option>
                  <option value="BCA">Bank Central Asia (BCA)</option>
                  <option value="Mandiri">Bank Mandiri</option>
                  <option value="BNI">Bank Negara Indonesia (BNI)</option>
                  <option value="BRI">Bank Rakyat Indonesia (BRI)</option>
                  <option value="BSI">Bank Syariah Indonesia (BSI)</option>
                </select>
              </div>

              <div>
                <label className="block text-base-content font-semibold mb-1.5">Nomor Rekening &amp; Penerima *</label>
                <input
                  type="text"
                  required
                  value={processRekening}
                  onChange={(e) => setProcessRekening(e.target.value)}
                  className="input input-bordered input-sm w-full rounded-lg font-mono text-xs bg-base-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-base-content font-semibold mb-1.5">Fee Kotor (Rp) *</label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={processNominal}
                    onChange={(e) => setProcessNominal(Number(e.target.value))}
                    className="input input-bordered input-sm w-full rounded-lg font-mono tabular-nums font-semibold text-xs bg-base-100"
                  />
                </div>
                <div>
                  <label className="block text-base-content font-semibold mb-1.5">Tanggal Transfer *</label>
                  <input
                    type="date"
                    required
                    value={processTanggal}
                    onChange={(e) => setProcessTanggal(e.target.value)}
                    className="input input-bordered input-sm w-full rounded-lg font-mono text-xs bg-base-100"
                  />
                </div>
              </div>

              {/* Rincian Otomatis */}
              <div className="p-3.5 rounded-lg bg-base-200/60 border border-base-300 space-y-1.5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-primary block">
                  Rincian Otomatis Pembayaran
                </span>
                <div className="flex justify-between text-base-content/75">
                  <span>Fee Kotor</span>
                  <span className="font-mono tabular-nums font-semibold">Rp {feeKotor.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-error">
                  <span>Potongan 10% (Kas / Admin)</span>
                  <span className="font-mono tabular-nums font-semibold">- Rp {potongan10.toLocaleString('id-ID')}</span>
                </div>
                <div className="border-t border-base-300 pt-1.5 flex justify-between items-center text-sm">
                  <strong className="text-base-content">Honor Bersih</strong>
                  <strong className="font-mono tabular-nums font-bold text-success">
                    Rp {honorBersih.toLocaleString('id-ID')}
                  </strong>
                </div>
              </div>

              {/* Upload Bukti Transfer */}
              <div>
                <label className="block text-base-content font-semibold mb-1.5">Upload Bukti Transfer *</label>
                <label className="block border-2 border-dashed border-base-300 hover:border-primary rounded-lg p-3.5 bg-base-200/40 hover:bg-base-200/70 transition-colors cursor-pointer">
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleProcessBuktiUpload}
                    className="hidden"
                  />
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-base-200 border border-base-300 text-primary flex items-center justify-center shrink-0">
                      <Upload className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-base-content text-xs truncate">
                        {processBuktiFile || 'Pilih file bukti transfer...'}
                      </p>
                      <p className="text-[11px] text-base-content/60">
                        Klik untuk unggah struk / mutasi (JPG, PNG, atau PDF)
                      </p>
                    </div>
                    <FileCheck className="w-4 h-4 text-success shrink-0" />
                  </div>
                  {processBuktiPreview && (
                    <div className="mt-2.5 rounded-lg overflow-hidden border border-base-300 bg-base-100">
                      <img
                        src={processBuktiPreview}
                        alt="Pratinjau bukti transfer"
                        className="w-full max-h-36 object-contain"
                      />
                    </div>
                  )}
                </label>
              </div>

              <div>
                <label className="block text-base-content font-semibold mb-1.5">Catatan Bendahara (Opsional)</label>
                <input
                  type="text"
                  placeholder="e.g. Transfer via IB Bank Jatim ref #99812"
                  value={processCatatan}
                  onChange={(e) => setProcessCatatan(e.target.value)}
                  className="input input-bordered input-sm w-full rounded-lg text-xs bg-base-100"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-base-300">
                <button
                  type="button"
                  onClick={() => setProcessModalItem(null)}
                  className="btn btn-ghost btn-sm rounded-lg text-xs font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="btn btn-success btn-sm rounded-lg text-xs font-semibold gap-1.5"
                >
                  <Check className="w-4 h-4" /> Verifikasi
                </button>
              </div>
            </form>
          </div>
        </div>
        );
      })()}

      {/* ============================================================================
          MODAL 3: EDIT / KOREKSI DATA PEMBAYARAN
      ============================================================================ */}
      {editModalItem && (
        <div className="modal modal-open bg-black/50">
          <div className="modal-box max-w-md w-full p-6 rounded-lg border border-base-300 bg-base-100">
            <div className="flex justify-between items-center border-b border-base-300 pb-3">
              <div>
                <h3 className="font-bold text-base text-base-content flex items-center gap-1.5">
                  <Edit3 className="w-4 h-4 text-warning" /> Koreksi Data Pembayaran
                </h3>
                <p className="text-xs text-base-content/60 font-mono">{editModalItem.talentNama} &bull; #{editModalItem.id}</p>
              </div>
              <button onClick={() => setEditModalItem(null)} className="btn btn-ghost btn-xs btn-square rounded-lg text-base-content/60">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitEdit} className="py-4 space-y-3.5 text-xs">
              <div className="alert alert-warning rounded-lg p-3 text-[11px] flex items-start gap-2">
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Koreksi ini akan memperbarui rincian buku kas, nomor rekening penerima, atau penyesuaian nominal honorarium.</span>
              </div>

              <div>
                <label className="block text-base-content font-semibold mb-1.5">Bank Tujuan</label>
                <select
                  value={editBank}
                  onChange={(e) => setEditBank(e.target.value)}
                  className="select select-bordered select-sm w-full rounded-lg bg-base-100 font-medium text-xs"
                >
                  <option value="Bank Jatim">PT Bank Jatim Tbk</option>
                  <option value="BCA">Bank Central Asia (BCA)</option>
                  <option value="Mandiri">Bank Mandiri</option>
                  <option value="BNI">Bank Negara Indonesia (BNI)</option>
                  <option value="BRI">Bank Rakyat Indonesia (BRI)</option>
                  <option value="BSI">Bank Syariah Indonesia (BSI)</option>
                </select>
              </div>

              <div>
                <label className="block text-base-content font-semibold mb-1.5">Nomor Rekening &amp; Penerima</label>
                <input
                  type="text"
                  required
                  value={editRekening}
                  onChange={(e) => setEditRekening(e.target.value)}
                  className="input input-bordered input-sm w-full rounded-lg font-mono text-xs bg-base-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-base-content font-semibold mb-1.5">Nominal Fee (Rp)</label>
                  <input
                    type="number"
                    required
                    value={editNominal}
                    onChange={(e) => setEditNominal(Number(e.target.value))}
                    className="input input-bordered input-sm w-full rounded-lg font-mono tabular-nums font-semibold text-success text-xs bg-base-100"
                  />
                </div>
                <div>
                  <label className="block text-base-content font-semibold mb-1.5">Tanggal Transfer</label>
                  <input
                    type="date"
                    value={editTanggal}
                    onChange={(e) => setEditTanggal(e.target.value)}
                    className="input input-bordered input-sm w-full rounded-lg font-mono text-xs bg-base-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-base-content font-semibold mb-1.5">Nama File Bukti Transfer</label>
                <input
                  type="text"
                  value={editBuktiFile}
                  onChange={(e) => setEditBuktiFile(e.target.value)}
                  className="input input-bordered input-sm w-full rounded-lg font-mono text-xs bg-base-100"
                />
              </div>

              <div>
                <label className="block text-base-content font-semibold mb-1.5">Catatan Koreksi Bendahara</label>
                <textarea
                  rows={2}
                  value={editCatatan}
                  onChange={(e) => setEditCatatan(e.target.value)}
                  placeholder="Alasan koreksi data (e.g. penyesuaian transport dari panitia)"
                  className="textarea textarea-bordered w-full rounded-lg text-xs bg-base-100"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-base-300">
                <button
                  type="button"
                  onClick={() => setEditModalItem(null)}
                  className="btn btn-ghost btn-sm rounded-lg text-xs font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="btn btn-warning btn-sm rounded-lg text-xs font-semibold"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================================
          MODAL 4: TOLAK / BATALKAN PENCAIRAN
      ============================================================================ */}
      {rejectModalItem && (
        <div className="modal modal-open bg-black/50">
          <div className="modal-box max-w-md w-full p-6 rounded-lg border border-base-300 bg-base-100">
            <div className="flex justify-between items-center border-b border-base-300 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-error/10 text-error flex items-center justify-center">
                  <Ban className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-error">Tolak Pencairan Honorarium</h3>
                  <p className="text-xs text-base-content/60">{rejectModalItem.talentNama}</p>
                </div>
              </div>
              <button onClick={() => setRejectModalItem(null)} className="btn btn-ghost btn-xs btn-square rounded-lg text-base-content/60">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitReject} className="py-4 space-y-3.5 text-xs">
              <div className="alert alert-error rounded-lg p-3 text-[11px] leading-relaxed">
                <span>Penolakan ini akan mengubah status bayar menjadi <strong>Ditolak</strong> dan mengirimkan notifikasi catatan revisi kepada Sie SDM &amp; Talent yang bersangkutan.</span>
              </div>

              <div>
                <label className="block text-base-content font-semibold mb-1.5">Pilih Kategori Alasan Penolakan</label>
                <div className="space-y-1.5">
                  {[
                    'Nomor rekening tidak valid / nama buku tabungan berbeda',
                    'Laporan Pertanggungjawaban (LPJ) belum tervalidasi lengkap oleh SDM',
                    'Kegiatan dibatalkan oleh instansi klien / sponsor',
                    'Nominal honorarium tidak sesuai kesepakatan surat penugasan'
                  ].map((reason, idx) => (
                    <label 
                      key={idx}
                      className={`flex items-center gap-2.5 p-2.5 rounded-lg border cursor-pointer transition-colors ${
                        quickReason === reason ? 'bg-error/5 border-error text-base-content font-semibold' : 'border-base-300 hover:bg-base-200/50 text-base-content/80'
                      }`}
                    >
                      <input 
                        type="radio" 
                        name="quickReason"
                        checked={quickReason === reason}
                        onChange={() => setQuickReason(reason)}
                        className="radio radio-error radio-xs"
                      />
                      <span>{reason}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-base-content font-semibold mb-1.5">Catatan Tambahan untuk Talent / SDM *</label>
                <textarea
                  rows={2}
                  required={!quickReason}
                  value={alasanPenolakan}
                  onChange={(e) => setAlasanPenolakan(e.target.value)}
                  placeholder="Jelaskan kendala atau perbaikan yang dibutuhkan..."
                  className="textarea textarea-bordered w-full rounded-lg text-xs bg-base-100"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-base-300">
                <button
                  type="button"
                  onClick={() => setRejectModalItem(null)}
                  className="btn btn-ghost btn-sm rounded-lg text-xs font-semibold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="btn btn-error btn-sm rounded-lg text-xs font-semibold"
                >
                  Konfirmasi Tolak Pencairan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================================
          MODAL 5: VOID / HAPUS ENTRI TRANSAKSI KEUANGAN
      ============================================================================ */}
      {deleteModalItem && (
        <div className="modal modal-open bg-black/50">
          <div className="modal-box max-w-md w-full p-6 rounded-lg border border-base-300 bg-base-100">
            <div className="flex justify-between items-center border-b border-base-300 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-base-200 border border-base-300 text-error flex items-center justify-center">
                  <AlertCircle className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-base-content">Pengelolaan Entri Transaksi</h3>
                  <p className="text-xs text-base-content/60 font-mono">#{deleteModalItem.id} &bull; {deleteModalItem.talentNama}</p>
                </div>
              </div>
              <button onClick={() => setDeleteModalItem(null)} className="btn btn-ghost btn-xs btn-square rounded-lg text-base-content/60">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitDelete} className="py-4 space-y-3.5 text-xs">
              <div className="space-y-2">
                <label className="block text-base-content font-semibold mb-1">Pilih Tindakan Akuntansi:</label>
                
                <div 
                  onClick={() => setDeleteActionType('void')}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    deleteActionType === 'void' 
                      ? 'border-primary bg-primary/5' 
                      : 'border-base-300 hover:bg-base-200/40'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input 
                      type="radio" 
                      name="deleteType" 
                      checked={deleteActionType === 'void'} 
                      onChange={() => setDeleteActionType('void')}
                      className="radio radio-primary radio-xs"
                    />
                    <strong className="text-xs text-base-content">Void / Batalkan Transaksi (Rekomendasi Akuntansi)</strong>
                  </div>
                  <p className="text-[11px] text-base-content/60 mt-1 ml-6">
                    Menandai transaksi sebagai <em>Dibatalkan</em> dengan saldo keluar Rp 0 dan tetap mempertahankan jejak audit resmi kas.
                  </p>
                </div>

                <div 
                  onClick={() => setDeleteActionType('reset')}
                  className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                    deleteActionType === 'reset' 
                      ? 'border-error bg-error/5' 
                      : 'border-base-300 hover:bg-base-200/40'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input 
                      type="radio" 
                      name="deleteType" 
                      checked={deleteActionType === 'reset'} 
                      onChange={() => setDeleteActionType('reset')}
                      className="radio radio-error radio-xs"
                    />
                    <strong className="text-xs text-error">Bersihkan &amp; Reset Entri Pembayaran Keliru</strong>
                  </div>
                  <p className="text-[11px] text-base-content/60 mt-1 ml-6">
                    Mengembalikan status ke <em>Belum Dibayar</em> dan menghapus data bukti bayar yang salah input.
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-base-content font-semibold mb-1.5">Alasan Pembatalan / Catatan Audit *</label>
                <input
                  type="text"
                  required
                  value={deleteReason}
                  onChange={(e) => setDeleteReason(e.target.value)}
                  className="input input-bordered input-sm w-full rounded-lg text-xs bg-base-100"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-base-300">
                <button
                  type="button"
                  onClick={() => setDeleteModalItem(null)}
                  className="btn btn-ghost btn-sm rounded-lg text-xs font-semibold"
                >
                  Tutup
                </button>
                <button
                  type="submit"
                  className={`btn btn-sm rounded-lg text-xs font-semibold ${
                    deleteActionType === 'void' ? 'btn-primary' : 'btn-error'
                  }`}
                >
                  {deleteActionType === 'void' ? 'Eksekusi Void Transaksi' : 'Konfirmasi Reset Entri'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================================
          MODAL 6: CETAK BUKTI KWITANSI / VOUCHER KAS KELUAR RESMI
      ============================================================================ */}
      {voucherModalItem && (
        <div className="modal modal-open bg-black/50">
          <div className="modal-box max-w-lg w-full p-8 rounded-lg border border-base-300 bg-base-100 max-h-[90vh] overflow-y-auto">
            {/* KOP KWITANSI RESMI */}
            <div className="text-center border-b-2 border-base-content pb-4 mb-4">
              <span className="text-[11px] font-bold tracking-widest text-primary uppercase block">PAGUYUBAN CAK &amp; NING SURABAYA</span>
              <h3 className="text-lg font-bold text-base-content tracking-tight">BUKTI PENGELUARAN KAS (VOUCHER HONOR)</h3>
              <p className="text-[11px] text-base-content/60 font-mono mt-0.5">
                NO. BKK-{voucherModalItem.id.toUpperCase()}/{new Date().getFullYear()}/BENDAHARA
              </p>
            </div>

            <div className="space-y-3 text-xs text-base-content">
              <div className="grid grid-cols-3 gap-2 py-1.5 border-b border-dashed border-base-300">
                <span className="text-base-content/60 font-medium">Telah Dibayarkan Kepada</span>
                <span className="col-span-2 font-semibold text-base-content">{voucherModalItem.talentNama}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-1.5 border-b border-dashed border-base-300">
                <span className="text-base-content/60 font-medium">Rekening Tujuan</span>
                <span className="col-span-2 font-mono font-semibold">
                  {voucherModalItem.bankTujuan || 'Bank Jatim'} - {voucherModalItem.rekeningTujuan || '001-298374-1'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-1.5 border-b border-dashed border-base-300">
                <span className="text-base-content/60 font-medium">Untuk Pembayaran</span>
                <span className="col-span-2">Honorarium Penugasan Duta Wisata: <strong>{voucherModalItem.kegiatanNama}</strong> ({voucherModalItem.tanggal})</span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-1.5 border-b border-dashed border-base-300">
                <span className="text-base-content/60 font-medium">Status Administrasi</span>
                <span className="col-span-2 font-bold text-success">
                  {voucherModalItem.statusBayar === 'Lunas' ? 'LUNAS DITRANSFER' : voucherModalItem.statusBayar?.toUpperCase() || 'PROSES PENCAIRAN'}
                </span>
              </div>
              <div className="p-3 bg-base-200 border border-base-300 rounded-lg flex justify-between items-center">
                <span className="font-semibold text-xs uppercase text-base-content/70">Jumlah Uang:</span>
                <span className="font-mono tabular-nums text-lg font-bold text-base-content">
                  Rp {(voucherModalItem.honor || 350000).toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 text-center text-xs pt-6 mt-4 border-t border-base-300">
              <div>
                <span className="text-base-content/50 block text-[11px]">Penerima Honor,</span>
                <div className="h-14 flex items-end justify-center font-semibold text-base-content">
                  {voucherModalItem.talentNama}
                </div>
                <div className="border-t border-base-300 pt-1 text-[10px] text-base-content/50">Duta Wisata Surabaya</div>
              </div>
              <div>
                <span className="text-base-content/50 block text-[11px]">Surabaya, {voucherModalItem.tanggalBayar || new Date().toISOString().split('T')[0]}</span>
                <div className="h-14 flex items-end justify-center font-semibold text-base-content">
                  Sie Bendahara Paguyuban
                </div>
                <div className="border-t border-base-300 pt-1 text-[10px] text-base-content/50">Verifikator Keuangan</div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2 pt-3 border-t border-base-300">
              <button
                type="button"
                onClick={() => setVoucherModalItem(null)}
                className="btn btn-ghost btn-sm rounded-lg text-xs font-semibold"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => {
                  showToast('success', `Dokumen Bukti Kas Keluar #${voucherModalItem.id} berhasil disiapkan untuk dicetak.`);
                  setVoucherModalItem(null);
                }}
                className="btn btn-primary btn-sm rounded-lg text-xs font-semibold gap-1.5"
              >
                <Printer className="w-4 h-4" /> Cetak Dokumen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
