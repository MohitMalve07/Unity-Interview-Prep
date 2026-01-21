
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import CategoryGrid from './components/CategoryGrid';
import QuizView from './components/QuizView';
import StudySection from './components/StudySection';
import { Category, Question, GameProgress } from './types';
import { INITIAL_QUESTIONS } from './constants';

const App: React.FC = () => {
  const [progress, setProgress] = useState<GameProgress>(() => {
    const saved = localStorage.getItem('unity_mastermind_progress');
    return saved ? JSON.parse(saved) : {
      score: 0,
      completedCategories: [],
      answers: {}
    };
  });

  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [currentView, setCurrentView] = useState<'dashboard' | 'study'>('dashboard');
  const [showSummary, setShowSummary] = useState(false);
  const [lastResults, setLastResults] = useState<{ score: number, correctCount: number, total: number } | null>(null);

  useEffect(() => {
    localStorage.setItem('unity_mastermind_progress', JSON.stringify(progress));
  }, [progress]);

  const handleSelectCategory = (category: Category) => {
    setActiveCategory(category);
  };

  const handleViewChange = (view: 'dashboard' | 'study') => {
    setCurrentView(view);
    setActiveCategory(null);
    setShowSummary(false);
  };

  const handleFinishQuiz = (quizScore: number, answers: Record<string, boolean>) => {
    const correctCount = Object.values(answers).filter(Boolean).length;
    const total = Object.keys(answers).length;

    setLastResults({ score: quizScore, correctCount, total });
    
    setProgress(prev => ({
      score: prev.score + quizScore,
      completedCategories: prev.completedCategories.includes(activeCategory!) 
        ? prev.completedCategories 
        : [...prev.completedCategories, activeCategory!],
      answers: { ...prev.answers, ...answers }
    }));

    setShowSummary(true);
    setActiveCategory(null);
  };

  const currentQuestions = activeCategory 
    ? INITIAL_QUESTIONS.filter(q => q.category === activeCategory)
    : [];

  return (
    <Layout 
      score={progress.score} 
      currentView={currentView}
      onViewChange={handleViewChange}
    >
      {currentView === 'study' ? (
        <StudySection />
      ) : (
        <>
          {!activeCategory && !showSummary && (
            <CategoryGrid 
              onSelectCategory={handleSelectCategory}
              completedCategories={progress.completedCategories}
            />
          )}

          {activeCategory && !showSummary && (
            <QuizView 
              category={activeCategory}
              questions={currentQuestions.length > 0 ? currentQuestions : [INITIAL_QUESTIONS[0]]} 
              onFinish={handleFinishQuiz}
              onExit={() => setActiveCategory(null)}
            />
          )}

          {showSummary && lastResults && (
            <div className="max-w-2xl mx-auto py-12 text-center animate-bounce-in">
              <div className="w-24 h-24 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-500/20">
                <i className="fa-solid fa-trophy text-4xl text-white"></i>
              </div>
              <h2 className="text-4xl font-bold mb-2">Module Complete!</h2>
              <p className="text-slate-400 mb-8">You've successfully enhanced your Unity knowledge.</p>
              
              <div className="grid grid-cols-2 gap-4 mb-10">
                <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                  <span className="block text-slate-500 text-sm uppercase font-bold tracking-widest mb-1">Score Gained</span>
                  <span className="text-3xl font-bold text-yellow-400">+{lastResults.score} XP</span>
                </div>
                <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                  <span className="block text-slate-500 text-sm uppercase font-bold tracking-widest mb-1">Accuracy</span>
                  <span className="text-3xl font-bold text-indigo-400">
                    {Math.round((lastResults.correctCount / lastResults.total) * 100)}%
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => setShowSummary(false)}
                  className="px-10 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl shadow-lg transition-all"
                >
                  RETURN TO DASHBOARD
                </button>
                <button 
                  onClick={() => handleViewChange('study')}
                  className="px-10 py-4 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-2xl shadow-lg transition-all border border-slate-600"
                >
                  REVIEW ALL ANSWERS
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </Layout>
  );
};

export default App;
