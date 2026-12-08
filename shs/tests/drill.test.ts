import { describe, expect, it } from "vitest";
import { formatClock, drillsLimit, selectQuestions, shuffle } from "../src/lib/drill";
import type { Question } from "../src/data/types";

function makeQuestion(id: string, topicId: string, difficulty: Question["difficulty"]): Question {
  return {
    id,
    subjectId: "chem",
    topicId,
    difficulty,
    stem: `Stem ${id}`,
    choices: ["a", "b", "c", "d"],
    answer: 0,
    explanation: "Because.",
  };
}

const pool: Question[] = [
  makeQuestion("q1", "t1", "Easy"),
  makeQuestion("q2", "t1", "Hard"),
  makeQuestion("q3", "t2", "Easy"),
  makeQuestion("q4", "t2", "Medium"),
];

describe("drill selection", () => {
  it("filters by topic and difficulty", () => {
    const picked = selectQuestions(pool, { topicIds: ["t1"], count: 10 });
    expect(picked.map((q) => q.id).sort()).toEqual(["q1", "q2"]);
  });

  it("filters by difficulty", () => {
    const picked = selectQuestions(pool, { difficulty: "Easy", count: 10 });
    expect(picked.map((q) => q.id).sort()).toEqual(["q1", "q3"]);
  });

  it("respects the count", () => {
    expect(selectQuestions(pool, { count: 2 })).toHaveLength(2);
  });

  it("prefers questions answered least", () => {
    const picked = selectQuestions(pool, {
      count: 1,
      attemptCounts: { q1: 5, q2: 4, q3: 3, q4: 0 },
    });
    expect(picked[0].id).toBe("q4");
  });

  it("shuffle keeps every item", () => {
    const shuffled = shuffle(pool);
    expect(shuffled).toHaveLength(pool.length);
    expect(new Set(shuffled.map((q) => q.id))).toEqual(new Set(pool.map((q) => q.id)));
  });
});

describe("drill helpers", () => {
  it("formats a clock", () => {
    expect(formatClock(0)).toBe("0:00");
    expect(formatClock(65)).toBe("1:05");
    expect(formatClock(600)).toBe("10:00");
  });

  it("gives timed drills a limit and practice none", () => {
    expect(drillsLimit(10, "practice")).toBe(0);
    expect(drillsLimit(10, "timed")).toBe(780);
    expect(drillsLimit(20, "timed")).toBe(1500);
  });
});
