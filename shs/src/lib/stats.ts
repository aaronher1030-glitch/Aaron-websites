import type { Attempt, Drill, SubjectId } from "../data/types";
import { QUESTIONS, SUBJECTS } from "../data/curriculum";

export function percent(part: number, whole: number): number {
  if (whole <= 0) return 0;
  return Math.round((part / whole) * 100);
}

export function accuracy(attempts: Attempt[]): number {
  if (attempts.length === 0) return 0;
  return percent(attempts.filter((attempt) => attempt.correct).length, attempts.length);
}

export function attemptsForSubject(attempts: Attempt[], subjectId: SubjectId): Attempt[] {
  return attempts.filter((attempt) => {
    const question = QUESTIONS.find((entry) => entry.id === attempt.qid);
    return question?.subjectId === subjectId;
  });
}

export function questionAttemptCounts(attempts: Attempt[]): Record<string, number> {
  return attempts.reduce<Record<string, number>>((counts, attempt) => {
    counts[attempt.qid] = (counts[attempt.qid] ?? 0) + 1;
    return counts;
  }, {});
}

export function subjectMastery(attempts: Attempt[], subjectId: SubjectId): {
  seen: number;
  total: number;
  accuracy: number;
} {
  const subjectAttempts = attemptsForSubject(attempts, subjectId);
  const seen = new Set(subjectAttempts.map((attempt) => attempt.qid)).size;
  const total = QUESTIONS.filter((question) => question.subjectId === subjectId).length;
  return { seen, total, accuracy: accuracy(subjectAttempts) };
}

export function overallMastery(attempts: Attempt[]): {
  seen: number;
  total: number;
  accuracy: number;
} {
  return {
    seen: new Set(attempts.map((attempt) => attempt.qid)).size,
    total: QUESTIONS.length,
    accuracy: accuracy(attempts),
  };
}

export function dayKey(timestamp: number): string {
  const date = new Date(timestamp);
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

/* Counts back from today: a streak survives until a full day passes with no
   attempt, so studying yesterday keeps the streak alive today. */
export function streakDays(attempts: Attempt[], now = Date.now()): number {
  if (attempts.length === 0) return 0;
  const days = new Set(attempts.map((attempt) => dayKey(attempt.ts)));
  let streak = 0;
  const cursor = new Date(now);
  if (!days.has(dayKey(cursor.getTime()))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!days.has(dayKey(cursor.getTime()))) return 0;
  }
  while (days.has(dayKey(cursor.getTime()))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function recentDrills(drills: Drill[], limit = 6): Drill[] {
  return [...drills]
    .filter((drill) => drill.done)
    .sort((a, b) => (b.finishedAt ?? b.startedAt) - (a.finishedAt ?? a.startedAt))
    .slice(0, limit);
}

export function drillScore(drill: Drill): { correct: number; total: number; accuracy: number } {
  let correct = 0;
  for (const qid of drill.qids) {
    const question = QUESTIONS.find((entry) => entry.id === qid);
    if (!question) continue;
    if (drill.answers[qid] === question.answer) correct += 1;
  }
  const total = drill.qids.length;
  return { correct, total, accuracy: percent(correct, total) };
}

export function subjectName(subjectId: SubjectId): string {
  return SUBJECTS.find((subject) => subject.id === subjectId)?.short ?? subjectId;
}
