import type { Difficulty, Question, SubjectId } from "../data/types";

export interface DrillFilters {
  subjectId?: SubjectId;
  topicIds?: string[];
  difficulty?: Difficulty;
  count: number;
  attemptCounts?: Record<string, number>;
}

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* Prefer questions the learner has seen least often, then shuffle the rest so
   two drills never come out in the same order. */
export function selectQuestions(
  pool: Question[],
  filters: DrillFilters,
): Question[] {
  const filtered = pool.filter((question) => {
    if (filters.subjectId && question.subjectId !== filters.subjectId) return false;
    if (filters.topicIds && filters.topicIds.length > 0 && !filters.topicIds.includes(question.topicId)) {
      return false;
    }
    if (filters.difficulty && question.difficulty !== filters.difficulty) return false;
    return true;
  });

  const attempts = filters.attemptCounts ?? {};
  return shuffle(filtered)
    .sort((a, b) => (attempts[a.id] ?? 0) - (attempts[b.id] ?? 0))
    .slice(0, Math.max(0, filters.count));
}

export function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function drillsLimit(count: number, mode: "practice" | "timed"): number {
  if (mode === "practice") return 0;
  return Math.max(60, Math.ceil((count * 75) / 60) * 60);
}
