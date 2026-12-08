import { describe, expect, it } from "vitest";
import type { Attempt, Drill } from "../src/data/types";
import { mergeAttempts, mergeDrills, newAttemptId, preferDrill } from "../src/lib/merge";

function attempt(id: string, ts: number, qid = "q1"): Attempt {
  return { id, qid, correct: true, choice: 0, ts, elapsedSec: 10, mode: "practice" };
}

function drill(overrides: Partial<Drill> = {}): Drill {
  return {
    id: "d1",
    name: "Set",
    mode: "practice",
    qids: ["q1", "q2", "q3"],
    answers: {},
    checked: {},
    flagged: {},
    logged: {},
    index: 0,
    limitSec: 0,
    elapsedSec: 0,
    startedAt: 100,
    done: false,
    ...overrides,
  };
}

describe("progress merge", () => {
  it("unions attempts from both sides", () => {
    const merged = mergeAttempts([attempt("a", 1), attempt("b", 2)], [attempt("c", 3)]);
    expect(merged.map((entry) => entry.id)).toEqual(["a", "b", "c"]);
  });

  it("does not duplicate the same attempt id", () => {
    const merged = mergeAttempts([attempt("a", 1)], [attempt("a", 1)]);
    expect(merged).toHaveLength(1);
  });

  it("keeps the newest attempts when over the cap", () => {
    const local = Array.from({ length: 5 }, (_, index) => attempt(`a${index}`, index));
    const merged = mergeAttempts(local, [], 3);
    expect(merged.map((entry) => entry.id)).toEqual(["a2", "a3", "a4"]);
  });

  it("marks a finished drill as further along than an unfinished copy", () => {
    const done = drill({ done: true, logged: { q1: true }, finishedAt: 200 });
    const active = drill({ index: 2, logged: { q1: true } });
    expect(preferDrill(done, active).done).toBe(true);
  });

  it("keeps the copy with more logged answers", () => {
    const ahead = drill({ logged: { q1: true, q2: true }, index: 1 });
    const behind = drill({ logged: { q1: true }, index: 0 });
    expect(preferDrill(ahead, behind).index).toBe(1);
  });

  it("unions drills by id", () => {
    const merged = mergeDrills(
      [drill({ id: "a" }), drill({ id: "b", startedAt: 300 })],
      [drill({ id: "c", startedAt: 200 })],
    );
    expect(merged.map((entry) => entry.id)).toEqual(["a", "c", "b"]);
  });

  it("generates distinct attempt ids", () => {
    const ids = new Set(Array.from({ length: 50 }, () => newAttemptId()));
    expect(ids.size).toBe(50);
  });
});
