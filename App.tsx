import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Home from './views/Home';
import LessonPlan from './views/LessonPlan';
import Attendance from './views/Attendance';
import Diagnostic from './views/Diagnostic';
import Material from './views/Material';
import Quiz from './views/Quiz';
import Games from './views/Games';
import StudentMaster from './views/StudentMaster';
import { Menu } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('beranda');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'beranda': return <Home changeTab={setActiveTab} />;
      case 'master_siswa': return <StudentMaster />;
      case 'rpp': return <LessonPlan />;
      case 'attendance': return <Attendance />;
      case 'diagnostic': return <Diagnostic />;
      case 'materi': return <Material />;
      case 'kuis': return <Quiz />;
      case 'permainan': return <Games />;
      default: return <Home changeTab={setActiveTab} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-surface font-sans text-slate-800">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      <main className="flex-1 md:ml-64 transition-all duration-300">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-indigo-100">
              <img src="https://iili.io/KDFk4fI.png" alt="Logo" className="w-full h-full object-cover"/>
            </div>
            <span className="font-bold text-slate-700">Media Pembelajaran</span>
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
          >
            <Menu />
          </button>
        </header>

        <div className="p-4 md:p-8 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;