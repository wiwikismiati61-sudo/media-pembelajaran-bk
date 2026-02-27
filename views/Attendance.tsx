
import React, { useState, useEffect } from 'react';
import { UserCheck, Calendar, FileSpreadsheet, ChevronDown, Database, FileText, Download, ArrowLeft, Trash2, Filter, Clock, Upload, AlertTriangle, X, Edit, Save } from 'lucide-react';
import * as XLSX from 'xlsx';

interface AttendanceRecord {
  id: number;
  date: string;
  time: string;
  name: string;
  kelas: string;
  status: string;
  note: string;
}

const Attendance: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [showReport, setShowReport] = useState(false); // Toggle antara Form dan Laporan
  
  // State untuk Modal Konfirmasi Reset Global
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  
  // State untuk Modal Hapus Per Item
  const [deleteTargetId, setDeleteTargetId] = useState<number | null>(null);
  
  // State untuk Edit Record
  const [editingRecord, setEditingRecord] = useState<AttendanceRecord | null>(null);
  
  // Form State
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedName, setSelectedName] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [note, setNote] = useState('');
  
  // Data State
  const [masterDataCount, setMasterDataCount] = useState(0);
  const [attendanceHistory, setAttendanceHistory] = useState<AttendanceRecord[]>([]);
  const [filterClass, setFilterClass] = useState('');

  // Data Kelas 8A-8H
  const rombelOptions = ['8A', '8B', '8C', '8D', '8E', '8F', '8G', '8H', '7A', '7B', '7C', '7D', '7E', '7F', '7G', '7H', '9A', '9B', '9C', '9D'];

  // Load Data Master & History on Mount
  useEffect(() => {
    // Load Master Data Count
    const savedMaster = localStorage.getItem('student_master_data');
    if (savedMaster) {
      const parsed = JSON.parse(savedMaster);
      setMasterDataCount(parsed.length);
    }

    // Load Attendance History
    const savedHistory = localStorage.getItem('attendance_history');
    if (savedHistory) {
      setAttendanceHistory(JSON.parse(savedHistory));
    }
  }, []);

  const getStudentsByClass = (kelas: string) => {
    if (!kelas) return [];

    // 1. Coba ambil dari LocalStorage (Master Data)
    const savedData = localStorage.getItem('student_master_data');
    if (savedData) {
      const allStudents = JSON.parse(savedData);
      const classStudents = allStudents.filter((s: any) => s.kelas === kelas);
      
      if (classStudents.length > 0) {
        // Sort alphabetical
        return classStudents.sort((a: any, b: any) => a.name.localeCompare(b.name));
      }
    }

    // 2. Fallback ke Mock Data jika Master Data kosong untuk kelas tsb
    return Array.from({ length: 32 }, (_, i) => {
      const firstNames = ["Aditya", "Bayu", "Citra", "Dewi", "Eko", "Fajar", "Gita", "Hana", "Indra", "Joko", "Kirana", "Lestari"];
      const lastNames = ["Pratama", "Santoso", "Wijaya", "Putri", "Saputra", "Hidayat", "Rahma", "Yulianti", "Kusuma", "Nugroho"];
      const name = `${firstNames[i % firstNames.length]} ${lastNames[i % lastNames.length]}`;
      return { id: `dummy-${i + 1}`, name: name };
    });
  };

  const students = getStudentsByClass(selectedClass);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create Record
    const now = new Date();
    const newRecord: AttendanceRecord = {
      id: Date.now(),
      date: now.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
      time: now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      name: selectedName,
      kelas: selectedClass,
      status: selectedStatus,
      note: note || '-'
    };

    // Save to State & LocalStorage
    const updatedHistory = [newRecord, ...attendanceHistory];
    setAttendanceHistory(updatedHistory);
    localStorage.setItem('attendance_history', JSON.stringify(updatedHistory));

    setSubmitted(true);
    
    // Reset Form
    setTimeout(() => {
        setSubmitted(false);
        setSelectedClass('');
        setSelectedName('');
        setSelectedStatus('');
        setNote('');
    }, 2000); 
  };

  // --- ACTIONS PER ROW ---
  const handleDeleteRow = (id: number) => {
    setDeleteTargetId(id);
  };
  
  const confirmDeleteRow = () => {
    if (deleteTargetId !== null) {
        const updatedHistory = attendanceHistory.filter(r => r.id !== deleteTargetId);
        setAttendanceHistory(updatedHistory);
        localStorage.setItem('attendance_history', JSON.stringify(updatedHistory));
        setDeleteTargetId(null);
    }
  };

  const handleEditRow = (record: AttendanceRecord) => {
    setEditingRecord({ ...record });
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRecord) return;

    const updatedHistory = attendanceHistory.map(r => 
        r.id === editingRecord.id ? editingRecord : r
    );

    setAttendanceHistory(updatedHistory);
    localStorage.setItem('attendance_history', JSON.stringify(updatedHistory));
    setEditingRecord(null);
    alert("Data berhasil diperbarui!");
  };

  const handleDownloadExcel = () => {
    const dataToExport = filterClass 
      ? attendanceHistory.filter(r => r.kelas === filterClass)
      : attendanceHistory;

    if (dataToExport.length === 0) {
      alert("Tidak ada data untuk diunduh.");
      return;
    }

    const rows = dataToExport.map((r, idx) => `
      <tr>
        <td style="text-align: center;">${idx + 1}</td>
        <td>${r.date}</td>
        <td style="text-align: center;">${r.time}</td>
        <td>${r.kelas}</td>
        <td>${r.name}</td>
        <td style="font-weight: bold; color: ${
           r.status === 'Hadir' ? 'green' : r.status === 'Alpha' ? 'red' : 'orange'
        }">${r.status}</td>
        <td>${r.note}</td>
      </tr>
    `).join('');

    const tableContent = `
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
      <head>
        <meta charset="utf-8">
        <style>
          table { border-collapse: collapse; width: 100%; font-family: Arial, sans-serif; }
          th { background-color: #4f46e5; color: white; border: 1px solid #000; padding: 10px; }
          td { border: 1px solid #000; padding: 8px; vertical-align: middle; }
        </style>
      </head>
      <body>
        <h3>Laporan Kehadiran Siswa</h3>
        <p>Dicetak pada: ${new Date().toLocaleString('id-ID')}</p>
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Tanggal</th>
              <th>Waktu Input</th>
              <th>Kelas</th>
              <th>Nama Siswa</th>
              <th>Status</th>
              <th>Keterangan</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </body>
      </html>
    `;

    const blob = new Blob([tableContent], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Rekap_Absensi_${filterClass || 'Semua'}_${new Date().getTime()}.xls`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImportExcel = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = evt.target?.result;
        // Gunakan type 'binary' atau 'array' tergantung preferensi, 'array' lebih aman untuk xlsx
        const wb = XLSX.read(data, { type: 'array' });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(ws);

        // Map column names from Excel to State structure
        // Header di Excel: No, Tanggal, Waktu Input, Kelas, Nama Siswa, Status, Keterangan
        const importedData: AttendanceRecord[] = jsonData.map((row: any) => ({
           id: Date.now() + Math.random(), // Generate ID baru
           date: row['Tanggal'] || row['date'] || '-',
           time: row['Waktu Input'] || row['time'] || '-',
           kelas: row['Kelas'] || row['kelas'] || '',
           name: row['Nama Siswa'] || row['name'] || '',
           status: row['Status'] || row['status'] || 'Hadir',
           note: row['Keterangan'] || row['note'] || '-'
        })).filter(r => r.name && r.kelas); // Validasi minimal punya nama & kelas

        if (importedData.length > 0) {
           if (confirm(`Ditemukan ${importedData.length} data absensi. Apakah Anda ingin MENGGABUNGKANNYA dengan data yang sudah ada?`)) {
             const newHistory = [...importedData, ...attendanceHistory];
             setAttendanceHistory(newHistory);
             localStorage.setItem('attendance_history', JSON.stringify(newHistory));
             alert("Data berhasil diimport dan digabungkan!");
           }
        } else {
           alert("Tidak ada data valid yang ditemukan. Pastikan format kolom sesuai (Tanggal, Kelas, Nama Siswa, Status).");
        }

      } catch (error) {
        console.error("Import Error:", error);
        alert("Gagal membaca file Excel. Pastikan file tidak rusak.");
      }
      e.target.value = ''; // Reset input agar bisa upload file yang sama
    };
    reader.readAsArrayBuffer(file);
  };

  const confirmClearHistory = () => {
    setAttendanceHistory([]);
    localStorage.removeItem('attendance_history');
    setShowResetConfirm(false);
  };

  // --- SUBMITTED VIEW ---
  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] animate-fade-in text-center">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 animate-bounce">
          <UserCheck size={40} />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Terima Kasih!</h2>
        <p className="text-slate-500">Absensi kamu telah berhasil disimpan.</p>
        <p className="text-sm text-slate-400 mt-4">Kembali ke form dalam 2 detik...</p>
      </div>
    );
  }

  // --- REPORT VIEW ---
  if (showReport) {
    const filteredData = filterClass 
      ? attendanceHistory.filter(r => r.kelas === filterClass)
      : attendanceHistory;

    return (
      <div className="max-w-5xl mx-auto space-y-6 animate-fade-in pb-20 relative">
        
        {/* --- MODAL EDIT DATA --- */}
        {editingRecord && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
             <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative">
                <div className="bg-indigo-600 p-4 flex justify-between items-center text-white">
                   <h3 className="font-bold text-lg flex items-center gap-2">
                      <Edit size={20} /> Edit Data Absensi
                   </h3>
                   <button onClick={() => setEditingRecord(null)} className="hover:bg-indigo-700 p-1 rounded-full transition-colors"><X size={20}/></button>
                </div>
                <form onSubmit={handleSaveEdit} className="p-6 space-y-4">
                   <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Nama Siswa</label>
                      <input 
                        type="text" 
                        value={editingRecord.name}
                        onChange={(e) => setEditingRecord({...editingRecord, name: e.target.value})}
                        className="w-full px-4 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-slate-50"
                      />
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                       <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Kelas</label>
                          <select 
                            value={editingRecord.kelas}
                            onChange={(e) => setEditingRecord({...editingRecord, kelas: e.target.value})}
                            className="w-full px-4 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                          >
                             {rombelOptions.map(r => <option key={r} value={r}>{r}</option>)}
                          </select>
                       </div>
                       <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                          <select 
                            value={editingRecord.status}
                            onChange={(e) => setEditingRecord({...editingRecord, status: e.target.value})}
                            className="w-full px-4 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                          >
                             <option value="Hadir">Hadir</option>
                             <option value="Izin">Izin</option>
                             <option value="Sakit">Sakit</option>
                             <option value="Alpha">Alpha</option>
                          </select>
                       </div>
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Keterangan</label>
                      <textarea 
                        rows={2}
                        value={editingRecord.note}
                        onChange={(e) => setEditingRecord({...editingRecord, note: e.target.value})}
                        className="w-full px-4 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                      ></textarea>
                   </div>
                   <div className="flex gap-3 pt-4">
                      <button 
                        type="button"
                        onClick={() => setEditingRecord(null)}
                        className="flex-1 py-3 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-colors"
                      >
                        Batal
                      </button>
                      <button 
                        type="submit" 
                        className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-colors flex items-center justify-center gap-2"
                      >
                        <Save size={18} /> Simpan
                      </button>
                   </div>
                </form>
             </div>
          </div>
        )}

        {/* --- MODAL HAPUS SATU ITEM --- */}
        {deleteTargetId !== null && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
             <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden relative transform transition-all scale-100">
                <div className="bg-red-50 p-6 flex flex-col items-center text-center border-b border-red-100">
                   <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4">
                     <Trash2 size={32} />
                   </div>
                   <h3 className="text-xl font-bold text-slate-800">Hapus Data Ini?</h3>
                   <p className="text-slate-500 text-sm mt-2">Data yang dihapus tidak dapat dikembalikan lagi.</p>
                </div>
                <div className="p-4 flex gap-3 bg-white">
                   <button 
                     onClick={() => setDeleteTargetId(null)}
                     className="flex-1 py-3 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-colors"
                   >
                     Batal
                   </button>
                   <button 
                     onClick={confirmDeleteRow}
                     className="flex-1 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 shadow-lg shadow-red-200 transition-colors flex items-center justify-center gap-2"
                   >
                     <Trash2 size={18} /> Hapus
                   </button>
                </div>
             </div>
          </div>
        )}

        {/* --- MODAL KONFIRMASI RESET GLOBAL --- */}
        {showResetConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden transform scale-100 transition-all">
              <div className="bg-red-50 p-6 flex flex-col items-center text-center border-b border-red-100">
                <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4">
                  <AlertTriangle size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Hapus Semua Data?</h3>
                <p className="text-slate-500 mt-2 text-sm">
                  Tindakan ini akan menghapus <strong>seluruh riwayat absensi</strong> secara permanen. Data tidak bisa dikembalikan.
                </p>
              </div>
              <div className="p-4 flex gap-3 bg-white">
                <button 
                  onClick={() => setShowResetConfirm(false)}
                  className="flex-1 py-3 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-colors"
                >
                  Batal
                </button>
                <button 
                  onClick={confirmClearHistory}
                  className="flex-1 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 shadow-lg shadow-red-200 transition-colors flex items-center justify-center gap-2"
                >
                  <Trash2 size={18} /> Ya, Hapus
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
           <button 
             onClick={() => setShowReport(false)}
             className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 font-bold transition-colors"
           >
             <ArrowLeft size={20} /> Kembali ke Form
           </button>
           <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
             <FileText className="text-indigo-600" /> Rekap Kehadiran
           </h2>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
           <div className="flex items-center gap-2 w-full md:w-auto">
              <Filter size={18} className="text-slate-400" />
              <select 
                value={filterClass}
                onChange={(e) => setFilterClass(e.target.value)}
                className="bg-slate-50 border border-slate-300 text-slate-700 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 outline-none cursor-pointer"
              >
                <option value="">Semua Kelas</option>
                {rombelOptions.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
           </div>
           
           <div className="flex gap-2 w-full md:w-auto items-stretch">
             {/* Tombol Import Excel */}
             <div className="relative group">
                <input 
                  type="file" 
                  accept=".xls, .xlsx"
                  onChange={handleImportExcel}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  title="Upload file Excel hasil download sebelumnya"
                />
                <button className="flex items-center justify-center gap-2 px-4 py-2 text-indigo-700 bg-indigo-50 group-hover:bg-indigo-100 rounded-lg text-sm font-semibold transition-colors h-full border border-indigo-200 relative z-0 w-full md:w-auto">
                   <Upload size={16} /> Import Excel
                </button>
             </div>

             {attendanceHistory.length > 0 && (
               <>
                 <button 
                   onClick={() => setShowResetConfirm(true)}
                   className="flex items-center justify-center gap-2 px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg text-sm font-semibold transition-colors flex-1 md:flex-none border border-red-200"
                 >
                   <Trash2 size={16} /> Hapus Data
                 </button>
                 <button 
                   onClick={handleDownloadExcel}
                   className="flex items-center justify-center gap-2 px-4 py-2 text-white bg-green-600 hover:bg-green-700 rounded-lg text-sm font-semibold shadow-md shadow-green-200 transition-colors flex-1 md:flex-none"
                 >
                   <Download size={16} /> Unduh Excel
                 </button>
               </>
             )}
           </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500">
              <thead className="text-xs text-slate-700 uppercase bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-3">Waktu</th>
                  <th className="px-6 py-3">Kelas</th>
                  <th className="px-6 py-3">Nama Siswa</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Keterangan</th>
                  <th className="px-6 py-3 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-10 text-center text-slate-400">
                      {attendanceHistory.length === 0 
                        ? "Belum ada data absensi yang terekam." 
                        : "Tidak ada data untuk kelas yang dipilih."}
                    </td>
                  </tr>
                ) : (
                  filteredData.map((record) => (
                    <tr key={record.id} className="bg-white border-b hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-800">{record.date}</div>
                        <div className="text-xs text-slate-400 flex items-center gap-1"><Clock size={10}/> {record.time}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="bg-slate-100 text-slate-800 text-xs font-medium px-2.5 py-0.5 rounded border border-slate-200">
                          {record.kelas}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-medium text-slate-900">
                        {record.name}
                      </td>
                      <td className="px-6 py-4">
                         {record.status === 'Hadir' && <span className="bg-green-100 text-green-800 text-xs font-bold px-2.5 py-0.5 rounded">Hadir</span>}
                         {record.status === 'Izin' && <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2.5 py-0.5 rounded">Izin</span>}
                         {record.status === 'Sakit' && <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-0.5 rounded">Sakit</span>}
                         {record.status === 'Alpha' && <span className="bg-red-100 text-red-800 text-xs font-bold px-2.5 py-0.5 rounded">Alpha</span>}
                      </td>
                      <td className="px-6 py-4 truncate max-w-xs">
                        {record.note}
                      </td>
                      <td className="px-6 py-4 text-center">
                         <div className="flex items-center justify-center gap-2">
                            <button 
                               onClick={() => handleEditRow(record)}
                               className="text-indigo-500 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 p-1.5 rounded-md transition-colors"
                               title="Edit"
                            >
                               <Edit size={16} />
                            </button>
                            <button 
                               onClick={() => handleDeleteRow(record.id)}
                               className="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-1.5 rounded-md transition-colors"
                               title="Hapus"
                            >
                               <Trash2 size={16} />
                            </button>
                         </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // --- FORM VIEW ---
  return (
    <div className="max-w-2xl mx-auto pb-10 animate-fade-in relative">
      
      {/* Header Buttons */}
      <div className="flex justify-end mb-4">
        <button 
          onClick={() => setShowReport(true)}
          className="flex items-center gap-2 px-4 py-2 bg-white text-indigo-600 border border-indigo-200 rounded-xl hover:bg-indigo-50 font-bold text-sm shadow-sm transition-all"
        >
          <FileText size={18} /> Lihat Rekap Absensi
        </button>
      </div>

      {/* Info Bar jika Master Data digunakan */}
      {masterDataCount > 0 && (
         <div className="mb-4 bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-sm flex items-center justify-center gap-2 border border-blue-100">
            <Database size={14} /> Menggunakan Data Master ({masterDataCount} Siswa Terdaftar)
         </div>
      )}

      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
        <div className="bg-indigo-600 p-6 text-white text-center">
          <h2 className="text-2xl font-bold flex items-center justify-center gap-2">
            <Calendar /> Form Kehadiran Siswa
          </h2>
          <p className="text-indigo-200 mt-2 text-sm">Silakan isi data kehadiranmu dengan jujur.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          
          {/* Pilihan Kelas Otomatis */}
          <div>
             <label className="block text-sm font-medium text-slate-700 mb-2">Kelas / Rombel</label>
             <div className="relative">
               <select 
                 required 
                 value={selectedClass}
                 onChange={(e) => {
                    setSelectedClass(e.target.value);
                    setSelectedName(''); // Reset nama saat kelas berubah
                 }}
                 className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-white appearance-none transition-all cursor-pointer"
               >
                 <option value="">Pilih Kelas</option>
                 {rombelOptions.map(r => <option key={r} value={r}>{r}</option>)}
               </select>
               <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
             </div>
          </div>

          {/* Pilihan Nama */}
          <div>
            <div className="flex justify-between items-center mb-2">
               <label className="block text-sm font-medium text-slate-700">Nama Lengkap</label>
               {selectedClass && (
                 <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-md flex items-center gap-1">
                   <FileSpreadsheet size={12}/> Data Terload
                 </span>
               )}
            </div>
            <div className="relative">
              <select 
                required 
                value={selectedName}
                onChange={(e) => setSelectedName(e.target.value)}
                disabled={!selectedClass}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-white disabled:bg-slate-50 disabled:text-slate-400 appearance-none transition-all cursor-pointer"
              >
                <option value="">{selectedClass ? "Pilih Namamu dari Daftar..." : "Pilih Kelas Terlebih Dahulu"}</option>
                {students.map((s: any) => (
                  <option key={s.id} value={s.name}>{s.name}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-3">Status Kehadiran</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { val: 'Hadir', color: 'peer-checked:bg-green-500 peer-checked:text-white', label: 'Hadir 😊' },
                { val: 'Izin', color: 'peer-checked:bg-yellow-500 peer-checked:text-white', label: 'Izin ✉️' },
                { val: 'Sakit', color: 'peer-checked:bg-blue-500 peer-checked:text-white', label: 'Sakit 😷' },
                { val: 'Alpha', color: 'peer-checked:bg-red-500 peer-checked:text-white', label: 'Alpha ❌' },
              ].map((opt) => (
                <label key={opt.val} className="cursor-pointer">
                  <input 
                    type="radio" 
                    name="status" 
                    value={opt.val} 
                    checked={selectedStatus === opt.val}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    required 
                    className="peer sr-only" 
                  />
                  <div className={`px-4 py-3 rounded-lg border border-slate-200 text-center text-sm font-medium text-slate-600 transition-all hover:bg-slate-50 ${opt.color} peer-checked:border-transparent peer-checked:shadow-md`}>
                    {opt.label}
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div>
             <label className="block text-sm font-medium text-slate-700 mb-2">Catatan Tambahan (Opsional)</label>
             <textarea 
               rows={3}
               value={note}
               onChange={(e) => setNote(e.target.value)}
               className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
               placeholder="Keterangan sakit atau izin..."
             ></textarea>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 transition-all transform active:scale-95 flex items-center justify-center gap-2"
          >
            <UserCheck size={20} />
            Kirim Kehadiran
          </button>
        </form>
      </div>
    </div>
  );
};

export default Attendance;
