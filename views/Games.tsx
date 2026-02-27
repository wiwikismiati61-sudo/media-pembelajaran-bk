import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Trophy, RotateCcw, Play, CheckCircle2, XCircle, X, Timer, Flag, ArrowRight, Info } from 'lucide-react';

// --- DATA SOAL (35 Soal) ---
const gameQuestions = [
  { q: "Apa dampak negatif memposting alamat rumah sembarangan?", a: "Pencurian/Stalking", b: "Terkenal", correct: "a" },
  { q: "Aplikasi untuk mencari koneksi profesional/kerja adalah?", a: "LinkedIn", b: "TikTok", correct: "a" },
  { q: "Istilah takut ketinggalan tren disebut?", a: "JOMO", b: "FOMO", correct: "b" },
  { q: "Jika ada teman dibully di grup WA, kita harus?", a: "Ikut tertawa", b: "Mengingatkan/Lapor", correct: "b" },
  { q: "Jejak digital bersifat?", a: "Sementara", b: "Permanen", correct: "b" },
  { q: "Berapa batas usia minimal rata-rata medsos?", a: "13 Tahun", b: "7 Tahun", correct: "a" },
  { q: "Berita bohong yang disebar disebut?", a: "Fakta", b: "Hoax", correct: "b" },
  { q: "Fitur untuk menjaga privasi akun adalah?", a: "Private Account", b: "Public Account", correct: "a" },
  { q: "Menggunakan HP berlebihan sebelum tidur menyebabkan?", a: "Insomnia", b: "Mimpi Indah", correct: "a" },
  { q: "Body Shaming adalah contoh dari?", a: "Pujian", b: "Cyberbullying", correct: "b" },
  { q: "Apa manfaat positif medsos untuk pelajar?", a: "Cari Materi Belajar", b: "Contek Jawaban", correct: "a" },
  { q: "Tindakan menyebar data pribadi orang lain disebut?", a: "Doxing", b: "Fishing", correct: "a" },
  { q: "Sikap terbaik saat melihat berita provokatif?", a: "Langsung Share", b: "Cek Kebenaran", correct: "b" },
  { q: "Media sosial berbasis video pendek adalah?", a: "TikTok/Reels", b: "Twitter", correct: "a" },
  { q: "Membandingkan diri dengan orang lain di medsos memicu?", a: "Insecure", b: "Percaya Diri", correct: "a" },
  { q: "Kata sandi yang kuat harus mengandung?", a: "Tanggal Lahir", b: "Kombinasi Karakter", correct: "b" },
  { q: "Phishing adalah upaya untuk?", a: "Mencuri Data", b: "Memancing Ikan", correct: "a" },
  { q: "Apa itu 'Netizen'?", a: "Warga Internet", b: "Warga Asing", correct: "a" },
  { q: "Undang-undang yang mengatur internet di Indonesia?", a: "UU ITE", b: "KUHP", correct: "a" },
  { q: "Etika berkomentar yang baik adalah?", a: "Pakai Capslock", b: "Sopan & Santun", correct: "b" },
  { q: "Algoritma medsos bertujuan untuk?", a: "Meningkatkan Layar", b: "Menghemat Baterai", correct: "a" },
  { q: "Konten yang aman dibagikan adalah?", a: "Karya Seni/Hobi", b: "PIN ATM", correct: "a" },
  { q: "Kecanduan medsos dapat mengurangi?", a: "Interaksi Sosial Nyata", b: "Kuota Internet", correct: "a" },
  { q: "Fitur 'Report' digunakan untuk?", a: "Melapor Konten Buruk", b: "Menyukai Foto", correct: "a" },
  { q: "Influencer bertugas untuk?", a: "Mempengaruhi Audiens", b: "Menipu Orang", correct: "a" },
  { q: "Jika akun dibajak, langkah pertama adalah?", a: "Buat Akun Baru", b: "Ganti Password/Lapor", correct: "b" },
  { q: "Screen time ideal untuk hiburan adalah?", a: "< 2 Jam", b: "> 6 Jam", correct: "a" },
  { q: "Clickbait adalah judul yang?", a: "Jujur", b: "Menipu/Sensasional", correct: "b" },
  { q: "Grup komunitas hobi di FB bermanfaat untuk?", a: "Belajar hal baru", b: "Berdebat", correct: "a" },
  { q: "Two-Factor Authentication berguna untuk?", a: "Keamanan Ganda", b: "Memperlambat Login", correct: "a" },
  { q: "Apa itu 'Troll' di internet?", a: "Orang iseng/provokator", b: "Monster", correct: "a" },
  { q: "Mencantumkan lokasi live (real-time) berbahaya karena?", a: "Mengundang penjahat", b: "Keren", correct: "a" },
  { q: "Menghargai hak cipta orang lain dengan cara?", a: "Repost tanpa izin", b: "Mencantumkan Sumber", correct: "b" },
  { q: "Digital Detox artinya?", a: "Puasa Medsos", b: "Beli Gadget Baru", correct: "a" },
  { q: "Identitas asli di dunia maya disebut?", a: "Avatar", b: "Digital Identity", correct: "b" }
];

