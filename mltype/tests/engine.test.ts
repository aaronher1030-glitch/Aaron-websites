import { describe, expect, test } from "bun:test";
import {
  charStates,
  computeStats,
  consistency,
  countCorrect,
  formatClock,
  perSecondSamples,
  splitLines,
  wpm,
} from "../src/lib/engine";

describe("wpm", () => {
  test("five characters in one minute is one wpm", () => {
    expect(wpm(5, 60000)).toBeCloseTo(1);
  });

  test("one hundred characters in thirty seconds is forty wpm", () => {
    expect(wpm(100, 30000)).toBeCloseTo(40);
  });

  test("no time and no characters give zero", () => {
    expect(wpm(100, 0)).toBe(0);
    expect(wpm(0, 30000)).toBe(0);
  });
});

describe("accuracy and consistency", () => {
  test("accuracy is the correct share of keystrokes", () => {
    expect(computeStats("abc", "ab", [
      { ms: 10, correct: true },
      { ms: 20, correct: true },
      { ms: 30, correct: false },
    ], 0, 1000).accuracy).toBeCloseTo((2 / 3) * 100);
  });

  test("a steady pace is fully consistent", () => {
    expect(consistency([60, 60, 60])).toBeCloseTo(100);
  });

  test("one sample is trivially consistent", () => {
    expect(consistency([42])).toBe(100);
  });

  test("an all-zero pace is not consistent", () => {
    expect(consistency([0, 0, 0])).toBe(0);
  });

  test("a changing pace lowers consistency", () => {
    expect(consistency([20, 80, 20, 80])).toBeLessThan(60);
  });
});

describe("character states", () => {
  test("typed characters are correct or incorrect, the rest pending", () => {
    expect(charStates("abc", "ax")).toEqual(["correct", "incorrect", "pending"]);
  });

  test("counts only matching positions", () => {
    expect(countCorrect("abcd", "abx")).toBe(2);
    expect(countCorrect("abcd", "abcd")).toBe(4);
  });
});

describe("computeStats", () => {
  const log = [
    { ms: 100, correct: true },
    { ms: 200, correct: true },
    { ms: 300, correct: false },
  ];

  test("splits correct, incorrect, and missed characters", () => {
    const stats = computeStats("abc", "abx", log, 0, 3000);
    expect(stats.correctChars).toBe(2);
    expect(stats.incorrectChars).toBe(1);
    expect(stats.missedChars).toBe(0);
    expect(stats.errors).toBe(1);
  });

  test("uses the duration between start and end", () => {
    const stats = computeStats("abc", "abx", log, 5000, 8000);
    expect(stats.durationMs).toBe(3000);
    expect(stats.wpm).toBeCloseTo(8);
    expect(stats.raw).toBeCloseTo(12);
  });

  test("counts untyped characters as missed", () => {
    const stats = computeStats("abcdef", "ab", log, 0, 2000);
    expect(stats.missedChars).toBe(4);
    expect(stats.progress).toBeCloseTo(2 / 6);
  });
});

describe("per-second samples", () => {
  test("converts each second of correct keystrokes to wpm", () => {
    const log = Array.from({ length: 10 }, (_, index) => ({
      ms: index * 100,
      correct: true,
    }));
    expect(perSecondSamples(log, 1000)).toEqual([120]);
  });

  test("ignores idle seconds at the start and the end", () => {
    const log = [
      { ms: 2000, correct: true },
      { ms: 2500, correct: true },
    ];
    expect(perSecondSamples(log, 6000)).toEqual([24]);
  });

  test("ignores wrong keystrokes", () => {
    const log = [
      { ms: 100, correct: false },
      { ms: 200, correct: false },
    ];
    expect(perSecondSamples(log, 1000)).toEqual([0]);
  });
});

describe("display helpers", () => {
  test("splits lines and records each start index", () => {
    expect(splitLines("a\nbc")).toEqual([
      { text: "a", start: 0 },
      { text: "bc", start: 2 },
    ]);
  });

  test("formats a clock", () => {
    expect(formatClock(0)).toBe("0:00");
    expect(formatClock(65000)).toBe("1:05");
  });
});
