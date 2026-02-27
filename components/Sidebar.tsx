import React from 'react';
import { Home, Layout, ClipboardList, BookOpen, Users, Gamepad2, BrainCircuit, Activity, Database } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isMobileMenuOpen, setIsMobileMenuOpen }) => {
  const menuItems = [
    { id: 'beranda', label: 'Beranda', icon: <Home size={20} /> },
    { id: 'master_siswa', label: 'Data Siswa', icon: <Database size={20} /> },
    { id: 'rpp', label: 'RPP Mendalam', icon: <Layout size={20} /> },
    { id: 'attendance', label: 'Kehadiran Siswa', icon: <ClipboardList size={20} /> },
    { id: 'diagnostic', label: 'Asesmen Diagnostik', icon: <Activity size={20} /> },
    { id: 'materi', label: 'Materi Pembelajaran', icon: <BookOpen size={20} /> },
    { id: 'kuis', label: 'Latihan & Soal', icon: <BrainCircuit size={20} /> },
    { id: 'permainan', label: 'Permainan Edukatif', icon: <Gamepad2 size={20} /> },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 left-0 z-50 h-screen w-64 bg-white border-r border-slate-200 shadow-lg transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
      `}>
        <div className="p-6 flex flex-col items-center border-b border-slate-100">
          <div className="w-16 h-16 rounded-full overflow-hidden shadow-md mb-3 border-2 border-indigo-100">
             <img src="https://iili.io/KDFk4fI.png" alt="Logo" className="w-full h-full object-cover" />
          </div>
          <h1 className="text-lg font-bold text-slate-800 text-center leading-tight">Media Pembelajaran<br/><span className="text-primary">Mendalam</span></h1>
        </div>

        <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100vh-180px)]">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium
                ${activeTab === item.id 
                  ? 'bg-primary text-white shadow-md shadow-indigo-200' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-primary'}
              `}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        
        <div className="absolute bottom-0 w-full p-4 border-t border-slate-100 bg-slate-50">
          <p className="text-xs text-center text-slate-400">© 2024 Education Platform</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;