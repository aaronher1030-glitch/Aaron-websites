export type SubjectId = "genmath" | "stats" | "gensci" | "chem";

export const SUBJECT_IDS: SubjectId[] = ["genmath", "stats", "gensci", "chem"];

export type Difficulty = "Easy" | "Medium" | "Hard";

export const DIFFICULTIES: Difficulty[] = ["Easy", "Medium", "Hard"];

export interface Subject {
  id: SubjectId;
  name: string;
  short: string;
  grade: string;
  blurb: string;
  /** Two-letter sigil shown on cards and question chips. */
  sigil: string;
}

export interface Topic {
  id: string;
  subjectId: SubjectId;
  title: string;
  grade: 11 | 12;
  summary: string;
}

export interface LessonTerm {
  term: string;
  def: string;
}

export interface LessonExample {
  prompt: string;
  steps: string[];
  answer: string;
}

export interface Lesson {
  id: string;
  subjectId: SubjectId;
  topicId: string;
  title: string;
  minutes: number;
  objectives: string[];
  keyPoints: string[];
  terms?: LessonTerm[];
  example?: LessonExample;
  mistake?: string;
}

export interface Question {
  id: string;
  subjectId: SubjectId;
  topicId: string;
  difficulty: Difficulty;
  stem: string;
  choices: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface Attempt {
  /** Stable client-generated id, so the same answer can sync without duplicating. */
  id: string;
  qid: string;
  correct: boolean;
  choice: number;
  ts: number;
  elapsedSec: number;
  mode: "practice" | "timed" | "single";
}

export interface Drill {
  id: string;
  name: string;
  subjectId?: SubjectId;
  mode: "practice" | "timed";
  qids: string[];
  answers: Record<string, number>;
  checked: Record<string, boolean>;
  flagged: Record<string, boolean>;
  logged: Record<string, boolean>;
  index: number;
  limitSec: number;
  elapsedSec: number;
  startedAt: number;
  finishedAt?: number;
  done: boolean;
}

export interface Store {
  version: 1;
  attempts: Attempt[];
  drills: Drill[];
  theme: "light" | "dark";
  createdAt: number;
}
