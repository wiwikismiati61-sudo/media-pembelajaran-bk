
import React from 'react';
import { Sparkles, ArrowRight, BookOpen, Users, Trophy } from 'lucide-react';

interface HomeProps {
  changeTab: (tab: string) => void;
}

const Home: React.FC<HomeProps> = ({ changeTab }) => {
  return (
    <div className="space-y-8 animate-fade-in pb-10 relative">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-yellow-400 opacity-20 rounded-full blur-2xl"></div>
        
        <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold tracking-wide border border-white/30">
              Selamat Datang di Media Pembelajaran Mendalam
            </span>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              Jelajahi Dunia <span className="text-yellow-300">Media Sosial</span> dengan Bijak
            </h1>
            <p className="text-indigo-100 text-lg">
              Pelajari dampak, manfaat, dan etika digital melalui metode pembelajaran yang menyenangkan, bermakna, dan berkesadaran.
            </p>
            <button 
              onClick={() => changeTab('materi')}
              className="mt-4 px-6 py-3 bg-white text-indigo-600 rounded-xl font-bold hover:bg-indigo-50 transition-colors shadow-lg flex items-center gap-2 group"
            >
              Mulai Belajar <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
            </button>
          </div>
          <div className="hidden md:block w-64 h-64 relative">
             <img 
               src="https://iili.io/KDFk4fI.png" 
               alt="Hero Illustration" 
               className="w-full h-full object-contain drop-shadow-2xl animate-float"
             />
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div 
          onClick={() => changeTab('rpp')}
          className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <BookOpen size={24} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">Desain Pembelajaran</h3>
          <p className="text-slate-500 text-sm">Akses Rencana Pelaksanaan Pembelajaran (RPP) dengan kerangka Deep Learning yang komprehensif.</p>
        </div>

        <div 
          onClick={() => changeTab('kuis')}
          className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Trophy size={24} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">Tantangan & Kuis</h3>
          <p className="text-slate-500 text-sm">Uji pemahamanmu dengan 30 variasi soal HOTS dan permainan interaktif yang seru.</p>
        </div>

        <div 
          onClick={() => changeTab('attendance')}
          className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Users size={24} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">Kelas Digital</h3>
          <p className="text-slate-500 text-sm">Sistem absensi mandiri untuk 8 rombel dan asesmen diagnostik yang mudah dipahami.</p>
        </div>
      </div>

      {/* Quote Section */}
      <div className="bg-slate-900 text-white p-8 rounded-3xl text-center relative overflow-hidden">
        <Sparkles className="absolute top-4 left-4 text-yellow-400 opacity-50" />
        <Sparkles className="absolute bottom-4 right-4 text-yellow-400 opacity-50" />
        <h2 className="text-2xl font-serif italic mb-4">"Gunakan media sosial secara bijak. Jangan jadikan validasi online sebagai ukuran harga diri. Manfaatkan teknologi untuk belajar dan berkarya"</h2>
        <p className="text-slate-400">- Wiwik Ismiati</p>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Home;
