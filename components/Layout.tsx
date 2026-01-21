
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  score: number;
  currentView: 'dashboard' | 'study';
  onViewChange: (view: 'dashboard' | 'study') => void;
}

const Layout: React.FC<LayoutProps> = ({ children, score, currentView, onViewChange }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100">
      <header className="sticky top-0 z-50 bg-slate-800/80 backdrop-blur-md border-b border-slate-700 p-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <i className="fa-brands fa-unity text-2xl text-white"></i>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Unity Mastermind</h1>
              <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Fundamentals Quest</p>
            </div>
          </div>

          <nav className="flex items-center bg-slate-900/50 p-1 rounded-xl border border-slate-700">
            <button 
              onClick={() => onViewChange('dashboard')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${currentView === 'dashboard' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
            >
              <i className="fa-solid fa-gamepad"></i> Training
            </button>
            <button 
              onClick={() => onViewChange('study')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${currentView === 'study' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
            >
              <i className="fa-solid fa-book-open"></i> Study Center
            </button>
          </nav>

          <div className="flex items-center gap-4">
            <div className="bg-slate-700/50 px-4 py-2 rounded-full border border-slate-600 flex items-center gap-2">
              <i className="fa-solid fa-star text-yellow-400"></i>
              <span className="font-bold">{score} XP</span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full p-4 md:p-8">
        {children}
      </main>

      <footer className="p-8 border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>&copy; 2024 Unity Mastermind Learning Platform. Inspired by Unity Industry Standards.</p>
      </footer>
    </div>
  );
};

export default Layout;
