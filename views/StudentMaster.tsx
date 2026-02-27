
import React, { useState, useEffect, useRef } from 'react';
import { Database, Upload, Trash2, Plus, Search, FileSpreadsheet, User, Save, DownloadCloud, UploadCloud, Loader2, CheckCircle, X, AlertTriangle, Edit } from 'lucide-react';
import * as XLSX from 'xlsx';

// Tipe Data Siswa
interface Student {
  id: string;
  name: string;
  kelas: string;
}

// Tipe Data Preview Restore
interface RestorePreview {
    students: Student[];
    attendance: any[];
    materials: any[];
    counts: {
        students: number;
        attendance: number;
        materials: number;
    }
}

const StudentMaster: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(false);
  
  // State untuk Restore
  const [isRestoring, setIsRestoring] = useState(false);
  const [restorePreview, setRestorePreview] = useState<RestorePreview | null>(null);
  const [showRestoreModal, setShowRestoreModal] = useState(false);
  
  // State untuk Tambah Manual
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentClass, setNewStudentClass] = useState('8A');
  
  // State untuk Edit Siswa
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  const [searchTerm, setSearchTerm] = useState('');
  
  const restoreInputRef = useRef<HTMLInputElement>(null);

  const classOptions = ['8A', '8B', '8C', '8D', '8E', '8F', '8G', '8H', '7A', '7B', '7C', '7D', '7E', '7F', '7G', '7H', '9A', '9B', '9C', '9D'];

  // Load data from LocalStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('student_master_data');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        if (Array.isArray(parsed)) {
            setStudents(parsed);
        }
      } catch (e) {
        console.error("Gagal memuat data siswa", e);
      }
    }
  }, []);

  // Save data to LocalStorage whenever students state changes
  useEffect(() => {
    if (students.length > 0) {
        localStorage.setItem('student_master_data', JSON.stringify(students));
    }
  }, [students]);

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;

    const newStudent: Student = {
      id: Date.now().toString(),
      name: newStudentName,
      kelas: newStudentClass
    };

    const updatedStudents = [newStudent, ...students];
    setStudents(updatedStudents);
    
    setNewStudentName('');
    alert('Siswa berhasil ditambahkan!');
  };

  // --- LOGIC EDIT SISWA ---
  const handleEditClick = (student: Student) => {
    setEditingStudent({ ...student });
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStudent || !editingStudent.name.trim()) return;

    const updatedList = students.map(s => 
      s.id === editingStudent.id ? editingStudent : s
    );

    setStudents(updatedList);
    setEditingStudent(null); // Tutup modal
    // LocalStorage update handled by useEffect
  };

  // --- FITUR BACKUP ---
  const handleBackup = () => {
    const attendanceData = JSON.parse(localStorage.getItem('attendance_history') || '[]');
    const materialData = JSON.parse(localStorage.getItem('material_slides') || '[]');
    const currentStudents = students;

    const backupObject = {
        students: currentStudents, 
        attendance: attendanceData,
        materials: materialData,
        timestamp: new Date().toISOString(),
        version: "1.0",
        app: "Media Pembelajaran Mendalam"
    };
    
    const dataStr = JSON.stringify(backupObject, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Backup_MediaPembelajaran_${new Date().toISOString().slice(0,10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // --- FITUR RESTORE (PREVIEW) ---
  const handleRestoreFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.json')) {
        alert("Format salah! Harap pilih file .json (bukan Excel) untuk tombol Restore ini.");
        if (restoreInputRef.current) restoreInputRef.current.value = '';
        return;
    }

    setIsRestoring(true);
    const reader = new FileReader();
    
    reader.onload = (event) => {
        try {
            const rawData = event.target?.result as string;
            if (!rawData) throw new Error("File kosong atau tidak dapat dibaca.");

            const json = JSON.parse(rawData);

            let extractedStudents: any[] = [];
            let extractedAttendance: any[] = [];
            let extractedMaterials: any[] = [];

            if (Array.isArray(json)) {
                extractedStudents = json;
            } else if (typeof json === 'object' && json !== null) {
                extractedStudents = Array.isArray(json.students) ? json.students : [];
                extractedAttendance = Array.isArray(json.attendance) ? json.attendance : [];
                extractedMaterials = Array.isArray(json.materials) ? json.materials : [];
            } else {
                throw new Error("Format data JSON tidak valid.");
            }

            const validStudents: Student[] = extractedStudents.map((s: any, idx: number) => ({
                id: s.id ? String(s.id) : `restore-${Date.now()}-${idx}`,
                name: String(s.name || s.Name || s.nama || s['Nama Lengkap'] || s['Nama Siswa'] || "Tanpa Nama"), 
                kelas: String(s.kelas || s.Class || s.Kelas || s.rombel || "8A")
            })).filter(s => s.name !== "Tanpa Nama");

            const previewData: RestorePreview = {
                students: validStudents,
                attendance: extractedAttendance,
                materials: extractedMaterials,
                counts: {
                    students: validStudents.length,
                    attendance: extractedAttendance.length,
                    materials: extractedMaterials.length
                }
            };

            if (previewData.counts.students === 0 && previewData.counts.attendance === 0 && previewData.counts.materials === 0) {
                alert("File JSON valid, tetapi tidak ada data Siswa, Absensi, atau Materi yang ditemukan.");
            } else {
                setRestorePreview(previewData);
                setShowRestoreModal(true);
            }

        } catch (error: any) {
            console.error("Restore Error:", error);
            alert(`❌ Gagal Membaca File: ${error.message}`);
        } finally {
            setIsRestoring(false);
            if (restoreInputRef.current) restoreInputRef.current.value = '';
        }
    };

    reader.onerror = () => {
        alert("Terjadi kesalahan sistem saat membaca file.");
        setIsRestoring(false);
    };

    reader.readAsText(file);
  };

  // --- EKSEKUSI RESTORE ---
  const executeRestore = () => {
      if (!restorePreview) return;

      try {
        // 1. Restore Siswa
        if (restorePreview.counts.students > 0) {
            setStudents(restorePreview.students);
            localStorage.setItem('student_master_data', JSON.stringify(restorePreview.students));
        }

        // 2. Restore Absensi
        if (restorePreview.counts.attendance > 0) {
            localStorage.setItem('attendance_history', JSON.stringify(restorePreview.attendance));
        }

        // 3. Restore Materi
        if (restorePreview.counts.materials > 0) {
            localStorage.setItem('material_slides', JSON.stringify(restorePreview.materials));
        }

        alert("✅ Data berhasil dipulihkan ke aplikasi!");
      } catch (e) {
        console.error(e);
        alert("Gagal menyimpan data ke LocalStorage.");
      } finally {
        setShowRestoreModal(false);
        setRestorePreview(null);
      }
  };

  // --- IMPORT EXCEL ---
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const reader = new FileReader();

    reader.onload = (evt) => {
      try {
        const data = evt.target?.result;
        const wb = XLSX.read(data, { type: 'array' });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(ws, { header: 1 });
        
        const parsedStudents: Student[] = [];
        
        for (let i = 1; i < jsonData.length; i++) {
          const row: any = jsonData[i];
          if (row && row.length > 0) {
            const firstCol = row[0];
            const isNumber = typeof firstCol === 'number' || (typeof firstCol === 'string' && /^\d+$/.test(firstCol.trim()));

            let name = isNumber ? row[1] : row[0];
            let kelas = isNumber ? row[2] : row[1];

            if (name && typeof name === 'string') {
               parsedStudents.push({
                 id: `excel-${Date.now()}-${i}`,
                 name: String(name).trim().toUpperCase(),
                 kelas: kelas ? String(kelas).trim().toUpperCase() : '8A'
               });
            }
          }
        }

        if (parsedStudents.length === 0) {
            alert("Tidak ditemukan data siswa yang valid dalam file Excel.");
            return;
        }

        const confirmMsg = `📊 KONFIRMASI IMPORT EXCEL\n\n` +
                           `Ditemukan: ${parsedStudents.length} Data Siswa\n\n` +
                           `Apakah Anda yakin ingin mengimpor data ini?\n` +
                           `PERINGATAN: Data siswa lama akan DIHAPUS dan digantikan dengan data baru ini.`;

        if (window.confirm(confirmMsg)) {
          setStudents(parsedStudents);
          localStorage.setItem('student_master_data', JSON.stringify(parsedStudents));
          alert(`✅ Sukses! ${parsedStudents.length} data siswa berhasil diimport.`);
        }

      } catch (error) {
        console.error("Error parsing excel:", error);
        alert('Gagal membaca file Excel. Pastikan file tidak rusak.');
      } finally {
        setLoading(false);
        e.target.value = ''; 
      }
    };

    reader.readAsArrayBuffer(file);
  };

  const handleDownloadTemplate = () => {
    const templateData = [
      ["No", "Nama Lengkap", "Kelas"],
      [1, "Ahmad Santoso", "8A"],
      [2, "Budi Pratama", "8B"],
      [3, "Citra Lestari", "8A"]
    ];
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(templateData);
    XLSX.utils.book_append_sheet(wb, ws, "Template Siswa");
    XLSX.writeFile(wb, "Template_Import_Siswa.xlsx");
  };

  const handleDeleteAll = () => {
    if (confirm("Hapus SEMUA data siswa? Tindakan ini tidak dapat dibatalkan.")) {
      setStudents([]);
      localStorage.removeItem('student_master_data');
    }
  };

  const handleDeleteOne = (id: string) => {
    if (confirm("Yakin ingin menghapus siswa ini?")) {
        const newStudents = students.filter(s => s.id !== id);
        setStudents(newStudents);
    }
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.kelas.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20 animate-fade-in relative">
      
      {/* Loading Overlay saat Restore Reading */}
      {isRestoring && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center backdrop-blur-sm">
            <div className="bg-white p-6 rounded-2xl shadow-xl flex flex-col items-center animate-pulse">
                <Loader2 size={48} className="animate-spin text-indigo-600 mb-4"/>
                <p className="font-bold text-slate-700">Menganalisis File...</p>
            </div>
        </div>
      )}

      {/* --- MODAL EDIT SISWA --- */}
      {editingStudent && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
           <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative">
              <div className="bg-indigo-600 p-4 flex justify-between items-center text-white">
                 <h3 className="font-bold text-lg flex items-center gap-2">
                    <Edit size={20} /> Edit Data Siswa
                 </h3>
                 <button onClick={() => setEditingStudent(null)} className="hover:bg-indigo-700 p-1 rounded-full transition-colors"><X size={20}/></button>
              </div>
              <form onSubmit={handleSaveEdit} className="p-6 space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Nama Lengkap</label>
                    <input 
                      type="text" 
                      value={editingStudent.name}
                      onChange={(e) => setEditingStudent({...editingStudent, name: e.target.value})}
                      className="w-full px-4 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                      required
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Kelas</label>
                    <select 
                      value={editingStudent.kelas}
                      onChange={(e) => setEditingStudent({...editingStudent, kelas: e.target.value})}
                      className="w-full px-4 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                    >
                      {classOptions.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                 </div>
                 <div className="flex gap-3 pt-4">
                    <button 
                      type="button"
                      onClick={() => setEditingStudent(null)}
                      className="flex-1 py-3 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-colors"
                    >
                      Batal
                    </button>
                    <button 
                      type="submit" 
                      className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-colors flex items-center justify-center gap-2"
                    >
                      <Save size={18} /> Simpan Perubahan
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}

      {/* CUSTOM MODAL RESTORE CONFIRMATION */}
      {showRestoreModal && restorePreview && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
           <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden transform transition-all scale-100">
              <div className="bg-indigo-600 p-4 flex justify-between items-center text-white">
                 <h3 className="font-bold text-lg flex items-center gap-2">
                    <Database size={20} /> Konfirmasi Restore
                 </h3>
                 <button onClick={() => setShowRestoreModal(false)} className="hover:bg-indigo-700 p-1 rounded-full transition-colors"><X size={20}/></button>
              </div>
              
              <div className="p-6">
                 <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 mb-6">
                    <p className="text-sm text-indigo-800 mb-4 font-semibold text-center">
                       Ditemukan data backup sebagai berikut:
                    </p>
                    <div className="space-y-3">
                       <div className="flex justify-between items-center border-b border-indigo-200 pb-2">
                          <span className="text-slate-600 text-sm flex items-center gap-2"><User size={16}/> Data Siswa</span>
                          <span className="font-bold text-slate-800 bg-white px-2 py-0.5 rounded shadow-sm">{restorePreview.counts.students}</span>
                       </div>
                       <div className="flex justify-between items-center border-b border-indigo-200 pb-2">
                          <span className="text-slate-600 text-sm flex items-center gap-2"><CheckCircle size={16}/> Riwayat Absensi</span>
                          <span className="font-bold text-slate-800 bg-white px-2 py-0.5 rounded shadow-sm">{restorePreview.counts.attendance}</span>
                       </div>
                       <div className="flex justify-between items-center">
                          <span className="text-slate-600 text-sm flex items-center gap-2"><FileSpreadsheet size={16}/> Slide Materi</span>
                          <span className="font-bold text-slate-800 bg-white px-2 py-0.5 rounded shadow-sm">{restorePreview.counts.materials}</span>
                       </div>
                    </div>
                 </div>

                 <div className="flex items-start gap-3 bg-amber-50 p-3 rounded-lg border border-amber-100 mb-6">
                    <AlertTriangle size={20} className="text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-700 leading-relaxed">
                       <strong>Peringatan:</strong> Proses ini akan menimpa/menggabungkan data yang ada saat ini dengan data dari file backup. Pastikan ini file yang benar.
                    </p>
                 </div>

                 <div className="flex gap-3">
                    <button 
                      onClick={() => setShowRestoreModal(false)}
                      className="flex-1 py-3 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-colors"
                    >
                      Batal
                    </button>
                    <button 
                      onClick={executeRestore}
                      className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-colors flex items-center justify-center gap-2"
                    >
                      <UploadCloud size={18} /> Pulihkan Data
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-6">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <Database className="text-indigo-600" /> Master Data Siswa
          </h2>
          <p className="text-slate-500 mt-1">Kelola data siswa untuk keperluan absensi dan penilaian.</p>
        </div>
        <div className="flex flex-wrap gap-2">
            <button 
              onClick={handleBackup}
              className="bg-slate-100 text-slate-700 border border-slate-200 px-4 py-2 rounded-lg font-semibold hover:bg-slate-200 transition-colors flex items-center gap-2 text-sm"
              title="Download backup data saat ini (JSON)"
            >
              <DownloadCloud size={16} /> Backup JSON
            </button>

            {/* Input Restore Hidden */}
            <input 
               type="file" 
               accept=".json"
               ref={restoreInputRef}
               onClick={(e) => (e.target as HTMLInputElement).value = ''} 
               onChange={handleRestoreFile}
               className="hidden" 
            />
            <button 
              onClick={() => restoreInputRef.current?.click()}
              disabled={isRestoring}
              className="bg-slate-100 text-slate-700 border border-slate-200 px-4 py-2 rounded-lg font-semibold hover:bg-slate-200 transition-colors flex items-center gap-2 text-sm disabled:opacity-50"
              title="Pulihkan data dari file backup (JSON)"
            >
              <UploadCloud size={16} /> Restore JSON
            </button>

            <button 
              onClick={handleDownloadTemplate}
              className="bg-emerald-50 text-emerald-600 border border-emerald-200 px-4 py-2 rounded-lg font-semibold hover:bg-emerald-100 transition-colors flex items-center gap-2 text-sm"
            >
              <FileSpreadsheet size={16} /> Template Excel
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Plus size={18} className="text-indigo-600" /> Tambah Manual
            </h3>
            <form onSubmit={handleManualAdd} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nama Lengkap</label>
                <input 
                  type="text" 
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  placeholder="Contoh: Budi Santoso"
                  className="w-full px-4 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Kelas</label>
                <select 
                  value={newStudentClass}
                  onChange={(e) => setNewStudentClass(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                >
                  {classOptions.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <button 
                type="submit" 
                className="w-full py-2 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
              >
                <Save size={16} /> Simpan
              </button>
            </form>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Upload size={18} className="text-green-600" /> Import Excel
            </h3>
            <div className="space-y-4">
              <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:bg-slate-100 transition-colors relative group">
                <input 
                  type="file" 
                  accept=".xlsx, .xls"
                  onClick={(e) => (e.target as HTMLInputElement).value = ''}
                  onChange={handleFileUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  disabled={loading}
                  title="Upload file Excel"
                />
                <div className="flex flex-col items-center gap-2 pointer-events-none group-hover:scale-105 transition-transform">
                   {loading ? (
                     <span className="text-indigo-600 font-bold animate-pulse">Sedang Memproses...</span>
                   ) : (
                     <>
                       <FileSpreadsheet size={32} className="text-slate-400 group-hover:text-green-600 transition-colors" />
                       <span className="text-sm text-slate-600 font-medium">Klik untuk upload file Excel</span>
                     </>
                   )}
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                <strong className="text-red-500">PERHATIAN:</strong><br/>
                Pastikan format sesuai template. Data lama akan ditimpa.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col h-[600px]">
          <div className="p-4 border-b border-slate-200 flex justify-between items-center gap-4">
             <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Cari nama atau kelas..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                />
             </div>
             <div className="text-sm font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-lg">
                Total: {students.length}
             </div>
             {students.length > 0 && (
               <button 
                 onClick={handleDeleteAll}
                 className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors" 
                 title="Hapus Semua Data"
               >
                 <Trash2 size={20} />
               </button>
             )}
          </div>

          <div className="flex-1 overflow-y-auto p-0 scrollbar-hide">
             {filteredStudents.length === 0 ? (
               <div className="flex flex-col items-center justify-center h-full text-slate-400">
                  <User size={48} className="mb-2 opacity-50"/>
                  <p>Belum ada data siswa.</p>
               </div>
             ) : (
               <table className="w-full text-left text-sm">
                 <thead className="bg-slate-50 sticky top-0 z-10 shadow-sm">
                   <tr>
                     <th className="p-4 font-bold text-slate-700 w-16 text-center">No</th>
                     <th className="p-4 font-bold text-slate-700">Nama Siswa</th>
                     <th className="p-4 font-bold text-slate-700 w-24 text-center">Kelas</th>
                     <th className="p-4 font-bold text-slate-700 w-28 text-center">Aksi</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                   {filteredStudents.map((s, idx) => (
                     <tr key={s.id} className="hover:bg-indigo-50/50 transition-colors">
                       <td className="p-4 text-center text-slate-500">{idx + 1}</td>
                       <td className="p-4 font-medium text-slate-800">{s.name}</td>
                       <td className="p-4 text-center">
                         <span className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded-md text-xs font-bold">
                           {s.kelas}
                         </span>
                       </td>
                       <td className="p-4 text-center">
                         <div className="flex items-center justify-center gap-2">
                            <button 
                              onClick={() => handleEditClick(s)}
                              className="text-indigo-500 hover:text-indigo-700 transition-colors p-1.5 hover:bg-indigo-50 rounded-lg border border-transparent hover:border-indigo-100"
                              title="Edit Siswa"
                            >
                              <Edit size={16} />
                            </button>
                            <button 
                              onClick={() => handleDeleteOne(s.id)}
                              className="text-red-400 hover:text-red-600 transition-colors p-1.5 hover:bg-red-50 rounded-lg border border-transparent hover:border-red-100"
                              title="Hapus Siswa"
                            >
                              <Trash2 size={16} />
                            </button>
                         </div>
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default StudentMaster;