// Shuffle array helper
const shuffle = (array: any[]) => {
  return array.sort(() => Math.random() - 0.5);
};

// 3D Avatars
const AVATAR_BOY = "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Man%20Student.png";
const AVATAR_GIRL = "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/People/Woman%20Student.png";

const Games: React.FC = () => {
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'winner'>('intro');
  const [questionsP1, setQuestionsP1] = useState<typeof gameQuestions>([]);
  const [questionsP2, setQuestionsP2] = useState<typeof gameQuestions>([]);
  
  // Popup State
  const [showPopup, setShowPopup] = useState(false);

  // Player State
  // Score berfungsi sebagai posisi langkah (Jumlah Benar)
  const [p1Score, setP1Score] = useState(0); 
  const [p2Score, setP2Score] = useState(0);
  
  // Wrong Answers Count
  const [p1Wrong, setP1Wrong] = useState(0);
  const [p2Wrong, setP2Wrong] = useState(0);

  const [p1Idx, setP1Idx] = useState(0);
  const [p2Idx, setP2Idx] = useState(0);
  const [winner, setWinner] = useState<string | null>(null);

  // Timer State (20 Seconds)
  const [p1Timer, setP1Timer] = useState(20);
  const [p2Timer, setP2Timer] = useState(20);

  // Animation States
  const [p1Status, setP1Status] = useState<'idle' | 'jump' | 'wrong'>('idle');
  const [p2Status, setP2Status] = useState<'idle' | 'jump' | 'wrong'>('idle');

  // Refs for timer logic to access current state inside interval
  const p1StatusRef = useRef(p1Status);
  const p2StatusRef = useRef(p2Status);
  
  // Sync refs
  useEffect(() => { p1StatusRef.current = p1Status; }, [p1Status]);
  useEffect(() => { p2StatusRef.current = p2Status; }, [p2Status]);

  // Show Popup on Mount
  useEffect(() => {
    const timer = setTimeout(() => setShowPopup(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const TARGET_SCORE = 10; // Sesuai request: 10 Soal/Langkah
  const TIME_LIMIT = 20;

  const startGame = () => {
    setQuestionsP1(shuffle([...gameQuestions]));
    setQuestionsP2(shuffle([...gameQuestions]));
    setP1Score(0);
    setP2Score(0);
    setP1Wrong(0);
    setP2Wrong(0);
    setP1Idx(0);
    setP2Idx(0);
    setP1Timer(TIME_LIMIT);
    setP2Timer(TIME_LIMIT);
    setWinner(null);
    setGameState('playing');
  };

  // --- TIMER LOGIC ---
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (gameState === 'playing') {
      interval = setInterval(() => {
        
        // Timer Player 1
        setP1Timer(prev => {
          if (p1StatusRef.current !== 'idle') return prev;
          if (prev <= 1) {
            handleTimeout(1);
            return TIME_LIMIT;
          }
          return prev - 1;
        });

        // Timer Player 2
        setP2Timer(prev => {
          if (p2StatusRef.current !== 'idle') return prev;
          if (prev <= 1) {
            handleTimeout(2);
            return TIME_LIMIT;
          }
          return prev - 1;
        });

      }, 1000);
    }

    return () => clearInterval(interval);
  }, [gameState]);

  const handleTimeout = (player: 1 | 2) => {
    if (player === 1) {
      setP1Status('wrong');
      setP1Wrong(prev => prev + 1); // Tambah salah karena waktu habis
      setTimeout(() => {
        setP1Status('idle');
        setP1Idx(prev => (prev + 1) % questionsP1.length);
        setP1Timer(TIME_LIMIT);
      }, 600);
    } else {
      setP2Status('wrong');
      setP2Wrong(prev => prev + 1); // Tambah salah karena waktu habis
      setTimeout(() => {
        setP2Status('idle');
        setP2Idx(prev => (prev + 1) % questionsP2.length);
        setP2Timer(TIME_LIMIT);
      }, 600);
    }
  };

  const handleAnswer = (player: 1 | 2, choice: 'a' | 'b') => {
    if (gameState !== 'playing') return;

    if (player === 1) {
      const currentQ = questionsP1[p1Idx];
      if (choice === currentQ.correct) {
        setP1Status('jump');
        setP1Score(prev => {
          const newScore = prev + 1;
          if (newScore >= TARGET_SCORE) finishGame('Player 1 (Cowok)');
          return newScore;
        });
      } else {
        setP1Status('wrong');
        setP1Wrong(prev => prev + 1);
      }
      setTimeout(() => {
        setP1Status('idle');
        setP1Idx(prev => (prev + 1) % questionsP1.length);
        setP1Timer(TIME_LIMIT);
      }, 600);

    } else {
      const currentQ = questionsP2[p2Idx];
      if (choice === currentQ.correct) {
        setP2Status('jump');
        setP2Score(prev => {
          const newScore = prev + 1;
          if (newScore >= TARGET_SCORE) finishGame('Player 2 (Cewek)');
          return newScore;
        });
      } else {
        setP2Status('wrong');
        setP2Wrong(prev => prev + 1);
      }
      setTimeout(() => {
        setP2Status('idle');
        setP2Idx(prev => (prev + 1) % questionsP2.length);
        setP2Timer(TIME_LIMIT);
      }, 600);
    }
  };

  const finishGame = (winnerName: string) => {
    setWinner(winnerName);
    setGameState('winner');
  };

  const leaderScore = Math.max(p1Score, p2Score);
  const STEP_SIZE = 140;
  const cameraOffset = Math.max(0, (leaderScore - 2) * STEP_SIZE);

  const containerClass = (gameState === 'playing' || gameState === 'winner')
    ? "fixed inset-0 z-[100] bg-slate-900 w-full h-full overflow-hidden font-sans select-none"
    : "min-h-[80vh] w-full bg-slate-900 rounded-3xl overflow-hidden font-sans select-none relative flex flex-col items-center justify-center shadow-2xl border-4 border-slate-800";

  const getTimerColor = (time: number) => {
    if (time > 10) return "bg-green-500";
    if (time > 5) return "bg-yellow-500 animate-pulse";
    return "bg-red-500 animate-pulse";
  };

  return (
    <div className={containerClass}>
      
      {/* --- INTRO SCREEN --- */}
      {gameState === 'intro' && (
        <div className="flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900 to-purple-900 text-white p-8 w-full h-full">
          <div className="relative mb-8 group">
            <div className="absolute inset-0 bg-blue-500 blur-3xl opacity-30 rounded-full animate-pulse"></div>
            <img src={AVATAR_BOY} alt="Boy" className="w-32 h-32 md:w-40 md:h-40 inline-block mr-[-20px] relative z-10 animate-bounce delay-75 drop-shadow-2xl" />
             <img src={AVATAR_GIRL} alt="Girl" className="w-32 h-32 md:w-40 md:h-40 inline-block ml-[-20px] relative z-20 animate-bounce drop-shadow-2xl" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-center mb-2 tracking-tight">
            JEJAK <span className="text-yellow-400">PETUALANG</span>
          </h1>
          <p className="text-indigo-200 text-lg mb-8 font-medium">Edisi: Media Sosial & Etika Digital</p>
          <button onClick={startGame} className="group relative px-10 py-5 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full font-black text-white text-2xl shadow-[0_0_40px_rgba(234,179,8,0.5)] hover:scale-105 transition-all flex items-center gap-4">
             <Play fill="white" size={32}/> MULAI GAME
          </button>
        </div>
      )}

      {/* --- GAMEPLAY --- */}
      {gameState === 'playing' && (
        <>
          <button onClick={() => setGameState('intro')} className="absolute top-4 right-4 z-50 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all border border-white/20" title="Keluar Permainan">
            <X size={24} />
          </button>

          {/* 1. VISUAL WORLD (Top 50%) */}
          <div className="absolute top-0 left-0 w-full h-[50%] bg-sky-200 overflow-hidden border-b-8 border-indigo-900/30">
            <div className="absolute top-10 left-0 w-[200%] h-full flex opacity-60" style={{ transform: `translateX(-${cameraOffset * 0.2}px)` }}>
               <div className="w-64 h-32 bg-white/40 rounded-full blur-3xl ml-20"></div>
               <div className="w-96 h-40 bg-white/30 rounded-full blur-3xl ml-80 mt-10"></div>
            </div>

            <div className="absolute top-0 left-0 h-full flex items-center transition-transform duration-700 ease-in-out pl-40" style={{ transform: `translateX(-${cameraOffset}px)` }}>
              {Array.from({ length: TARGET_SCORE + 5 }).map((_, i) => (
                <div key={i} className="relative w-[140px] h-full flex flex-col justify-center shrink-0 group">
                   
                   {/* START MARKER */}
                   {i === 0 && (
                     <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-full pr-6 z-0 flex flex-col items-end">
                       <div className="text-white/40 font-black text-3xl tracking-widest origin-right -rotate-90 translate-x-full">START</div>
                       <div className="h-40 border-r-4 border-dashed border-white/40"></div>
                     </div>
                   )}

                   {/* FINISH MARKER */}
                   {i === TARGET_SCORE && (
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 flex flex-col items-center opacity-60">
                        <div className="text-yellow-400 font-black text-4xl tracking-widest mb-32 animate-pulse">FINISH</div>
                        <div className="absolute top-10 w-32 h-40 border-x-4 border-dashed border-white/40"></div>
                     </div>
                   )}

                   <div className="absolute top-4 left-1/2 -translate-x-1/2 text-sky-900/20 font-black text-6xl">{i}</div>
                   
                   {/* P1 Lane */}
                   <div className="h-32 flex items-center justify-center relative">
                      <div className={`w-28 h-10 bg-green-500 rounded-[100%] border-b-8 border-green-700 shadow-xl relative z-0 ${i === TARGET_SCORE ? 'bg-yellow-400 border-yellow-600' : ''}`}>
                         {i === TARGET_SCORE && <Trophy className="absolute -top-10 left-1/2 -translate-x-1/2 text-yellow-500 drop-shadow-md animate-bounce" size={40} />}
                      </div>
                      {p1Score === i && (
                        <div className={`absolute bottom-6 z-20 transition-all duration-300 ${p1Status === 'jump' ? 'animate-hop' : 'animate-float'} ${p1Status === 'wrong' ? 'animate-shake grayscale' : ''}`}>
                           <img src={AVATAR_BOY} className="w-24 h-24 drop-shadow-2xl object-contain" alt="P1" />
                           {p1Status === 'jump' && <div className="absolute -top-10 left-1/2 text-green-600 font-black text-xl animate-fade-up">+1</div>}
                        </div>
                      )}
                   </div>
                   
                   {/* P2 Lane */}
                   <div className="h-32 flex items-center justify-center relative mt-4">
                      <div className={`w-28 h-10 bg-emerald-500 rounded-[100%] border-b-8 border-emerald-700 shadow-xl relative z-0 ${i === TARGET_SCORE ? 'bg-yellow-400 border-yellow-600' : ''}`}></div>
                      {p2Score === i && (
                        <div className={`absolute bottom-6 z-20 transition-all duration-300 ${p2Status === 'jump' ? 'animate-hop' : 'animate-float'} ${p2Status === 'wrong' ? 'animate-shake grayscale' : ''}`}>
                           <img src={AVATAR_GIRL} className="w-24 h-24 drop-shadow-2xl object-contain" alt="P2" />
                           {p2Status === 'jump' && <div className="absolute -top-10 left-1/2 text-green-600 font-black text-xl animate-fade-up">+1</div>}
                        </div>
                      )}
                   </div>
                </div>
              ))}
            </div>
            <div className="absolute bottom-0 w-full h-12 bg-gradient-to-t from-sky-400 to-transparent opacity-60"></div>
          </div>

          {/* 2. CONTROLS AREA (Bottom 50%) */}
          <div className="absolute bottom-0 left-0 w-full h-[50%] bg-white flex flex-col">
            
            {/* Question Bar */}
            <div className="flex-[0_0_auto] h-24 bg-slate-800 flex items-center overflow-hidden border-y-4 border-slate-700 relative z-20 shadow-xl">
               <div className="w-1/2 h-full border-r border-slate-600 flex items-center justify-center px-6 relative overflow-hidden">
                  <span className="text-indigo-400 text-xs font-black absolute top-2 left-3 uppercase tracking-wider bg-slate-900/50 px-2 rounded">Soal P1</span>
                  <p className="text-white font-bold text-base md:text-lg leading-snug text-center">{questionsP1[p1Idx].q}</p>
               </div>
               <div className="w-1/2 h-full flex items-center justify-center px-6 relative overflow-hidden">
                  <span className="text-pink-400 text-xs font-black absolute top-2 right-3 uppercase tracking-wider bg-slate-900/50 px-2 rounded">Soal P2</span>
                  <p className="text-white font-bold text-base md:text-lg leading-snug text-center">{questionsP2[p2Idx].q}</p>
               </div>
            </div>

            {/* Controls */}
            <div className="flex-1 grid grid-cols-2 gap-4 p-4 bg-slate-100">
              
              {/* PLAYER 1 CONTROLS */}
              <div className="bg-indigo-100 rounded-2xl p-3 flex flex-col justify-between border-4 border-indigo-200 relative shadow-sm">
                 <div className="absolute -top-10 left-0 right-0 flex justify-between items-end px-2">
                    <div className="bg-indigo-600 text-white px-4 py-1 rounded-t-lg font-bold text-sm uppercase tracking-widest shadow-lg border-x-4 border-t-4 border-indigo-800">
                        Player 1
                    </div>
                    {/* P1 Timer */}
                    <div className="flex flex-col items-end mb-1">
                        <div className="flex items-center gap-1 text-slate-800 font-black text-sm mb-1">
                            <Timer size={14}/> {p1Timer}s
                        </div>
                        <div className="w-24 h-3 bg-white rounded-full overflow-hidden border border-slate-300">
                            <div className={`h-full transition-all duration-1000 ease-linear ${getTimerColor(p1Timer)}`} style={{ width: `${(p1Timer / TIME_LIMIT) * 100}%` }}></div>
                        </div>
                    </div>
                 </div>
                 
                 <div className="flex-1 flex flex-col gap-3 justify-center pt-2">
                    <button onClick={() => handleAnswer(1, 'a')} disabled={p1Status !== 'idle'} className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-lg md:text-xl shadow-[0_4px_0_rgb(49,46,129)] active:shadow-none active:translate-y-[4px] transition-all border-2 border-indigo-400 flex items-center justify-center text-center px-4">
                      A. {questionsP1[p1Idx].a}
                    </button>
                    <button onClick={() => handleAnswer(1, 'b')} disabled={p1Status !== 'idle'} className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-lg md:text-xl shadow-[0_4px_0_rgb(49,46,129)] active:shadow-none active:translate-y-[4px] transition-all border-2 border-indigo-400 flex items-center justify-center text-center px-4">
                      B. {questionsP1[p1Idx].b}
                    </button>
                 </div>
              </div>

              {/* PLAYER 2 CONTROLS */}
              <div className="bg-pink-100 rounded-2xl p-3 flex flex-col justify-between border-4 border-pink-200 relative shadow-sm">
                 <div className="absolute -top-10 left-0 right-0 flex justify-between items-end px-2 flex-row-reverse">
                    <div className="bg-pink-600 text-white px-4 py-1 rounded-t-lg font-bold text-sm uppercase tracking-widest shadow-lg border-x-4 border-t-4 border-pink-800">
                        Player 2
                    </div>
                    {/* P2 Timer */}
                    <div className="flex flex-col items-start mb-1">
                        <div className="flex items-center gap-1 text-slate-800 font-black text-sm mb-1">
                            <Timer size={14}/> {p2Timer}s
                        </div>
                        <div className="w-24 h-3 bg-white rounded-full overflow-hidden border border-slate-300">
                            <div className={`h-full transition-all duration-1000 ease-linear ${getTimerColor(p2Timer)}`} style={{ width: `${(p2Timer / TIME_LIMIT) * 100}%` }}></div>
                        </div>
                    </div>
                 </div>

                 <div className="flex-1 flex flex-col gap-3 justify-center pt-2">
                    <button onClick={() => handleAnswer(2, 'a')} disabled={p2Status !== 'idle'} className="flex-1 bg-pink-600 hover:bg-pink-500 text-white rounded-xl font-bold text-lg md:text-xl shadow-[0_4px_0_rgb(157,23,77)] active:shadow-none active:translate-y-[4px] transition-all border-2 border-pink-400 flex items-center justify-center text-center px-4">
                      A. {questionsP2[p2Idx].a}
                    </button>
                    <button onClick={() => handleAnswer(2, 'b')} disabled={p2Status !== 'idle'} className="flex-1 bg-pink-600 hover:bg-pink-500 text-white rounded-xl font-bold text-lg md:text-xl shadow-[0_4px_0_rgb(157,23,77)] active:shadow-none active:translate-y-[4px] transition-all border-2 border-pink-400 flex items-center justify-center text-center px-4">
                      B. {questionsP2[p2Idx].b}
                    </button>
                 </div>
              </div>

            </div>
          </div>
        </>
      )}

      {/* --- WINNER SCREEN --- */}
      {gameState === 'winner' && (
        <div className="absolute inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center text-white animate-fade-in p-6">
          <div className="relative mb-6">
             <Trophy size={140} className="text-yellow-400 drop-shadow-[0_0_50px_rgba(250,204,21,0.8)] animate-bounce" />
          </div>
          <h2 className="text-3xl font-bold text-indigo-200 uppercase tracking-widest mb-2">Pemenangnya</h2>
          <h1 className="text-5xl md:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-orange-400 to-yellow-300 animate-gradient-x text-center mb-8">{winner}</h1>
          
          {/* STATISTIK SKOR */}
          <div className="flex flex-col md:flex-row gap-6 w-full max-w-3xl justify-center mb-10">
              
              {/* Card Pemenang */}
              <div className="bg-slate-800/80 p-6 rounded-2xl border-2 border-yellow-500 text-center flex-1">
                 <div className="text-yellow-400 font-bold uppercase mb-4 tracking-widest border-b border-white/10 pb-2">Statistik Pemenang</div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-900/50 p-3 rounded-lg">
                        <div className="text-3xl font-black text-green-400">{winner?.includes('1') ? p1Score : p2Score}</div>
                        <div className="text-xs text-green-300 uppercase">Benar</div>
                    </div>
                    <div className="bg-red-900/50 p-3 rounded-lg">
                        <div className="text-3xl font-black text-red-400">{winner?.includes('1') ? p1Wrong : p2Wrong}</div>
                        <div className="text-xs text-red-300 uppercase">Salah</div>
                    </div>
                 </div>
              </div>

              {/* Card Lawan */}
              <div className="bg-slate-800/50 p-6 rounded-2xl border border-white/10 text-center flex-1 grayscale opacity-80">
                 <div className="text-slate-400 font-bold uppercase mb-4 tracking-widest border-b border-white/10 pb-2">Statistik Lawan</div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-900/30 p-3 rounded-lg">
                        <div className="text-3xl font-black text-green-400/70">{winner?.includes('1') ? p2Score : p1Score}</div>
                        <div className="text-xs text-green-300/70 uppercase">Benar</div>
                    </div>
                    <div className="bg-red-900/30 p-3 rounded-lg">
                        <div className="text-3xl font-black text-red-400/70">{winner?.includes('1') ? p2Wrong : p1Wrong}</div>
                        <div className="text-xs text-red-300/70 uppercase">Salah</div>
                    </div>
                 </div>
              </div>

          </div>

          <div className="flex flex-col gap-4 w-64">
            <button onClick={startGame} className="w-full py-4 bg-white text-indigo-900 rounded-2xl font-black text-xl hover:bg-indigo-50 transition-all active:scale-95 shadow-lg flex items-center justify-center gap-2">
              <RotateCcw size={24}/> MAIN LAGI
            </button>
            <button onClick={() => setGameState('intro')} className="w-full py-4 bg-transparent border-2 border-white/30 text-white rounded-2xl font-bold hover:bg-white/10 transition-all active:scale-95">
              MENU UTAMA
            </button>
          </div>
        </div>
      )}

      {/* --- POPUP WELCOME MODAL --- */}
      {showPopup && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in font-sans">
           <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden relative border-4 border-indigo-100 transform transition-all scale-100 animate-slide-up">
              
              {/* Close Button */}
              <button 
                onClick={() => setShowPopup(false)}
                className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white z-20 transition-colors"
              >
                <X size={20} />
              </button>
              
              {/* Header */}
              <div className="bg-indigo-600 p-8 text-white text-center relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                 <div className="absolute bottom-0 left-0 w-24 h-24 bg-yellow-400 opacity-20 rounded-full blur-xl -ml-5 -mb-5"></div>
                 
                 <div className="relative z-10 flex flex-col items-center">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mb-4 border-2 border-white/30 shadow-lg">
                       <Sparkles size={32} className="text-yellow-300 animate-pulse" />
                    </div>
                    <h2 className="text-2xl font-bold leading-tight">Selamat Datang,<br/>Sobat Digital! 👋</h2>
                 </div>
              </div>

              {/* Body */}
              <div className="p-8 text-center">
                 <p className="text-slate-600 text-lg leading-relaxed mb-6">
                   Siap berpetualang? Di sini kita akan belajar cara menjadi pengguna medsos yang <span className="font-bold text-indigo-600">Bijak</span>, <span className="font-bold text-pink-500">Aman</span>, dan <span className="font-bold text-emerald-500">Kreatif</span>.
                 </p>

                 {/* Tips Card */}
                 <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 text-left flex gap-3 shadow-sm">
                    <div className="bg-amber-100 p-2 rounded-full h-fit text-amber-600">
                       <Info size={20} />
                    </div>
                    <div>
                       <h4 className="font-bold text-amber-800 text-sm uppercase mb-1">Tips Hari Ini:</h4>
                       <p className="text-amber-700 text-sm leading-snug">
                         Atur akun medsosmu ke <strong>Private</strong> agar data pribadimu tidak disalahgunakan orang asing! 🔒
                       </p>
                    </div>
                 </div>

                 <button 
                   onClick={() => setShowPopup(false)}
                   className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-200 transition-all active:scale-95 flex items-center justify-center gap-2 group"
                 >
                   Siap, Ayo Mulai! <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/>
                 </button>
              </div>
           </div>
        </div>
      )}

      <style>{`
        @keyframes hop {
          0% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-60px) scale(1.1); }
          100% { transform: translateY(0) scale(1); }
        }
        .animate-hop { animation: hop 0.5s ease-in-out; }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
        @keyframes fade-up {
          0% { opacity: 1; transform: translate(-50%, 0); }
          100% { opacity: 0; transform: translate(-50%, -40px); }
        }
        .animate-fade-up { animation: fade-up 0.6s forwards; }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake { animation: shake 0.4s linear; }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }
        @keyframes gradient-x {
          0% { background-position: 0% 50% }
          50% { background-position: 100% 50% }
          100% { background-position: 0% 50% }
        }
        /* New Animations for Popup */
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.5s ease-out forwards;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Games;