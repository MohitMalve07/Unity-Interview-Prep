
import React from 'react';
import { Category } from '../types';
import { CATEGORY_METADATA } from '../constants';

interface CategoryGridProps {
  onSelectCategory: (category: Category) => void;
  completedCategories: Category[];
}

const CategoryGrid: React.FC<CategoryGridProps> = ({ onSelectCategory, completedCategories }) => {
  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Welcome, Developer!</h2>
        <p className="text-slate-400">Select a module to begin your training. Master these fundamentals to build scalable games.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORY_METADATA.map((cat) => {
          const isCompleted = completedCategories.includes(cat.id);
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`group relative overflow-hidden bg-slate-800 border border-slate-700 rounded-2xl p-6 text-left transition-all hover:scale-[1.02] hover:border-slate-500 active:scale-[0.98] ${isCompleted ? 'ring-2 ring-emerald-500/50' : ''}`}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-4 shadow-lg`}>
                <i className={`fa-solid ${cat.icon} text-xl text-white`}></i>
              </div>
              
              <h3 className="text-xl font-bold mb-2 group-hover:text-indigo-400 transition-colors">
                {cat.id}
              </h3>
              
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                Master the core concepts of {cat.id.toLowerCase()} used by professional Unity developers.
              </p>

              <div className="flex items-center justify-between mt-auto">
                <span className="text-xs font-mono text-slate-500 uppercase">5-10 Minutes</span>
                {isCompleted ? (
                  <span className="flex items-center gap-1 text-xs font-bold text-emerald-400">
                    <i className="fa-solid fa-circle-check"></i> COMPLETED
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-bold text-indigo-400">
                    START MODULE <i className="fa-solid fa-arrow-right"></i>
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryGrid;
