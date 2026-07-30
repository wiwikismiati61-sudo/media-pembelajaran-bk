import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, ChevronLeft, Globe, 
  ShieldAlert, Sparkles, Fingerprint, 
  BrainCircuit, Eye, Download, FileText, X, CheckCircle, Loader2, Youtube, PlayCircle, ExternalLink, Link as LinkIcon
} from 'lucide-react';

interface SlideData {
  id: number | string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
  fact: string;
  icon?: React.ReactNode;
  gradient: string;
  accent: string;
  videoUrl?: string;
}

const initialSlides: SlideData[] = [
  {
    id: 1,
    category: "Konsep Dasar",
    title: "Medsos itu Apa Sih?",
    subtitle: "Bukan Cuma Buat Chatting Doang!",
    description: "Bayangkan medsos itu kayak alun-alun kota digital. Tapi, ada satu 'Satpam Pintar' bernama **Algoritma**. Tugas dia adalah nyari tahu apa yang kamu suka, terus nyodorin konten itu terus-menerus biar kamu betah lama-lama di sana.",
    points: [
      "**Konten dari Kita:** Kita yang bikin, kita yang nonton (UGC).",
      "**Dunia Tanpa Batas:** Bisa ngobrol sama orang di ujung dunia detik ini juga.",
      "**Si Algoritma:** Dia tahu kamu lagi suka K-Pop atau Game, makanya berandamu isinya itu terus!"
    ],
    fact: "Tahu gak? Algoritma medsos sengaja dirancang bikin otakmu keluarin hormon Dopamin (senang) biar kamu ketagihan scroll!",
    icon: <Globe size={80} className="text-white opacity-90" />,
    gradient: "from-blue-600 to-indigo-700",
    accent: "bg-blue-500"
  },
  {
    id: 2,
    category: "Manfaat Keren",
    title: "Bikin Kamu 'Mahal'",
    subtitle: "Personal Branding Sejak Dini.",
    description: "Kalau dipakai bener, medsos itu kayak CV atau Raport Digital kamu. Kamu jago gambar? Suka masak? Atau jago ngoding? Pamerin karyamu di sini! Ini bisa jadi jalan buat dapet beasiswa atau kerjaan impian nanti.",
    points: [
      "**Portofolio Digital:** Tempat mamerin bakatmu ke dunia.",
      "**Cari Circle Positif:** Gabung komunitas hobi yang bikin kamu makin jago.",
      "**Aksi Keren:** Bisa galang dana atau ajak orang peduli lingkungan (Contoh: Pandawara).",
    ],
    fact: "Banyak lho Kakak-kakak SMA yang dapet jalur prestasi masuk kuliah cuma gara-gara konten edukasi mereka viral!",
    icon: <Sparkles size={80} className="text-white opacity-90" />,
    gradient: "from-emerald-500 to-teal-700",
    accent: "bg-emerald-500"
  },
  {
    id: 3,
    category: "Bahaya Mengintai",
    title: "Jebakan Batman!",
    subtitle: "Awas Kena Mental.",
    description: "Di medsos, orang cuma posting bagian senangnya aja (Highlight). Kalau kamu terus bandingin hidupmu sama mereka, kamu bakal kena penyakit hati. Belum lagi bahaya drama dan ketikan jahat netizen.",
    points: [
      "**FOMO (Takut Kudet):** Cemas kalau gak buka HP sebentar aja.",
      "**Cyberbullying:** Diolok-olok atau dikeroyok di kolom komentar.",
      "**Echo Chamber:** Cuma denger pendapat yang sama, jadi gak bisa terima perbedaan.",
      "**Insecure:** Minder lihat fisik orang lain yang padahal cuma filter.",
    ],
    fact: "Rata-rata orang cuma nunjukin 10% sisi terbaik hidupnya di medsos. Sisanya? Sama aja kayak kita, punya masalah juga.",
    icon: <ShieldAlert size={80} className="text-white opacity-90" />,
    gradient: "from-rose-500 to-pink-700",
    accent: "bg-rose-500"
  },
  {
    id: 4,
    category: "Wajib Tahu",
    title: "Jejak Digital = Tato",
    subtitle: "Internet Gak Punya Tombol Hapus.",
    description: "Sekali kamu posting, komen, atau like, itu kecatat SELAMANYA di server internet. Walaupun udah kamu hapus, orang lain mungkin udah screenshot. Jejak ini disebut **Digital Footprint**.",
    points: [
      "**Jejak Aktif:** Status galau, foto aib teman, komentar kasar.",
      "**Jejak Pasif:** Lokasi kamu (GPS), riwayat search Google.",
      "**Bahaya:** Jejak jelek bisa bikin kamu ditolak sekolah favorit atau kerjaan nanti.",
    ],
    fact: "HRD perusahaan zaman sekarang sering 'ngintip' akun medsos pelamar kerja buat lihat kepribadian aslinya lho!",
    icon: <Fingerprint size={80} className="text-white opacity-90" />,
    gradient: "from-violet-600 to-purple-800",
    accent: "bg-violet-500"
  },
  {
    id: 5,
    category: "Tips Bijak",
    title: "Rumus T.H.I.N.K",
    subtitle: "Mikir Dulu Baru Posting.",
    description: "Biar gak nyesel belakangan, pakai saringan T.H.I.N.K sebelum jari kamu mencet tombol 'Kirim' atau 'Post':",
    points: [
      "**T (True):** Beneran fakta gak? Atau cuma hoax?",
      "**H (Helpful):** Berguna gak buat orang lain?",
      "**I (Inspiring):** Keren dan memotivasi gak?",
      "**N (Necessary):** Penting banget gak sih diposting?",
      "**K (Kind):** Bahasanya sopan dan baik gak?",
    ],
    fact: "Orang keren itu tahu kapan harus log out dan main bola atau ngobrol langsung sama teman di dunia nyata.",
    icon: <BrainCircuit size={80} className="text-white opacity-90" />,
    gradient: "from-amber-500 to-orange-600",
    accent: "bg-amber-500"
  },
  {
    id: 6,
    category: "Video Pembelajaran",
    title: "Dampak Media Sosial",
    subtitle: "Yuk Tonton Video Singkat Ini!",
    description: "Video singkat ini memberikan gambaran tentang bagaimana media sosial mempengaruhi kehidupan kita sehari-hari. Penting untuk memahami sisi lain dari layar yang kita lihat setiap hari.",
    points: [
      "**Visual Menarik:** Penjelasan padat dalam format video pendek.",
      "**Pesan Utama:** Kesadaran akan penggunaan media sosial secara bijak.",
      "**Refleksi:** Apa yang kamu rasakan setelah menonton video ini?"
    ],
    fact: "Video berdurasi pendek kini menjadi cara tercepat untuk menyerap informasi penting di era digital.",
    icon: <Youtube size={80} className="text-white opacity-90" />,
    gradient: "from-red-600 to-red-800",
    accent: "bg-red-600",
    videoUrl: "https://www.youtube.com/watch?v=emUUmOynd6M"
  }
];

