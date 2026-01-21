
export enum Category {
  Fundamentals = "Unity Fundamentals",
  Lifecycle = "Lifecycle & Script Execution",
  Scripting = "C# & Scripting",
  UI = "UI System",
  Physics = "Physics & Collision",
  Input = "Input Handling",
  Architecture = "Architecture & Design",
  Performance = "Performance & Optimization",
  AudioAnimation = "Audio & Animation",
  Debugging = "Debugging & Problem Solving",
  Deployment = "Build & Deployment",
  Scenarios = "Scenario-Based Questions"
}

export enum Difficulty {
  Easy = "Easy",
  Medium = "Medium",
  Hard = "Hard"
}

export interface Question {
  id: string;
  category: Category;
  difficulty: Difficulty;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  codeSnippet?: string;
}

export interface GameProgress {
  score: number;
  completedCategories: Category[];
  answers: Record<string, boolean>; // questionId -> isCorrect
}

export interface QuizState {
  currentCategory: Category | null;
  currentQuestionIndex: number;
  isFinished: boolean;
  score: number;
  questions: Question[];
}
