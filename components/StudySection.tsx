
import React, { useState } from 'react';
import { INITIAL_QUESTIONS, CATEGORY_METADATA } from '../constants';
import { Category, Difficulty, Question } from '../types';

const StudySection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'All'>('All');

  const filteredQuestions = INITIAL_QUESTIONS.filter(q => {
    const matchesSearch = q.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         q.explanation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || q.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'All' || q.difficulty === selectedDifficulty;
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const getDifficultyStyles = (diff: Difficulty) => {
    switch (diff) {
      case Difficulty.Easy: return 'text-emerald-400';
      case Difficulty.Medium: return 'text-amber-400';
      case Difficulty.Hard: return 'text-rose-400';
      default: return 'text-slate-400';
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-10">
        <h2 className="text-3xl font-bold mb-2">Knowledge Repository</h2>
        <p className="text-slate-400">Review all concepts, correct answers, and expert explanations to solidify your understanding.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"></i>
          <input 
            type="text" 
            placeholder="Search concepts, code, or explanations..."
            className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <select 
            className="bg-slate-800 border border-slate-700 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-slate-200"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as Category | 'All')}
          >
            <option value="All">All Categories</option>
            {Object.values(Category).map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <select 
            className="bg-slate-800 border border-slate-700 rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-slate-200"
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value as Difficulty | 'All')}
          >
            <option value="All">All Difficulties</option>
            {Object.values(Difficulty).map(diff => (
              <option key={diff} value={diff}>{diff}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-6">
        {filteredQuestions.length > 0 ? (
          filteredQuestions.map((q) => {
            const meta = CATEGORY_METADATA.find(m => m.id === q.category);
            return (
              <div key={q.id} className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden shadow-lg transition-all hover:border-slate-600">
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase border border-slate-600 flex items-center gap-2 bg-slate-900/50`}>
                      <i className={`fa-solid ${meta?.icon} text-indigo-400`}></i>
                      {q.category}
                    </span>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${getDifficultyStyles(q.difficulty)}`}>
                      {q.difficulty} Level
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-4">{q.question}</h3>
                  
                  <div className="mb-6">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Correct Answer</h4>
                    <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 font-medium">
                      {q.options[q.correctAnswerIndex]}
                    </div>
                  </div>

                  {q.codeSnippet && (
                    <div className="mb-6">
                      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Reference Code</h4>
                      <div className="p-4 bg-slate-950 rounded-xl border border-slate-700">
                        <pre className="code-font text-sm text-indigo-300 overflow-x-auto">
                          <code>{q.codeSnippet}</code>
                        </pre>
                      </div>
                    </div>
                  )}

                  <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-700/50">
                    <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <i className="fa-solid fa-circle-info"></i> Expert Insight
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {q.explanation}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="py-20 text-center">
            <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-magnifying-glass text-slate-600 text-xl"></i>
            </div>
            <h3 className="text-xl font-bold text-slate-400">No matching questions found</h3>
            <p className="text-slate-500">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudySection;
