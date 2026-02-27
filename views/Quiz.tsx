import React, { useState } from 'react';
import { questions, Question, QuestionType } from '../constants';
import { Check, X, ArrowRight, RotateCcw, Download, FileSpreadsheet, Loader2, CheckCircle, HelpCircle } from 'lucide-react';

const Quiz: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [showResult, setShowResult] = useState(false);
  const [isReview, setIsReview] = useState(false);
  
  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [downloadState, setDownloadState] = useState<'idle' | 'loading' | 'success'>('idle');

  const currentQ = questions[currentIdx];

  const handleAnswer = (val: any) => {
    setAnswers(prev => ({ ...prev, [currentQ.id]: val }));
  };

  const handleMultiSelect = (val: string) => {
    const currentAns = (answers[currentQ.id] as string[]) || [];
    if (currentAns.includes(val)) {
      handleAnswer(currentAns.filter(v => v !== val));
    } else {
      handleAnswer([...currentAns, val]);
    }
  };

  const handleMatching = (left: string, right: string) => {
    const currentMatch = (answers[currentQ.id] as Record<string, string>) || {};
    handleAnswer({ ...currentMatch, [left]: right });
  };

  const nextQuestion = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(p => p + 1);
    } else {
      setShowResult(true);
    }
  };

  // Helper to check correctness per question
  const checkIsCorrect = (q: Question, userAns: any) => {
    if (!userAns) return false;

    if (q.type === QuestionType.COMPLEX_CHOICE) {
       const correctArr = q.correctAnswer as string[];
       const userArr = userAns as string[];
       // Strict equality for arrays (all correct must be selected, no extras)
       return correctArr.length === userArr.length && correctArr.every(v => userArr.includes(v));
    } else if (q.type === QuestionType.MATCHING) {
       const matches = q.matches!;
       let allCorrect = true;
       matches.forEach(m => {
          if ((userAns as Record<string,string>)[m.left] !== m.right) allCorrect = false;
       });
       return allCorrect;
    } else {
       return userAns === q.correctAnswer;
    }
  };

  const calculateScore = () => {
    let correctCount = 0;
    questions.forEach(q => {
      if (checkIsCorrect(q, answers[q.id])) correctCount++;
    });
    return Math.round((correctCount / questions.length) * 100);
  };

  // --- Excel Download Logic ---
  const handleDownloadExcel = () => {
    setDownloadState('loading');
    
    setTimeout(() => {
      try {
        const score = calculateScore();
        const correctCount = questions.filter(q => checkIsCorrect(q, answers[q.id])).length;
        
        // Helper to format answer for display
        const formatAns = (ans: any, type: QuestionType) => {
            if (!ans) return "Tidak Dijawab";
            if (type === QuestionType.COMPLEX_CHOICE) return (ans as string[]).join(", ");
            if (type === QuestionType.MATCHING) return JSON.stringify(ans).replace(/["{}]/g, "").replace(/:/g, "->").replace(/,/g, "; ");
            if (type === QuestionType.TRUE_FALSE) return ans ? "Benar" : "Salah";
            return ans.toString();
        };

        const rows = questions.map((q, idx) => {
           const isCorrect = checkIsCorrect(q, answers[q.id]);
           const userAns = formatAns(answers[q.id], q.type);
           const correctAns = formatAns(q.correctAnswer || "Lihat Kunci", q.type); // Simplification for Matching/Complex display

           return `
             <tr>
               <td style="text-align:center;">${idx + 1}</td>
               <td>${q.question}</td>
               <td>${q.type}</td>
               <td>${userAns}</td>
               <td style="color: ${isCorrect ? 'green' : 'red'}; font-weight:bold;">${isCorrect ? "BENAR" : "SALAH"}</td>
               <td style="text-align:center;">${isCorrect ? "10" : "0"}</td>
             </tr>
           `;
        }).join('');

        const tableContent = `
          <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
          <head>
            <style>
              table { border-collapse: collapse; width: 100%; font-family: Arial, sans-serif; }
              th { background-color: #4f46e5; color: white; border: 1px solid #000; padding: 10px; }
              td { border: 1px solid #000; padding: 8px; vertical-align: top; }
              .header-section { margin-bottom: 20px; }
              .score-box { font-size: 14pt; font-weight: bold; color: #4338ca; }
            </style>
          </head>
          <body>
            <div class="header-section">
               <h2>Laporan Hasil Kuis Media Sosial</h2>
               <p>Tanggal: ${new Date().toLocaleDateString('id-ID')}</p>
               <p class="score-box">Skor Akhir: ${score} / 100</p>
               <p>Jumlah Benar: ${correctCount} dari ${questions.length} Soal</p>
            </div>
            <table>
              <thead>
                <tr>
                  <th>No</th>
                  <th>Pertanyaan</th>
                  <th>Tipe Soal</th>
                  <th>Jawaban Siswa</th>
                  <th>Status</th>
                  <th>Poin</th>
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
        link.download = `Hasil_Kuis_Siswa_${new Date().getTime()}.xls`;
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

  // --- Render Logic ---

  if (showResult && !isReview) {
    const score = calculateScore();
    const correctAnswers = questions.filter(q => checkIsCorrect(q, answers[q.id])).length;

    return (
      <div className="flex flex-col items-center justify-center p-8 animate-fade-in bg-white rounded-3xl shadow-xl max-w-2xl mx-auto border border-slate-100 relative">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Hasil Latihan Soal</h2>
        
        <div className="relative mb-6">
           <svg className="w-40 h-40 transform -rotate-90">
             <circle cx="80" cy="80" r="70" stroke="#f1f5f9" strokeWidth="10" fill="transparent" />
             <circle 
               cx="80" cy="80" r="70" 
               stroke={score >= 70 ? "#10b981" : "#f59e0b"} 
               strokeWidth="10" 
               fill="transparent" 
               strokeDasharray={440}
               strokeDashoffset={440 - (440 * score) / 100}
               className="transition-all duration-1000 ease-out"
             />
           </svg>
           <div className="absolute inset-0 flex items-center justify-center flex-col">
              <span className={`text-4xl font-black ${score >= 70 ? 'text-emerald-500' : 'text-amber-500'}`}>{score}</span>
              <span className="text-xs text-slate-400 font-bold uppercase">Poin</span>
           </div>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full mb-8">
           <div className="bg-green-50 p-4 rounded-xl text-center border border-green-100">
              <div className="text-2xl font-bold text-green-600">{correctAnswers}</div>
              <div className="text-xs text-green-700 font-medium uppercase">Jawaban Benar</div>
           </div>
           <div className="bg-red-50 p-4 rounded-xl text-center border border-red-100">
              <div className="text-2xl font-bold text-red-600">{questions.length - correctAnswers}</div>
              <div className="text-xs text-red-700 font-medium uppercase">Jawaban Salah</div>
           </div>
        </div>

        <p className="text-slate-500 mb-8 text-center max-w-md">
          {score >= 80 ? "Luar biasa! Kamu memahami materi dengan sangat baik." : "Terus belajar! Coba lagi untuk hasil yang lebih baik."}
        </p>

        <div className="flex flex-col md:flex-row gap-3 w-full">
          <button onClick={() => { setIsReview(true); setCurrentIdx(0); }} className="flex-1 px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-colors">
            Review Jawaban
          </button>
          <button 
            onClick={() => setShowModal(true)}
            className="flex-1 px-6 py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 flex items-center justify-center gap-2 shadow-lg shadow-green-200 transition-colors"
          >
            <Download size={18}/> Unduh Nilai (.xls)
          </button>
        </div>
        <button onClick={() => { setShowResult(false); setAnswers({}); setCurrentIdx(0); }} className="mt-4 text-indigo-600 font-semibold hover:underline flex items-center gap-1">
            <RotateCcw size={16}/> Coba Kerjakan Ulang
        </button>

        {/* --- MODAL DOWNLOAD --- */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative">
              <button onClick={resetModal} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 bg-slate-100 rounded-full">
                <X size={20} />
              </button>
              <div className="p-8 flex flex-col items-center text-center">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-colors duration-300 ${
                  downloadState === 'success' ? 'bg-green-100 text-green-600' : 'bg-green-50 text-green-500'
                }`}>
                  {downloadState === 'loading' ? <Loader2 size={40} className="animate-spin" /> : downloadState === 'success' ? <CheckCircle size={40} /> : <FileSpreadsheet size={40} />}
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">{downloadState === 'success' ? 'Download Berhasil!' : 'Unduh Hasil Kuis'}</h3>
                <p className="text-slate-500 mb-8">
                  {downloadState === 'loading' ? 'Sedang merekap nilai...' : downloadState === 'success' ? 'File Excel nilai sudah tersimpan.' : 'Simpan detail nilai dan jawabanmu dalam format Excel.'}
                </p>
                {downloadState === 'idle' && (
                  <button onClick={handleDownloadExcel} className="w-full py-3 px-6 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold shadow-lg flex items-center justify-center gap-2">
                    <Download size={20} /> Download Sekarang
                  </button>
                )}
                {downloadState === 'success' && (
                  <button onClick={resetModal} className="w-full py-3 px-6 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold">Tutup</button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // --- Render Question Types with Score Feedback ---

  const renderContent = () => {
    // Helper untuk render status jawaban (Benar/Salah) di UI Review
    const renderStatusBadge = (isUserSelected: boolean, isCorrectOption: boolean) => {
        if (!isReview) return null;
        
        if (isUserSelected && isCorrectOption) {
            return <span className="ml-auto text-xs font-bold bg-green-100 text-green-700 px-2 py-1 rounded-full flex items-center gap-1"><Check size={12}/> Benar (+Point)</span>;
        }
        if (isUserSelected && !isCorrectOption) {
            return <span className="ml-auto text-xs font-bold bg-red-100 text-red-700 px-2 py-1 rounded-full flex items-center gap-1"><X size={12}/> Salah (0 Poin)</span>;
        }
        if (!isUserSelected && isCorrectOption) {
            return <span className="ml-auto text-xs font-bold bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full flex items-center gap-1"><HelpCircle size={12}/> Jawaban Benar</span>;
        }
        return null;
    };

    switch (currentQ.type) {
      case QuestionType.MULTIPLE_CHOICE:
      case QuestionType.SINGLE_CHOICE:
      case QuestionType.CASE_STUDY:
        return (
          <div className="space-y-3">
            {currentQ.caseText && (
               <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100 text-sm text-yellow-800 mb-4 italic">
                 "{currentQ.caseText}"
               </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentQ.options?.map((opt) => {
                const isSelected = answers[currentQ.id] === opt;
                const isCorrect = opt === currentQ.correctAnswer;
                
                return (
                  <button
                    key={opt}
                    disabled={isReview}
                    onClick={() => handleAnswer(opt)}
                    className={`p-4 rounded-xl border text-left transition-all flex items-center justify-between group ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                        : 'bg-white hover:bg-slate-50 border-slate-200'
                    } ${isReview && isCorrect ? 'ring-2 ring-green-500 !bg-green-50 !text-slate-800 !border-green-200' : ''} 
                      ${isReview && isSelected && !isCorrect ? 'ring-2 ring-red-500 !bg-red-50 !text-slate-800 !border-red-200' : ''}
                    `}
                  >
                    <span>{opt}</span>
                    {renderStatusBadge(isSelected, isCorrect)}
                  </button>
                );
              })}
            </div>
          </div>
        );

      case QuestionType.COMPLEX_CHOICE:
        return (
          <div className="space-y-3">
            <p className="text-sm text-slate-500 italic">*Pilih lebih dari satu</p>
            <div className="grid grid-cols-1 gap-3">
              {currentQ.options?.map((opt) => {
                const isSelected = (answers[currentQ.id] as string[])?.includes(opt);
                const isCorrectOption = (currentQ.correctAnswer as string[]).includes(opt);
                
                return (
                  <button
                    key={opt}
                    disabled={isReview}
                    onClick={() => handleMultiSelect(opt)}
                    className={`p-4 rounded-xl border text-left transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-indigo-50 border-indigo-500 text-indigo-700 font-medium'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    } ${isReview && isCorrectOption ? 'ring-2 ring-green-500 bg-green-50' : ''}
                      ${isReview && isSelected && !isCorrectOption ? 'ring-2 ring-red-500 bg-red-50' : ''}
                    `}
                  >
                    <span className="flex items-center gap-2">
                        {isSelected && <CheckCircle size={16} className={isReview ? (isCorrectOption ? "text-green-600" : "text-red-600") : "text-indigo-600"} />}
                        {opt}
                    </span>
                    {renderStatusBadge(isSelected, isCorrectOption)}
                  </button>
                );
              })}
            </div>
          </div>
        );

      case QuestionType.TRUE_FALSE:
        return (
          <div className="flex gap-4 mt-6">
            {[true, false].map((val) => {
              const isSelected = answers[currentQ.id] === val;
              const isCorrect = val === currentQ.correctAnswer;
              
              return (
                <button
                  key={val ? 'true' : 'false'}
                  disabled={isReview}
                  onClick={() => handleAnswer(val)}
                  className={`flex-1 p-6 rounded-2xl border text-xl font-bold transition-all relative overflow-hidden ${
                    isSelected
                      ? val ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
                      : 'bg-white text-slate-600 hover:bg-slate-50 border-slate-200'
                  } ${isReview && !isSelected && isCorrect ? 'ring-4 ring-green-200' : ''}`}
                >
                  {val ? 'BENAR' : 'SALAH'}
                  {/* Status Badge Centered for T/F */}
                  {isReview && isSelected && (
                     <div className={`absolute top-2 right-2 text-xs px-2 py-0.5 rounded-full bg-white text-slate-800 shadow`}>
                        {isCorrect ? "+Poin" : "0 Poin"}
                     </div>
                  )}
                </button>
              );
            })}
          </div>
        );
      
      case QuestionType.MATCHING:
        return (
           <div className="grid grid-cols-2 gap-8 mt-4">
              <div className="space-y-4">
                <h4 className="font-bold text-center text-slate-500 mb-2">Pernyataan A</h4>
                {currentQ.matches?.map((m) => (
                  <div key={m.left} className="p-3 bg-white border border-slate-200 rounded-lg shadow-sm text-sm h-12 flex items-center">
                    {m.left}
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                 <h4 className="font-bold text-center text-slate-500 mb-2">Pasangan B</h4>
                 {currentQ.matches?.map((m) => {
                    const userAns = (answers[currentQ.id] as any)?.[m.left];
                    const isCorrect = userAns === m.right;
                    
                    return (
                        <div key={m.left} className="relative">
                            <select 
                            disabled={isReview}
                            className={`w-full p-3 border rounded-lg text-sm outline-none cursor-pointer h-12 appearance-none
                                ${isReview 
                                    ? (isCorrect ? "bg-green-50 border-green-400 text-green-800" : "bg-red-50 border-red-400 text-red-800")
                                    : "bg-indigo-50 border-indigo-200"}
                            `}
                            onChange={(e) => handleMatching(m.left, e.target.value)}
                            value={userAns || ""}
                            >
                            <option value="">Pilih Pasangan...</option>
                            {currentQ.matches?.map(opt => (
                                <option key={opt.right} value={opt.right}>{opt.right}</option>
                            ))}
                            </select>
                            {isReview && (
                                <div className="absolute right-8 top-1/2 -translate-y-1/2">
                                    {isCorrect ? <Check size={16} className="text-green-600"/> : <X size={16} className="text-red-600"/>}
                                </div>
                            )}
                        </div>
                    );
                 })}
              </div>
           </div>
        )

      default:
        return null;
    }
  };

  return (
    <div className="max-w-3xl mx-auto pb-20">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-800">
            {isReview ? "Review Jawaban" : "Latihan Soal & Kuis"}
        </h2>
        <div className="text-sm font-medium text-slate-500">Soal {currentIdx + 1} dari {questions.length}</div>
      </div>
      
      <div className="w-full bg-slate-200 rounded-full h-2 mb-8">
        <div 
          className={`h-2 rounded-full transition-all duration-300 ${isReview ? 'bg-amber-500' : 'bg-indigo-600'}`} 
          style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
        ></div>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-200 min-h-[400px] flex flex-col justify-between">
        <div>
          <span className={`inline-block px-3 py-1 rounded-lg text-xs font-bold mb-4 uppercase tracking-wider ${isReview ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'}`}>
            {isReview ? "Mode Review" : currentQ.type}
          </span>
          <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-8 leading-relaxed">
            {currentQ.question}
          </h3>
          {renderContent()}
        </div>

        <div className="flex justify-between items-center mt-8">
          {isReview && (
             <div className="text-sm font-bold">
                {checkIsCorrect(currentQ, answers[currentQ.id]) 
                    ? <span className="text-green-600 flex items-center gap-1"><CheckCircle size={16}/> Benar</span> 
                    : <span className="text-red-600 flex items-center gap-1"><X size={16}/> Salah</span>
                }
             </div>
          )}
          
          <div className="flex gap-2 ml-auto">
             {isReview && (
                 <button 
                   onClick={() => setShowResult(true)}
                   className="px-6 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-colors"
                 >
                   Kembali ke Skor
                 </button>
             )}
             <button 
                onClick={nextQuestion}
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 transition-all flex items-center gap-2"
            >
                {currentIdx === questions.length - 1 ? (isReview ? 'Selesai Review' : 'Selesai') : 'Lanjut'} <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;