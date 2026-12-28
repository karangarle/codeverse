export type DifficultyLevel = "easy" | "medium" | "hard";

export interface DifficultyMeta {
  value: DifficultyLevel;
  levelNumber: 1 | 2 | 3;
  label: string;
  shortLabel: string;
  experience: string;
  badgeClass: string;
  pillActiveClass: string;
}

export const DIFFICULTY_LEVELS: Record<DifficultyLevel, DifficultyMeta> = {
  easy: {
    value: "easy",
    levelNumber: 1,
    label: "Level 1 – Fresher",
    shortLabel: "Fresher (Basic)",
    experience: "Basic",
    badgeClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    pillActiveClass: "bg-emerald-600/90 border-emerald-500 text-white shadow-lg shadow-emerald-600/20",
  },
  medium: {
    value: "medium",
    levelNumber: 2,
    label: "Level 2 – Intermediate",
    shortLabel: "Intermediate (2–3 Yrs)",
    experience: "2–3 Years",
    badgeClass: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    pillActiveClass: "bg-amber-600/90 border-amber-500 text-white shadow-lg shadow-amber-600/20",
  },
  hard: {
    value: "hard",
    levelNumber: 3,
    label: "Level 3 – Experienced",
    shortLabel: "Experienced (Advanced)",
    experience: "Advanced",
    badgeClass: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    pillActiveClass: "bg-rose-600/90 border-rose-500 text-white shadow-lg shadow-rose-600/20",
  },
};

export interface RoadmapTopic {
  id: string;
  order: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  levelRange: string;
  subtopics: string[];
  accent: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface VisualStep {
  label: string;
  detail: string;
}

export interface VisualExplanation {
  title?: string;
  steps?: VisualStep[];
  diagram?: string;
}

export interface StructuredInterviewQuestion {
  _id: string;
  roadmapId: string;
  category: string;
  subtopic?: string;
  question: string;
  difficulty: DifficultyLevel;
  /** Legacy markdown answer kept for backward compatibility and quick search */
  answer: string;
  /** 10-part beginner-to-interview teacher format */
  simpleExplanation?: string;
  gujaratiExplanation?: string;
  realLifeExample?: string;
  practicalExample?: string;
  visualExplanation?: VisualExplanation;
  howItWorks?: string[];
  interviewAnswer?: string;
  followUpQuestions?: string[];
  commonMistakes?: string[];
  practiceTasks?: string[];
  quiz?: QuizQuestion;
  /** Flag to distinguish curated full workbook guides from legacy Q&A entries */
  isStructured?: boolean;
}
