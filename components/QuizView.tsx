
import React, { useState, useEffect } from 'react';
import { Question, Category, Difficulty } from '../types';
import { getTutorExplanation } from '../services/geminiService';

interface QuizViewProps {
  category: Category;
  questions: Question[];
  onFinish: (score: number, answers: Record<string, boolean>) => void;
  onExit: () => void;
}

const QuizView: React.FC<QuizViewProps> = ({ category, questions, onFinish, onExit }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [score, setScore] = useState(0);
  const [tutorMessage, setTutorMessage] = useState<string | null>(null);
  const [isLoadingTutor, setIsLoadingTutor] = useState(false);
  const [currentFeedback, setCurrentFeedback] = useState<'helpful' | 'unhelpful' | null>(null);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  // Load existing feedback for the current question if any
  useEffect(() => {
    const feedbackData = localStorage.getItem('unity_mastermind_feedback');
    if (feedbackData) {
      const parsed = JSON.parse(feedbackData);
      setCurrentFeedback(parsed[currentQuestion.id] || null);
    } else {
      setCurrentFeedback(null);
    }
  }, [currentIndex, currentQuestion.id]);

  const handleOptionSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    
    const isCorrect = selectedOption === currentQuestion.correctAnswerIndex;
    setIsAnswered(true);
    setResults(prev => ({ ...prev, [currentQuestion.id]: isCorrect }));
    
    // Scale score by difficulty
    let pointValue = 100;
    if (currentQuestion.difficulty === Difficulty.Medium) pointValue = 150;
    if (currentQuestion.difficulty === Difficulty.Hard) pointValue = 250;

    if (isCorrect) {
      setScore(prev => prev + pointValue);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setTutorMessage(null);
      setCurrentFeedback(null);
    } else {
      onFinish(score, results);
    }
  };

  const handleFeedback = (type: 'helpful' | 'unhelpful') => {
    setCurrentFeedback(type);
    const feedbackData = localStorage.getItem('unity_mastermind_feedback');
    const parsed = feedbackData ? JSON.parse(feedbackData) : {};
    parsed[currentQuestion.id] = type;
    localStorage.setItem('unity_mastermind_feedback', JSON.stringify(parsed));
  };

  const askTutor = async () => {
    setIsLoadingTutor(true);
    const explanation = await getTutorExplanation(category, currentQuestion.question);
    setTutorMessage(explanation);
    setIsLoadingTutor(false);
  };

  const getDifficultyColor = (diff: Difficulty) => {
    switch (diff) {
      case Difficulty.Easy: return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case Difficulty.Medium: return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case Difficulty.Hard: return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      {/* Quiz Header */}
      <div className="flex items-center justify-between mb-8">
        <button onClick={onExit} className="text-slate-400 hover:text-white flex items-center gap-2 transition-colors">
          <i className="fa-solid fa-chevron-left"></i> Exit Module
        </button>
        <div className="flex-1 mx-8 h-2 bg-slate-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-500 transition-all duration-500 ease-out" 
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-sm font-mono text-slate-500">
          {currentIndex + 1} / {questions.length}
        </span>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-3xl p-8 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-indigo-400 text-xs font-bold uppercase tracking-wider">{category}</span>
          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase border ${getDifficultyColor(currentQuestion.difficulty)}`}>
            {currentQuestion.difficulty}
          </span>
        </div>
        <h3 className="text-2xl font-bold mb-8 leading-tight">{currentQuestion.question}</h3>

        {currentQuestion.codeSnippet && (
          <div className="mb-8 p-4 bg-slate-950 rounded-xl border border-slate-700">
            <pre className="code-font text-sm text-indigo-300 overflow-x-auto">
              <code>{currentQuestion.codeSnippet}</code>
            </pre>
          </div>
        )}

        <div className="space-y-4">
          {currentQuestion.options.map((option, idx) => {
            let variantClass = "bg-slate-700/30 border-slate-600 hover:border-slate-500";
            
            if (isAnswered) {
              if (idx === currentQuestion.correctAnswerIndex) {
                variantClass = "bg-emerald-500/20 border-emerald-500 text-emerald-400";
              } else if (idx === selectedOption) {
                variantClass = "bg-rose-500/20 border-rose-500 text-rose-400";
              } else {
                variantClass = "opacity-50 border-slate-700";
              }
            } else if (idx === selectedOption) {
              variantClass = "bg-indigo-500/20 border-indigo-500 ring-2 ring-indigo-500/50";
            }

            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => handleOptionSelect(idx)}
                className={`w-full text-left p-5 rounded-2xl border-2 transition-all flex items-center gap-4 ${variantClass}`}
              >
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm ${idx === selectedOption ? 'border-current' : 'border-slate-600'}`}>
                  {String.fromCharCode(65 + idx)}
                </div>
                <span className="flex-1 font-medium">{option}</span>
                {isAnswered && idx === currentQuestion.correctAnswerIndex && (
                  <i className="fa-solid fa-circle-check text-emerald-400"></i>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          {!isAnswered ? (
            <button
              disabled={selectedOption === null}
              onClick={handleSubmit}
              className={`flex-1 py-4 px-8 rounded-2xl font-bold transition-all ${
                selectedOption !== null 
                  ? 'bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/20' 
                  : 'bg-slate-700 text-slate-500 cursor-not-allowed'
              }`}
            >
              SUBMIT ANSWER
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="flex-1 py-4 px-8 rounded-2xl bg-indigo-600 hover:bg-indigo-500 font-bold transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2"
            >
              {currentIndex === questions.length - 1 ? 'FINISH QUEST' : 'CONTINUE'}
              <i className="fa-solid fa-arrow-right"></i>
            </button>
          )}

          {isAnswered && (
            <button 
              onClick={askTutor}
              disabled={isLoadingTutor}
              className="py-4 px-6 rounded-2xl bg-slate-700 hover:bg-slate-600 font-bold border border-slate-600 flex items-center justify-center gap-2 transition-colors"
            >
              <i className={`fa-solid ${isLoadingTutor ? 'fa-spinner fa-spin' : 'fa-robot text-indigo-400'}`}></i>
              ASK TUTOR
            </button>
          )}
        </div>

        {isAnswered && (
           <div className={`mt-6 p-6 rounded-2xl border transition-all duration-500 ${tutorMessage ? 'bg-indigo-950/30 border-indigo-500/30' : 'bg-slate-900/50 border-slate-700'}`}>
              <h4 className="font-bold text-indigo-400 mb-2 flex items-center justify-between gap-2">
                <span className="flex items-center gap-2">
                  <i className={`fa-solid ${tutorMessage ? 'fa-brain' : 'fa-circle-info'}`}></i>
                  {tutorMessage ? 'GEMINI TUTOR INSIGHT' : 'EXPLANATION'}
                </span>
                
                {/* Feedback Section */}
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Helpful?</span>
                  <div className="flex items-center bg-slate-800 rounded-lg p-1 border border-slate-700">
                    <button 
                      onClick={() => handleFeedback('helpful')}
                      className={`w-8 h-8 rounded flex items-center justify-center transition-all ${currentFeedback === 'helpful' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'text-slate-500 hover:text-emerald-400'}`}
                    >
                      <i className="fa-solid fa-thumbs-up text-xs"></i>
                    </button>
                    <button 
                      onClick={() => handleFeedback('unhelpful')}
                      className={`w-8 h-8 rounded flex items-center justify-center transition-all ${currentFeedback === 'unhelpful' ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20' : 'text-slate-500 hover:text-rose-400'}`}
                    >
                      <i className="fa-solid fa-thumbs-down text-xs"></i>
                    </button>
                  </div>
                </div>
              </h4>
              
              <div className="text-slate-300 text-sm prose prose-invert leading-relaxed">
                {tutorMessage ? (
                  tutorMessage.split('\n').map((line, i) => (
                    <p key={i} className="mb-2">{line}</p>
                  ))
                ) : (
                  <p className="text-slate-400">{currentQuestion.explanation}</p>
                )}
              </div>
              
              {currentFeedback && (
                <div className="mt-4 pt-4 border-t border-slate-700/50 flex items-center gap-2 text-[10px] font-bold text-indigo-400/80 uppercase tracking-widest animate-fade-in">
                  <i className="fa-solid fa-heart"></i> Thanks for your feedback!
                </div>
              )}
           </div>
        )}
      </div>
    </div>
  );
};

export default QuizView;