const Material: React.FC = () => {
  // Initialize State from LocalStorage if available, otherwise use InitialSlides
  const [slides, setSlides] = useState<SlideData[]>(() => {
    const saved = localStorage.getItem('material_slides');
    try {
      if (saved) {
        // We need to re-attach React Nodes (Icons) because JSON.stringify strips them
        // This maps the basic structure back to the data
        const parsed = JSON.parse(saved);
        // Simple strategy: Merge saved custom slides with initial slides OR just load parsed if we trust it
        // For simplicity and icon preservation for defaults:
        // We will take initialSlides AND append any custom slides (those with videoUrl) found in storage
        
        // Filter out slides that match IDs of initial slides to avoid duplicates if mixed
        const customSlides = parsed.filter((p: any) => !initialSlides.some(i => i.id === p.id));
        
        // Re-construct icons for custom video slides
        const reconstructedCustom = customSlides.map((s: any) => ({
           ...s,
           icon: <Youtube size={80} className="text-white opacity-90" /> // Default icon for video slides
        }));

        return [...initialSlides, ...reconstructedCustom];
      }
    } catch (e) {
      console.error("Error loading slides", e);
    }
    return initialSlides;
  });

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  
  // Modals
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [showLinkModal, setShowLinkModal] = useState(false);
  
  // State for Link Input
  const [linkInput, setLinkInput] = useState('');
  
  const [downloadState, setDownloadState] = useState<'idle' | 'loading' | 'success'>('idle');

  // Persist slides to LocalStorage whenever they change
  useEffect(() => {
    localStorage.setItem('material_slides', JSON.stringify(slides));
  }, [slides]);

  const next = () => {
    setDirection('right');
    setCurrent((p) => (p + 1) % slides.length);
  };
  
  const prev = () => {
    setDirection('left');
    setCurrent((p) => (p - 1 + slides.length) % slides.length);
  };

  // Helper untuk mengambil ID YouTube dari URL (Support Shorts & Standard)
  const getYouTubeId = (url: string) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const handleOpenLinkModal = () => {
    setLinkInput('');
    setShowLinkModal(true);
  };

  const handleSubmitLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkInput.trim()) return;

    const videoId = getYouTubeId(linkInput);
    if (!videoId) {
      alert("Link YouTube tidak valid atau ID tidak ditemukan. Mohon periksa kembali link Anda.");
      return;
    }

    const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
    
    const newSlide: SlideData = {
      id: Date.now(),
      category: "Video Referensi",
      title: "Tonton Video Ini",
      subtitle: "Klik Thumbnail untuk Membuka YouTube",
      description: "Video ini adalah referensi tambahan. Klik gambar di samping untuk menonton video lengkapnya langsung di YouTube.",
      points: [
        "**Sumber:** YouTube Channel Terpercaya.",
        "**Aktivitas:** Klik thumbnail untuk membuka.",
        "**Tugas:** Catat poin penting setelah menonton."
      ],
      fact: "Menonton video pembelajaran dapat meningkatkan retensi ingatan hingga 50% dibandingkan hanya membaca teks.",
      icon: <Youtube size={80} className="text-white opacity-90" />,
      gradient: "from-red-600 to-red-800",
      accent: "bg-red-600",
      videoUrl: watchUrl
    };

    const updatedSlides = [...slides, newSlide];
    setSlides(updatedSlides);
    setCurrent(updatedSlides.length - 1); // Go to the new slide
    setShowLinkModal(false);
  };

  const handleDownload = () => {
    setDownloadState('loading');
    
    // Simulate delay
    setTimeout(() => {
      try {
        // 1. Construct HTML Content for Document
        const slideHtml = slides.map(slide => `
          <div style="page-break-after: always; padding: 20px; border: 2px solid #e2e8f0; border-radius: 10px; margin-bottom: 20px;">
             <h2 style="color: #4338ca; font-size: 24px; margin-bottom: 5px;">${slide.title}</h2>
             <h3 style="color: #64748b; font-size: 18px; margin-top: 0;">${slide.subtitle}</h3>
             
             ${slide.videoUrl ? `<p style="color: #dc2626; font-weight: bold;">[Link Video: ${slide.videoUrl}]</p>` : ''}

             <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; margin: 15px 0;">
                <p style="font-size: 14pt; line-height: 1.5; color: #334155;">${slide.description}</p>
             </div>

             <h4 style="color: #1e293b; border-bottom: 1px solid #cbd5e1; padding-bottom: 5px;">Poin Utama:</h4>
             <ul style="margin-bottom: 20px;">
                ${slide.points.map(p => `<li style="margin-bottom: 8px; color: #475569;">${p.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</li>`).join('')}
             </ul>

             <div style="background-color: #fffbeb; border: 1px solid #fcd34d; padding: 15px; border-radius: 8px; color: #92400e;">
                <strong>💡 Tahukah Kamu?</strong> <br/>
                ${slide.fact}
             </div>
          </div>
        `).join('');

        const docContent = `
          <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
          <head>
            <meta charset="utf-8">
            <title>Slide Materi Media Sosial</title>
            <style>
              body { font-family: 'Segoe UI', Arial, sans-serif; }
            </style>
          </head>
          <body>
            <div style="text-align: center; margin-bottom: 40px;">
               <h1 style="color: #1e293b; font-size: 32px;">Materi Pembelajaran Interaktif</h1>
               <h2 style="color: #4f46e5;">Media Sosial: Dampak & Manfaat</h2>
               <p>Kelas 8 - Bimbingan Konseling</p>
            </div>
            ${slideHtml}
            <div style="text-align: center; margin-top: 30px; color: #94a3b8; font-size: 12px;">
              Dicetak dari Aplikasi Media Pembelajaran Mendalam
            </div>
          </body>
          </html>
        `;

        // 2. Create Blob and Trigger Download
        const blob = new Blob(['\ufeff', docContent], { type: 'application/msword' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = "Materi_Media_Sosial_Kelas_8.doc"; 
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

  const activeSlide = slides[current];
  // Extract Video ID for thumbnail if current slide has video
  const currentVideoId = activeSlide.videoUrl ? getYouTubeId(activeSlide.videoUrl) : null;

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] pb-10 px-4 relative">
      
      {/* Header Kecil dengan Tombol Download & Upload */}
      <div className="w-full max-w-6xl flex flex-col md:flex-row justify-between items-center mb-4 gap-3">
        <h2 className="text-xl font-bold text-slate-700">Materi Interaktif Kelas 8</h2>
        <div className="flex gap-2">
            <button 
              onClick={handleOpenLinkModal}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-semibold shadow-md"
            >
              <Youtube size={16} /> Tambah Link YouTube
            </button>
            <button 
              onClick={() => setShowDownloadModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors text-sm font-semibold shadow-md"
            >
              <Download size={16} /> Unduh Materi
            </button>
        </div>
      </div>

      {/* Container Materi */}
      <div className="w-full max-w-6xl bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[600px] border border-slate-100">
        
        {/* Kolom Visual (Kiri pada Desktop) */}
        <div className={`
          relative w-full md:w-2/5 flex flex-col justify-between
          ${activeSlide.videoUrl ? 'bg-black p-0' : `p-10 bg-gradient-to-br ${activeSlide.gradient} text-white`}
          transition-all duration-500 group
        `}>
          
          {activeSlide.videoUrl && currentVideoId ? (
             // --- TAMPILAN THUMBNAIL VIDEO (Link) ---
             <a 
               href={activeSlide.videoUrl} 
               target="_blank" 
               rel="noopener noreferrer"
               className="absolute inset-0 w-full h-full flex items-center justify-center bg-black cursor-pointer group block text-decoration-none z-10"
               title="Klik untuk membuka di YouTube"
             >
                 {/* Background Thumbnail */}
                 <div 
                   className="absolute inset-0 bg-cover bg-center opacity-80 group-hover:opacity-60 transition-opacity duration-300"
                   style={{ backgroundImage: `url(https://img.youtube.com/vi/${currentVideoId}/hqdefault.jpg)` }}
                 ></div>

                 {/* Play Button Overlay */}
                 <div className="relative z-20 flex flex-col items-center transform group-hover:scale-110 transition-transform duration-300">
                    <div className="w-20 h-20 bg-red-600/90 rounded-full flex items-center justify-center shadow-2xl mb-4 backdrop-blur-sm border-2 border-white/20">
                       <PlayCircle size={40} className="text-white fill-white ml-1" />
                    </div>
                    <span className="px-5 py-2.5 bg-black/70 backdrop-blur-md text-white rounded-full text-sm font-bold flex items-center gap-2 border border-white/30 shadow-lg hover:bg-red-600 transition-colors">
                       <ExternalLink size={14}/> Buka di YouTube
                    </span>
                 </div>

                 {/* Slide Counter */}
                 <div className="absolute top-4 left-4 z-30">
                    <div className="inline-block px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-xs font-bold tracking-widest uppercase border border-white/30 text-white shadow-lg">
                        Slide {current + 1} dari {slides.length}
                    </div>
                 </div>
             </a>
          ) : (
             // --- TAMPILAN STANDAR (ICON/GAMBAR) ---
             <>
                {/* Decorative Shapes */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute bottom-10 right-10 w-60 h-60 bg-black rounded-full blur-3xl mix-blend-overlay"></div>
                </div>

                <div className="relative z-10">
                    <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold tracking-widest uppercase mb-6 border border-white/30">
                        Slide {current + 1} dari {slides.length}
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4 drop-shadow-md">
                    {activeSlide.title}
                    </h2>
                    <p className="text-xl font-medium text-white/90 border-l-4 border-white/50 pl-4">
                    {activeSlide.subtitle}
                    </p>
                </div>

                <div className="relative z-10 flex items-center justify-center py-10 animate-float">
                    {activeSlide.icon}
                </div>

                <div className="relative z-10 bg-black/20 backdrop-blur-sm p-4 rounded-xl border border-white/10">
                    <div className="flex items-start gap-3">
                    <Eye size={20} className="mt-1 shrink-0 text-yellow-300"/>
                    <div>
                        <h4 className="font-bold text-sm text-yellow-300 uppercase mb-1">Tahukah Kamu?</h4>
                        <p className="text-sm leading-relaxed text-white/90">{activeSlide.fact}</p>
                    </div>
                    </div>
                </div>
             </>
          )}

        </div>

        {/* Kolom Konten (Kanan pada Desktop) */}
        <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col justify-center bg-slate-50 relative">
           <div className="mb-2">
              <span className={`text-sm font-bold uppercase tracking-wider ${activeSlide.videoUrl ? 'text-red-600' : activeSlide.gradient.split(' ')[1].replace('to-', 'text-')}`}>
                {activeSlide.category}
              </span>
           </div>
           
           <h3 className="text-2xl font-bold text-slate-800 mb-6">{activeSlide.videoUrl ? 'Tentang Video Ini' : 'Penjelasan Simpel'}</h3>
           
           <p className="text-slate-600 text-lg leading-relaxed mb-8">
             {activeSlide.description}
           </p>

           <div className="space-y-4 mb-8">
              {activeSlide.points.map((point, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-slate-100 hover:border-slate-300 transition-colors">
                   <div className={`w-2 h-full min-h-[1.5rem] w-1.5 rounded-full ${activeSlide.accent} shrink-0 mt-1`}></div>
                   <p className="text-slate-700" dangerouslySetInnerHTML={{ __html: point.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                </div>
              ))}
           </div>

           {/* --- KOTAK MERAH LINK YOUTUBE --- */}
           {activeSlide.videoUrl && (
             <div className="mb-8 p-4 border-2 border-red-500 rounded-xl bg-red-50 flex items-center gap-3 text-red-700 animate-fade-in shadow-sm">
                <Youtube size={24} className="shrink-0 text-red-600" />
                <div className="overflow-hidden">
                   <p className="font-bold text-sm mb-1 uppercase tracking-wide">Link Video YouTube:</p>
                   <a 
                     href={activeSlide.videoUrl} 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="text-base font-medium underline hover:text-red-900 truncate block"
                   >
                     {activeSlide.videoUrl}
                   </a>
                </div>
             </div>
           )}

           {/* Controls */}
           <div className="mt-auto flex items-center justify-between border-t border-slate-200 pt-6">
              <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 max-w-[200px] md:max-w-none">
                 {slides.map((_, i) => (
                   <button 
                     key={i}
                     onClick={() => setCurrent(i)}
                     className={`h-2 rounded-full transition-all duration-300 flex-shrink-0 ${i === current ? `w-8 ${activeSlide.accent}` : 'w-2 bg-slate-300'}`}
                   />
                 ))}
              </div>

              <div className="flex gap-3 flex-shrink-0">
                 <button 
                   onClick={prev}
                   className="w-12 h-12 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all active:scale-95"
                 >
                   <ChevronLeft size={24} />
                 </button>
                 <button 
                   onClick={next}
                   className={`w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg transition-all active:scale-95 bg-gradient-to-r ${activeSlide.videoUrl ? 'from-red-600 to-red-800' : activeSlide.gradient}`}
                 >
                   <ChevronRight size={24} />
                 </button>
              </div>
           </div>
        </div>
      </div>

      {/* --- MODAL DOWNLOAD --- */}
      {showDownloadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative">
            <button 
              onClick={() => { setShowDownloadModal(false); setDownloadState('idle'); }}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 bg-slate-100 rounded-full"
            >
              <X size={20} />
            </button>

            <div className="p-8 flex flex-col items-center text-center">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-colors duration-300 ${
                downloadState === 'success' ? 'bg-green-100 text-green-600' : 'bg-indigo-100 text-indigo-600'
              }`}>
                {downloadState === 'loading' ? (
                  <Loader2 size={40} className="animate-spin" />
                ) : downloadState === 'success' ? (
                  <CheckCircle size={40} />
                ) : (
                  <FileText size={40} />
                )}
              </div>

              <h3 className="text-2xl font-bold text-slate-800 mb-2">
                {downloadState === 'success' ? 'Download Berhasil!' : 'Unduh Materi PPT'}
              </h3>
              <p className="text-slate-500 mb-8">
                {downloadState === 'loading' 
                  ? 'Sedang menyiapkan file materi...' 
                  : downloadState === 'success' 
                  ? 'File materi sudah tersimpan di perangkatmu. Selamat belajar!' 
                  : 'Dapatkan rangkuman slide materi Media Sosial ini untuk belajar offline (Format .doc).'}
              </p>

              {downloadState === 'idle' && (
                <button 
                  onClick={handleDownload}
                  className="w-full py-3 px-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <Download size={20} />
                  Download Sekarang
                </button>
              )}
              
              {downloadState === 'success' && (
                <button 
                  onClick={() => { setShowDownloadModal(false); setDownloadState('idle'); }}
                  className="w-full py-3 px-6 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold transition-all"
                >
                  Tutup
                </button>
              )}
            </div>
            
            <div className="bg-slate-50 p-3 text-center border-t border-slate-100">
               <p className="text-xs text-slate-400">© 2024 Media Pembelajaran Mendalam</p>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL INPUT YOUTUBE LINK --- */}
      {showLinkModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden relative">
            <button 
              onClick={() => setShowLinkModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 bg-slate-100 rounded-full"
            >
              <X size={20} />
            </button>
            
            <div className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
                  <Youtube size={24} />
                </div>
                <div>
                   <h3 className="text-xl font-bold text-slate-800">Tambah Video YouTube</h3>
                   <p className="text-slate-500 text-sm">Masukkan link video yang ingin ditampilkan.</p>
                </div>
              </div>

              <form onSubmit={handleSubmitLink} className="space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Link YouTube (URL)</label>
                    <div className="relative">
                       <input 
                         type="text" 
                         value={linkInput}
                         onChange={(e) => setLinkInput(e.target.value)}
                         placeholder="Contoh: https://youtu.be/..."
                         className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all"
                         autoFocus
                       />
                       <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    </div>
                    <p className="text-xs text-slate-400 mt-2">
                       Mendukung format: youtube.com/watch, youtu.be, youtube.com/shorts
                    </p>
                 </div>

                 <div className="flex gap-3 pt-2">
                    <button 
                      type="button" 
                      onClick={() => setShowLinkModal(false)}
                      className="flex-1 py-3 bg-slate-100 text-slate-700 rounded-xl font-bold hover:bg-slate-200 transition-colors"
                    >
                      Batal
                    </button>
                    <button 
                      type="submit" 
                      className="flex-1 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 shadow-lg shadow-red-200 transition-colors flex items-center justify-center gap-2"
                    >
                      <Youtube size={18} /> Tambahkan
                    </button>
                 </div>
              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Material;