
import React, { useState } from 'react';
import { Download, FileSpreadsheet, Loader2, CheckCircle, X, FileText } from 'lucide-react';

const Diagnostic: React.FC = () => {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [completed, setCompleted] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [downloadState, setDownloadState] = useState<'idle' | 'loading' | 'success'>('idle');
  const [downloadType, setDownloadType] = useState<'excel' | 'word'>('excel');

  const questions = [
    { id: 1, q: "Bagaimana perasaanmu hari ini?", options: ["😊 Senang", "😐 Biasa", "😢 Sedih", "😡 Marah"] },
    { id: 2, q: "Seberapa sering kamu menggunakan media sosial dalam sehari?", options: ["🕒 < 1 Jam", "🕒 1-3 Jam", "🕒 3-5 Jam", "🚫 > 5 Jam"] },
    { id: 3, q: "Apa media sosial favoritmu?", options: ["📷 Instagram", "🎵 TikTok", "🐦 Twitter/X", "💬 WhatsApp"] },
    { id: 4, q: "Pernahkah kamu merasa cemas saat tidak membuka medsos?", options: ["✅ Sering", "🤔 Kadang", "❌ Tidak Pernah"] },
    { id: 5, q: "Apakah kamu pernah melihat teman dibully di medsos?", options: ["👀 Pernah", "❌ Tidak"] }
  ];

  const handleSelect = (qId: number, val: string) => {
    setAnswers(prev => ({ ...prev, [qId]: val }));
  };

  const handleDownloadExcel = () => {
    setDownloadState('loading');
    
    setTimeout(() => {
      try {
        // Construct HTML Table for Excel
        const tableContent = `
          <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
          <head>
            <!--[if gte mso 9]>
            <xml>
              <x:ExcelWorkbook>
                <x:ExcelWorksheets>
                  <x:ExcelWorksheet>
                    <x:Name>Hasil Diagnostik</x:Name>
                    <x:WorksheetOptions>
                      <x:DisplayGridlines/>
                    </x:WorksheetOptions>
                  </x:ExcelWorksheet>
                </x:ExcelWorksheets>
              </x:ExcelWorkbook>
            </xml>
            <![endif]-->
            <style>
              table { border-collapse: collapse; width: 100%; }
              th { background-color: #4f46e5; color: white; border: 1px solid #000; padding: 10px; }
              td { border: 1px solid #000; padding: 10px; }
              .header { font-size: 14pt; font-weight: bold; text-align: center; background-color: #e0e7ff; }
            </style>
          </head>
          <body>
            <table>
              <tr>
                <td colspan="2" class="header">LAPORAN ASESMEN DIAGNOSTIK SISWA</td>
              </tr>
              <tr>
                <td><b>Tanggal Pengisian</b></td>
                <td>${new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</td>
              </tr>
              <tr><td colspan="2"></td></tr>
              <tr>
                <th>Pertanyaan</th>
                <th>Jawaban Siswa</th>
              </tr>
              ${questions.map(q => `
                <tr>
                  <td>${q.q}</td>
                  <td>${answers[q.id] || '-'}</td>
                </tr>
              `).join('')}
            </table>
          </body>
          </html>
        `;

        const blob = new Blob([tableContent], { type: 'application/vnd.ms-excel' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `Hasil_Diagnostik_Siswa.xls`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setDownloadState('success');
      } catch (e) {
        console.error("Download failed", e);
        setDownloadState('idle');
      }
    }, 2000);
  };

  const handleDownloadWord = () => {
    setDownloadState('loading');
    
    setTimeout(() => {
      try {
        // Construct HTML for Word (Visual Layout)
        const contentHtml = questions.map(q => {
            const selected = answers[q.id];
            
            // Generate visual buttons for options inside Word using Tables (Grid fallback)
            const optionsHtml = q.options.map(opt => {
                const isSelected = opt === selected;
                const bgColor = isSelected ? '#4f46e5' : '#ffffff';
                const textColor = isSelected ? '#ffffff' : '#475569';
                const borderColor = isSelected ? '#4f46e5' : '#cbd5e1';
                
                return `
                   <td style="padding: 5px;">
                      <div style="
                        border: 1px solid ${borderColor}; 
                        background-color: ${bgColor}; 
                        color: ${textColor}; 
                        padding: 10px 15px; 
                        border-radius: 8px; 
                        font-size: 11pt; 
                        text-align: center;
                        font-weight: ${isSelected ? 'bold' : 'normal'};
                        width: 140px;
                      ">
                        ${opt} ${isSelected ? '&#10003;' : ''}
                      </div>
                   </td>
                `;
            }).join('');

            // Wrap options in table rows (2 cols per row logic or just simple inline)
            return `
              <div style="
                 border: 1px solid #e2e8f0; 
                 border-radius: 12px; 
                 padding: 20px; 
                 margin-bottom: 20px; 
                 background-color: #ffffff;
              ">
                 <h3 style="margin-top: 0; margin-bottom: 15px; font-size: 14pt; color: #1e293b;">${q.q}</h3>
                 <table style="width: 100%; border-collapse: separate; border-spacing: 0;">
                    <tr>${optionsHtml}</tr>
                 </table>
              </div>
            `;
        }).join('');

        const wordDoc = `
          <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
          <head>
            <meta charset="utf-8">
            <title>Laporan Asesmen Diagnostik</title>
            <style>
              body { font-family: 'Segoe UI', Arial, sans-serif; background-color: #f8fafc; color: #334155; }
            </style>
          </head>
          <body style="padding: 20px;">
            <div style="text-align: center; margin-bottom: 30px;">
               <h1 style="color: #4f46e5; font-size: 24pt; margin-bottom: 5px;">Asesmen Awal (Diagnostik)</h1>
               <p style="font-size: 12pt; color: #64748b;">Tanggal: ${new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
            
            ${contentHtml}

            <div style="margin-top: 30px; text-align: center; font-size: 10pt; color: #94a3b8;">
               Dicetak dari Media Pembelajaran Mendalam
            </div>
          </body>
          </html>
        `;

        const blob = new Blob(['\ufeff', wordDoc], { type: 'application/msword' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `Hasil_Diagnostik_Siswa.doc`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setDownloadState('success');
      } catch (e) {
        console.error("Download failed", e);
        setDownloadState('idle');
      }
    }, 2000);
  };

  const resetModal = () => {
    setShowModal(false);
    setTimeout(() => setDownloadState('idle'), 300);
  };

  const isFull = Object.keys(answers).length === questions.length;

  if (completed) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center animate-fade-in h-[60vh] relative">
        <div className="text-6xl mb-4 animate-bounce">🌟</div>
        <h2 className="text-2xl font-bold text-slate-800">Terima Kasih!</h2>
        <p className="text-slate-600 mt-2 mb-8">Jawabanmu membantu kami memahami kebutuhan belajarmu dengan lebih baik.</p>
        
        <div className="flex flex-wrap justify-center gap-4">
          <button onClick={() => { setAnswers({}); setCompleted(false); }} className="px-6 py-3 border border-indigo-600 text-indigo-600 rounded-xl font-bold hover:bg-indigo-50 transition-colors">
            Isi Ulang
          </button>
          
          <button 
            onClick={() => { setDownloadType('excel'); setShowModal(true); }}
            className="px-6 py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 shadow-lg shadow-green-200 transition-all flex items-center gap-2"
          >
            <FileSpreadsheet size={20}/> Unduh Excel (.xls)
          </button>
          
          <button 
            onClick={() => { setDownloadType('word'); setShowModal(true); }}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all flex items-center gap-2"
          >
            <FileText size={20}/> Unduh Word (.doc)
          </button>
        </div>

        {/* --- MODAL DOWNLOAD --- */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative">
              <button 
                onClick={resetModal}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 bg-slate-100 rounded-full"
              >
                <X size={20} />
              </button>

              <div className="p-8 flex flex-col items-center text-center">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-colors duration-300 ${
                  downloadState === 'success' 
                    ? 'bg-green-100 text-green-600' 
                    : (downloadType === 'excel' ? 'bg-green-50 text-green-500' : 'bg-blue-50 text-blue-500')
                }`}>
                  {downloadState === 'loading' ? (
                    <Loader2 size={40} className="animate-spin" />
                  ) : downloadState === 'success' ? (
                    <CheckCircle size={40} />
                  ) : (
                    downloadType === 'excel' ? <FileSpreadsheet size={40} /> : <FileText size={40} />
                  )}
                </div>

                <h3 className="text-2xl font-bold text-slate-800 mb-2">
                  {downloadState === 'success' ? 'Download Berhasil!' : `Unduh Format ${downloadType === 'excel' ? 'Excel' : 'Word'}`}
                </h3>
                <p className="text-slate-500 mb-8">
                  {downloadState === 'loading' 
                    ? 'Sedang membuat file...' 
                    : downloadState === 'success' 
                    ? `File ${downloadType === 'excel' ? 'Excel' : 'Word'} sudah tersimpan. Kamu bisa membukanya di perangkatmu.` 
                    : downloadType === 'excel' 
                        ? 'Simpan hasil jawabanmu dalam format Excel (.xls) untuk pengolahan data.' 
                        : 'Simpan hasil jawabanmu dalam format Word (.doc) dengan tampilan visual.'
                  }
                </p>

                {downloadState === 'idle' && (
                  <button 
                    onClick={downloadType === 'excel' ? handleDownloadExcel : handleDownloadWord}
                    className={`w-full py-3 px-6 text-white rounded-xl font-bold shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95 ${
                        downloadType === 'excel' 
                        ? 'bg-green-600 hover:bg-green-700 shadow-green-200' 
                        : 'bg-blue-600 hover:bg-blue-700 shadow-blue-200'
                    }`}
                  >
                    <Download size={20} />
                    Download Sekarang
                  </button>
                )}
                
                {downloadState === 'success' && (
                  <button 
                    onClick={resetModal}
                    className="w-full py-3 px-6 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold transition-all"
                  >
                    Tutup
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-20">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Asesmen Awal (Diagnostik)</h2>
        <p className="text-slate-500">Jawablah pertanyaan berikut sesuai dengan kondisi dirimu yang sebenarnya.</p>
      </div>

      <div className="space-y-6">
        {questions.map((q) => (
          <div key={q.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="font-semibold text-lg text-slate-800 mb-4">{q.q}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {q.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleSelect(q.id, opt)}
                  className={`
                    px-4 py-3 rounded-xl border transition-all text-sm md:text-base
                    ${answers[q.id] === opt 
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md transform scale-105' 
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-indigo-300'}
                  `}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end pt-4">
        <button
          disabled={!isFull}
          onClick={() => setCompleted(true)}
          className={`
            px-8 py-3 rounded-xl font-bold text-white shadow-lg transition-all
            ${isFull ? 'bg-indigo-600 hover:bg-indigo-700 hover:scale-105 cursor-pointer' : 'bg-slate-300 cursor-not-allowed'}
          `}
        >
          Kirim Jawaban
        </button>
      </div>
    </div>
  );
};

export default Diagnostic;
